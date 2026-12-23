import { describe, expect, it, vi } from "vitest";
import { handleRoundsFeedReadRoute } from "../worker/routes/rounds-feed-read";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const makeUrl = (path = "/api/rounds/feed") => new URL("https://app.test" + path);
const request = (url = makeUrl(), method = "GET") => new Request(url, { method });
const user = { id: "viewer-1" };

describe("rounds feed read route", () => {
  const run = (
    req: Request,
    db: any,
    auth = vi.fn().mockResolvedValue({ ok: true, user }),
    url = new URL(req.url),
  ) => handleRoundsFeedReadRoute(req, { DB: db }, url, json, auth);

  it("ignores unrelated paths and non-GET requests", async () => {
    const auth = vi.fn();
    const prepare = vi.fn();
    expect(await run(request(makeUrl("/api/rounds/members")), { prepare }, auth)).toBeNull();
    expect(await run(request(makeUrl(), "POST"), { prepare }, auth)).toBeNull();
    expect(auth).not.toHaveBeenCalled();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("returns authentication denial without querying the database", async () => {
    const denied = Response.json({ error: "unauthorized" }, { status: 401 });
    const auth = vi.fn().mockResolvedValue({ ok: false, response: denied });
    const prepare = vi.fn();
    const response = await run(request(), { prepare }, auth);
    expect(response).toBe(denied);
    expect(prepare).not.toHaveBeenCalled();
  });

  it("returns a database configuration error after authentication", async () => {
    const response = await handleRoundsFeedReadRoute(
      request(), {}, makeUrl(), json, vi.fn().mockResolvedValue({ ok: true, user }),
    );
    expect(response?.status).toBe(503);
    expect(await response?.json()).toEqual({ error: "database_not_configured" });
  });

  it("returns an empty page for a search query with no valid terms without querying D1", async () => {
    const prepare = vi.fn();
    const url = makeUrl();
    url.searchParams.set("q", "!!! ***");
    const response = await run(request(url), { prepare });
    expect(await response?.json()).toEqual({ posts: [], nextCursor: null });
    expect(prepare).not.toHaveBeenCalled();
  });

  it("preserves filters, FTS matching, cursor binding order and page limit", async () => {
    const rows = [
      { id: "post-3", createdAt: "2026-12-23 12:00:00" },
      { id: "post-2", createdAt: "2026-12-23 11:00:00" },
      { id: "post-1", createdAt: "2026-12-23 10:00:00" },
    ];
    const all = vi.fn().mockResolvedValue({ results: rows });
    const bind = vi.fn().mockReturnValue({ all });
    const prepare = vi.fn().mockReturnValue({ bind });
    const url = makeUrl();
    url.searchParams.set("limit", "2");
    url.searchParams.set("tab", "following");
    url.searchParams.set("region", "Hand");
    url.searchParams.set("specialty", "reconstructive");
    url.searchParams.set("flap", "ALT");
    url.searchParams.set("q", "ALT flap");
    url.searchParams.set("cursorCreatedAt", "2026-12-22 09:00:00");
    url.searchParams.set("cursorId", "older-post");

    const response = await run(request(url), { prepare });
    expect(prepare).toHaveBeenCalledOnce();
    const sql = prepare.mock.calls[0][0] as string;
    expect(sql).toContain("JOIN social_posts_fts ON social_posts_fts.rowid=p.rowid");
    expect(sql).toContain("social_posts_fts MATCH ?");
    expect(sql).toContain("p.anatomical_region=?");
    expect(sql).toContain("p.specialty_category_id=?");
    expect(sql).toContain("p.flap_method LIKE ?");
    expect(sql).toContain("EXISTS (SELECT 1 FROM user_follows");
    expect(sql).toContain("(p.created_at<? OR (p.created_at=? AND p.id<?))");
    expect(sql).toContain("ORDER BY p.created_at DESC,p.id DESC LIMIT ?");
    expect(bind).toHaveBeenCalledWith(
      "viewer-1", "viewer-1", "viewer-1", "viewer-1", "viewer-1",
      "viewer-1", "Hand", "reconstructive", "%ALT%", '"ALT" AND "flap"',
      "2026-12-22 09:00:00", "2026-12-22 09:00:00", "older-post", 3,
    );
    expect(await response?.json()).toEqual({
      posts: rows.slice(0, 2),
      nextCursor: { createdAt: rows[1].createdAt, id: rows[1].id },
    });
  });

  it("clamps the requested limit and returns no cursor when there is no next page", async () => {
    const all = vi.fn().mockResolvedValue({ results: [{ id: "only-post", createdAt: "2026-12-23" }] });
    const bind = vi.fn().mockReturnValue({ all });
    const prepare = vi.fn().mockReturnValue({ bind });
    const url = makeUrl();
    url.searchParams.set("limit", "500");
    const response = await run(request(url), { prepare });
    expect(bind).toHaveBeenCalledWith("viewer-1", "viewer-1", "viewer-1", "viewer-1", "viewer-1", 51);
    expect(await response?.json()).toEqual({
      posts: [{ id: "only-post", createdAt: "2026-12-23" }],
      nextCursor: null,
    });
  });
});
