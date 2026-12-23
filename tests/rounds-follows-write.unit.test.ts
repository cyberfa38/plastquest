import { describe, expect, it, vi } from "vitest";
import { handleRoundsFollowsWriteRoute } from "../worker/routes/rounds-follows-write";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const url = () => new URL("https://app.test/api/rounds/follows");
const request = (body?: unknown, method = "POST") => new Request(url(), {
  method,
  headers: body === undefined || method === "GET" || method === "HEAD" ? undefined : { "content-type": "application/json" },
  body: body === undefined || method === "GET" || method === "HEAD" ? undefined : JSON.stringify(body),
});
const user = { id: "viewer-1" };
const isRoundsRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

describe("rounds follows write route", () => {
  const run = (req: Request, db: any, auth = vi.fn().mockResolvedValue({ ok: true, user }), ensure = vi.fn().mockResolvedValue({})) =>
    handleRoundsFollowsWriteRoute(req, { DB: db }, url(), json, auth, isRoundsRecord, ensure, () => "notification-id");

  it("ignores unrelated paths and non-POST requests", async () => {
    const auth = vi.fn(), ensure = vi.fn(), prepare = vi.fn();
    expect(await handleRoundsFollowsWriteRoute(request({ userId: "member-1" }), { DB: { prepare } }, new URL("https://app.test/api/rounds/members"), json, auth, isRoundsRecord, ensure, () => "id")).toBeNull();
    expect(await handleRoundsFollowsWriteRoute(request({ userId: "member-1" }, "GET"), { DB: { prepare } }, url(), json, auth, isRoundsRecord, ensure, () => "id")).toBeNull();
    expect(auth).not.toHaveBeenCalled();
    expect(ensure).not.toHaveBeenCalled();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("returns authentication denial without profile or database work", async () => {
    const denied = Response.json({ error: "unauthorized" }, { status: 401 });
    const auth = vi.fn().mockResolvedValue({ ok: false, response: denied });
    const ensure = vi.fn(), prepare = vi.fn();
    const response = await handleRoundsFollowsWriteRoute(request({ userId: "member-1" }), { DB: { prepare } }, url(), json, auth, isRoundsRecord, ensure, () => "id");
    expect(response).toBe(denied);
    expect(ensure).not.toHaveBeenCalled();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("validates malformed JSON, non-record bodies, missing IDs and self-follows", async () => {
    const prepare = vi.fn(), ensure = vi.fn();
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const runRequest = (req: Request) => handleRoundsFollowsWriteRoute(req, { DB: { prepare } }, url(), json, auth, isRoundsRecord, ensure, () => "id");
    expect((await runRequest(new Request(url(), { method: "POST", body: "{" })))?.status).toBe(400);
    expect((await runRequest(request(null)))?.status).toBe(400);
    expect((await runRequest(request({ userId: "" })))?.status).toBe(400);
    expect((await runRequest(request({ userId: "viewer-1" })))?.status).toBe(400);
    expect(ensure).toHaveBeenCalledTimes(4);
    expect(prepare).not.toHaveBeenCalled();
  });

  it("unfollows with the original single DELETE and does not notify", async () => {
    const runStatement = vi.fn().mockResolvedValue({});
    const bind = vi.fn().mockReturnValue({ run: runStatement });
    const prepare = vi.fn().mockReturnValue({ bind });
    const response = await run(request({ userId: "member-1", action: "unfollow" }), { prepare });
    expect(prepare).toHaveBeenCalledOnce();
    expect(prepare).toHaveBeenCalledWith("DELETE FROM user_follows WHERE follower_id=? AND followed_id=?");
    expect(bind).toHaveBeenCalledWith("viewer-1", "member-1");
    expect(await response?.json()).toEqual({ updated: true, following: false });
  });

  it("follows an active, unblocked user and creates the original notification", async () => {
    const first = vi.fn().mockResolvedValue({ account_status: "active", is_blocked: 0 });
    const selectBind = vi.fn().mockReturnValue({ first });
    const insertRun = vi.fn().mockResolvedValue({ meta: { changes: 1 } });
    const insertBind = vi.fn().mockReturnValue({ run: insertRun });
    const notificationRun = vi.fn().mockResolvedValue({});
    const notificationBind = vi.fn().mockReturnValue({ run: notificationRun });
    const prepare = vi.fn()
      .mockReturnValueOnce({ bind: selectBind })
      .mockReturnValueOnce({ bind: insertBind })
      .mockReturnValueOnce({ bind: notificationBind });
    const uuid = vi.fn(() => "notification-id");
    const response = await handleRoundsFollowsWriteRoute(request({ userId: "member-1" }), { DB: { prepare } }, url(), json, vi.fn().mockResolvedValue({ ok: true, user }), isRoundsRecord, vi.fn(), uuid);
    expect(prepare).toHaveBeenNthCalledWith(1, "SELECT account_status,EXISTS(SELECT 1 FROM user_blocks b WHERE (b.blocker_id=? AND b.blocked_id=social_profiles.user_id) OR (b.blocker_id=social_profiles.user_id AND b.blocked_id=?)) AS is_blocked FROM social_profiles WHERE user_id=?");
    expect(selectBind).toHaveBeenCalledWith("viewer-1", "viewer-1", "member-1");
    expect(prepare).toHaveBeenNthCalledWith(2, "INSERT OR IGNORE INTO user_follows(follower_id,followed_id) VALUES(?,?)");
    expect(insertBind).toHaveBeenCalledWith("viewer-1", "member-1");
    expect(prepare).toHaveBeenNthCalledWith(3, "INSERT INTO notifications(id,recipient_id,actor_id,kind,payload_json) VALUES(?,?,?,'new_follower','{}')");
    expect(notificationBind).toHaveBeenCalledWith("notification-id", "member-1", "viewer-1");
    expect(uuid).toHaveBeenCalledOnce();
    expect(await response?.json()).toEqual({ updated: true, following: true });
  });

  it("does not create a duplicate notification when INSERT OR IGNORE changes no rows", async () => {
    const first = vi.fn().mockResolvedValue({ account_status: "active", is_blocked: 0 });
    const followedRun = vi.fn().mockResolvedValue({ meta: { changes: 0 } });
    const prepare = vi.fn()
      .mockReturnValueOnce({ bind: vi.fn().mockReturnValue({ first }) })
      .mockReturnValueOnce({ bind: vi.fn().mockReturnValue({ run: followedRun }) });
    const response = await run(request({ userId: "member-1" }), { prepare });
    expect(prepare).toHaveBeenCalledTimes(2);
    expect(await response?.json()).toEqual({ updated: true, following: true });
  });

  it("rejects missing, blocked and inactive targets without inserting a follow", async () => {
    for (const target of [null, { account_status: "active", is_blocked: 1 }, { account_status: "suspended", is_blocked: 0 }]) {
      const first = vi.fn().mockResolvedValue(target);
      const prepare = vi.fn().mockReturnValue({ bind: vi.fn().mockReturnValue({ first }) });
      const response = await run(request({ userId: "member-1" }), { prepare });
      expect(response?.status).toBe(target === null ? 404 : 403);
      expect(prepare).toHaveBeenCalledOnce();
    }
  });
});
