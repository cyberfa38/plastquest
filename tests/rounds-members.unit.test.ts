import { describe, expect, it, vi } from "vitest";
import { handleRoundsMembersRoute } from "../worker/routes/rounds-members";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const url = (query = "") => new URL("https://app.test/api/rounds/members" + query);
const user = { id: "viewer-1" };
const request = (target = url()) => new Request(target);

describe("rounds members route", () => {
  it("ignores unrelated paths and unsupported methods", async () => {
    const auth = vi.fn(), prepare = vi.fn();
    const env = { DB: { prepare } };
    expect(await handleRoundsMembersRoute(request(new URL("https://app.test/api/rounds/bookmarks")), env, url("/api/rounds/bookmarks"), json, auth)).toBeNull();
    expect(await handleRoundsMembersRoute(new Request(url(), { method: "POST" }), env, url(), json, auth)).toBeNull();
    expect(auth).not.toHaveBeenCalled();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("returns authentication denial without database work", async () => {
    const denied = Response.json({ error: "unauthorized" }, { status: 401 });
    const auth = vi.fn().mockResolvedValue({ ok: false, response: denied });
    const prepare = vi.fn();
    const response = await handleRoundsMembersRoute(request(), { DB: { prepare } }, url(), json, auth);
    expect(response).toBe(denied);
    expect(prepare).not.toHaveBeenCalled();
  });

  it("preserves database-not-configured response after authentication", async () => {
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const response = await handleRoundsMembersRoute(request(), {}, url(), json, auth);
    expect(response?.status).toBe(503);
    expect(await response?.json()).toEqual({ error: "database_not_configured" });
  });

  it("preserves default filters, ordering, and parameter binding", async () => {
    const rows = [{ userId: "member-1", handle: "surgeon" }];
    const all = vi.fn().mockResolvedValue({ results: rows });
    const bind = vi.fn().mockReturnValue({ all });
    const prepare = vi.fn().mockReturnValue({ bind });
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const response = await handleRoundsMembersRoute(request(), { DB: { prepare } }, url(), json, auth);
    expect(prepare).toHaveBeenCalledOnce();
    expect(prepare.mock.calls[0][0]).toContain("FROM social_profiles sp");
    expect(prepare.mock.calls[0][0]).toContain("sp.account_status='active'");
    expect(prepare.mock.calls[0][0]).toContain("ORDER BY followerCount DESC,sp.handle COLLATE NOCASE LIMIT ?");
    expect(bind).toHaveBeenCalledWith("viewer-1", "viewer-1", "viewer-1", "viewer-1", "viewer-1", "viewer-1", 30);
    expect(await response?.json()).toEqual({ members: rows });
  });

  it("preserves query, specialty, country normalization and limit cap", async () => {
    const all = vi.fn().mockResolvedValue({ results: [] });
    const bind = vi.fn().mockReturnValue({ all });
    const prepare = vi.fn().mockReturnValue({ bind });
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const target = url("?q=%20SURGEON%20&specialty=hand&country=us&limit=999");
    await handleRoundsMembersRoute(request(target), { DB: { prepare } }, target, json, auth);
    expect(prepare.mock.calls[0][0]).toContain("lower(sp.handle) LIKE ?");
    expect(prepare.mock.calls[0][0]).toContain("sp.specialty_category_id=?");
    expect(prepare.mock.calls[0][0]).toContain("sp.country_code=?");
    expect(bind).toHaveBeenCalledWith(
      "viewer-1", "viewer-1", "viewer-1", "viewer-1",
      "%surgeon%", "%surgeon%", "%surgeon%", "hand", "US", 50
    );
  });

  it("returns an empty member list when D1 has no results array", async () => {
    const all = vi.fn().mockResolvedValue({});
    const prepare = vi.fn().mockReturnValue({ bind: vi.fn().mockReturnValue({ all }) });
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const response = await handleRoundsMembersRoute(request(), { DB: { prepare } }, url(), json, auth);
    expect(await response?.json()).toEqual({ members: [] });
  });
});
