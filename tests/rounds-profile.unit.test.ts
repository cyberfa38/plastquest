import { describe, expect, it, vi } from "vitest";
import { handleRoundsProfileRoute } from "../worker/routes/rounds-profile";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const url = () => new URL("https://app.test/api/rounds/profile");
const user = { id: "u1", email: "surgeon@example.test" };
const isRecord = (value: unknown): value is Record<string, unknown> => !!value && typeof value === "object" && !Array.isArray(value);
const patientWarnings = (_values: string[]) => [];
const contentWarnings = (_env: any, _values: string[]) => [];
const normalize = (value: unknown) => typeof value === "string" && /^[a-z0-9_]{3,24}$/i.test(value.trim()) ? value.trim().toLowerCase() : "";

describe("rounds profile route", () => {
  it("ignores unrelated paths and methods", async () => {
    const auth = vi.fn(), prepare = vi.fn(), ensure = vi.fn();
    expect(await handleRoundsProfileRoute(new Request("https://app.test/api/rounds/members"), { DB: { prepare } }, new URL("https://app.test/api/rounds/members"), json, auth, ensure, normalize, patientWarnings, contentWarnings, isRecord)).toBeNull();
    expect(await handleRoundsProfileRoute(new Request(url(), { method: "POST" }), { DB: { prepare } }, url(), json, auth, ensure, normalize, patientWarnings, contentWarnings, isRecord)).toBeNull();
    expect(auth).not.toHaveBeenCalled();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("preserves authentication denial and avoids profile/database work", async () => {
    const denied = Response.json({ error: "unauthorized" }, { status: 401 });
    const auth = vi.fn().mockResolvedValue({ ok: false, response: denied });
    const ensure = vi.fn(), prepare = vi.fn();
    const response = await handleRoundsProfileRoute(new Request(url()), { DB: { prepare } }, url(), json, auth, ensure, normalize, patientWarnings, contentWarnings, isRecord);
    expect(response).toBe(denied);
    expect(ensure).not.toHaveBeenCalled();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("returns database-not-configured after authentication", async () => {
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const ensure = vi.fn();
    const response = await handleRoundsProfileRoute(new Request(url()), {}, url(), json, auth, ensure, normalize, patientWarnings, contentWarnings, isRecord);
    expect(response?.status).toBe(503);
    expect(await response?.json()).toEqual({ error: "database_not_configured" });
    expect(ensure).not.toHaveBeenCalled();
  });

  it("preserves GET query, ensure ordering, and admin detection", async () => {
    const profile = { userId: "u1", handle: "surgeon" };
    const first = vi.fn().mockResolvedValue(profile);
    const bind = vi.fn().mockReturnValue({ first });
    const prepare = vi.fn().mockReturnValue({ bind });
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const ensure = vi.fn().mockResolvedValue({});
    const response = await handleRoundsProfileRoute(new Request(url()), { DB: { prepare }, TRANSLATION_METRICS_ADMIN_EMAILS: "admin@example.test, SURGEON@example.test" }, url(), json, auth, ensure, normalize, patientWarnings, contentWarnings, isRecord);
    expect(ensure).toHaveBeenCalledWith({ DB: { prepare }, TRANSLATION_METRICS_ADMIN_EMAILS: "admin@example.test, SURGEON@example.test" }, user);
    expect(prepare).toHaveBeenCalledWith(expect.stringContaining("FROM social_profiles sp"));
    expect(bind).toHaveBeenCalledWith("u1");
    expect(await response?.json()).toEqual({ profile: { ...profile, isAdmin: true } });
  });

  it("rejects malformed JSON and invalid handles without writes", async () => {
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const ensure = vi.fn().mockResolvedValue({});
    const prepare = vi.fn();
    const malformed = await handleRoundsProfileRoute(new Request(url(), { method: "PUT", body: "{" }), { DB: { prepare } }, url(), json, auth, ensure, normalize, patientWarnings, contentWarnings, isRecord);
    expect(malformed?.status).toBe(400);
    expect(await malformed?.json()).toEqual({ error: "invalid_json" });
    const invalid = await handleRoundsProfileRoute(new Request(url(), { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ handle: "x" }) }), { DB: { prepare } }, url(), json, auth, ensure, normalize, patientWarnings, contentWarnings, isRecord);
    expect(invalid?.status).toBe(400);
    expect(await invalid?.json()).toEqual({ error: "invalid_handle", message: "Use 3–24 letters, numbers or underscores." });
    expect(prepare).not.toHaveBeenCalled();
  });

  it("preserves privacy/content validation and specialty lookup", async () => {
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const ensure = vi.fn().mockResolvedValue({});
    const prepare = vi.fn().mockReturnValue({ bind: vi.fn().mockReturnValue({ first: vi.fn().mockResolvedValue({}) }) });
    const body = { handle: "surgeon_1", bio: "bio", specialtyCategoryId: "hand" };
    const request = () => new Request(url(), { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    const privacy = await handleRoundsProfileRoute(request(), { DB: { prepare } }, url(), json, auth, ensure, normalize, (_values) => ["identifier"], contentWarnings, isRecord);
    expect(privacy?.status).toBe(422);
    expect(await privacy?.json()).toEqual({ error: "possible_patient_identifiers" });
    const content = await handleRoundsProfileRoute(request(), { DB: { prepare } }, url(), json, auth, ensure, normalize, patientWarnings, (_env, _values) => ["blocked"], isRecord);
    expect(content?.status).toBe(422);
    expect(await content?.json()).toEqual({ error: "content_not_allowed", message: "Please remove abusive or spam content from your profile." });
  });

  it("preserves profile normalization, D1 batch and response", async () => {
    const updateBind = vi.fn().mockReturnValue({});
    const selectFirst = vi.fn().mockResolvedValue({ handle: "surgeon_1", bio: "hello", countryCode: "TR", seniority: "resident", specialtyCategoryId: "hand" });
    const selectBind = vi.fn().mockReturnValue({ first: selectFirst });
    const prepare = vi.fn((sql: string) => sql.startsWith("UPDATE") ? { bind: updateBind } : { bind: selectBind });
    const batch = vi.fn().mockResolvedValue([]);
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const ensure = vi.fn().mockResolvedValue({});
    const env = { DB: { prepare, batch } };
    const request = new Request(url(), { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ handle: "Surgeon_1", bio: "  hello  ", countryCode: "tr", seniority: "resident", specialtyCategoryId: "hand" }) });
    const response = await handleRoundsProfileRoute(request, env, url(), json, auth, ensure, normalize, patientWarnings, contentWarnings, isRecord);
    expect(prepare).toHaveBeenCalledTimes(3);
    expect(prepare).toHaveBeenNthCalledWith(1, "SELECT 1 FROM specialty_categories WHERE id=? AND is_active=1");
    expect(batch).toHaveBeenCalledOnce();
    expect(batch.mock.calls[0][0]).toHaveLength(1);
    expect(updateBind).toHaveBeenCalledWith("surgeon_1", "hello", "TR", "resident", "hand", "u1");
    expect(selectBind).toHaveBeenCalledWith("u1");
    expect(await response?.json()).toEqual({ updated: true, profile: { handle: "surgeon_1", bio: "hello", countryCode: "TR", seniority: "resident", specialtyCategoryId: "hand" } });
  });

  it("maps unique handle conflicts to handle_unavailable", async () => {
    const auth = vi.fn().mockResolvedValue({ ok: true, user });
    const ensure = vi.fn().mockResolvedValue({});
    const prepare = vi.fn().mockReturnValue({ bind: vi.fn().mockReturnValue({}) });
    const batch = vi.fn().mockRejectedValue(new Error("UNIQUE constraint failed: social_profiles.handle"));
    const request = new Request(url(), { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ handle: "surgeon_1" }) });
    const response = await handleRoundsProfileRoute(request, { DB: { prepare, batch } }, url(), json, auth, ensure, normalize, patientWarnings, contentWarnings, isRecord);
    expect(response?.status).toBe(409);
    expect(await response?.json()).toEqual({ error: "handle_unavailable" });
  });
});
