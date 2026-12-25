import { describe, expect, it, vi } from "vitest";
import { handleAiSummaryRoute } from "../worker/routes/ai-summary";

describe("AI summary route", () => {
  const makeDependencies = (overrides: Record<string, unknown> = {}) => ({
    requireSession: vi.fn().mockResolvedValue({ ok: true as const, user: { id: "user-1" } }),
    getEntitlement: vi.fn().mockResolvedValue({ plan: "pro" as const }),
    readAiUsage: vi.fn().mockResolvedValue({ used: 3, reserved: 0 }),
    aiDailyLimit: vi.fn().mockReturnValue(10000),
    json: vi.fn((body: unknown, status = 200) => Response.json(body, { status })),
    ...overrides,
  });

  it("ignores unrelated paths and methods", async () => {
    const url = new URL("https://app.test/api/ai/summary");
    const deps = makeDependencies();
    expect(await handleAiSummaryRoute(new Request("https://app.test/api/meta"), {}, new URL("https://app.test/api/meta"), deps)).toBeNull();
    expect(await handleAiSummaryRoute(new Request(url, { method: "POST" }), {}, url, deps)).toBeNull();
    expect(deps.requireSession).not.toHaveBeenCalled();
  });

  it("preserves authentication failures", async () => {
    const url = new URL("https://app.test/api/ai/summary");
    const response = Response.json({ error: "unauthorized" }, { status: 401 });
    const deps = makeDependencies({ requireSession: vi.fn().mockResolvedValue({ ok: false as const, response }) });
    expect(await handleAiSummaryRoute(new Request(url), {}, url, deps)).toBe(response);
  });

  it("returns database_not_configured after authentication", async () => {
    const url = new URL("https://app.test/api/ai/summary");
    const result = await handleAiSummaryRoute(new Request(url), {}, url, makeDependencies());
    expect(result?.status).toBe(503);
    expect(await result?.json()).toEqual({ error: "database_not_configured" });
  });

  it("preserves the three evaluation reads and both usage reads", async () => {
    const url = new URL("https://app.test/api/ai/summary");
    const statements = [
      { first: vi.fn().mockResolvedValue({ total: 4, average: 7.5, best: 9 }) },
      { all: vi.fn().mockResolvedValue({ results: [{ topic: "Burns", attempts: 2, average: 6, best: 8 }] }) },
      { all: vi.fn().mockResolvedValue({ results: [{ id: "eval-1", topic: "Hand", score: 9, created_at: "2026-12-25", weak_point_tags_json: "[]" }] }) },
    ];
    const queries: string[] = [];
    const prepare = vi.fn((query: string) => {
      queries.push(query);
      const statement = statements[queries.length - 1];
      return { bind: vi.fn().mockReturnValue(statement) };
    });
    const deps = makeDependencies({
      readAiUsage: vi.fn().mockImplementation(async (_userId: string, feature: string) => ({ used: feature === "ai_evaluator" ? 3 : 2, reserved: 0 })),
    });
    const result = await handleAiSummaryRoute(new Request(url), { DB: { prepare } }, url, deps);
    expect(queries).toEqual([
      "SELECT COUNT(*) AS total, AVG(score) AS average, MAX(score) AS best FROM ai_evaluations WHERE user_id = ?",
      "SELECT topic, COUNT(*) AS attempts, AVG(score) AS average, MAX(score) AS best FROM ai_evaluations WHERE user_id = ? GROUP BY topic ORDER BY average ASC",
      "SELECT id, topic, score, created_at, weak_point_tags_json FROM ai_evaluations WHERE user_id = ? ORDER BY created_at DESC LIMIT 20",
    ]);
    expect(deps.getEntitlement).toHaveBeenCalledWith("user-1");
    expect(deps.readAiUsage).toHaveBeenNthCalledWith(1, "user-1", "ai_evaluator");
    expect(deps.readAiUsage).toHaveBeenNthCalledWith(2, "user-1", "ai_oral_exam");
    expect(deps.aiDailyLimit).toHaveBeenCalledWith("pro", "ai_evaluator");
    expect(await result?.json()).toEqual({
      overall: { total: 4, average: 7.5, best: 9 },
      byTopic: [{ topic: "Burns", attempts: 2, average: 6, best: 8 }],
      recent: [{ id: "eval-1", topic: "Hand", score: 9, created_at: "2026-12-25", weak_point_tags_json: "[]" }],
      usage: { used: 3, limit: 10000, plan: "pro", period: "weekly" },
    });
  });
});
