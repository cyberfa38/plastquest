import { describe, expect, it, vi } from "vitest";
import { handleAuthStatusRoute } from "../worker/routes/auth-status";

describe("auth status route", () => {
  const makeJson = () => vi.fn((body: unknown, status = 200) => Response.json(body, { status }));

  it("does not claim unrelated paths", async () => {
    const json = makeJson();
    const createAuth = vi.fn();
    const url = new URL("https://app.test/api/health");
    expect(await handleAuthStatusRoute(new Request(url), {}, url, { json, createAuth })).toBeNull();
    expect(json).not.toHaveBeenCalled();
    expect(createAuth).not.toHaveBeenCalled();
  });

  it("returns safe configuration state when no session exists", async () => {
    const json = makeJson();
    const getSession = vi.fn().mockResolvedValue(null);
    const createAuth = vi.fn(() => ({ api: { getSession } }));
    const url = new URL("https://app.test/api/auth-status");
    const env = { DB: {}, BETTER_AUTH_SECRET: "secret", GOOGLE_CLIENT_ID: "client", GOOGLE_CLIENT_SECRET: "google-secret" };

    const response = await handleAuthStatusRoute(new Request(url), env, url, { json, createAuth });

    expect(getSession).toHaveBeenCalledOnce();
    expect(response?.status).toBe(200);
    expect(await response?.json()).toEqual({ configured: true, googleConfigured: true, sessionFound: false });
  });

  it("does not expose diagnostics to a non-admin session", async () => {
    const json = makeJson();
    const getSession = vi.fn().mockResolvedValue({ user: { email: "member@example.test" } });
    const createAuth = vi.fn(() => ({ api: { getSession } }));
    const url = new URL("https://app.test/api/auth-status");
    const request = new Request(url, { headers: { cookie: "session=secret; theme=dark" } });
    const env = { DB: {}, BETTER_AUTH_SECRET: "secret", TRANSLATION_METRICS_ADMIN_EMAILS: "admin@example.test" };

    const response = await handleAuthStatusRoute(request, env, url, { json, createAuth });

    expect(await response?.json()).toEqual({ configured: true, googleConfigured: false, sessionFound: true });
  });

  it("returns detailed diagnostics only to a configured admin", async () => {
    const json = makeJson();
    const getSession = vi.fn().mockResolvedValue({ user: { email: "ADMIN@example.test" } });
    const createAuth = vi.fn(() => ({ api: { getSession } }));
    const url = new URL("https://app.test/api/auth-status");
    const request = new Request(url, { headers: { cookie: "session=secret; theme=dark" } });
    const env = {
      DB: {}, BETTER_AUTH_SECRET: "secret", BETTER_AUTH_URL: "https://auth.example.test",
      TRANSLATION_METRICS_ADMIN_EMAILS: "admin@example.test",
    };

    const response = await handleAuthStatusRoute(request, env, url, { json, createAuth });

    expect(await response?.json()).toEqual({
      configured: true, googleConfigured: false, sessionFound: true,
      databaseConfigured: true, secretConfigured: true,
      requestOrigin: "https://app.test", canonicalAuthUrl: "https://auth.example.test",
      cookiePresent: true, cookieNames: ["session", "theme"], sessionError: undefined,
    });
  });

  it("keeps the endpoint available and reports session lookup failures safely", async () => {
    const json = makeJson();
    const getSession = vi.fn().mockRejectedValue(new Error("session_check_error"));
    const createAuth = vi.fn(() => ({ api: { getSession } }));
    const url = new URL("https://app.test/api/auth-status");
    const env = { DB: {}, BETTER_AUTH_SECRET: "secret", TRANSLATION_METRICS_ADMIN_EMAILS: "admin@example.test" };

    const response = await handleAuthStatusRoute(new Request(url), env, url, { json, createAuth });

    expect(await response?.json()).toEqual({ configured: true, googleConfigured: false, sessionFound: false });
  });
});
