import { describe, expect, it, vi } from "vitest";
import { handleInstitutionSuggestionRoute } from "../worker/routes/institution-suggestion";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const user = { id: "viewer-1" };
const path = (value: string) => new URL("https://app.test" + value);
const request = (value: string, body?: unknown, method = "POST", raw = false) => new Request(path(value), {
  method,
  headers: body === undefined ? undefined : { "content-type": "application/json" },
  body: body === undefined ? undefined : raw ? String(body) : JSON.stringify(body),
});

describe("institution suggestion route", () => {
  it("ignores unrelated paths and unsupported methods without D1 access", async () => {
    const prepare = vi.fn();
    const env = { DB: { prepare } };
    expect(await handleInstitutionSuggestionRoute(request("/api/institutions/other", {}), env, path("/api/institutions/other"), user, json)).toBeNull();
    expect(await handleInstitutionSuggestionRoute(request("/api/institutions/suggest", undefined, "GET"), env, path("/api/institutions/suggest"), user, json)).toBeNull();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("rejects malformed JSON and invalid values before D1 access", async () => {
    const prepare = vi.fn();
    const env = { DB: { prepare } };
    const malformed = await handleInstitutionSuggestionRoute(request("/api/institutions/suggest", "{", "POST", true), env, path("/api/institutions/suggest"), user, json);
    expect(malformed?.status).toBe(400);
    expect(await malformed?.json()).toEqual({ error: "invalid_json" });

    for (const body of [
      { type: "other", name: "Valid name" },
      { type: "hospital", name: "ab" },
      { type: "university", name: "x".repeat(181) },
      { type: "clinic", name: 123 },
    ]) {
      const response = await handleInstitutionSuggestionRoute(request("/api/institutions/suggest", body), env, path("/api/institutions/suggest"), user, json);
      expect(response?.status).toBe(400);
      expect(await response?.json()).toEqual({ error: "invalid_institution_suggestion" });
    }
    expect(prepare).not.toHaveBeenCalled();
  });

  it("returns duplicate without inserting when an identical pending suggestion exists", async () => {
    const first = vi.fn().mockResolvedValue({ id: "existing-id" });
    const run = vi.fn();
    const prepare = vi.fn(() => ({ bind: vi.fn(() => ({ first, run })) }));
    const response = await handleInstitutionSuggestionRoute(
      request("/api/institutions/suggest", { type: "hospital", name: "  Example   Hospital " }),
      { DB: { prepare } }, path("/api/institutions/suggest"), user, json,
    );
    expect(prepare).toHaveBeenCalledOnce();
    expect(prepare).toHaveBeenCalledWith("SELECT id FROM institution_suggestions WHERE suggested_by=? AND institution_type=? AND lower(institution_name)=lower(?) AND status='pending' LIMIT 1");
    expect(await response?.json()).toEqual({ suggested: true, duplicate: true });
    expect(run).not.toHaveBeenCalled();
  });

  it("inserts one normalized suggestion with the original SQL and bindings", async () => {
    const first = vi.fn().mockResolvedValue(null);
    const run = vi.fn().mockResolvedValue({});
    const bind = vi.fn()
      .mockReturnValueOnce({ first })
      .mockReturnValueOnce({ run });
    const prepare = vi.fn()
      .mockReturnValueOnce({ bind })
      .mockReturnValueOnce({ bind });
    const response = await handleInstitutionSuggestionRoute(
      request("/api/institutions/suggest", {
        type: "university",
        name: "  Example   Medical   University ",
        countryName: "  Türkiye  ",
        countryCode: " tr ",
      }),
      { DB: { prepare } }, path("/api/institutions/suggest"), user, json,
    );

    expect(prepare.mock.calls.map(call => call[0])).toEqual([
      "SELECT id FROM institution_suggestions WHERE suggested_by=? AND institution_type=? AND lower(institution_name)=lower(?) AND status='pending' LIMIT 1",
      "INSERT INTO institution_suggestions(id,suggested_by,institution_type,country_name,country_code,institution_name) VALUES(?,?,?,?,?,?)",
    ]);
    expect(bind).toHaveBeenNthCalledWith(1, "viewer-1", "university", "Example Medical University");
    const insertArgs = bind.mock.calls[1];
    expect(insertArgs).toHaveLength(6);
    expect(insertArgs[1]).toBe("viewer-1");
    expect(insertArgs[2]).toBe("university");
    expect(insertArgs[3]).toBe("Türkiye");
    expect(insertArgs[4]).toBe("TR");
    expect(insertArgs[5]).toBe("Example Medical University");
    expect(run).toHaveBeenCalledOnce();
    expect(response?.status).toBe(201);
    const payload = await response?.json();
    expect(payload).toMatchObject({ suggested: true });
    expect(typeof (payload as any).suggestionId).toBe("string");
  });

  it("normalizes an invalid country code to null and an empty country name to null", async () => {
    const first = vi.fn().mockResolvedValue(null);
    const run = vi.fn().mockResolvedValue({});
    const bind = vi.fn().mockReturnValueOnce({ first }).mockReturnValueOnce({ run });
    const prepare = vi.fn(() => ({ bind }));
    await handleInstitutionSuggestionRoute(
      request("/api/institutions/suggest", { type: "research", name: "Research Center", countryName: " ", countryCode: "USA" }),
      { DB: { prepare } }, path("/api/institutions/suggest"), user, json,
    );
    expect(bind.mock.calls[1][3]).toBeNull();
    expect(bind.mock.calls[1][4]).toBeNull();
  });
});
