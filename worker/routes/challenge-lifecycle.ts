/** Friend challenge lifecycle routes: list, create, accept, start, answer and submit. */
import type { Env } from "../index";

type JsonResponse = (body: unknown, status?: number) => Response;
type ChallengeDeps = {
  getBossWorlds: () => Array<{ id: string }>;
  getBossWorldQuestionCounts: (level: "board-candidate") => Promise<Record<string, number>>;
  buildBossSession: (worldId: string, level: "board-candidate") => Promise<{ world: unknown; level: string; questions: Array<{ correct: number; feedback: string; options: string[]; [key: string]: any }> }>;
  xpCaps: Record<string, { amount?: number; daily: number }>;
  xpGlobalDailyCap: number;
  recordVerifiedActivityAndSyncStreak: (userId: string, source: "challenge") => Promise<any>;
  createId: () => string;
  now: () => number;
};

export async function handleChallengeLifecycleRoute(
  request: Request, env: Env, url: URL, user: { id: string }, json: JsonResponse, deps: ChallengeDeps,
): Promise<Response | null> {
  const { getBossWorlds, getBossWorldQuestionCounts, buildBossSession, xpCaps, xpGlobalDailyCap,
    recordVerifiedActivityAndSyncStreak, createId, now } = deps;
  if(url.pathname==="/api/challenges" && request.method==="GET"){
          const rows=await env.DB!.prepare("SELECT c.*,CASE WHEN c.challenged_id=? THEN 1 ELSE 0 END AS is_incoming,p1.display_name AS challenger_name,p2.display_name AS challenged_name FROM friend_challenges c JOIN member_profiles p1 ON p1.user_id=c.challenger_id JOIN member_profiles p2 ON p2.user_id=c.challenged_id WHERE (c.challenger_id=? OR c.challenged_id=?) AND NOT EXISTS (SELECT 1 FROM member_friends b WHERE b.status='blocked' AND ((b.user_id=c.challenger_id AND b.friend_user_id=c.challenged_id) OR (b.user_id=c.challenged_id AND b.friend_user_id=c.challenger_id))) ORDER BY c.created_at DESC LIMIT 50").bind(user.id,user.id,user.id).all<any>();
          return json({challenges:rows.results||[]});
        }
        if(url.pathname==="/api/challenges" && request.method==="POST"){
          let body:any;try{body=await request.json()}catch{return json({error:"invalid_json"},400)}
          const target=String(body.friendUserId||"");const kind=String(body.challengeType||"boss");const title=String(body.title||"").trim();const worldId=String(body.worldId||"");
          const world=getBossWorlds().find(item=>item.id===worldId);const counts=world?await getBossWorldQuestionCounts("board-candidate"):{};
          if(!target||target===user.id||kind!=="boss"||!world||!(counts[worldId]>0)||title.length<3||title.length>100)return json({error:"unsupported_or_unavailable_boss_world"},400);
          const caseId="boss-world:"+worldId;
          const friend=await env.DB!.prepare("SELECT 1 FROM member_friends WHERE user_id=? AND friend_user_id=? AND status='accepted'").bind(user.id,target).first();
          if(!friend)return json({error:"friendship_required"},403);
          const id=createId();const expires=new Date(now()+7*86400000).toISOString();
          await env.DB!.prepare("INSERT INTO friend_challenges(id,challenger_id,challenged_id,challenge_type,title,case_id,expires_at,status) VALUES(?,?,?,?,?,?,?,'pending')").bind(id,user.id,target,kind,title,caseId,expires).run();
          return json({id,status:"pending",expiresAt:expires},201);
        }
        if(url.pathname.startsWith("/api/challenges/") && request.method==="POST"){
          const parts=url.pathname.split("/");const id=parts[3];const action=parts[4];
          const challenge=await env.DB!.prepare("SELECT * FROM friend_challenges WHERE id=? AND (challenger_id=? OR challenged_id=?)").bind(id,user.id,user.id).first<any>();
          if(!challenge)return json({error:"challenge_not_found"},404);
          const blockedPair=await env.DB!.prepare("SELECT 1 FROM member_friends WHERE status='blocked' AND ((user_id=? AND friend_user_id=?) OR (user_id=? AND friend_user_id=?)) LIMIT 1").bind(challenge.challenger_id,challenge.challenged_id,challenge.challenged_id,challenge.challenger_id).first();
          if(blockedPair)return json({error:"member_blocked"},403);
          if(action==="accept"){
            if(challenge.challenged_id!==user.id||challenge.status!=="pending")return json({error:"cannot_accept"},403);
            if(Date.parse(challenge.expires_at)<=now()){await env.DB!.prepare("UPDATE friend_challenges SET status='expired' WHERE id=?").bind(id).run();return json({error:"challenge_expired"},410);}
            await env.DB!.prepare("UPDATE friend_challenges SET status='active',accepted_at=CURRENT_TIMESTAMP WHERE id=?").bind(id).run();return json({status:"active"});
          }
          if(action==="start"){
            if(challenge.status!=="active"||Date.parse(challenge.expires_at)<=now())return json({error:"challenge_not_active"},409);
            if(challenge.challenge_type!=="boss"||!String(challenge.case_id||"").startsWith("boss-world:"))return json({error:"verified_boss_exam_required"},400);
            const worldId=String(challenge.case_id).slice("boss-world:".length);
            const existing=await env.DB!.prepare("SELECT * FROM friend_challenge_attempts WHERE challenge_id=? AND user_id=?").bind(id,user.id).first<any>();
            if(existing?.status==="submitted")return json({error:"attempt_already_submitted"},409);
            if(existing?.status==="started"&&Date.parse(existing.expires_at)>now())return json({attemptId:existing.id,session:JSON.parse(existing.session_json)});
            const session=await buildBossSession(worldId,"board-candidate");
            const safeSession={world:session.world,level:session.level,caseBrief:null,questions:session.questions.map(({correct,feedback,...question})=>({...question,correct:-1,feedback:""}))};
            const answerKey=JSON.stringify(session.questions.map(question=>({correct:question.correct,optionCount:question.options.length,feedback:question.feedback})));
            const attemptId=createId();const attemptExpires=new Date(Math.min(now()+90*60*1000,Date.parse(challenge.expires_at))).toISOString();
            await env.DB!.prepare("INSERT INTO friend_challenge_attempts(id,challenge_id,user_id,world_id,session_json,answer_key_json,status,expires_at) VALUES(?,?,?,?,?,?,'started',?) ON CONFLICT(challenge_id,user_id) DO UPDATE SET id=excluded.id,world_id=excluded.world_id,session_json=excluded.session_json,answer_key_json=excluded.answer_key_json,status='started',expires_at=excluded.expires_at,answers_json=NULL,submitted_at=NULL").bind(attemptId,id,user.id,worldId,JSON.stringify(safeSession),answerKey,attemptExpires).run();
            return json({attemptId,session:safeSession});
          }
          if(action==="answer"){
            if(challenge.status!=="active"||Date.parse(challenge.expires_at)<=now())return json({error:"challenge_not_active"},409);
            let body:any;try{body=await request.json()}catch{return json({error:"invalid_json"},400)}
            const attempt=await env.DB!.prepare("SELECT * FROM friend_challenge_attempts WHERE id=? AND challenge_id=? AND user_id=? AND status='started'").bind(String(body?.attemptId||""),id,user.id).first<any>();
            if(!attempt||Date.parse(attempt.expires_at)<=now())return json({error:"challenge_attempt_not_found_or_expired"},409);
            const key=JSON.parse(attempt.answer_key_json) as {correct:number;optionCount:number;feedback:string}[];
            const index=Number(body?.index),selected=Number(body?.answer);
            if(!Number.isInteger(index)||index!==Number(attempt.next_index)||index<0||index>=key.length||!Number.isInteger(selected)||selected < -1||selected>=key[index].optionCount)return json({error:"invalid_or_out_of_order_answer"},400);
            const correct=selected>=0&&selected===key[index].correct;
            const prior=JSON.parse(attempt.answers_json||"[]") as number[];const nextAnswers=[...prior,selected];
            const saved=await env.DB!.prepare("UPDATE friend_challenge_attempts SET answers_json=?,next_index=next_index+1 WHERE id=? AND status='started' AND next_index=?").bind(JSON.stringify(nextAnswers),attempt.id,index).run();
            if(!saved.meta?.changes)return json({error:"answer_already_recorded"},409);
            return json({correct,nextIndex:index+1,feedback:key[index].feedback||""});
          }
          if(action==="submit"){
            if(challenge.status!=="active"||Date.parse(challenge.expires_at)<=now())return json({error:"challenge_not_active"},409);
            let body:any;try{body=await request.json()}catch{return json({error:"invalid_json"},400)}
            if(challenge.challenge_type!=="boss")return json({error:"verified_boss_exam_required"},400);
            if(String(challenge.case_id||"").startsWith("boss-world:")){
              const attempt=await env.DB!.prepare("SELECT * FROM friend_challenge_attempts WHERE id=? AND challenge_id=? AND user_id=? AND status='started'").bind(String(body?.attemptId||""),id,user.id).first<any>();
              if(!attempt||Date.parse(attempt.expires_at)<=now())return json({error:"challenge_attempt_not_found_or_expired"},409);
              const key=JSON.parse(attempt.answer_key_json) as {correct:number;optionCount:number}[];
              const recordedAnswers=JSON.parse(attempt.answers_json||"[]") as number[];
              if(!recordedAnswers.length||recordedAnswers.length!==Number(attempt.next_index))return json({error:"no_recorded_answers"},400);
              const completedAnswers=[...recordedAnswers,...Array(Math.max(0,key.length-recordedAnswers.length)).fill(-1)];
              const score=completedAnswers.reduce((total:number,value:number,index:number)=>total+(value===key[index].correct?1:0),0);
              const maxScore=key.length;
              const col=challenge.challenger_id===user.id?"challenger_score":"challenged_score";const maxCol=challenge.challenger_id===user.id?"challenger_max":"challenged_max";
              const challengeXP=Math.max(0,Math.round(30*score/Math.max(1,maxScore)));
              const statements=[
                env.DB!.prepare("UPDATE friend_challenge_attempts SET status='submitted',answers_json=?,submitted_at=CURRENT_TIMESTAMP WHERE id=? AND status='started'").bind(JSON.stringify(completedAnswers),attempt.id),
                env.DB!.prepare("UPDATE friend_challenges SET "+col+"=?, "+maxCol+"=?,status=CASE WHEN (challenger_id=? AND challenged_score IS NOT NULL) OR (challenged_id=? AND challenger_score IS NOT NULL) THEN 'completed' ELSE status END WHERE id=? AND "+col+" IS NULL").bind(score,maxScore,user.id,user.id,id)
              ];
              if(challengeXP>0)statements.push(env.DB!.prepare(
                "INSERT OR IGNORE INTO xp_transactions(id,user_id,source,amount,idempotency_key,metadata_json) SELECT ?,?,'case',?,?,? WHERE (SELECT COALESCE(SUM(amount),0) FROM xp_transactions WHERE user_id=? AND created_at>=date('now')) + ? <= ? AND (SELECT COALESCE(SUM(amount),0) FROM xp_transactions WHERE user_id=? AND source='case' AND created_at>=date('now')) + ? <= ?"
              ).bind(createId(),user.id,challengeXP,"challenge-case:"+id,JSON.stringify({challengeId:id,score,maxScore}),user.id,challengeXP,xpGlobalDailyCap,user.id,challengeXP,xpCaps.case.daily));
              const results=await env.DB!.batch(statements);
              if(!results[0]?.meta?.changes||!results[1]?.meta?.changes)return json({error:"score_already_submitted"},409);
              const awardedXP=challengeXP>0&&results[2]?.meta?.changes?challengeXP:0;
              const updated=await env.DB!.prepare("SELECT * FROM friend_challenges WHERE id=?").bind(id).first<any>();
              const streak=await recordVerifiedActivityAndSyncStreak(user.id,"challenge");
              return json({status:updated.status,score,maxScore,awardedXP,challenge:updated,streak});
            }
            if(!["facial-trauma","panfacial-trauma"].includes(challenge.case_id||""))return json({error:"verified_boss_exam_required"},400);
            const answers=body?.answers;
            const answerKeys:Record<string,number[]>={"facial-trauma":[1,1,1,1,1,1,1,1,1],"panfacial-trauma":[1,1,1,1,1,1,1,1]};
            const key=answerKeys[challenge.case_id];
            if(!Array.isArray(answers)||!key||answers.length!==key.length||answers.some((value:any)=>!Number.isInteger(value)||value<0||value>3))return json({error:"invalid_exam_answers"},400);
            const score=answers.reduce((total:number,value:number,index:number)=>total+(value===key[index]?1:0),0);
            const maxScore=key.length;
            const col=challenge.challenger_id===user.id?"challenger_score":"challenged_score";const maxCol=challenge.challenger_id===user.id?"challenger_max":"challenged_max";
            if(challenge[col]!==null)return json({error:"score_already_submitted"},409);
            const challengeXP=Math.max(0,Math.round(30*score/Math.max(1,maxScore)));
            const statements=[env.DB!.prepare("UPDATE friend_challenges SET "+col+"=?, "+maxCol+"=?,status=CASE WHEN (challenger_id=? AND challenged_score IS NOT NULL) OR (challenged_id=? AND challenger_score IS NOT NULL) THEN 'completed' ELSE status END WHERE id=? AND "+col+" IS NULL").bind(score,maxScore,user.id,user.id,id)];
            if(challengeXP>0)statements.push(env.DB!.prepare(
              "INSERT OR IGNORE INTO xp_transactions(id,user_id,source,amount,idempotency_key,metadata_json) SELECT ?,?,'case',?,?,? WHERE (SELECT COALESCE(SUM(amount),0) FROM xp_transactions WHERE user_id=? AND created_at>=date('now')) + ? <= ? AND (SELECT COALESCE(SUM(amount),0) FROM xp_transactions WHERE user_id=? AND source='case' AND created_at>=date('now')) + ? <= ?"
            ).bind(createId(),user.id,challengeXP,"challenge-case:"+id,JSON.stringify({challengeId:id,score,maxScore}),user.id,challengeXP,xpGlobalDailyCap,user.id,challengeXP,xpCaps.case.daily));
            const submitResults=await env.DB!.batch(statements);
            if(!submitResults[0]?.meta?.changes)return json({error:"score_already_submitted"},409);
            const awardedXP=challengeXP>0&&submitResults[1]?.meta?.changes?challengeXP:0;
            const updated=await env.DB!.prepare("SELECT * FROM friend_challenges WHERE id=?").bind(id).first<any>();
            const streak=await recordVerifiedActivityAndSyncStreak(user.id,"challenge");
            return json({status:updated.status,score,maxScore,awardedXP,challenge:updated,streak});
          }
          return json({error:"unknown_action"},404);
        }
  return null;
}
