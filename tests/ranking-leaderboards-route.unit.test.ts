import { describe, expect, it, vi } from "vitest";
import { handleRankingLeaderboardsRoute } from "../worker/routes/ranking-leaderboards";

function setup(firstValue: unknown, rows: unknown[] = []) {
  const first = vi.fn().mockResolvedValue(firstValue);
  const all = vi.fn().mockResolvedValue({ results: rows });
  const statement = { bind: vi.fn(() => statement), first, all };
  const prepare = vi.fn(() => statement);
  const json = vi.fn((body: unknown, status = 200) => Response.json(body, { status }));
  const readAvatarConfig = vi.fn((raw: string | null | undefined) => raw ? JSON.parse(raw) : null);
  const periodBounds = vi.fn((period: "weekly" | "monthly" | "lifetime") => ({ start: `${period}-start`, end: `${period}-end` }));
  return { env: { DB: { prepare }, TRANSLATION_METRICS_ADMIN_EMAILS: "admin@example.com" }, prepare, first, all, json, readAvatarConfig, periodBounds, dependencies: { json, readAvatarConfig, periodBounds } };
}

describe("ranking leaderboards route", () => {
  it("does not claim unrelated paths or non-GET requests", async () => {
    const deps = setup({ total: 0 });
    const other = new URL("https://app.test/api/meta");
    expect(await handleRankingLeaderboardsRoute(new Request(other), deps.env, other, { id: "u1" }, deps.dependencies)).toBeNull();
    const post = new URL("https://app.test/api/ranking/global");
    expect(await handleRankingLeaderboardsRoute(new Request(post, { method: "POST" }), deps.env, post, { id: "u1" }, deps.dependencies)).toBeNull();
    expect(deps.prepare).not.toHaveBeenCalled();
  });

  it("keeps global ranking lifetime semantics and the two-read D1 pattern", async () => {
    const deps = setup({ total: 250 }, [{ user_id: "u1", display_name: "Me", avatar_json: null, xp: 250, is_pro: 1 }]);
    const url = new URL("https://app.test/api/ranking/global");
    const response = await handleRankingLeaderboardsRoute(new Request(url), deps.env, url, { id: "u1" }, deps.dependencies);
    expect(await response?.json()).toEqual({
      period: "lifetime", league: null,
      season: { startsAt: null, endsAt: null },
      you: { userId: "u1", xp: 250, rank: 1 },
      leaderboard: [{ rank: 1, userId: "u1", displayName: "Me", avatar: null, xp: 250, isYou: true, isPro: true }],
    });
    expect(deps.periodBounds).toHaveBeenCalledWith("lifetime");
    expect(deps.prepare).toHaveBeenCalledTimes(2);
    expect(deps.readAvatarConfig).toHaveBeenCalledWith(null);
  });

  it("preserves weekly season tier selection and query bindings", async () => {
    const deps = setup({ total: 1800 }, [{ user_id: "u2", display_name: "Learner", avatar_json: null, xp: 1800, is_pro: 0 }]);
    const url = new URL("https://app.test/api/ranking/season");
    const response = await handleRankingLeaderboardsRoute(new Request(url), deps.env, url, { id: "u1" }, deps.dependencies);
    const body = await response?.json() as any;
    expect(body.period).toBe("weekly");
    expect(body.league).toEqual({ name: "Gold", icon: "🥇", minXP: 1500, next: "Platinum", nextXP: 3500 });
    expect(body.you.rank).toBeNull();
    expect(body.leaderboard[0]).toMatchObject({ rank: 1, userId: "u2", isYou: false, isPro: false });
    expect(deps.prepare).toHaveBeenCalledTimes(2);
    expect(deps.all).toHaveBeenCalledTimes(1);
  });

  it("preserves monthly friends ranking and its original D1 bindings", async () => {
    const deps = setup({ total: 90 }, []);
    const url = new URL("https://app.test/api/ranking/friends?period=monthly");
    const response = await handleRankingLeaderboardsRoute(new Request(url), deps.env, url, { id: "u1" }, deps.dependencies);
    expect(await response?.json()).toMatchObject({
      period: "monthly", league: null,
      season: { startsAt: "monthly-start", endsAt: "monthly-end" },
      you: { userId: "u1", xp: 90, rank: null }, leaderboard: [],
    });
    expect(deps.periodBounds).toHaveBeenCalledWith("monthly");
    expect(deps.prepare).toHaveBeenCalledTimes(2);
    expect(deps.all).toHaveBeenCalledTimes(1);
  });
});
