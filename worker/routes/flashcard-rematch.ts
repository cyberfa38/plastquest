import { FLASHCARD_IDS } from "../flashcard-catalog";
import type { Env } from "../index";

type User = { id: string };
type XpCaps = Record<string, { amount: number; daily: number }>;
type Dependencies = {
  user: User;
  json(data: unknown, status?: number): Response;
  xpCaps: XpCaps;
  xpGlobalDailyCap: number;
  recordVerifiedActivityAndSyncStreak(userId: string, source: "flashcard" | "rematch"): Promise<unknown>;
};

/**
 * Handles authenticated flashcard-review and rematch-answer writes.
 * Session and profile checks remain in the Worker entrypoint.
 */
export async function handleFlashcardRematchRoutes(
  request: Request,
  env: Env,
  url: URL,
  dependencies: Dependencies,
): Promise<Response | null> {
  const { user, json, xpCaps, xpGlobalDailyCap, recordVerifiedActivityAndSyncStreak } = dependencies;
  const flashcardIds = FLASHCARD_IDS;
        if(url.pathname==="/api/rematch/answer" && request.method==="POST"){
          if(!env.DB)return json({error:"database_not_configured"},503);
          let body:any;try{body=await request.json()}catch{return json({error:"invalid_json"},400)}
          const weakPointKey=typeof body?.weakPointKey==="string"?body.weakPointKey.trim().slice(0,220):"";
          const selectedIndex=Number(body?.selectedIndex);
          if(!weakPointKey||!Number.isInteger(selectedIndex)||selectedIndex<0)return json({error:"invalid_rematch_answer"},400);
          const row=await env.DB.prepare("SELECT question_json,correct_index,correct_streak,rematch_attempts,mastered FROM verified_rematch_questions WHERE user_id=? AND weak_point_key=?").bind(user.id,weakPointKey).first<{question_json:string;correct_index:number;correct_streak:number;rematch_attempts:number;mastered:number}>();
          if(!row)return json({error:"verified_rematch_question_not_found"},404);
          let question:any;try{question=JSON.parse(row.question_json)}catch{return json({error:"rematch_question_corrupt"},500)}
          if(!Array.isArray(question.options)||selectedIndex>=question.options.length)return json({error:"invalid_rematch_answer"},400);
          if(row.mastered===1)return json({error:"rematch_already_mastered",mastered:true,correctIndex:row.correct_index,feedback:question.feedback||""},409);
          const correct=selectedIndex===row.correct_index;
          const correctStreak=correct?Number(row.correct_streak)+1:0;
          const attempts=Number(row.rematch_attempts)+1;
          const mastered=correctStreak>=2;
          const requestedXP=correct?(mastered?30:10):0;
          const updated=await env.DB.prepare("UPDATE verified_rematch_questions SET correct_streak=?,rematch_attempts=?,mastered=?,last_answered_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP WHERE user_id=? AND weak_point_key=? AND rematch_attempts=? AND mastered=0")
            .bind(correctStreak,attempts,mastered?1:0,user.id,weakPointKey,row.rematch_attempts).run();
          if((updated.meta?.changes||0)!==1)return json({error:"rematch_answer_already_recorded",duplicate:true},409);
          let awardedXP=0;
          if(requestedXP>0){
            const parts=requestedXP/10;
            const statements=[];
            for(let part=1;part<=parts;part++){
              statements.push(env.DB.prepare("INSERT OR IGNORE INTO xp_transactions(id,user_id,source,amount,idempotency_key,metadata_json) SELECT ?,?,'review',10,?,? WHERE (SELECT COALESCE(SUM(amount),0) FROM xp_transactions WHERE user_id=? AND created_at>=date('now')) + 10 <= ? AND (SELECT COALESCE(SUM(amount),0) FROM xp_transactions WHERE user_id=? AND source='review' AND created_at>=date('now')) + 10 <= ?")
                .bind(crypto.randomUUID(),user.id,"rematch:"+weakPointKey+":attempt:"+attempts+":part:"+part,JSON.stringify({weakPointKey,attempts,verification:"server-rematch"}),user.id,xpGlobalDailyCap,user.id,xpCaps.review.daily));
            }
            const inserted=await env.DB.batch(statements);
            for(const result of inserted)awardedXP+=(result.meta?.changes||0)>0?10:0;
          }
          const streak=await recordVerifiedActivityAndSyncStreak(user.id,"rematch");
          return json({correct,correctIndex:row.correct_index,feedback:question.feedback||"",correctStreak,rematchAttempts:attempts,mastered,awardedXP,streak});
        }
        if(url.pathname==="/api/flashcards/review" && request.method==="POST"){
          if(!env.DB)return json({error:"database_not_configured"},503);
          let body:any;try{body=await request.json()}catch{return json({error:"invalid_json"},400)}
          const cardId=typeof body?.cardId==="string"?body.cardId.trim():"";
          const rating=String(body?.rating||"");
          const chapterPattern=/^pearls:ch(?:23|24|25|26|27|28|29|30|31|32|33|34|35|36|37|38|39|40|41|42|43|44|45|46|47|48|49|50|51|52|53|54|55|56|57|58|59|60|61|62|63|64|65|66|67|68|69|70|71|72|73|74|75|76|77|78|79|80|81|82|83|84|85|86|87|88|89|90|91|92|93):[a-z0-9-]{3,100}$/;
          if(!cardId||cardId.length>180||(!flashcardIds.has(cardId)&&!chapterPattern.test(cardId))||!["again","hard","good","easy"].includes(rating))return json({error:"invalid_flashcard_review"},400);
          const reviewDay=new Date().toISOString().slice(0,10);
          const idempotencyKey="flashcard:"+cardId+":"+reviewDay;
          const prior=await env.DB.prepare("SELECT amount FROM xp_transactions WHERE user_id=? AND idempotency_key=?").bind(user.id,idempotencyKey).first<{amount:number}>();
          if(prior)return json({recorded:true,awardedXP:0,duplicate:true});
          const reviewCount=await env.DB.prepare("SELECT COUNT(*) AS count FROM verified_flashcard_reviews WHERE user_id=? AND reviewed_at>=datetime('now','-1 day')").bind(user.id).first<{count:number}>();
          if((reviewCount?.count||0)>=300)return json({error:"flashcard_review_daily_limit",cap:300},429);
          const last=await env.DB.prepare("SELECT reviewed_at FROM verified_flashcard_reviews WHERE user_id=? ORDER BY reviewed_at DESC LIMIT 1").bind(user.id).first<{reviewed_at:string}>();
          if(last&&Date.now()-Date.parse(last.reviewed_at.replace(" ","T")+"Z")<3000)return json({error:"flashcard_review_too_fast",minimumIntervalSeconds:3},429);
          await env.DB.prepare("INSERT INTO verified_flashcard_reviews(id,user_id,card_id,rating) VALUES(?,?,?,?)").bind(crypto.randomUUID(),user.id,cardId,rating).run();
          const streak=await recordVerifiedActivityAndSyncStreak(user.id,"flashcard");
          if(rating==="again")return json({recorded:true,awardedXP:0,duplicate:false,streak});
          const inserted=await env.DB.prepare(
            "INSERT OR IGNORE INTO xp_transactions(id,user_id,source,amount,idempotency_key,metadata_json) SELECT ?,?,'recall',1,?,? WHERE (SELECT COALESCE(SUM(amount),0) FROM xp_transactions WHERE user_id=? AND created_at>=date('now')) + 1 <= ? AND (SELECT COALESCE(SUM(amount),0) FROM xp_transactions WHERE user_id=? AND source='recall' AND created_at>=date('now')) + 1 <= ?"
          ).bind(crypto.randomUUID(),user.id,idempotencyKey,JSON.stringify({cardId,rating,verification:"server-flashcard-review"}),user.id,xpGlobalDailyCap,user.id,xpCaps.recall.daily).run();
          if((inserted.meta?.changes||0)===1){
            await env.DB.prepare("INSERT OR IGNORE INTO verified_flashcard_daily_rewards(user_id,card_id,review_day,xp_amount) VALUES(?,?,?,1)").bind(user.id,cardId,reviewDay).run();
            return json({recorded:true,awardedXP:1,duplicate:false,streak});
          }
          const priorAfterRace=await env.DB.prepare("SELECT amount FROM xp_transactions WHERE user_id=? AND idempotency_key=?").bind(user.id,idempotencyKey).first<{amount:number}>();
          if(priorAfterRace)return json({recorded:true,awardedXP:0,duplicate:true});
          const cap=await env.DB.prepare("SELECT COALESCE(SUM(amount),0) AS total FROM xp_transactions WHERE user_id=? AND source='recall' AND created_at>=date('now')").bind(user.id).first<{total:number}>();
          if((cap?.total||0)>=xpCaps.recall.daily)return json({error:"daily_xp_cap",cap:xpCaps.recall.daily},429);
          const global=await env.DB.prepare("SELECT COALESCE(SUM(amount),0) AS total FROM xp_transactions WHERE user_id=? AND created_at>=date('now')").bind(user.id).first<{total:number}>();
          if((global?.total||0)>=xpGlobalDailyCap)return json({error:"daily_xp_global_cap",cap:xpGlobalDailyCap},429);
          return json({recorded:true,awardedXP:0,duplicate:true});
        }
  return null;
}
