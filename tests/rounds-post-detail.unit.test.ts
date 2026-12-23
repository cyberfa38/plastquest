import { describe, expect, it, vi } from "vitest";
import { handleRoundsPostDetailRoute } from "../worker/routes/rounds-post-detail";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const makeUrl = (path = "/api/rounds/posts/post-1") => new URL("https://app.test" + path);
const request = (url = makeUrl(), method = "GET") => new Request(url, { method });
const user = { id: "viewer-1" };

describe("rounds post detail route", () => {
  const run = (req: Request, db: any, auth = vi.fn().mockResolvedValue({ ok: true, user })) =>
    handleRoundsPostDetailRoute(req, { DB: db }, new URL(req.url), json, auth);

  it("ignores unrelated paths and unsupported methods", async () => {
    const auth = vi.fn();
    const prepare = vi.fn();
    expect(await run(request(makeUrl("/api/rounds/feed")), { prepare }, auth)).toBeNull();
    expect(await run(request(makeUrl(), "POST"), { prepare }, auth)).toBeNull();
    expect(auth).not.toHaveBeenCalled();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("returns authentication denial without querying the database", async () => {
    const denied = Response.json({ error: "unauthorized" }, { status: 401 });
    const auth = vi.fn().mockResolvedValue({ ok: false, response: denied });
    const prepare = vi.fn();
    expect(await run(request(), { prepare }, auth)).toBe(denied);
    expect(prepare).not.toHaveBeenCalled();
  });

  it("reads a visible post with the original block filter and response shape", async () => {
    const post = { id: "post-1", title: "Clinical case" };
    const first = vi.fn().mockResolvedValue(post);
    const bind = vi.fn().mockReturnValue({ first });
    const prepare = vi.fn().mockReturnValue({ bind });
    const response = await run(request(), { prepare });
    expect(prepare).toHaveBeenCalledOnce();
    expect(prepare.mock.calls[0][0]).toContain("p.moderation_status='visible'");
    expect(prepare.mock.calls[0][0]).toContain("NOT EXISTS(SELECT 1 FROM user_blocks");
    expect(bind).toHaveBeenCalledWith("post-1", "viewer-1", "viewer-1");
    expect(await response?.json()).toEqual({ post });
  });

  it("returns post_not_found when the post is not visible", async () => {
    const first = vi.fn().mockResolvedValue(null);
    const bind = vi.fn().mockReturnValue({ first });
    const response = await run(request(), { prepare: vi.fn().mockReturnValue({ bind }) });
    expect(response?.status).toBe(404);
    expect(await response?.json()).toEqual({ error: "post_not_found" });
  });

  it("deletes only the authenticated author's post", async () => {
    const runStatement = vi.fn().mockResolvedValue({ meta: { changes: 1 } });
    const bind = vi.fn().mockReturnValue({ run: runStatement });
    const prepare = vi.fn().mockReturnValue({ bind });
    const response = await run(request(makeUrl(), "DELETE"), { prepare });
    expect(prepare.mock.calls[0][0]).toContain("WHERE id=? AND author_id=? AND deleted_at IS NULL");
    expect(bind).toHaveBeenCalledWith("post-1", "viewer-1");
    expect(await response?.json()).toEqual({ deleted: true });
  });

  it("returns post_not_found when no owned post was deleted", async () => {
    const runStatement = vi.fn().mockResolvedValue({ meta: { changes: 0 } });
    const bind = vi.fn().mockReturnValue({ run: runStatement });
    const response = await run(request(makeUrl(), "DELETE"), { prepare: vi.fn().mockReturnValue({ bind }) });
    expect(response?.status).toBe(404);
    expect(await response?.json()).toEqual({ error: "post_not_found" });
  });
});
