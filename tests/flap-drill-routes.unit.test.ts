import { describe, expect, it, vi } from "vitest";
import { handleFlapDrillRoutes } from "../worker/routes/flap-drills";

const json = vi.fn((body: unknown, status = 200) => Response.json(body, { status }));
const dependencies = {
  user: { id: "member-1" },
  json,
  xpCaps: { recall: { amount: 10, daily: 150 } },
  xpGlobalDailyCap: 500,
  recordVerifiedActivityAndSyncStreak: vi.fn(async () => ({ currentStreak: 1 })),
};

describe("Flap Drill routes", () => {
  it("does not intercept unrelated paths or unsupported methods", async () => {
    const unrelated = new URL("https://app.test/api/meta");
    expect(await handleFlapDrillRoutes(new Request(unrelated), {} as never, unrelated, dependencies)).toBeNull();

    const wrongMethod = new URL("https://app.test/api/flap-drills/start");
    expect(await handleFlapDrillRoutes(new Request(wrongMethod), {} as never, wrongMethod, dependencies)).toBeNull();
  });

  it("preserves the database_not_configured response for session creation", async () => {
    const url = new URL("https://app.test/api/flap-drills/start");
    const response = await handleFlapDrillRoutes(
      new Request(url, { method: "POST" }), {} as never, url, dependencies,
    );
    expect(response?.status).toBe(503);
    expect(await response?.json()).toEqual({ error: "database_not_configured" });
  });

  it("preserves the database_not_configured response for answer submission", async () => {
    const url = new URL("https://app.test/api/flap-drills/not-a-uuid/answer");
    const response = await handleFlapDrillRoutes(
      new Request(url, { method: "POST", body: JSON.stringify({ index: 0, optionId: "option" }) }),
      {} as never, url, dependencies,
    );
    expect(response?.status).toBe(503);
    expect(await response?.json()).toEqual({ error: "database_not_configured" });
  });

  it("rejects malformed session IDs before issuing D1 queries", async () => {
    const prepare = vi.fn();
    const url = new URL("https://app.test/api/flap-drills/not-a-uuid/answer");
    const response = await handleFlapDrillRoutes(
      new Request(url, { method: "POST", body: JSON.stringify({ index: 0, optionId: "option" }) }),
      { DB: { prepare } } as never,
      url,
      dependencies,
    );
    expect(response?.status).toBe(400);
    expect(await response?.json()).toEqual({ error: "invalid_flap_drill_session_id" });
    expect(prepare).not.toHaveBeenCalled();
  });

  it("rejects malformed JSON before issuing D1 queries", async () => {
    const prepare = vi.fn();
    const sessionId = "123e4567-e89b-42d3-a456-426614174000";
    const url = new URL(`https://app.test/api/flap-drills/${sessionId}/answer`);
    const response = await handleFlapDrillRoutes(
      new Request(url, { method: "POST", body: "{" }),
      { DB: { prepare } } as never,
      url,
      dependencies,
    );
    expect(response?.status).toBe(400);
    expect(await response?.json()).toEqual({ error: "invalid_json" });
    expect(prepare).not.toHaveBeenCalled();
  });
});
