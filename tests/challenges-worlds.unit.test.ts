import { describe, expect, it, vi } from "vitest";
import { handleChallengesWorldsRoute } from "../worker/routes/challenges-worlds";

describe("challenge worlds route", () => {
  it("does not claim unrelated paths or methods", async () => {
    const json = vi.fn((body: unknown) => Response.json(body));
    const pathUrl = new URL("https://app.test/api/challenges");
    const methodUrl = new URL("https://app.test/api/challenges/worlds");
    expect(await handleChallengesWorldsRoute(new Request(pathUrl), pathUrl, json)).toBeNull();
    expect(await handleChallengesWorldsRoute(new Request(methodUrl, { method: "POST" }), methodUrl, json)).toBeNull();
    expect(json).not.toHaveBeenCalled();
  });

  it("returns the existing static world catalogue and reviewed question counts", async () => {
    const json = vi.fn((body: unknown) => Response.json(body));
    const url = new URL("https://app.test/api/challenges/worlds");
    const response = await handleChallengesWorldsRoute(new Request(url), url, json);
    expect(response?.status).toBe(200);
    const body = await response?.json() as { worlds: Array<{ id: string; name: string; emoji: string; description: string; sourceCount: number; caseCount: number; questionCount: number }> };
    expect(body.worlds).toHaveLength(9);
    expect(body.worlds.map(world => world.id)).toEqual(["head-neck", "breast", "hand-surgery", "trauma", "burns", "aesthetic", "reconstruction", "congenital", "tumours"]);
    for (const world of body.worlds) {
      expect(typeof world.name).toBe("string");
      expect(typeof world.questionCount).toBe("number");
      expect(world.questionCount).toBeGreaterThanOrEqual(0);
    }
    expect(json).toHaveBeenCalledOnce();
  });
});
