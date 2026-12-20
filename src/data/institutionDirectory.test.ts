import { afterEach, describe, expect, it, vi } from "vitest";
import { searchInstitutionDirectory } from "../../worker/institution-directory";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("D1-free institution directory", () => {
  it("finds Turkish universities from the versioned static catalogue", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => ({
      ok: true,
      json: async () => ({ items: [] })
    })));
    const rows = await searchInstitutionDirectory("Mer", "university", "TR");
    expect(rows.some(row => row.name === "Mersin Üniversitesi")).toBe(true);
    expect(rows.every(row => row.countryCode === "TR" && row.type === "university")).toBe(true);
  });

  it("ranks Cerrahpaşa aliases and diacritic-free queries", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => ({
      ok: true,
      json: async () => ({ items: [] })
    })));
    const rows = await searchInstitutionDirectory("Cerrahpasa", "university", "TR");
    expect(rows[0]?.name).toContain("Cerrahpaşa");
  });

  it("keeps hospital and university categories separate", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => ({
      ok: true,
      json: async () => ({ items: [] })
    })));
    const rows = await searchInstitutionDirectory("Mersin", "hospital", "TR");
    expect(rows.length).toBeGreaterThan(0);
    expect(rows.every(row => row.type === "hospital")).toBe(true);
  });

  it("rejects malformed country codes and short queries without provider calls", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    expect(await searchInstitutionDirectory("A", "hospital", "TR")).toEqual([]);
    expect(await searchInstitutionDirectory("Mersin", "hospital", "TUR")).toEqual([]);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
