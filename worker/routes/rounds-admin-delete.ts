/** Admin-only soft-delete routes for PLAST Rounds content. */
import type { Env } from "../index";

type JsonResponse = (body: unknown, status?: number) => Response;
type SessionResult = (request: Request, env: Env, origin: string) => Promise<any>;
type IsAdmin = (user: { email?: string | null }) => boolean;

export async function handleRoundsAdminDeleteRoute(
  request: Request,
  env: Env,
  url: URL,
  json: JsonResponse,
  requireSession: SessionResult,
  isAdmin: IsAdmin,
): Promise<Response | null> {
  const postMatch = url.pathname.match(/^\/api\/admin\/rounds\/posts\/([^/]+)$/);
  const commentMatch = url.pathname.match(/^\/api\/admin\/rounds\/comments\/([^/]+)$/);
  if (!(postMatch || commentMatch) || request.method !== "DELETE") return null;

  const sessionResult = await requireSession(request, env, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  if (!isAdmin(sessionResult.user)) return json({ error: "forbidden" }, 403);

  const contentId = decodeURIComponent((postMatch || commentMatch)![1]);
  const isPost = !!postMatch;
  const result = isPost
    ? await env.DB!.prepare("UPDATE social_posts SET moderation_status='removed',deleted_at=COALESCE(deleted_at,CURRENT_TIMESTAMP),updated_at=CURRENT_TIMESTAMP WHERE id=? AND deleted_at IS NULL").bind(contentId).run()
    : await env.DB!.prepare("UPDATE post_comments SET moderation_status='removed',deleted_at=COALESCE(deleted_at,CURRENT_TIMESTAMP),updated_at=CURRENT_TIMESTAMP WHERE id=? AND deleted_at IS NULL").bind(contentId).run();
  if (!result.meta?.changes) return json({ error: isPost ? "post_not_found" : "comment_not_found" }, 404);
  return json({ deleted: true, kind: isPost ? "post" : "comment" });
}
