import { describe, expect, it, vi } from "vitest";
import { handleAdminRoundsReportsRoute } from "../worker/routes/admin-rounds-reports";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const isRecord = (value: unknown): value is Record<string, any> => !!value && typeof value === "object" && !Array.isArray(value);
const admin = { id: "admin-1", email: "admin@example.test" };
const session = vi.fn(async () => ({ ok: true, user: admin }));
const isAdmin = (user: { email?: string | null }) => user.email === "admin@example.test";
const path = (value: string) => new URL("https://app.test" + value);

describe("PLAST Rounds admin report routes", () => {
  it("does not claim unrelated paths or methods", async () => {
    const prepare = vi.fn();
    const requireSession = vi.fn();
    const env = { DB: { prepare } };
    const unrelatedUrl = path("/api/rounds/reports");
    const adminCollectionUrl = path("/api/admin/rounds/reports");
    expect(await handleAdminRoundsReportsRoute(new Request(unrelatedUrl), env, unrelatedUrl, json, requireSession, isAdmin, isRecord)).toBeNull();
    expect(await handleAdminRoundsReportsRoute(new Request(adminCollectionUrl, { method: "POST" }), env, adminCollectionUrl, json, requireSession, isAdmin, isRecord)).toBeNull();
    expect(requireSession).not.toHaveBeenCalled();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("requires an authenticated admin before querying reports", async () => {
    const denied = Response.json({ error: "unauthorized" }, { status: 401 });
    const requireSession = vi.fn(async () => ({ ok: false, response: denied }));
    const prepare = vi.fn();
    const url = path("/api/admin/rounds/reports");
    const result = await handleAdminRoundsReportsRoute(new Request(url), { DB: { prepare } }, url, json, requireSession, isAdmin, isRecord);
    expect(result).toBe(denied);
    expect(prepare).not.toHaveBeenCalled();
    const nonAdmin = vi.fn(async () => ({ ok: true, user: { id: "user-1", email: "user@example.test" } }));
    const forbidden = await handleAdminRoundsReportsRoute(new Request(url), { DB: { prepare } }, url, json, nonAdmin, isAdmin, isRecord);
    expect(forbidden?.status).toBe(403);
    expect(prepare).not.toHaveBeenCalled();
  });

  it("lists reports and applies only supported status filters", async () => {
    const all = vi.fn().mockResolvedValue({ results: [{ id: "report-1" }] });
    const bind = vi.fn().mockReturnValue({ all });
    const prepare = vi.fn().mockReturnValue({ bind });
    const url = path("/api/admin/rounds/reports?status=open");
    const result = await handleAdminRoundsReportsRoute(new Request(url), { DB: { prepare } }, url, json, session, isAdmin, isRecord);
    expect(bind).toHaveBeenCalledWith("open");
    expect(await result?.json()).toEqual({ reports: [{ id: "report-1" }] });
  });

  it("rejects malformed and non-object JSON before reading a report", async () => {
    const prepare = vi.fn();
    const url = path("/api/admin/rounds/reports/report-1");
    const malformed = await handleAdminRoundsReportsRoute(new Request(url, { method: "POST", body: "{" }), { DB: { prepare } }, url, json, session, isAdmin, isRecord);
    expect(malformed?.status).toBe(400);
    const invalid = await handleAdminRoundsReportsRoute(new Request(url, { method: "POST", body: "null" }), { DB: { prepare } }, url, json, session, isAdmin, isRecord);
    expect(invalid?.status).toBe(400);
    expect(prepare).not.toHaveBeenCalled();
  });

  it("returns not found for a missing report", async () => {
    const first = vi.fn().mockResolvedValue(null);
    const prepare = vi.fn().mockReturnValue({ bind: vi.fn().mockReturnValue({ first }) });
    const url = path("/api/admin/rounds/reports/report-1");
    const result = await handleAdminRoundsReportsRoute(new Request(url, { method: "POST", body: JSON.stringify({ action: "resolve" }) }), { DB: { prepare } }, url, json, session, isAdmin, isRecord);
    expect(result?.status).toBe(404);
    expect(await result?.json()).toEqual({ error: "report_not_found" });
  });

  it("hides a reported post, updates report status and sends moderation notification", async () => {
    const first = vi.fn()
      .mockResolvedValueOnce({ post_id: "post-1", comment_id: null, reported_user_id: "author-1" })
      .mockResolvedValueOnce({ author_id: "author-1" })
      .mockResolvedValueOnce({ id: "author-1" });
    const run = vi.fn().mockResolvedValue({ meta: { changes: 1 } });
    const bind = vi.fn().mockReturnValue({ first, run });
    const prepare = vi.fn().mockReturnValue({ bind });
    const url = path("/api/admin/rounds/reports/report%201");
    const result = await handleAdminRoundsReportsRoute(new Request(url, { method: "POST", body: JSON.stringify({ action: "hide" }) }), { DB: { prepare } }, url, json, session, isAdmin, isRecord);
    expect(prepare).toHaveBeenCalledWith("UPDATE social_posts SET moderation_status=?,updated_at=CURRENT_TIMESTAMP WHERE id=?");
    expect(prepare).toHaveBeenCalledWith("UPDATE post_reports SET status=?,reviewed_at=CURRENT_TIMESTAMP,reviewer_id=? WHERE id=?");
    expect(prepare).toHaveBeenCalledWith("INSERT INTO notifications(id,recipient_id,actor_id,kind,post_id,comment_id,payload_json) VALUES(lower(hex(randomblob(16))),?,?,'moderation',?,?,?)");
    expect(result?.status).toBe(200);
    expect(await result?.json()).toEqual({ updated: true, status: "resolved" });
  });

  it("rejects moderation actions that do not apply to the reported item", async () => {
    const first = vi.fn().mockResolvedValue({ post_id: null, comment_id: null, reported_user_id: null });
    const prepare = vi.fn().mockReturnValue({ bind: vi.fn().mockReturnValue({ first }) });
    const url = path("/api/admin/rounds/reports/report-1");
    const result = await handleAdminRoundsReportsRoute(new Request(url, { method: "POST", body: JSON.stringify({ action: "hide" }) }), { DB: { prepare } }, url, json, session, isAdmin, isRecord);
    expect(result?.status).toBe(400);
    expect(await result?.json()).toEqual({ error: "action_not_applicable" });
  });
});
