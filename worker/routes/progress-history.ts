type ProgressHistoryStatement = {
  bind(...values: unknown[]): ProgressHistoryStatement;
  all<T = unknown>(): Promise<{ results: T[] }>;
};

type ProgressHistoryEnv = {
  DB?: { prepare(query: string): ProgressHistoryStatement };
};

type ProgressHistorySessionResult =
  | { ok: false; response: Response }
  | { ok: true; user: { id: string } };

type ProgressHistoryDependencies = {
  requireSession(request: Request, origin: string): Promise<ProgressHistorySessionResult>;
  json(data: unknown, status?: number): Response;
};

/** Handles the authenticated progress snapshot history endpoint. */
export async function handleProgressHistoryRoute(
  request: Request,
  env: ProgressHistoryEnv,
  url: URL,
  dependencies: ProgressHistoryDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/progress/history" || request.method !== "GET") return null;

  const sessionResult = await dependencies.requireSession(request, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;

  const rows = await env.DB!.prepare(
    "SELECT id, schema_version, created_at FROM progress_sync_snapshots WHERE user_id = ? ORDER BY created_at DESC LIMIT 20"
  ).bind(sessionResult.user.id).all<{ id: string; schema_version: number; created_at: string }>();
  return dependencies.json({ history: rows.results || [] });
}
