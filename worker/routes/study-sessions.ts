import type { Env } from "../index";

type StudySessionUser = { id: string };
type StudySessionXpCaps = Record<string, { amount: number; daily: number }>;

type StudySessionsDependencies = {
  user: StudySessionUser;
  json(data: unknown, status?: number): Response;
  xpCaps: StudySessionXpCaps;
  xpGlobalDailyCap: number;
  recordVerifiedActivityAndSyncStreak(userId: string, source: "study"): Promise<unknown>;
};

/**
 * Handles the authenticated study-session lifecycle.
 * Authentication and profile initialization remain in the Worker entrypoint.
 */
export async function handleStudySessionsRoute(
  request: Request,
  env: Env,
  url: URL,
  dependencies: StudySessionsDependencies,
): Promise<Response | null> {
  const { user, json } = dependencies;
  if (!env.DB) {
    if (
      (url.pathname === "/api/study-sessions/start" ||
        (url.pathname.startsWith("/api/study-sessions/") &&
          (url.pathname.endsWith("/stage") || url.pathname.endsWith("/complete")))) &&
      request.method === "POST"
    ) return json({ error: "database_not_configured" }, 503);
    return null;
  }

  if (url.pathname === "/api/study-sessions/start" && request.method === "POST") {
    let body: any;
    try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
    const topicKey = typeof body?.topic === "string" ? body.topic.trim().slice(0, 220) : "";
    if (topicKey.length < 3 || !topicKey.includes("::")) return json({ error: "invalid_study_topic" }, 400);
    const pilotTopics = new Set([
      "Reconstructive ladder", "Tissue expansion", "Vascularized composite allografts and transplant immunology",
      "Microsurgery", "Biomaterials", "Negative Pressure Wound Therapy", "Lasers", "Anesthesia",
      "Pain management in plastic surgery", "Photography", "Complication prevention", "Skin anatomy",
      "Wound closure", "Scar management", "Skin grafting", "Benign and Premalignant Skin Lesions", "Burns",
      "Vascular anomalies", "Congenital melanocytic nevi", "Melanoma", "Non-melanoma skin cancer",
      "Head and neck embryology", "Surgical treatment of migraine headaches", "Craniosynostosis",
      "Craniofacial clefts", "Distraction osteogenesis", "Cleft lip", "Cleft palate", "Pierre Robin sequence",
      "Velopharyngeal dysfunction", "Microtia", "Prominent ear", "Otoplasty", "Facial soft-tissue trauma",
      "Basic oral surgery",
    ]);
    const topicName = topicKey.split("::").pop() || "";
    const sessionType = pilotTopics.has(topicName) ? "pilot" : "framework";
    const recent = await env.DB.prepare(
      "SELECT COUNT(*) AS count FROM verified_study_sessions WHERE user_id=? AND created_at>=datetime('now','-1 day')",
    ).bind(user.id).first<{ count: number }>();
    if ((recent?.count || 0) >= 30) return json({ error: "study_session_daily_limit" }, 429);
    const id = crypto.randomUUID();
    await env.DB.prepare(
      "INSERT INTO verified_study_sessions(id,user_id,topic_key,session_type,expires_at) VALUES(?,?,?,?,datetime('now','+3 hours'))",
    ).bind(id, user.id, topicKey, sessionType).run();
    return json({ sessionId: id, sessionType });
  }

  if (url.pathname.startsWith("/api/study-sessions/") && url.pathname.endsWith("/stage") && request.method === "POST") {
    let body: any;
    try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
    const id = url.pathname.split("/")[3] || "";
    const stage = Number(body?.stage);
    if (!/^[0-9a-f-]{36}$/i.test(id) || !Number.isInteger(stage) || stage < 0 || stage > 3)
      return json({ error: "invalid_study_stage" }, 400);
    const session = await env.DB.prepare(
      "SELECT completed_stage_mask,status,expires_at,last_activity_at FROM verified_study_sessions WHERE id=? AND user_id=?",
    ).bind(id, user.id).first<{ completed_stage_mask: number; status: string; expires_at: string; last_activity_at: string }>();
    if (!session) return json({ error: "study_session_not_found" }, 404);
    if (session.status !== "started" || Date.parse(session.expires_at.replace(" ", "T") + "Z") <= Date.now())
      return json({ error: "study_session_expired" }, 409);
    const sinceLastActivity = Date.now() - Date.parse(session.last_activity_at.replace(" ", "T") + "Z");
    if (sinceLastActivity < 3000) return json({ error: "study_stage_too_fast", minimumIntervalSeconds: 3 }, 409);
    const bit = 1 << stage;
    if ((session.completed_stage_mask & bit) !== 0) return json({ recorded: true, duplicate: true });
    await env.DB.prepare(
      "UPDATE verified_study_sessions SET completed_stage_mask=completed_stage_mask | ?,last_activity_at=CURRENT_TIMESTAMP WHERE id=? AND user_id=? AND status='started'",
    ).bind(bit, id, user.id).run();
    return json({ recorded: true, stage });
  }

  if (url.pathname.startsWith("/api/study-sessions/") && url.pathname.endsWith("/complete") && request.method === "POST") {
    const id = url.pathname.split("/")[3] || "";
    if (!/^[0-9a-f-]{36}$/i.test(id)) return json({ error: "invalid_study_session" }, 400);
    const session = await env.DB.prepare(
      "SELECT topic_key,session_type,completed_stage_mask,status,awarded_xp,created_at,expires_at FROM verified_study_sessions WHERE id=? AND user_id=?",
    ).bind(id, user.id).first<{
      topic_key: string; session_type: string; completed_stage_mask: number; status: string;
      awarded_xp: number; created_at: string; expires_at: string;
    }>();
    if (!session) return json({ error: "study_session_not_found" }, 404);
    if (session.status === "completed") return json({ completed: true, awardedXP: session.awarded_xp, duplicate: true });
    if (session.status !== "started" || Date.parse(session.expires_at.replace(" ", "T") + "Z") <= Date.now())
      return json({ error: "study_session_expired" }, 409);
    const elapsedMs = Date.now() - Date.parse(session.created_at.replace(" ", "T") + "Z");
    const minimumMs = session.session_type === "pilot" ? 90000 : 45000;
    if (elapsedMs < minimumMs) return json({ error: "study_session_too_short", minimumSeconds: Math.ceil(minimumMs / 1000) }, 409);
    if (session.session_type === "framework" && (session.completed_stage_mask & 15) !== 15)
      return json({ error: "study_stages_incomplete", requiredStages: [0, 1, 2, 3] }, 409);
    const reward = session.session_type === "pilot" ? 80 : 40;
    const key = "study-session:" + id;
    const inserted = await env.DB.prepare(
      "INSERT OR IGNORE INTO xp_transactions(id,user_id,source,amount,idempotency_key,metadata_json) SELECT ?,?,'learn',?,?,? WHERE (SELECT COALESCE(SUM(amount),0) FROM xp_transactions WHERE user_id=? AND created_at>=date('now')) + ? <= ? AND (SELECT COALESCE(SUM(amount),0) FROM xp_transactions WHERE user_id=? AND source='learn' AND created_at>=date('now')) + ? <= ?",
    ).bind(
      crypto.randomUUID(), user.id, reward, key,
      JSON.stringify({ topic: session.topic_key, sessionType: session.session_type, verification: "server-study-session" }),
      user.id, reward, dependencies.xpGlobalDailyCap, user.id, reward, dependencies.xpCaps.learn.daily,
    ).run();
    let awardedXP = (inserted.meta?.changes || 0) === 1 ? reward : 0;
    if (awardedXP === 0) {
      const priorAward = await env.DB.prepare(
        "SELECT amount FROM xp_transactions WHERE user_id=? AND idempotency_key=?",
      ).bind(user.id, key).first<{ amount: number }>();
      if (priorAward) awardedXP = priorAward.amount;
    }
    await env.DB.prepare(
      "UPDATE verified_study_sessions SET status='completed',awarded_xp=?,completed_at=CURRENT_TIMESTAMP,last_activity_at=CURRENT_TIMESTAMP WHERE id=? AND user_id=? AND status='started'",
    ).bind(awardedXP, id, user.id).run();
    const streak = await dependencies.recordVerifiedActivityAndSyncStreak(user.id, "study");
    return json({ completed: true, awardedXP, duplicate: false, streak });
  }

  return null;
}
