import { describe, expect, it, vi } from "vitest";
import { handleProgressReadRoute } from "../worker/routes/progress-read";

describe("progress read route", () => {
  it("does not claim unrelated paths or methods", async () => {
    const url = new URL("https://app.test/api/progress");
    const dependencies = {
      requireSession: vi.fn(),
      ensureProfile: vi.fn(),
      json: vi.fn((body: unknown, status = 200) => Response.json(body, { status })),
    };
    expect(await handleProgressReadRoute(new Request("https://app.test/api/meta"), {}, new URL("https://app.test/api/meta"), dependencies)).toBeNull();
    expect(await handleProgressReadRoute(new Request(url, { method: "POST" }), {}, url, dependencies)).toBeNull();
    expect(dependencies.requireSession).not.toHaveBeenCalled();
    expect(dependencies.ensureProfile).not.toHaveBeenCalled();
    expect(dependencies.json).not.toHaveBeenCalled();
  });

  it("preserves the authentication failure response", async () => {
    const url = new URL("https://app.test/api/progress");
    const response = Response.json({ error: "unauthorized" }, { status: 401 });
    const dependencies = {
      requireSession: vi.fn().mockResolvedValue({ ok: false as const, response }),
      ensureProfile: vi.fn(),
      json: vi.fn((body: unknown, status = 200) => Response.json(body, { status })),
    };
    const result = await handleProgressReadRoute(new Request(url), {}, url, dependencies);
    expect(result).toBe(response);
    expect(dependencies.ensureProfile).not.toHaveBeenCalled();
  });

  it("ensures the profile and returns the unsynced response when no snapshot exists", async () => {
    const url = new URL("https://app.test/api/progress");
    const user = { id: "user-1", name: "Test User", email: "test@example.test" };
    const first = vi.fn().mockResolvedValue(null);
    const bind = vi.fn().mockReturnValue({ first });
    const prepare = vi.fn().mockReturnValue({ bind });
    const dependencies = {
      requireSession: vi.fn().mockResolvedValue({ ok: true as const, user }),
      ensureProfile: vi.fn().mockResolvedValue(undefined),
      json: vi.fn((body: unknown, status = 200) => Response.json(body, { status })),
    };
    const result = await handleProgressReadRoute(new Request(url), { DB: { prepare } }, url, dependencies);
    expect(dependencies.ensureProfile).toHaveBeenCalledWith(user);
    expect(prepare).toHaveBeenCalledWith("SELECT s.id, s.schema_version, s.payload_json, s.created_at FROM progress_sync_snapshots s JOIN progress_sync_state st ON st.latest_snapshot_id = s.id AND st.user_id = s.user_id WHERE s.user_id = ? LIMIT 1");
    expect(bind).toHaveBeenCalledWith("user-1");
    expect(await result?.json()).toEqual({ synced: false, snapshot: null, progress: null });
  });

  it("returns the latest snapshot with the existing response field mapping", async () => {
    const url = new URL("https://app.test/api/progress");
    const first = vi.fn().mockResolvedValue({
      id: "snapshot-1",
      schema_version: 3,
      payload_json: '{"lessons":{"completed":["wound-healing"]}}',
      created_at: "2026-12-25 08:00:00",
    });
    const dependencies = {
      requireSession: vi.fn().mockResolvedValue({ ok: true as const, user: { id: "user-1" } }),
      ensureProfile: vi.fn().mockResolvedValue(undefined),
      json: vi.fn((body: unknown, status = 200) => Response.json(body, { status })),
    };
    const result = await handleProgressReadRoute(new Request(url), {
      DB: { prepare: vi.fn().mockReturnValue({ bind: vi.fn().mockReturnValue({ first }) }) },
    }, url, dependencies);
    expect(await result?.json()).toEqual({
      synced: true,
      snapshot: { id: "snapshot-1", schemaVersion: 3, createdAt: "2026-12-25 08:00:00" },
      progress: { lessons: { completed: ["wound-healing"] } },
    });
  });

  it("retains the 500 response for a corrupt stored snapshot", async () => {
    const url = new URL("https://app.test/api/progress");
    const dependencies = {
      requireSession: vi.fn().mockResolvedValue({ ok: true as const, user: { id: "user-1" } }),
      ensureProfile: vi.fn().mockResolvedValue(undefined),
      json: vi.fn((body: unknown, status = 200) => Response.json(body, { status })),
    };
    const result = await handleProgressReadRoute(new Request(url), {
      DB: { prepare: vi.fn().mockReturnValue({ bind: vi.fn().mockReturnValue({ first: vi.fn().mockResolvedValue({
        id: "snapshot-2", schema_version: 1, payload_json: "not-json", created_at: "2026-12-24 08:00:00",
      }) }) }) },
    }, url, dependencies);
    expect(result?.status).toBe(500);
    expect(await result?.json()).toEqual({ error: "snapshot_corrupt" });
  });
});
