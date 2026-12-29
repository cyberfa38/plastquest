import { describe, expect, it, vi } from "vitest";
import { handleRoundsAdminDeleteRoute } from "../worker/routes/rounds-admin-delete";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const admin = { id: "admin-1", email: "admin@example.test" };
const isAdmin = (user: { email?: string | null }) => user.email === "admin@example.test";
const path = (value: string) => new URL("https://app.test" + value);

describe("PLAST Rounds admin delete routes", () => {
  it("ignores unrelated paths and methods", async () => {
    const prepare = vi.fn();
    const requireSession = vi.fn();
    const env = { DB: { prepare } };
    const url = path("/api/admin/rounds/posts/post-1");
    expect(await handleRoundsAdminDeleteRoute(new Request(url), env, url, json, requireSession, isAdmin)).toBeNull();
    const unrelated = path("/api/rounds/posts/post-1");
    expect(await handleRoundsAdminDeleteRoute(new Request(unrelated, { method: "DELETE" }), env, unrelated, json, requireSession, isAdmin)).toBeNull();
    expect(requireSession).not.toHaveBeenCalled();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("requires a session and admin privileges before modifying content", async () => {
    const denied = Response.json({ error: "unauthorized" }, { status: 401 });
    const requireSession = vi.fn(async () => ({ ok: false, response: denied }));
    const prepare = vi.fn();
    const url = path("/api/admin/rounds/posts/post-1");
    expect(await handleRoundsAdminDeleteRoute(new Request(url, { method: "DELETE" }), { DB: { prepare } }, url, json, requireSession, isAdmin)).toBe(denied);
    const nonAdmin = vi.fn(async () => ({ ok: true, user: { id: "user-1", email: "user@example.test" } }));
    const forbidden = await handleRoundsAdminDeleteRoute(new Request(url, { method: "DELETE" }), { DB: { prepare } }, url, json, nonAdmin, isAdmin);
    expect(forbidden?.status).toBe(403);
    expect(prepare).not.toHaveBeenCalled();
  });

  it("soft-deletes a post and preserves the established response", async () => {
    const run = vi.fn().mockResolvedValue({ meta: { changes: 1 } });
    const prepare = vi.fn().mockReturnValue({ bind: vi.fn().mockReturnValue({ run }) });
    const requireSession = vi.fn(async () => ({ ok: true, user: admin }));
    const url = path("/api/admin/rounds/posts/post%201");
    const result = await handleRoundsAdminDeleteRoute(new Request(url, { method: "DELETE" }), { DB: { prepare } }, url, json, requireSession, isAdmin);
    expect(prepare).toHaveBeenCalledWith("UPDATE social_posts SET moderation_status='removed',deleted_at=COALESCE(deleted_at,CURRENT_TIMESTAMP),updated_at=CURRENT_TIMESTAMP WHERE id=? AND deleted_at IS NULL");
    expect(result?.status).toBe(200);
    expect(await result?.json()).toEqual({ deleted: true, kind: "post" });
  });

  it("soft-deletes a comment and returns the correct not-found response", async () => {
    const run = vi.fn().mockResolvedValueOnce({ meta: { changes: 1 } }).mockResolvedValueOnce({ meta: { changes: 0 } });
    const prepare = vi.fn().mockReturnValue({ bind: vi.fn().mockReturnValue({ run }) });
    const requireSession = vi.fn(async () => ({ ok: true, user: admin }));
    const url = path("/api/admin/rounds/comments/comment-1");
    const result = await handleRoundsAdminDeleteRoute(new Request(url, { method: "DELETE" }), { DB: { prepare } }, url, json, requireSession, isAdmin);
    expect(await result?.json()).toEqual({ deleted: true, kind: "comment" });
    const missing = await handleRoundsAdminDeleteRoute(new Request(url, { method: "DELETE" }), { DB: { prepare } }, url, json, requireSession, isAdmin);
    expect(missing?.status).toBe(404);
    expect(await missing?.json()).toEqual({ error: "comment_not_found" });
  });
});
