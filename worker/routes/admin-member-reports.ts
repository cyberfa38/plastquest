type AdminMemberReportsStatement = {
  bind(...values: unknown[]): AdminMemberReportsStatement;
  first<T = unknown>(): Promise<T | null>;
  run(): Promise<{ meta?: { changes?: number } }>;
  all<T = unknown>(): Promise<{ results: T[] }>;
};

type AdminMemberReportsEnv = {
  DB?: { prepare(query: string): AdminMemberReportsStatement };
  TRANSLATION_METRICS_ADMIN_EMAILS?: string;
};

type AdminMemberReportsSessionResult =
  | { ok: false; response: Response }
  | { ok: true; user: { email?: string | null } };

type AdminMemberReportsDependencies = {
  requireSession(request: Request, origin: string): Promise<AdminMemberReportsSessionResult>;
  json(data: unknown, status?: number): Response;
};

/** Handles admin review and status updates for member reports. */
export async function handleAdminMemberReportsRoute(
  request: Request,
  env: AdminMemberReportsEnv,
  url: URL,
  dependencies: AdminMemberReportsDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/admin/member-reports" || (request.method !== "GET" && request.method !== "POST")) return null;

  const { requireSession, json } = dependencies;
  const sessionResult = await requireSession(request, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  const allowedEmails = (env.TRANSLATION_METRICS_ADMIN_EMAILS || "").split(",").map(value => value.trim().toLowerCase()).filter(Boolean);
  const userEmail = (sessionResult.user.email || "").trim().toLowerCase();
  if (!userEmail || !allowedEmails.includes(userEmail)) return json({ error: "forbidden" }, 403);
  if (!env.DB) return json({ error: "database_not_configured" }, 503);

  if (request.method === "GET") {
    const status = url.searchParams.get("status");
    const where = ["open", "reviewing", "resolved", "dismissed"].includes(status || "") ? "WHERE r.status=?" : "";
    const rows = await env.DB.prepare("SELECT r.id,r.reason,r.details,r.status,r.created_at,r.reviewed_at,p.display_name AS reported_name FROM member_reports r JOIN member_profiles p ON p.user_id=r.reported_user_id " + where + " ORDER BY CASE r.status WHEN 'open' THEN 0 WHEN 'reviewing' THEN 1 ELSE 2 END,r.created_at DESC LIMIT 100")
      .bind(...(where ? [status] : [])).all();
    return json({ reports: rows.results || [] });
  }

  let body: any;
  try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
  const id = String(body.id || "");
  const status = String(body.status || "");
  if (!id || !["reviewing", "resolved", "dismissed"].includes(status)) return json({ error: "invalid_report_update" }, 400);
  const result = await env.DB.prepare("UPDATE member_reports SET status=?,reviewed_at=CURRENT_TIMESTAMP WHERE id=? AND status IN ('open','reviewing')").bind(status, id).run();
  if (!result.meta?.changes) return json({ error: "report_not_found_or_closed" }, 404);
  return json({ updated: true, status });
}
