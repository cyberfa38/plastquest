type FlapNotesStatement = {
  bind(...values: unknown[]): FlapNotesStatement;
  first<T = unknown>(): Promise<T | null>;
  all<T = unknown>(): Promise<{ results: T[] }>;
  run(): Promise<unknown>;
};

type FlapNotesEnv = {
  DB?: { prepare(query: string): FlapNotesStatement };
};

type FlapNotesSessionResult =
  | { ok: false; response: Response }
  | { ok: true; user: { id: string } };

type FlapNotesDependencies = {
  requireSession(request: Request, origin: string): Promise<FlapNotesSessionResult>;
  json(data: unknown, status?: number): Response;
};

/** Handles the account-scoped flap notes API. Returns null when the route does not match. */
export async function handleFlapNotesRoute(
  request: Request,
  env: FlapNotesEnv,
  url: URL,
  dependencies: FlapNotesDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/flap-notes" || !["GET", "PUT", "DELETE"].includes(request.method)) return null;

  const { requireSession, json } = dependencies;
  const sessionResult = await requireSession(request, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  if (!env.DB) return json({ error: "database_not_configured" }, 503);
  const userId = sessionResult.user.id;

  if (request.method === "GET") {
    const flapId = (url.searchParams.get("flapId") || "").trim();
    if (flapId && (flapId.length > 100 || !/^[a-z0-9][a-z0-9_-]*$/i.test(flapId))) return json({ error: "invalid_flap_id" }, 400);
    if (flapId) {
      const note = await env.DB.prepare("SELECT flap_id AS flapId,note_text AS note,updated_at AS updatedAt FROM flap_notes WHERE user_id=? AND flap_id=?").bind(userId, flapId).first();
      return json({ note: note || null });
    }
    const notes = await env.DB.prepare("SELECT flap_id AS flapId,note_text AS note,updated_at AS updatedAt FROM flap_notes WHERE user_id=? ORDER BY updated_at DESC LIMIT 200").bind(userId).all();
    return json({ notes: notes.results || [] });
  }

  let body: any;
  try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
  const flapId = typeof body?.flapId === "string" ? body.flapId.trim() : "";
  if (!flapId || flapId.length > 100 || !/^[a-z0-9][a-z0-9_-]*$/i.test(flapId)) return json({ error: "invalid_flap_id" }, 400);
  if (request.method === "DELETE") {
    await env.DB.prepare("DELETE FROM flap_notes WHERE user_id=? AND flap_id=?").bind(userId, flapId).run();
    return json({ saved: true, deleted: true, flapId });
  }
  const note = typeof body?.note === "string" ? body.note : "";
  if (note.length > 10000) return json({ error: "note_too_long", maxLength: 10000 }, 413);
  await env.DB.prepare("INSERT INTO flap_notes(user_id,flap_id,note_text) VALUES(?,?,?) ON CONFLICT(user_id,flap_id) DO UPDATE SET note_text=excluded.note_text,updated_at=CURRENT_TIMESTAMP").bind(userId, flapId, note).run();
  const saved = await env.DB.prepare("SELECT flap_id AS flapId,note_text AS note,updated_at AS updatedAt FROM flap_notes WHERE user_id=? AND flap_id=?").bind(userId, flapId).first();
  return json({ saved: true, note: saved });
}
