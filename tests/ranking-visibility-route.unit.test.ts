import { describe, expect, it, vi } from "vitest";
import { handleRankingVisibilityRoute } from "../worker/routes/ranking-visibility";

describe("ranking visibility route", () => {
  it("does not claim unrelated paths or unsupported methods", async () => {
    const json = vi.fn((body: unknown, status = 200) => Response.json(body, { status }));
    const request = new Request("https://app.test/api/ranking/visibility");
    const env = { DB: { prepare: vi.fn() } };
    expect(await handleRankingVisibilityRoute(request, env, new URL("https://app.test/api/meta"), "user-1", json)).toBeNull();
    expect(await handleRankingVisibilityRoute(new Request(request, { method: "PUT" }), env, new URL(request.url), "user-1", json)).toBeNull();
    expect(env.DB.prepare).not.toHaveBeenCalled();
    expect(json).not.toHaveBeenCalled();
  });

  it("returns the stored public preference and defaults missing profiles to private", async () => {
    const first = vi.fn().mockResolvedValueOnce({ ranking_public: 1 }).mockResolvedValueOnce(null);
    const prepare = vi.fn(() => ({ bind: vi.fn(() => ({ first })) }));
    const json = vi.fn((body: unknown, status = 200) => Response.json(body, { status }));
    const env = { DB: { prepare } };
    const url = new URL("https://app.test/api/ranking/visibility");
    const publicResponse = await handleRankingVisibilityRoute(new Request(url), env, url, "user-1", json);
    expect(await publicResponse?.json()).toEqual({ public: true });
    const privateResponse = await handleRankingVisibilityRoute(new Request(url), env, url, "user-2", json);
    expect(await privateResponse?.json()).toEqual({ public: false });
    expect(prepare).toHaveBeenCalledWith("SELECT ranking_public FROM member_profiles WHERE user_id=?");
  });

  it("rejects malformed JSON and non-boolean visibility values", async () => {
    const run = vi.fn();
    const prepare = vi.fn(() => ({ bind: vi.fn(() => ({ run })) }));
    const json = vi.fn((body: unknown, status = 200) => Response.json(body, { status }));
    const url = new URL("https://app.test/api/ranking/visibility");
    const env = { DB: { prepare } };
    const malformed = await handleRankingVisibilityRoute(new Request(url, { method: "POST", body: "{" }), env, url, "user-1", json);
    expect(malformed?.status).toBe(400);
    expect(await malformed?.json()).toEqual({ error: "invalid_json" });
    const invalid = await handleRankingVisibilityRoute(new Request(url, { method: "POST", body: JSON.stringify({ public: "true" }) }), env, url, "user-1", json);
    expect(invalid?.status).toBe(400);
    expect(await invalid?.json()).toEqual({ error: "invalid_visibility" });
    expect(prepare).not.toHaveBeenCalled();
  });

  it("persists true and false preferences for the authenticated user", async () => {
    const run = vi.fn().mockResolvedValue({});
    const bind = vi.fn(() => ({ run }));
    const prepare = vi.fn(() => ({ bind }));
    const json = vi.fn((body: unknown, status = 200) => Response.json(body, { status }));
    const url = new URL("https://app.test/api/ranking/visibility");
    const env = { DB: { prepare } };
    for (const value of [true, false]) {
      const response = await handleRankingVisibilityRoute(
        new Request(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ public: value }) }),
        env, url, "user-1", json,
      );
      expect(await response?.json()).toEqual({ visibility: value });
    }
    expect(prepare).toHaveBeenCalledWith("UPDATE member_profiles SET ranking_public=?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?");
    expect(bind).toHaveBeenNthCalledWith(1, 1, "user-1");
    expect(bind).toHaveBeenNthCalledWith(2, 0, "user-1");
    expect(run).toHaveBeenCalledTimes(2);
  });
});
