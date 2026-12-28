import { describe, expect, it, vi } from "vitest";
import { handleAdminInstitutionSuggestionsRoute } from "../worker/routes/admin-institution-suggestions";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const path = (value: string) => new URL("https://app.test" + value);
const admin = { id: "admin-1", email: "admin@example.test" };
const session = vi.fn(async () => ({ ok: true, user: admin }));
const isAdmin = (user: { email?: string | null }) => user.email === "admin@example.test";
const isRecord = (value: unknown): value is Record<string, any> => !!value && typeof value === "object" && !Array.isArray(value);

describe("admin institution suggestion routes", () => {
  it("ignores unrelated paths and methods without session or D1 access", async () => {
    const prepare = vi.fn();
    const requireSession = vi.fn();
    const env = { DB: { prepare } };
    expect(await handleAdminInstitutionSuggestionsRoute(new Request(path("/api/institutions/suggest")), env, path("/api/institutions/suggest"), json, requireSession, isRecord, isAdmin)).toBeNull();
    expect(await handleAdminInstitutionSuggestionsRoute(new Request(path("/api/admin/institutions/suggestions"), { method: "DELETE" }), env, path("/api/admin/institutions/suggestions"), json, requireSession, isRecord, isAdmin)).toBeNull();
    expect(requireSession).not.toHaveBeenCalled();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("requires a session and admin privileges before accessing suggestions", async () => {
    const denied = Response.json({ error: "unauthorized" }, { status: 401 });
    const requireSession = vi.fn(async () => ({ ok: false, response: denied }));
    const prepare = vi.fn();
    const url = path("/api/admin/institutions/suggestions");
    const response = await handleAdminInstitutionSuggestionsRoute(new Request(url), { DB: { prepare } }, url, json, requireSession, isRecord, isAdmin);
    expect(response).toBe(denied);
    expect(prepare).not.toHaveBeenCalled();

    const nonAdmin = vi.fn(async () => ({ ok: true, user: { id: "user-1", email: "user@example.test" } }));
    const forbidden = await handleAdminInstitutionSuggestionsRoute(new Request(url), { DB: { prepare } }, url, json, nonAdmin, isRecord, isAdmin);
    expect(forbidden?.status).toBe(403);
    expect(await forbidden?.json()).toEqual({ error: "forbidden" });
    expect(prepare).not.toHaveBeenCalled();
  });

  it("lists pending suggestions by default and supports all statuses", async () => {
    const all = vi.fn().mockResolvedValue({ results: [{ id: "suggestion-1" }] });
    const bind = vi.fn().mockReturnValue({ all });
    const prepare = vi.fn().mockReturnValue({ bind });
    const url = path("/api/admin/institutions/suggestions");
    const response = await handleAdminInstitutionSuggestionsRoute(new Request(url), { DB: { prepare } }, url, json, session, isRecord, isAdmin);
    expect(bind).toHaveBeenCalledWith("pending", "pending");
    expect(await response?.json()).toEqual({ suggestions: [{ id: "suggestion-1" }] });

    const allUrl = path("/api/admin/institutions/suggestions?status=all");
    await handleAdminInstitutionSuggestionsRoute(new Request(allUrl), { DB: { prepare } }, allUrl, json, session, isRecord, isAdmin);
    expect(bind).toHaveBeenLastCalledWith("all", "all");
  });

  it("rejects malformed JSON and invalid actions before looking up a suggestion", async () => {
    const prepare = vi.fn();
    const url = path("/api/admin/institutions/suggestions");
    const malformed = await handleAdminInstitutionSuggestionsRoute(new Request(url, { method: "POST", body: "{" }), { DB: { prepare } }, url, json, session, isRecord, isAdmin);
    expect(malformed?.status).toBe(400);
    expect(await malformed?.json()).toEqual({ error: "invalid_json" });
    const invalid = await handleAdminInstitutionSuggestionsRoute(new Request(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: "", action: "approve" }) }), { DB: { prepare } }, url, json, session, isRecord, isAdmin);
    expect(invalid?.status).toBe(400);
    expect(await invalid?.json()).toEqual({ error: "invalid_action" });
    expect(prepare).not.toHaveBeenCalled();
  });

  it("rejects missing suggestions and preserves the reject update", async () => {
    const first = vi.fn().mockResolvedValue(null);
    const prepare = vi.fn().mockReturnValue({ bind: vi.fn().mockReturnValue({ first }) });
    const url = path("/api/admin/institutions/suggestions");
    const missing = await handleAdminInstitutionSuggestionsRoute(new Request(url, { method: "POST", body: JSON.stringify({ id: "missing", action: "approve" }) }), { DB: { prepare } }, url, json, session, isRecord, isAdmin);
    expect(missing?.status).toBe(404);
    expect(await missing?.json()).toEqual({ error: "suggestion_not_found" });

    const run = vi.fn().mockResolvedValue({});
    const bind = vi.fn().mockReturnValue({ run });
    const rejectPrepare = vi.fn().mockReturnValueOnce({ bind: vi.fn().mockReturnValue({ first: vi.fn().mockResolvedValue({ id: "s1" }) }) }).mockReturnValueOnce({ bind });
    const rejected = await handleAdminInstitutionSuggestionsRoute(new Request(url, { method: "POST", body: JSON.stringify({ id: "s1", action: "reject" }) }), { DB: { prepare: rejectPrepare } }, url, json, session, isRecord, isAdmin);
    expect(rejectPrepare).toHaveBeenNthCalledWith(2, "UPDATE institution_suggestions SET status='rejected',reviewed_at=CURRENT_TIMESTAMP WHERE id=? AND status='pending'");
    expect(bind).toHaveBeenCalledWith("s1");
    expect(await rejected?.json()).toEqual({ reviewed: true, status: "rejected" });
  });

  it("approves with the original normalized institution insert and atomic batch", async () => {
    const suggestion = { institution_type: "hospital", country_code: "TR", country_name: "Türkiye", institution_name: "  Example Hospital  " };
    const first = vi.fn().mockResolvedValue(suggestion);
    const bind = vi.fn().mockReturnValue({ first });
    const insertBind = vi.fn().mockReturnValue({});
    const updateBind = vi.fn().mockReturnValue({});
    const prepare = vi.fn()
      .mockReturnValueOnce({ bind })
      .mockReturnValueOnce({ bind: insertBind })
      .mockReturnValueOnce({ bind: updateBind });
    const batch = vi.fn().mockResolvedValue([]);
    const url = path("/api/admin/institutions/suggestions");
    const response = await handleAdminInstitutionSuggestionsRoute(new Request(url, { method: "POST", body: JSON.stringify({ id: "s1", action: "approve" }) }), { DB: { prepare, batch } }, url, json, session, isRecord, isAdmin);
    expect(insertBind).toHaveBeenCalledWith("admin:s1", "hospital", "TR", "Türkiye", "  Example Hospital  ", "example hospital", "s1");
    expect(updateBind).toHaveBeenCalledWith("s1");
    expect(batch).toHaveBeenCalledOnce();
    expect(batch.mock.calls[0][0]).toHaveLength(2);
    expect(await response?.json()).toEqual({ reviewed: true, status: "approved", institutionId: "admin:s1" });
  });
});
