/** Authenticated community post detail read/delete routes. */
import type { Env } from "../index";

type JsonResponse = (body: unknown, status?: number) => Response;
type SessionResult = (request: Request, env: Env, origin: string) => Promise<any>;

export async function handleRoundsPostDetailRoute(
  request: Request,
  env: Env,
  url: URL,
  json: JsonResponse,
  requireSession: SessionResult,
): Promise<Response | null> {
  const match = url.pathname.match(/^\/api\/rounds\/posts\/([^/]+)$/);
  if (!match || (request.method !== "GET" && request.method !== "DELETE")) return null;

  const sessionResult = await requireSession(request, env, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  const postId = decodeURIComponent(match[1]);

  if (request.method === "GET") {
    const post = await env.DB!.prepare(
      "SELECT p.*,sp.handle,sp.seniority,sp.country_code AS countryCode,mp.display_name AS displayName,sc.label AS specialtyLabel FROM social_posts p JOIN social_profiles sp ON sp.user_id=p.author_id LEFT JOIN member_profiles mp ON mp.user_id=p.author_id LEFT JOIN specialty_categories sc ON sc.id=p.specialty_category_id WHERE p.id=? AND p.moderation_status='visible' AND p.deleted_at IS NULL AND sp.account_status='active' AND NOT EXISTS(SELECT 1 FROM user_blocks b WHERE (b.blocker_id=? AND b.blocked_id=p.author_id) OR (b.blocker_id=p.author_id AND b.blocked_id=?))"
    ).bind(postId, sessionResult.user.id, sessionResult.user.id).first<any>();
    if (!post) return json({ error: "post_not_found" }, 404);
    return json({ post });
  }

  const result = await env.DB!.prepare(
    "UPDATE social_posts SET deleted_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP WHERE id=? AND author_id=? AND deleted_at IS NULL"
  ).bind(postId, sessionResult.user.id).run();
  if (!result.meta?.changes) return json({ error: "post_not_found" }, 404);
  return json({ deleted: true });
}
