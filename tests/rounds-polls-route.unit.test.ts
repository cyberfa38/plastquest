import { describe, expect, it, vi } from "vitest";
import { handleRoundsPollsRoute } from "../worker/routes/rounds-polls";

const session = { ok: true as const, user: { id: "user-1" } };
const dependencies = (overrides: Record<string, unknown> = {}) => ({
  requireSession: vi.fn().mockResolvedValue(session),
  ensureSocialProfile: vi.fn().mockResolvedValue({ account_status: "active" }),
  isRoundsRecord: (value: unknown): value is Record<string, unknown> => !!value && typeof value === "object" && !Array.isArray(value),
  json: (data: unknown, status = 200) => Response.json(data, { status }),
  ...overrides,
});

describe("Rounds polls routes", () => {
  it("does not claim unrelated paths or unsupported methods", async () => {
    const prepare = vi.fn();
    const env = { DB: { prepare, batch: vi.fn() } };
    const deps = dependencies();
    expect(await handleRoundsPollsRoute(new Request("https://app.test/api/rounds/polls"), env, new URL("https://app.test/api/rounds/feed"), deps)).toBeNull();
    expect(await handleRoundsPollsRoute(new Request("https://app.test/api/rounds/polls/poll-1", { method: "POST" }), env, new URL("https://app.test/api/rounds/polls/poll-1"), deps)).toBeNull();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("returns the poll, options and the viewer's selected votes", async () => {
    const poll = { id: "poll-1", question: "Question", totalVotes: 3 };
    const options = [{ id: "option-1", selected: true }, { id: "option-2", selected: false }];
    const first = vi.fn().mockResolvedValue(poll);
    const all = vi.fn().mockResolvedValue({ results: options });
    const prepare = vi.fn((sql: string) => ({ bind: vi.fn(() => sql.includes("post_polls") ? { first } : { all }) }));
    const env = { DB: { prepare, batch: vi.fn() } };
    const deps = dependencies();
    const url = new URL("https://app.test/api/rounds/polls/poll-1");
    const response = await handleRoundsPollsRoute(new Request(url), env, url, deps);
    expect(await response?.json()).toEqual({ poll: { ...poll, options, myVotes: ["option-1"] } });
    expect(prepare).toHaveBeenCalledTimes(2);
    expect(deps.requireSession).toHaveBeenCalledWith(expect.any(Request), env, url.origin);
  });

  it("returns the authentication response without querying D1", async () => {
    const authResponse = Response.json({ error: "unauthorized" }, { status: 401 });
    const prepare = vi.fn();
    const env = { DB: { prepare, batch: vi.fn() } };
    const deps = dependencies({ requireSession: vi.fn().mockResolvedValue({ ok: false, response: authResponse }) });
    const url = new URL("https://app.test/api/rounds/polls/poll-1");
    const response = await handleRoundsPollsRoute(new Request(url), env, url, deps);
    expect(response).toBe(authResponse);
    expect(prepare).not.toHaveBeenCalled();
  });

  it("validates vote payload and rejects duplicate or excessive options", async () => {
    const prepare = vi.fn();
    const env = { DB: { prepare, batch: vi.fn() } };
    const deps = dependencies();
    const url = new URL("https://app.test/api/rounds/polls/poll-1/vote");
    for (const optionIds of [[], ["a", "a"], ["1", "2", "3", "4", "5", "6", "7"]]) {
      const response = await handleRoundsPollsRoute(new Request(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ optionIds }) }), env, url, deps);
      expect(response?.status).toBe(400);
      expect(await response?.json()).toEqual({ error: "invalid_poll_vote" });
    }
    expect(prepare).not.toHaveBeenCalled();
  });

  it("replaces the user's vote only after validating the poll and option IDs", async () => {
    const poll = { id: "poll-1", moderationStatus: "visible", deletedAt: null, authorStatus: "active", isClosed: 0, allowsMultiple: 1 };
    const first = vi.fn().mockResolvedValue(poll);
    const all = vi.fn().mockResolvedValue({ results: [{ id: "option-1" }, { id: "option-2" }] });
    const bindCalls: unknown[][] = [];
    const prepare = vi.fn((sql: string) => ({
      bind: (...values: unknown[]) => {
        bindCalls.push(values);
        return sql.startsWith("SELECT pp.id") ? { first } : { all };
      },
    }));
    const batch = vi.fn().mockResolvedValue([]);
    const env = { DB: { prepare, batch } };
    const deps = dependencies();
    const url = new URL("https://app.test/api/rounds/polls/poll-1/vote");
    const request = new Request(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ optionIds: ["option-1", "option-2"] }) });
    const response = await handleRoundsPollsRoute(request, env, url, deps);
    expect(await response?.json()).toEqual({ voted: true });
    expect(deps.ensureSocialProfile).toHaveBeenCalledWith(env, session.user);
    expect(batch).toHaveBeenCalledTimes(1);
    expect(batch.mock.calls[0][0]).toHaveLength(3);
    expect(bindCalls[0]).toEqual(["poll-1", "user-1", "user-1"]);
    expect(bindCalls[1]).toEqual(["poll-1"]);
  });

  it("rejects voting when the authenticated profile is restricted", async () => {
    const first = vi.fn().mockResolvedValue({ id: "poll-1", moderationStatus: "visible", deletedAt: null, authorStatus: "active", isClosed: 0, allowsMultiple: 0 });
    const prepare = vi.fn(() => ({ bind: vi.fn(() => ({ first })) }));
    const env = { DB: { prepare, batch: vi.fn() } };
    const deps = dependencies({ ensureSocialProfile: vi.fn().mockResolvedValue({ account_status: "suspended" }) });
    const url = new URL("https://app.test/api/rounds/polls/poll-1/vote");
    const response = await handleRoundsPollsRoute(new Request(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ optionIds: ["option-1"] }) }), env, url, deps);
    expect(response?.status).toBe(403);
    expect(await response?.json()).toEqual({ error: "voting_restricted" });
    expect(env.DB.batch).not.toHaveBeenCalled();
  });
});
