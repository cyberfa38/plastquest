import { describe, expect, it, vi } from "vitest";
import { handleEntitlementsRoute } from "../worker/routes/entitlements";

describe("entitlements route", () => {
  it("does not claim unrelated paths or methods", async () => {
    const requireSession = vi.fn();
    const dependencies = {
      requireSession,
      ensureProfile: vi.fn(),
      entitlementPayload: vi.fn(),
      json: Response.json,
    };
    const url = new URL("https://app.test/api/me");
    expect(await handleEntitlementsRoute(new Request(url), url, dependencies)).toBeNull();

    const entitlementsUrl = new URL("https://app.test/api/entitlements");
    expect(await handleEntitlementsRoute(
      new Request(entitlementsUrl, { method: "POST" }), entitlementsUrl, dependencies,
    )).toBeNull();
    expect(requireSession).not.toHaveBeenCalled();
  });

  it("preserves authentication failures without creating a profile or reading entitlements", async () => {
    const authResponse = Response.json({ error: "unauthorized" }, { status: 401 });
    const dependencies = {
      requireSession: vi.fn().mockResolvedValue({ ok: false, response: authResponse }),
      ensureProfile: vi.fn(),
      entitlementPayload: vi.fn(),
      json: Response.json,
    };
    const url = new URL("https://app.test/api/entitlements");
    const response = await handleEntitlementsRoute(new Request(url), url, dependencies);
    expect(response).toBe(authResponse);
    expect(dependencies.ensureProfile).not.toHaveBeenCalled();
    expect(dependencies.entitlementPayload).not.toHaveBeenCalled();
  });

  it("ensures the profile and returns the authenticated user's entitlement payload", async () => {
    const payload = {
      plan: "pro",
      features: { ai_oral_exam: { limit: 1, used: 0, reserved: 0, remaining: 1 } },
    };
    const dependencies = {
      requireSession: vi.fn().mockResolvedValue({ ok: true, user: { id: "user-123", name: "Resident" } }),
      ensureProfile: vi.fn().mockResolvedValue(undefined),
      entitlementPayload: vi.fn().mockResolvedValue(payload),
      json: vi.fn((data: unknown, status = 200) => Response.json(data, { status })),
    };
    const url = new URL("https://app.test/api/entitlements");
    const response = await handleEntitlementsRoute(new Request(url), url, dependencies);
    expect(dependencies.requireSession).toHaveBeenCalledOnce();
    expect(dependencies.requireSession).toHaveBeenCalledWith(expect.any(Request), url.origin);
    expect(dependencies.ensureProfile).toHaveBeenCalledWith({ id: "user-123", name: "Resident" });
    expect(dependencies.entitlementPayload).toHaveBeenCalledWith("user-123");
    expect(response?.status).toBe(200);
    expect(await response?.json()).toEqual(payload);
  });

  it("returns the established service-unavailable response when entitlement lookup fails", async () => {
    const error = new Error("billing store unavailable");
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    const dependencies = {
      requireSession: vi.fn().mockResolvedValue({ ok: true, user: { id: "user-123" } }),
      ensureProfile: vi.fn().mockResolvedValue(undefined),
      entitlementPayload: vi.fn().mockRejectedValue(error),
      json: vi.fn((data: unknown, status = 200) => Response.json(data, { status })),
    };
    const url = new URL("https://app.test/api/entitlements");
    try {
      const response = await handleEntitlementsRoute(new Request(url), url, dependencies);
      expect(response?.status).toBe(503);
      expect(await response?.json()).toEqual({ error: "entitlements_unavailable" });
      expect(log).toHaveBeenCalledWith("Entitlement read failed", "billing store unavailable");
    } finally {
      log.mockRestore();
    }
  });
});
