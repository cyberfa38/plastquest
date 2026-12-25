import { describe, expect, it, vi } from "vitest";
import { handleAudioTranscriptionUsageRoute } from "../worker/routes/audio-transcription-usage";

describe("audio transcription usage route", () => {
  const makeJson = () => vi.fn((body: unknown, status = 200) => Response.json(body, { status }));
  const makeDb = (usage: unknown = { count: 2 }, active: unknown = { count: 1 }) => {
    const first = vi.fn()
      .mockResolvedValueOnce(usage)
      .mockResolvedValueOnce(active);
    const bind = vi.fn(() => ({ first }));
    const prepare = vi.fn(() => ({ bind }));
    return { DB: { prepare }, prepare, bind, first };
  };
  const dependencies = (overrides: Record<string, unknown> = {}) => ({
    requireSession: vi.fn().mockResolvedValue({ ok: true, user: { id: "user-1" } }),
    getEntitlement: vi.fn().mockResolvedValue({ plan: "free" as const }),
    audioWeekKey: vi.fn().mockReturnValue("2026-12-21"),
    now: vi.fn().mockReturnValue("2026-12-25T05:00:00.000Z"),
    json: makeJson(),
    ...overrides,
  });

  it("does not claim unrelated paths or methods", async () => {
    const deps = dependencies();
    const url = new URL("https://app.test/api/audio/transcribe");
    expect(await handleAudioTranscriptionUsageRoute(new Request(url), makeDb(), url, deps)).toBeNull();
    const wrongMethod = new Request("https://app.test/api/audio/transcription-usage", { method: "POST" });
    expect(await handleAudioTranscriptionUsageRoute(wrongMethod, makeDb(), new URL(wrongMethod.url), deps)).toBeNull();
    expect(deps.requireSession).not.toHaveBeenCalled();
  });

  it("returns the session failure unchanged", async () => {
    const response = Response.json({ error: "unauthorized" }, { status: 401 });
    const deps = dependencies({ requireSession: vi.fn().mockResolvedValue({ ok: false, response }) });
    const url = new URL("https://app.test/api/audio/transcription-usage");
    expect(await handleAudioTranscriptionUsageRoute(new Request(url), makeDb(), url, deps)).toBe(response);
    expect(deps.getEntitlement).not.toHaveBeenCalled();
  });

  it("requires the database after authentication", async () => {
    const deps = dependencies();
    const url = new URL("https://app.test/api/audio/transcription-usage");
    const response = await handleAudioTranscriptionUsageRoute(new Request(url), {}, url, deps);
    expect(response?.status).toBe(503);
    expect(await response?.json()).toEqual({ error: "database_not_configured" });
  });

  it("combines committed usage and active reservations for the free weekly limit", async () => {
    const db = makeDb({ count: 2 }, { count: 1 });
    const deps = dependencies();
    const url = new URL("https://app.test/api/audio/transcription-usage");
    const response = await handleAudioTranscriptionUsageRoute(new Request(url), db, url, deps);
    expect(await response?.json()).toEqual({
      used: 3, limit: 5, remaining: 2, plan: "free", resetsAt: "Monday 00:00 UTC",
    });
    expect(deps.audioWeekKey).toHaveBeenCalledOnce();
    expect(deps.now).toHaveBeenCalledOnce();
    expect(db.prepare).toHaveBeenCalledTimes(2);
    expect(db.bind).toHaveBeenNthCalledWith(1, "user-1", "2026-12-21");
    expect(db.bind).toHaveBeenNthCalledWith(2, "user-1", "2026-12-21", "2026-12-25T05:00:00.000Z");
  });

  it("uses the Pro limit and never returns negative remaining usage", async () => {
    const db = makeDb({ count: 10001 }, { count: 2 });
    const deps = dependencies({ getEntitlement: vi.fn().mockResolvedValue({ plan: "pro" }) });
    const url = new URL("https://app.test/api/audio/transcription-usage");
    const response = await handleAudioTranscriptionUsageRoute(new Request(url), db, url, deps);
    expect(await response?.json()).toEqual({
      used: 10003, limit: 10000, remaining: 0, plan: "pro", resetsAt: "Monday 00:00 UTC",
    });
  });

  it("returns a stable 503 when usage reads fail", async () => {
    const db = makeDb();
    db.first.mockReset().mockRejectedValue(new Error("database read failed"));
    const deps = dependencies();
    const url = new URL("https://app.test/api/audio/transcription-usage");
    const response = await handleAudioTranscriptionUsageRoute(new Request(url), db, url, deps);
    expect(response?.status).toBe(503);
    expect(await response?.json()).toEqual({ error: "usage_limit_unavailable" });
  });
});
