import { describe, expect, it, vi } from "vitest";
import { handleRankingXpRoute } from "../worker/routes/ranking-xp";

const XP_CAPS = {
  learn: { amount: 10, daily: 100 }, recall: { amount: 15, daily: 150 },
  case: { amount: 30, daily: 180 }, oral: { amount: 75, daily: 150 },
  review: { amount: 10, daily: 100 }, boss: { amount: 50, daily: 250 },
  quest: { amount: 60, daily: 300 }, achievement: { amount: 100, daily: 300 },
};
const GLOBAL_CAP = 500;
const json = (body: unknown, status = 200) => Response.json(body, { status });
const user = { id: "user-1" };
const url = (path: string) => new URL("https://app.test" + path);
const request = (body?: unknown, raw = false, method = "POST") => new Request(url("/api/ranking/xp"), {
  method, headers: body === undefined ? undefined : { "content-type": "application/json" },
  body: body === undefined || method === "GET" || method === "HEAD" ? undefined : raw ? String(body) : JSON.stringify(body),
});
const invoke = (req: Request, db?: any) => handleRankingXpRoute(req, { DB: db }, new URL(req.url), user, json, XP_CAPS, GLOBAL_CAP);
const statement = (first: ReturnType<typeof vi.fn>, run: ReturnType<typeof vi.fn> = vi.fn()) => ({
  bind: vi.fn().mockReturnThis(), first, run,
});

