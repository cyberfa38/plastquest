import { describe, expect, it, vi } from "vitest";
import { handleAudioSynthesizeRoute } from "../worker/routes/audio-synthesize";

describe("audio synthesis route", () => {
  const makeDb = (reservationChanges: [number, number] = [1, 1]) => {
    const batch = vi.fn().mockResolvedValue([
      { meta: { changes: 0 } }, { meta: { changes: 0 } },
      { meta: { changes: reservationChanges[0] } }, { meta: { changes: reservationChanges[1] } },
    ]);
    const first = vi.fn().mockResolvedValue({ chars_used: 10 });
    const run = vi.fn().mockResolvedValue({ success: true });
    const prepare = vi.fn(() => ({ bind: vi.fn(() => ({ first, run })) }));
    return { DB: { batch, prepare } as any, batch, prepare };
  };
  const makeDeps = (overrides: Record<string, unknown> = {}) => ({
    requireSession: vi.fn().mockResolvedValue({ ok: true as const, user: { id: "user-1" } }),
    getEntitlement: vi.fn().mockResolvedValue({ plan: "pro" as const }),
    json: (body: unknown, status = 200) => Response.json(body, { status }),
    fetchProvider: vi.fn().mockResolvedValue(new Response(JSON.stringify({ audioContent: "base64-audio" }), { status: 200 })),
    now: () => new Date("2026-12-29T10:00:00.000Z"),
    ...overrides,
  });
  const makeRequest = (body: unknown) => new Request("https://app.test/api/audio/synthesize", {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body),
  });

  it("ignores unrelated paths and methods", async () => {
    const deps = makeDeps();
    expect(await handleAudioSynthesizeRoute(new Request("https://app.test/api/meta"), {} as any, new URL("https://app.test/api/meta"), deps)).toBeNull();
    expect(await handleAudioSynthesizeRoute(new Request("https://app.test/api/audio/synthesize"), {} as any, new URL("https://app.test/api/audio/synthesize"), deps)).toBeNull();
    expect(deps.requireSession).not.toHaveBeenCalled();
  });

  it("preserves authentication and configuration errors", async () => {
    const url = new URL("https://app.test/api/audio/synthesize");
    const authResponse = Response.json({ error: "unauthorized" }, { status: 401 });
    const auth = makeDeps({ requireSession: vi.fn().mockResolvedValue({ ok: false as const, response: authResponse }) });
    expect(await handleAudioSynthesizeRoute(makeRequest({ text: "Hello", language: "en" }), {} as any, url, auth)).toBe(authResponse);
    const noDb = await handleAudioSynthesizeRoute(makeRequest({ text: "Hello", language: "en" }), { GOOGLE_TTS_API_KEY: "test" } as any, url, makeDeps());
    expect(noDb?.status).toBe(503);
    const noKey = await handleAudioSynthesizeRoute(makeRequest({ text: "Hello", language: "en" }), { DB: makeDb().DB } as any, url, makeDeps());
    expect(await noKey?.json()).toEqual({ error: "cloud_tts_not_configured", fallback: "native" });
  });

  it("validates JSON, text length and supported languages", async () => {
    const url = new URL("https://app.test/api/audio/synthesize");
    const env = { DB: makeDb().DB, GOOGLE_TTS_API_KEY: "test" } as any;
    const deps = makeDeps();
    const malformed = await handleAudioSynthesizeRoute(new Request(url, { method: "POST", body: "{" }), env, url, deps);
    expect(malformed?.status).toBe(400);
    expect(await malformed?.json()).toEqual({ error: "invalid_json" });
    expect((await handleAudioSynthesizeRoute(makeRequest({ text: " ", language: "en" }), env, url, deps))?.status).toBe(400);
    expect((await handleAudioSynthesizeRoute(makeRequest({ text: "Hello", language: "xx" }), env, url, deps))?.status).toBe(400);
    expect((await handleAudioSynthesizeRoute(makeRequest({ text: "x".repeat(3501), language: "en" }), env, url, deps))?.status).toBe(413);
    expect(deps.fetchProvider).not.toHaveBeenCalled();
  });

  it("reserves quotas and synthesizes with the existing locale and voice", async () => {
    const db = makeDb();
    const deps = makeDeps();
    const env = { DB: db.DB, GOOGLE_TTS_API_KEY: "test" } as any;
    const result = await handleAudioSynthesizeRoute(makeRequest({ text: " Hello ", language: "tr" }), env, new URL("https://app.test/api/audio/synthesize"), deps);
    expect(result?.status).toBe(200);
    expect(await result?.json()).toEqual({ audioContent: "base64-audio", audioEncoding: "MP3", chars: 5, provider: "chirp-3-hd" });
    const [, init] = (deps.fetchProvider as any).mock.calls[0];
    const payload = JSON.parse(init.body);
    expect(payload.voice).toEqual({ languageCode: "tr-TR", name: "tr-TR-Chirp3-HD-Achird" });
    expect(db.batch).toHaveBeenCalledTimes(1);
    expect(db.prepare).toHaveBeenCalledWith(expect.stringContaining("<=900000"));
    expect(db.prepare).toHaveBeenCalledWith(expect.stringContaining("<=?"));
  });

  it("releases both reservations when the provider fails", async () => {
    const db = makeDb();
    const deps = makeDeps({ fetchProvider: vi.fn().mockResolvedValue(new Response(JSON.stringify({ error: { message: "unavailable" } }), { status: 503 })) });
    const env = { DB: db.DB, GOOGLE_TTS_API_KEY: "test" } as any;
    const result = await handleAudioSynthesizeRoute(makeRequest({ text: "Hello", language: "en" }), env, new URL("https://app.test/api/audio/synthesize"), deps);
    expect(result?.status).toBe(502);
    expect(await result?.json()).toEqual({ error: "cloud_tts_unavailable", fallback: "native" });
    expect(db.batch).toHaveBeenCalledTimes(2);
  });

  it("releases a partial reservation and reports the monthly user limit", async () => {
    const db = makeDb([1, 0]);
    const deps = makeDeps();
    const env = { DB: db.DB, GOOGLE_TTS_API_KEY: "test" } as any;
    const result = await handleAudioSynthesizeRoute(makeRequest({ text: "Hello", language: "en" }), env, new URL("https://app.test/api/audio/synthesize"), deps);
    expect(result?.status).toBe(429);
    expect(await result?.json()).toMatchObject({ error: "monthly_tts_limit_reached", limit: 100000, fallback: "native" });
    expect(deps.fetchProvider).not.toHaveBeenCalled();
  });
});
