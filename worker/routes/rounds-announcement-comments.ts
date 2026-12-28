/** Authenticated PLAST Rounds announcement comment read/create routes. */
import type { Env } from "../index";

type JsonResponse = (body: unknown, status?: number) => Response;
type SessionResult = (request: Request, env: Env, origin: string) => Promise<any>;

export async function handleRoundsAnnouncementCommentsRoute(
  request: Request,
  env: Env,
  url: URL,
  json: JsonResponse,
  requireSession: SessionResult,
  isRoundsRecord: (value: unknown) => value is Record<string, unknown>,
  getPatientIdentifierWarnings: (values: string[]) => unknown[],
  getRoundsContentWarnings: (env: Env, values: string[]) => unknown[],
  uuidV7: () => string,
): Promise<Response | null> {
  const match = url.pathname.match(/^\/api\/rounds\/announcements\/([^/]+)\/comments$/);
  if (!match || (request.method !== "GET" && request.method !== "POST")) return null;

  const sessionResult = await requireSession(request, env, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  const announcementId = decodeURIComponent(match[1]);
  const exists = await env.DB!.prepare(
    "SELECT 1 FROM rounds_announcements WHERE id=? AND deleted_at IS NULL"
  ).bind(announcementId).first();
  if (!exists) return json({ error: "announcement_not_found" }, 404);

  if (request.method === "GET") {
    const rows = await env.DB!.prepare(
      "SELECT c.id,c.body,c.created_at AS createdAt,COALESCE(NULLIF(mp.display_name,''),u.name,'Surgeon') AS displayName,mp.avatar_json AS avatarJson FROM rounds_announcement_comments c LEFT JOIN member_profiles mp ON mp.user_id=c.author_id LEFT JOIN user u ON u.id=c.author_id WHERE c.announcement_id=? AND c.deleted_at IS NULL ORDER BY c.created_at ASC LIMIT 100"
    ).bind(announcementId).all<any>();
    return json({ comments: rows.results || [] });
  }

  let body: any;
  try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
  if (!isRoundsRecord(body)) return json({ error: "invalid_json" }, 400);
  const content = typeof body.body === "string" ? body.body.trim().slice(0, 2000) : "";
  if (content.length < 1) return json({ error: "empty_comment" }, 400);
  if (getPatientIdentifierWarnings([content]).length) return json({ error: "possible_patient_identifiers" }, 422);
  if (getRoundsContentWarnings(env, [content]).length) return json({ error: "content_not_allowed" }, 422);

  const id = uuidV7();
  await env.DB!.prepare(
    "INSERT INTO rounds_announcement_comments(id,announcement_id,author_id,body) VALUES(?,?,?,?)"
  ).bind(id, announcementId, sessionResult.user.id, content).run();
  const comment = await env.DB!.prepare(
    "SELECT c.id,c.body,c.created_at AS createdAt,COALESCE(NULLIF(mp.display_name,''),u.name,'Surgeon') AS displayName,mp.avatar_json AS avatarJson FROM rounds_announcement_comments c LEFT JOIN member_profiles mp ON mp.user_id=c.author_id LEFT JOIN user u ON u.id=c.author_id WHERE c.id=?"
  ).bind(id).first<any>();
  return json({ created: true, comment }, 201);
}
