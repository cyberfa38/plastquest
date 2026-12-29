import type { Env } from "../index";

type TranscriptionResult = {
  text: string;
  model: string;
  providerMs: number;
  fallbackUsed: boolean;
  category: string;
};

type AudioTranscriptionDependencies = {
  requireSession(request: Request, env: Env, origin: string): Promise<any>;
  getEntitlement(env: Env, userId: string): Promise<{ plan: "free" | "pro" }>;
  audioWeekKey(now?: Date): string;
  now(): Date;
  createId(): string;
  json(data: unknown, status?: number): Response;
  settleReservation(env: Env, userId: string, reservationId: string, usageDate: string, outcome: "committed" | "released"): Promise<void>;
  runTranscription(env: Env, bytes: Uint8Array, audioBase64: string): Promise<TranscriptionResult>;
  recordMetric(env: Env, metric: {
    model: string; outcome: "success" | "failure"; category: string;
    providerMs: number; uploadBytes: number; fallbackUsed: boolean;
  }): Promise<void>;
};

export async function handleAudioTranscribeRoute(
  request: Request,
  env: Env,
  url: URL,
  deps: AudioTranscriptionDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/audio/transcribe" || request.method !== "POST") return null;
  const { json } = deps;
  const sessionResult = await deps.requireSession(request, env, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  if (!env.AI) return json({ error: "transcription_not_configured" }, 503);
  if (!env.DB) return json({ error: "database_not_configured" }, 503);

  let form: FormData;
  try { form = await request.formData(); } catch { return json({ error: "invalid_audio_upload" }, 400); }
  const audio = form.get("audio");
  if (!(audio instanceof File) || audio.size < 1) return json({ error: "audio_required" }, 400);
  if (audio.size > 12 * 1024 * 1024) {
    return json({ error: "audio_too_large", message: "Audio must be under 12 MB. Keep recordings under 6 minutes." }, 413);
  }

  const userId = sessionResult.user.id;
  const audioEntitlement = await deps.getEntitlement(env, userId);
  const transcriptionLimit = audioEntitlement.plan === "pro" ? 10000 : 5;
  const today = deps.audioWeekKey(deps.now());
  const now = deps.now().toISOString();
  const reservationId = deps.createId();
  const expiresAt = new Date(new Date(now).getTime() + 90_000).toISOString();

  try {
    const reserved = await env.DB.batch([
      env.DB.prepare("UPDATE audio_transcription_reservations SET status='expired' WHERE user_id=? AND usage_date=? AND status='reserved' AND expires_at<=?")
        .bind(userId, today, now),
      env.DB.prepare("INSERT OR IGNORE INTO audio_transcription_usage(user_id,usage_date,count) SELECT ?,?,0 WHERE EXISTS(SELECT 1 FROM user WHERE id=?)")
        .bind(userId, today, userId),
      env.DB.prepare("INSERT INTO audio_transcription_reservations(id,user_id,usage_date,status,expires_at) SELECT ?,?,?,'reserved',? WHERE EXISTS(SELECT 1 FROM user WHERE id=?) AND (COALESCE((SELECT count FROM audio_transcription_usage WHERE user_id=? AND usage_date=?),0)+(SELECT COUNT(*) FROM audio_transcription_reservations WHERE user_id=? AND usage_date=? AND status='reserved' AND expires_at>?))<? AND (SELECT COUNT(*) FROM audio_transcription_reservations WHERE user_id=? AND usage_date=? AND status='reserved' AND expires_at>?)<2")
        .bind(reservationId, userId, today, expiresAt, userId, userId, today, userId, today, now, transcriptionLimit, userId, today, now),
    ]);
    if ((reserved[2]?.meta?.changes ?? 0) !== 1) {
      const [usage, active, account] = await Promise.all([
        env.DB.prepare("SELECT count FROM audio_transcription_usage WHERE user_id=? AND usage_date=?").bind(userId, today).first<{ count: number }>(),
        env.DB.prepare("SELECT COUNT(*) AS count FROM audio_transcription_reservations WHERE user_id=? AND usage_date=? AND status='reserved' AND expires_at>?").bind(userId, today, now).first<{ count: number }>(),
        env.DB.prepare("SELECT id FROM user WHERE id=?").bind(userId).first<{ id: string }>(),
      ]);
      if (!account) return json({ error: "session_expired" }, 401);
      const used = Number(usage?.count || 0) + Number(active?.count || 0);
      if (used >= transcriptionLimit) return json({ error: "daily_transcription_limit", message: "Weekly voice dictation allowance reached." }, 429);
      return json({ error: "transcription_busy", message: "Two recordings are already being processed. Please wait and try again." }, 429);
    }
  } catch {
    return json({ error: "usage_limit_unavailable" }, 503);
  }

  let settled = false;
  const settle = async (outcome: "committed" | "released") => {
    if (settled) return;
    await deps.settleReservation(env, userId, reservationId, today, outcome);
    settled = true;
  };
  const transcriptionStartedAt = deps.now().getTime();
  try {
    const bytes = new Uint8Array(await audio.arrayBuffer());
    let audioBase64 = "";
    // Encode 3-byte-aligned chunks so no full-size binary string is retained in memory.
    const chunkSize = 0xC000;
    for (let i = 0; i < bytes.length; i += chunkSize) {
      const chunk = bytes.subarray(i, i + chunkSize);
      let binary = "";
      for (let offset = 0; offset < chunk.length; offset += 1) binary += String.fromCharCode(chunk[offset]);
      audioBase64 += btoa(binary);
    }
    const transcription = await deps.runTranscription(env, bytes, audioBase64);
    if (!transcription.text) {
      await deps.recordMetric(env, {
        model: transcription.model, outcome: "failure", category: "empty_transcript",
        providerMs: transcription.providerMs, uploadBytes: bytes.byteLength, fallbackUsed: transcription.fallbackUsed,
      });
      await settle("released");
      return json({ error: "transcription_empty", message: "No speech was detected. Please try again." }, 422);
    }
    await deps.recordMetric(env, {
      model: transcription.model, outcome: "success", category: transcription.category,
      providerMs: transcription.providerMs, uploadBytes: bytes.byteLength, fallbackUsed: transcription.fallbackUsed,
    });
    await settle("committed");
    return json({ text: transcription.text, model: transcription.model });
  } catch (error) {
    const internalCode = error instanceof Error ? error.message : "unknown";
    const category = internalCode.includes("fallback_skipped_large_audio") ? "fallback_skipped_large_audio"
      : internalCode === "transcription_fallback_timeout" ? "fallback_timeout"
      : internalCode === "transcription_primary_timeout" ? "primary_timeout"
      : internalCode === "transcription_fallback_failed" ? "fallback_provider_failure"
      : internalCode === "transcription_not_configured" ? "not_configured" : "primary_provider_failure";
    await deps.recordMetric(env, {
      model: category === "fallback_provider_failure" || category === "fallback_timeout" ? "whisper" : "whisper-large-v3-turbo",
      outcome: "failure", category, providerMs: Math.max(0, deps.now().getTime() - transcriptionStartedAt),
      uploadBytes: audio.size, fallbackUsed: category === "fallback_provider_failure" || category === "fallback_timeout",
    });
    try { await settle("released"); }
    catch (settleError) { console.error("Audio reservation release failed", settleError instanceof Error ? settleError.message : "unknown"); }
    console.warn("Workers AI transcription failed", category);
    return json({ error: "transcription_failed", message: "Free AI transcription is temporarily unavailable. Please try again." }, 502);
  }
}
