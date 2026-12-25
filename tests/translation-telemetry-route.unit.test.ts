import { describe, expect, it, vi } from "vitest";
import { handleTranslationTelemetryRoute } from "../worker/routes/translation-telemetry";

describe("translation telemetry route", () => {
  const fixedNow = Date.parse("2026-12-25T12:34:56.000Z");
  const makeDependencies = (overrides: Record<string, unknown> = {}) => ({
    requireSession: vi.fn().mockResolvedValue({ ok: true as const, user: { id: "user-1" } }),
    json: vi.fn((body: unknown, status = 200) => Response.json(body, { status })),
    now: vi.fn(() => fixedNow),
    ...overrides,
  });

  it("ignores unrelated paths and methods", async () => {
    const url = new URL("https://app.test/api/translate/telemetry");
    const deps = makeDependencies();
    expect(await handleTranslationTelemetryRoute(new Request("https://app.test/api/meta"), {}, new URL("https://app.test/api/meta"), deps)).toBeNull();
    expect(await handleTranslationTelemetryRoute(new Request(url), {}, url, deps)).toBeNull();
    expect(deps.requireSession).not.toHaveBeenCalled();
  });

  it("preserves authentication failures", async () => {
    const url = new URL("https://app.test/api/translate/telemetry");
    const response = Response.json({ error: "unauthorized" }, { status: 401 });
    const deps = makeDependencies({ requireSession: vi.fn().mockResolvedValue({ ok: false as const, response }) });
    expect(await handleTranslationTelemetryRoute(new Request(url, { method: "POST" }), {}, url, deps)).toBe(response);
  });

  it("returns database_not_configured before parsing the body", async () => {
    const url = new URL("https://app.test/api/translate/telemetry");
    const request = new Request(url, { method: "POST", body: "not-json" });
    const result = await handleTranslationTelemetryRoute(request, {}, url, makeDependencies());
    expect(result?.status).toBe(503);
    expect(await result?.json()).toEqual({ error: "database_not_configured" });
  });

  it("rejects malformed JSON", async () => {
    const url = new URL("https://app.test/api/translate/telemetry");
    const request = new Request(url, { method: "POST", body: "not-json" });
    const result = await handleTranslationTelemetryRoute(request, { DB: { prepare: vi.fn() } }, url, makeDependencies());
    expect(result?.status).toBe(400);
    expect(await result?.json()).toEqual({ error: "invalid_json" });
  });

  it.each([
    [{ contentType: "unknown", targetLang: "tr", resultStatus: "success", totalMs: 10 }, "content type"],
    [{ contentType: "lesson", targetLang: "en", resultStatus: "success", totalMs: 10 }, "language"],
    [{ contentType: "lesson", targetLang: "tr", firstChunkCacheStatus: "bad", resultStatus: "success", totalMs: 10 }, "cache status"],
    [{ contentType: "lesson", targetLang: "tr", resultStatus: "bad", totalMs: 10 }, "result status"],
    [{ contentType: "lesson", targetLang: "tr", resultStatus: "success", totalMs: 600001 }, "total duration"],
    [{ contentType: "lesson", targetLang: "tr", resultStatus: "success", firstVisibleMs: 300001, totalMs: 10 }, "first visible duration"],
  ])("rejects invalid telemetry (%s)", async (body) => {
    const url = new URL("https://app.test/api/translate/telemetry");
    const prepare = vi.fn();
    const result = await handleTranslationTelemetryRoute(
      new Request(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }),
      { DB: { prepare } }, url, makeDependencies(),
    );
    expect(result?.status).toBe(400);
    expect(await result?.json()).toEqual({ error: "invalid_translation_telemetry" });
    expect(prepare).not.toHaveBeenCalled();
  });

  it("stores only validated aggregate metrics and preserves rounding and null-sample behavior", async () => {
    const url = new URL("https://app.test/api/translate/telemetry");
    const run = vi.fn().mockResolvedValue({});
    const bind = vi.fn(() => ({ run }));
    const prepare = vi.fn(() => ({ bind }));
    const body = {
      contentType: "lesson", targetLang: "FR", firstChunkCacheStatus: "miss",
      resultStatus: "partial", firstVisibleMs: null, totalMs: 1234.6,
      transcript: "must not be stored", userId: "must not be stored",
    };
    const result = await handleTranslationTelemetryRoute(
      new Request(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }),
      { DB: { prepare } }, url, makeDependencies(),
    );
    expect(result?.status).toBe(202);
    expect(await result?.json()).toEqual({ recorded: true });
    expect(prepare).toHaveBeenCalledTimes(1);
    expect(prepare.mock.calls[0][0]).toContain("translation_client_performance_daily");
    expect(prepare.mock.calls[0][0]).toContain("ON CONFLICT");
    expect(bind).toHaveBeenCalledWith("2026-12-25", "lesson", "fr", "miss", "partial", 0, 0, 0, 1235, 1235);
    expect(run).toHaveBeenCalledTimes(1);
  });

  it("records first-visible samples and rounds duration values", async () => {
    const url = new URL("https://app.test/api/translate/telemetry");
    const bind = vi.fn(() => ({ run: vi.fn().mockResolvedValue({}) }));
    const prepare = vi.fn(() => ({ bind }));
    const result = await handleTranslationTelemetryRoute(
      new Request(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({
        contentType: "flashcard", targetLang: "de", firstChunkCacheStatus: "hit",
        resultStatus: "success", firstVisibleMs: 45.7, totalMs: 89.2,
      }) }),
      { DB: { prepare } }, url, makeDependencies(),
    );
    expect(result?.status).toBe(202);
    expect(bind).toHaveBeenCalledWith("2026-12-25", "flashcard", "de", "hit", "success", 45.7, 1, 45.7, 89, 89);
  });
});
