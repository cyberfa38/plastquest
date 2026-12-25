type OralExamSessionsEnv = {
  DB?: {
    prepare(query: string): {
      bind(...values: unknown[]): {
        all<T>(): Promise<{ results: T[] }>;
      };
    };
  };
};

type OralExamSessionsSessionResult =
  | { ok: false; response: Response }
  | { ok: true; user: { id: string } };

type OralExamSessionRow = {
  id: string;
  topic: string;
  exam_profile: string;
  status: string;
  turns_json: string;
  pending_answer: string | null;
  updated_at: string;
};

type OralExamSessionsDependencies = {
  requireSession(request: Request, origin: string): Promise<OralExamSessionsSessionResult>;
  json(data: unknown, status?: number): Response;
};

/** Lists the authenticated member's recent oral-exam sessions. */
export async function handleOralExamSessionsRoute(
  request: Request,
  env: OralExamSessionsEnv,
  url: URL,
  dependencies: OralExamSessionsDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/ai/oral-exam/sessions" || request.method !== "GET") return null;

  const sessionResult = await dependencies.requireSession(request, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  if (!env.DB) return dependencies.json({ error: "database_not_configured" }, 503);

  const rows = await env.DB.prepare(
    "SELECT id,topic,exam_profile,status,turns_json,pending_answer,updated_at FROM ai_oral_exam_sessions WHERE user_id=? ORDER BY updated_at DESC LIMIT 20"
  ).bind(sessionResult.user.id).all<OralExamSessionRow>();

  return dependencies.json({
    sessions: (rows.results || []).map(row => ({
      id: row.id,
      topic: row.topic,
      examProfile: row.exam_profile,
      status: row.status,
      turnCount: (() => {
        try {
          return JSON.parse(row.turns_json).length + (row.pending_answer ? 1 : 0);
        } catch {
          return row.pending_answer ? 1 : 0;
        }
      })(),
      updatedAt: row.updated_at,
    })),
  });
}
