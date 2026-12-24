type TranslationCacheVersionStatement = {
  bind(...values: unknown[]): TranslationCacheVersionStatement;
  first<T = unknown>(): Promise<T | null>;
};

type TranslationCacheVersionEnv = {
  DB?: { prepare(query: string): TranslationCacheVersionStatement };
};

type TranslationCacheVersionDependencies = {
  json(data: unknown, status?: number): Response;
};

/** Reads the current global and content-scoped translation cache generations. */
export async function handleTranslationCacheVersionRoute(
  request: Request,
  env: TranslationCacheVersionEnv,
  url: URL,
  dependencies: TranslationCacheVersionDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/translate/cache-version" || request.method !== "GET") return null;
  if (!env.DB) return dependencies.json({ error: "database_not_configured" }, 503);

  const contentType = String(url.searchParams.get("contentType") || "");
  const contentId = String(url.searchParams.get("contentId") || "").trim();
  const targetLang = String(url.searchParams.get("targetLang") || "").toLowerCase();
  if (!["lesson", "flashcard", "case"].includes(contentType) || !contentId || contentId.length > 200 ||
      !["tr", "es", "de", "fr"].includes(targetLang)) {
    return dependencies.json({ error: "invalid_translation_request" }, 400);
  }

  const scope = contentType + ":" + contentId + ":" + targetLang;
  const [globalVersion, scopedVersion] = await Promise.all([
    env.DB.prepare("SELECT generation FROM translation_cache_generation WHERE cache_scope='*'")
      .first<{ generation: number }>(),
    env.DB.prepare("SELECT generation FROM translation_cache_generation WHERE cache_scope=?")
      .bind(scope).first<{ generation: number }>(),
  ]);
  return dependencies.json({
    generation: String(globalVersion?.generation ?? 1) + "-" + String(scopedVersion?.generation ?? 1),
  });
}
