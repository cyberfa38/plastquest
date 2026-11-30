import { betterAuth } from "better-auth";

export interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  DB?: D1Database;
  BETTER_AUTH_SECRET?: string;
  BETTER_AUTH_URL?: string;
}

interface D1Statement {
  bind(...values: unknown[]): D1Statement;
  first<T = unknown>(): Promise<T | null>;
  run(): Promise<unknown>;
}
interface D1Database { prepare(query: string): D1Statement; }

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

function createAuth(env: Env, origin: string) {
  return betterAuth({
    database: env.DB!,
    secret: env.BETTER_AUTH_SECRET!,
    baseURL: env.BETTER_AUTH_URL || origin,
    emailAndPassword: { enabled: true },
    trustedOrigins: [origin],
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/auth/")) {
      if (!env.DB || !env.BETTER_AUTH_SECRET) return json({ error: "auth_not_configured" }, 503);
      return createAuth(env, url.origin).handler(request);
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

      if (url.pathname === "/api/health" && request.method === "GET") {
        return json({
          status: "ok",
          service: "plastquest-api",
          auth: env.DB && env.BETTER_AUTH_SECRET ? "configured" : "not_configured",
          database: env.DB ? "bound" : "not_configured",
        });
      }
      if (url.pathname === "/api/meta" && request.method === "GET") {
        return json({
          name: "PLASTQUEST",
          stage: "private-beta-prototype",
          membership: "preview",
          authentication: env.DB && env.BETTER_AUTH_SECRET ? "configured" : "not_configured",
          cloudProgress: "not_configured",
        });
      }

      if (url.pathname === "/api/me" || url.pathname === "/api/profile") {
        if (request.method !== "GET" && request.method !== "POST") return json({ error: "method_not_allowed" }, 405);
        if (!env.DB || !env.BETTER_AUTH_SECRET) return json({ error: "auth_not_configured" }, 503);
        const auth = createAuth(env, url.origin);
        const session = await auth.api.getSession({ headers: request.headers });
        if (!session) return json({ error: "unauthorized" }, 401);
        const user = session.user;

        if (url.pathname === "/api/profile" && request.method === "POST") {
          let body: unknown;
          try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
          const displayName = (body as { displayName?: unknown })?.displayName;
          if (typeof displayName !== "string" || displayName.trim().length < 1 || displayName.trim().length > 60) {
            return json({ error: "invalid_display_name" }, 400);
          }
          await env.DB.prepare(
            "INSERT INTO member_profiles (user_id, display_name) VALUES (?, ?) ON CONFLICT(user_id) DO UPDATE SET display_name = excluded.display_name, updated_at = CURRENT_TIMESTAMP"
          ).bind(user.id, displayName.trim()).run();
        }

        await env.DB.prepare(
          "INSERT INTO member_profiles (user_id, display_name) VALUES (?, ?) ON CONFLICT(user_id) DO NOTHING"
        ).bind(user.id, user.name || "Resident").run();
        const profile = await env.DB.prepare(
          "SELECT user_id, display_name, role, created_at, updated_at FROM member_profiles WHERE user_id = ?"
        ).bind(user.id).first();
        return json({ user: { id: user.id, name: user.name, email: user.email }, profile });
      }

      if (request.method !== "GET") return json({ error: "method_not_allowed" }, 405);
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
