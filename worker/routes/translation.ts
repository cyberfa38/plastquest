type TranslationRouteStatement = {
  bind(...values: unknown[]): TranslationRouteStatement;
  first<T = unknown>(): Promise<T | null>;
  run(): Promise<{ meta?: { changes?: number } }>;
};
type TranslationRouteDatabase = { prepare(query: string): TranslationRouteStatement };
type TranslationRouteEnv = {
  DB?: TranslationRouteDatabase;
  GEMINI_API_KEY?: string;
  TRANSLATION_DAILY_CHAR_BUDGET?: string;
  TRANSLATION_DAILY_CHUNK_BUDGET?: string;
};
type TranslationRouteSession =
  | { ok: false; response: Response }
  | { ok: true; user: { id: string } };
type TranslationRouteGeminiOptions = {
  cache: { feature: string; normalizedInput: string; targetLang: string; promptVersion: string; ttlSeconds?: number };
  models?: string[];
  maxAttempts?: number;
  retryDelayMs?: number;
  timeoutMs?: number;
  expectJson?: boolean;
  validateJson?: (value: any) => boolean;
};
type TranslationRouteMetric = {
  day: string; contentType: string; targetLang: string; cacheStatus: string; resultStatus: string;
  model: string; totalMs: number; providerMs: number; cacheLookupMs: number; sourceChars: number;
  firstChunkMs?: number | null; chunks?: number; failedChunks?: number;
};
type TranslationRouteProviderFailure = {
  day: string; model: string; category: string; statusCode: number | null; contentType: string;
  targetLang: string; chunkIndex: number; chunkCount: number; sourceChars: number; providerMs: number;
};
type TranslationRouteDependencies = {
  requireSession(request: Request, origin: string): Promise<TranslationRouteSession>;
  getEntitlement(userId: string): Promise<{ plan: string }>;
  json(data: unknown, status?: number): Response;
  aiLearnerModels: readonly [string, ...string[]];
  aiProviderOptions: { maxAttempts: number; retryDelayMs: number; timeoutMs: number };
  callGemini(prompt: string, options: TranslationRouteGeminiOptions): Promise<{ text: string; status?: number; model: string; providerMs: number; attemptCount: number; fallbackUsed: boolean }>;
  buildGlossaryInstructions(chunk: string, targetLang: string): Promise<string>;
  sha256Key(parts: Array<string | number | null | undefined>): Promise<string>;
  readAiCache(cacheKey: string): Promise<{ response: any; model: string } | null>;
  recordAiReliabilityMetric(metric: { feature: string; event: string; model?: string | null }): Promise<void>;
  recordTranslationMetric(metric: TranslationRouteMetric): Promise<void>;
  recordTranslationProviderFailure(failure: TranslationRouteProviderFailure): Promise<void>;
};
type TranslationRouteContext = { waitUntil(promise: Promise<unknown>): void };

