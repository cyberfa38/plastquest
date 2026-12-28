import { describe, expect, it, vi } from "vitest";
import { handleRoundsAnnouncementAdminRoute } from "../worker/routes/rounds-announcement-admin";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const isRecord = (value: unknown): value is Record<string, any> => !!value && typeof value === "object" && !Array.isArray(value);
const user = { id: "admin-1", email: "admin@example.test" };
const session = vi.fn(async () => ({ ok: true, user }));
const isAdmin = vi.fn((candidate: { email?: string | null }) => candidate.email === "admin@example.test");
const uuid = vi.fn(() => "announcement-1");

describe("PLAST Rounds announcement admin routes", () => {
  it("does not claim unrelated paths or methods", async () => {
    const prepare = vi.fn();
    const env = { DB: { prepare } };
    const url = new URL("https://app.test/api/rounds/announcements");
    expect(await handleRoundsAnnouncementAdminRoute(new Request(url), env, url, json, session, isRecord, isAdmin, uuid)).toBeNull();
    const postUrl = new URL("https://app.test/api/admin/rounds/announcements");
    expect(await handleRoundsAnnouncementAdminRoute(new Request(postUrl), env, postUrl, json, session, isRecord, isAdmin, uuid)).toBeNull();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("requires an authenticated admin before creating an announcement", async () => {
    const denied = Response.json({ error: "unauthorized" }, { status: 401 });
    const requireSession = vi.fn(async () => ({ ok: false, response: denied }));
    const prepare = vi.fn();
    const url = new URL("https://app.test/api/admin/rounds/announcements");
    const request = new Request(url, { method: "POST", body: JSON.stringify({ title: "A valid title", body: "A sufficiently long announcement." }) });
    const result = await handleRoundsAnnouncementAdminRoute(request, { DB: { prepare } }, url, json, requireSession, isRecord, isAdmin, uuid);
    expect(result).toBe(denied);
    expect(prepare).not.toHaveBeenCalled();
  });

  it("creates an announcement with the existing validation, SQL and bindings", async () => {
    const run = vi.fn().mockResolvedValue({ meta: { changes: 1 } });
    const bind = vi.fn().mockReturnValue({ run });
    const prepare = vi.fn().mockReturnValue({ bind });
    const url = new URL("https://app.test/api/admin/rounds/announcements");
    const request = new Request(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ title: "  New update  ", body: "  Important announcement text  ", imageUrl: "https://cdn.example.test/image.webp", linkUrl: "" }),
    });
    const result = await handleRoundsAnnouncementAdminRoute(request, { DB: { prepare } }, url, json, session, isRecord, isAdmin, uuid);
    expect(prepare).toHaveBeenCalledWith("INSERT INTO rounds_announcements(id,author_id,title,body,image_url,link_url) VALUES(?,?,?,?,?,?)");
    expect(bind).toHaveBeenCalledWith("announcement-1", "admin-1", "New update", "Important announcement text", "https://cdn.example.test/image.webp", null);
    expect(result?.status).toBe(201);
    expect(await result?.json()).toEqual({ created: true, id: "announcement-1" });
  });

  it("rejects non-HTTPS URLs without writing", async () => {
    const prepare = vi.fn();
    const url = new URL("https://app.test/api/admin/rounds/announcements");
    const request = new Request(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ title: "Valid title", body: "A sufficiently long announcement.", imageUrl: "http://example.test/image.png" }) });
    const result = await handleRoundsAnnouncementAdminRoute(request, { DB: { prepare } }, url, json, session, isRecord, isAdmin, uuid);
    expect(result?.status).toBe(400);
    expect(await result?.json()).toEqual({ error: "https_url_required" });
    expect(prepare).not.toHaveBeenCalled();
  });

  it("soft-deletes an announcement using the existing query and decoded ID", async () => {
    const run = vi.fn().mockResolvedValue({ meta: { changes: 1 } });
    const bind = vi.fn().mockReturnValue({ run });
    const prepare = vi.fn().mockReturnValue({ bind });
    const url = new URL("https://app.test/api/admin/rounds/announcements/announcement%201");
    const request = new Request(url, { method: "DELETE" });
    const result = await handleRoundsAnnouncementAdminRoute(request, { DB: { prepare } }, url, json, session, isRecord, isAdmin, uuid);
    expect(prepare).toHaveBeenCalledWith("UPDATE rounds_announcements SET deleted_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP WHERE id=? AND deleted_at IS NULL");
    expect(bind).toHaveBeenCalledWith("announcement 1");
    expect(result?.status).toBe(200);
    expect(await result?.json()).toEqual({ deleted: true });
  });

  it("returns not found when the soft-delete changes no rows", async () => {
    const run = vi.fn().mockResolvedValue({ meta: { changes: 0 } });
    const prepare = vi.fn().mockReturnValue({ bind: vi.fn().mockReturnValue({ run }) });
    const url = new URL("https://app.test/api/admin/rounds/announcements/missing");
    const result = await handleRoundsAnnouncementAdminRoute(new Request(url, { method: "DELETE" }), { DB: { prepare } }, url, json, session, isRecord, isAdmin, uuid);
    expect(result?.status).toBe(404);
    expect(await result?.json()).toEqual({ error: "announcement_not_found" });
  });
});
