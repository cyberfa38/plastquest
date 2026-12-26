import { describe, expect, it, vi } from "vitest";
import { handleAdminTranslationCacheRoute } from "../worker/routes/admin-translation-cache";

describe("admin translation cache route", () => {
  const makeDeps = (overrides: Record<string, unknown> = {}) => ({
    requireSession: vi.fn().mockResolvedValue({ ok: true as const, user: { email: " PLASTQUEST-ADMIN@example.test " } }),
    json: vi.fn((body: unknown, status = 200) => Response.json(body, { status })),
    ...overrides,
  });
  const env = { TRANSLATION_METRICS_ADMIN_EMAILS: "plastquest-admin@example.test" };

  it("ignores unrelated paths and methods", async () => {
    const url = new URL("https://app.test/api/admin/translation-cache");
    const deps = makeDeps();
    expect(await handleAdminTranslationCacheRoute(new Request("https://app.test/api/meta"), {}, new URL("https://app.test/api/meta"), deps)).toBeNull();
    expect(await handleAdminTranslationCacheRoute(new Request(url, { method: "POST" }), {}, url, deps)).toBeNull();
    expect(deps.requireSession).not.toHaveBeenCalled();
  });

  it("preserves session failures and denies non-admin users", async () => {
    const url = new URL("https://app.test/api/admin/translation-cache");
    const denied = Response.json({ error: "unauthorized" }, { status: 401 });
    const failed = makeDeps({ requireSession: vi.fn().mockResolvedValue({ ok: false as const, response: denied }) });
    expect(await handleAdminTranslationCacheRoute(new Request(url), env, url, failed)).toBe(denied);
    const nonAdmin = makeDeps({ requireSession: vi.fn().mockResolvedValue({ ok: true as const, user: { email: "member@example.test" } }) });
    const result = await handleAdminTranslationCacheRoute(new Request(url), env, url, nonAdmin);
    expect(result?.status).toBe(403);
    expect(await result?.json()).toEqual({ error: "forbidden" });
  });

  it("returns database_not_configured for an authorized administrator", async () => {
    const url = new URL("https://app.test/api/admin/translation-cache");
    const result = await handleAdminTranslationCacheRoute(new Request(url), env, url, makeDeps());
    expect(result?.status).toBe(503);
    expect(await result?.json()).toEqual({ error: "database_not_configured" });
  });

  it("returns the latest cache, archive and total count", async () => {
    const url = new URL("https://app.test/api/admin/translation-cache");
    const cache = [{ content_id: "lesson-1" }], archived = [{ archive_id: 7 }];
    const all = [vi.fn().mockResolvedValue({ results: cache }), vi.fn().mockResolvedValue({ results: archived })];
    const first = vi.fn().mockResolvedValue({ count: 12 });
    const queries: string[] = [];
    const DB = { prepare: vi.fn((query: string) => { queries.push(query); return { all: all[queries.length - 1], first }; }) };
    const result = await handleAdminTranslationCacheRoute(new Request(url), { ...env, DB }, url, makeDeps());
    expect(await result?.json()).toEqual({ cache, archived, total: 12 });
    expect(queries).toHaveLength(3);
    expect(queries.join("\n")).toContain("translation_cache_archive");
    expect(queries.join("\n")).toContain("COUNT(*)");
  });

  it("archives and clears all cache entries and advances the global generation", async () => {
    const url = new URL("https://app.test/api/admin/translation-cache");
    const statements: string[] = [];
    const DB = {
      prepare: vi.fn((query: string) => { statements.push(query); return { bind: vi.fn().mockReturnThis() }; }),
      batch: vi.fn().mockResolvedValue([{ meta: { changes: 4 } }, {}, {}]),
    };
    const result = await handleAdminTranslationCacheRoute(new Request(url, { method: "DELETE", body: JSON.stringify({ action: "clear_all" }) }), { ...env, DB }, url, makeDeps());
    expect(await result?.json()).toEqual({ archived: true, cleared: 4 });
    expect(DB.batch).toHaveBeenCalledTimes(1);
    expect(statements.join("\n")).toContain("INSERT INTO translation_cache_archive");
    expect(statements.join("\n")).toContain("DELETE FROM translation_cache");
    expect(statements.join("\n")).toContain("cache_scope='*'");
  });

  it("validates a single cache key before archiving and deleting", async () => {
    const url = new URL("https://app.test/api/admin/translation-cache");
    const batch = vi.fn();
    const DB = { prepare: vi.fn((query: string) => ({ bind: vi.fn().mockReturnThis(), query })), batch };
    const invalid = await handleAdminTranslationCacheRoute(new Request(url, { method: "DELETE", body: JSON.stringify({ content_type: "unknown" }) }), { ...env, DB }, url, makeDeps());
    expect(invalid?.status).toBe(400);
    expect(await invalid?.json()).toEqual({ error: "invalid_cache_key" });
    expect(batch).not.toHaveBeenCalled();
    const valid = await handleAdminTranslationCacheRoute(new Request(url, { method: "DELETE", body: JSON.stringify({ content_type: "lesson", content_id: " lesson-1 ", source_hash: " hash ", target_lang: "en", prompt_version: " v1 " }) }), { ...env, DB }, url, makeDeps());
    expect(await valid?.json()).toEqual({ archived: true });
    expect(batch).toHaveBeenCalledTimes(1);
    const bound = DB.prepare.mock.results.map((item: any) => item.value.bind.mock.calls[0]);
    expect(bound).toEqual([["lesson", "lesson-1", "hash", "en", "v1"], ["lesson", "lesson-1", "hash", "en", "v1"], ["lesson:lesson-1:en"]]);
  });

  it("returns invalid_request for malformed JSON", async () => {
    const url = new URL("https://app.test/api/admin/translation-cache");
    const DB = { prepare: vi.fn(), batch: vi.fn() };
    const result = await handleAdminTranslationCacheRoute(new Request(url, { method: "DELETE", body: "{" }), { ...env, DB }, url, makeDeps());
    expect(result?.status).toBe(400);
    expect(await result?.json()).toEqual({ error: "invalid_request" });
  });
});
