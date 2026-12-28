/** Admin-only institution suggestion review routes. */
import type { Env } from "../index";

type JsonResponse = (body: unknown, status?: number) => Response;
type SessionResult = (request: Request, env: Env, origin: string) => Promise<any>;
type IsRecord = (value: unknown) => value is Record<string, any>;
type IsAdmin = (user: { email?: string | null }) => boolean;

export async function handleAdminInstitutionSuggestionsRoute(
  request: Request,
  env: Env,
  url: URL,
  json: JsonResponse,
  requireSession: SessionResult,
  isRecord: IsRecord,
  isAdmin: IsAdmin,
): Promise<Response | null> {
  if (url.pathname !== "/api/admin/institutions/suggestions" || !["GET", "POST"].includes(request.method)) return null;
  const sessionResult = await requireSession(request, env, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  if (!isAdmin(sessionResult.user)) return json({ error: "forbidden" }, 403);

  if (request.method === "GET") {
    const status = url.searchParams.get("status") === "all" ? "all" : "pending";
    const rows = await env.DB!.prepare("SELECT s.id,s.suggested_by AS suggestedBy,s.institution_type AS type,s.country_name AS countryName,s.country_code AS countryCode,s.institution_name AS name,s.status,s.created_at AS createdAt,p.display_name AS suggestedByName FROM institution_suggestions s LEFT JOIN member_profiles p ON p.user_id=s.suggested_by WHERE (?='all' OR s.status=?) ORDER BY CASE WHEN s.status='pending' THEN 0 ELSE 1 END,s.created_at DESC LIMIT 200").bind(status, status).all<any>();
    return json({ suggestions: rows.results || [] });
  }

  let body: any;
  try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
  const id = typeof body.id === "string" ? body.id : "";
  const action = body.action;
  if (!id || !["approve", "reject"].includes(action)) return json({ error: "invalid_action" }, 400);
  const suggestion = await env.DB!.prepare("SELECT * FROM institution_suggestions WHERE id=? AND status='pending'").bind(id).first<any>();
  if (!suggestion) return json({ error: "suggestion_not_found" }, 404);
  if (action === "reject") {
    await env.DB!.prepare("UPDATE institution_suggestions SET status='rejected',reviewed_at=CURRENT_TIMESTAMP WHERE id=? AND status='pending'").bind(id).run();
    return json({ reviewed: true, status: "rejected" });
  }
  const normalized = String(suggestion.institution_name || "").trim().toLocaleLowerCase("en-US");
  const institutionId = "admin:" + id;
  await env.DB!.batch([
    env.DB!.prepare("INSERT INTO institutions(id,institution_type,country_code,country_name,official_name,normalized_name,source_name,source_url,source_record_id,verification_status,last_verified_at) VALUES(?,?,?,?,?,?,'admin-reviewed',NULL,?,'verified',CURRENT_TIMESTAMP) ON CONFLICT(source_name,source_record_id) DO NOTHING")
      .bind(institutionId, suggestion.institution_type, suggestion.country_code || null, suggestion.country_name, suggestion.institution_name, normalized, id),
    env.DB!.prepare("UPDATE institution_suggestions SET status='approved',reviewed_at=CURRENT_TIMESTAMP WHERE id=? AND status='pending'").bind(id)
  ]);
  return json({ reviewed: true, status: "approved", institutionId });
}
