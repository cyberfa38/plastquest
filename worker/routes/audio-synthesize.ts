import type { Env } from "../index";

type SynthesizeDependencies = {
  requireSession: (request: Request, env: Env, origin: string) => Promise<any>;
  getEntitlement: (env: Env, userId: string) => Promise<{ plan: "free" | "pro" }>;
  json: (data: unknown, status?: number) => Response;
  fetchProvider: typeof fetch;
  now: () => Date;
};

export async function handleAudioSynthesizeRoute(request: Request, env: Env, url: URL, deps: SynthesizeDependencies): Promise<Response | null> {
  if (url.pathname !== "/api/audio/synthesize" || request.method !== "POST") return null;
  const { json } = deps;
  const sessionResult = await deps.requireSession(request, env, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  if (!env.DB) return json({ error: "database_not_configured" }, 503);
  if (!env.GOOGLE_TTS_API_KEY) return json({ error: "cloud_tts_not_configured", fallback: "native" }, 503);
  let body: any;
  try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
  const textValue = typeof body?.text === "string" ? body.text.trim() : "";
  const language = typeof body?.language === "string" ? body.language : "";
  const locales: Record<string, string> = { en: "en-US", tr: "tr-TR", de: "de-DE", es: "es-ES", fr: "fr-FR" };
  if (!textValue) return json({ error: "text_required" }, 400);
  if (textValue.length > 3500) return json({ error: "text_too_long", maxChars: 3500 }, 413);
  if (!Object.prototype.hasOwnProperty.call(locales, language)) return json({ error: "unsupported_language" }, 400);
  const userId = sessionResult.user.id;
  const month = deps.now().toISOString().slice(0, 7);
  const chars = textValue.length;
  const entitlement = await deps.getEntitlement(env, userId);
  const monthlyLimit = entitlement.plan === "pro" ? 100000 : 30000;
  const voiceStyles: Record<string, string> = { en: "Achird", tr: "Achird", de: "Rasalgethi", es: "Achird", fr: "Achird" };
  const voiceName = locales[language] + "-Chirp3-HD-" + voiceStyles[language];
  try {
    const reserved = await env.DB.batch([
      env.DB.prepare("INSERT OR IGNORE INTO tts_usage_monthly(month_key,chars_used) VALUES(?,0)").bind(month),
      env.DB.prepare("INSERT OR IGNORE INTO tts_usage_user_monthly(user_id,month_key,chars_used) SELECT ?,?,0 WHERE EXISTS(SELECT 1 FROM user WHERE id=?)").bind(userId,month,userId),
      env.DB.prepare("UPDATE tts_usage_monthly SET chars_used=chars_used+? WHERE month_key=? AND chars_used+?<=900000").bind(chars,month,chars),
      env.DB.prepare("UPDATE tts_usage_user_monthly SET chars_used=chars_used+? WHERE user_id=? AND month_key=? AND chars_used+?<=?").bind(chars,userId,month,chars,monthlyLimit)
    ]);
    const platformReserved = (reserved[2]?.meta?.changes || 0) === 1;
    const userReserved = (reserved[3]?.meta?.changes || 0) === 1;
    if (!platformReserved || !userReserved) {
      if (platformReserved) await env.DB.prepare("UPDATE tts_usage_monthly SET chars_used=MAX(0,chars_used-?) WHERE month_key=?").bind(chars,month).run();
      if (userReserved) await env.DB.prepare("UPDATE tts_usage_user_monthly SET chars_used=MAX(0,chars_used-?) WHERE user_id=? AND month_key=?").bind(chars,userId,month).run();
      const platformUsage = await env.DB.prepare("SELECT chars_used FROM tts_usage_monthly WHERE month_key=?").bind(month).first<{chars_used:number}>();
      const userUsage = await env.DB.prepare("SELECT chars_used FROM tts_usage_user_monthly WHERE user_id=? AND month_key=?").bind(userId,month).first<{chars_used:number}>();
      if (Number(platformUsage?.chars_used || 0) + chars > 900000) return json({ error: "monthly_tts_platform_budget_reached", fallback: "native" }, 429);
      return json({ error: "monthly_tts_limit_reached", limit: monthlyLimit, used: Number(userUsage?.chars_used || 0), remaining: Math.max(0, monthlyLimit - Number(userUsage?.chars_used || 0)), period: month, fallback: "native" }, 429);
    }
  } catch {
    return json({ error: "tts_usage_unavailable", fallback: "native" }, 503);
  }
  let committed = false;
  try {
    const providerResponse = await deps.fetchProvider("https://texttospeech.googleapis.com/v1/text:synthesize", {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": env.GOOGLE_TTS_API_KEY },
      body: JSON.stringify({ input: { text: textValue }, voice: { languageCode: locales[language], name: voiceName }, audioConfig: { audioEncoding: "MP3" } }),
      signal: request.signal
    });
    const payload = await providerResponse.json() as { audioContent?: string; error?: { message?: string } };
    if (!providerResponse.ok || typeof payload.audioContent !== "string") {
      console.error("google_tts_provider_error", providerResponse.status, payload.error?.message || "invalid_audio_response");
      return json({ error: "cloud_tts_unavailable", fallback: "native" }, 502);
    }
    committed = true;
    return json({ audioContent: payload.audioContent, audioEncoding: "MP3", chars, provider: "chirp-3-hd" });
  } catch {
    return json({ error: "cloud_tts_unavailable", fallback: "native" }, 502);
  } finally {
    if (!committed) await env.DB.batch([
      env.DB.prepare("UPDATE tts_usage_monthly SET chars_used=MAX(0,chars_used-?) WHERE month_key=?").bind(chars,month),
      env.DB.prepare("UPDATE tts_usage_user_monthly SET chars_used=MAX(0,chars_used-?) WHERE user_id=? AND month_key=?").bind(chars,userId,month)
    ]);
  }
}
