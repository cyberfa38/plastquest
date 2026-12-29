import { describe, expect, it, vi } from "vitest";
import { handleAudioTranscribeRoute } from "../worker/routes/audio-transcribe";

describe("audio transcription route", () => {
  const makeDb = (reservationChanges = 1, usageCount = 0, activeCount = 0, account = { id: "user-1" }) => {
    const batch = vi.fn().mockResolvedValue([
      { meta: { changes: 0 } }, { meta: { changes: 0 } }, { meta: { changes: reservationChanges } },
    ]);
    const prepare = vi.fn((query: string) => ({
      bind: vi.fn(() => ({
        first: vi.fn().mockResolvedValue(query.includes("SELECT count FROM audio_transcription_usage")
          ? { count: usageCount }
          : query.includes("SELECT COUNT(*) AS count")
            ? { count: activeCount }
            : account),
        run: vi.fn().mockResolvedValue({ meta: { changes: 1 } }),
      })),
    }));
    return { DB: { batch, prepare } as any, batch, prepare };
  };
  const makeDeps = (overrides: Record<string, unknown> = {}) => ({
    requireSession: vi.fn().mockResolvedValue({ ok: true as const, user: { id: "user-1" } }),
    getEntitlement: vi.fn().mockResolvedValue({ plan: "free" as const }),
    audioWeekKey: vi.fn().mockReturnValue("2026-12-28"),
    now: vi.fn().mockReturnValue(new Date("2026-12-29T10:00:00.000Z")),
    createId: vi.fn().mockReturnValue("reservation-1"),
    json: (body: unknown, status = 200) => Response.json(body, { status }),
    settleReservation: vi.fn().mockResolvedValue(undefined),
    runTranscription: vi.fn().mockResolvedValue({
      text: "vascular compromise", model: "whisper-large-v3-turbo", providerMs: 1200,
      fallbackUsed: false, category: "primary_success",
    }),
    recordMetric: vi.fn().mockResolvedValue(undefined),
    ...overrides,
  });
  const makeRequest = (bytes = new Uint8Array([1, 2, 3, 4])) => {
    const form = new FormData();
    form.append("audio", new Blob([bytes], { type: "audio/webm" }), "recording.webm");
    return new Request("https://app.test/api/audio/transcribe", { method: "POST", body: form });
  };
  const url = new URL("https://app.test/api/audio/transcribe");
  const env = (db = makeDb()) => ({ ...db, AI: { run: vi.fn() } } as any);

  it("ignores unrelated paths and methods", async () => {
    const deps = makeDeps();
    expect(await handleAudioTranscribeRoute(new Request("https://app.test/api/meta"), env(), new URL("https://app.test/api/meta"), deps)).toBeNull();
    expect(await handleAudioTranscribeRoute(new Request(url), env(), url, deps)).toBeNull();
    expect(deps.requireSession).not.toHaveBeenCalled();
  });

  it("preserves authentication and configuration errors", async () => {
    const authResponse = Response.json({ error: "unauthorized" }, { status: 401 });
    const auth = makeDeps({ requireSession: vi.fn().mockResolvedValue({ ok: false as const, response: authResponse }) });
    expect(await handleAudioTranscribeRoute(makeRequest(), env(), url, auth)).toBe(authResponse);
    expect((await handleAudioTranscribeRoute(makeRequest(), { DB: makeDb().DB } as any, url, makeDeps()))?.status).toBe(503);
    expect((await handleAudioTranscribeRoute(makeRequest(), { AI: {} } as any, url, makeDeps()))?.status).toBe(503);
  });

  it("validates multipart audio and the 12 MB upload ceiling", async () => {
    const deps = makeDeps();
    const database = env();
    const malformed = await handleAudioTranscribeRoute(new Request(url, { method: "POST", body: "not multipart" }), database, url, deps);
    expect(malformed?.status).toBe(400);
    const missing = await handleAudioTranscribeRoute(new Request(url, { method: "POST", body: new FormData() }), database, url, deps);
    expect(missing?.status).toBe(400);
    const oversized = await handleAudioTranscribeRoute(makeRequest(new Uint8Array(12 * 1024 * 1024 + 1)), database, url, deps);
    expect(oversized?.status).toBe(413);
    expect(database.DB.batch).not.toHaveBeenCalled();
  });

  it("reserves the weekly Free allowance, transcribes, records anonymous metrics and commits once", async () => {
    const database = env();
    const deps = makeDeps();
    const result = await handleAudioTranscribeRoute(makeRequest(), database, url, deps);
    expect(result?.status).toBe(200);
    expect(await result?.json()).toEqual({ text: "vascular compromise", model: "whisper-large-v3-turbo" });
    expect(deps.audioWeekKey).toHaveBeenCalled();
    expect(database.DB.batch).toHaveBeenCalledTimes(1);
    expect(database.DB.prepare).toHaveBeenCalledWith(expect.stringContaining("expires_at>?))<?"));
    expect(deps.runTranscription).toHaveBeenCalledWith(database, expect.any(Uint8Array), "AQIDBA==");
    expect(deps.recordMetric).toHaveBeenCalledWith(database, expect.objectContaining({
      outcome: "success", uploadBytes: 4, fallbackUsed: false,
    }));
    expect(deps.settleReservation).toHaveBeenCalledWith(database, "user-1", "reservation-1", "2026-12-28", "committed");
  });

  it("enforces Free weekly quota and distinguishes concurrent recordings", async () => {
    const quotaDb = env(makeDb(0, 5, 0));
    const quota = await handleAudioTranscribeRoute(makeRequest(), quotaDb, url, makeDeps());
    expect(quota?.status).toBe(429);
    expect(await quota?.json()).toMatchObject({ error: "daily_transcription_limit" });
    const busyDb = env(makeDb(0, 1, 2));
    const busy = await handleAudioTranscribeRoute(makeRequest(), busyDb, url, makeDeps());
    expect(busy?.status).toBe(429);
    expect(await busy?.json()).toMatchObject({ error: "transcription_busy" });
    const expiredDb = env(makeDb(0, 0, 0, null));
    const expired = await handleAudioTranscribeRoute(makeRequest(), expiredDb, url, makeDeps());
    expect(expired?.status).toBe(401);
  });

  it("uses the Pro server-side safeguard and releases empty transcripts", async () => {
    const database = env();
    const deps = makeDeps({
      getEntitlement: vi.fn().mockResolvedValue({ plan: "pro" as const }),
      runTranscription: vi.fn().mockResolvedValue({
        text: "", model: "whisper", providerMs: 800, fallbackUsed: true, category: "fallback_empty_transcript",
      }),
    });
    const result = await handleAudioTranscribeRoute(makeRequest(), database, url, deps);
    expect(result?.status).toBe(422);
    expect(await result?.json()).toMatchObject({ error: "transcription_empty" });
    const reservationSql = database.DB.prepare.mock.calls.find(([sql]: [string]) => sql.includes("INSERT INTO audio_transcription_reservations"))?.[0];
    expect(reservationSql).toContain("<?");
    const reservationPrepare = database.DB.prepare.mock.results.find((result: any, index: number) => database.DB.prepare.mock.calls[index][0].includes("INSERT INTO audio_transcription_reservations"))?.value;
    expect(reservationPrepare.bind.mock.calls[0]).toContain(10000);
    expect(deps.settleReservation).toHaveBeenCalledWith(database, "user-1", "reservation-1", "2026-12-28", "released");
    expect(deps.recordMetric).toHaveBeenCalledWith(database, expect.objectContaining({ category: "empty_transcript", outcome: "failure" }));
  });

  it("releases the reservation and records only operational metadata on provider failure", async () => {
    const database = env();
    const deps = makeDeps({ runTranscription: vi.fn().mockRejectedValue(new Error("transcription_fallback_timeout")) });
    const result = await handleAudioTranscribeRoute(makeRequest(), database, url, deps);
    expect(result?.status).toBe(502);
    expect(await result?.json()).toMatchObject({ error: "transcription_failed" });
    expect(deps.settleReservation).toHaveBeenCalledWith(database, "user-1", "reservation-1", "2026-12-28", "released");
    expect(deps.recordMetric).toHaveBeenCalledWith(database, expect.objectContaining({
      model: "whisper", category: "fallback_timeout", fallbackUsed: true, outcome: "failure",
    }));
    const metric = (deps.recordMetric as any).mock.calls[0][1];
    expect(metric).not.toHaveProperty("userId");
    expect(metric).not.toHaveProperty("transcript");
    expect(metric).not.toHaveProperty("audio");
  });
});
