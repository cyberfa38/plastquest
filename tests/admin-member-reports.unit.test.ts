import { describe, expect, it, vi } from "vitest";
import { handleAdminMemberReportsRoute } from "../worker/routes/admin-member-reports";

function responseJson(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json" } });
}
function setup(options: { authenticated?: boolean; email?: string | null; allowed?: string; changes?: number; rows?: unknown[] } = {}) {
  const calls: Array<{ sql: string; values: unknown[] }> = [];
  const db = {
    prepare(sql: string) {
      const statement = {
        values: [] as unknown[],
        bind(...values: unknown[]) { this.values = values; return this; },
        async all() { calls.push({ sql, values: this.values }); return { results: options.rows || [] }; },
        async run() { calls.push({ sql, values: this.values }); return { meta: { changes: options.changes ?? 1 } }; },
        async first() { return null; },
      };
      return statement;
    },
  };
  const requireSession = vi.fn(async () => options.authenticated === false
    ? { ok: false as const, response: responseJson({ error: "unauthorized" }, 401) }
    : { ok: true as const, user: { email: options.email ?? "admin@example.com" } });
  const json = (data: unknown, status = 200) => responseJson(data, status);
  const env = { DB: db, TRANSLATION_METRICS_ADMIN_EMAILS: options.allowed ?? "admin@example.com" };
  return { calls, requireSession, json, env };
}

describe("admin member reports route", () => {
  it("returns null for unrelated routes and methods", async () => {
    const s = setup();
    expect(await handleAdminMemberReportsRoute(new Request("https://app.test/api/admin/members"), s.env, new URL("https://app.test/api/admin/members"), s)).toBeNull();
    const url = new URL("https://app.test/api/admin/member-reports");
    expect(await handleAdminMemberReportsRoute(new Request(url), s.env, url, s)).toBeNull();
    expect(s.requireSession).not.toHaveBeenCalled();
  });

  it("preserves authentication and admin allowlist checks", async () => {
    const denied = setup({ authenticated: false });
    const url = new URL("https://app.test/api/admin/member-reports");
    const unauth = await handleAdminMemberReportsRoute(new Request(url), denied.env, url, denied);
    expect(unauth?.status).toBe(401);
    const forbidden = setup({ email: "user@example.com" });
    const forbiddenResponse = await handleAdminMemberReportsRoute(new Request(url), forbidden.env, url, forbidden);
    expect(forbiddenResponse?.status).toBe(403);
    expect(forbidden.calls).toHaveLength(0);
  });

  it("lists reports and binds only supported status filters", async () => {
    const s = setup({ rows: [{ id: "r1", status: "open" }] });
    const url = new URL("https://app.test/api/admin/member-reports?status=open");
    const response = await handleAdminMemberReportsRoute(new Request(url), s.env, url, s);
    expect(response?.status).toBe(200);
    expect(s.calls).toHaveLength(1);
    expect(s.calls[0].sql).toContain("WHERE r.status=?");
    expect(s.calls[0].values).toEqual(["open"]);
    const invalid = new URL("https://app.test/api/admin/member-reports?status=invalid");
    await handleAdminMemberReportsRoute(new Request(invalid), s.env, invalid, s);
    expect(s.calls[1].sql).not.toContain("WHERE r.status=?");
    expect(s.calls[1].values).toEqual([]);
  });

  it("validates report updates and preserves conditional status update", async () => {
    const s = setup();
    const url = new URL("https://app.test/api/admin/member-reports");
    const invalid = await handleAdminMemberReportsRoute(new Request(url, { method: "POST", body: "not-json" }), s.env, url, s);
    expect(invalid?.status).toBe(400);
    const invalidUpdate = await handleAdminMemberReportsRoute(new Request(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: "r1", status: "open" }) }), s.env, url, s);
    expect(invalidUpdate?.status).toBe(400);
    const updated = await handleAdminMemberReportsRoute(new Request(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: "r1", status: "resolved" }) }), s.env, url, s);
    expect(updated?.status).toBe(200);
    expect(s.calls.at(-1)?.sql).toContain("status IN ('open','reviewing')");
    expect(s.calls.at(-1)?.values).toEqual(["resolved", "r1"]);
  });

  it("returns 404 when the report is no longer open or reviewing", async () => {
    const s = setup({ changes: 0 });
    const url = new URL("https://app.test/api/admin/member-reports");
    const response = await handleAdminMemberReportsRoute(new Request(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ id: "r1", status: "dismissed" }) }), s.env, url, s);
    expect(response?.status).toBe(404);
  });
});
