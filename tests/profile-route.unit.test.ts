import { describe, expect, it, vi } from "vitest";
import { handleProfileRoute } from "../worker/routes/profile";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const makeUrl = (path = "/api/me") => new URL(`https://app.test${path}`);
const user = { id: "u1", name: "Original Name", email: "u1@example.test" };

describe("profile route", () => {
  it("ignores unrelated paths without authentication or database access", async () => {
    const requireSession = vi.fn();
    const ensureProfile = vi.fn();
    const response = await handleProfileRoute(new Request(makeUrl("/api/profile/extra")), {}, makeUrl("/api/profile/extra"), {
      requireSession, ensureProfile, json,
    });
    expect(response).toBeNull();
    expect(requireSession).not.toHaveBeenCalled();
    expect(ensureProfile).not.toHaveBeenCalled();
  });

  it("preserves method validation for both profile paths", async () => {
    const requireSession = vi.fn();
    const ensureProfile = vi.fn();
    for (const path of ["/api/me", "/api/profile"]) {
      const url = makeUrl(path);
      const response = await handleProfileRoute(new Request(url, { method: "DELETE" }), {}, url, {
        requireSession, ensureProfile, json,
      });
      expect(response?.status).toBe(405);
      expect(await response?.json()).toEqual({ error: "method_not_allowed" });
    }
    expect(requireSession).not.toHaveBeenCalled();
  });

  it("returns the original authentication failure response", async () => {
    const denied = Response.json({ error: "unauthorized" }, { status: 401 });
    const requireSession = vi.fn().mockResolvedValue({ ok: false as const, response: denied });
    const ensureProfile = vi.fn();
    const url = makeUrl();
    const response = await handleProfileRoute(new Request(url), {}, url, { requireSession, ensureProfile, json });
    expect(response).toBe(denied);
    expect(ensureProfile).not.toHaveBeenCalled();
  });

  it("preserves GET /api/me profile initialization, query, and response mapping", async () => {
    const first = vi.fn().mockResolvedValue({ user_id: "u1", display_name: "Test", role: "member" });
    const bind = vi.fn().mockReturnValue({ first });
    const prepare = vi.fn().mockReturnValue({ bind });
    const requireSession = vi.fn().mockResolvedValue({ ok: true as const, user });
    const ensureProfile = vi.fn().mockResolvedValue(undefined);
    const url = makeUrl("/api/me");
    const response = await handleProfileRoute(new Request(url), { DB: { prepare, batch: vi.fn() } }, url, {
      requireSession, ensureProfile, json,
    });
    expect(ensureProfile).toHaveBeenCalledOnce();
    expect(prepare).toHaveBeenCalledWith("SELECT user_id, display_name, role, created_at, updated_at FROM member_profiles WHERE user_id = ?");
    expect(bind).toHaveBeenCalledWith("u1");
    expect(await response?.json()).toEqual({
      user: { id: "u1", name: "Original Name", email: "u1@example.test" },
      profile: { user_id: "u1", display_name: "Test", role: "member" },
    });
  });

  it("does not update the name for POST /api/me, matching the existing route behavior", async () => {
    const first = vi.fn().mockResolvedValue(null);
    const bind = vi.fn().mockReturnValue({ first });
    const prepare = vi.fn().mockReturnValue({ bind });
    const batch = vi.fn();
    const requireSession = vi.fn().mockResolvedValue({ ok: true as const, user });
    const ensureProfile = vi.fn().mockResolvedValue(undefined);
    const url = makeUrl("/api/me");
    const response = await handleProfileRoute(new Request(url, { method: "POST", body: JSON.stringify({ displayName: "Changed Name" }) }), {
      DB: { prepare, batch },
    }, url, { requireSession, ensureProfile, json });
    expect(batch).not.toHaveBeenCalled();
    expect(await response?.json()).toEqual({
      user: { id: "u1", name: "Original Name", email: "u1@example.test" },
      profile: null,
    });
  });

  it("preserves the database-not-configured response for POST /api/profile", async () => {
    const requireSession = vi.fn().mockResolvedValue({ ok: true as const, user });
    const ensureProfile = vi.fn();
    const url = makeUrl("/api/profile");
    const response = await handleProfileRoute(new Request(url, { method: "POST", body: JSON.stringify({ displayName: "New Name" }) }), {}, url, {
      requireSession, ensureProfile, json,
    });
    expect(response?.status).toBe(503);
    expect(await response?.json()).toEqual({ error: "database_not_configured" });
    expect(ensureProfile).not.toHaveBeenCalled();
  });

  it("preserves malformed JSON and display-name validation", async () => {
    const requireSession = vi.fn().mockResolvedValue({ ok: true as const, user });
    const ensureProfile = vi.fn();
    const url = makeUrl("/api/profile");
    const malformed = await handleProfileRoute(new Request(url, { method: "POST", body: "{" }), {
      DB: { prepare: vi.fn(), batch: vi.fn() },
    }, url, { requireSession, ensureProfile, json });
    expect(malformed?.status).toBe(400);
    expect(await malformed?.json()).toEqual({ error: "invalid_json" });

    const invalid = await handleProfileRoute(new Request(url, {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ displayName: " A " }),
    }), { DB: { prepare: vi.fn(), batch: vi.fn() } }, url, { requireSession, ensureProfile, json });
    expect(invalid?.status).toBe(400);
    expect(await invalid?.json()).toEqual({ error: "invalid_display_name", message: "Name must be 2–40 characters." });
  });

  it("preserves name normalization, two-statement batch order, and updated response", async () => {
    const bind = vi.fn().mockReturnValue({});
    const prepare = vi.fn().mockReturnValue({ bind });
    const batch = vi.fn().mockResolvedValue([{ meta: { changes: 1 } }, { meta: { changes: 1 } }]);
    const first = vi.fn().mockResolvedValue({ user_id: "u1", display_name: "New Name" });
    const selectBind = vi.fn().mockReturnValue({ first });
    prepare.mockImplementation((sql: string) => sql.startsWith("SELECT") ? { bind: selectBind } : { bind });
    const requireSession = vi.fn().mockResolvedValue({ ok: true as const, user });
    const ensureProfile = vi.fn().mockResolvedValue(undefined);
    const url = makeUrl("/api/profile");
    const response = await handleProfileRoute(new Request(url, {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ displayName: "  New   Name " }),
    }), { DB: { prepare, batch } }, url, { requireSession, ensureProfile, json });
    expect(ensureProfile).toHaveBeenCalledTimes(2);
    expect(batch).toHaveBeenCalledOnce();
    expect(batch.mock.calls[0][0]).toHaveLength(2);
    expect(bind).toHaveBeenNthCalledWith(1, "New Name", "u1");
    expect(bind).toHaveBeenNthCalledWith(2, "New Name", "u1", "u1", "New Name");
    expect(selectBind).toHaveBeenCalledWith("u1");
    expect(await response?.json()).toEqual({
      user: { id: "u1", name: "New Name", email: "u1@example.test" },
      profile: { user_id: "u1", display_name: "New Name" },
    });
  });

  it("preserves the exhausted name-change conflict", async () => {
    const prepare = vi.fn().mockReturnValue({ bind: vi.fn().mockReturnValue({}) });
    const batch = vi.fn().mockResolvedValue([{ meta: { changes: 0 } }, { meta: { changes: 0 } }]);
    const requireSession = vi.fn().mockResolvedValue({ ok: true as const, user });
    const ensureProfile = vi.fn().mockResolvedValue(undefined);
    const url = makeUrl("/api/profile");
    const response = await handleProfileRoute(new Request(url, {
      method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ displayName: "New Name" }),
    }), { DB: { prepare, batch } }, url, { requireSession, ensureProfile, json });
    expect(response?.status).toBe(409);
    expect(await response?.json()).toEqual({ error: "name_change_limit_reached", message: "You have used both display-name changes." });
    expect(prepare).toHaveBeenCalledTimes(2);
    expect(ensureProfile).toHaveBeenCalledOnce();
  });
});
