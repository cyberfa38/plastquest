export type ProgressSyncPayload = {
  schemaVersion: number;
  snapshotId: string;
  updatedAt: string;
  baseSnapshotId?: string | null;
  progress: Record<string, unknown>;
};

type ProgressSyncStatement = {
  bind(...values: unknown[]): ProgressSyncStatement;
  first<T = unknown>(): Promise<T | null>;
  run(): Promise<{ meta?: { changes?: number } }>;
};

type ProgressSyncEnv = {
  DB?: { prepare(query: string): ProgressSyncStatement };
};

type ProgressSyncSessionResult =
  | { ok: false; response: Response }
  | { ok: true; user: { id: string; name?: string | null; email?: string | null } };

type ProgressSyncDependencies = {
  requireSession(request: Request, origin: string): Promise<ProgressSyncSessionResult>;
  ensureProfile(user: { id: string; name?: string | null; email?: string | null }): Promise<unknown>;
  json(data: unknown, status?: number): Response;
  maxProgressBytes: number;
  validProgress(value: unknown): value is ProgressSyncPayload;
};

/** Persists a progress snapshot and promotes it using CAS or legacy timestamp ordering. */
export async function handleProgressSyncRoute(
  request: Request,
  env: ProgressSyncEnv,
  url: URL,
  dependencies: ProgressSyncDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/progress/sync" || request.method !== "POST") return null;

  const sessionResult = await dependencies.requireSession(request, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;

  const user = sessionResult.user;
  await dependencies.ensureProfile(user);
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > dependencies.maxProgressBytes) return dependencies.json({ error: "payload_too_large" }, 413);
  let payload: unknown;
  try { payload = await request.json(); } catch { return dependencies.json({ error: "invalid_json" }, 400); }
  if (JSON.stringify(payload).length > dependencies.maxProgressBytes) return dependencies.json({ error: "payload_too_large" }, 413);
  if (!dependencies.validProgress(payload)) return dependencies.json({ error: "invalid_progress_payload" }, 400);
  const p = payload as ProgressSyncPayload;
  const current = await env.DB!.prepare(
    "SELECT s.id, s.payload_json FROM progress_sync_state st JOIN progress_sync_snapshots s ON s.id = st.latest_snapshot_id AND s.user_id = st.user_id WHERE st.user_id = ? LIMIT 1"
  ).bind(user.id).first<{ id: string; payload_json: string }>();
  const usesCompareAndSwap = Object.prototype.hasOwnProperty.call(p, "baseSnapshotId");
  if (usesCompareAndSwap && (p.baseSnapshotId ?? null) !== (current?.id ?? null))
    return dependencies.json({ error: "sync_conflict", latestSnapshotId: current?.id ?? null }, 409);
  const serialized = JSON.stringify(p);
  const exists = await env.DB!.prepare("SELECT id FROM progress_sync_snapshots WHERE user_id = ? AND id = ?").bind(user.id, p.snapshotId).first();
  if (!exists) await env.DB!.prepare(
    "INSERT INTO progress_sync_snapshots (id, user_id, schema_version, payload_json) VALUES (?, ?, ?, ?)"
  ).bind(p.snapshotId, user.id, p.schemaVersion, serialized).run();
  if (usesCompareAndSwap) {
    const promoted = current
      ? await env.DB!.prepare("UPDATE progress_sync_state SET latest_snapshot_id = ?, schema_version = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ? AND latest_snapshot_id = ?")
          .bind(p.snapshotId, p.schemaVersion, user.id, current.id).run()
      : await env.DB!.prepare("INSERT INTO progress_sync_state (user_id, latest_snapshot_id, schema_version, updated_at) VALUES (?, ?, ?, CURRENT_TIMESTAMP) ON CONFLICT(user_id) DO NOTHING")
          .bind(user.id, p.snapshotId, p.schemaVersion).run();
    if ((promoted.meta?.changes ?? 0) < 1)
      return dependencies.json({ error: "sync_conflict" }, 409);
  } else {
    let shouldPromote = true;
    if (current) {
      try {
        const currentPayload = JSON.parse(current.payload_json) as ProgressSyncPayload;
        shouldPromote = Date.parse(p.updatedAt) >= Date.parse(currentPayload.updatedAt);
      } catch { shouldPromote = true; }
    }
    if (shouldPromote) await env.DB!.prepare(
      "INSERT INTO progress_sync_state (user_id, latest_snapshot_id, schema_version, updated_at) VALUES (?, ?, ?, CURRENT_TIMESTAMP) ON CONFLICT(user_id) DO UPDATE SET latest_snapshot_id = excluded.latest_snapshot_id, schema_version = excluded.schema_version, updated_at = CURRENT_TIMESTAMP"
    ).bind(user.id, p.snapshotId, p.schemaVersion).run();
  }
  return dependencies.json({ synced: true, snapshotId: p.snapshotId, duplicate: !!exists, updatedAt: p.updatedAt });
}
