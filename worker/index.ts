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
  all<T = unknown>(): Promise<{ results: T[] }>;
}
interface D1Database { prepare(query: string): D1Statement; }
type ProgressPayload = {
  schemaVersion: number;
  snapshotId: string;
  updatedAt: string;
  progress: Record<string, unknown>;
};
const MAX_PROGRESS_BYTES = 200_000;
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
function validProgress(value: unknown): value is ProgressPayload {
  if (!value || typeof value !== "object") return false;
  const p = value as Partial<ProgressPayload>;
  return p.schemaVersion === 1 &&
    typeof p.snapshotId === "string" && p.snapshotId.length >= 8 && p.snapshotId.length <= 128 &&
    typeof p.updatedAt === "string" && !Number.isNaN(Date.parse(p.updatedAt)) &&
    !!p.progress && typeof p.progress === "object" && !Array.isArray(p.progress);
}
type SessionUser = { id: string; name?: string | null; email?: string | null };
type SessionResult = { ok: false; response: Response } | { ok: true; user: SessionUser };
async function requireSession(request: Request, env: Env, origin: string): Promise<SessionResult> {
  if (!env.DB || !env.BETTER_AUTH_SECRET) return { ok: false as const, response: json({ error: "auth_not_configured" }, 503) };
  const auth = createAuth(env, origin);
  const session = await auth.api.getSession({ headers: request.headers });
  if (!session?.user) return { ok: false, response: json({ error: "unauthorized" }, 401) };
  return { ok: true, user: { id: session.user.id, name: session.user.name ?? null, email: session.user.email ?? null } };
}
async function ensureProfile(env: Env, user: { id: string; name?: string | null }) {
  await env.DB!.prepare(
    "INSERT INTO member_profiles (user_id, display_name) VALUES (?, ?) ON CONFLICT(user_id) DO NOTHING"
  ).bind(user.id, user.name || "Resident").run();
}
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/auth/")) {
      if (!env.DB || !env.BETTER_AUTH_SECRET) return json({ error: "auth_not_configured" }, 503);
      return createAuth(env, url.origin).handler(request);
    }
    if (url.pathname.startsWith("/api/")) {
      if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: {
        "allow": "GET, POST, OPTIONS",
        "access-control-allow-methods": "GET, POST, OPTIONS",
        "access-control-allow-headers": "content-type",
        "access-control-max-age": "600",
        "cache-control": "no-store",
      }});
      if (url.pathname === "/api/health" && request.method === "GET") return json({
        status: "ok", service: "plastquest-api",
        auth: env.DB && env.BETTER_AUTH_SECRET ? "configured" : "not_configured",
        database: env.DB ? "bound" : "not_configured",
      });
      if (url.pathname === "/api/meta" && request.method === "GET") return json({
        name: "PLASTQUEST", stage: "private-beta-prototype", membership: "preview",
        authentication: env.DB && env.BETTER_AUTH_SECRET ? "configured" : "not_configured",
        cloudProgress: env.DB ? "v1" : "not_configured",
      });
      if (url.pathname === "/api/me" || url.pathname === "/api/profile") {
        if (request.method !== "GET" && request.method !== "POST") return json({ error: "method_not_allowed" }, 405);
        const sessionResult = await requireSession(request, env, url.origin);
        if (sessionResult.ok === false) return sessionResult.response;
        const user = sessionResult.user;
        if (url.pathname === "/api/profile" && request.method === "POST") {
          let body: unknown; try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
          const displayName = (body as { displayName?: unknown })?.displayName;
          if (typeof displayName !== "string" || displayName.trim().length < 1 || displayName.trim().length > 60)
            return json({ error: "invalid_display_name" }, 400);
          await env.DB!.prepare("INSERT INTO member_profiles (user_id, display_name) VALUES (?, ?) ON CONFLICT(user_id) DO UPDATE SET display_name = excluded.display_name, updated_at = CURRENT_TIMESTAMP")
            .bind(user.id, displayName.trim()).run();
        }
        await ensureProfile(env, user);
        const profile = await env.DB!.prepare("SELECT user_id, display_name, role, created_at, updated_at FROM member_profiles WHERE user_id = ?").bind(user.id).first();
        return json({ user: { id: user.id, name: user.name, email: user.email }, profile });
      }

      if (url.pathname === "/api/progress" && request.method === "GET") {
        const sessionResult = await requireSession(request, env, url.origin);
        if (sessionResult.ok === false) return sessionResult.response;
        const user = sessionResult.user; await ensureProfile(env, user);
        const latest = await env.DB!.prepare(
          "SELECT s.id, s.schema_version, s.payload_json, s.created_at FROM progress_sync_snapshots s JOIN progress_sync_state st ON st.latest_snapshot_id = s.id AND st.user_id = s.user_id WHERE s.user_id = ? LIMIT 1"
        ).bind(user.id).first<{id:string;schema_version:number;payload_json:string;created_at:string}>();
        if (!latest) return json({ synced: false, snapshot: null, progress: null });
        let progress: unknown; try { progress = JSON.parse(latest.payload_json); } catch { return json({ error: "snapshot_corrupt" }, 500); }
        return json({ synced: true, snapshot: { id: latest.id, schemaVersion: latest.schema_version, createdAt: latest.created_at }, progress });
      }

      if (url.pathname === "/api/progress/sync" && request.method === "POST") {
        const sessionResult = await requireSession(request, env, url.origin);
        if (sessionResult.ok === false) return sessionResult.response;
        const user = sessionResult.user; await ensureProfile(env, user);
        const contentLength = Number(request.headers.get("content-length") || 0);
        if (contentLength > MAX_PROGRESS_BYTES) return json({ error: "payload_too_large" }, 413);
        let payload: unknown; try { payload = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
        if (JSON.stringify(payload).length > MAX_PROGRESS_BYTES) return json({ error: "payload_too_large" }, 413);
        if (!validProgress(payload)) return json({ error: "invalid_progress_payload" }, 400);
        const p = payload as ProgressPayload;
        const serialized = JSON.stringify(p);
        const exists = await env.DB!.prepare("SELECT id FROM progress_sync_snapshots WHERE user_id = ? AND id = ?").bind(user.id, p.snapshotId).first();
        if (!exists) await env.DB!.prepare(
          "INSERT INTO progress_sync_snapshots (id, user_id, schema_version, payload_json) VALUES (?, ?, ?, ?)"
        ).bind(p.snapshotId, user.id, p.schemaVersion, serialized).run();
        const current = await env.DB!.prepare(
          "SELECT s.payload_json FROM progress_sync_state st JOIN progress_sync_snapshots s ON s.id = st.latest_snapshot_id AND s.user_id = st.user_id WHERE st.user_id = ? LIMIT 1"
        ).bind(user.id).first<{payload_json:string}>();
        let shouldPromote = true;
        if (current) {
          try {
            const currentPayload = JSON.parse(current.payload_json) as ProgressPayload;
            shouldPromote = Date.parse(p.updatedAt) >= Date.parse(currentPayload.updatedAt);
          } catch { shouldPromote = true; }
        }
        if (shouldPromote) await env.DB!.prepare(
          "INSERT INTO progress_sync_state (user_id, latest_snapshot_id, schema_version, updated_at) VALUES (?, ?, ?, CURRENT_TIMESTAMP) ON CONFLICT(user_id) DO UPDATE SET latest_snapshot_id = excluded.latest_snapshot_id, schema_version = excluded.schema_version, updated_at = CURRENT_TIMESTAMP"
        ).bind(user.id, p.snapshotId, p.schemaVersion).run();
        return json({ synced: true, snapshotId: p.snapshotId, duplicate: !!exists, updatedAt: p.updatedAt });
      }
      if (url.pathname === "/api/progress/history" && request.method === "GET") {
        const sessionResult = await requireSession(request, env, url.origin);
        if (sessionResult.ok === false) return sessionResult.response;
        const rows = await env.DB!.prepare("SELECT id, schema_version, created_at FROM progress_sync_snapshots WHERE user_id = ? ORDER BY created_at DESC LIMIT 20").bind(sessionResult.user.id).all<{id:string;schema_version:number;created_at:string}>();
        return json({ history: rows.results || [] });
      }
      if (request.method !== "GET") return json({ error: "method_not_allowed" }, 405);
      return json({ error: "not_found" }, 404);
    }
    const asset = await env.ASSETS.fetch(request);
    const secured = new Response(asset.body, asset);
    secured.headers.set("x-content-type-options", "nosniff");
    secured.headers.set("referrer-policy", "strict-origin-when-cross-origin");
    secured.headers.set("x-frame-options", "DENY");
    secured.headers.set("permissions-policy", "camera=(), microphone=(), geolocation=()");
    return secured;
  },
};
