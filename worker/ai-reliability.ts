export interface AiReliabilityStatement {
  bind(...values: unknown[]): AiReliabilityStatement;
  first<T = unknown>(): Promise<T | null>;
  run(): Promise<{ meta?: { changes?: number } }>;
}
export interface AiReliabilityDb {
  prepare(query: string): AiReliabilityStatement;
}
const isoAfter = (seconds: number) => new Date(Date.now() + Math.max(1, seconds) * 1000).toISOString();
const toHex = (bytes: ArrayBuffer) => Array.from(new Uint8Array(bytes), value => value.toString(16).padStart(2, "0")).join("");

export async function sha256Key(parts: Array<string | number | null | undefined>): Promise<string> {
  // JSON array framing prevents delimiter collisions when user-supplied text
  // contains the separator character. Preserve the existing normalization rules.
  const normalized = parts.map(value => String(value ?? "").normalize("NFKC").trim());
  return toHex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(JSON.stringify(normalized))));
}

export async function readAiCache(db: AiReliabilityDb, cacheKey: string): Promise<{ response: any; model: string } | null> {
  const row = await db.prepare("SELECT response_json,model FROM ai_cache WHERE cache_key=? AND expires_at>? LIMIT 1")
    .bind(cacheKey, new Date().toISOString()).first<{response_json:string;model:string}>();
  if (!row) return null;
  try { return { response: JSON.parse(row.response_json), model: row.model }; } catch { return null; }
}
export async function writeAiCache(db: AiReliabilityDb, input: {
  cacheKey: string; feature: string; model: string; response: unknown; ttlSeconds: number;
}): Promise<void> {
  const now = new Date().toISOString();
  await db.prepare("DELETE FROM ai_cache WHERE expires_at<=?").bind(now).run().catch(() => {});
  await db.prepare(`INSERT INTO ai_cache(cache_key,feature,model,response_json,created_at,expires_at)
    VALUES(?,?,?,?,?,?) ON CONFLICT(cache_key) DO UPDATE SET feature=excluded.feature,model=excluded.model,
    response_json=excluded.response_json,created_at=excluded.created_at,expires_at=excluded.expires_at`)
    .bind(input.cacheKey,input.feature,input.model,JSON.stringify(input.response),new Date().toISOString(),isoAfter(input.ttlSeconds)).run();
}
export async function isAiModelCoolingDown(db: AiReliabilityDb, model: string, now = new Date().toISOString()): Promise<boolean> {
  const row = await db.prepare("SELECT cooldown_until FROM ai_model_cooldown WHERE model=? LIMIT 1")
    .bind(model).first<{cooldown_until:string}>();
  return !!row && row.cooldown_until > now;
}
export function computeCooldownSeconds(retryAfterHeader: string | null, dailyQuotaSignal: boolean, nowMs = Date.now()): number {
  let retrySeconds = 5 * 60;
  if (retryAfterHeader) {
    const numeric = Number(retryAfterHeader);
    if (Number.isFinite(numeric) && numeric >= 0) retrySeconds = Math.max(1, Math.min(24 * 60 * 60, Math.ceil(numeric)));
    else {
      const dateMs = Date.parse(retryAfterHeader);
      if (Number.isFinite(dateMs)) retrySeconds = Math.max(1, Math.min(24 * 60 * 60, Math.ceil((dateMs - nowMs) / 1000)));
    }
  }
  return dailyQuotaSignal ? Math.max(retrySeconds, 6 * 60 * 60) : retrySeconds;
}
export async function writeAiModelCooldown(db: AiReliabilityDb, model: string, seconds: number, status: number, error: string): Promise<void> {
  await db.prepare(`INSERT INTO ai_model_cooldown(model,cooldown_until,last_status,last_error,updated_at)
    VALUES(?,?,?,?,?) ON CONFLICT(model) DO UPDATE SET cooldown_until=MAX(cooldown_until,excluded.cooldown_until),
    last_status=excluded.last_status,last_error=excluded.last_error,updated_at=excluded.updated_at`)
    .bind(model,isoAfter(seconds),status,error.slice(0,240),new Date().toISOString()).run();
}
export type IdempotencyClaim =
  | { kind: "disabled" }
  | { kind: "replay"; response: any }
  | { kind: "busy" }
  | { kind: "mismatch" }
  | { kind: "claimed"; userId: string; feature: string; key: string };
