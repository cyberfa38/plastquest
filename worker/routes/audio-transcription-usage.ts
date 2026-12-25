type AudioUsageStatement = {
  bind(...values: unknown[]): AudioUsageStatement;
  first<T = unknown>(): Promise<T | null>;
};

type AudioUsageEnv = {
  DB?: { prepare(query: string): AudioUsageStatement };
};

type AudioUsageSessionResult =
  | { ok: false; response: Response }
  | { ok: true; user: { id: string } };

type AudioTranscriptionUsageDependencies = {
  requireSession(request: Request, origin: string): Promise<AudioUsageSessionResult>;
  getEntitlement(userId: string): Promise<{ plan: "free" | "pro" }>;
  audioWeekKey(): string;
  now(): string;
  json(data: unknown, status?: number): Response;
};

/** Returns the learner's weekly audio-transcription quota and active reservations. */
export async function handleAudioTranscriptionUsageRoute(
  request: Request,
  env: AudioUsageEnv,
  url: URL,
  dependencies: AudioTranscriptionUsageDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/audio/transcription-usage" || request.method !== "GET") return null;

  const sessionResult = await dependencies.requireSession(request, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  if (!env.DB) return dependencies.json({ error: "database_not_configured" }, 503);

  const usageDate = dependencies.audioWeekKey();
  const now = dependencies.now();
  const entitlement = await dependencies.getEntitlement(sessionResult.user.id);
  const limit = entitlement.plan === "pro" ? 10000 : 5;

  try {
    const [usage, active] = await Promise.all([
      env.DB.prepare("SELECT count FROM audio_transcription_usage WHERE user_id=? AND usage_date=?")
        .bind(sessionResult.user.id, usageDate).first<{ count: number }>(),
      env.DB.prepare("SELECT COUNT(*) AS count FROM audio_transcription_reservations WHERE user_id=? AND usage_date=? AND status='reserved' AND expires_at>?")
        .bind(sessionResult.user.id, usageDate, now).first<{ count: number }>(),
    ]);
    const used = Number(usage?.count || 0) + Number(active?.count || 0);
    return dependencies.json({
      used,
      limit,
      remaining: Math.max(0, limit - used),
      plan: entitlement.plan,
      resetsAt: "Monday 00:00 UTC",
    });
  } catch {
    return dependencies.json({ error: "usage_limit_unavailable" }, 503);
  }
}
