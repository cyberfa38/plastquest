/** Verified Boss Exam attempt routes. */
import type { Env } from "../index";

type JsonResponse = (body: unknown, status?: number) => Response;
type BossLevel = "medical-student" | "junior-resident" | "board-candidate";
type BossSource = {
  buildBossSession: (worldId: string, level: BossLevel) => Promise<any>;
  getBossWorlds: () => Array<{ id: string }>;
  isStaticCaseBossWorld: (worldId: string) => boolean;
  buildStaticCaseBossSession: (worldId: string, level: BossLevel) => any;
  xpCaps: Record<string, { amount: number; daily: number }>;
  xpGlobalDailyCap: number;
  recordVerifiedActivityAndSyncStreak: (userId: string, source: "boss") => Promise<any>;
  createId: () => string;
  now: () => number;
};

export async function handleBossExamsRoute(
  request: Request,
  env: Env,
  url: URL,
  user: { id: string },
  json: JsonResponse,
  source: BossSource,
): Promise<Response | null> {
  const { buildBossSession, getBossWorlds, isStaticCaseBossWorld, buildStaticCaseBossSession,
    xpCaps, xpGlobalDailyCap, recordVerifiedActivityAndSyncStreak, createId, now } = source;
  if(url.pathname==="/api/boss-exams/start" && request.method==="POST"){
          let body:any;try{body=await request.json()}catch{return json({error:"invalid_json"},400)}
          const worldId=String(body?.worldId||"");
          const level=String(body?.level||"board-candidate");
          if(!["medical-student","junior-resident","board-candidate"].includes(level))return json({error:"invalid_boss_level"},400);
          if(isStaticCaseBossWorld(worldId)&&level!=="board-candidate")return json({error:"case_boss_requires_board_candidate_level"},400);
          const world=getBossWorlds().find(item=>item.id===worldId);
          if(!world&&!isStaticCaseBossWorld(worldId))return json({error:"boss_world_not_found"},404);
          const session: { world: unknown; level: BossLevel; caseBrief: string; questions: Array<{ correct: number; feedback: string; options: string[]; criticalSafety?: boolean; [key: string]: any }> } = isStaticCaseBossWorld(worldId)?buildStaticCaseBossSession(worldId,level as BossLevel):await buildBossSession(worldId,level as BossLevel);
          const safeSession={world:session.world,level:session.level,caseBrief:session.caseBrief,questions:session.questions.map(({correct,feedback,...question})=>({...question,correct:-1,feedback:""}))};
          const answerKey=JSON.stringify(session.questions.map(question=>({correct:question.correct,optionCount:question.options.length,feedback:question.feedback,criticalSafety:question.criticalSafety===true})));
          const attemptId=createId();
          const expiresAt=new Date(now()+90*60*1000).toISOString();
          await env.DB!.prepare("INSERT INTO verified_boss_exam_attempts(id,user_id,world_id,level,session_json,answer_key_json,expires_at) VALUES(?,?,?,?,?,?,?)")
            .bind(attemptId,user.id,worldId,level,JSON.stringify(safeSession),answerKey,expiresAt).run();
          return json({attemptId,session:safeSession,expiresAt},201);
        }
        if(url.pathname.startsWith("/api/boss-exams/") && request.method==="POST"){
          const routeParts=url.pathname.split("/");
          const attemptId=routeParts[3];
          const action=routeParts[4];
          if(!attemptId||!["answer","submit"].includes(action||""))return json({error:"unknown_boss_exam_action"},404);
          const attempt=await env.DB!.prepare("SELECT * FROM verified_boss_exam_attempts WHERE id=? AND user_id=?").bind(attemptId,user.id).first<any>();
          if(!attempt)return json({error:"boss_exam_attempt_not_found"},404);
          if(action==="answer"){
            if(attempt.status!=="started"||Date.parse(attempt.expires_at)<=now())return json({error:"boss_exam_attempt_expired"},410);
            let body:any;try{body=await request.json()}catch{return json({error:"invalid_json"},400)}
            const index=Number(body?.index);const answer=Number(body?.answer);
            const key=JSON.parse(attempt.answer_key_json||"[]") as Array<{correct:number;optionCount:number;feedback:string}>;
            const answers=JSON.parse(attempt.answers_json||"[]") as number[];
            if(!Number.isInteger(index)||index!==Number(attempt.next_index)||index<0||index>=key.length)return json({error:"answer_out_of_sequence"},409);
            if(!Number.isInteger(answer)||answer < -1 || answer>=key[index].optionCount)return json({error:"invalid_answer"},400);
            answers.push(answer);
            const saved=await env.DB!.prepare("UPDATE verified_boss_exam_attempts SET answers_json=?,next_index=next_index+1 WHERE id=? AND user_id=? AND status='started' AND next_index=?")
              .bind(JSON.stringify(answers),attemptId,user.id,index).run();
            if(!saved.meta?.changes)return json({error:"answer_already_recorded"},409);
            return json({recorded:true,correct:answer===key[index].correct,correctIndex:key[index].correct,feedback:key[index].feedback,nextIndex:index+1});
          }
          if(attempt.status==="submitted")return json({score:Number(attempt.score)||0,maxScore:Number(attempt.max_score)||0,awardedXP:Number(attempt.awarded_xp)||0,duplicate:true});
          if(attempt.status!=="started"||Date.parse(attempt.expires_at)<=now())return json({error:"boss_exam_attempt_expired"},410);
          let body:any={};try{body=await request.json()}catch{return json({error:"invalid_json"},400)}
          const key=JSON.parse(attempt.answer_key_json||"[]") as Array<{correct:number;optionCount:number;feedback:string;criticalSafety?:boolean}>;
          const answers=JSON.parse(attempt.answers_json||"[]") as number[];
          const earlyTermination=body?.earlyTermination===true;
          const criticalFailure=answers.some((value:number,index:number)=>value!==key[index]?.correct&&key[index]?.criticalSafety===true);
          if(!key.length||answers.length>key.length||Number(attempt.next_index)!==answers.length||(!earlyTermination&&answers.length!==key.length)||(earlyTermination&&(!answers.length||answers.length===key.length||!criticalFailure)))return json({error:"boss_exam_incomplete",answered:answers.length,total:key.length},409);
          const completedAnswers=[...answers,...Array(Math.max(0,key.length-answers.length)).fill(-1)];
          let sessionData:any={};try{sessionData=JSON.parse(attempt.session_json||"{}")}catch{}
          const bossQuestions=Array.isArray(sessionData.questions)?sessionData.questions:[];
          const rematchStatements=[];
          for(let index=0;index<answers.length;index++){
            if(answers[index]===key[index]?.correct)continue;
            const question=bossQuestions[index]||{};
            const title=String(question.title||question.id||"Question "+(index+1)).slice(0,180);
            const caseId="boss-"+String(attempt.world_id);
            const weakPointKey=caseId+"::"+title;
            const questionJson=JSON.stringify({title,question:String(question.question||""),options:Array.isArray(question.options)?question.options:[],correct:key[index].correct,feedback:String(key[index].feedback||""),source:String(question.source||"")});
            rematchStatements.push(env.DB!.prepare("INSERT INTO verified_rematch_questions(user_id,weak_point_key,case_id,question_id,question_json,correct_index,source_attempt_id) VALUES(?,?,?,?,?,?,?) ON CONFLICT(user_id,weak_point_key) DO UPDATE SET case_id=excluded.case_id,question_id=excluded.question_id,question_json=excluded.question_json,correct_index=excluded.correct_index,source_attempt_id=excluded.source_attempt_id,misses=verified_rematch_questions.misses+1,correct_streak=0,mastered=0,last_missed_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP")
              .bind(user.id,weakPointKey,caseId,String(question.id||title).slice(0,180),questionJson,key[index].correct,attemptId));
          }
          const score=completedAnswers.reduce((total:number,value:number,index:number)=>total+(value===key[index].correct?1:0),0);
          const maxScore=key.length;
          const previous=await env.DB!.prepare("SELECT COUNT(*) AS count FROM verified_boss_exam_attempts WHERE user_id=? AND world_id=? AND status='submitted'").bind(user.id,attempt.world_id).first<{count:number}>();
          const baseAward=(Number(previous?.count)||0)===0?100:25;
          const requestedAward=baseAward+score*5;
          const parts=Math.ceil(requestedAward/xpCaps.boss.amount);
          const statements=[];
          for(let index=0;index<parts;index++){
            const amount=Math.min(xpCaps.boss.amount,requestedAward-index*xpCaps.boss.amount);
            statements.push(env.DB!.prepare(
              "INSERT OR IGNORE INTO xp_transactions(id,user_id,source,amount,idempotency_key,metadata_json) SELECT ?,?,'boss',?,?,? WHERE (SELECT COALESCE(SUM(amount),0) FROM xp_transactions WHERE user_id=? AND created_at>=date('now')) + ? <= ? AND (SELECT COALESCE(SUM(amount),0) FROM xp_transactions WHERE user_id=? AND source='boss' AND created_at>=date('now')) + ? <= ?"
            ).bind(createId(),user.id,amount,"boss-exam:"+attemptId+":part:"+(index+1),JSON.stringify({attemptId,worldId:attempt.world_id,score,maxScore}),user.id,amount,xpGlobalDailyCap,user.id,amount,xpCaps.boss.daily));
          }
          if(statements.length||rematchStatements.length)await env.DB!.batch([...statements,...rematchStatements]);
          const ledgerPrefix="boss-exam:"+attemptId+":part:";
          const ledger=await env.DB!.prepare("SELECT COALESCE(SUM(amount),0) AS total FROM xp_transactions WHERE user_id=? AND source='boss' AND substr(idempotency_key,1,?)=?").bind(user.id,ledgerPrefix.length,ledgerPrefix).first<{total:number}>();
          const awardedXP=Number(ledger?.total)||0;
          await env.DB!.prepare("UPDATE verified_boss_exam_attempts SET status='submitted',score=?,max_score=?,awarded_xp=?,submitted_at=CURRENT_TIMESTAMP WHERE id=? AND user_id=? AND status='started'")
            .bind(score,maxScore,awardedXP,attemptId,user.id).run();
          const streak=await recordVerifiedActivityAndSyncStreak(user.id,"boss");
          return json({score,maxScore,awardedXP,duplicate:false,streak});
        }
  return null;
}
