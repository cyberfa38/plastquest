import { describe, expect, it, vi } from "vitest";
import { handleAiEvaluateRoute } from "../worker/routes/ai-evaluate";

const validReport = {
  score: 8.5,
  maxScore: 10,
  overall: "A good answer with a few omissions.",
  strengths: ["Clear diagnosis"],
  missingPoints: ["Mention imaging"],
  criticalOmissions: [],
  clinicalReasoning: "The reasoning is appropriate.",
  communication: "The answer is structured.",
  improvedAnswer: "A more complete answer with the key clinical steps.",
  nextDrill: "Explain the investigations.",
  weakPointTags: ["investigations"],
};

describe("AI evaluator route", () => {
  const makeDependencies = (overrides: Record<string, unknown> = {}) => ({
    requireSession: vi.fn().mockResolvedValue({ ok: true as const, user: { id: "user-1" } }),
    getEntitlement: vi.fn().mockResolvedValue({ plan: "pro" as const }),
    aiDailyLimit: vi.fn().mockReturnValue(10000),
    reserveAiUsage: vi.fn().mockResolvedValue({ ok: true, reservationId: "user-reservation", limit: 10000, usageDate: "2026-12-29" }),
    settleAiReservation: vi.fn().mockResolvedValue(undefined),
    reserveGlobalAiUsage: vi.fn().mockResolvedValue({ ok: true, reservation: { id: "global-reservation" } }),
    settleGlobalAiUsage: vi.fn().mockResolvedValue(undefined),
    globalAiDailyBudget: vi.fn().mockReturnValue(400),
    aiCapacityPausedPayload: vi.fn().mockReturnValue({ error: "ai_capacity_temporarily_paused" }),
    readAiUsage: vi.fn().mockResolvedValue({ used: 1, reserved: 0 }),
    aiLearnerModels: ["gemini-3.1-flash-lite", "gemini-3.5-flash-lite"],
    aiClinicalReliabilityPolicy: "Clinical reliability policy.",
    isValidEvaluationReport: (value: any) => !!value && Number.isFinite(value.score) && value.maxScore === 10 && typeof value.overall === "string" && Array.isArray(value.weakPointTags),
    normalizeEvaluationWeakPointTags: (value: unknown) => Array.isArray(value) ? value.filter((x): x is string => typeof x === "string").map(x => x.toLowerCase()) : [],
    json: (body: unknown, status = 200) => Response.json(body, { status }),
    callGemini: vi.fn().mockResolvedValue({ text: JSON.stringify(validReport), model: "gemini-test" }),
    claimAiIdempotency: vi.fn().mockResolvedValue({ kind: "claimed", id: "claim-1" }),
    completeAiIdempotency: vi.fn().mockResolvedValue(undefined),
    releaseAiIdempotency: vi.fn().mockResolvedValue(undefined),
    recordAiReliabilityMetric: vi.fn().mockResolvedValue(undefined),
    sha256Key: vi.fn().mockResolvedValue("payload-hash"),
    ...overrides,
  });

  const env = { GEMINI_API_KEY: "test", DB: { prepare: vi.fn(() => ({ bind: vi.fn(() => ({ run: vi.fn().mockResolvedValue({ success: true }) })) })) } } as any;
  const makeRequest = (body: unknown, headers?: HeadersInit) => new Request("https://app.test/api/ai/evaluate", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...Object.fromEntries(new Headers(headers).entries()) },
    body: JSON.stringify(body),
  });

  it("ignores unrelated paths and methods", async () => {
    const deps = makeDependencies();
    expect(await handleAiEvaluateRoute(new Request("https://app.test/api/meta"), env, new URL("https://app.test/api/meta"), deps)).toBeNull();
    expect(await handleAiEvaluateRoute(new Request("https://app.test/api/ai/evaluate"), env, new URL("https://app.test/api/ai/evaluate"), deps)).toBeNull();
    expect(deps.requireSession).not.toHaveBeenCalled();
  });

  it("preserves authentication and configuration failures", async () => {
    const url = new URL("https://app.test/api/ai/evaluate");
    const authResponse = Response.json({ error: "unauthorized" }, { status: 401 });
    const authDeps = makeDependencies({ requireSession: vi.fn().mockResolvedValue({ ok: false as const, response: authResponse }) });
    expect(await handleAiEvaluateRoute(makeRequest({ question: "Q", answer: "A sufficiently long answer." }), env, url, authDeps)).toBe(authResponse);
    const config = await handleAiEvaluateRoute(makeRequest({ question: "Q", answer: "A sufficiently long answer." }), { DB: env.DB } as any, url, makeDependencies());
    expect(config?.status).toBe(503);
  });

  it("validates required fields, answer length and idempotency key", async () => {
    const url = new URL("https://app.test/api/ai/evaluate");
    const deps = makeDependencies();
    const missing = await handleAiEvaluateRoute(makeRequest({ question: "Q", answer: "" }), env, url, deps);
    expect(missing?.status).toBe(400);
    expect(await missing?.json()).toEqual({ error: "question_and_answer_required" });
    const short = await handleAiEvaluateRoute(makeRequest({ question: "Q", answer: "Too short" }), env, url, deps);
    expect(short?.status).toBe(400);
    const invalidKey = await handleAiEvaluateRoute(makeRequest({ question: "Q", answer: "A sufficiently long answer.", idempotency_key: "bad" }), env, url, deps);
    expect(invalidKey?.status).toBe(400);
    expect(deps.reserveAiUsage).not.toHaveBeenCalled();
  });

  it("releases personal quota when global budget is exhausted", async () => {
    const deps = makeDependencies({ reserveGlobalAiUsage: vi.fn().mockResolvedValue({ ok: false }) });
    const result = await handleAiEvaluateRoute(makeRequest({ question: "Explain the ALT flap.", answer: "The ALT flap is a versatile fasciocutaneous flap based on the lateral circumflex femoral system." }), env, new URL("https://app.test/api/ai/evaluate"), deps);
    expect(result?.status).toBe(503);
    expect(deps.settleAiReservation).toHaveBeenCalledWith(env, "user-1", "user-reservation", "released");
    expect(deps.releaseAiIdempotency).toHaveBeenCalledOnce();
    expect(deps.recordAiReliabilityMetric).toHaveBeenCalledOnce();
    expect(deps.callGemini).not.toHaveBeenCalled();
  });

  it("evaluates, persists, normalizes tags and commits reservations", async () => {
    const deps = makeDependencies();
    const result = await handleAiEvaluateRoute(makeRequest({
      topic: "Flap surgery",
      question: "Explain the ALT flap.",
      answer: "The ALT flap is a versatile fasciocutaneous flap based on the lateral circumflex femoral system.",
    }), env, new URL("https://app.test/api/ai/evaluate"), deps);
    expect(result?.status).toBe(200);
    const payload = await result?.json() as any;
    expect(payload.evaluation.score).toBe(8.5);
    expect(payload.evaluation.weakPointTags).toEqual(["investigations"]);
    expect(payload.usage).toEqual({ used: 1, limit: 10000, remaining: 9999, plan: "pro" });
    expect(deps.settleGlobalAiUsage).toHaveBeenCalledWith(env, { id: "global-reservation" }, "committed");
    expect(deps.settleAiReservation).toHaveBeenCalledWith(env, "user-1", "user-reservation", "committed");
    expect(deps.completeAiIdempotency).toHaveBeenCalledOnce();
    expect(env.DB.prepare).toHaveBeenCalledWith(expect.stringContaining("INSERT INTO ai_evaluations"));
  });
});
