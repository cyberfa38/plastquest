import { describe, expect, it, vi } from "vitest";
import { handleRoundsBookmarksReadRoute } from "../worker/routes/rounds-bookmarks-read";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const url = (query = "") => new URL("https://app.test/api/rounds/bookmarks" + query);
const user = { id: "viewer-1" };
const request = (target = url(), method = "GET") => new Request(target, { method });

describe("rounds bookmarks read route", () => {
  it("ignores unrelated paths and preserves the separate POST handler", async () => {
    const auth = vi.fn(), prepare = vi.fn();
    const env = { DB: { prepare } };
    const other = new URL("https://app.test/api/rounds/members");
    expect(await handleRoundsBookmarksReadRoute(request(other), env, other, json, auth)).toBeNull();
    expect(await handleRoundsBookmarksReadRoute(request(url(), "POST"), env, url(), json, auth)).toBeNull();
    expect(auth).not.toHaveBeenCalled();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("returns authentication denial without database work", async () => {
    const denied = Response.json({ error: "unauthorized" }, { status: 401 });
    const auth = vi.fn().mockResolvedValue({ ok: false, response: denied });
    const prepare = vi.fn();
    const response = await handleRoundsBookmarksReadRoute(request(), { DB: { prepare } }, url(), json, auth);
    expect(response).toBe(denied);
    expect(prepare).not.toHaveBeenCalled();
  });

  it("preserves default limit, saved-post visibility and block filtering", async () => {
    const posts = [{ id: "post-1", isBookmarked: 1 }];
    const all = vi.fn().mockResolvedValue({ results: posts });
    const bind = vi.fn().mockReturnValue({ all });
    const prepare = vi.fn().mockReturnValue({ bind });
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const response = await handleRoundsBookmarksReadRoute(request(), { DB: { prepare } }, url(), json, auth);
    const sql = prepare.mock.calls[0][0] as string;
    expect(sql).toContain("FROM post_bookmarks b");
    expect(sql).toContain("p.moderation_status='visible'");
    expect(sql).toContain("p.deleted_at IS NULL");
    expect(sql).toContain("NOT EXISTS(SELECT 1 FROM user_blocks block");
    expect(sql).toContain("ORDER BY b.created_at DESC,b.post_id DESC LIMIT ?");
    expect(bind).toHaveBeenCalledWith("viewer-1", "viewer-1", "viewer-1", "viewer-1", "viewer-1", 25);
    expect(await response?.json()).toEqual({ posts });
  });

  it("clamps requested limit to 50", async () => {
    const all = vi.fn().mockResolvedValue({ results: [] });
    const bind = vi.fn().mockReturnValue({ all });
    const prepare = vi.fn().mockReturnValue({ bind });
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const target = url("?limit=500");
    await handleRoundsBookmarksReadRoute(request(target), { DB: { prepare } }, target, json, auth);
    expect(bind).toHaveBeenCalledWith("viewer-1", "viewer-1", "viewer-1", "viewer-1", "viewer-1", 50);
  });

  it("returns an empty post list when D1 has no results array", async () => {
    const all = vi.fn().mockResolvedValue({});
    const prepare = vi.fn().mockReturnValue({ bind: vi.fn().mockReturnValue({ all }) });
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const response = await handleRoundsBookmarksReadRoute(request(), { DB: { prepare } }, url(), json, auth);
    expect(await response?.json()).toEqual({ posts: [] });
  });
});
