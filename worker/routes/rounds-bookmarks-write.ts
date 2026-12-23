/** Authenticated community post bookmark mutation route. */
import type { Env } from "../index";

type JsonResponse = (body: unknown, status?: number) => Response;
type SessionResult = (request: Request, env: Env, origin: string) => Promise<any>;

export async function handleRoundsBookmarksWriteRoute(
  request: Request,
  env: Env,
  url: URL,
  json: JsonResponse,
  requireSession: SessionResult,
  isRoundsRecord: (value: unknown) => value is Record<string, unknown>,
): Promise<Response | null> {
  if (url.pathname !== "/api/rounds/bookmarks" || request.method !== "POST") return null;

  const sessionResult = await requireSession(request, env, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  let body: any;
  try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
  if (!isRoundsRecord(body)) return json({ error: "invalid_json" }, 400);
  const postId = typeof body.postId === "string" ? body.postId : "";
  if (!postId) return json({ error: "invalid_post" }, 400);

  if (body.action === "remove") {
    await env.DB!.prepare("DELETE FROM post_bookmarks WHERE user_id=? AND post_id=?").bind(sessionResult.user.id, postId).run();
  } else {
    const post = await env.DB!.prepare(
      "SELECT p.author_id FROM social_posts p JOIN social_profiles sp ON sp.user_id=p.author_id WHERE p.id=? AND p.moderation_status='visible' AND p.deleted_at IS NULL AND sp.account_status='active' AND NOT EXISTS(SELECT 1 FROM user_blocks b WHERE (b.blocker_id=? AND b.blocked_id=p.author_id) OR (b.blocker_id=p.author_id AND b.blocked_id=?))"
    ).bind(postId, sessionResult.user.id, sessionResult.user.id).first<{ author_id: string }>();
    if (!post) return json({ error: "post_not_found" }, 404);
    await env.DB!.prepare("INSERT OR IGNORE INTO post_bookmarks(user_id,post_id) VALUES(?,?)").bind(sessionResult.user.id, postId).run();
  }

  return json({ updated: true, saved: body.action !== "remove" });
}
