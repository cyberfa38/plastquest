import { describe, expect, it, vi } from "vitest";
import { handleChallengeLifecycleRoute } from "../worker/routes/challenge-lifecycle";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const user = { id: "challenger-1" };
const req = (path: string, method = "GET", body?: unknown) => new Request("https://app.test" + path, {
  method,
  headers: body === undefined ? undefined : { "content-type": "application/json" },
  body: body === undefined ? undefined : JSON.stringify(body),
});

function harness() {
  const statement: any = { bind: vi.fn(), all: vi.fn().mockResolvedValue({ results: [{ id: "challenge-1" }] }), first: vi.fn(), run: vi.fn().mockResolvedValue({ meta: { changes: 1 } }) };
  statement.bind.mockReturnValue(statement);
  const prepare = vi.fn().mockReturnValue(statement);
  const env: any = { DB: { prepare, batch: vi.fn().mockResolvedValue([]) } };
  const deps = {
    getBossWorlds: vi.fn().mockReturnValue([{ id: "world-1" }]),
    getBossWorldQuestionCounts: vi.fn().mockResolvedValue({ "world-1": 10 }),
    buildBossSession: vi.fn(),
    xpCaps: { case: { daily: 100 } },
    xpGlobalDailyCap: 500,
    recordVerifiedActivityAndSyncStreak: vi.fn().mockResolvedValue({ currentStreak: 1 }),
    createId: () => "generated-id",
    now: () => 1000,
  };
  const run = (request: Request) => handleChallengeLifecycleRoute(request, env, new URL(request.url), user, json, deps);
  return { run, prepare, statement, deps };
}

describe("friend challenge lifecycle routes", () => {
  it("ignores unrelated paths", async () => {
    const h = harness();
    expect(await h.run(req("/api/challenges/worlds"))).toBeNull();
    expect(h.prepare).not.toHaveBeenCalled();
  });

  it("lists only challenges visible to the current participant", async () => {
    const h = harness();
    const response = await h.run(req("/api/challenges"));
    expect(response?.status).toBe(200);
    expect(await response?.json()).toEqual({ challenges: [{ id: "challenge-1" }] });
    expect(h.statement.bind).toHaveBeenCalledWith(user.id, user.id, user.id);
    expect(h.statement.all).toHaveBeenCalledOnce();
  });

  it("prevents accepting a challenge when either participant has blocked the other", async () => {
    const h = harness();
    h.statement.first
      .mockResolvedValueOnce({
        id: "challenge-1",
        challenger_id: "challenger-1",
        challenged_id: "friend-1",
        status: "pending",
        expires_at: new Date(100000).toISOString(),
      })
      .mockResolvedValueOnce({ blocked: 1 });
    const response = await h.run(req("/api/challenges/challenge-1/accept", "POST", {}));
    expect(response?.status).toBe(403);
    expect(await response?.json()).toEqual({ error: "member_blocked" });
    expect(h.statement.run).not.toHaveBeenCalled();
  });

  it("rejects a challenge request for an unavailable boss world", async () => {
    const h = harness();
    h.deps.getBossWorlds.mockReturnValue([]);
    h.deps.getBossWorldQuestionCounts.mockResolvedValue({});
    const response = await h.run(req("/api/challenges", "POST", { friendUserId: "friend-1", challengeType: "boss", title: "Boss battle", worldId: "missing-world" }));
    expect(response?.status).toBe(400);
    expect(await response?.json()).toEqual({ error: "unsupported_or_unavailable_boss_world" });
    expect(h.prepare).not.toHaveBeenCalled();
  });

  it("rejects challenges directed at the current user", async () => {
    const h = harness();
    const response = await h.run(req("/api/challenges", "POST", {
      friendUserId: user.id, challengeType: "boss", title: "Self challenge", worldId: "world-1",
    }));
    expect(response?.status).toBe(400);
    expect(await response?.json()).toEqual({ error: "unsupported_or_unavailable_boss_world" });
    expect(h.prepare).not.toHaveBeenCalled();
  });

  it("requires an accepted friendship before creating a challenge", async () => {
    const h = harness();
    h.statement.first.mockResolvedValue(null);
    const response = await h.run(req("/api/challenges", "POST", {
      friendUserId: "friend-1", challengeType: "boss", title: "Boss battle", worldId: "world-1",
    }));
    expect(response?.status).toBe(403);
    expect(await response?.json()).toEqual({ error: "friendship_required" });
    expect(h.statement.bind).toHaveBeenCalledWith(user.id, "friend-1");
    expect(h.statement.run).not.toHaveBeenCalled();
  });
});