describe("ranking XP route", () => {
  it("ignores unrelated paths and unsupported methods without touching D1", async () => {
    const prepare = vi.fn();
    const db = { prepare };
    expect(await handleRankingXpRoute(request({}), { DB: db }, url("/api/ranking/other"), user, json, XP_CAPS, GLOBAL_CAP)).toBeNull();
    expect(await handleRankingXpRoute(request({}, false, "GET"), { DB: db }, url("/api/ranking/xp"), user, json, XP_CAPS, GLOBAL_CAP)).toBeNull();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("rejects malformed JSON and invalid event metadata before D1 access", async () => {
    const prepare = vi.fn();
    const db = { prepare };
    const malformed = await invoke(request("{", true), db);
    expect(malformed?.status).toBe(400);
    expect(await malformed?.json()).toEqual({ error: "invalid_json" });
    for (const body of [
      { source: "unknown", idempotencyKey: "event-key-1", amount: 1 },
      { source: "learn", idempotencyKey: "short", amount: 1 },
      { source: "learn", idempotencyKey: "event-key-1", amount: 11 },
      { source: "learn", idempotencyKey: "streak:daily-1", amount: 1 },
    ]) {
      const response = await invoke(request(body), db);
      expect(response?.status).toBe(body.idempotencyKey.startsWith("streak:") ? 403 : 400);
    }
    expect(prepare).not.toHaveBeenCalled();
  });

  it("keeps client-submitted case XP server-verified and preserves duplicate lookup", async () => {
    const first = vi.fn().mockResolvedValue(null);
    const query = statement(first);
    const prepare = vi.fn(() => query);
    const response = await invoke(request({ source: "case", idempotencyKey: "challenge-case:abc", amount: 20 }), { prepare });
    expect(response?.status).toBe(403);
    expect(await response?.json()).toEqual({ error: "server_verified_xp_required" });
    expect(prepare).toHaveBeenCalledOnce();
    expect(first).toHaveBeenCalledOnce();
  });

  it("verifies completed oral review sessions and rejects an incorrect part amount", async () => {
    const first = vi.fn().mockResolvedValue({ result_json: JSON.stringify({ score: 8, maxScore: 10 }) });
    const prepare = vi.fn(() => statement(first));
    const response = await invoke(request({ source: "review", idempotencyKey: "oral-review:session-1:part:1", amount: 5 }), { prepare });
    expect(response?.status).toBe(400);
    expect(await response?.json()).toEqual({ error: "xp_amount_mismatch", expected: 10 });
    expect(prepare).not.toHaveBeenCalled();
  });

  it("checks quest eligibility before allowing the reward", async () => {
    const first = vi.fn().mockResolvedValue({ total: 2 });
    const prepare = vi.fn(() => statement(first));
    const response = await invoke(request({ source: "quest", idempotencyKey: "quest:quest-topics-3", amount: 60 }), { prepare });
    expect(response?.status).toBe(403);
    expect(await response?.json()).toEqual({ error: "server_verified_xp_required" });
    expect(prepare).toHaveBeenCalledWith("SELECT COUNT(DISTINCT topic_key) AS total FROM verified_study_sessions WHERE user_id=? AND status='completed'");
  });

  it("awards oral XP only when amount matches the completed report and uses the atomic cap insert", async () => {
    const calls: string[] = [];
    const prepare = vi.fn((sql: string) => {
      calls.push(sql);
      if (sql.startsWith("SELECT id FROM xp_transactions")) return statement(vi.fn().mockResolvedValue(null));
      if (sql.startsWith("SELECT result_json FROM ai_oral_exam_sessions")) return statement(vi.fn().mockResolvedValue({ result_json: JSON.stringify({ score: 5, maxScore: 10 }) }));
      if (sql.startsWith("INSERT OR IGNORE INTO xp_transactions")) return statement(vi.fn(), vi.fn().mockResolvedValue({ meta: { changes: 1 } }));
      return statement(vi.fn().mockResolvedValue({ total: 125 }));
    });
    const response = await invoke(request({ source: "oral", idempotencyKey: "oral-exam:session-1", amount: 50 }), { prepare });
    expect(await response?.json()).toEqual({ awarded: 50, duplicate: false, totalXp: 125 });
    expect(calls.filter(sql => sql.startsWith("SELECT")).length).toBe(3);
    const insert = calls.find(sql => sql.startsWith("INSERT OR IGNORE"));
    expect(insert).toContain("created_at>=date('now')");
    expect(insert).toContain("source=?");
  });

  it("returns the original duplicate response when the idempotency key already exists", async () => {
    const first = vi.fn().mockResolvedValue({ id: "existing" });
    const prepare = vi.fn(() => statement(first));
    const response = await invoke(request({ source: "oral", idempotencyKey: "oral-exam:session-1", amount: 50 }), { prepare });
    expect(await response?.json()).toEqual({ awarded: 0, duplicate: true });
    expect(prepare).toHaveBeenCalledOnce();
  });

  it("distinguishes the global daily cap from the source daily cap", async () => {
    const prepare = vi.fn((sql: string) => {
      if (sql.startsWith("SELECT id FROM xp_transactions")) return statement(vi.fn().mockResolvedValueOnce(null).mockResolvedValueOnce(null));
      if (sql.startsWith("SELECT result_json FROM ai_oral_exam_sessions")) return statement(vi.fn().mockResolvedValue({ result_json: JSON.stringify({ score: 5, maxScore: 10 }) }));
      if (sql.startsWith("INSERT OR IGNORE")) return statement(vi.fn(), vi.fn().mockResolvedValue({ meta: { changes: 0 } }));
      return statement(vi.fn().mockResolvedValue({ total: 500 }));
    });
    const response = await invoke(request({ source: "oral", idempotencyKey: "oral-exam:session-1", amount: 50 }), { prepare });
    expect(response?.status).toBe(429);
    expect(await response?.json()).toEqual({ error: "daily_xp_global_cap", cap: 500 });
  });

  it("rejects invalid metadata before attempting the atomic insert", async () => {
    const first = vi.fn().mockResolvedValue({ result_json: JSON.stringify({ score: 5, maxScore: 10 }) });
    const response = await invoke(request({ source: "review", idempotencyKey: "oral-review:session-1:part:1", amount: 10, metadata: [] }), { prepare: vi.fn(() => statement(first)) });
    expect(response?.status).toBe(400);
    expect(await response?.json()).toEqual({ error: "invalid_xp_metadata" });
    expect(first).toHaveBeenCalledOnce();
  });
});
