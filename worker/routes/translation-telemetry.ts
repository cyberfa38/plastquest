type TranslationTelemetryStatement = {
  bind(...values: unknown[]): TranslationTelemetryStatement;
  run(): Promise<unknown>;
};

type TranslationTelemetryEnv = {
  DB?: { prepare(query: string): TranslationTelemetryStatement };
};

type TranslationTelemetrySessionResult =
  | { ok: false; response: Response }
  | { ok: true; user: { id: string } };

type TranslationTelemetryDependencies = {
  requireSession(request: Request, env: TranslationTelemetryEnv, origin: string): Promise<TranslationTelemetrySessionResult>;
  json(data: unknown, status?: number): Response;
  now(): number;
};

/** Records aggregate client-side translation performance without storing user or content data. */
export async function handleTranslationTelemetryRoute(
  request: Request,
  env: TranslationTelemetryEnv,
  url: URL,
  dependencies: TranslationTelemetryDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/translate/telemetry" || request.method !== "POST") return null;

  const sessionResult = await dependencies.requireSession(request, env, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  if (!env.DB) return dependencies.json({ error: "database_not_configured" }, 503);

  let body: any;
  try { body = await request.json(); } catch { return dependencies.json({ error: "invalid_json" }, 400); }
  const contentType = String(body?.contentType || "");
  const targetLang = String(body?.targetLang || "").toLowerCase();
  const cacheStatus = String(body?.firstChunkCacheStatus || "unknown");
  const resultStatus = String(body?.resultStatus || "");
  const firstVisibleMs = body?.firstVisibleMs == null ? null : Number(body.firstVisibleMs);
  const totalMs = Number(body?.totalMs);
  if (!["lesson", "flashcard", "case"].includes(contentType) ||
      !["tr", "es", "de", "fr"].includes(targetLang) ||
      !["hit", "miss", "unknown"].includes(cacheStatus) ||
      !["success", "partial", "error"].includes(resultStatus) ||
      !Number.isFinite(totalMs) || totalMs < 0 || totalMs > 600000 ||
      (firstVisibleMs !== null && (!Number.isFinite(firstVisibleMs) || firstVisibleMs < 0 || firstVisibleMs > 300000))) {
    return dependencies.json({ error: "invalid_translation_telemetry" }, 400);
  }

  const day = new Date(dependencies.now()).toISOString().slice(0, 10);
  await env.DB.prepare(
    `INSERT INTO translation_client_performance_daily
      (day, content_type, target_lang, first_chunk_cache_status, result_status,
       request_count, first_visible_ms_sum, first_visible_samples, max_first_visible_ms,
       total_ms_sum, total_ms_samples, max_total_ms)
     VALUES (?, ?, ?, ?, ?, 1, ?, ?, ?, ?, 1, ?)
     ON CONFLICT(day, content_type, target_lang, first_chunk_cache_status, result_status)
     DO UPDATE SET
       request_count = request_count + 1,
       first_visible_ms_sum = first_visible_ms_sum + excluded.first_visible_ms_sum,
       first_visible_samples = first_visible_samples + excluded.first_visible_samples,
       max_first_visible_ms = MAX(max_first_visible_ms, excluded.max_first_visible_ms),
       total_ms_sum = total_ms_sum + excluded.total_ms_sum,
       total_ms_samples = total_ms_samples + 1,
       max_total_ms = MAX(max_total_ms, excluded.max_total_ms)`
  ).bind(day, contentType, targetLang, cacheStatus, resultStatus,
    firstVisibleMs ?? 0, firstVisibleMs === null ? 0 : 1, firstVisibleMs ?? 0, Math.round(totalMs), Math.round(totalMs)).run();
  return dependencies.json({ recorded: true }, 202);
}
