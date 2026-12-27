import { freeFlaps } from "../../src/data/freeFlapAtlas";
import { createFreeFlapDrills } from "../../src/engines/freeFlapDrillEngine";
import type { Env } from "../index";

type User = { id: string };
type XpCaps = Record<string, { amount: number; daily: number }>;
type Dependencies = {
  user: User;
  json(data: unknown, status?: number): Response;
  xpCaps: XpCaps;
  xpGlobalDailyCap: number;
  recordVerifiedActivityAndSyncStreak(userId: string, source: "flap_drill"): Promise<unknown>;
};

/**
 * Handles authenticated Free Flap Drill session creation and answer writes.
 * Session authentication and profile initialization remain in the Worker entrypoint.
 */
export async function handleFlapDrillRoutes(
  request: Request,
  env: Env,
  url: URL,
  dependencies: Dependencies,
): Promise<Response | null> {
  const { user, json, xpCaps, xpGlobalDailyCap, recordVerifiedActivityAndSyncStreak } = dependencies;

  if (url.pathname === "/api/flap-drills/start" && request.method === "POST") {
    if (!env.DB) return json({ error: "database_not_configured" }, 503);
    const recent = await env.DB.prepare("SELECT COUNT(*) AS total FROM verified_flap_drill_sessions WHERE user_id=? AND created_at>=datetime('now','-1 day')").bind(user.id).first<{ total: number }>();
    if (Number(recent?.total || 0) >= 20) return json({ error: "flap_drill_daily_limit", cap: 20 }, 429);
    const generated = createFreeFlapDrills(freeFlaps, crypto.randomUUID());
    const answerKey: any[] = [];
    const questions = generated.map(({ id, flapId, kind, question, options, correctOptionId, explanation }) => {
      const optionIdMap = new Map(options.map(option => [option.id, crypto.randomUUID()]));
      answerKey.push({ id, correctOptionId: optionIdMap.get(correctOptionId)!, explanation });
      return { id, flapId, kind, question, options: options.map(option => ({ id: optionIdMap.get(option.id)!, text: option.text })) };
    });
    const sessionId = crypto.randomUUID();
    const expiresAt = new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString();
    const created = await env.DB.prepare("INSERT INTO verified_flap_drill_sessions(id,user_id,questions_json,answer_key_json,expires_at) SELECT ?,?,?,?,? WHERE (SELECT COUNT(*) FROM verified_flap_drill_sessions WHERE user_id=? AND created_at>=datetime('now','-1 day')) < 20")
      .bind(sessionId, user.id, JSON.stringify(questions), JSON.stringify(answerKey), expiresAt, user.id).run();
    if (!(created.meta?.changes || 0)) return json({ error: "flap_drill_daily_limit", cap: 20 }, 429);
    return json({ sessionId, questions, expiresAt }, 201);
  }

  const flapAnswerMatch = url.pathname.match(/^\/api\/flap-drills\/([^/]+)\/answer$/);
  if (flapAnswerMatch && request.method === "POST") {
    if (!env.DB) return json({ error: "database_not_configured" }, 503);
    const sessionId = flapAnswerMatch[1];
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(sessionId)) return json({ error: "invalid_flap_drill_session_id" }, 400);
    let body: any;
    try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
    const index = body?.index;
    const optionId = typeof body?.optionId === "string" ? body.optionId.trim() : "";
    if (typeof index !== "number" || !Number.isInteger(index) || index < 0 || !optionId || optionId.length > 180) return json({ error: "invalid_flap_drill_answer" }, 400);
    const session = await env.DB.prepare("SELECT id,questions_json,answer_key_json,answers_json,next_index,status,expires_at,last_activity_at FROM verified_flap_drill_sessions WHERE id=? AND user_id=?")
      .bind(sessionId, user.id).first<{ id: string; questions_json: string; answer_key_json: string; answers_json: string; next_index: number; status: string; expires_at: string; last_activity_at: string }>();
    if (!session) return json({ error: "flap_drill_session_not_found" }, 404);
    if (session.status === "expired") return json({ error: "flap_drill_session_expired" }, 410);
    if (session.status !== "started") return json({ error: "flap_drill_session_not_active" }, 409);
    const expiresAt = Date.parse(session.expires_at);
    if (!Number.isFinite(expiresAt) || expiresAt <= Date.now()) {
      await env.DB.prepare("UPDATE verified_flap_drill_sessions SET status='expired' WHERE id=? AND user_id=? AND status='started'").bind(sessionId, user.id).run();
      return json({ error: "flap_drill_session_expired" }, 410);
    }
    if (index !== Number(session.next_index)) return json({ error: "flap_drill_answer_out_of_order", expectedIndex: Number(session.next_index) }, 409);
    let questions: any[];
    let answerKey: any[];
    let answers: any[];
    try {
      questions = JSON.parse(session.questions_json);
      answerKey = JSON.parse(session.answer_key_json);
      answers = JSON.parse(session.answers_json || "[]");
    } catch {
      return json({ error: "flap_drill_session_corrupt" }, 500);
    }
    const question = questions[index];
    const key = answerKey[index];
    if (!question || !key || question.id !== key.id || !Array.isArray(question.options) || !question.options.some((option: any) => option?.id === optionId)) return json({ error: "invalid_flap_drill_option" }, 400);
    const lastActivity = Date.parse(String(session.last_activity_at || "").replace(" ", "T") + "Z");
    if (Number.isFinite(lastActivity) && Date.now() - lastActivity < 2000) return json({ error: "flap_drill_answer_too_fast", minimumIntervalSeconds: 2 }, 429);
    const correct = optionId === key.correctOptionId;
    const drillDay = new Date().toISOString().slice(0, 10);
    const questionKey = String(question.id);
    const nextIndex = index + 1;
    const completed = nextIndex >= questions.length;
    const nextAnswers = [...answers, { index, optionId, correct, answeredAt: new Date().toISOString() }];
    const statements: any[] = [
      env.DB.prepare("UPDATE verified_flap_drill_sessions SET answers_json=?,next_index=next_index+1,last_activity_at=CURRENT_TIMESTAMP,status=CASE WHEN next_index+1>=? THEN 'completed' ELSE status END,completed_at=CASE WHEN next_index+1>=? THEN CURRENT_TIMESTAMP ELSE completed_at END WHERE id=? AND user_id=? AND status='started' AND next_index=? AND julianday(expires_at)>julianday('now')")
        .bind(JSON.stringify(nextAnswers), questions.length, questions.length, sessionId, user.id, index)
    ];
    if (correct) {
      const answerPath = "$[" + index + "].optionId";
      statements.push(env.DB.prepare("INSERT OR IGNORE INTO verified_flap_drill_daily_rewards(user_id,drill_day,question_key,xp_amount) SELECT ?,?,?,10 WHERE EXISTS(SELECT 1 FROM verified_flap_drill_sessions WHERE id=? AND user_id=? AND next_index=? AND json_extract(answers_json,?)=?) AND NOT EXISTS(SELECT 1 FROM verified_flap_drill_daily_rewards WHERE user_id=? AND drill_day=? AND question_key=?) AND (SELECT COALESCE(SUM(xp_amount),0) FROM verified_flap_drill_daily_rewards WHERE user_id=? AND drill_day=?) + 10 <= 60 AND (SELECT COALESCE(SUM(amount),0) FROM xp_transactions WHERE user_id=? AND source='recall' AND created_at>=date('now')) + 10 <= ? AND (SELECT COALESCE(SUM(amount),0) FROM xp_transactions WHERE user_id=? AND created_at>=date('now')) + 10 <= ?")
        .bind(user.id, drillDay, questionKey, sessionId, user.id, nextIndex, answerPath, optionId, user.id, drillDay, questionKey, user.id, drillDay, user.id, xpCaps.recall.daily, user.id, xpGlobalDailyCap));
      const idempotencyKey = "flap-drill:" + drillDay + ":" + questionKey;
      statements.push(env.DB.prepare("INSERT OR IGNORE INTO xp_transactions(id,user_id,source,amount,idempotency_key,metadata_json) SELECT ?,?,'recall',10,?,? WHERE EXISTS(SELECT 1 FROM verified_flap_drill_daily_rewards WHERE user_id=? AND drill_day=? AND question_key=?)")
        .bind(crypto.randomUUID(), user.id, idempotencyKey, JSON.stringify({ verification: "server-flap-drill", sessionId, questionKey }), user.id, drillDay, questionKey));
    }
    const results = await env.DB.batch(statements);
    if (!(results[0]?.meta?.changes || 0)) return json({ error: "flap_drill_answer_conflict" }, 409);
    const awardedXP = correct && (results[2]?.meta?.changes || 0) > 0 ? 10 : 0;
    if (awardedXP) await env.DB.prepare("UPDATE verified_flap_drill_sessions SET awarded_xp=awarded_xp+? WHERE id=? AND user_id=?").bind(awardedXP, sessionId, user.id).run();
    const [reward, dailyTotal, recallTotal, globalTotal] = correct ? await Promise.all([
      env.DB.prepare("SELECT xp_amount FROM verified_flap_drill_daily_rewards WHERE user_id=? AND drill_day=? AND question_key=?").bind(user.id, drillDay, questionKey).first<{ xp_amount: number }>(),
      env.DB.prepare("SELECT COALESCE(SUM(xp_amount),0) AS total FROM verified_flap_drill_daily_rewards WHERE user_id=? AND drill_day=?").bind(user.id, drillDay).first<{ total: number }>(),
      env.DB.prepare("SELECT COALESCE(SUM(amount),0) AS total FROM xp_transactions WHERE user_id=? AND source='recall' AND created_at>=date('now')").bind(user.id).first<{ total: number }>(),
      env.DB.prepare("SELECT COALESCE(SUM(amount),0) AS total FROM xp_transactions WHERE user_id=? AND created_at>=date('now')").bind(user.id).first<{ total: number }>()
    ]) : [null, null, null, null];
    const dailyCapReached = correct && !reward && (Number(dailyTotal?.total || 0) + 10 > 60 || Number(recallTotal?.total || 0) + 10 > xpCaps.recall.daily || Number(globalTotal?.total || 0) + 10 > xpGlobalDailyCap);
    const streak = await recordVerifiedActivityAndSyncStreak(user.id, "flap_drill");
    return json({ correct, correctOptionId: key.correctOptionId, explanation: key.explanation, nextIndex, completed, awardedXP, duplicate: correct && !!reward && awardedXP === 0, dailyCapReached, streak });
  }

  return null;
}
