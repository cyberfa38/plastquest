import { describe, expect, it, vi } from "vitest";
import { handleProgressHistoryRoute } from "../worker/routes/progress-history";

describe("progress history route", () => {
  it("does not claim unrelated paths or methods", async () => {
    const requireSession = vi.fn();
    const url = new URL("https://app.test/api/progress");
    expect(await handleProgressHistoryRoute(new Request(url), {}, url, { requireSession, json: Response.json })).toBeNull();

    const historyUrl = new URL("https://app.test/api/progress/history");
    expect(await handleProgressHistoryRoute(new Request(historyUrl, { method: "POST" }), {}, historyUrl, { requireSession, json: Response.json })).toBeNull();
    expect(requireSession).not.toHaveBeenCalled();
  });

  it("preserves authentication failures without querying the database", async () => {
    const authResponse = Response.json({ error: "unauthorized" }, { status: 401 });
    const requireSession = vi.fn().mockResolvedValue({ ok: false, response: authResponse });
    const prepare = vi.fn();
    const url = new URL("https://app.test/api/progress/history");
    const response = await handleProgressHistoryRoute(new Request(url), { DB: { prepare } }, url, { requireSession, json: Response.json });
    expect(response).toBe(authResponse);
    expect(prepare).not.toHaveBeenCalled();
  });

  it("returns the latest twenty snapshots for the authenticated user", async () => {
    const rows = [{ id: "snapshot-1", schema_version: 1, created_at: "2026-12-21 10:00:00" }];
    const all = vi.fn().mockResolvedValue({ results: rows });
    const bind = vi.fn().mockReturnThis();
    const prepare = vi.fn().mockReturnValue({ bind, all });
    const requireSession = vi.fn().mockResolvedValue({ ok: true, user: { id: "user-123" } });
    const url = new URL("https://app.test/api/progress/history");
    const response = await handleProgressHistoryRoute(new Request(url), { DB: { prepare } }, url, { requireSession, json: Response.json });

    expect(requireSession).toHaveBeenCalledOnce();
    expect(prepare).toHaveBeenCalledWith("SELECT id, schema_version, created_at FROM progress_sync_snapshots WHERE user_id = ? ORDER BY created_at DESC LIMIT 20");
    expect(bind).toHaveBeenCalledWith("user-123");
    expect(all).toHaveBeenCalledOnce();
    expect(await response?.json()).toEqual({ history: rows });
  });
});
