type RankingFriendStatement = {
  bind(...values: unknown[]): RankingFriendStatement;
  first<T = unknown>(): Promise<T | null>;
  run(): Promise<unknown>;
  all<T = unknown>(): Promise<{ results: T[] }>;
};
type RankingFriendDatabase = {
  prepare(query: string): RankingFriendStatement;
  batch(statements: RankingFriendStatement[]): Promise<unknown>;
};
type RankingFriendEnv = { DB?: RankingFriendDatabase };
type RankingFriendUser = { id: string };
type JsonResponse = (body: unknown, status?: number) => Response;

/** Handles authenticated ranking friendship requests and relationship mutations. */
export async function handleRankingFriendRoutes(
  request: Request,
  env: RankingFriendEnv,
  url: URL,
  user: RankingFriendUser,
  json: JsonResponse,
): Promise<Response | null> {
  if (url.pathname === "/api/ranking/friends/remove" && request.method === "POST") {
    let body: any;
    try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
    const target = String(body.userId || "");
    if (!target || target === user.id) return json({ error: "invalid_target" }, 400);
    await env.DB!.batch([
      env.DB!.prepare("DELETE FROM member_friends WHERE user_id=? AND friend_user_id=? AND status IN ('accepted','pending') AND (status='accepted' OR requested_by=?)").bind(user.id, target, user.id),
      env.DB!.prepare("DELETE FROM member_friends WHERE user_id=? AND friend_user_id=? AND status='accepted'").bind(target, user.id),
    ]);
    return json({ removed: true });
  }

  if (url.pathname === "/api/ranking/friends/request" && request.method === "POST") {
    let body: any;
    try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
    const targetUserId = typeof body.userId === "string" ? body.userId.trim() : "";
    const name = String(body.displayName || "").trim();
    if (targetUserId.length > 128 || (!targetUserId && (name.length < 2 || name.length > 60))) {
      return json({ error: "invalid_target" }, 400);
    }
    const target = targetUserId
      ? await env.DB!.prepare("SELECT user_id,display_name FROM member_profiles WHERE user_id=? AND (ranking_public=1 OR professional_profile_public=1) AND user_id<>? LIMIT 1").bind(targetUserId, user.id).first<{ user_id: string; display_name: string }>()
      : await env.DB!.prepare("SELECT user_id,display_name FROM member_profiles WHERE display_name=? AND (ranking_public=1 OR professional_profile_public=1) AND user_id<>? LIMIT 1").bind(name, user.id).first<{ user_id: string; display_name: string }>();
    if (!target) return json({ error: "member_not_found" }, 404);
    const blocked = await env.DB!.prepare("SELECT 1 FROM member_friends WHERE status='blocked' AND ((user_id=? AND friend_user_id=?) OR (user_id=? AND friend_user_id=?)) LIMIT 1").bind(user.id, target.user_id, target.user_id, user.id).first();
    if (blocked) return json({ error: "member_blocked" }, 403);
    const existing = await env.DB!.prepare("SELECT status,requested_by FROM member_friends WHERE user_id=? AND friend_user_id=?").bind(user.id, target.user_id).first<{ status: string; requested_by: string }>();
    if (existing?.status === "accepted") return json({ status: "already_friends" });
    if (existing?.status === "pending" && existing.requested_by !== user.id) {
      await env.DB!.prepare("UPDATE member_friends SET status='accepted',updated_at=CURRENT_TIMESTAMP WHERE (user_id=? AND friend_user_id=?) OR (user_id=? AND friend_user_id=?)").bind(user.id, target.user_id, target.user_id, user.id).run();
      return json({ status: "accepted" });
    }
    await env.DB!.prepare("INSERT INTO member_friends(user_id,friend_user_id,status,requested_by) VALUES(?,?, 'pending',?) ON CONFLICT(user_id,friend_user_id) DO UPDATE SET status='pending',requested_by=excluded.requested_by,updated_at=CURRENT_TIMESTAMP").bind(user.id, target.user_id, user.id).run();
    return json({ status: "pending", target: target.display_name });
  }

  if (url.pathname === "/api/ranking/friends/requests" && request.method === "GET") {
    const incoming = await env.DB!.prepare("SELECT f.user_id,p.display_name,f.created_at FROM member_friends f JOIN member_profiles p ON p.user_id=f.user_id WHERE f.friend_user_id=? AND f.status='pending' AND f.requested_by=f.user_id ORDER BY f.created_at DESC").bind(user.id).all<any>();
    return json({ requests: incoming.results || [] });
  }

  if (url.pathname === "/api/ranking/friends/accept" && request.method === "POST") {
    let body: any;
    try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
    const friendId = String(body.userId || "");
    const pending = await env.DB!.prepare("SELECT 1 FROM member_friends WHERE user_id=? AND friend_user_id=? AND status='pending' AND requested_by=?").bind(friendId, user.id, friendId).first();
    if (!pending) return json({ error: "request_not_found" }, 404);
    await env.DB!.prepare("INSERT INTO member_friends(user_id,friend_user_id,status,requested_by) VALUES(?,?, 'accepted',?) ON CONFLICT(user_id,friend_user_id) DO UPDATE SET status='accepted',updated_at=CURRENT_TIMESTAMP").bind(user.id, friendId, friendId).run();
    await env.DB!.prepare("UPDATE member_friends SET status='accepted',updated_at=CURRENT_TIMESTAMP WHERE user_id=? AND friend_user_id=?").bind(friendId, user.id).run();
    return json({ status: "accepted" });
  }

  return null;
}
