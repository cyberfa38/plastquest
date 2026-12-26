type OralExamSessionReadStatement = {
  bind(...values: unknown[]): { first<T = unknown>(): Promise<T | null> };
};
type OralExamSessionReadEnv = {
  DB?: { prepare(query: string): OralExamSessionReadStatement };
};
type OralExamSessionReadResult =
  | { ok: false; response: Response }
  | { ok: true; user: { id: string } };
type OralExamSessionReadRow = {
  id: string; topic: string; exam_profile: string; status: string; turns_json: string | null;
  current_question: string | null; feedback: string | null; pending_question: string | null;
  pending_answer: string | null; result_json: string | null; started_at: string | null;
  updated_at: string | null; completed_at: string | null;
};
type OralExamSessionReadDependencies = {
  requireSession(request: Request, origin: string): Promise<OralExamSessionReadResult>;
  json(data: unknown, status?: number): Response;
};

/** Reads one oral-exam session and recovers legacy completed reports when needed. */
export async function handleOralExamSessionReadRoute(
  request: Request,
  env: OralExamSessionReadEnv,
  url: URL,
  dependencies: OralExamSessionReadDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/ai/oral-exam/session" || request.method !== "GET") return null;
  const sessionResult = await dependencies.requireSession(request, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  if (!env.DB) return dependencies.json({ error: "database_not_configured" }, 503);
  const id = url.searchParams.get("id") || "";
  if (!id || id.length > 80) return dependencies.json({ error: "session_id_required" }, 400);
  const row = await env.DB.prepare(
    "SELECT id,topic,exam_profile,status,turns_json,current_question,feedback,pending_question,pending_answer,result_json,started_at,updated_at,completed_at FROM ai_oral_exam_sessions WHERE id=? AND user_id=?"
  ).bind(id, sessionResult.user.id).first<OralExamSessionReadRow>();
  if (!row) return dependencies.json({ error: "oral_exam_session_not_found" }, 404);
  let turns: any[] = [];
  let result: any = null;
  try { turns = JSON.parse(row.turns_json || "[]"); } catch {}
  try { result = row.result_json ? JSON.parse(row.result_json) : null; } catch {}
  // Recover legacy reports from the matching AI evaluation row when the
  // primary session result was not persisted, using the exact saved transcript.
  if (row.status === "completed" && !result && turns.length >= 5) {
    const transcript = turns.map((t: any) => "Examiner: " + String(t.question || "") + "\nCandidate: " + String(t.answer || "")).join("\n\n");
    const legacyTranscript = turns.map((t: any) => "Examiner: " + String(t.question || "") + "Candidate: " + String(t.answer || "")).join("");
    const legacy = await env.DB.prepare(
      "SELECT evaluation_json FROM ai_evaluations WHERE user_id=? AND topic=? AND question=? AND (answer=? OR answer=?) ORDER BY created_at DESC LIMIT 1"
    ).bind(sessionResult.user.id, "Live Oral Exam: " + row.topic, "Interactive five-question oral exam", transcript, legacyTranscript).first<{ evaluation_json: string }>();
    if (legacy?.evaluation_json) {
      try {
        const saved = JSON.parse(legacy.evaluation_json);
        result = { ...saved, finished: true, summary: saved.summary || saved.overall || "", criticalOmissions: saved.criticalOmissions || saved.missingPoints || [], idealOralAnswer: saved.idealOralAnswer || saved.improvedAnswer || "" };
      } catch {}
    }
  }
  return dependencies.json({ session: {
    id: row.id, topic: row.topic, examProfile: row.exam_profile, status: row.status, turns,
    currentQuestion: row.current_question || "", feedback: row.feedback || "",
    pendingQuestion: row.pending_question || "", pendingAnswer: row.pending_answer || "",
    result, startedAt: row.started_at, updatedAt: row.updated_at, completedAt: row.completed_at,
  } });
}
