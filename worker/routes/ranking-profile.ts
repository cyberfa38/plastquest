type RankingProfileStatement = {
  bind(...values: unknown[]): RankingProfileStatement;
  first<T = unknown>(): Promise<T | null>;
};

type RankingProfileEnv = {
  DB?: { prepare(query: string): RankingProfileStatement };
};

type RankingProfilePeriodBounds = (period: "weekly" | "monthly") => { start: string; end: string };
type RankingProfileDependencies = {
  periodBounds: RankingProfilePeriodBounds;
  readAvatarConfig(raw: string | null | undefined): unknown;
  json(data: unknown, status?: number): Response;
};

/** Reads a public ranking profile while respecting private and blocked-account rules. */
export async function handleRankingProfileRoute(
  request: Request,
  env: RankingProfileEnv,
  url: URL,
  userId: string,
  dependencies: RankingProfileDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/ranking/profile" || request.method !== "GET") return null;

  const targetId = String(url.searchParams.get("userId") || "");
  if (!targetId || targetId.length > 200) return dependencies.json({ error: "invalid_user" }, 400);

  const profile = await env.DB!.prepare(
    "SELECT user_id,display_name,avatar_json,ranking_public FROM member_profiles WHERE user_id=?"
  ).bind(targetId).first<{ user_id: string; display_name: string | null; avatar_json: string | null; ranking_public: number }>();
  if (!profile || (!profile.ranking_public && targetId !== userId)) {
    return dependencies.json({ error: "profile_not_found" }, 404);
  }

  if (targetId !== userId) {
    const blocked = await env.DB!.prepare(
      "SELECT 1 FROM member_friends WHERE status='blocked' AND ((user_id=? AND friend_user_id=?) OR (user_id=? AND friend_user_id=?)) LIMIT 1"
    ).bind(userId, targetId, targetId, userId).first();
    if (blocked) return dependencies.json({ error: "profile_not_found" }, 404);
  }

  const week = dependencies.periodBounds("weekly");
  const month = dependencies.periodBounds("monthly");
  const [totals, friendCount, challengeCount, friendLink] = await Promise.all([
    env.DB!.prepare(
      "SELECT COALESCE(SUM(amount),0) lifetime,COALESCE(SUM(CASE WHEN created_at>=? AND created_at<? THEN amount ELSE 0 END),0) weekly,COALESCE(SUM(CASE WHEN created_at>=? AND created_at<? THEN amount ELSE 0 END),0) monthly FROM xp_transactions WHERE user_id=?"
    ).bind(week.start, week.end, month.start, month.end, targetId).first<{ lifetime: number; weekly: number; monthly: number }>(),
    env.DB!.prepare(
      "SELECT COUNT(*) AS total FROM member_friends WHERE user_id=? AND status='accepted'"
    ).bind(targetId).first<{ total: number }>(),
    env.DB!.prepare(
      "SELECT COUNT(*) AS total FROM friend_challenges WHERE (challenger_id=? OR challenged_id=?) AND status='completed'"
    ).bind(targetId, targetId).first<{ total: number }>(),
    env.DB!.prepare(
      "SELECT status,requested_by FROM member_friends WHERE user_id=? AND friend_user_id=?"
    ).bind(userId, targetId).first<{ status: string; requested_by: string }>(),
  ]);

  const lifetime = Number(totals?.lifetime || 0);
  const weeklyXP = Number(totals?.weekly || 0);
  const league = weeklyXP >= 15000 ? "Master" : weeklyXP >= 7500 ? "Diamond" : weeklyXP >= 3500 ? "Platinum" : weeklyXP >= 1500 ? "Gold" : weeklyXP >= 500 ? "Silver" : "Bronze";

  return dependencies.json({
    profile: {
      displayName: profile.display_name,
      avatar: dependencies.readAvatarConfig(profile.avatar_json),
      lifetimeXP: lifetime,
      weeklyXP,
      monthlyXP: Number(totals?.monthly || 0),
      league,
      friendCount: Number(friendCount?.total || 0),
      completedChallenges: Number(challengeCount?.total || 0),
      isYou: targetId === userId,
      friendStatus: friendLink?.status || "none",
      requestSent: friendLink?.status === "pending" && friendLink.requested_by === userId,
    },
  });
}
