type RankingMemberStatement = {
  bind(...values: unknown[]): RankingMemberStatement;
  first<T = unknown>(): Promise<T | null>;
  run(): Promise<unknown>;
};
type RankingMemberDatabase = {
  prepare(query: string): RankingMemberStatement;
  batch(statements: RankingMemberStatement[]): Promise<unknown>;
};
type RankingMemberEnv = { DB?: RankingMemberDatabase };
type RankingMemberUser = { id: string };
type JsonResponse = (body: unknown, status?: number) => Response;

/** Handles authenticated ranking member block, unblock, and report mutations. */
export async function handleRankingMemberModerationRoute(
  request: Request,
  env: RankingMemberEnv,
  url: URL,
  user: RankingMemberUser,
  json: JsonResponse,
): Promise<Response | null> {
  if (request.method !== "POST") return null;

  if (url.pathname === "/api/ranking/members/block") {
    let body: any;
    try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
    const target = String(body.userId || "");
    if (!target || target === user.id || target.length > 200) return json({ error: "invalid_target" }, 400);
    const exists = await env.DB!.prepare("SELECT 1 FROM member_profiles WHERE user_id=?").bind(target).first();
    if (!exists) return json({ error: "member_not_found" }, 404);
    await env.DB!.batch([
      env.DB!.prepare("INSERT INTO member_friends(user_id,friend_user_id,status,requested_by) VALUES(?,?,'blocked',?) ON CONFLICT(user_id,friend_user_id) DO UPDATE SET status='blocked',requested_by=excluded.requested_by,updated_at=CURRENT_TIMESTAMP").bind(user.id, target, user.id),
      env.DB!.prepare("INSERT INTO member_friends(user_id,friend_user_id,status,requested_by) VALUES(?,?,'blocked',?) ON CONFLICT(user_id,friend_user_id) DO UPDATE SET status='blocked',requested_by=excluded.requested_by,updated_at=CURRENT_TIMESTAMP").bind(target, user.id, user.id),
    ]);
    return json({ blocked: true });
  }

  if (url.pathname === "/api/ranking/members/unblock") {
    let body: any;
    try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
    const target = String(body.userId || "");
    if (!target || target === user.id) return json({ error: "invalid_target" }, 400);
    await env.DB!.batch([
      env.DB!.prepare("DELETE FROM member_friends WHERE user_id=? AND friend_user_id=? AND status='blocked'").bind(user.id, target),
      env.DB!.prepare("DELETE FROM member_friends WHERE user_id=? AND friend_user_id=? AND status='blocked'").bind(target, user.id),
    ]);
    return json({ blocked: false });
  }

  if (url.pathname === "/api/ranking/members/report") {
    let body: any;
    try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
    const target = String(body.userId || "");
    const reason = String(body.reason || "");
    const details = typeof body.details === "string" ? body.details.trim().slice(0, 500) : "";
    if (!target || target === user.id || !["harassment", "impersonation", "inappropriate_name", "spam", "other"].includes(reason)) {
      return json({ error: "invalid_report" }, 400);
    }
    const exists = await env.DB!.prepare("SELECT 1 FROM member_profiles WHERE user_id=?").bind(target).first();
    if (!exists) return json({ error: "member_not_found" }, 404);
    const count = await env.DB!.prepare("SELECT COUNT(*) AS total FROM member_reports WHERE reporter_user_id=? AND created_at>=datetime('now','-1 day')").bind(user.id).first<{ total: number }>();
    if ((count?.total || 0) >= 10) return json({ error: "report_limit_reached" }, 429);
    const id = crypto.randomUUID();
    await env.DB!.prepare("INSERT INTO member_reports(id,reporter_user_id,reported_user_id,reason,details) VALUES(?,?,?,?,?)").bind(id, user.id, target, reason, details).run();
    return json({ submitted: true, reportId: id }, 201);
  }

  return null;
}
