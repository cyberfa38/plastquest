type RankingMemberSearchStatement = {
  bind(...values: unknown[]): RankingMemberSearchStatement;
  all<T = unknown>(): Promise<{ results: T[] }>;
};
type RankingMemberSearchDatabase = { prepare(query: string): RankingMemberSearchStatement };
type RankingMemberSearchEnv = { DB?: RankingMemberSearchDatabase };
type RankingMemberSearchUser = { id: string };
type JsonResponse = (body: unknown, status?: number) => Response;

/** Handles authenticated ranking member search without changing its existing D1 reads. */
export async function handleRankingMemberSearchRoute(
  request: Request,
  env: RankingMemberSearchEnv,
  url: URL,
  user: RankingMemberSearchUser,
  json: JsonResponse,
): Promise<Response | null> {
  if (url.pathname !== "/api/ranking/members" || request.method !== "GET") return null;

  const q = (url.searchParams.get("q") || "").trim().replace(/[%_\\\\]/g, "");
  if (q.length < 2) return json({ members: [] });

  const found = await env.DB!.prepare("SELECT user_id,display_name FROM member_profiles WHERE ranking_public=1 AND user_id<>? AND display_name LIKE ? AND NOT EXISTS (SELECT 1 FROM member_friends b WHERE b.status='blocked' AND ((b.user_id=? AND b.friend_user_id=member_profiles.user_id) OR (b.friend_user_id=? AND b.user_id=member_profiles.user_id))) ORDER BY display_name ASC LIMIT 20").bind(user.id, "%" + q + "%", user.id, user.id).all<{ user_id: string; display_name: string }>();
  const members = found.results || [];
  const friendIds = await env.DB!.prepare("SELECT friend_user_id,status FROM member_friends WHERE user_id=?").bind(user.id).all<{ friend_user_id: string; status: string }>();
  const statuses = new Map((friendIds.results || []).map(x => [x.friend_user_id, x.status]));
  return json({ members: members.map(m => ({ userId: m.user_id, displayName: m.display_name, friendStatus: statuses.get(m.user_id) || "none" })) });
}
