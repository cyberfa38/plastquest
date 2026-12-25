import { describe, expect, it, vi } from "vitest";
import { handleAdminAiMetricsRoute } from "../worker/routes/admin-ai-metrics";

describe("admin AI metrics route", () => {
  const fixedNow = Date.parse("2026-12-25T12:00:00.000Z");
  const makeDependencies = (overrides: Record<string, unknown> = {}) => ({
    requireSession: vi.fn().mockResolvedValue({ ok: true as const, user: { email: " PLASTQUEST-ADMIN@example.test " } }),
    json: vi.fn((body: unknown, status = 200) => Response.json(body, { status })),
    now: vi.fn(() => fixedNow),
    ...overrides,
  });

  it("ignores unrelated paths and methods", async () => {
    const url = new URL("https://app.test/api/admin/ai-metrics");
    const deps = makeDependencies();
    expect(await handleAdminAiMetricsRoute(new Request("https://app.test/api/meta"), {}, new URL("https://app.test/api/meta"), deps)).toBeNull();
    expect(await handleAdminAiMetricsRoute(new Request(url, { method: "POST" }), {}, url, deps)).toBeNull();
    expect(deps.requireSession).not.toHaveBeenCalled();
  });

  it("preserves authentication failures", async () => {
    const url = new URL("https://app.test/api/admin/ai-metrics");
    const response = Response.json({ error: "unauthorized" }, { status: 401 });
    const deps = makeDependencies({ requireSession: vi.fn().mockResolvedValue({ ok: false as const, response }) });
    expect(await handleAdminAiMetricsRoute(new Request(url), {}, url, deps)).toBe(response);
  });

  it("rejects non-admin users before checking database availability", async () => {
    const url = new URL("https://app.test/api/admin/ai-metrics");
    const deps = makeDependencies({ requireSession: vi.fn().mockResolvedValue({ ok: true as const, user: { email: "member@example.test" } }) });
    const result = await handleAdminAiMetricsRoute(new Request(url), { TRANSLATION_METRICS_ADMIN_EMAILS: "plastquest-admin@example.test" }, url, deps);
    expect(result?.status).toBe(403);
    expect(await result?.json()).toEqual({ error: "forbidden" });
  });

  it("returns database_not_configured for an authorized administrator", async () => {
    const url = new URL("https://app.test/api/admin/ai-metrics");
    const result = await handleAdminAiMetricsRoute(new Request(url), { TRANSLATION_METRICS_ADMIN_EMAILS: "plastquest-admin@example.test" }, url, makeDependencies());
    expect(result?.status).toBe(503);
    expect(await result?.json()).toEqual({ error: "database_not_configured" });
  });

  it("preserves all six metric queries and clamps date parameters", async () => {
    const url = new URL("https://app.test/api/admin/ai-metrics?days=120&tzOffsetMinutes=900");
    const statements = Array.from({ length: 6 }, (_, index) => ({ all: vi.fn().mockResolvedValue({ results: [{ index }] }) }));
    const queries: string[] = [];
    const bindings: unknown[][] = [];
    const prepare = vi.fn((query: string) => {
      queries.push(query);
      const statement = statements[queries.length - 1];
      return { bind: vi.fn((...values: unknown[]) => { bindings.push(values); return statement; }) };
    });
    const deps = makeDependencies();
    const result = await handleAdminAiMetricsRoute(
      new Request(url),
      { DB: { prepare }, TRANSLATION_METRICS_ADMIN_EMAILS: "plastquest-admin@example.test" },
      url,
      deps,
    );
    const expectedSince = new Date(fixedNow - 840 * 60000 - 89 * 86400000).toISOString().slice(0, 10);
    expect(queries).toHaveLength(6);
    expect(queries.map(query => query.includes("ai_provider_metrics") || query.includes("audio_transcription_metrics") || query.includes("ai_reliability_metrics_daily"))).toEqual([true, true, true, true, true, true]);
    expect(bindings).toEqual(Array(6).fill([expectedSince]));
    expect(await result?.json()).toEqual({
      days: 90,
      since: expectedSince,
      summary: [{ index: 0 }],
      daily: [{ index: 1 }],
      recentFailures: [{ index: 2 }],
      audioSummary: [{ index: 3 }],
      audioRecent: [{ index: 4 }],
      reliability: [{ index: 5 }],
    });
  });

  it("uses defaults for invalid days and timezone offsets", async () => {
    const url = new URL("https://app.test/api/admin/ai-metrics?days=invalid&tzOffsetMinutes=invalid");
    const statements = Array.from({ length: 6 }, () => ({ all: vi.fn().mockResolvedValue({ results: [] }) }));
    let count = 0;
    const bindings: unknown[][] = [];
    const prepare = vi.fn(() => ({ bind: vi.fn((...values: unknown[]) => { bindings.push(values); return statements[count++]; }) }));
    const result = await handleAdminAiMetricsRoute(
      new Request(url),
      { DB: { prepare }, TRANSLATION_METRICS_ADMIN_EMAILS: "plastquest-admin@example.test" },
      url,
      makeDependencies(),
    );
    const expectedSince = new Date(fixedNow - 13 * 86400000).toISOString().slice(0, 10);
    expect(await result?.json()).toMatchObject({ days: 14, since: expectedSince });
    expect(bindings).toEqual(Array(6).fill([expectedSince]));
  });
});
