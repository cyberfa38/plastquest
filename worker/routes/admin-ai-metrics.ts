type AdminAiMetricsStatement = {
  bind(...values: unknown[]): AdminAiMetricsStatement;
  all<T = unknown>(): Promise<{ results: T[] }>;
};

type AdminAiMetricsEnv = {
  DB?: { prepare(query: string): AdminAiMetricsStatement };
  TRANSLATION_METRICS_ADMIN_EMAILS?: string;
};

type AdminAiMetricsSessionResult =
  | { ok: false; response: Response }
  | { ok: true; user: { email?: string | null } };

type AdminAiMetricsDependencies = {
  requireSession(request: Request, env: AdminAiMetricsEnv, origin: string): Promise<AdminAiMetricsSessionResult>;
  json(data: unknown, status?: number): Response;
  now(): number;
};

/** Returns provider, audio-transcription and reliability metrics to configured administrators. */
export async function handleAdminAiMetricsRoute(
  request: Request,
  env: AdminAiMetricsEnv,
  url: URL,
  dependencies: AdminAiMetricsDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/admin/ai-metrics" || request.method !== "GET") return null;

  const sessionResult = await dependencies.requireSession(request, env, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  const allowedEmails = (env.TRANSLATION_METRICS_ADMIN_EMAILS || "").split(",").map(value => value.trim().toLowerCase()).filter(Boolean);
  const userEmail = (sessionResult.user.email || "").trim().toLowerCase();
  if (!userEmail || !allowedEmails.includes(userEmail)) return dependencies.json({ error: "forbidden" }, 403);
  if (!env.DB) return dependencies.json({ error: "database_not_configured" }, 503);

  const requestedDays = Number.parseInt(url.searchParams.get("days") || "14", 10);
  const days = Number.isFinite(requestedDays) ? Math.min(90, Math.max(1, requestedDays)) : 14;
  const timezoneOffsetMinutes = Math.max(-840, Math.min(840, Number.parseInt(url.searchParams.get("tzOffsetMinutes") || "0", 10) || 0));
  const since = new Date(dependencies.now() - timezoneOffsetMinutes * 60000 - (days - 1) * 86400000).toISOString().slice(0, 10);
  const [summary, daily, recentFailures, audioSummary, audioRecent, reliability] = await Promise.all([
    env.DB.prepare(
      `SELECT feature, model, outcome, category, fallback_reason, fallback_from_model,
              primary_status_code, primary_provider_status, primary_provider_reason,
              primary_quota_metric, primary_quota_limit, primary_retry_after_seconds,
              COUNT(*) AS requests, ROUND(AVG(provider_ms)) AS avg_provider_ms,
              MAX(provider_ms) AS max_provider_ms, SUM(attempt_count) AS attempts,
              SUM(fallback_used) AS fallback_requests, MAX(created_at) AS last_seen
       FROM ai_provider_metrics WHERE day >= ?
       GROUP BY feature, model, outcome, category, fallback_reason, fallback_from_model,
                primary_status_code, primary_provider_status, primary_provider_reason,
                primary_quota_metric, primary_quota_limit, primary_retry_after_seconds
       ORDER BY requests DESC, feature, model`
    ).bind(since).all(),
    env.DB.prepare(
      `SELECT day, feature, COUNT(*) AS requests,
              SUM(CASE WHEN outcome = 'success' THEN 1 ELSE 0 END) AS successful_requests,
              SUM(fallback_used) AS fallback_requests,
              ROUND(AVG(provider_ms)) AS avg_provider_ms,
              MAX(provider_ms) AS max_provider_ms
       FROM ai_provider_metrics WHERE day >= ?
       GROUP BY day, feature ORDER BY day`
    ).bind(since).all(),
    env.DB.prepare(
      `SELECT created_at, feature, model, outcome, category, fallback_reason, fallback_from_model, status_code,
              provider_ms, attempt_count, fallback_used, primary_status_code, primary_provider_status,
              primary_provider_reason, primary_quota_metric, primary_quota_limit, primary_retry_after_seconds
       FROM ai_provider_metrics
       WHERE day >= ? AND (outcome = 'failure' OR fallback_used = 1)
       ORDER BY id DESC LIMIT 50`
    ).bind(since).all(),
    env.DB.prepare(
      `SELECT model, outcome, category, COUNT(*) AS requests,
              ROUND(AVG(provider_ms)) AS avg_provider_ms, MAX(provider_ms) AS max_provider_ms,
              ROUND(AVG(upload_bytes)) AS avg_upload_bytes, SUM(fallback_used) AS fallback_requests
       FROM audio_transcription_metrics WHERE day >= ?
       GROUP BY model, outcome, category ORDER BY requests DESC, model`
    ).bind(since).all(),
    env.DB.prepare(
      `SELECT created_at, model, outcome, category, provider_ms, upload_bytes, fallback_used
       FROM audio_transcription_metrics
       WHERE day >= ? AND (outcome = 'failure' OR fallback_used = 1)
       ORDER BY id DESC LIMIT 30`
    ).bind(since).all(),
    env.DB.prepare(
      `SELECT day, feature, event, model, count
       FROM ai_reliability_metrics_daily
       WHERE day >= ? ORDER BY day, feature, event, model LIMIT 1000`
    ).bind(since).all()
  ]);
  return dependencies.json({
    days, since, summary: summary.results, daily: daily.results,
    recentFailures: recentFailures.results, audioSummary: audioSummary.results,
    audioRecent: audioRecent.results, reliability: reliability.results
  });
}
