import { describe, expect, it, vi } from "vitest";
import { handleBossExamsRoute } from "../worker/routes/boss-exams";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const user = { id: "candidate-1" };
const req = (path: string, method = "POST", body?: unknown) => new Request("https://app.test" + path, {
  method,
  headers: body === undefined ? undefined : { "content-type": "application/json" },
  body: body === undefined ? undefined : JSON.stringify(body),
});

function harness() {
  const statement: any = { bind: vi.fn(), run: vi.fn().mockResolvedValue({ meta: { changes: 1 } }), first: vi.fn(), all: vi.fn() };
  statement.bind.mockReturnValue(statement);
  const prepare = vi.fn().mockReturnValue(statement);
  const env: any = { DB: { prepare, batch: vi.fn().mockResolvedValue([]) } };
  const session = { world: { id: "world-1" }, level: "board-candidate", caseBrief: "Brief", questions: [
    { id: "q1", title: "Question 1", question: "What is the plan?", options: ["A", "B"], correct: 1, feedback: "Because B", source: "Reference" },
  ] };
  const source = {
    buildBossSession: vi.fn().mockResolvedValue(session),
    getBossWorlds: vi.fn().mockReturnValue([{ id: "world-1" }]),
    isStaticCaseBossWorld: vi.fn().mockReturnValue(false),
    buildStaticCaseBossSession: vi.fn(),
    xpCaps: { boss: { amount: 50, daily: 250 } },
    xpGlobalDailyCap: 500,
    recordVerifiedActivityAndSyncStreak: vi.fn().mockResolvedValue({ currentStreak: 1 }),
    createId: () => "attempt-1",
    now: () => 1000,
  };
  const run = (request: Request) => handleBossExamsRoute(request, env, new URL(request.url), user, json, source);
  return { run, env, prepare, source, session };
}

describe("verified boss exam routes", () => {
  it("ignores unrelated paths", async () => {
    const h = harness();
    expect(await h.run(req("/api/boss-exams/other", "GET"))).toBeNull();
    expect(h.prepare).not.toHaveBeenCalled();
  });

  it("creates an attempt without exposing correct answers or feedback", async () => {
    const h = harness();
    const response = await h.run(req("/api/boss-exams/start", "POST", { worldId: "world-1", level: "board-candidate" }));
    expect(response?.status).toBe(201);
    const payload = await response?.json() as any;
    expect(payload.attemptId).toBe("attempt-1");
    expect(payload.session.questions[0]).toMatchObject({ correct: -1, feedback: "" });
    expect(h.source.buildBossSession).toHaveBeenCalledWith("world-1", "board-candidate");
    expect(h.prepare).toHaveBeenCalledOnce();
  });

  it("rejects non-board levels for static case bosses", async () => {
    const h = harness();
    h.source.isStaticCaseBossWorld.mockReturnValue(true);
    const response = await h.run(req("/api/boss-exams/start", "POST", { worldId: "static-case-1", level: "junior-resident" }));
    expect(response?.status).toBe(400);
    expect(await response?.json()).toEqual({ error: "case_boss_requires_board_candidate_level" });
    expect(h.prepare).not.toHaveBeenCalled();
  });
});
