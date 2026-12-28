type ChallengesFriendsStatement = {
  bind(...values: unknown[]): ChallengesFriendsStatement;
  all<T = unknown>(): Promise<{ results: T[] }>;
};
type ChallengesFriendsEnv = {
  DB?: { prepare(query: string): ChallengesFriendsStatement };
};
type ChallengesFriendsUser = { id: string };
type JsonResponse = (body: unknown, status?: number) => Response;

/** Lists the authenticated user's accepted challenge friends. */
export async function handleChallengesFriendsRoute(
  request: Request,
  env: ChallengesFriendsEnv,
  url: URL,
  user: ChallengesFriendsUser,
  json: JsonResponse,
): Promise<Response | null> {
  if (url.pathname !== "/api/challenges/friends" || request.method !== "GET") return null;
  const rows = await env.DB!.prepare(
    "SELECT p.user_id,p.display_name FROM member_friends f JOIN member_profiles p ON p.user_id=f.friend_user_id WHERE f.user_id=? AND f.status='accepted' ORDER BY p.display_name"
  ).bind(user.id).all<{ user_id: string; display_name: string }>();
  return json({ friends: rows.results || [] });
}
