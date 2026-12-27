type RankingXpStatement = {
  bind(...values: unknown[]): RankingXpStatement;
  first<T = unknown>(): Promise<T | null>;
  run(): Promise<{ meta?: { changes?: number } }>;
};
type RankingXpDatabase = { prepare(query: string): RankingXpStatement };
type RankingXpEnv = { DB?: RankingXpDatabase };
type RankingXpUser = { id: string };
type RankingXpRule = { amount: number; daily: number };
type RankingXpRules = Record<string, RankingXpRule>;
type RankingXpJson = (body: unknown, status?: number) => Response;

/** Handles client-submitted XP events after server-side eligibility verification. */
export async function handleRankingXpRoute(
  request: Request,
  env: RankingXpEnv,
  url: URL,
  user: RankingXpUser,
  json: RankingXpJson,
  xpCaps: RankingXpRules,
  xpGlobalDailyCap: number,
): Promise<Response | null> {
  if (url.pathname !== "/api/ranking/xp" || request.method !== "POST") return null;
  let body: any;
  try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
  const source = String(body?.source || "");
  const key = String(body?.idempotencyKey || "");
  if (key.startsWith("streak:")) return json({ error: "server_verified_xp_required" }, 403);
  const rule = xpCaps[source];
  if (!rule || key.length < 8 || key.length > 128) return json({ error: "invalid_xp_event" }, 400);
  const requested = Number(body.amount);
  const amount = Math.floor(requested);
  if (!Number.isFinite(amount) || amount < 1 || amount > rule.amount) return json({ error: "xp_amount_out_of_range", max: rule.amount }, 400);
  if (source === "case" && key.startsWith("challenge-case:")) {
    const alreadyAwarded = await env.DB!.prepare("SELECT id FROM xp_transactions WHERE user_id=? AND idempotency_key=?").bind(user.id, key).first();
    if (alreadyAwarded) return json({ awarded: 0, duplicate: true });
    return json({ error: "server_verified_xp_required" }, 403);
  }
  if (source === "case" && !key.startsWith("challenge-case:")) {
    const alreadyAwarded = await env.DB!.prepare("SELECT id FROM xp_transactions WHERE user_id=? AND idempotency_key=?").bind(user.id, key).first();
    if (alreadyAwarded) return json({ awarded: 0, duplicate: true });
    return json({ error: "server_verified_xp_required" }, 403);
  }
  if (source === "boss") {
    const alreadyAwarded = await env.DB!.prepare("SELECT id FROM xp_transactions WHERE user_id=? AND idempotency_key=?").bind(user.id, key).first();
    if (alreadyAwarded) return json({ awarded: 0, duplicate: true });
    return json({ error: "server_verified_xp_required" }, 403);
  }
  if (source === "review") {
    const match = key.match(/^oral-review:([^:]{1,80}):part:([1-3])$/i);
    if (!match) return json({ error: "server_verified_xp_required" }, 403);
    const part = Number(match[2]);
    const expectedAmount = part === 3 ? 5 : 10;
    if (amount !== expectedAmount) return json({ error: "xp_amount_mismatch", expected: expectedAmount }, 400);
    const completed = await env.DB!.prepare("SELECT result_json FROM ai_oral_exam_sessions WHERE id=? AND user_id=? AND status='completed'").bind(match[1], user.id).first<{ result_json: string | null }>();
    let report: any = null;
    try { report = completed?.result_json ? JSON.parse(completed.result_json) : null; } catch {}
    const score = Number(report?.score);
    if (!completed) return json({ error: "oral_review_session_not_completed" }, 403);
    if (report?.maxScore !== 10 || !Number.isFinite(score) || score < 0 || score > 10) return json({ error: "oral_review_report_invalid" }, 403);
  }
  if (source === "quest") {
    const match = key.match(/^quest:(quest-[a-z0-9-]+)(?::part:(\d+))?$/);
    if (!match) return json({ error: "server_verified_xp_required" }, 403);
    const questId = match[1];
    let eligible = false;
    let expectedAmount = 0;
    if (questId === "quest-topics-3") {
      const row = await env.DB!.prepare("SELECT COUNT(DISTINCT topic_key) AS total FROM verified_study_sessions WHERE user_id=? AND status='completed'").bind(user.id).first<{ total: number }>();
      eligible = Number(row?.total || 0) >= 3; expectedAmount = 60;
    } else if (questId === "quest-boss-1") {
      const row = await env.DB!.prepare("SELECT COUNT(*) AS total FROM verified_boss_exam_attempts WHERE user_id=? AND status='submitted'").bind(user.id).first<{ total: number }>();
      eligible = Number(row?.total || 0) >= 1; expectedAmount = 75;
    } else if (questId === "quest-review-5") {
      const [cards, rematches] = await Promise.all([
        env.DB!.prepare("SELECT COUNT(*) AS total FROM verified_flashcard_reviews WHERE user_id=?").bind(user.id).first<{ total: number }>(),
        env.DB!.prepare("SELECT COALESCE(SUM(rematch_attempts),0) AS total FROM verified_rematch_questions WHERE user_id=?").bind(user.id).first<{ total: number }>(),
      ]);
      eligible = Number(cards?.total || 0) + Number(rematches?.total || 0) >= 5; expectedAmount = 50;
    }
    if (!eligible) return json({ error: "server_verified_xp_required" }, 403);
    const part = match[2] ? Number(match[2]) : 1;
    const expectedParts = Math.ceil(expectedAmount / xpCaps.quest.amount);
    const expectedChunk = expectedAmount > xpCaps.quest.amount ? Math.min(xpCaps.quest.amount, expectedAmount - (part - 1) * xpCaps.quest.amount) : expectedAmount;
    if (!Number.isInteger(part) || part < 1 || part > expectedParts || (!match[2] && expectedParts > 1) || (!!match[2] && expectedParts === 1) || amount !== expectedChunk) return json({ error: "xp_amount_mismatch", expected: expectedChunk }, 400);
  }
  if (source === "achievement") {
    const oralMastery = key.match(/^oral-mastery:([^:]{1,80}):(.{1,120})$/);
    if (oralMastery) {
      const completed = await env.DB!.prepare("SELECT result_json FROM ai_oral_exam_sessions WHERE id=? AND user_id=? AND status='completed'").bind(oralMastery[1], user.id).first<{ result_json: string | null }>();
      let report: any = null;
      try { report = completed?.result_json ? JSON.parse(completed.result_json) : null; } catch {}
      const tags = Array.isArray(report?.weakPointTags) ? report.weakPointTags.map((tag: any) => String(tag).trim().toLowerCase()) : [];
      if (!completed || !tags.includes(oralMastery[2].trim().toLowerCase()) || amount !== 50) return json({ error: "server_verified_xp_required" }, 403);
    } else {
      const match = key.match(/^achievement:([a-z0-9-]{1,60})(?::part:(\d+))?$/);
      if (!match) return json({ error: "server_verified_xp_required" }, 403);
      const achievement = match[1];
      const rewards: Record<string, number> = { "first-topic": 50, "topic-explorer": 100, "deep-learner": 200, "first-boss": 75, "exam-ace": 150, "level-5": 250, "level-10": 500, "mastery-100": 200, "review-first": 50, "review-7": 150, "review-30": 400, "master-1": 100, "master-5": 300, "master-10": 750, "elite-reviewer": 1000 };
      const expectedAmount = rewards[achievement];
      if (!expectedAmount) return json({ error: "server_verified_xp_required" }, 403);
      const part = match[2] ? Number(match[2]) : 1;
      const expectedParts = Math.ceil(expectedAmount / xpCaps.achievement.amount);
      const expectedChunk = expectedAmount > xpCaps.achievement.amount ? Math.min(xpCaps.achievement.amount, expectedAmount - (part - 1) * xpCaps.achievement.amount) : expectedAmount;
      if (!Number.isInteger(part) || part < 1 || part > expectedParts || (!match[2] && expectedParts > 1) || amount !== expectedChunk) return json({ error: "xp_amount_mismatch", expected: expectedChunk }, 400);
      const [topics, boss, reviewCards, reviewRematches, mastered, totalXp] = await Promise.all([
        env.DB!.prepare("SELECT COUNT(DISTINCT topic_key) AS total FROM verified_study_sessions WHERE user_id=? AND status='completed'").bind(user.id).first<{ total: number }>(),
        env.DB!.prepare("SELECT COUNT(*) AS total,COALESCE(MAX(CASE WHEN max_score>0 THEN score*100.0/max_score ELSE 0 END),0) AS best FROM verified_boss_exam_attempts WHERE user_id=? AND status='submitted'").bind(user.id).first<{ total: number; best: number }>(),
        env.DB!.prepare("SELECT COUNT(*) AS total FROM verified_flashcard_reviews WHERE user_id=?").bind(user.id).first<{ total: number }>(),
        env.DB!.prepare("SELECT COALESCE(SUM(rematch_attempts),0) AS total FROM verified_rematch_questions WHERE user_id=?").bind(user.id).first<{ total: number }>(),
        env.DB!.prepare("SELECT COUNT(*) AS total FROM verified_rematch_questions WHERE user_id=? AND mastered=1").bind(user.id).first<{ total: number }>(),
        env.DB!.prepare("SELECT COALESCE(SUM(amount),0) AS total FROM xp_transactions WHERE user_id=?").bind(user.id).first<{ total: number }>(),
      ]);
      const topicCount = Number(topics?.total || 0), bossCount = Number(boss?.total || 0);
      const reviewCount = Number(reviewCards?.total || 0) + Number(reviewRematches?.total || 0), masterCount = Number(mastered?.total || 0), xpTotal = Number(totalXp?.total || 0);
      const requirements: Record<string, boolean> = {
        "first-topic": topicCount >= 1, "topic-explorer": topicCount >= 5, "deep-learner": topicCount >= 20,
        "first-boss": bossCount >= 1, "exam-ace": Number(boss?.best || 0) >= 80,
        "level-5": xpTotal + expectedAmount >= 2810, "level-10": xpTotal + expectedAmount >= 7110, "mastery-100": topicCount >= 12,
        "review-first": reviewCount >= 1, "review-7": reviewCount >= 7, "review-30": reviewCount >= 30,
        "master-1": masterCount >= 1, "master-5": masterCount >= 5, "master-10": masterCount >= 10,
        "elite-reviewer": reviewCount >= 30 && masterCount >= 10,
      };
      if (!requirements[achievement]) return json({ error: "server_verified_xp_required" }, 403);
    }
  }
  if (source === "recall") {
    const alreadyAwarded = await env.DB!.prepare("SELECT id FROM xp_transactions WHERE user_id=? AND idempotency_key=?").bind(user.id, key).first();
    if (alreadyAwarded) return json({ awarded: 0, duplicate: true });
    return json({ error: "server_verified_xp_required" }, 403);
  }
  if (source === "learn") {
    const alreadyAwarded = await env.DB!.prepare("SELECT id FROM xp_transactions WHERE user_id=? AND idempotency_key=?").bind(user.id, key).first();
    if (alreadyAwarded) return json({ awarded: 0, duplicate: true });
    return json({ error: "server_verified_xp_required" }, 403);
  }
  if (source === "oral") {
    const alreadyAwarded = await env.DB!.prepare("SELECT id FROM xp_transactions WHERE user_id=? AND idempotency_key=?").bind(user.id, key).first();
    if (alreadyAwarded) return json({ awarded: 0, duplicate: true });
    if (!key.startsWith("oral-exam:")) return json({ error: "server_verified_xp_required" }, 403);
    const sessionId = key.slice("oral-exam:".length);
    const completed = await env.DB!.prepare("SELECT result_json FROM ai_oral_exam_sessions WHERE id=? AND user_id=? AND status='completed'").bind(sessionId, user.id).first<{ result_json: string | null }>();
    let report: any = null;
    try { report = completed?.result_json ? JSON.parse(completed.result_json) : null; } catch {}
    const score = Number(report?.score);
    if (!completed || report?.maxScore !== 10 || !Number.isFinite(score) || score < 0 || score > 10) return json({ error: "server_verified_xp_required" }, 403);
    const verifiedAmount = Math.max(25, Math.min(75, Math.round(25 + (score / 10) * 50)));
    if (amount !== verifiedAmount) return json({ error: "xp_amount_mismatch", expected: verifiedAmount }, 400);
  }
  const metadata = body.metadata === undefined ? {} : body.metadata;
  if (!metadata || typeof metadata !== "object" || Array.isArray(metadata)) return json({ error: "invalid_xp_metadata" }, 400);
  const metadataJson = JSON.stringify(metadata);
  if (new TextEncoder().encode(metadataJson).byteLength > 1024) return json({ error: "xp_metadata_too_large", maxBytes: 1024 }, 400);
  const id = crypto.randomUUID();
  // Both the per-source and combined daily caps are enforced atomically.
  // SQLite CURRENT_TIMESTAMP and date('now') are both UTC; avoid JS/SQL clock drift.
  const inserted = await env.DB!.prepare(
    "INSERT OR IGNORE INTO xp_transactions(id,user_id,source,amount,idempotency_key,metadata_json) SELECT ?,?,?,?,?,? WHERE (SELECT COALESCE(SUM(amount),0) FROM xp_transactions WHERE user_id=? AND created_at>=date('now')) + ? <= ? AND (SELECT COALESCE(SUM(amount),0) FROM xp_transactions WHERE user_id=? AND source=? AND created_at>=date('now')) + ? <= ?",
  ).bind(id, user.id, source, amount, key, metadataJson, user.id, amount, xpGlobalDailyCap, user.id, source, amount, rule.daily).run();
  if ((inserted.meta?.changes ?? 0) !== 1) {
    const exists = await env.DB!.prepare("SELECT id FROM xp_transactions WHERE user_id=? AND idempotency_key=?").bind(user.id, key).first();
    if (exists) return json({ awarded: 0, duplicate: true });
    const dailyTotal = await env.DB!.prepare("SELECT COALESCE(SUM(amount),0) AS total FROM xp_transactions WHERE user_id=? AND created_at>=date('now')").bind(user.id).first<{ total: number }>();
    if (Number(dailyTotal?.total || 0) + amount > xpGlobalDailyCap) return json({ error: "daily_xp_global_cap", cap: xpGlobalDailyCap }, 429);
    return json({ error: "daily_xp_cap", cap: rule.daily }, 429);
  }
  const total = await env.DB!.prepare("SELECT COALESCE(SUM(amount),0) AS total FROM xp_transactions WHERE user_id=?").bind(user.id).first<{ total: number }>();
  return json({ awarded: amount, duplicate: false, totalXp: total?.total || 0 });
}
