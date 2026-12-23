import { describe, expect, it, vi } from "vitest";
import { handleRoundsBookmarksWriteRoute } from "../worker/routes/rounds-bookmarks-write";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const url = () => new URL("https://app.test/api/rounds/bookmarks");
const request = (body?: unknown, method = "POST") => new Request(url(), {
  method,
  headers: body === undefined || method === "GET" || method === "HEAD" ? undefined : { "content-type": "application/json" },
  body: body === undefined || method === "GET" || method === "HEAD" ? undefined : JSON.stringify(body),
});
const user = { id: "viewer-1" };
const isRoundsRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

describe("rounds bookmarks write route", () => {
  it("ignores unrelated paths and non-POST requests", async () => {
    const auth = vi.fn(), prepare = vi.fn();
    const env = { DB: { prepare } };
    const other = new URL("https://app.test/api/rounds/members");
    expect(await handleRoundsBookmarksWriteRoute(request({ postId: "p1" }), env, other, json, auth, isRoundsRecord)).toBeNull();
    expect(await handleRoundsBookmarksWriteRoute(request({ postId: "p1" }, "GET"), env, url(), json, auth, isRoundsRecord)).toBeNull();
    expect(auth).not.toHaveBeenCalled();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("returns authentication denial without database work", async () => {
    const denied = Response.json({ error: "unauthorized" }, { status: 401 });
    const auth = vi.fn().mockResolvedValue({ ok: false, response: denied });
    const prepare = vi.fn();
    const response = await handleRoundsBookmarksWriteRoute(request({ postId: "p1" }), { DB: { prepare } }, url(), json, auth, isRoundsRecord);
    expect(response).toBe(denied);
    expect(prepare).not.toHaveBeenCalled();
  });

  it("validates malformed JSON, non-record bodies and missing post IDs", async () => {
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const prepare = vi.fn();
    const malformed = new Request(url(), { method: "POST", body: "{" });
    const run = (req: Request) => handleRoundsBookmarksWriteRoute(req, { DB: { prepare } }, url(), json, auth, isRoundsRecord);
    expect((await run(malformed))?.status).toBe(400);
    expect((await run(request(null)))?.status).toBe(400);
    expect((await run(request({ postId: "" })))?.status).toBe(400);
    expect(prepare).not.toHaveBeenCalled();
  });

  it("removes a bookmark without checking or mutating the post", async () => {
    const run = vi.fn().mockResolvedValue({});
    const bind = vi.fn().mockReturnValue({ run });
    const prepare = vi.fn().mockReturnValue({ bind });
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const response = await handleRoundsBookmarksWriteRoute(request({ postId: "p1", action: "remove" }), { DB: { prepare } }, url(), json, auth, isRoundsRecord);
    expect(prepare).toHaveBeenCalledTimes(1);
    expect(prepare.mock.calls[0][0]).toBe("DELETE FROM post_bookmarks WHERE user_id=? AND post_id=?");
    expect(bind).toHaveBeenCalledWith("viewer-1", "p1");
    expect(await response?.json()).toEqual({ updated: true, saved: false });
  });

  it("only saves visible active posts outside mutual blocks", async () => {
    const run = vi.fn().mockResolvedValue({});
    const first = vi.fn().mockResolvedValue({ author_id: "author-1" });
    const insertBind = vi.fn().mockReturnValue({ run });
    const selectBind = vi.fn().mockReturnValue({ first });
    const prepare = vi.fn()
      .mockReturnValueOnce({ bind: selectBind })
      .mockReturnValueOnce({ bind: insertBind });
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const response = await handleRoundsBookmarksWriteRoute(request({ postId: "p1" }), { DB: { prepare } }, url(), json, auth, isRoundsRecord);
    const sql = prepare.mock.calls[0][0] as string;
    expect(sql).toContain("p.moderation_status='visible'");
    expect(sql).toContain("p.deleted_at IS NULL");
    expect(sql).toContain("sp.account_status='active'");
    expect(sql).toContain("NOT EXISTS(SELECT 1 FROM user_blocks");
    expect(selectBind).toHaveBeenCalledWith("p1", "viewer-1", "viewer-1");
    expect(prepare.mock.calls[1][0]).toBe("INSERT OR IGNORE INTO post_bookmarks(user_id,post_id) VALUES(?,?)");
    expect(insertBind).toHaveBeenCalledWith("viewer-1", "p1");
    expect(await response?.json()).toEqual({ updated: true, saved: true });
  });

  it("returns post_not_found and does not insert for invisible or blocked posts", async () => {
    const first = vi.fn().mockResolvedValue(null);
    const prepare = vi.fn().mockReturnValue({ bind: vi.fn().mockReturnValue({ first }) });
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const response = await handleRoundsBookmarksWriteRoute(request({ postId: "p1" }), { DB: { prepare } }, url(), json, auth, isRoundsRecord);
    expect(response?.status).toBe(404);
    expect(prepare).toHaveBeenCalledTimes(1);
    expect(await response?.json()).toEqual({ error: "post_not_found" });
  });
});
