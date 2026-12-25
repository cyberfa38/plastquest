type ProgressReadEnv = {
  DB?: {
    prepare(query: string): {
      bind(...values: unknown[]): {
        first<T>(): Promise<T | null>;
      };
    };
  };
};

type ProgressReadSessionResult =
  | { ok: false; response: Response }
  | { ok: true; user: { id: string; name?: string | null; [key: string]: unknown } };

type ProgressReadDependencies = {
  requireSession(request: Request, origin: string): Promise<ProgressReadSessionResult>;
  ensureProfile(user: { id: string; name?: string | null; [key: string]: unknown }): Promise<unknown>;
  json(data: unknown, status?: number): Response;
};

/** Reads the authenticated member's latest progress snapshot. */
export async function handleProgressReadRoute(
  request: Request,
  env: ProgressReadEnv,
  url: URL,
  dependencies: ProgressReadDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/progress" || request.method !== "GET") return null;

  const sessionResult = await dependencies.requireSession(request, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;

  const user = sessionResult.user;
  await dependencies.ensureProfile(user);
  const latest = await env.DB!.prepare(
    "SELECT s.id, s.schema_version, s.payload_json, s.created_at FROM progress_sync_snapshots s JOIN progress_sync_state st ON st.latest_snapshot_id = s.id AND st.user_id = s.user_id WHERE s.user_id = ? LIMIT 1"
  ).bind(user.id).first<{ id: string; schema_version: number; payload_json: string; created_at: string }>();

  if (!latest) return dependencies.json({ synced: false, snapshot: null, progress: null });
  let progress: unknown;
  try {
    progress = JSON.parse(latest.payload_json);
  } catch {
    return dependencies.json({ error: "snapshot_corrupt" }, 500);
  }
  return dependencies.json({
    synced: true,
    snapshot: { id: latest.id, schemaVersion: latest.schema_version, createdAt: latest.created_at },
    progress,
  });
}
