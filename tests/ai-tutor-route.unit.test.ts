import { beforeEach, describe, expect, it, vi } from "vitest";
import { handleAiTutorRoute } from "../worker/routes/ai-tutor";
import { callGemini } from "../worker/gemini-provider-engine";

vi.mock("../worker/gemini-provider-engine", () => ({
  AI_PROVIDER_OPTIONS: {},
  callGemini: vi.fn(),
}));

describe("AI tutor route", () => {
  const makeDependencies = (overrides: Record<string, unknown> = {}) => ({
    requireSession: vi.fn().mockResolvedValue({ ok: true as const, user: { id: "user-1" } }),
    getEntitlement: vi.fn().mockResolvedValue({ plan: "pro" as const }),
    aiDailyLimit: vi.fn().mockReturnValue(10000),
    reserveAiUsage: vi.fn().mockResolvedValue({ ok: true, reservationId: "user-reservation", limit: 10000 }),
    settleAiReservation: vi.fn().mockResolvedValue(undefined),
    reserveGlobalAiUsage: vi.fn().mockResolvedValue({ ok: true, reservation: { id: "global-reservation", day: "2026-12-29", limit: 400 } }),
    settleGlobalAiUsage: vi.fn().mockResolvedValue(undefined),
    globalAiDailyBudget: vi.fn().mockReturnValue(400),
    aiCapacityPausedPayload: vi.fn().mockReturnValue({ error: "ai_capacity_temporarily_paused" }),
    json: (body: unknown, status = 200) => Response.json(body, { status }),
    ...overrides,
  });

  beforeEach(() => vi.mocked(callGemini).mockReset());

  it("ignores unrelated paths and methods", async () => {
    const deps = makeDependencies();
    const url = new URL("https://app.test/api/ai/tutor");
    expect(await handleAiTutorRoute(new Request("https://app.test/api/meta"), {}, new URL("https://app.test/api/meta"), deps)).toBeNull();
    expect(await handleAiTutorRoute(new Request(url), {}, url, deps)).toBeNull();
    expect(deps.requireSession).not.toHaveBeenCalled();
  });

  it("preserves authentication failures", async () => {
    const url = new URL("https://app.test/api/ai/tutor");
    const response = Response.json({ error: "unauthorized" }, { status: 401 });
    const deps = makeDependencies({ requireSession: vi.fn().mockResolvedValue({ ok: false as const, response }) });
    expect(await handleAiTutorRoute(new Request(url, { method: "POST" }), { GEMINI_API_KEY: "test" }, url, deps)).toBe(response);
  });

  it("returns the existing configuration error before parsing the body", async () => {
    const url = new URL("https://app.test/api/ai/tutor");
    const result = await handleAiTutorRoute(new Request(url, { method: "POST", body: "{" }), {}, url, makeDependencies());
    expect(result?.status).toBe(503);
    expect(await result?.json()).toEqual({ error: "ai_not_configured", message: "AI tutor is not configured." });
  });

  it("rejects malformed JSON and empty questions", async () => {
    const url = new URL("https://app.test/api/ai/tutor");
    const deps = makeDependencies();
    const malformed = await handleAiTutorRoute(new Request(url, { method: "POST", body: "{" }), { GEMINI_API_KEY: "test" }, url, deps);
    expect(malformed?.status).toBe(400);
    expect(await malformed?.json()).toEqual({ error: "invalid_json" });
    const empty = await handleAiTutorRoute(new Request(url, { method: "POST", body: JSON.stringify({ question: "  " }) }), { GEMINI_API_KEY: "test" }, url, deps);
    expect(empty?.status).toBe(400);
    expect(await empty?.json()).toEqual({ error: "question_required" });
    expect(deps.reserveAiUsage).not.toHaveBeenCalled();
  });

  it("releases the personal reservation when the global budget is exhausted", async () => {
    const url = new URL("https://app.test/api/ai/tutor");
    const deps = makeDependencies({ reserveGlobalAiUsage: vi.fn().mockResolvedValue({ ok: false }) });
    const result = await handleAiTutorRoute(new Request(url, { method: "POST", body: JSON.stringify({ question: "Explain the ALT flap." }) }), { GEMINI_API_KEY: "test" }, url, deps);
    expect(result?.status).toBe(503);
    expect(deps.settleAiReservation).toHaveBeenCalledWith(expect.anything(), "user-1", "user-reservation", "released");
    expect(deps.aiCapacityPausedPayload).toHaveBeenCalledOnce();
    expect(callGemini).not.toHaveBeenCalled();
  });

  it("generates a response and commits both reservations", async () => {
    const url = new URL("https://app.test/api/ai/tutor");
    const response = {
      answer: "The ALT flap is based on the descending branch of the lateral circumflex femoral system.",
      keyPoints: ["Reliable fasciocutaneous flap"],
      examPearls: [],
      memoryHook: "",
      miniRecall: [],
      clinicalApplication: "",
      sourceBasis: "General knowledge",
      followUpQuestion: "",
    };
    vi.mocked(callGemini).mockResolvedValue({ text: JSON.stringify(response), model: "gemini-test" } as any);
    const deps = makeDependencies();
    const result = await handleAiTutorRoute(new Request(url, { method: "POST", body: JSON.stringify({ question: "Explain the ALT flap." }) }), { GEMINI_API_KEY: "test" }, url, deps);
    expect(result?.status).toBe(200);
    expect(await result?.json()).toEqual({ response, usage: { limit: 10000, plan: "pro" } });
    expect(deps.settleGlobalAiUsage).toHaveBeenCalledWith(expect.anything(), { id: "global-reservation", day: "2026-12-29", limit: 400 }, "committed");
    expect(deps.settleAiReservation).toHaveBeenCalledWith(expect.anything(), "user-1", "user-reservation", "committed");
  });
});
