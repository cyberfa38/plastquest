import { describe, expect, it, vi } from "vitest";
import { handleMemberProfessionalProfileRoute } from "../worker/routes/member-professional-profile";

const json = (body: unknown, status = 200) => Response.json(body, { status });

describe("member professional profile routes", () => {
  it("ignores unrelated paths and methods", async () => {
    const auth = vi.fn();
    const prepare = vi.fn();
    const env = { DB: { prepare } };
    const url = new URL("https://app.test/api/member/profile");
    expect(await handleMemberProfessionalProfileRoute(new Request(url), env, url, json, auth)).toBeNull();
    const methodUrl = new URL("https://app.test/api/member/professional-profile");
    expect(await handleMemberProfessionalProfileRoute(new Request(methodUrl, { method: "PUT" }), env, methodUrl, json, auth)).toBeNull();
    expect(auth).not.toHaveBeenCalled();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("returns the existing authentication response without D1 access", async () => {
    const denied = Response.json({ error: "unauthorized" }, { status: 401 });
    const auth = vi.fn().mockResolvedValue({ ok: false, response: denied });
    const prepare = vi.fn();
    const url = new URL("https://app.test/api/member/professional-profile");
    const response = await handleMemberProfessionalProfileRoute(new Request(url), { DB: { prepare } }, url, json, auth);
    expect(response).toBe(denied);
    expect(prepare).not.toHaveBeenCalled();
  });

  it("preserves GET query and default profile response", async () => {
    const first = vi.fn().mockResolvedValue(null);
    const bind = vi.fn().mockReturnValue({ first });
    const prepare = vi.fn().mockReturnValue({ bind });
    const auth = vi.fn().mockResolvedValue({ ok: true, user: { id: "u1" } });
    const url = new URL("https://app.test/api/member/professional-profile");
    const response = await handleMemberProfessionalProfileRoute(new Request(url), { DB: { prepare } }, url, json, auth);
    expect(prepare).toHaveBeenCalledWith("SELECT country_name,university_name,current_institution_name,professional_profile_public,show_country,show_university,show_institution FROM member_profiles WHERE user_id=?");
    expect(bind).toHaveBeenCalledWith("u1");
    expect(await response?.json()).toEqual({ profile: { country_name: null, university_name: null, current_institution_name: null, professional_profile_public: 0, show_country: 0, show_university: 0, show_institution: 0 } });
  });

  it("returns an existing profile row unchanged", async () => {
    const profile = { country_name: "Turkey", university_name: "University", current_institution_name: "Hospital", professional_profile_public: 1, show_country: 1, show_university: 0, show_institution: 1 };
    const first = vi.fn().mockResolvedValue(profile);
    const prepare = vi.fn().mockReturnValue({ bind: vi.fn().mockReturnValue({ first }) });
    const auth = vi.fn().mockResolvedValue({ ok: true, user: { id: "u1" } });
    const url = new URL("https://app.test/api/member/professional-profile");
    const response = await handleMemberProfessionalProfileRoute(new Request(url), { DB: { prepare } }, url, json, auth);
    expect(await response?.json()).toEqual({ profile });
  });

  it("validates visibility flags before writing", async () => {
    const auth = vi.fn().mockResolvedValue({ ok: true, user: { id: "u1" } });
    const prepare = vi.fn();
    const url = new URL("https://app.test/api/member/professional-profile");
    const request = new Request(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ countryName: "Turkey" }) });
    const response = await handleMemberProfessionalProfileRoute(request, { DB: { prepare } }, url, json, auth);
    expect(response?.status).toBe(400);
    expect(await response?.json()).toEqual({ error: "invalid_profile_visibility" });
    expect(prepare).not.toHaveBeenCalled();
  });

  it("preserves update SQL, normalization, visibility gating, and one D1 write", async () => {
    const run = vi.fn().mockResolvedValue({});
    const bind = vi.fn().mockReturnValue({ run });
    const prepare = vi.fn().mockReturnValue({ bind });
    const auth = vi.fn().mockResolvedValue({ ok: true, user: { id: "u1" } });
    const url = new URL("https://app.test/api/member/professional-profile");
    const body = { countryName: "  Turkey  ", universityName: "  Example   University ", currentInstitutionName: " Hospital ", professionalProfilePublic: false, showCountry: true, showUniversity: true, showInstitution: true };
    const request = new Request(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
    const response = await handleMemberProfessionalProfileRoute(request, { DB: { prepare } }, url, json, auth);
    expect(prepare).toHaveBeenCalledOnce();
    expect(prepare).toHaveBeenCalledWith("UPDATE member_profiles SET country_name=?,university_name=?,current_institution_name=?,professional_profile_public=?,show_country=?,show_university=?,show_institution=?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?");
    expect(bind).toHaveBeenCalledWith("Turkey", "Example University", "Hospital", 0, 0, 0, 0, "u1");
    expect(run).toHaveBeenCalledOnce();
    expect(await response?.json()).toEqual({ saved: true });
  });

  it("preserves malformed JSON and missing database responses", async () => {
    const auth = vi.fn().mockResolvedValue({ ok: true, user: { id: "u1" } });
    const url = new URL("https://app.test/api/member/professional-profile");
    const malformed = new Request(url, { method: "POST", body: "{" });
    const invalid = await handleMemberProfessionalProfileRoute(malformed, { DB: { prepare: vi.fn() } }, url, json, auth);
    expect(invalid?.status).toBe(400);
    expect(await invalid?.json()).toEqual({ error: "invalid_json" });
    const missingDb = await handleMemberProfessionalProfileRoute(new Request(url, { method: "POST", body: "{}" }), {}, url, json, auth);
    expect(missingDb?.status).toBe(503);
  });
});
