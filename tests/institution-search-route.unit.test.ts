import { describe, expect, it, vi } from "vitest";
import { handleInstitutionSearchRoute } from "../worker/routes/institution-search";

describe("institution search route", () => {
  it("does not claim unrelated paths or methods", async () => {
    const searchInstitutionDirectory = vi.fn();
    const json = vi.fn((body: unknown, status = 200) => Response.json(body, { status }));
    const metaUrl = new URL("https://app.test/api/meta");
    const searchUrl = new URL("https://app.test/api/institutions/search");
    expect(await handleInstitutionSearchRoute(new Request(metaUrl), metaUrl, { searchInstitutionDirectory, json })).toBeNull();
    expect(await handleInstitutionSearchRoute(new Request(searchUrl, { method: "POST" }), searchUrl, { searchInstitutionDirectory, json })).toBeNull();
    expect(searchInstitutionDirectory).not.toHaveBeenCalled();
    expect(json).not.toHaveBeenCalled();
  });

  it("passes the exact query filters to the verified directory and preserves the response", async () => {
    const institutions = [{ id: "ror:123", name: "Example University", source: "ROR" }];
    const searchInstitutionDirectory = vi.fn().mockResolvedValue(institutions);
    const json = vi.fn((body: unknown, status = 200) => Response.json(body, { status }));
    const url = new URL("https://app.test/api/institutions/search?q=Example%20University&type=university&country=GB");

    const response = await handleInstitutionSearchRoute(new Request(url), url, { searchInstitutionDirectory, json });

    expect(searchInstitutionDirectory).toHaveBeenCalledWith("Example University", "university", "GB");
    expect(response?.status).toBe(200);
    expect(await response?.json()).toEqual({ institutions, source: "verified-directory" });
  });

  it("uses empty strings for omitted filters", async () => {
    const searchInstitutionDirectory = vi.fn().mockResolvedValue([]);
    const json = vi.fn((body: unknown, status = 200) => Response.json(body, { status }));
    const url = new URL("https://app.test/api/institutions/search");

    await handleInstitutionSearchRoute(new Request(url), url, { searchInstitutionDirectory, json });

    expect(searchInstitutionDirectory).toHaveBeenCalledWith("", "", "");
  });
});
