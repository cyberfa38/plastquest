import { describe, expect, it, vi } from "vitest";
import { handleChallengesFriendsRoute } from "../worker/routes/challenges-friends";

const json = (body: unknown, status = 200) => Response.json(body, { status });
const user = { id: "viewer-1" };
const url = new URL("https://app.test/api/challenges/friends");

describe("challenges friends route", () => {
  it("ignores unrelated paths and unsupported methods without querying D1", async () => {
    const prepare = vi.fn();
    const env = { DB: { prepare } };
    const unrelated = await handleChallengesFriendsRoute(
      new Request("https://app.test/api/challenges", { method: "GET" }), env,
      new URL("https://app.test/api/challenges"), user, json
    );
    const unsupported = await handleChallengesFriendsRoute(
      new Request(url, { method: "POST" }), env, url, user, json
    );
    expect(unrelated).toBeNull();
    expect(unsupported).toBeNull();
    expect(prepare).not.toHaveBeenCalled();
  });

  it("returns accepted friends using the existing query and user binding", async () => {
    const records = [
      { user_id: "member-2", display_name: "A Member" },
      { user_id: "member-3", display_name: "B Member" },
    ];
    const all = vi.fn().mockResolvedValue({ results: records });
    const bind = vi.fn().mockReturnValue({ all });
    const prepare = vi.fn().mockReturnValue({ bind });
    const response = await handleChallengesFriendsRoute(
      new Request(url, { method: "GET" }), { DB: { prepare } }, url, user, json
    );
    expect(prepare).toHaveBeenCalledWith(
      "SELECT p.user_id,p.display_name FROM member_friends f JOIN member_profiles p ON p.user_id=f.friend_user_id WHERE f.user_id=? AND f.status='accepted' ORDER BY p.display_name"
    );
    expect(bind).toHaveBeenCalledWith("viewer-1");
    expect(all).toHaveBeenCalledOnce();
    expect(await response?.json()).toEqual({ friends: records });
  });

  it("returns an empty list when D1 has no results", async () => {
    const all = vi.fn().mockResolvedValue({ results: null });
    const prepare = vi.fn(() => ({ bind: vi.fn(() => ({ all })) }));
    const response = await handleChallengesFriendsRoute(
      new Request(url, { method: "GET" }), { DB: { prepare } }, url, user, json
    );
    expect(await response?.json()).toEqual({ friends: [] });
  });
});
