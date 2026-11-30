import { betterAuth } from "better-auth";

export interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  DB?: D1Database;
  BETTER_AUTH_SECRET?: string;
  BETTER_AUTH_URL?: string;
}

interface D1Database {
  prepare(query: string): { first<T = unknown>(): Promise<T | null> };
}

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/auth/")) {
      if (!env.DB || !env.BETTER_AUTH_SECRET) return json({ error: "auth_not_configured" }, 503);
      const auth = betterAuth({ database: env.DB, secret: env.BETTER_AUTH_SECRET, baseURL: env.BETTER_AUTH_URL || url.origin, emailAndPassword: { enabled: true }, trustedOrigins: [url.origin] });
      return auth.handler(request);
    }

    if (url.pathname.startsWith("/api/")) {
      if (request.method === "OPTIONS") {
        return new Response(null, {
          status: 204,
          headers: {
            "allow": "GET, POST, OPTIONS",
            "access-control-allow-methods": "GET, POST, OPTIONS",
            "access-control-allow-headers": "content-type",
            "access-control-max-age": "600",
            "cache-control": "no-store",
          },
        });
      }

      if (request.method !== "GET") {
        return json({ error: "method_not_allowed" }, 405);
      }

      if (url.pathname === "/api/health") {
        return json({
          status: "ok",
          service: "plastquest-api",
          auth: env.DB && env.BETTER_AUTH_SECRET ? "configured" : "not_configured",
          database: env.DB ? "bound" : "not_configured",
        });
      }

      if (url.pathname === "/api/meta") {
        return json({
          name: "PLASTQUEST",
          stage: "private-beta-prototype",
          membership: "preview",
          authentication: "not_configured",
          cloudProgress: "not_configured",
        });
      }

      return json({ error: "not_found" }, 404);
    }

    const asset = await env.ASSETS.fetch(request);
    const secured = new Response(asset.body, asset);
    secured.headers.set('x-content-type-options', 'nosniff');
    secured.headers.set('referrer-policy', 'strict-origin-when-cross-origin');
    secured.headers.set('x-frame-options', 'DENY');
    secured.headers.set('permissions-policy', 'camera=(), microphone=(), geolocation=()');
    return secured;
  },
};
