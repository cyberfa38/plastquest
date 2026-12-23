/** Authenticated community post/comment reaction mutation route. */
import type { Env } from "../index";

type JsonResponse = (body: unknown, status?: number) => Response;
type SessionResult = (request: Request, env: Env, origin: string) => Promise<any>;

export async function handleRoundsReactionsWriteRoute(
  request: Request,
  env: Env,
  url: URL,
  json: JsonResponse,
  requireSession: SessionResult,
  isRoundsRecord: (value: unknown) => value is Record<string, unknown>,
): Promise<Response | null> {
  if (url.pathname !== "/api/rounds/reactions" || request.method !== "POST") return null;

  const sessionResult = await requireSession(request, env, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  let body: any;
  try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
  if (!isRoundsRecord(body)) return json({ error: "invalid_json" }, 400);
  const targetType = body.targetType === "comment" ? "comment" : "post";
  const targetId = typeof body.targetId === "string" ? body.targetId : "";
  const reactionType = body.reactionType;
  if (!targetId || typeof reactionType !== "string" || !["like", "insightful", "clinical_pearl"].includes(reactionType)) {
    return json({ error: "invalid_reaction" }, 400);
  }

  if (targetType === "post") {
    const target = await env.DB!.prepare(
      "SELECT p.author_id,(SELECT reaction_type FROM post_reactions WHERE post_id=p.id AND user_id=?) AS previousReaction FROM social_posts p JOIN social_profiles sp ON sp.user_id=p.author_id WHERE p.id=? AND p.moderation_status='visible' AND p.deleted_at IS NULL AND sp.account_status='active' AND NOT EXISTS(SELECT 1 FROM user_blocks b WHERE (b.blocker_id=? AND b.blocked_id=p.author_id) OR (b.blocker_id=p.author_id AND b.blocked_id=?))"
    ).bind(sessionResult.user.id, targetId, sessionResult.user.id, sessionResult.user.id)
      .first<{ author_id: string; previousReaction: string | null }>();
    if (!target) return json({ error: "post_not_found" }, 404);
    await env.DB!.prepare(
      "INSERT INTO post_reactions(post_id,user_id,reaction_type) VALUES(?,?,?) ON CONFLICT(post_id,user_id) DO UPDATE SET reaction_type=excluded.reaction_type,created_at=CURRENT_TIMESTAMP"
    ).bind(targetId, sessionResult.user.id, reactionType).run();
    if (target.author_id !== sessionResult.user.id && target.previousReaction !== reactionType) {
      await env.DB!.prepare(
        "INSERT INTO notifications(id,recipient_id,actor_id,kind,post_id,payload_json) VALUES(lower(hex(randomblob(16))),?,?,'reaction',?,'{}')"
      ).bind(target.author_id, sessionResult.user.id, targetId).run();
    }
  } else {
    const target = await env.DB!.prepare(
      "SELECT c.author_id,(SELECT reaction_type FROM comment_reactions WHERE comment_id=c.id AND user_id=?) AS previousReaction FROM post_comments c JOIN social_profiles sp ON sp.user_id=c.author_id WHERE c.id=? AND c.moderation_status='visible' AND c.deleted_at IS NULL AND sp.account_status='active' AND NOT EXISTS(SELECT 1 FROM user_blocks b WHERE (b.blocker_id=? AND b.blocked_id=c.author_id) OR (b.blocker_id=c.author_id AND b.blocked_id=?))"
    ).bind(sessionResult.user.id, targetId, sessionResult.user.id, sessionResult.user.id)
      .first<{ author_id: string; previousReaction: string | null }>();
    if (!target) return json({ error: "comment_not_found" }, 404);
    await env.DB!.prepare(
      "INSERT INTO comment_reactions(comment_id,user_id,reaction_type) VALUES(?,?,?) ON CONFLICT(comment_id,user_id) DO UPDATE SET reaction_type=excluded.reaction_type,created_at=CURRENT_TIMESTAMP"
    ).bind(targetId, sessionResult.user.id, reactionType).run();
    if (target.author_id !== sessionResult.user.id && target.previousReaction !== reactionType) {
      await env.DB!.prepare(
        "INSERT INTO notifications(id,recipient_id,actor_id,kind,comment_id,payload_json) VALUES(lower(hex(randomblob(16))),?,?,'reaction',?,'{}')"
      ).bind(target.author_id, sessionResult.user.id, targetId).run();
    }
  }

  return json({ updated: true });
}
