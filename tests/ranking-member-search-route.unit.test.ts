import { describe, expect, it, vi } from "vitest";
import { handleRankingMemberSearchRoute } from "../worker/routes/ranking-member-search";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const user = { id: "viewer-1" };
const path = (value: string) => new URL("https://app.test" + value);
const request = (value: string, method = "GET") => new Request(path(value), { method });

describe("ranking member search route", () => {
  it("ignores unrelated paths and unsupported methods", async () => {
    const prepare = vi.fn();
    const env = { DB: { prepare } };
    expect(await handleRankingMemberSearchRoute(request("/api/ranking/other"), env, path("/api/ranking/other"), user, json)).toBeNull();
    expect(await handleRankingMemberSearchRoute(request("/api/ranking/members", "POST"), env, path("/api/ranking/members"), user, json)).toBeNull();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("returns an empty list without D1 reads for queries shorter than two characters", async () => {
    const prepare = vi.fn();
    const response = await handleRankingMemberSearchRoute(request("/api/ranking/members?q=%20A%20"), { DB: { prepare } }, path("/api/ranking/members?q=%20A%20"), user, json);
    expect(await response?.json()).toEqual({ members: [] });
    expect(prepare).not.toHaveBeenCalled();
  });

  it("preserves the two existing D1 reads, query sanitization, and response mapping", async () => {
    const foundRows = [
      { user_id: "member-2", display_name: "Alex" },
      { user_id: "member-3", display_name: "Sam" },
    ];
    const friendRows = [
      { friend_user_id: "member-2", status: "accepted" },
    ];
    const all = vi.fn()
      .mockResolvedValueOnce({ results: foundRows })
      .mockResolvedValueOnce({ results: friendRows });
    const bind = vi.fn(() => ({ all }));
    const prepare = vi.fn(() => ({ bind }));
    const url = path("/api/ranking/members?q=%20A%_\\lex%20");
    const response = await handleRankingMemberSearchRoute(request(url.pathname + url.search), { DB: { prepare } }, url, user, json);

    expect(prepare.mock.calls.map(call => call[0])).toEqual([
      "SELECT user_id,display_name FROM member_profiles WHERE ranking_public=1 AND user_id<>? AND display_name LIKE ? AND NOT EXISTS (SELECT 1 FROM member_friends b WHERE b.status='blocked' AND ((b.user_id=? AND b.friend_user_id=member_profiles.user_id) OR (b.friend_user_id=? AND b.user_id=member_profiles.user_id))) ORDER BY display_name ASC LIMIT 20",
      "SELECT friend_user_id,status FROM member_friends WHERE user_id=?",
    ]);
    expect(bind).toHaveBeenNthCalledWith(1, "viewer-1", "%Alex%", "viewer-1", "viewer-1");
    expect(bind).toHaveBeenNthCalledWith(2, "viewer-1");
    expect(all).toHaveBeenCalledTimes(2);
    expect(await response?.json()).toEqual({
      members: [
        { userId: "member-2", displayName: "Alex", friendStatus: "accepted" },
        { userId: "member-3", displayName: "Sam", friendStatus: "none" },
      ],
    });
  });

  it("handles empty D1 results without changing the response shape", async () => {
    const all = vi.fn().mockResolvedValue({ results: [] });
    const prepare = vi.fn(() => ({ bind: vi.fn(() => ({ all })) }));
    const response = await handleRankingMemberSearchRoute(request("/api/ranking/members?q=al"), { DB: { prepare } }, path("/api/ranking/members?q=al"), user, json);
    expect(await response?.json()).toEqual({ members: [] });
    expect(prepare).toHaveBeenCalledTimes(2);
  });
});
