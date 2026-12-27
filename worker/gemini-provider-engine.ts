import type { Env } from "./index";
import { computeCooldownSeconds, isAiModelCoolingDown, readAiCache, recordAiReliabilityMetric, sha256Key, writeAiCache, writeAiModelCooldown } from "./ai-reliability";
import { readGeminiProviderDiagnostics, type GeminiProviderDiagnostics } from "./gemini-provider-diagnostics";

const AI_FALLBACK_MODELS = ["gemini-3.8-flash", "gemini-3.6-flash", "gemini-3.5-flash-lite"] as const;
export const AI_PROVIDER_OPTIONS = { maxAttempts: 1, retryDelayMs: 400, timeoutMs: 20000 };

export function resolveGeminiModels(configuredPrimary: string, requestedModels?: readonly string[]): string[] {
  return Array.from(new Set((requestedModels?.length ? requestedModels : [configuredPrimary, ...AI_FALLBACK_MODELS]).filter(Boolean)));
}

export type AiMetricFeature = "ai_tutor" | "ai_evaluator" | "ai_oral_exam";
export async function recordAiProviderMetric(env: Env, metric: {
  feature: AiMetricFeature; model: string; outcome: "success" | "failure";
  category: string; fallbackReason: string; fallbackFromModel: string; statusCode: number | null;
  providerMs: number; attemptCount: number; fallbackUsed: boolean;
  primaryStatusCode?: number | null; primaryProviderStatus?: string | null; primaryProviderReason?: string | null;
  primaryQuotaMetric?: string | null; primaryQuotaLimit?: string | null; primaryRetryAfterSeconds?: number | null;
}): Promise<void> {
  if (!env.DB) return;
  try {
    await env.DB.prepare(
      `INSERT INTO ai_provider_metrics
        (day, feature, model, outcome, category, fallback_reason, fallback_from_model, status_code,
         provider_ms, attempt_count, fallback_used, primary_status_code, primary_provider_status,
         primary_provider_reason, primary_quota_metric, primary_quota_limit, primary_retry_after_seconds)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).bind(new Date().toISOString().slice(0, 10), metric.feature, metric.model,
      metric.outcome, metric.category, metric.fallbackReason || null, metric.fallbackFromModel || null, metric.statusCode,
      metric.providerMs, metric.attemptCount, metric.fallbackUsed ? 1 : 0,
      metric.primaryStatusCode ?? null, metric.primaryProviderStatus ?? null, metric.primaryProviderReason ?? null,
      metric.primaryQuotaMetric ?? null, metric.primaryQuotaLimit ?? null, metric.primaryRetryAfterSeconds ?? null).run();
  } catch (error) {
    // Telemetry must never interrupt a learner's AI request.
    console.warn("[PLASTQUEST AI metrics write failed]", error instanceof Error ? error.message : "unknown");
  }
}



export async function callGemini(env: Env, prompt: string, maxOutputTokens = 1600, options: { models?: string[]; maxAttempts?: number; retryDelayMs?: number; timeoutMs?: number; expectJson?: boolean; validateJson?: (value: any) => boolean; schemaRetryAttempts?: number; validationHint?: (value: any) => string; feature?: AiMetricFeature; responseSchema?: Record<string, unknown>; cache?: { feature: string; normalizedInput: string; targetLang: string; promptVersion: string; ttlSeconds?: number } } = {}): Promise<{text:string;status?:number;model:string;providerMs:number;attemptCount:number;fallbackUsed:boolean}> {
  const configuredPrimary = env.GEMINI_MODEL?.trim() || "gemini-3.8-flash";
  // An explicit model list is an authoritative feature-specific routing policy.
  // Do not silently prepend GEMINI_MODEL: doing so can route every request back
  // to a quota-exhausted model before the available fallbacks are tried.
  const models = resolveGeminiModels(configuredPrimary, options.models);
  let cacheKey: string | null = null;
  if (env.DB && options.cache && ["translation", "lesson_static"].includes(options.cache.feature)) {
    cacheKey = await sha256Key([options.cache.feature, options.cache.normalizedInput, options.cache.targetLang, options.cache.promptVersion]);
    const cached = await readAiCache(env.DB, cacheKey).catch(() => null);
    if (cached && typeof cached.response?.text === "string" && cached.response.text.trim()) {
      await recordAiReliabilityMetric(env.DB, { feature: options.cache.feature, event: "cache_hit", model: cached.model });
      return { text: cached.response.text, status: 200, model: cached.model, providerMs: 0, attemptCount: 0, fallbackUsed: false };
    }
    await recordAiReliabilityMetric(env.DB, { feature: options.cache.feature, event: "cache_miss" });
  }
  if (!env.GEMINI_API_KEY) throw new Error("gemini_not_configured");
  const maxAttempts = Math.max(1, Math.min(3, options.maxAttempts ?? AI_PROVIDER_OPTIONS.maxAttempts));
  const retryDelayMs = Math.max(0, options.retryDelayMs ?? AI_PROVIDER_OPTIONS.retryDelayMs);
  const schemaRetryAttempts = Math.max(0, Math.min(1, options.schemaRetryAttempts ?? 0));
  const configuredTimeout = Number.parseInt(env.TRANSLATION_PROVIDER_TIMEOUT_MS || "", 10);
  const timeoutMs = Math.max(5000, Math.min(45000,
    options.timeoutMs ?? (Number.isFinite(configuredTimeout) && configuredTimeout > 0 ? configuredTimeout : AI_PROVIDER_OPTIONS.timeoutMs)));
  const transient = new Set([429, 500, 502, 503, 504]);
  let lastStatus = 0;
  let lastCategory = "provider_error";
  let lastNetworkFailure = false;
  let lastTimeout = false;
  let lastModel = models[0] || "unknown";
  let attemptCount = 0;
  let fallbackUsed = false;
  let schemaRepairUsed = false;
  let fallbackReason = "";
  let fallbackFromModel = "";
  let primaryDiagnostics: GeminiProviderDiagnostics = { status: null, reason: null, quotaMetric: null, quotaLimit: null, retryAfterSeconds: null };
  let primaryStatusCode: number | null = null;
  const providerStartedAt = Date.now();
  let cooldownSkipped = 0;
  for (let modelIndex = 0; modelIndex < models.length; modelIndex++) {
    const model = models[modelIndex];
    if (env.DB && await isAiModelCoolingDown(env.DB, model).catch(() => false)) {
      cooldownSkipped++;
      await recordAiReliabilityMetric(env.DB, { feature: options.cache?.feature || options.feature || "ai", event: "model_cooldown_skip", model });
      lastModel = model;
      lastCategory = "model_cooldown";
      if (modelIndex === 0) { fallbackReason = "model_cooldown"; fallbackFromModel = model; }
      continue;
    }
    if (modelIndex > 0) fallbackUsed = true;
    lastModel = model;
    let schemaRetryCount = 0;
    let requestPrompt = prompt;
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      attemptCount += 1;
      const controller = new AbortController();
      let timedOut = false;
      const timeoutId = setTimeout(() => {
        timedOut = true;
        controller.abort();
      }, timeoutMs);
      try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
          method: "POST",
          headers: { "content-type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: requestPrompt }] }],
            generationConfig: { responseMimeType: "application/json", maxOutputTokens, ...(options.responseSchema ? { responseSchema: options.responseSchema } : {}) }
          }),
          signal: controller.signal
        });
        if (response.ok) {
          let payload: any;
          try {
            payload = await response.json();
          } catch {
            // A successful HTTP status with an unreadable provider body is still
            // a failed generation. Move to the fallback model instead of
            // surfacing a one-off parse error to the learner.
            lastStatus = response.status;
            lastCategory = "invalid_response";
            lastNetworkFailure = false;
            lastTimeout = false;
            break;
          }
          const candidate = payload?.candidates?.[0];
          const finishReason = String(candidate?.finishReason || "");
          const text = (candidate?.content?.parts || []).map((part:any)=>part.text || "").join("").trim();
          if (!text) {
            // Gemini can return HTTP 200 without candidate text (for example,
            // a blocked/empty candidate). Treat it as a provider failure and
            // try the configured fallback model once.
            lastStatus = response.status;
            lastCategory = "empty_response";
            lastNetworkFailure = false;
            lastTimeout = false;
            break;
          }
          if (options.expectJson || options.validateJson) {
            let parsed: any;
            try {
              parsed = JSON.parse(text);
            } catch {
              // Retry one malformed final report on the same model before
              // spending another model fallback. Keep the original task and
              // schema authoritative; the repair instruction adds no new facts.
              lastStatus = response.status;
              lastCategory = "invalid_json";
              lastNetworkFailure = false;
              lastTimeout = false;
              if (finishReason === "STOP" && schemaRetryCount < schemaRetryAttempts && !schemaRepairUsed) {
                schemaRetryCount += 1;
                schemaRepairUsed = true;
                requestPrompt = `${prompt}\n\nRESPONSE REPAIR REQUIRED: Your previous response was not valid JSON. Return a complete, syntactically valid JSON object that follows the exact schema in the original prompt. Do not omit required fields and do not add commentary.`;
                attempt -= 1;
                continue;
              }
              break;
            }
            if (options.validateJson && !options.validateJson(parsed)) {
              // A syntactically valid response can still miss required fields.
              // Give the same model one schema-focused repair attempt before
              // moving to another provider model.
              lastStatus = response.status;
              lastCategory = "invalid_json_schema";
              lastNetworkFailure = false;
              lastTimeout = false;
              if (finishReason === "STOP" && schemaRetryCount < schemaRetryAttempts && !schemaRepairUsed) {
                schemaRetryCount += 1;
                schemaRepairUsed = true;
                const hint = options.validationHint?.(parsed)?.trim().slice(0, 1200) || "One or more required fields or value types do not match the original response schema.";
                requestPrompt = `${prompt}\n\nRESPONSE SCHEMA REPAIR REQUIRED: The previous JSON did not satisfy the required schema. Correct these issues: ${hint}. Return a complete corrected JSON object. Preserve clinically appropriate content, do not invent clinical facts, do not omit required fields, and return JSON only.`;
                attempt -= 1;
                continue;
              }
              break;
            }
          }
          const providerMs = Math.max(0, Date.now() - providerStartedAt);
          if (env.DB && cacheKey && options.cache) {
            await writeAiCache(env.DB, { cacheKey, feature: options.cache.feature, model, response: { text }, ttlSeconds: options.cache.ttlSeconds ?? 30 * 24 * 60 * 60 }).catch(() => {});
          }
          if (options.feature) await recordAiProviderMetric(env, {
            feature: options.feature, model, outcome: "success",
            category: fallbackUsed ? "fallback_success" : "success",
            fallbackReason, fallbackFromModel, statusCode: response.status, providerMs, attemptCount, fallbackUsed,
            primaryStatusCode, primaryProviderStatus: primaryDiagnostics.status, primaryProviderReason: primaryDiagnostics.reason,
            primaryQuotaMetric: primaryDiagnostics.quotaMetric, primaryQuotaLimit: primaryDiagnostics.quotaLimit,
            primaryRetryAfterSeconds: primaryDiagnostics.retryAfterSeconds
          });
          return { text, status: response.status, model, providerMs, attemptCount, fallbackUsed };
        }
        lastStatus = response.status;
        let providerDiagnostics: GeminiProviderDiagnostics = { status: null, reason: null, quotaMetric: null, quotaLimit: null, retryAfterSeconds: null };
        try {
          const err:any = await response.json();
          providerDiagnostics = readGeminiProviderDiagnostics(err);
        } catch {}
        const providerStatus = providerDiagnostics.status || "";
        if ((response.status === 429 || providerStatus === "RESOURCE_EXHAUSTED") && env.DB) {
          const quotaText = [providerDiagnostics.quotaMetric, providerDiagnostics.quotaLimit, providerDiagnostics.reason].filter(Boolean).join(" ").toLowerCase();
          const dailyQuotaSignal = /per_day|perday|daily|requests_per_day|tokens_per_day/.test(quotaText);
          const cooldownSeconds = computeCooldownSeconds(response.headers.get("retry-after"), dailyQuotaSignal);
          await writeAiModelCooldown(env.DB, model, cooldownSeconds, response.status, providerStatus || "HTTP_429").catch(() => {});
        }
        if (modelIndex === 0) {
          primaryStatusCode = response.status;
          primaryDiagnostics = providerDiagnostics;
        }
        lastCategory = response.status === 429 || providerStatus === "RESOURCE_EXHAUSTED" ? "rate_limited"
          : response.status === 403 || providerStatus === "PERMISSION_DENIED" ? "access_denied"
          : response.status === 404 || providerStatus === "NOT_FOUND" ? "model_not_found"
          : transient.has(response.status) || providerStatus === "UNAVAILABLE" ? "provider_unavailable"
          : "provider_error";
        lastNetworkFailure = false;
        lastTimeout = false;
        // A 429/quota exhaustion is model-specific for this request: do not
        // spend more attempts on the exhausted model; move directly to fallback.
        if (lastCategory === "rate_limited" || !transient.has(response.status)) break;
      } catch (error) {
        lastTimeout = timedOut;
        lastNetworkFailure = !timedOut;
        lastStatus = 0;
        lastCategory = timedOut ? "timeout" : "network_error";
      } finally {
        clearTimeout(timeoutId);
      }
      if (attempt + 1 < maxAttempts) {
        const delay = lastCategory === "rate_limited" ? Math.max(retryDelayMs, 1200) : retryDelayMs;
        await new Promise(resolve => setTimeout(resolve, delay * (attempt + 1)));
      }
    }
    if (modelIndex < models.length - 1) { fallbackReason = lastCategory; fallbackFromModel = model; }
  }
  if (options.feature) await recordAiProviderMetric(env, {
    feature: options.feature, model: lastModel, outcome: "failure", category: lastCategory,
    fallbackReason, fallbackFromModel, statusCode: lastStatus || null,
    providerMs: Math.max(0, Date.now() - providerStartedAt), attemptCount, fallbackUsed,
    primaryStatusCode, primaryProviderStatus: primaryDiagnostics.status, primaryProviderReason: primaryDiagnostics.reason,
    primaryQuotaMetric: primaryDiagnostics.quotaMetric, primaryQuotaLimit: primaryDiagnostics.quotaLimit,
    primaryRetryAfterSeconds: primaryDiagnostics.retryAfterSeconds
  });
  if (cooldownSkipped === models.length && models.length > 0) throw new Error("gemini_models_cooling_down");
  if (lastTimeout) throw new Error("gemini_timeout");
  if (lastNetworkFailure) throw new Error("gemini_network_error");
  throw new Error(`gemini_provider_error:${lastStatus || 503}:${lastCategory}:${lastModel}`);
}
