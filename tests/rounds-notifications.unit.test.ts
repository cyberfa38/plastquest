import { describe, expect, it, vi } from "vitest";
import { handleRoundsNotificationsRoute } from "../worker/routes/rounds-notifications";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const isRecord = (value: unknown): value is Record<string, unknown> => !!value && typeof value === "object" && !Array.isArray(value);

describe("PLAST Rounds notifications routes", () => {
  it("does not claim unrelated paths or methods", async () => {
    const requireSession = vi.fn();
    const prepare = vi.fn();
    const env = { DB: { prepare } };
    const pathUrl = new URL("https://app.test/api/rounds/members");
    const methodUrl = new URL("https://app.test/api/rounds/notifications");
    expect(await handleRoundsNotificationsRoute(new Request(pathUrl), env, pathUrl, json, requireSession, isRecord)).toBeNull();
    expect(await handleRoundsNotificationsRoute(new Request(methodUrl, { method: "POST" }), env, methodUrl, json, requireSession, isRecord)).toBeNull();
    expect(requireSession).not.toHaveBeenCalled();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("preserves authentication rejection without querying D1", async () => {
    const denied = Response.json({ error: "unauthorized" }, { status: 401 });
    const requireSession = vi.fn().mockResolvedValue({ ok: false, response: denied });
    const prepare = vi.fn();
    const url = new URL("https://app.test/api/rounds/notifications");
    const response = await handleRoundsNotificationsRoute(new Request(url), { DB: { prepare } }, url, json, requireSession, isRecord);
    expect(response).toBe(denied);
    expect(prepare).not.toHaveBeenCalled();
  });

  it("preserves notification query, limit clamp, and response shape", async () => {
    const notifications = [{ id: "n1", unreadCount: 2 }];
    const all = vi.fn().mockResolvedValue({ results: notifications });
    const bind = vi.fn().mockReturnValue({ all });
    const prepare = vi.fn().mockReturnValue({ bind });
    const requireSession = vi.fn().mockResolvedValue({ ok: true, user: { id: "viewer-1" } });
    const url = new URL("https://app.test/api/rounds/notifications?limit=99");
    const response = await handleRoundsNotificationsRoute(new Request(url), { DB: { prepare } }, url, json, requireSession, isRecord);
    expect(prepare).toHaveBeenCalledOnce();
    expect(prepare.mock.calls[0][0]).toContain("FROM notifications n");
    expect(bind).toHaveBeenCalledWith("viewer-1", "viewer-1", "viewer-1", 50);
    expect(all).toHaveBeenCalledOnce();
    expect(await response?.json()).toEqual({ notifications, unreadCount: 2 });
  });

  it("returns an empty notification list with zero unread count", async () => {
    const all = vi.fn().mockResolvedValue({ results: null });
    const prepare = vi.fn().mockReturnValue({ bind: vi.fn().mockReturnValue({ all }) });
    const requireSession = vi.fn().mockResolvedValue({ ok: true, user: { id: "viewer-1" } });
    const url = new URL("https://app.test/api/rounds/notifications");
    const response = await handleRoundsNotificationsRoute(new Request(url), { DB: { prepare } }, url, json, requireSession, isRecord);
    expect(await response?.json()).toEqual({ notifications: [], unreadCount: 0 });
  });

  it("marks all notifications read for the authenticated recipient", async () => {
    const run = vi.fn().mockResolvedValue({});
    const bind = vi.fn().mockReturnValue({ run });
    const prepare = vi.fn().mockReturnValue({ bind });
    const requireSession = vi.fn().mockResolvedValue({ ok: true, user: { id: "viewer-1" } });
    const url = new URL("https://app.test/api/rounds/notifications/read");
    const request = new Request(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ markAll: true }) });
    const response = await handleRoundsNotificationsRoute(request, { DB: { prepare } }, url, json, requireSession, isRecord);
    expect(prepare).toHaveBeenCalledWith("UPDATE notifications SET read_at=COALESCE(read_at,CURRENT_TIMESTAMP) WHERE recipient_id=?");
    expect(bind).toHaveBeenCalledWith("viewer-1");
    expect(run).toHaveBeenCalledOnce();
    expect(await response?.json()).toEqual({ updated: true });
  });

  it("marks only a notification owned by the authenticated recipient", async () => {
    const run = vi.fn().mockResolvedValue({});
    const bind = vi.fn().mockReturnValue({ run });
    const prepare = vi.fn().mockReturnValue({ bind });
    const requireSession = vi.fn().mockResolvedValue({ ok: true, user: { id: "viewer-1" } });
    const url = new URL("https://app.test/api/rounds/notifications/read");
    const request = new Request(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ notificationId: "n1" }) });
    const response = await handleRoundsNotificationsRoute(request, { DB: { prepare } }, url, json, requireSession, isRecord);
    expect(prepare).toHaveBeenCalledWith("UPDATE notifications SET read_at=COALESCE(read_at,CURRENT_TIMESTAMP) WHERE id=? AND recipient_id=?");
    expect(bind).toHaveBeenCalledWith("n1", "viewer-1");
    expect(run).toHaveBeenCalledOnce();
    expect(await response?.json()).toEqual({ updated: true });
  });

  it("preserves invalid payload and missing database responses", async () => {
    const requireSession = vi.fn().mockResolvedValue({ ok: true, user: { id: "viewer-1" } });
    const url = new URL("https://app.test/api/rounds/notifications/read");
    const missingDb = await handleRoundsNotificationsRoute(new Request(url, { method: "POST", body: JSON.stringify({ markAll: true }) }), {}, url, json, requireSession, isRecord);
    expect(missingDb?.status).toBe(503);
    const invalid = await handleRoundsNotificationsRoute(new Request(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({}) }), { DB: { prepare: vi.fn() } }, url, json, requireSession, isRecord);
    expect(invalid?.status).toBe(400);
    expect(await invalid?.json()).toEqual({ error: "invalid_notification_read_request" });
  });
});
