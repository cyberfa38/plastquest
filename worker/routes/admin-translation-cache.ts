type AdminTranslationCacheStatement = {
  bind(...values: unknown[]): AdminTranslationCacheStatement;
  all<T = unknown>(): Promise<{ results: T[] }>;
  first<T = unknown>(): Promise<T | null>;
};
type AdminTranslationCacheDatabase = {
  prepare(query: string): AdminTranslationCacheStatement;
  batch(statements: AdminTranslationCacheStatement[]): Promise<Array<{ meta?: { changes?: number } }>>;
};
type AdminTranslationCacheEnv = {
  DB?: AdminTranslationCacheDatabase;
  TRANSLATION_METRICS_ADMIN_EMAILS?: string;
};
type AdminTranslationCacheSessionResult =
  | { ok: false; response: Response }
  | { ok: true; user: { email?: string | null } };
type AdminTranslationCacheDependencies = {
  requireSession(request: Request, env: AdminTranslationCacheEnv, origin: string): Promise<AdminTranslationCacheSessionResult>;
  json(data: unknown, status?: number): Response;
};

/** Handles administrator inspection and archival/clearing of translation cache entries. */
export async function handleAdminTranslationCacheRoute(
  request: Request,
  env: AdminTranslationCacheEnv,
  url: URL,
  dependencies: AdminTranslationCacheDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/admin/translation-cache" || (request.method !== "GET" && request.method !== "DELETE")) return null;

  const sessionResult = await dependencies.requireSession(request, env, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  const allowedEmails = (env.TRANSLATION_METRICS_ADMIN_EMAILS || "").split(",").map(value => value.trim().toLowerCase()).filter(Boolean);
  const userEmail = (sessionResult.user.email || "").trim().toLowerCase();
  if (!userEmail || !allowedEmails.includes(userEmail)) return dependencies.json({ error: "forbidden" }, 403);
  if (!env.DB) return dependencies.json({ error: "database_not_configured" }, 503);

  if (request.method === "GET") {
    const [cache, archived, total] = await Promise.all([
      env.DB.prepare("SELECT content_type, content_id, source_hash, target_lang, prompt_version, translated_text, created_at, updated_at FROM translation_cache ORDER BY updated_at DESC LIMIT 100").all(),
      env.DB.prepare("SELECT archive_id, content_type, content_id, source_hash, target_lang, prompt_version, translated_text, created_at, updated_at, archived_at FROM translation_cache_archive ORDER BY archive_id DESC LIMIT 100").all(),
      env.DB.prepare("SELECT COUNT(*) AS count FROM translation_cache").first<{count:number}>()
    ]);
    return dependencies.json({ cache: cache.results, archived: archived.results, total: total?.count ?? 0 });
  }

  let body: any;
  try { body = await request.json(); } catch { return dependencies.json({ error: "invalid_request" }, 400); }
  if (body?.action === "clear_all") {
    const results = await env.DB.batch([
      env.DB.prepare(`INSERT INTO translation_cache_archive (content_type, content_id, source_hash, target_lang, prompt_version, translated_text, created_at, updated_at)
        SELECT content_type, content_id, source_hash, target_lang, prompt_version, translated_text, created_at, updated_at FROM translation_cache`),
      env.DB.prepare("DELETE FROM translation_cache"),
      env.DB.prepare("UPDATE translation_cache_generation SET generation=generation+1, updated_at=CURRENT_TIMESTAMP WHERE cache_scope='*'")
    ]);
    return dependencies.json({ archived: true, cleared: results[0]?.meta?.changes ?? 0 });
  }
  const contentType = String(body?.content_type || "");
  const contentId = String(body?.content_id || "").trim();
  const sourceHash = String(body?.source_hash || "").trim();
  const targetLang = String(body?.target_lang || "");
  const promptVersion = String(body?.prompt_version || "").trim();
  if (!["lesson", "flashcard", "case"].includes(contentType) || !contentId || !sourceHash || !["en", "tr", "es", "de", "fr"].includes(targetLang) || !promptVersion) return dependencies.json({ error: "invalid_cache_key" }, 400);
  await env.DB.batch([
    env.DB.prepare(`INSERT INTO translation_cache_archive (content_type, content_id, source_hash, target_lang, prompt_version, translated_text, created_at, updated_at)
      SELECT content_type, content_id, source_hash, target_lang, prompt_version, translated_text, created_at, updated_at FROM translation_cache
      WHERE content_type=? AND content_id=? AND source_hash=? AND target_lang=? AND prompt_version=?`).bind(contentType, contentId, sourceHash, targetLang, promptVersion),
    env.DB.prepare("DELETE FROM translation_cache WHERE content_type=? AND content_id=? AND source_hash=? AND target_lang=? AND prompt_version=?").bind(contentType, contentId, sourceHash, targetLang, promptVersion),
    env.DB.prepare("INSERT INTO translation_cache_generation (cache_scope, generation) VALUES (?, 2) ON CONFLICT(cache_scope) DO UPDATE SET generation=generation+1, updated_at=CURRENT_TIMESTAMP").bind(contentType + ":" + contentId + ":" + targetLang)
  ]);
  return dependencies.json({ archived: true });
}
