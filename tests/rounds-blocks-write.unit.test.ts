import { describe, expect, it, vi } from "vitest";
import { handleRoundsBlocksWriteRoute } from "../worker/routes/rounds-blocks-write";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const url = () => new URL("https://app.test/api/rounds/blocks");
const request = (body?: unknown, method = "POST") => new Request(url(), {
  method,
  headers: body === undefined || method === "GET" || method === "HEAD" ? undefined : { "content-type": "application/json" },
  body: body === undefined || method === "GET" || method === "HEAD" ? undefined : JSON.stringify(body),
});
const user = { id: "viewer-1" };
const isRoundsRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

describe("rounds blocks write route", () => {
  it("ignores unrelated paths and non-POST requests", async () => {
    const auth = vi.fn(), prepare = vi.fn(), batch = vi.fn();
    const env = { DB: { prepare, batch } };
    const other = new URL("https://app.test/api/rounds/members");
    expect(await handleRoundsBlocksWriteRoute(request({ userId: "member-1" }), env, other, json, auth, isRoundsRecord)).toBeNull();
    expect(await handleRoundsBlocksWriteRoute(request({ userId: "member-1" }, "GET"), env, url(), json, auth, isRoundsRecord)).toBeNull();
    expect(auth).not.toHaveBeenCalled();
    expect(prepare).not.toHaveBeenCalled();
    expect(batch).not.toHaveBeenCalled();
  });

  it("returns authentication denial without database work", async () => {
    const denied = Response.json({ error: "unauthorized" }, { status: 401 });
    const auth = vi.fn().mockResolvedValue({ ok: false, response: denied });
    const prepare = vi.fn(), batch = vi.fn();
    const response = await handleRoundsBlocksWriteRoute(request({ userId: "member-1" }), { DB: { prepare, batch } }, url(), json, auth, isRoundsRecord);
    expect(response).toBe(denied);
    expect(prepare).not.toHaveBeenCalled();
    expect(batch).not.toHaveBeenCalled();
  });

  it("validates malformed JSON, non-record bodies, missing IDs and self-blocks", async () => {
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const prepare = vi.fn(), batch = vi.fn();
    const env = { DB: { prepare, batch } };
    const run = (req: Request) => handleRoundsBlocksWriteRoute(req, env, url(), json, auth, isRoundsRecord);
    expect((await run(new Request(url(), { method: "POST", body: "{" })))?.status).toBe(400);
    expect((await run(request(null)))?.status).toBe(400);
    expect((await run(request({ userId: "" })))?.status).toBe(400);
    expect((await run(request({ userId: "viewer-1" })))?.status).toBe(400);
    expect(prepare).not.toHaveBeenCalled();
    expect(batch).not.toHaveBeenCalled();
  });

  it("unblocks with the original single DELETE statement", async () => {
    const run = vi.fn().mockResolvedValue({});
    const bind = vi.fn().mockReturnValue({ run });
    const prepare = vi.fn().mockReturnValue({ bind });
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const response = await handleRoundsBlocksWriteRoute(request({ userId: "member-1", action: "unblock" }), { DB: { prepare, batch: vi.fn() } }, url(), json, auth, isRoundsRecord);
    expect(prepare).toHaveBeenCalledOnce();
    expect(prepare.mock.calls[0][0]).toBe("DELETE FROM user_blocks WHERE blocker_id=? AND blocked_id=?");
    expect(bind).toHaveBeenCalledWith("viewer-1", "member-1");
    expect(await response?.json()).toEqual({ updated: true, blocked: false });
  });

  it("blocks an existing user and removes follows in the original D1 batch", async () => {
    const first = vi.fn().mockResolvedValue({ 1: 1 });
    const selectBind = vi.fn().mockReturnValue({ first });
    const insertStatement = { kind: "insert" };
    const deleteFollowStatement = { kind: "delete-follows" };
    const insertBind = vi.fn().mockReturnValue(insertStatement);
    const deleteFollowBind = vi.fn().mockReturnValue(deleteFollowStatement);
    const prepare = vi.fn()
      .mockReturnValueOnce({ bind: selectBind })
      .mockReturnValueOnce({ bind: insertBind })
      .mockReturnValueOnce({ bind: deleteFollowBind });
    const batch = vi.fn().mockResolvedValue([]);
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const response = await handleRoundsBlocksWriteRoute(request({ userId: "member-1" }), { DB: { prepare, batch } }, url(), json, auth, isRoundsRecord);
    expect(prepare).toHaveBeenCalledTimes(3);
    expect(prepare.mock.calls[0][0]).toBe("SELECT 1 FROM user WHERE id=?");
    expect(selectBind).toHaveBeenCalledWith("member-1");
    expect(prepare.mock.calls[1][0]).toBe("INSERT OR IGNORE INTO user_blocks(blocker_id,blocked_id) VALUES(?,?)");
    expect(insertBind).toHaveBeenCalledWith("viewer-1", "member-1");
    expect(prepare.mock.calls[2][0]).toBe("DELETE FROM user_follows WHERE (follower_id=? AND followed_id=?) OR (follower_id=? AND followed_id=?)");
    expect(deleteFollowBind).toHaveBeenCalledWith("viewer-1", "member-1", "member-1", "viewer-1");
    expect(batch).toHaveBeenCalledOnce();
    expect(batch).toHaveBeenCalledWith([insertStatement, deleteFollowStatement]);
    expect(await response?.json()).toEqual({ updated: true, blocked: true });
  });

  it("returns user_not_found and does not mutate follows for an unknown user", async () => {
    const first = vi.fn().mockResolvedValue(null);
    const prepare = vi.fn().mockReturnValue({ bind: vi.fn().mockReturnValue({ first }) });
    const batch = vi.fn();
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const response = await handleRoundsBlocksWriteRoute(request({ userId: "missing-user" }), { DB: { prepare, batch } }, url(), json, auth, isRoundsRecord);
    expect(response?.status).toBe(404);
    expect(prepare).toHaveBeenCalledOnce();
    expect(batch).not.toHaveBeenCalled();
    expect(await response?.json()).toEqual({ error: "user_not_found" });
  });
});
