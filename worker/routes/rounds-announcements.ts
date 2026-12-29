/** Authenticated PLAST Rounds announcements listing route. */
import type { Env } from "../index";

type JsonResponse = (body: unknown, status?: number) => Response;
type SessionResult = (request: Request, env: Env, origin: string) => Promise<any>;

export async function handleRoundsAnnouncementsRoute(
  request: Request,
  env: Env,
  url: URL,
  json: JsonResponse,
  requireSession: SessionResult,
): Promise<Response | null> {
  if (url.pathname !== "/api/rounds/announcements" || request.method !== "GET") return null;
  const sessionResult = await requireSession(request, env, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  const rows = await env.DB!.prepare("SELECT a.id,a.title,a.body,a.image_url AS imageUrl,a.link_url AS linkUrl,a.created_at AS createdAt,mp.display_name AS authorName FROM rounds_announcements a LEFT JOIN member_profiles mp ON mp.user_id=a.author_id WHERE a.deleted_at IS NULL ORDER BY a.created_at DESC LIMIT 30").all<any>();
  return json({ announcements: rows.results || [] });
}
