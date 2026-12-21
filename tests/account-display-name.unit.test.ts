import { describe, expect, it, vi } from "vitest";
import { handleAccountDisplayNameRoute } from "../worker/routes/account-display-name";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const url = () => new URL("https://app.test/api/account/display-name");
const user = { id: "u1", name: "Fallback Name" };

describe("account display-name route", () => {
  it("ignores unrelated paths and methods", async () => {
    const auth = vi.fn(), ensure = vi.fn(), prepare = vi.fn();
    const env = { DB: { prepare } };
    expect(await handleAccountDisplayNameRoute(new Request("https://app.test/api/account/avatar"), env, new URL("https://app.test/api/account/avatar"), json, auth, ensure)).toBeNull();
    expect(await handleAccountDisplayNameRoute(new Request(url(), { method: "POST" }), env, url(), json, auth, ensure)).toBeNull();
    expect(auth).not.toHaveBeenCalled();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("preserves authentication denial without profile or database work", async () => {
    const denied = Response.json({ error: "unauthorized" }, { status: 401 });
    const auth = vi.fn().mockResolvedValue({ ok: false, response: denied });
    const ensure = vi.fn(), prepare = vi.fn();
    const response = await handleAccountDisplayNameRoute(new Request(url()), { DB: { prepare } }, url(), json, auth, ensure);
    expect(response).toBe(denied);
    expect(ensure).not.toHaveBeenCalled();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("preserves database-not-configured response after authentication", async () => {
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const ensure = vi.fn();
    const response = await handleAccountDisplayNameRoute(new Request(url()), {}, url(), json, auth, ensure);
    expect(response?.status).toBe(503);
    expect(await response?.json()).toEqual({ error: "database_not_configured" });
    expect(ensure).not.toHaveBeenCalled();
  });

  it("preserves GET profile query, ensureProfile ordering, and fallback name", async () => {
    const first = vi.fn().mockResolvedValue(null);
    const bind = vi.fn().mockReturnValue({ first });
    const prepare = vi.fn().mockReturnValue({ bind });
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const ensure = vi.fn().mockResolvedValue(undefined);
    const response = await handleAccountDisplayNameRoute(new Request(url()), { DB: { prepare } }, url(), json, auth, ensure);
    expect(ensure).toHaveBeenCalledOnce();
    expect(prepare).toHaveBeenCalledWith("SELECT display_name, name_change_count FROM member_profiles WHERE user_id=?");
    expect(bind).toHaveBeenCalledWith("u1");
    expect(await response?.json()).toEqual({ displayName: "Fallback Name", nameChangesUsed: 0, nameChangesRemaining: 2, canChangeName: true });
  });

  it("preserves name validation and avoids writes for invalid names", async () => {
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const ensure = vi.fn();
    const prepare = vi.fn();
    const request = new Request(url(), { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ displayName: " A " }) });
    const response = await handleAccountDisplayNameRoute(request, { DB: { prepare } }, url(), json, auth, ensure);
    expect(response?.status).toBe(400);
    expect(await response?.json()).toEqual({ error: "invalid_display_name", message: "Name must be 2–40 characters." });
    expect(prepare).not.toHaveBeenCalled();
  });

  it("preserves two-statement D1 batch, normalization, and usage response", async () => {
    const run = vi.fn().mockResolvedValue({});
    const bind = vi.fn().mockReturnValue({ run });
    const first = vi.fn().mockResolvedValue({ name_change_count: 1 });
    const selectBind = vi.fn().mockReturnValue({ first });
    const prepare = vi.fn((sql: string) => sql.startsWith("SELECT") ? { bind: selectBind } : { bind });
    const batch = vi.fn().mockResolvedValue([{ meta: { changes: 1 } }, { meta: { changes: 1 } }]);
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const ensure = vi.fn().mockResolvedValue(undefined);
    const request = new Request(url(), { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ displayName: "  Furkan   Resident " }) });
    const response = await handleAccountDisplayNameRoute(request, { DB: { prepare, batch } }, url(), json, auth, ensure);
    expect(prepare).toHaveBeenCalledTimes(3);
    expect(batch).toHaveBeenCalledOnce();
    expect(batch.mock.calls[0][0]).toHaveLength(2);
    expect(bind).toHaveBeenNthCalledWith(1, "Furkan Resident", "u1");
    expect(bind).toHaveBeenNthCalledWith(2, "Furkan Resident", "u1", "u1", "Furkan Resident");
    expect(selectBind).toHaveBeenCalledWith("u1");
    expect(await response?.json()).toEqual({ displayName: "Furkan Resident", nameChangesUsed: 1, nameChangesRemaining: 1, canChangeName: true, updated: true });
  });

  it("preserves exhausted name-change conflict", async () => {
    const prepare = vi.fn().mockReturnValue({ bind: vi.fn().mockReturnValue({}) });
    const batch = vi.fn().mockResolvedValue([{ meta: { changes: 0 } }, { meta: { changes: 0 } }]);
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const ensure = vi.fn().mockResolvedValue(undefined);
    const request = new Request(url(), { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ displayName: "New Name" }) });
    const response = await handleAccountDisplayNameRoute(request, { DB: { prepare, batch } }, url(), json, auth, ensure);
    expect(response?.status).toBe(409);
    expect(await response?.json()).toEqual({ error: "name_change_limit_reached", message: "You have used both display-name changes." });
    expect(prepare).toHaveBeenCalledTimes(2);
  });

  it("preserves malformed JSON response", async () => {
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const ensure = vi.fn().mockResolvedValue(undefined);
    const request = new Request(url(), { method: "PATCH", body: "{" });
    const response = await handleAccountDisplayNameRoute(request, { DB: { prepare: vi.fn() } }, url(), json, auth, ensure);
    expect(response?.status).toBe(400);
    expect(await response?.json()).toEqual({ error: "invalid_request" });
  });
});
