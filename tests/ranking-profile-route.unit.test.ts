import { describe, expect, it, vi } from "vitest";
import { handleRankingProfileRoute } from "../worker/routes/ranking-profile";

describe("ranking profile route", () => {
  const dependencies = () => ({
    periodBounds: vi.fn((period: "weekly" | "monthly") => ({ start: `${period}-start`, end: `${period}-end` })),
    readAvatarConfig: vi.fn((raw: string | null | undefined) => raw ? JSON.parse(raw) : null),
    json: vi.fn((body: unknown, status = 200) => Response.json(body, { status })),
  });

  it("does not claim unrelated paths", async () => {
    const deps = dependencies();
    expect(await handleRankingProfileRoute(new Request("https://app.test/api/meta"), {}, new URL("https://app.test/api/meta"), "user-1", deps)).toBeNull();
    expect(await handleRankingProfileRoute(new Request("https://app.test/api/ranking/profile", { method: "POST" }), {}, new URL("https://app.test/api/ranking/profile"), "user-1", deps)).toBeNull();
    expect(deps.json).not.toHaveBeenCalled();
  });

  it("validates the requested user id before querying D1", async () => {
    const deps = dependencies();
    const prepare = vi.fn();
    const result = await handleRankingProfileRoute(new Request("https://app.test/api/ranking/profile"), { DB: { prepare } }, new URL("https://app.test/api/ranking/profile"), "user-1", deps);
    expect(result?.status).toBe(400);
    expect(await result?.json()).toEqual({ error: "invalid_user" });
    expect(prepare).not.toHaveBeenCalled();
  });

  it("hides missing and private profiles from other users", async () => {
    const deps = dependencies();
    const first = vi.fn().mockResolvedValueOnce(null).mockResolvedValueOnce({ user_id: "other", ranking_public: 0 });
    const prepare = vi.fn(() => ({ bind: vi.fn(() => ({ first })) }));
    const env = { DB: { prepare } };
    const url = new URL("https://app.test/api/ranking/profile?userId=other");
    for (let i = 0; i < 2; i++) {
      const result = await handleRankingProfileRoute(new Request(url), env, url, "viewer", deps);
      expect(result?.status).toBe(404);
      expect(await result?.json()).toEqual({ error: "profile_not_found" });
    }
    expect(prepare).toHaveBeenCalledTimes(2);
  });

  it("allows the owner to view a private profile", async () => {
    const deps = dependencies();
    const first = vi.fn()
      .mockResolvedValueOnce({ user_id: "owner", display_name: "Owner", avatar_json: null, ranking_public: 0 })
      .mockResolvedValueOnce({ lifetime: 10, weekly: 0, monthly: 4 })
      .mockResolvedValueOnce({ total: 2 })
      .mockResolvedValueOnce({ total: 3 })
      .mockResolvedValueOnce(null);
    const prepare = vi.fn(() => ({ bind: vi.fn(() => ({ first })) }));
    const result = await handleRankingProfileRoute(new Request("https://app.test/api/ranking/profile?userId=owner"), { DB: { prepare } }, new URL("https://app.test/api/ranking/profile?userId=owner"), "owner", deps);
    expect(await result?.json()).toEqual({ profile: {
      displayName: "Owner", avatar: null, lifetimeXP: 10, weeklyXP: 0, monthlyXP: 4, league: "Bronze",
      friendCount: 2, completedChallenges: 3, isYou: true, friendStatus: "none", requestSent: false,
    }});
    expect(deps.periodBounds).toHaveBeenNthCalledWith(1, "weekly");
    expect(deps.periodBounds).toHaveBeenNthCalledWith(2, "monthly");
  });

  it("hides a public profile when either account has blocked the other", async () => {
    const deps = dependencies();
    const first = vi.fn()
      .mockResolvedValueOnce({ user_id: "other", display_name: "Other", avatar_json: null, ranking_public: 1 })
      .mockResolvedValueOnce({ blocked: 1 });
    const prepare = vi.fn(() => ({ bind: vi.fn(() => ({ first })) }));
    const result = await handleRankingProfileRoute(new Request("https://app.test/api/ranking/profile?userId=other"), { DB: { prepare } }, new URL("https://app.test/api/ranking/profile?userId=other"), "viewer", deps);
    expect(result?.status).toBe(404);
    expect(await result?.json()).toEqual({ error: "profile_not_found" });
    expect(prepare).toHaveBeenCalledTimes(2);
  });

  it("maps totals, league, friend state, and avatar for a visible profile", async () => {
    const deps = dependencies();
    const first = vi.fn()
      .mockResolvedValueOnce({ user_id: "other", display_name: "Other", avatar_json: '{"hair":"short"}', ranking_public: 1 })
      .mockResolvedValueOnce(null)
      .mockResolvedValueOnce({ lifetime: "12000", weekly: "8000", monthly: "9000" })
      .mockResolvedValueOnce({ total: "5" })
      .mockResolvedValueOnce({ total: "7" })
      .mockResolvedValueOnce({ status: "pending", requested_by: "viewer" });
    const prepare = vi.fn(() => ({ bind: vi.fn(() => ({ first })) }));
    const result = await handleRankingProfileRoute(new Request("https://app.test/api/ranking/profile?userId=other"), { DB: { prepare } }, new URL("https://app.test/api/ranking/profile?userId=other"), "viewer", deps);
    expect(await result?.json()).toEqual({ profile: {
      displayName: "Other", avatar: { hair: "short" }, lifetimeXP: 12000, weeklyXP: 8000, monthlyXP: 9000,
      league: "Diamond", friendCount: 5, completedChallenges: 7, isYou: false, friendStatus: "pending", requestSent: true,
    }});
    expect(deps.readAvatarConfig).toHaveBeenCalledWith('{"hair":"short"}');
  });
});
