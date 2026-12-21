type MembershipOverviewStatement = {
  bind(...values: unknown[]): MembershipOverviewStatement;
  first<T = unknown>(): Promise<T | null>;
  all<T = unknown>(): Promise<{ results: T[] }>;
};

type MembershipOverviewEnv = {
  DB?: { prepare(query: string): MembershipOverviewStatement };
  TRANSLATION_METRICS_ADMIN_EMAILS?: string;
  REVENUECAT_WEBHOOK_SECRET?: string;
  REVENUECAT_WEBHOOK_AUTHORIZATION?: string;
  REVENUECAT_ENTITLEMENT_ID?: string;
};

type MembershipOverviewSessionResult =
  | { ok: false; response: Response }
  | { ok: true; user: { email?: string | null } };

type MembershipOverviewDependencies = {
  requireSession(request: Request, origin: string): Promise<MembershipOverviewSessionResult>;
  json(data: unknown, status?: number): Response;
};

/** Handles the admin-only membership, billing, AI-usage and consented analytics overview. */
export async function handleAdminMembershipOverviewRoute(
  request: Request,
  env: MembershipOverviewEnv,
  url: URL,
  dependencies: MembershipOverviewDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/admin/membership-overview" || request.method !== "GET") return null;

  const { requireSession, json } = dependencies;
  const sessionResult = await requireSession(request, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  const allowedEmails = (env.TRANSLATION_METRICS_ADMIN_EMAILS || "").split(",").map(value => value.trim().toLowerCase()).filter(Boolean);
  const userEmail = (sessionResult.user.email || "").trim().toLowerCase();
  if (!userEmail || !allowedEmails.includes(userEmail)) return json({ error: "forbidden" }, 403);
  if (!env.DB) return json({ error: "database_not_configured" }, 503);

  const now = new Date().toISOString();
  const today = now.slice(0, 10);
  const sevenDaysAgo = new Date(Date.now() - 7 * 86400000).toISOString();
  const adminEmailPlaceholders = allowedEmails.map(() => "?").join(",") || "''";
  const adminEmailBindings = allowedEmails;
  const [
    totalMembers, planDistribution, entitlementStatuses, entitlementSources,
    usageByFeature, recentEvents, unprocessedEvents, eventTypes,
    proNotEntitled, expiredProPeriods, optedInAnalytics, activeAnalyticsMembers,
    completedAnalyticsTopics, xpAnalyticsTotal, bossAnalyticsAttempts
  ] = await Promise.all([
    env.DB.prepare("SELECT COUNT(*) AS count FROM user").first<{count:number}>(),
    env.DB.prepare(`SELECT CASE
        WHEN p.role = 'admin' OR lower(u.email) IN (${adminEmailPlaceholders}) OR (
          e.plan = 'pro'
          AND e.status IN ('active','trialing','cancelled')
          AND (e.current_period_end IS NULL OR julianday(e.current_period_end) > julianday(?))
          AND NOT (e.status = 'cancelled' AND e.current_period_end IS NULL)
        ) THEN 'pro' ELSE 'free' END AS plan, COUNT(*) AS count
      FROM user u
      LEFT JOIN member_profiles p ON p.user_id = u.id
      LEFT JOIN user_entitlements e ON e.user_id = u.id
      GROUP BY plan`).bind(...adminEmailBindings, now).all(),
    env.DB.prepare("SELECT COALESCE(status,'active') AS status, COUNT(*) AS count FROM user_entitlements GROUP BY status ORDER BY count DESC").all(),
    env.DB.prepare("SELECT COALESCE(source,'unknown') AS source, COUNT(*) AS count FROM user_entitlements GROUP BY source ORDER BY count DESC").all(),
    env.DB.prepare("SELECT feature, COUNT(DISTINCT user_id) AS users, SUM(used) AS used, SUM(reserved) AS reserved FROM ai_feature_usage WHERE usage_date = ? GROUP BY feature").bind(today).all(),
    env.DB.prepare("SELECT COUNT(*) AS count FROM subscription_events WHERE received_at >= ?").bind(sevenDaysAgo).first<{count:number}>(),
    env.DB.prepare("SELECT COUNT(*) AS count FROM subscription_events WHERE processed_at IS NULL").first<{count:number}>(),
    env.DB.prepare("SELECT event_type, COUNT(*) AS count FROM subscription_events WHERE received_at >= ? GROUP BY event_type ORDER BY count DESC LIMIT 12").bind(sevenDaysAgo).all(),
    env.DB.prepare(`SELECT COUNT(*) AS count FROM user_entitlements e
      JOIN user u ON u.id = e.user_id
      LEFT JOIN member_profiles p ON p.user_id = e.user_id
      WHERE e.plan='pro' AND p.role != 'admin' AND lower(u.email) NOT IN (${adminEmailPlaceholders}) AND NOT (
        e.status IN ('active','trialing','cancelled')
        AND (e.current_period_end IS NULL OR julianday(e.current_period_end) > julianday(?))
        AND NOT (e.status='cancelled' AND e.current_period_end IS NULL)
      )`).bind(...adminEmailBindings, now).first<{count:number}>(),
    env.DB.prepare(`SELECT COUNT(*) AS count FROM user_entitlements e
      JOIN user u ON u.id = e.user_id
      LEFT JOIN member_profiles p ON p.user_id = e.user_id
      WHERE e.plan='pro' AND p.role != 'admin' AND lower(u.email) NOT IN (${adminEmailPlaceholders})
        AND e.current_period_end IS NOT NULL AND julianday(e.current_period_end) <= julianday(?)`).bind(...adminEmailBindings, now).first<{count:number}>(),
    env.DB.prepare("SELECT COUNT(*) AS count FROM member_profiles WHERE analytics_consent=1").first<{count:number}>(),
    env.DB.prepare("SELECT COUNT(DISTINCT s.userId) AS count FROM session s JOIN member_profiles p ON p.user_id=s.userId WHERE p.analytics_consent=1 AND s.createdAt>=?").bind(sevenDaysAgo).first<{count:number}>(),
    env.DB.prepare("SELECT COUNT(*) AS count FROM verified_study_sessions s JOIN member_profiles p ON p.user_id=s.user_id WHERE p.analytics_consent=1 AND s.status='completed'").first<{count:number}>(),
    env.DB.prepare("SELECT COALESCE(SUM(x.amount),0) AS total FROM xp_transactions x JOIN member_profiles p ON p.user_id=x.user_id WHERE p.analytics_consent=1").first<{total:number}>(),
    env.DB.prepare("SELECT COUNT(*) AS count FROM verified_boss_exam_attempts b JOIN member_profiles p ON p.user_id=b.user_id WHERE p.analytics_consent=1 AND b.status='submitted'").first<{count:number}>()
  ]);
  const distribution = planDistribution.results as Array<{plan:string;count:number}>;
  const usage = usageByFeature.results as Array<{feature:string;users:number;used:number;reserved:number}>;
  const featureNames = ["ai_oral_exam","ai_evaluator","ai_tutor"];
  const byFeature = featureNames.map(feature => usage.find(item => item.feature === feature) || {feature,users:0,used:0,reserved:0});
  const events = await env.DB.prepare("SELECT MAX(received_at) AS latestReceivedAt FROM subscription_events").first<{latestReceivedAt:string|null}>();
  return json({
    generatedAt: now,
    today,
    members: {
      total: totalMembers?.count ?? 0,
      free: distribution.find(item => item.plan === "free")?.count ?? 0,
      pro: distribution.find(item => item.plan === "pro")?.count ?? 0
    },
    entitlements: entitlementStatuses.results,
    sources: entitlementSources.results,
    aiUsage: byFeature,
    subscriptionEvents: {
      last7Days: recentEvents?.count ?? 0,
      unprocessed: unprocessedEvents?.count ?? 0,
      latestReceivedAt: events?.latestReceivedAt ?? null,
      byType: eventTypes.results
    },
    issues: {
      proNotEntitled: proNotEntitled?.count ?? 0,
      expiredProPeriods: expiredProPeriods?.count ?? 0
    },
    analytics: {
      optedInMembers: optedInAnalytics?.count ?? 0,
      activeMembersLast7Days: activeAnalyticsMembers?.count ?? 0,
      completedTopics: completedAnalyticsTopics?.count ?? 0,
      completedStudySessions: completedAnalyticsTopics?.count ?? 0,
      xpEarned: xpAnalyticsTotal?.total ?? 0,
      bossExamAttempts: bossAnalyticsAttempts?.count ?? 0
    },
    billing: { providerConfigured: Boolean((env.REVENUECAT_WEBHOOK_SECRET || env.REVENUECAT_WEBHOOK_AUTHORIZATION) && env.REVENUECAT_ENTITLEMENT_ID) }
  });
}