export async function recordAiReliabilityMetric(
  db: AiReliabilityDb,
  metric: { feature: string; event: string; model?: string | null }
): Promise<void> {
  try {
    await db.prepare(`INSERT INTO ai_reliability_metrics_daily(day,feature,event,model,count)
      VALUES(?,?,?,?,1)
      ON CONFLICT(day,feature,event,model)
      DO UPDATE SET count=count+1`)
      .bind(new Date().toISOString().slice(0, 10), metric.feature.slice(0, 80),
        metric.event.slice(0, 80), (metric.model || "").slice(0, 120)).run();
  } catch {
    // Reliability telemetry is best-effort and must never block an AI request.
  }
}
export async function claimAiIdempotency(db: AiReliabilityDb, userId: string, feature: string, key: string | null, requestHash: string): Promise<IdempotencyClaim> {
  if (!key) return {kind:"disabled"};
  const safeKey = key.trim().slice(0,128);
  if (!safeKey) return {kind:"disabled"};
  const now = new Date().toISOString();
  await db.prepare("DELETE FROM ai_request_idempotency WHERE expires_at<=?").bind(now).run().catch(() => {});
  const inserted = await db.prepare(`INSERT OR IGNORE INTO ai_request_idempotency(user_id,feature,idempotency_key,request_hash,status,response_json,created_at,expires_at)
    VALUES(?,?,?,?,'in_progress',NULL,?,?)`).bind(userId,feature,safeKey,requestHash,now,isoAfter(5*60)).run();
  if ((inserted.meta?.changes ?? 0) === 1) return {kind:"claimed",userId,feature,key:safeKey};
  let row = await db.prepare("SELECT request_hash,status,response_json,expires_at FROM ai_request_idempotency WHERE user_id=? AND feature=? AND idempotency_key=?")
    .bind(userId,feature,safeKey).first<{request_hash:string;status:string;response_json:string|null;expires_at:string}>();
  if (row && row.expires_at <= now) {
    const reclaimed = await db.prepare(`UPDATE ai_request_idempotency SET request_hash=?,status='in_progress',response_json=NULL,created_at=?,expires_at=?
      WHERE user_id=? AND feature=? AND idempotency_key=? AND expires_at<=?`)
      .bind(requestHash,now,isoAfter(5*60),userId,feature,safeKey,now).run();
    if ((reclaimed.meta?.changes ?? 0) === 1) return {kind:"claimed",userId,feature,key:safeKey};
    row = await db.prepare("SELECT request_hash,status,response_json,expires_at FROM ai_request_idempotency WHERE user_id=? AND feature=? AND idempotency_key=?")
      .bind(userId,feature,safeKey).first<{request_hash:string;status:string;response_json:string|null;expires_at:string}>();
  }
  if (row && row.request_hash !== requestHash) {
    await recordAiReliabilityMetric(db, { feature, event: "idempotency_hash_mismatch" });
    return {kind:"mismatch"};
  }
  if (!row) {
    await recordAiReliabilityMetric(db, { feature, event: "idempotency_busy" });
    return {kind:"busy"};
  }
  if (row.status === "completed" && row.response_json) {
    try {
      await recordAiReliabilityMetric(db, { feature, event: "idempotency_replay" });
      return {kind:"replay",response:JSON.parse(row.response_json)};
    } catch {}
  }
  await recordAiReliabilityMetric(db, { feature, event: "idempotency_busy" });
  return {kind:"busy"};
}
export async function completeAiIdempotency(db: AiReliabilityDb, claim: IdempotencyClaim, response: unknown): Promise<void> {
  if (claim.kind !== "claimed") return;
  await db.prepare("UPDATE ai_request_idempotency SET status='completed',response_json=?,expires_at=? WHERE user_id=? AND feature=? AND idempotency_key=? AND status='in_progress'")
    .bind(JSON.stringify(response),isoAfter(24*60*60),claim.userId,claim.feature,claim.key).run();
}
export async function releaseAiIdempotency(db: AiReliabilityDb, claim: IdempotencyClaim): Promise<void> {
  if (claim.kind !== "claimed") return;
  await db.prepare("DELETE FROM ai_request_idempotency WHERE user_id=? AND feature=? AND idempotency_key=? AND status='in_progress'")
    .bind(claim.userId,claim.feature,claim.key).run();
}
export function calculateFiveDomainAverage(scores: Record<string, number>, keys: readonly string[]): number {
  const values = keys.map(key => scores[key]);
  if (values.some(value => typeof value !== "number" || !Number.isFinite(value) || value < 0 || value > 10)) {
    throw new Error("invalid_rubric_scores");
  }
  return Math.round((values.reduce((sum,value)=>sum+value,0) / values.length) * 10) / 10;
}
