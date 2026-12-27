import { describe, expect, it, vi } from "vitest";
import { handleRankingFriendRoutes } from "../worker/routes/ranking-friends";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const user = { id: "viewer-1" };
const path = (value: string) => new URL("https://app.test" + value);
const request = (value: string, body?: unknown, method = "POST", raw = false) => new Request(path(value), {
  method,
  headers: body === undefined ? undefined : { "content-type": "application/json" },
  body: body === undefined ? undefined : raw ? String(body) : JSON.stringify(body),
});

describe("ranking friend routes", () => {
  it("ignores unrelated paths and unsupported methods", async () => {
    const prepare = vi.fn();
    const env = { DB: { prepare, batch: vi.fn() } };
    expect(await handleRankingFriendRoutes(request("/api/ranking/friends/request", {}), env, path("/api/ranking/friends/other"), user, json)).toBeNull();
    expect(await handleRankingFriendRoutes(request("/api/ranking/friends/accept", undefined, "GET"), env, path("/api/ranking/friends/accept"), user, json)).toBeNull();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("removes a relationship with the original symmetric batch", async () => {
    const statements = [{ id: "outgoing" }, { id: "incoming" }];
    const bind = vi.fn().mockReturnValueOnce(statements[0]).mockReturnValueOnce(statements[1]);
    const prepare = vi.fn().mockReturnValue({ bind });
    const batch = vi.fn().mockResolvedValue([]);
    const response = await handleRankingFriendRoutes(request("/api/ranking/friends/remove", { userId: "member-2" }), { DB: { prepare, batch } }, path("/api/ranking/friends/remove"), user, json);
    expect(prepare.mock.calls.map(call => call[0])).toEqual([
      "DELETE FROM member_friends WHERE user_id=? AND friend_user_id=? AND status IN ('accepted','pending') AND (status='accepted' OR requested_by=?)",
      "DELETE FROM member_friends WHERE user_id=? AND friend_user_id=? AND status='accepted'",
    ]);
    expect(bind).toHaveBeenNthCalledWith(1, "viewer-1", "member-2", "viewer-1");
    expect(bind).toHaveBeenNthCalledWith(2, "member-2", "viewer-1");
    expect(batch).toHaveBeenCalledWith(statements);
    expect(await response?.json()).toEqual({ removed: true });
  });

  it("validates friend request JSON and target before database work", async () => {
    const prepare = vi.fn();
    const env = { DB: { prepare, batch: vi.fn() } };
    const malformed = await handleRankingFriendRoutes(request("/api/ranking/friends/request", "{", "POST", true), env, path("/api/ranking/friends/request"), user, json);
    expect(malformed?.status).toBe(400);
    expect(await malformed?.json()).toEqual({ error: "invalid_json" });
    for (const body of [{}, { displayName: "x" }, { userId: "x".repeat(129) }]) {
      const response = await handleRankingFriendRoutes(request("/api/ranking/friends/request", body), env, path("/api/ranking/friends/request"), user, json);
      expect(response?.status).toBe(400);
      expect(await response?.json()).toEqual({ error: "invalid_target" });
    }
    expect(prepare).not.toHaveBeenCalled();
  });

  it("looks up by user ID, blocks blocked members, and does not create a request", async () => {
    const first = vi.fn().mockResolvedValueOnce({ user_id: "member-2", display_name: "Member" }).mockResolvedValueOnce({ blocked: 1 });
    const prepare = vi.fn(() => ({ bind: vi.fn(() => ({ first })) }));
    const response = await handleRankingFriendRoutes(request("/api/ranking/friends/request", { userId: " member-2 " }), { DB: { prepare }, }, path("/api/ranking/friends/request"), user, json);
    expect(response?.status).toBe(403);
    expect(await response?.json()).toEqual({ error: "member_blocked" });
    expect(prepare.mock.calls.map(call => call[0])).toEqual([
      "SELECT user_id,display_name FROM member_profiles WHERE user_id=? AND (ranking_public=1 OR professional_profile_public=1) AND user_id<>? LIMIT 1",
      "SELECT 1 FROM member_friends WHERE status='blocked' AND ((user_id=? AND friend_user_id=?) OR (user_id=? AND friend_user_id=?)) LIMIT 1",
    ]);
  });

  it("returns already_friends without changing an accepted relationship", async () => {
    const first = vi.fn().mockResolvedValueOnce({ user_id: "member-2", display_name: "Member" }).mockResolvedValueOnce(null).mockResolvedValueOnce({ status: "accepted", requested_by: "member-2" });
    const prepare = vi.fn(() => ({ bind: vi.fn(() => ({ first })) }));
    const response = await handleRankingFriendRoutes(request("/api/ranking/friends/request", { userId: "member-2" }), { DB: { prepare }, }, path("/api/ranking/friends/request"), user, json);
    expect(await response?.json()).toEqual({ status: "already_friends" });
    expect(prepare).toHaveBeenCalledTimes(3);
  });

  it("auto-accepts an incoming pending request", async () => {
    const first = vi.fn().mockResolvedValueOnce({ user_id: "member-2", display_name: "Member" }).mockResolvedValueOnce(null).mockResolvedValueOnce({ status: "pending", requested_by: "member-2" });
    const run = vi.fn().mockResolvedValue({});
    const prepare = vi.fn()
      .mockReturnValueOnce({ bind: vi.fn().mockReturnValue({ first }) })
      .mockReturnValueOnce({ bind: vi.fn().mockReturnValue({ first }) })
      .mockReturnValueOnce({ bind: vi.fn().mockReturnValue({ first }) })
      .mockReturnValueOnce({ bind: vi.fn().mockReturnValue({ run }) });
    const response = await handleRankingFriendRoutes(request("/api/ranking/friends/request", { userId: "member-2" }), { DB: { prepare }, }, path("/api/ranking/friends/request"), user, json);
    expect(await response?.json()).toEqual({ status: "accepted" });
    expect(prepare.mock.calls[3][0]).toContain("UPDATE member_friends SET status='accepted'");
    expect(run).toHaveBeenCalledOnce();
  });

  it("creates a pending request when the target is eligible", async () => {
    const first = vi.fn().mockResolvedValueOnce({ user_id: "member-2", display_name: "Member" }).mockResolvedValueOnce(null).mockResolvedValueOnce(null);
    const run = vi.fn().mockResolvedValue({});
    const prepare = vi.fn()
      .mockReturnValueOnce({ bind: vi.fn().mockReturnValue({ first }) })
      .mockReturnValueOnce({ bind: vi.fn().mockReturnValue({ first }) })
      .mockReturnValueOnce({ bind: vi.fn().mockReturnValue({ first }) })
      .mockReturnValueOnce({ bind: vi.fn().mockReturnValue({ run }) });
    const response = await handleRankingFriendRoutes(request("/api/ranking/friends/request", { userId: "member-2" }), { DB: { prepare }, }, path("/api/ranking/friends/request"), user, json);
    expect(await response?.json()).toEqual({ status: "pending", target: "Member" });
    expect(prepare.mock.calls[3][0]).toContain("INSERT INTO member_friends");
    expect(run).toHaveBeenCalledOnce();
  });

  it("lists incoming requests using the existing query", async () => {
    const records = [{ user_id: "member-2", display_name: "Member", created_at: "2026-12-01" }];
    const all = vi.fn().mockResolvedValue({ results: records });
    const prepare = vi.fn(() => ({ bind: vi.fn(() => ({ all })) }));
    const response = await handleRankingFriendRoutes(request("/api/ranking/friends/requests", undefined, "GET"), { DB: { prepare } }, path("/api/ranking/friends/requests"), user, json);
    expect(prepare).toHaveBeenCalledWith("SELECT f.user_id,p.display_name,f.created_at FROM member_friends f JOIN member_profiles p ON p.user_id=f.user_id WHERE f.friend_user_id=? AND f.status='pending' AND f.requested_by=f.user_id ORDER BY f.created_at DESC");
    expect(all).toHaveBeenCalledOnce();
    expect(await response?.json()).toEqual({ requests: records });
  });

  it("accepts only an actual incoming request and updates both directions", async () => {
    const first = vi.fn().mockResolvedValue({ pending: 1 });
    const run = vi.fn().mockResolvedValue({});
    const prepare = vi.fn()
      .mockReturnValueOnce({ bind: vi.fn().mockReturnValue({ first }) })
      .mockReturnValueOnce({ bind: vi.fn().mockReturnValue({ run }) })
      .mockReturnValueOnce({ bind: vi.fn().mockReturnValue({ run }) });
    const response = await handleRankingFriendRoutes(request("/api/ranking/friends/accept", { userId: "member-2" }), { DB: { prepare }, }, path("/api/ranking/friends/accept"), user, json);
    expect(prepare.mock.calls.map(call => call[0])).toEqual([
      "SELECT 1 FROM member_friends WHERE user_id=? AND friend_user_id=? AND status='pending' AND requested_by=?",
      "INSERT INTO member_friends(user_id,friend_user_id,status,requested_by) VALUES(?,?, 'accepted',?) ON CONFLICT(user_id,friend_user_id) DO UPDATE SET status='accepted',updated_at=CURRENT_TIMESTAMP",
      "UPDATE member_friends SET status='accepted',updated_at=CURRENT_TIMESTAMP WHERE user_id=? AND friend_user_id=?",
    ]);
    expect(run).toHaveBeenCalledTimes(2);
    expect(await response?.json()).toEqual({ status: "accepted" });
  });

  it("returns request_not_found without writes for a missing request", async () => {
    const first = vi.fn().mockResolvedValue(null);
    const prepare = vi.fn(() => ({ bind: vi.fn(() => ({ first })) }));
    const response = await handleRankingFriendRoutes(request("/api/ranking/friends/accept", { userId: "member-2" }), { DB: { prepare }, }, path("/api/ranking/friends/accept"), user, json);
    expect(response?.status).toBe(404);
    expect(await response?.json()).toEqual({ error: "request_not_found" });
    expect(prepare).toHaveBeenCalledOnce();
  });
});
