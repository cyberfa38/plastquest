import { describe, expect, it, vi } from "vitest";
import { handleStudySessionsRoute } from "../worker/routes/study-sessions";

const user = { id: "member-1" };
const json = (body: unknown, status = 200) => Response.json(body, { status });
const dependencies = {
  user,
  json,
  xpCaps: { learn: { amount: 10, daily: 100 } },
  xpGlobalDailyCap: 500,
  recordVerifiedActivityAndSyncStreak: vi.fn().mockResolvedValue({ currentStreak: 1 }),
};

describe("study sessions routes", () => {
  it("does not claim unrelated paths or methods", async () => {
    const unrelated = new URL("https://app.test/api/meta");
    expect(await handleStudySessionsRoute(new Request(unrelated), {}, unrelated, dependencies)).toBeNull();
    const wrongMethod = new URL("https://app.test/api/study-sessions/start");
    expect(await handleStudySessionsRoute(new Request(wrongMethod), {}, wrongMethod, dependencies)).toBeNull();
    expect(dependencies.recordVerifiedActivityAndSyncStreak).not.toHaveBeenCalled();
  });

  it("returns the established database error for a matching route without D1", async () => {
    const url = new URL("https://app.test/api/study-sessions/start");
    const result = await handleStudySessionsRoute(new Request(url, { method: "POST", body: "{}" }), {}, url, dependencies);
    expect(result?.status).toBe(503);
    expect(await result?.json()).toEqual({ error: "database_not_configured" });
  });

  it("rejects malformed JSON without issuing D1 queries", async () => {
    const prepare = vi.fn();
    const url = new URL("https://app.test/api/study-sessions/start");
    const result = await handleStudySessionsRoute(
      new Request(url, { method: "POST", body: "{" }),
      { DB: { prepare } } as any,
      url,
      dependencies,
    );
    expect(result?.status).toBe(400);
    expect(await result?.json()).toEqual({ error: "invalid_json" });
    expect(prepare).not.toHaveBeenCalled();
  });

  it("rejects invalid topics before issuing D1 queries", async () => {
    const prepare = vi.fn();
    const url = new URL("https://app.test/api/study-sessions/start");
    const result = await handleStudySessionsRoute(
      new Request(url, { method: "POST", body: JSON.stringify({ topic: "x" }) }),
      { DB: { prepare } } as any,
      url,
      dependencies,
    );
    expect(result?.status).toBe(400);
    expect(await result?.json()).toEqual({ error: "invalid_study_topic" });
    expect(prepare).not.toHaveBeenCalled();
  });
});
