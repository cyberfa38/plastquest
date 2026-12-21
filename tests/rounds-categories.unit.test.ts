import { describe, expect, it, vi } from "vitest";
import { handleRoundsCategoriesRoute } from "../worker/routes/rounds-categories";

describe("PLAST Rounds categories route", () => {
  it("does not claim unrelated paths or methods", async () => {
    const prepare = vi.fn().mockReturnValue({ all: vi.fn() });
    const json = vi.fn((body: unknown) => Response.json(body));
    const env = { DB: { prepare } };
    const pathUrl = new URL("https://app.test/api/rounds/members");
    const methodUrl = new URL("https://app.test/api/rounds/categories");
    expect(await handleRoundsCategoriesRoute(new Request(pathUrl), env, pathUrl, json)).toBeNull();
    expect(await handleRoundsCategoriesRoute(new Request(methodUrl, { method: "POST" }), env, methodUrl, json)).toBeNull();
    expect(prepare).not.toHaveBeenCalled();
    expect(json).not.toHaveBeenCalled();
  });

  it("preserves the existing query and response shape", async () => {
    const categories = [{ id: "hand", slug: "hand-surgery", label: "Hand Surgery", curriculumDomainId: "hand" }];
    const all = vi.fn().mockResolvedValue({ results: categories });
    const prepare = vi.fn().mockReturnValue({ all });
    const json = vi.fn((body: unknown) => Response.json(body));
    const env = { DB: { prepare } };
    const url = new URL("https://app.test/api/rounds/categories");
    const response = await handleRoundsCategoriesRoute(new Request(url), env, url, json);
    expect(prepare).toHaveBeenCalledOnce();
    expect(prepare).toHaveBeenCalledWith("SELECT id,slug,label,curriculum_domain_id AS curriculumDomainId FROM specialty_categories WHERE is_active=1 ORDER BY sort_order,label");
    expect(all).toHaveBeenCalledOnce();
    expect(response?.status).toBe(200);
    expect(await response?.json()).toEqual({ categories });
    expect(json).toHaveBeenCalledWith({ categories });
  });

  it("preserves an empty category list when results are absent", async () => {
    const all = vi.fn().mockResolvedValue({ results: null });
    const prepare = vi.fn().mockReturnValue({ all });
    const json = vi.fn((body: unknown) => Response.json(body));
    const env = { DB: { prepare } };
    const url = new URL("https://app.test/api/rounds/categories");
    const response = await handleRoundsCategoriesRoute(new Request(url), env, url, json);
    expect(await response?.json()).toEqual({ categories: [] });
  });
});
