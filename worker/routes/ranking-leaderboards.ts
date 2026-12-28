import type { RankingPeriod } from "../ranking-period";

type RankingStatement = {
  bind(...values: unknown[]): RankingStatement;
  first<T = unknown>(): Promise<T | null>;
  all<T = unknown>(): Promise<{ results: T[] }>;
};

type RankingEnv = {
  DB?: { prepare(query: string): RankingStatement };
  TRANSLATION_METRICS_ADMIN_EMAILS?: string;
};

type RankingUser = { id: string; email?: string | null };
type RankingBounds = (period: RankingPeriod) => { start: string; end: string };
type RankingDependencies = {
  periodBounds: RankingBounds;
  readAvatarConfig(raw: string | null | undefined): unknown;
  json(data: unknown, status?: number): Response;
};

type LeaderboardRow = {
  user_id: string;
  display_name: string | null;
  avatar_json: string | null;
  xp: number;
  is_pro: number;
};

/** Reads global, seasonal, and friend leaderboards without changing their D1 access pattern. */
export async function handleRankingLeaderboardsRoute(
  request: Request,
  env: RankingEnv,
  url: URL,
  user: RankingUser,
  dependencies: RankingDependencies,
): Promise<Response | null> {
  const path = url.pathname;
  if (
    (path !== "/api/ranking/global" && path !== "/api/ranking/season" && path !== "/api/ranking/friends") ||
    request.method !== "GET"
  ) return null;

  const period: RankingPeriod = path.endsWith("/global")
    ? "lifetime"
    : url.searchParams.get("period") === "monthly" ? "monthly" : "weekly";
  const bounds = dependencies.periodBounds(period);
  const userRows = await env.DB!.prepare(
    "SELECT COALESCE(SUM(amount),0) AS total FROM xp_transactions WHERE user_id=? AND (?='lifetime' OR created_at>=? AND created_at<?)"
  ).bind(user.id, period, bounds.start, bounds.end).first<{ total: number }>();
  const totalXp = userRows?.total || 0;
  let rows: { results: LeaderboardRow[] };
  let league: { name: string; icon: string; minXP: number; next: string | null; nextXP: number | null } | null = null;
  const proStatusExpr = `CASE WHEN p.role='admin' OR lower(u.email) IN (SELECT lower(value) FROM json_each(?)) OR (e.plan='pro' AND e.status IN ('active','trialing','cancelled') AND ((e.current_period_end IS NULL AND e.status!='cancelled') OR julianday(e.current_period_end)>julianday('now'))) THEN 1 ELSE 0 END`;
  const adminEmails = (env.TRANSLATION_METRICS_ADMIN_EMAILS || "").split(",").map(value => value.trim().toLowerCase()).filter(Boolean);
  const adminEmailsJson = JSON.stringify(adminEmails);

  if (path === "/api/ranking/season" && period === "weekly") {
    const tiers = [
      { name: "Bronze", icon: "🥉", minXP: 0, next: "Silver", nextXP: 500 },
      { name: "Silver", icon: "🥈", minXP: 500, next: "Gold", nextXP: 1500 },
      { name: "Gold", icon: "🥇", minXP: 1500, next: "Platinum", nextXP: 3500 },
      { name: "Platinum", icon: "💎", minXP: 3500, next: "Diamond", nextXP: 7500 },
      { name: "Diamond", icon: "🏆", minXP: 7500, next: "Master", nextXP: 15000 },
      { name: "Master", icon: "👑", minXP: 15000, next: null, nextXP: null },
    ];
    const ownTier = [...tiers].reverse().find(tier => totalXp >= tier.minXP) || tiers[0];
    const tierHaving = ownTier.nextXP === null
      ? " HAVING COALESCE(SUM(x.amount),0)>=? "
      : " HAVING COALESCE(SUM(x.amount),0)>=? AND COALESCE(SUM(x.amount),0)<? ";
    const tierBindings = ownTier.nextXP === null ? [ownTier.minXP] : [ownTier.minXP, ownTier.nextXP];
    rows = await env.DB!.prepare(`SELECT p.user_id,p.display_name,p.avatar_json,COALESCE(SUM(x.amount),0) xp,${proStatusExpr} AS is_pro
      FROM member_profiles p
      LEFT JOIN user_entitlements e ON e.user_id=p.user_id
      LEFT JOIN user u ON u.id=p.user_id
      LEFT JOIN xp_transactions x ON x.user_id=p.user_id AND x.created_at>=? AND x.created_at<?
      WHERE p.ranking_public=1
        AND NOT EXISTS (SELECT 1 FROM member_friends b WHERE b.status='blocked' AND ((b.user_id=? AND b.friend_user_id=p.user_id) OR (b.friend_user_id=? AND b.user_id=p.user_id)))
      GROUP BY p.user_id` + tierHaving + ` ORDER BY xp DESC,p.display_name ASC LIMIT 100`)
      .bind(adminEmailsJson, bounds.start, bounds.end, user.id, user.id, ...tierBindings).all<LeaderboardRow>();
    league = ownTier;
  } else if (path.endsWith("/friends")) {
    rows = await env.DB!.prepare(`SELECT p.user_id,p.display_name,p.avatar_json,COALESCE(SUM(x.amount),0) xp,${proStatusExpr} AS is_pro FROM member_profiles p LEFT JOIN user_entitlements e ON e.user_id=p.user_id LEFT JOIN user u ON u.id=p.user_id LEFT JOIN xp_transactions x ON x.user_id=p.user_id AND (?='lifetime' OR x.created_at>=? AND x.created_at<?) WHERE p.ranking_public=1 AND (p.user_id=? OR p.user_id IN (SELECT friend_user_id FROM member_friends WHERE user_id=? AND status='accepted')) AND (p.user_id=? OR NOT EXISTS (SELECT 1 FROM member_friends b WHERE b.status='blocked' AND ((b.user_id=? AND b.friend_user_id=p.user_id) OR (b.friend_user_id=? AND b.user_id=p.user_id)))) GROUP BY p.user_id ORDER BY xp DESC,p.display_name ASC LIMIT 100`)
      .bind(adminEmailsJson, period, bounds.start, bounds.end, user.id, user.id, user.id, user.id, user.id).all<LeaderboardRow>();
  } else {
    rows = await env.DB!.prepare(`SELECT p.user_id,p.display_name,p.avatar_json,COALESCE(SUM(x.amount),0) xp,${proStatusExpr} AS is_pro FROM member_profiles p LEFT JOIN user_entitlements e ON e.user_id=p.user_id LEFT JOIN user u ON u.id=p.user_id LEFT JOIN xp_transactions x ON x.user_id=p.user_id AND (?='lifetime' OR x.created_at>=? AND x.created_at<?) WHERE p.ranking_public=1 AND (p.user_id=? OR NOT EXISTS (SELECT 1 FROM member_friends b WHERE b.status='blocked' AND ((b.user_id=? AND b.friend_user_id=p.user_id) OR (b.friend_user_id=? AND b.user_id=p.user_id)))) GROUP BY p.user_id ORDER BY xp DESC,p.display_name ASC LIMIT 100`)
      .bind(adminEmailsJson, period, bounds.start, bounds.end, user.id, user.id, user.id).all<LeaderboardRow>();
  }

  const list = rows.results || [];
  const rank = list.findIndex(row => row.user_id === user.id) + 1;
  return dependencies.json({
    period,
    league,
    season: { startsAt: period === "lifetime" ? null : bounds.start, endsAt: period === "lifetime" ? null : bounds.end },
    you: { userId: user.id, xp: totalXp, rank: rank || null },
    leaderboard: list.map((row, index) => ({
      rank: index + 1,
      userId: row.user_id,
      displayName: row.display_name,
      avatar: dependencies.readAvatarConfig(row.avatar_json),
      xp: row.xp,
      isYou: row.user_id === user.id,
      isPro: !!row.is_pro,
    })),
  });
}
