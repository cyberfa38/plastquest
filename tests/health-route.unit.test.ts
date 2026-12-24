import { describe, expect, it, vi } from "vitest";
import { handleHealthRoute } from "../worker/routes/health";

describe("health route", () => {
  it("does not claim unrelated paths or methods", async () => {
    const json = vi.fn((body: unknown, status = 200) => Response.json(body, { status }));
    const env = {};
    const path = new URL("https://app.test/api/meta");
    const method = new URL("https://app.test/api/health");
    expect(await handleHealthRoute(new Request(path), env, path, { json })).toBeNull();
    expect(await handleHealthRoute(new Request(method, { method: "POST" }), env, method, { json })).toBeNull();
    expect(json).not.toHaveBeenCalled();
  });

  it("reports a reachable database and configured integrations", async () => {
    const first = vi.fn().mockResolvedValue({ ok: 1 });
    const json = vi.fn((body: unknown, status = 200) => Response.json(body, { status }));
    const env = {
      DB: { prepare: vi.fn(() => ({ first })) },
      BETTER_AUTH_SECRET: "secret",
      GEMINI_API_KEY: "gemini",
      GOOGLE_CLIENT_ID: "client",
      GOOGLE_CLIENT_SECRET: "secret",
    };
    const url = new URL("https://app.test/api/health");
    const response = await handleHealthRoute(new Request(url), env, url, { json });

    expect(env.DB.prepare).toHaveBeenCalledWith("SELECT 1 AS ok");
    expect(first).toHaveBeenCalledTimes(1);
    expect(response?.status).toBe(200);
    expect(await response?.json()).toEqual({
      status: "ok",
      service: "plastquest-api",
      auth: "configured",
      database: "reachable",
      ai: "configured",
      googleOAuth: "configured",
    });
  });

  it("reports missing database configuration as degraded", async () => {
    const json = vi.fn((body: unknown, status = 200) => Response.json(body, { status }));
    const url = new URL("https://app.test/api/health");
    const response = await handleHealthRoute(new Request(url), {}, url, { json });

    expect(response?.status).toBe(503);
    expect(await response?.json()).toEqual({
      status: "degraded",
      service: "plastquest-api",
      auth: "not_configured",
      database: "not_configured",
      ai: "not_configured",
      googleOAuth: "not_configured",
    });
  });

  it("reports database errors without throwing", async () => {
    const first = vi.fn().mockRejectedValue(new Error("database_check_failed"));
    const json = vi.fn((body: unknown, status = 200) => Response.json(body, { status }));
    const env = { DB: { prepare: vi.fn(() => ({ first })) } };
    const url = new URL("https://app.test/api/health");
    const response = await handleHealthRoute(new Request(url), env, url, { json });

    expect(response?.status).toBe(503);
    expect(await response?.json()).toEqual({
      status: "degraded",
      service: "plastquest-api",
      auth: "not_configured",
      database: "unavailable",
      ai: "not_configured",
      googleOAuth: "not_configured",
      databaseError: "database_check_failed",
    });
  });
});
