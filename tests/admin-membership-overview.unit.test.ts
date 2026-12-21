import { describe, expect, it, vi } from "vitest";
import { handleAdminMembershipOverviewRoute } from "../worker/routes/admin-membership-overview";

function responseJson(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json" } });
}

function setup(options: {
  authenticated?: boolean;
  email?: string | null;
  allowed?: string;
  database?: boolean;
} = {}) {
  const calls: Array<{ sql: string; values: unknown[]; operation: "first" | "all" }> = [];
  const db = {
    prepare(sql: string) {
      const statement = {
        values: [] as unknown[],
        bind(...values: unknown[]) { this.values = values; return this; },
        async first() {
          calls.push({ sql, values: this.values, operation: "first" });
          if (sql.trim() === "SELECT COUNT(*) AS count FROM user") return { count: 42 };
          if (sql.includes("COUNT(*) AS count FROM subscription_events WHERE received_at")) return { count: 7 };
          if (sql.includes("COUNT(*) AS count FROM subscription_events WHERE processed_at")) return { count: 2 };
          if (sql.includes("proNotEntitled") || sql.includes("e.plan='pro'")) return { count: 3 };
          if (sql.includes("SUM(x.amount)")) return { total: 1234 };
          if (sql.includes("MAX(received_at)")) return { latestReceivedAt: "2026-12-21T10:00:00.000Z" };
          return { count: 5 };
        },
        async all() {
          calls.push({ sql, values: this.values, operation: "all" });
          if (sql.includes("GROUP BY plan")) return { results: [{ plan: "free", count: 30 }, { plan: "pro", count: 12 }] };
          if (sql.includes("GROUP BY feature")) return { results: [{ feature: "ai_oral_exam", users: 4, used: 8, reserved: 1 }] };
          if (sql.includes("GROUP BY status")) return { results: [{ status: "active", count: 10 }] };
          if (sql.includes("GROUP BY source")) return { results: [{ source: "revenuecat", count: 10 }] };
          if (sql.includes("GROUP BY event_type")) return { results: [{ event_type: "INITIAL_PURCHASE", count: 4 }] };
          return { results: [] };
        },
      };
      return statement;
    },
  };
  const requireSession = vi.fn(async () => options.authenticated === false
    ? { ok: false as const, response: responseJson({ error: "unauthorized" }, 401) }
    : { ok: true as const, user: { email: options.email ?? "admin@example.com" } });
  const json = (data: unknown, status = 200) => responseJson(data, status);
  const env = {
    ...(options.database === false ? {} : { DB: db }),
    TRANSLATION_METRICS_ADMIN_EMAILS: options.allowed ?? "admin@example.com, second@example.com",
    REVENUECAT_WEBHOOK_SECRET: "webhook-secret",
    REVENUECAT_ENTITLEMENT_ID: "pro",
  };
  return { calls, requireSession, json, env };
}

describe("admin membership overview route", () => {
  it("does not claim unrelated paths or methods", async () => {
    const s = setup();
    const other = new URL("https://app.test/api/admin/members");
    expect(await handleAdminMembershipOverviewRoute(new Request(other), s.env, other, s)).toBeNull();
    const postUrl = new URL("https://app.test/api/admin/membership-overview");
    expect(await handleAdminMembershipOverviewRoute(new Request(postUrl, { method: "POST" }), s.env, postUrl, s)).toBeNull();
    expect(s.requireSession).not.toHaveBeenCalled();
    expect(s.calls).toHaveLength(0);
  });

  it("preserves authentication, normalized admin allowlist and database guards", async () => {
    const url = new URL("https://app.test/api/admin/membership-overview");
    const unauthenticated = setup({ authenticated: false });
    expect((await handleAdminMembershipOverviewRoute(new Request(url), unauthenticated.env, url, unauthenticated))?.status).toBe(401);
    expect(unauthenticated.calls).toHaveLength(0);

    const forbidden = setup({ email: " User@example.com " });
    const denied = await handleAdminMembershipOverviewRoute(new Request(url), forbidden.env, url, forbidden);
    expect(denied?.status).toBe(403);
    expect(forbidden.calls).toHaveLength(0);

    const noDatabase = setup({ database: false });
    const unavailable = await handleAdminMembershipOverviewRoute(new Request(url), noDatabase.env, url, noDatabase);
    expect(unavailable?.status).toBe(503);
  });

  it("preserves the overview response and executes the existing 16 D1 reads only", async () => {
    const s = setup({ email: " ADMIN@example.com " });
    const url = new URL("https://app.test/api/admin/membership-overview");
    const response = await handleAdminMembershipOverviewRoute(new Request(url), s.env, url, s);
    expect(response?.status).toBe(200);
    const body = await response?.json() as any;

    expect(body.name).toBeUndefined();
    expect(body.members).toEqual({ total: 42, free: 30, pro: 12 });
    expect(body.entitlements).toEqual([{ status: "active", count: 10 }]);
    expect(body.sources).toEqual([{ source: "revenuecat", count: 10 }]);
    expect(body.aiUsage).toEqual([
      { feature: "ai_oral_exam", users: 4, used: 8, reserved: 1 },
      { feature: "ai_evaluator", users: 0, used: 0, reserved: 0 },
      { feature: "ai_tutor", users: 0, used: 0, reserved: 0 },
    ]);
    expect(body.subscriptionEvents).toEqual({
      last7Days: 7,
      unprocessed: 2,
      latestReceivedAt: "2026-12-21T10:00:00.000Z",
      byType: [{ event_type: "INITIAL_PURCHASE", count: 4 }],
    });
    expect(body.issues).toEqual({ proNotEntitled: 3, expiredProPeriods: 3 });
    expect(body.analytics).toEqual({
      optedInMembers: 5,
      activeMembersLast7Days: 5,
      completedTopics: 5,
      completedStudySessions: 5,
      xpEarned: 1234,
      bossExamAttempts: 5,
    });
    expect(body.billing).toEqual({ providerConfigured: true });
    expect(typeof body.generatedAt).toBe("string");
    expect(body.today).toMatch(/^\d{4}-\d{2}-\d{2}$/);

    expect(s.calls).toHaveLength(16);
    expect(s.calls.filter(call => call.operation === "all")).toHaveLength(5);
    expect(s.calls.filter(call => call.operation === "first")).toHaveLength(11);
    const usageQuery = s.calls.find(call => call.sql.includes("FROM ai_feature_usage"));
    expect(usageQuery?.values).toEqual([body.today]);
    const planQuery = s.calls.find(call => call.sql.includes("GROUP BY plan"));
    expect(planQuery?.values).toHaveLength(3);
    expect(planQuery?.values[0]).toBe("admin@example.com");
    expect(planQuery?.sql).toContain("lower(u.email) IN (?,?)");
  });

  it("reports billing as unconfigured unless both webhook and entitlement settings exist", async () => {
    const s = setup();
    delete (s.env as any).REVENUECAT_ENTITLEMENT_ID;
    const url = new URL("https://app.test/api/admin/membership-overview");
    const response = await handleAdminMembershipOverviewRoute(new Request(url), s.env, url, s);
    expect((await response?.json() as any).billing).toEqual({ providerConfigured: false });
  });
});
