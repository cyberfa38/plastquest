import { describe, expect, it, vi } from "vitest";
import { handleRoundsPollsRoute } from "../worker/routes/rounds-polls";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const user = { id: "viewer-1" };
const isRoundsRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);
const makeRequest = (path: string, method = "GET", body?: string) =>
  new Request(`https://app.test${path}`, {
    method,
    headers: body === undefined ? undefined : { "content-type": "application/json" },
    body,
  });
const makeUrl = (path: string) => new URL(`https://app.test${path}`);
const activePoll = { id: "poll-1", allowsMultiple: 1, moderationStatus: "visible", deletedAt: null, authorStatus: "active", isClosed: 0 };

describe("rounds polls routes", () => {
  it("ignores unrelated paths and unsupported methods", async () => {
    const auth = vi.fn(), prepare = vi.fn(), ensure = vi.fn();
    const env = { DB: { prepare } };
    expect(await handleRoundsPollsRoute(makeRequest("/api/rounds/members"), env, makeUrl("/api/rounds/members"), json, auth, isRoundsRecord, ensure)).toBeNull();
    expect(await handleRoundsPollsRoute(makeRequest("/api/rounds/polls/p1", "POST"), env, makeUrl("/api/rounds/polls/p1"), json, auth, isRoundsRecord, ensure)).toBeNull();
    expect(auth).not.toHaveBeenCalled();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("returns session denial before database access", async () => {
    const denied = Response.json({ error: "unauthorized" }, { status: 401 });
    const auth = vi.fn().mockResolvedValue({ ok: false, response: denied });
    const prepare = vi.fn();
    const path = "/api/rounds/polls/p1";
    const result = await handleRoundsPollsRoute(makeRequest(path), { DB: { prepare } }, makeUrl(path), json, auth, isRoundsRecord, vi.fn());
    expect(result).toBe(denied);
    expect(prepare).not.toHaveBeenCalled();
  });

  it("rejects malformed and invalid vote bodies before querying the poll", async () => {
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const prepare = vi.fn();
    const path = "/api/rounds/polls/p1/vote";
    const run = (body: string) => handleRoundsPollsRoute(makeRequest(path, "POST", body), { DB: { prepare } }, makeUrl(path), json, auth, isRoundsRecord, vi.fn());
    expect((await run("{"))?.status).toBe(400);
    expect((await run("null"))?.status).toBe(400);
    expect((await run(JSON.stringify({ optionIds: [] })))?.status).toBe(400);
    expect((await run(JSON.stringify({ optionIds: ["a", "a"] })))?.status).toBe(400);
    expect((await run(JSON.stringify({ optionIds: ["a", "b", "c", "d", "e", "f", "g"] })))?.status).toBe(400);
    expect(prepare).not.toHaveBeenCalled();
  });

  it("hides missing, moderated, deleted, inactive-author and blocked polls", async () => {
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const first = vi.fn().mockResolvedValue(null);
    const prepare = vi.fn().mockReturnValue({ bind: vi.fn().mockReturnValue({ first }) });
    const path = "/api/rounds/polls/p1/vote";
    const result = await handleRoundsPollsRoute(makeRequest(path, "POST", JSON.stringify({ optionIds: ["a"] })), { DB: { prepare } }, makeUrl(path), json, auth, isRoundsRecord, vi.fn());
    expect(result?.status).toBe(404);
    expect(await result?.json()).toEqual({ error: "poll_not_found" });
    expect(prepare.mock.calls[0][0]).toContain("NOT EXISTS(SELECT 1 FROM user_blocks");
  });

  it("enforces closed polls, single choice and voting restrictions", async () => {
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const path = "/api/rounds/polls/p1/vote";
    const makeEnv = (poll: any) => ({ DB: { prepare: vi.fn().mockReturnValue({ bind: vi.fn().mockReturnValue({ first: vi.fn().mockResolvedValue(poll) }) }) } });
    const body = JSON.stringify({ optionIds: ["a", "b"] });
    const closed = await handleRoundsPollsRoute(makeRequest(path, "POST", body), makeEnv({ ...activePoll, isClosed: 1 }), makeUrl(path), json, auth, isRoundsRecord, vi.fn());
    expect(closed?.status).toBe(409);
    expect(await closed?.json()).toEqual({ error: "poll_closed" });

    const single = await handleRoundsPollsRoute(makeRequest(path, "POST", body), makeEnv({ ...activePoll, allowsMultiple: 0 }), makeUrl(path), json, auth, isRoundsRecord, vi.fn());
    expect(single?.status).toBe(400);
    expect(await single?.json()).toEqual({ error: "single_choice_poll" });

    const restrictedEnsure = vi.fn().mockResolvedValue({ account_status: "suspended" });
    const restrictedEnv = { DB: { prepare: vi.fn().mockReturnValue({ bind: vi.fn().mockReturnValue({ first: vi.fn().mockResolvedValue(activePoll) }) }) } };
    const restricted = await handleRoundsPollsRoute(makeRequest(path, "POST", JSON.stringify({ optionIds: ["a"] })), restrictedEnv, makeUrl(path), json, auth, isRoundsRecord, restrictedEnsure);
    expect(restricted?.status).toBe(403);
    expect(await restricted?.json()).toEqual({ error: "voting_restricted" });
  });

  it("validates option IDs and replaces the viewer's votes atomically", async () => {
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const ensure = vi.fn().mockResolvedValue({ account_status: "active" });
    const first = vi.fn().mockResolvedValue(activePoll);
    const all = vi.fn().mockResolvedValue({ results: [{ id: "a" }, { id: "b" }] });
    const bind = vi.fn().mockImplementation(() => ({ first, all }));
    const batch = vi.fn().mockResolvedValue([]);
    const prepare = vi.fn().mockReturnValue({ bind });
    const env = { DB: { prepare, batch } };
    const path = "/api/rounds/polls/p1/vote";
    const run = (ids: string[]) => handleRoundsPollsRoute(makeRequest(path, "POST", JSON.stringify({ optionIds: ids })), env, makeUrl(path), json, auth, isRoundsRecord, ensure);
    const invalid = await run(["unknown"]);
    expect(invalid?.status).toBe(400);
    expect(await invalid?.json()).toEqual({ error: "invalid_poll_option" });
    expect(batch).not.toHaveBeenCalled();

    const result = await run(["a", "b"]);
    expect(await result?.json()).toEqual({ voted: true });
    expect(batch).toHaveBeenCalledTimes(1);
    expect(batch.mock.calls[0][0]).toHaveLength(3);
    expect(prepare.mock.calls.some(([sql]) => sql === "DELETE FROM post_poll_votes WHERE poll_id=? AND user_id=?")).toBe(true);
    expect(prepare.mock.calls.some(([sql]) => sql === "INSERT INTO post_poll_votes(poll_id,option_id,user_id) VALUES(?,?,?)")).toBe(true);
  });

  it("returns poll details, options and the viewer's selected votes", async () => {
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const poll = { id: "p1", question: "Question", totalVotes: 3 };
    const options = [{ id: "a", selected: 1 }, { id: "b", selected: 0 }];
    const first = vi.fn().mockResolvedValue(poll);
    const all = vi.fn().mockResolvedValue({ results: options });
    const prepare = vi.fn()
      .mockReturnValueOnce({ bind: vi.fn().mockReturnValue({ first }) })
      .mockReturnValueOnce({ bind: vi.fn().mockReturnValue({ all }) });
    const path = "/api/rounds/polls/p1";
    const result = await handleRoundsPollsRoute(makeRequest(path), { DB: { prepare } }, makeUrl(path), json, auth, isRoundsRecord, vi.fn());
    expect(await result?.json()).toEqual({ poll: { ...poll, options, myVotes: ["a"] } });
    expect(prepare.mock.calls[0][0]).toContain("p.moderation_status='visible'");
    expect(prepare.mock.calls[0][0]).toContain("NOT EXISTS(SELECT 1 FROM user_blocks");
  });

  it("returns 404 when a poll is not visible to the viewer", async () => {
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const first = vi.fn().mockResolvedValue(null);
    const prepare = vi.fn().mockReturnValue({ bind: vi.fn().mockReturnValue({ first }) });
    const path = "/api/rounds/polls/p1";
    const result = await handleRoundsPollsRoute(makeRequest(path), { DB: { prepare } }, makeUrl(path), json, auth, isRoundsRecord, vi.fn());
    expect(result?.status).toBe(404);
  });
});
