import { describe, expect, it, vi } from "vitest";
import { handleRankingMemberModerationRoute } from "../worker/routes/ranking-member-moderation";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const user = { id: "viewer-1" };
const makeRequest = (path: string, body: unknown, raw = false) => new Request("https://app.test" + path, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: raw ? String(body) : JSON.stringify(body),
});
const route = (path: string) => new URL("https://app.test" + path);

describe("ranking member moderation routes", () => {
  it("ignores unrelated paths and methods", async () => {
    const prepare = vi.fn();
    const env = { DB: { prepare, batch: vi.fn() } };
    expect(await handleRankingMemberModerationRoute(makeRequest("/api/ranking/members/block", {}), env, route("/api/ranking/members/other"), user, json)).toBeNull();
    expect(await handleRankingMemberModerationRoute(new Request("https://app.test/api/ranking/members/block"), env, route("/api/ranking/members/block"), user, json)).toBeNull();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("validates malformed JSON and invalid block targets before database work", async () => {
    const prepare = vi.fn();
    const env = { DB: { prepare, batch: vi.fn() } };
    const malformed = await handleRankingMemberModerationRoute(makeRequest("/api/ranking/members/block", "{", true), env, route("/api/ranking/members/block"), user, json);
    expect(malformed?.status).toBe(400);
    expect(await malformed?.json()).toEqual({ error: "invalid_json" });
    for (const target of ["", user.id, "x".repeat(201)]) {
      const response = await handleRankingMemberModerationRoute(makeRequest("/api/ranking/members/block", { userId: target }), env, route("/api/ranking/members/block"), user, json);
      expect(response?.status).toBe(400);
      expect(await response?.json()).toEqual({ error: "invalid_target" });
    }
    expect(prepare).not.toHaveBeenCalled();
  });

  it("blocks an existing member using the original lookup and symmetric D1 batch", async () => {
    const first = vi.fn().mockResolvedValue({ 1: 1 });
    const firstBind = vi.fn().mockReturnValue({ first });
    const statementA = { id: "a" }, statementB = { id: "b" };
    const bindA = vi.fn().mockReturnValue(statementA), bindB = vi.fn().mockReturnValue(statementB);
    const prepare = vi.fn().mockReturnValueOnce({ bind: firstBind }).mockReturnValueOnce({ bind: bindA }).mockReturnValueOnce({ bind: bindB });
    const batch = vi.fn().mockResolvedValue([]);
    const response = await handleRankingMemberModerationRoute(makeRequest("/api/ranking/members/block", { userId: "member-2" }), { DB: { prepare, batch } }, route("/api/ranking/members/block"), user, json);
    expect(prepare.mock.calls.map(call => call[0])).toEqual([
      "SELECT 1 FROM member_profiles WHERE user_id=?",
      "INSERT INTO member_friends(user_id,friend_user_id,status,requested_by) VALUES(?,?,'blocked',?) ON CONFLICT(user_id,friend_user_id) DO UPDATE SET status='blocked',requested_by=excluded.requested_by,updated_at=CURRENT_TIMESTAMP",
      "INSERT INTO member_friends(user_id,friend_user_id,status,requested_by) VALUES(?,?,'blocked',?) ON CONFLICT(user_id,friend_user_id) DO UPDATE SET status='blocked',requested_by=excluded.requested_by,updated_at=CURRENT_TIMESTAMP",
    ]);
    expect(firstBind).toHaveBeenCalledWith("member-2");
    expect(bindA).toHaveBeenCalledWith("viewer-1", "member-2", "viewer-1");
    expect(bindB).toHaveBeenCalledWith("member-2", "viewer-1", "viewer-1");
    expect(batch).toHaveBeenCalledWith([statementA, statementB]);
    expect(await response?.json()).toEqual({ blocked: true });
  });

  it("returns member_not_found without blocking an unknown member", async () => {
    const first = vi.fn().mockResolvedValue(null);
    const prepare = vi.fn().mockReturnValue({ bind: vi.fn().mockReturnValue({ first }) });
    const batch = vi.fn();
    const response = await handleRankingMemberModerationRoute(makeRequest("/api/ranking/members/block", { userId: "missing" }), { DB: { prepare, batch } }, route("/api/ranking/members/block"), user, json);
    expect(response?.status).toBe(404);
    expect(await response?.json()).toEqual({ error: "member_not_found" });
    expect(batch).not.toHaveBeenCalled();
  });

  it("unblocks symmetrically with the original two DELETE statements", async () => {
    const statements = [{ id: "a" }, { id: "b" }];
    const bind = vi.fn().mockReturnValueOnce(statements[0]).mockReturnValueOnce(statements[1]);
    const prepare = vi.fn().mockReturnValue({ bind });
    const batch = vi.fn().mockResolvedValue([]);
    const response = await handleRankingMemberModerationRoute(makeRequest("/api/ranking/members/unblock", { userId: "member-2" }), { DB: { prepare, batch } }, route("/api/ranking/members/unblock"), user, json);
    expect(prepare).toHaveBeenCalledTimes(2);
    expect(prepare).toHaveBeenCalledWith("DELETE FROM member_friends WHERE user_id=? AND friend_user_id=? AND status='blocked'");
    expect(bind).toHaveBeenNthCalledWith(1, "viewer-1", "member-2");
    expect(bind).toHaveBeenNthCalledWith(2, "member-2", "viewer-1");
    expect(batch).toHaveBeenCalledWith(statements);
    expect(await response?.json()).toEqual({ blocked: false });
  });

  it("validates reports and enforces the original daily limit", async () => {
    const first = vi.fn().mockResolvedValueOnce({ 1: 1 }).mockResolvedValueOnce({ total: 10 });
    const prepare = vi.fn().mockReturnValue({ bind: vi.fn().mockReturnValue({ first }) });
    const response = await handleRankingMemberModerationRoute(makeRequest("/api/ranking/members/report", { userId: "member-2", reason: "spam" }), { DB: { prepare, batch: vi.fn() } }, route("/api/ranking/members/report"), user, json);
    expect(response?.status).toBe(429);
    expect(await response?.json()).toEqual({ error: "report_limit_reached" });
    expect(prepare).toHaveBeenCalledTimes(2);
    const invalid = await handleRankingMemberModerationRoute(makeRequest("/api/ranking/members/report", { userId: "member-2", reason: "invalid" }), { DB: { prepare, batch: vi.fn() } }, route("/api/ranking/members/report"), user, json);
    expect(invalid?.status).toBe(400);
    expect(await invalid?.json()).toEqual({ error: "invalid_report" });
  });

  it("stores a valid report with trimmed details capped at 500 characters", async () => {
    const first = vi.fn().mockResolvedValueOnce({ 1: 1 }).mockResolvedValueOnce({ total: 2 });
    const run = vi.fn().mockResolvedValue({});
    const insertBind = vi.fn().mockReturnValue({ run });
    const prepare = vi.fn()
      .mockReturnValueOnce({ bind: vi.fn().mockReturnValue({ first }) })
      .mockReturnValueOnce({ bind: vi.fn().mockReturnValue({ first }) })
      .mockReturnValueOnce({ bind: insertBind });
    const response = await handleRankingMemberModerationRoute(makeRequest("/api/ranking/members/report", { userId: "member-2", reason: "harassment", details: "  " + "d".repeat(510) + "  " }), { DB: { prepare, batch: vi.fn() } }, route("/api/ranking/members/report"), user, json);
    expect(response?.status).toBe(201);
    expect(insertBind).toHaveBeenCalledWith(expect.any(String), "viewer-1", "member-2", "harassment", "d".repeat(500));
    expect(await response?.json()).toMatchObject({ submitted: true, reportId: expect.any(String) });
  });
});
