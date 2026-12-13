import { env, exports } from "cloudflare:workers";
import { describe, expect, it } from "vitest";

const worker = exports.default;

describe("Worker origin and CORS security", () => {
  it("rejects an untrusted browser origin before routing an API request", async () => {
    const response = await worker.fetch(new Request("https://example.com/api/health", {
      headers: { origin: "https://attacker.invalid" },
    }), env);
    expect(response.status).toBe(403);
    expect(await response.json()).toMatchObject({ error: "origin_not_allowed" });
    expect(response.headers.get("access-control-allow-origin")).toBeNull();
  });

  it("does not trust development localhost origins in the production defaults", async () => {
    const response = await worker.fetch(new Request("https://example.com/api/health", {
      headers: { origin: "http://localhost:5173" },
    }), env);
    expect(response.status).toBe(403);
  });

  it("answers credentialed preflight only for an explicit trusted origin", async () => {
    const response = await worker.fetch(new Request("https://example.com/api/account", {
      method: "OPTIONS",
      headers: {
        origin: "capacitor://localhost",
        "access-control-request-method": "DELETE",
        "access-control-request-headers": "content-type",
      },
    }), {} as any);
    expect(response.status).toBe(204);
    expect(response.headers.get("access-control-allow-origin")).toBe("capacitor://localhost");
    expect(response.headers.get("access-control-allow-credentials")).toBe("true");
    expect(response.headers.get("vary")).toBe("Origin");
  });

  it("does not reflect an arbitrary origin on preflight", async () => {
    const response = await worker.fetch(new Request("https://example.com/api/account", {
      method: "OPTIONS",
      headers: { origin: "https://attacker.invalid" },
    }), {} as any);
    expect(response.status).toBe(403);
    expect(response.headers.get("access-control-allow-origin")).toBeNull();
  });

  it("adds CORS headers to an allowed API response", async () => {
    const response = await worker.fetch(new Request("https://example.com/api/health", {
      headers: { origin: "https://example.com" },
    }), {} as any);
    expect(response.headers.get("access-control-allow-origin")).toBe("https://example.com");
    expect(response.headers.get("access-control-allow-credentials")).toBe("true");
  });
});
