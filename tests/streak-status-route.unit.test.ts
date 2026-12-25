import { describe, expect, it, vi } from "vitest";
import { handleStreakStatusRoute } from "../worker/routes/streak-status";

describe("streak status route", () => {
  it("does not claim unrelated paths or methods", async () => {
    const json = vi.fn((body: unknown, status = 200) => Response.json(body, { status }));
    const url = new URL("https://app.test/api/streaks/status");
    const dependencies = {
      requireSession: vi.fn(),
      ensureProfile: vi.fn(),
      recordVerifiedActivityAndSyncStreak: vi.fn(),
      json,
    };
    expect(await handleStreakStatusRoute(new Request("https://app.test/api/meta"), {}, new URL("https://app.test/api/meta"), dependencies)).toBeNull();
    expect(await handleStreakStatusRoute(new Request(url, { method: "POST" }), {}, url, dependencies)).toBeNull();
    expect(dependencies.requireSession).not.toHaveBeenCalled();
    expect(json).not.toHaveBeenCalled();
  });

  it("preserves the authentication failure response", async () => {
    const response = Response.json({ error: "unauthorized" }, { status: 401 });
    const url = new URL("https://app.test/api/streaks/status");
    const dependencies = {
      requireSession: vi.fn().mockResolvedValue({ ok: false as const, response }),
      ensureProfile: vi.fn(),
      recordVerifiedActivityAndSyncStreak: vi.fn(),
      json: vi.fn((body: unknown, status = 200) => Response.json(body, { status })),
    };
    const result = await handleStreakStatusRoute(new Request(url), { DB: {} }, url, dependencies);
    expect(result).toBe(response);
    expect(dependencies.ensureProfile).not.toHaveBeenCalled();
    expect(dependencies.recordVerifiedActivityAndSyncStreak).not.toHaveBeenCalled();
  });

  it("ensures the profile before reporting a missing database", async () => {
    const url = new URL("https://app.test/api/streaks/status");
    const dependencies = {
      requireSession: vi.fn().mockResolvedValue({ ok: true as const, user: { id: "user-1" } }),
      ensureProfile: vi.fn().mockResolvedValue(undefined),
      recordVerifiedActivityAndSyncStreak: vi.fn(),
      json: vi.fn((body: unknown, status = 200) => Response.json(body, { status })),
    };
    const result = await handleStreakStatusRoute(new Request(url), {}, url, dependencies);
    expect(dependencies.ensureProfile).toHaveBeenCalledWith({ id: "user-1" });
    expect(result?.status).toBe(503);
    expect(await result?.json()).toEqual({ error: "database_not_configured" });
    expect(dependencies.recordVerifiedActivityAndSyncStreak).not.toHaveBeenCalled();
  });

  it("returns the verified streak and next milestone", async () => {
    const url = new URL("https://app.test/api/streaks/status");
    const dependencies = {
      requireSession: vi.fn().mockResolvedValue({ ok: true as const, user: { id: "user-1" } }),
      ensureProfile: vi.fn().mockResolvedValue(undefined),
      recordVerifiedActivityAndSyncStreak: vi.fn().mockResolvedValue({
        currentStreak: 8,
        longestStreak: 12,
        activeToday: true,
        lastActivityDay: "2026-12-25",
        claimedMilestones: [3, 7],
        newlyAwardedMilestones: [],
        milestoneAwardedXP: 0,
      }),
      json: vi.fn((body: unknown, status = 200) => Response.json(body, { status })),
    };
    const result = await handleStreakStatusRoute(new Request(url), { DB: {} }, url, dependencies);
    expect(dependencies.requireSession).toHaveBeenCalledWith(expect.any(Request), url.origin);
    expect(dependencies.recordVerifiedActivityAndSyncStreak).toHaveBeenCalledWith("user-1", null);
    expect(result?.status).toBe(200);
    expect(await result?.json()).toEqual({
      currentStreak: 8,
      longestStreak: 12,
      activeToday: true,
      lastActivityDay: "2026-12-25",
      claimedMilestones: [3, 7],
      newlyAwardedMilestones: [],
      milestoneAwardedXP: 0,
      nextMilestone: 14,
    });
  });

  it("returns null for next milestone after the final milestone", async () => {
    const url = new URL("https://app.test/api/streaks/status");
    const dependencies = {
      requireSession: vi.fn().mockResolvedValue({ ok: true as const, user: { id: "user-1" } }),
      ensureProfile: vi.fn(),
      recordVerifiedActivityAndSyncStreak: vi.fn().mockResolvedValue({
        currentStreak: 30,
        longestStreak: 30,
        activeToday: true,
        lastActivityDay: "2026-12-25",
        claimedMilestones: [3, 7, 14, 30],
        newlyAwardedMilestones: [],
        milestoneAwardedXP: 0,
      }),
      json: vi.fn((body: unknown, status = 200) => Response.json(body, { status })),
    };
    const result = await handleStreakStatusRoute(new Request(url), { DB: {} }, url, dependencies);
    expect(await result?.json()).toMatchObject({ currentStreak: 30, nextMilestone: null });
  });
});