/** Handles authenticated, cached and streamed medical-content translation. */
export async function handleTranslationRoute(
  request: Request,
  env: TranslationRouteEnv,
  url: URL,
  ctx: TranslationRouteContext | undefined,
  dependencies: TranslationRouteDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/translate" || request.method !== "POST") return null;
  if (!env.DB) return dependencies.json({ error: "database_not_configured" }, 503);
  const translationSession = await dependencies.requireSession(request, url.origin);
  if (translationSession.ok === false) return translationSession.response;
  const translationUserId = translationSession.user.id;
  const translationEntitlement = await dependencies.getEntitlement(translationUserId);
  let body: any;
  try { body = await request.json(); } catch { return dependencies.json({ error: "invalid_json" }, 400); }
  const contentType = String(body?.contentType || "");
  const contentId = String(body?.contentId || "").trim();
  const sourceText = typeof body?.sourceText === "string" ? body.sourceText.trim() : "";
  const targetLang = String(body?.targetLang || "").toLowerCase();
  const supportedLanguages = ["en", "tr", "es", "de", "fr"];
  if (!["lesson", "flashcard", "case"].includes(contentType) || !contentId || contentId.length > 200 ||
      !supportedLanguages.includes(targetLang) || !sourceText || sourceText.length > 16000) {
    return dependencies.json({ error: "invalid_translation_request" }, 400);
  }
  if (targetLang === "en") return dependencies.json({ translation: sourceText, cached: true, sourceHash: null });
  
  const startedAt = Date.now();
  let cacheLookupMs = 0;
  let providerMs = 0;
  let cacheStatus = "miss";
  let resultStatus = "success";
  const modelName: string = dependencies.aiLearnerModels[0];
  let actualModelName: string = modelName;
  const recordMetric = () => {
    const metric = {
      day: new Date().toISOString().slice(0, 10), contentType, targetLang,
      cacheStatus, resultStatus, model: actualModelName,
      totalMs: Math.max(0, Date.now() - startedAt), providerMs, cacheLookupMs,
      sourceChars: sourceText.length
    };
    ctx?.waitUntil(dependencies.recordTranslationMetric(metric).catch(() => {
      // Telemetry is best-effort and must never delay or fail translation.
    }));
  };
  const cacheScope = contentType + ":" + contentId + ":" + targetLang;
  const [globalCacheVersion, scopedCacheVersion] = await Promise.all([
    env.DB.prepare("SELECT generation FROM translation_cache_generation WHERE cache_scope='*'").first<{generation:number}>(),
    env.DB.prepare("SELECT generation FROM translation_cache_generation WHERE cache_scope=?").bind(cacheScope).first<{generation:number}>()
  ]);
  const promptVersion = "medical-translation-v5-multilingual-glossary-g" +
    String(globalCacheVersion?.generation ?? 1) + "-" + String(scopedCacheVersion?.generation ?? 1);
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(sourceText));
  const sourceHash = Array.from(new Uint8Array(digest)).map(byte => byte.toString(16).padStart(2, "0")).join("");
  const languageNames: Record<string, string> = { tr: "Turkish", es: "Spanish", de: "German", fr: "French" };
  
  // Split on paragraph boundaries first; only split oversized paragraphs at
  // sentence/word boundaries. This keeps headings, lists and clinical units together.
  const splitForTranslation = (source: string, maxChars = 4200): Array<{ text: string; separatorAfter: string }> => {
    const chunks: Array<{ text: string; separatorAfter: string }> = [];
    let cursor = 0;
    while (cursor < source.length) {
      if (source.length - cursor <= maxChars) {
        chunks.push({ text: source.slice(cursor), separatorAfter: "" });
        break;
      }
      const limit = cursor + maxChars;
      const window = source.slice(cursor, limit);
      const minBoundary = Math.floor(maxChars * 0.55);
      let bodyEnd = -1;
      let separatorEnd = -1;
      const paragraph = /\n[\t ]*\n+/g;
      let match: RegExpExecArray | null;
      while ((match = paragraph.exec(window)) !== null) {
        if (match.index >= minBoundary) { bodyEnd = cursor + match.index; separatorEnd = bodyEnd + match[0].length; }
      }
      if (bodyEnd < 0) {
        const sentence = /[.!?](?:["')\]]*)[\t ]+/g;
        while ((match = sentence.exec(window)) !== null) {
          if (match.index >= minBoundary) { bodyEnd = cursor + match.index + match[0].trimEnd().length; separatorEnd = cursor + match.index + match[0].length; }
        }
      }
      if (bodyEnd < 0) {
        const whitespace = /\s+/g;
        while ((match = whitespace.exec(window)) !== null) {
          if (match.index >= minBoundary) { bodyEnd = cursor + match.index; separatorEnd = bodyEnd + match[0].length; }
        }
      }
      if (bodyEnd <= cursor) { bodyEnd = limit; separatorEnd = limit; }
      chunks.push({ text: source.slice(cursor, bodyEnd), separatorAfter: source.slice(bodyEnd, separatorEnd) });
      cursor = separatorEnd;
    }
    return chunks.length ? chunks : [{ text: source, separatorAfter: "" }];
  };
  
  if (!env.GEMINI_API_KEY) {
    resultStatus = "not_configured";
    recordMetric();
    return dependencies.json({ error: "ai_not_configured" }, 503);
  }
  
  const chunks = splitForTranslation(sourceText);
  const workerCount = Math.min(3, chunks.length);
  const encoder = new TextEncoder();
  let streamController: ReadableStreamDefaultController<Uint8Array> | null = null;
  let cacheHitCount = 0;
  let aiCacheHitCount = 0;
  let nextIndex = 0;
  let failedChunks = 0;
  let firstChunkMs: number | null = null;
  const emit = (event: Record<string, unknown>) => {
    if (!streamController) return;
    streamController.enqueue(encoder.encode(`data: ${JSON.stringify(event)}\n\n`));
  };
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      streamController = controller;
      const run = async () => {
        const translateWorker = async () => {
          while (true) {
            const index = nextIndex++;
            if (index >= chunks.length) return;
            const chunk = chunks[index].text;
            let providerCallMs = 0;
            try {
              const chunkDigest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(chunk));
              const chunkHash = Array.from(new Uint8Array(chunkDigest)).map(byte => byte.toString(16).padStart(2, "0")).join("");
              const lookupStarted = Date.now();
              const cached = await env.DB!.prepare(
                "SELECT translated_text FROM translation_cache WHERE content_type=? AND content_id=? AND source_hash=? AND target_lang=? AND prompt_version=?"
              ).bind(contentType, contentId, chunkHash, targetLang, promptVersion).first<{ translated_text: string }>();
              cacheLookupMs += Date.now() - lookupStarted;
              if (cached?.translated_text) {
                cacheHitCount++;
                if (index === 0 && firstChunkMs === null) firstChunkMs = Date.now() - startedAt;
                emit({ type: "chunk", index, total: chunks.length, translation: cached.translated_text, separatorAfter: chunks[index].separatorAfter, cached: true });
                continue;
              }
  
              // Acquire a short D1 lease so concurrent requests across isolates
              // share one provider call for this exact content/language/prompt chunk.
              const ownerToken = crypto.randomUUID();
              const leaseExpiry = Math.floor(Date.now() / 1000) + 120;
              const lease = await env.DB!.prepare(
                `INSERT INTO translation_inflight
                  (content_type, content_id, source_hash, target_lang, prompt_version, owner_token, lease_expires_at)
                 VALUES (?, ?, ?, ?, ?, ?, ?)
                 ON CONFLICT(content_type, content_id, source_hash, target_lang, prompt_version)
                 DO UPDATE SET owner_token=excluded.owner_token, lease_expires_at=excluded.lease_expires_at
                 WHERE translation_inflight.lease_expires_at < ?`
              ).bind(contentType, contentId, chunkHash, targetLang, promptVersion, ownerToken, leaseExpiry, Math.floor(Date.now() / 1000)).run();
              const ownsLease = (lease.meta?.changes ?? 0) > 0;
              if (!ownsLease) {
                // Another request is translating this exact chunk. Wait for its
                // D1 cache write instead of starting a duplicate Gemini request.
                let sharedTranslation: string | null = null;
                const waitStarted = Date.now();
                while (Date.now() - waitStarted < 90000) {
                  await new Promise(resolve => setTimeout(resolve, 500));
                  const shared = await env.DB!.prepare(
                    "SELECT translated_text FROM translation_cache WHERE content_type=? AND content_id=? AND source_hash=? AND target_lang=? AND prompt_version=?"
                  ).bind(contentType, contentId, chunkHash, targetLang, promptVersion).first<{ translated_text: string }>();
                  if (shared?.translated_text) { sharedTranslation = shared.translated_text; break; }
                  const activeLease = await env.DB!.prepare(
                    "SELECT lease_expires_at FROM translation_inflight WHERE content_type=? AND content_id=? AND source_hash=? AND target_lang=? AND prompt_version=?"
                  ).bind(contentType, contentId, chunkHash, targetLang, promptVersion).first<{ lease_expires_at: number }>();
                  if (!activeLease || activeLease.lease_expires_at < Math.floor(Date.now() / 1000)) break;
                }
                if (!sharedTranslation) throw new Error("translation_inflight_timeout");
                cacheHitCount++;
                if (index === 0 && firstChunkMs === null) firstChunkMs = Date.now() - startedAt;
                emit({ type: "chunk", index, total: chunks.length, translation: sharedTranslation, separatorAfter: chunks[index].separatorAfter, cached: true });
                continue;
              }
              try {
                // Recheck after acquiring the lease: the previous owner may have
                // completed between our initial cache lookup and lease acquisition.
                const secondCheck = await env.DB!.prepare(
                  "SELECT translated_text FROM translation_cache WHERE content_type=? AND content_id=? AND source_hash=? AND target_lang=? AND prompt_version=?"
                ).bind(contentType, contentId, chunkHash, targetLang, promptVersion).first<{ translated_text: string }>();
                if (secondCheck?.translated_text) {
                  cacheHitCount++;
                  if (index === 0 && firstChunkMs === null) firstChunkMs = Date.now() - startedAt;
                  emit({ type: "chunk", index, total: chunks.length, translation: secondCheck.translated_text, separatorAfter: chunks[index].separatorAfter, cached: true });
                  continue;
                }
                // Cross-content shared cache is checked before reserving daily
                // provider budget, so a cache hit consumes no Gemini allowance.
                const sharedCacheKey = await dependencies.sha256Key(["translation", chunk, targetLang, promptVersion]);
                const sharedCache = await dependencies.readAiCache(sharedCacheKey).catch(() => null);
                const sharedText = typeof sharedCache?.response?.text === "string" ? sharedCache.response.text : "";
                if (sharedText) {
                  try {
                    const sharedPayload = JSON.parse(sharedText);
                    const sharedTranslation = typeof sharedPayload?.translation === "string" ? sharedPayload.translation.trim() : "";
                    if (sharedTranslation && sharedTranslation.length <= 16000) {
                      await env.DB!.prepare(
                        "INSERT INTO translation_cache (content_type,content_id,source_hash,target_lang,prompt_version,translated_text) VALUES (?,?,?,?,?,?) ON CONFLICT(content_type,content_id,source_hash,target_lang,prompt_version) DO UPDATE SET translated_text=excluded.translated_text,updated_at=CURRENT_TIMESTAMP"
                      ).bind(contentType,contentId,chunkHash,targetLang,promptVersion,sharedTranslation).run();
                      await dependencies.recordAiReliabilityMetric({ feature: "translation", event: "cache_hit", model: sharedCache!.model });
                      aiCacheHitCount++;
                      actualModelName = sharedCache!.model;
                      if (index === 0 && firstChunkMs === null) firstChunkMs = Date.now() - startedAt;
                      emit({ type: "chunk", index, total: chunks.length, translation: sharedTranslation, separatorAfter: chunks[index].separatorAfter, cached: true });
                      continue;
                    }
                  } catch {}
                }
  
              const dailyCharBudget = Math.max(1, Number.parseInt(env.TRANSLATION_DAILY_CHAR_BUDGET || "1000000", 10) || 1000000);
              const dailyChunkBudget = Math.max(1, Number.parseInt(env.TRANSLATION_DAILY_CHUNK_BUDGET || "300", 10) || 300);
              const budgetDay = new Date().toISOString().slice(0, 10);
              const userChunkBudget = translationEntitlement.plan === "pro" ? 100 : 20;
              const userReservation = await env.DB!.prepare(
                `INSERT INTO translation_user_usage_daily (user_id, day, provider_chunks)
                 VALUES (?, ?, 1)
                 ON CONFLICT(user_id, day) DO UPDATE SET
                   provider_chunks = provider_chunks + 1,
                   updated_at = CURRENT_TIMESTAMP
                 WHERE provider_chunks + 1 <= ?`
              ).bind(translationUserId, budgetDay, userChunkBudget).run();
              if ((userReservation.meta?.changes ?? 0) === 0) throw new Error("translation_daily_limit_reached");
              const reservation = await env.DB!.prepare(
                `INSERT INTO translation_usage_daily (day, provider_chunks, source_chars)
                 VALUES (?, 1, ?)
                 ON CONFLICT(day) DO UPDATE SET
                   provider_chunks = provider_chunks + 1,
                   source_chars = source_chars + excluded.source_chars,
                   updated_at = CURRENT_TIMESTAMP
                 WHERE provider_chunks + 1 <= ? AND source_chars + excluded.source_chars <= ?`
              ).bind(budgetDay, chunk.length, dailyChunkBudget, dailyCharBudget).run();
              if ((reservation.meta?.changes ?? 0) === 0) {
                await env.DB!.prepare(
                  "UPDATE translation_user_usage_daily SET provider_chunks=MAX(0,provider_chunks-1),updated_at=CURRENT_TIMESTAMP WHERE user_id=? AND day=?"
                ).bind(translationUserId,budgetDay).run().catch(() => {});
                throw new Error("translation_daily_limit_reached");
              }
  
              const glossaryInstructions = await dependencies.buildGlossaryInstructions(chunk, targetLang);
              const prompt = `You are a specialist medical translator for postgraduate plastic, reconstructive and aesthetic surgery education.
  Translate this segment from English into ${languageNames[targetLang]}. This is segment ${index + 1} of ${chunks.length}; translate every sentence in full and do not summarise.
  DOMAIN: plastic surgery, microsurgery, hand surgery, craniofacial surgery, burns, wound healing, breast reconstruction, aesthetic surgery, skin oncology and surgical anatomy.
  TRANSLATION QUALITY RULES:
  - Use terminology used by specialist plastic surgeons and in postgraduate/board-examination teaching, not general-purpose or literal dictionary translations.
  - Preserve exact clinical meaning, certainty, chronology, causal relationships, laterality, anatomy, surgical planes, tissue layers, vascular territories, nerve names, measurements, units, doses, percentages, classifications, grades, eponyms and named procedures.
  - Never convert a possibility into a certainty, a recommendation into a requirement, or a negative finding into a positive one. Preserve qualifiers, contraindications, warnings and differential diagnoses.
  - Keep internationally recognised anatomical Latin terms, eponyms, classification names, named procedures, drug names and standard abbreviations in English when translating them would be nonstandard or ambiguous. On first use, add a concise target-language explanation in parentheses only when it improves understanding. Do not alternate between synonyms for the same technical term.
  - Preserve headings, paragraph order, bullet/list structure, numbering, tables and cross-references. Do not merge separate points or omit repeated information.
  - Do not add clinical advice, corrections, explanations, examples or facts not present in the source. If a phrase is ambiguous, translate conservatively without guessing.
  ${glossaryInstructions}
  Return only valid JSON in this exact shape: {"translation":"..."}.
  CONTENT SEGMENT:
  ${chunk}`;
              const providerStarted = Date.now();
              let generated: string;
              let generatedProviderMs: number | null = null;
              let generatedFromAiCache = false;
              try {
                const generatedResult = await dependencies.callGemini(prompt, {
                   cache: { feature: "translation", normalizedInput: chunk, targetLang, promptVersion, ttlSeconds: 45 * 24 * 60 * 60 },
                  // Respect the configured primary model, then use independent fallbacks.
                  // A quota or capacity failure on one model must not prevent trying the next.
                  models: [...dependencies.aiLearnerModels],
                  ...dependencies.aiProviderOptions,
                  maxAttempts: 1,
                  retryDelayMs: 0,
                  timeoutMs: 12000,
                  expectJson: true,
                  validateJson: (value: any) => typeof value?.translation === "string" &&
                    value.translation.trim().length > 0 && value.translation.length <= 16000
                });
                actualModelName = generatedResult.model;
                generated = generatedResult.text;
                generatedProviderMs = generatedResult.providerMs;
                generatedFromAiCache = generatedResult.attemptCount === 0;
                if (generatedFromAiCache) aiCacheHitCount++;
              } finally {
                providerCallMs = generatedProviderMs ?? (Date.now() - providerStarted);
                providerMs += providerCallMs;
              }
              let parsed: any;
              try { parsed = JSON.parse(generated); } catch { throw new Error("translation_response_invalid"); }
              const translation = typeof parsed?.translation === "string" ? parsed.translation.trim() : "";
              if (!translation || translation.length > 16000) throw new Error("translation_response_invalid");
              await env.DB!.prepare(
                "INSERT INTO translation_cache (content_type,content_id,source_hash,target_lang,prompt_version,translated_text) VALUES (?,?,?,?,?,?) ON CONFLICT(content_type,content_id,source_hash,target_lang,prompt_version) DO UPDATE SET translated_text=excluded.translated_text,updated_at=CURRENT_TIMESTAMP"
              ).bind(contentType, contentId, chunkHash, targetLang, promptVersion, translation).run();
              if (index === 0 && firstChunkMs === null) firstChunkMs = Date.now() - startedAt;
              emit({ type: "chunk", index, total: chunks.length, translation, separatorAfter: chunks[index].separatorAfter, cached: generatedFromAiCache });
              } finally {
                await env.DB!.prepare(
                  "DELETE FROM translation_inflight WHERE content_type=? AND content_id=? AND source_hash=? AND target_lang=? AND prompt_version=? AND owner_token=?"
                ).bind(contentType, contentId, chunkHash, targetLang, promptVersion, ownerToken).run().catch(() => {});
              }
            } catch (error) {
              failedChunks++;
              const rawCode = error instanceof Error ? error.message : "unknown_error";
              const providerMatch = rawCode.match(/^gemini_provider_error:(\d+):([a-z_]+)(?::([a-z0-9.-]+))?$/);
              const failureModel = providerMatch?.[3] || actualModelName;
              const providerCategory = providerMatch?.[2] || (rawCode === "gemini_timeout" ? "timeout" : rawCode === "gemini_network_error" ? "network_error" : "other");
              if (rawCode.startsWith("gemini_provider_error:") || rawCode === "gemini_timeout" || rawCode === "gemini_network_error") {
                const diagnostic = {
                  model: failureModel,
                  status: providerMatch ? Number(providerMatch[1]) : null,
                  category: providerCategory,
                  contentType,
                  targetLang,
                  chunkIndex: index,
                  chunkCount: chunks.length,
                  sourceChars: chunk.length,
                  providerMs: providerCallMs,
                };
                console.warn("[PLASTQUEST translation provider failure]", diagnostic);
                const safeCategory = ["rate_limited", "access_denied", "model_not_found",
                  "provider_unavailable", "provider_error", "timeout", "network_error"].includes(providerCategory)
                  ? providerCategory : "other";
                ctx?.waitUntil(dependencies.recordTranslationProviderFailure({
                  day: new Date().toISOString().slice(0, 10),
                  model: failureModel,
                  category: safeCategory,
                  statusCode: diagnostic.status,
                  contentType,
                  targetLang,
                  chunkIndex: index,
                  chunkCount: chunks.length,
                  sourceChars: chunk.length,
                  providerMs: providerCallMs,
                }).catch(() => {
                  // Diagnostics are best-effort and must never interrupt translation.
                }));
              }
              const code = rawCode === "translation_response_invalid"
                ? "translation_response_invalid"
                : rawCode === "translation_daily_limit_reached"
                  ? "translation_daily_limit_reached" : rawCode === "translation_inflight_timeout"
                    ? "translation_busy_retry" : "translation_unavailable";
              emit({ type: "chunk_error", index, total: chunks.length, error: code });
            }
          }
        };
  
        await Promise.all(Array.from({ length: workerCount }, () => translateWorker()));
        const totalCacheHits = cacheHitCount + aiCacheHitCount;
        cacheStatus = totalCacheHits === chunks.length ? "hit" : "miss";
        resultStatus = failedChunks ? "partial" : "success";
        const metric = {
          day: new Date().toISOString().slice(0, 10), contentType, targetLang,
          cacheStatus, resultStatus, model: actualModelName,
          totalMs: Math.max(0, Date.now() - startedAt), providerMs, cacheLookupMs,
          sourceChars: sourceText.length, chunks: chunks.length, failedChunks,
          firstChunkMs
        };
        ctx?.waitUntil(dependencies.recordTranslationMetric(metric).catch(() => {}));
        emit({ type: "done", total: chunks.length, failedChunks, complete: failedChunks === 0, sourceHash });
        streamController?.close();
        streamController = null;
      };
      void run().catch(error => {
        console.error("Translation stream failed", error instanceof Error ? error.message : String(error));
        try { emit({ type: "fatal", error: "translation_unavailable" }); streamController?.close(); } catch {}
        streamController = null;
      });
    },
    cancel() { streamController = null; }
  });
  
  return new Response(stream, {
    status: 200,
    headers: {
      "content-type": "text/event-stream; charset=utf-8",
      "cache-control": "no-cache, no-transform",
      "x-accel-buffering": "no",
      "x-content-type-options": "nosniff"
    }
  });
}
