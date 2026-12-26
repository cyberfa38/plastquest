import { describe, expect, it, vi } from "vitest";
import { handleTranslationRoute } from "../worker/routes/translation";

describe("translation route", () => {
  const url = new URL("https://app.test/api/translate");
  const makeDependencies = (overrides: Record<string, unknown> = {}) => ({
    requireSession: vi.fn().mockResolvedValue({ ok: true as const, user: { id: "member-1" } }),
    getEntitlement: vi.fn().mockResolvedValue({ plan: "free" }),
    json: vi.fn((body: unknown, status = 200) => Response.json(body, { status })),
    aiLearnerModels: ["gemini-3.1-flash-lite", "gemini-3.5-flash-lite"],
    aiProviderOptions: { maxAttempts: 1, retryDelayMs: 400, timeoutMs: 20_000 },
    callGemini: vi.fn(),
    buildGlossaryInstructions: vi.fn().mockResolvedValue(""),
    sha256Key: vi.fn(),
    readAiCache: vi.fn(),
    recordAiReliabilityMetric: vi.fn(),
    recordTranslationMetric: vi.fn(),
    recordTranslationProviderFailure: vi.fn(),
    ...overrides,
  }) as Parameters<typeof handleTranslationRoute>[4];

  it("ignores unrelated paths and methods", async () => {
    const dependencies = makeDependencies();
    expect(await handleTranslationRoute(new Request("https://app.test/api/meta"), {}, new URL("https://app.test/api/meta"), undefined, dependencies)).toBeNull();
    expect(await handleTranslationRoute(new Request(url, { method: "GET" }), {}, url, undefined, dependencies)).toBeNull();
    expect(dependencies.requireSession).not.toHaveBeenCalled();
  });

  it("returns database_not_configured before session lookup when D1 is absent", async () => {
    const dependencies = makeDependencies();
    const response = await handleTranslationRoute(new Request(url, { method: "POST" }), {}, url, undefined, dependencies);
    expect(response?.status).toBe(503);
    expect(await response?.json()).toEqual({ error: "database_not_configured" });
    expect(dependencies.requireSession).not.toHaveBeenCalled();
  });

  it("preserves authentication failures", async () => {
    const denied = Response.json({ error: "unauthorized" }, { status: 401 });
    const dependencies = makeDependencies({
      requireSession: vi.fn().mockResolvedValue({ ok: false as const, response: denied }),
    });
    const response = await handleTranslationRoute(new Request(url, { method: "POST" }), { DB: { prepare: vi.fn() } }, url, undefined, dependencies);
    expect(response).toBe(denied);
    expect(dependencies.getEntitlement).not.toHaveBeenCalled();
  });

  it("rejects malformed JSON and invalid translation payloads", async () => {
    const dependencies = makeDependencies();
    const env = { DB: { prepare: vi.fn() } };
    const malformed = await handleTranslationRoute(new Request(url, { method: "POST", body: "{" }), env, url, undefined, dependencies);
    expect(malformed?.status).toBe(400);
    expect(await malformed?.json()).toEqual({ error: "invalid_json" });

    const invalid = await handleTranslationRoute(new Request(url, {
      method: "POST",
      body: JSON.stringify({ contentType: "unknown", contentId: "lesson-1", sourceText: "Text", targetLang: "tr" }),
    }), env, url, undefined, dependencies);
    expect(invalid?.status).toBe(400);
    expect(await invalid?.json()).toEqual({ error: "invalid_translation_request" });
  });

  it("returns English source text without querying D1 or calling Gemini", async () => {
    const prepare = vi.fn();
    const dependencies = makeDependencies();
    const response = await handleTranslationRoute(new Request(url, {
      method: "POST",
      body: JSON.stringify({ contentType: "lesson", contentId: "lesson-1", sourceText: "  A flap has its own blood supply.  ", targetLang: "en" }),
    }), { DB: { prepare } }, url, undefined, dependencies);
    expect(await response?.json()).toEqual({ translation: "A flap has its own blood supply.", cached: true, sourceHash: null });
    expect(prepare).not.toHaveBeenCalled();
    expect(dependencies.callGemini).not.toHaveBeenCalled();
  });
});
