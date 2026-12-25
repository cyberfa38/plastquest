type TranslationMetricsStatement = {
  bind(...values: unknown[]): TranslationMetricsStatement;
  all<T = unknown>(): Promise<{ results: T[] }>;
};

type TranslationMetricsEnv = {
  DB?: { prepare(query: string): TranslationMetricsStatement };
  TRANSLATION_METRICS_ADMIN_EMAILS?: string;
};

type TranslationMetricsSessionResult =
  | { ok: false; response: Response }
  | { ok: true; user: { email?: string | null } };

type TranslationMetricsDependencies = {
  requireSession(request: Request, env: TranslationMetricsEnv, origin: string): Promise<TranslationMetricsSessionResult>;
  json(data: unknown, status?: number): Response;
  now(): number;
};

/** Returns translation performance and provider failure metrics to configured administrators. */
export async function handleTranslationMetricsRoute(
  request: Request,
  env: TranslationMetricsEnv,
  url: URL,
  dependencies: TranslationMetricsDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/admin/translation-metrics" || request.method !== "GET") return null;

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
  const [client, server, providerFailureSummary, providerFailures, translationBreakdown] = await Promise.all([
    env.DB.prepare(
      `SELECT day, SUM(request_count) AS requests,
              SUM(first_visible_ms_sum) AS first_visible_ms_sum,
              SUM(first_visible_samples) AS first_visible_samples,
              MAX(max_first_visible_ms) AS max_first_visible_ms,
              SUM(total_ms_sum) AS total_ms_sum,
              SUM(total_ms_samples) AS total_ms_samples,
              MAX(max_total_ms) AS max_total_ms
       FROM translation_client_performance_daily
       WHERE day >= ? GROUP BY day ORDER BY day`
    ).bind(since).all(),
    env.DB.prepare(
      `SELECT day, SUM(request_count) AS requests,
              SUM(first_chunk_ms_sum) AS first_chunk_ms_sum,
              SUM(first_chunk_samples) AS first_chunk_samples,
              MAX(max_first_chunk_ms) AS max_first_chunk_ms,
              SUM(provider_ms_sum) AS provider_ms_sum,
              SUM(chunks_sum) AS chunks_sum,
              SUM(failed_chunks_sum) AS failed_chunks_sum,
              SUM(CASE WHEN cache_status = 'hit' THEN request_count ELSE 0 END) AS cache_hit_requests
       FROM translation_performance_daily
       WHERE day >= ? GROUP BY day ORDER BY day`
    ).bind(since).all(),
    env.DB.prepare(
      `SELECT category, COUNT(*) AS count
       FROM translation_provider_failures
       WHERE day >= ? GROUP BY category ORDER BY count DESC`
    ).bind(since).all(),
    env.DB.prepare(
      `SELECT created_at, model, category, status_code, content_type, target_lang,
              chunk_index, chunk_count, source_chars, provider_ms
       FROM translation_provider_failures
       WHERE day >= ? ORDER BY id DESC LIMIT 50`
    ).bind(since).all(),
    env.DB.prepare(
      `SELECT content_type, target_lang, model, result_status,
              SUM(request_count) AS requests,
              ROUND(SUM(provider_ms_sum) / MAX(1, SUM(request_count))) AS avg_provider_ms,
              ROUND(SUM(total_ms_sum) / MAX(1, SUM(request_count))) AS avg_total_ms,
              SUM(chunks_sum) AS chunks, SUM(failed_chunks_sum) AS failed_chunks
       FROM translation_performance_daily
       WHERE day >= ?
       GROUP BY content_type, target_lang, model, result_status
       ORDER BY requests DESC, content_type, target_lang`
    ).bind(since).all()
  ]);
  return dependencies.json({
    days, since, client: client.results, server: server.results,
    providerFailureSummary: providerFailureSummary.results,
    providerFailures: providerFailures.results,
    translationBreakdown: translationBreakdown.results
  });
}
