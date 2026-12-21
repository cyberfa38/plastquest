import { describe, expect, it, vi } from "vitest";
import { handleRoundsAnnouncementsRoute } from "../worker/routes/rounds-announcements";

describe("PLAST Rounds announcements route", () => {
  it("does not claim unrelated paths or methods", async () => {
    const prepare = vi.fn().mockReturnValue({ all: vi.fn() });
    const json = vi.fn((body: unknown) => Response.json(body));
    const env = { DB: { prepare } };
    const pathUrl = new URL("https://app.test/api/rounds/categories");
    const methodUrl = new URL("https://app.test/api/rounds/announcements");
    expect(await handleRoundsAnnouncementsRoute(new Request(pathUrl), env, pathUrl, json)).toBeNull();
    expect(await handleRoundsAnnouncementsRoute(new Request(methodUrl, { method: "POST" }), env, methodUrl, json)).toBeNull();
    expect(prepare).not.toHaveBeenCalled();
    expect(json).not.toHaveBeenCalled();
  });

  it("preserves the existing query, one-read behavior and response shape", async () => {
    const announcements = [{ id: "a1", title: "Rounds update", body: "Update", imageUrl: null, linkUrl: null, createdAt: "2026-12-21", authorName: "Surgeon" }];
    const all = vi.fn().mockResolvedValue({ results: announcements });
    const prepare = vi.fn().mockReturnValue({ all });
    const json = vi.fn((body: unknown) => Response.json(body));
    const env = { DB: { prepare } };
    const url = new URL("https://app.test/api/rounds/announcements");
    const response = await handleRoundsAnnouncementsRoute(new Request(url), env, url, json);
    expect(prepare).toHaveBeenCalledOnce();
    expect(prepare).toHaveBeenCalledWith("SELECT a.id,a.title,a.body,a.image_url AS imageUrl,a.link_url AS linkUrl,a.created_at AS createdAt,mp.display_name AS authorName FROM rounds_announcements a LEFT JOIN member_profiles mp ON mp.user_id=a.author_id WHERE a.deleted_at IS NULL ORDER BY a.created_at DESC LIMIT 30");
    expect(all).toHaveBeenCalledOnce();
    expect(response?.status).toBe(200);
    expect(await response?.json()).toEqual({ announcements });
    expect(json).toHaveBeenCalledWith({ announcements });
  });

  it("preserves an empty list when results are absent", async () => {
    const all = vi.fn().mockResolvedValue({ results: null });
    const prepare = vi.fn().mockReturnValue({ all });
    const json = vi.fn((body: unknown) => Response.json(body));
    const env = { DB: { prepare } };
    const url = new URL("https://app.test/api/rounds/announcements");
    const response = await handleRoundsAnnouncementsRoute(new Request(url), env, url, json);
    expect(await response?.json()).toEqual({ announcements: [] });
  });
});
