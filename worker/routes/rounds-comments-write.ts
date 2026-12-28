/** PLAST Rounds post comments read/write and author deletion routes. */
import type { Env } from "../index";

type JsonResponse = (body: unknown, status?: number) => Response;
type SessionResult = (request: Request, env: Env, origin: string) => Promise<any>;

export async function handleRoundsCommentsWriteRoute(
  request: Request,
  env: Env,
  url: URL,
  json: JsonResponse,
  requireSession: SessionResult,
  isRoundsRecord: (value: unknown) => value is Record<string, unknown>,
  ensureSocialProfile: (env: Env, user: any) => Promise<any>,
  getPatientIdentifierWarnings: (values: string[]) => string[],
  getRoundsContentWarnings: (env: Env, values: string[]) => string[],
  privacyAttestationVersion: string,
  createId: () => string,
): Promise<Response | null> {
  const commentsMatch = url.pathname.match(/^\/api\/rounds\/posts\/([^/]+)\/comments$/);
  if (commentsMatch && (request.method === "GET" || request.method === "POST")) {
    const sessionResult = await requireSession(request, env, url.origin);
    if (sessionResult.ok === false) return sessionResult.response;
    const postId = decodeURIComponent(commentsMatch[1]);
    const post = await env.DB!.prepare(
      "SELECT p.author_id FROM social_posts p JOIN social_profiles sp ON sp.user_id=p.author_id WHERE p.id=? AND p.moderation_status='visible' AND p.deleted_at IS NULL AND sp.account_status='active' AND NOT EXISTS(SELECT 1 FROM user_blocks b WHERE (b.blocker_id=? AND b.blocked_id=p.author_id) OR (b.blocker_id=p.author_id AND b.blocked_id=?))",
    ).bind(postId, sessionResult.user.id, sessionResult.user.id).first<{ author_id: string }>();
    if (!post) return json({ error: "post_not_found" }, 404);

    if (request.method === "GET") {
      const rows = await env.DB!.prepare(
        "SELECT c.id,c.post_id AS postId,c.author_id AS authorId,c.parent_comment_id AS parentCommentId,c.body,c.created_at AS createdAt,sp.handle,mp.display_name AS displayName,mp.avatar_json AS avatarJson,(SELECT COUNT(*) FROM comment_reactions r WHERE r.comment_id=c.id AND r.reaction_type='insightful') AS insightful,(SELECT reaction_type FROM comment_reactions mine WHERE mine.comment_id=c.id AND mine.user_id=?) AS myReaction FROM post_comments c JOIN social_profiles sp ON sp.user_id=c.author_id LEFT JOIN member_profiles mp ON mp.user_id=c.author_id WHERE c.post_id=? AND c.moderation_status='visible' AND c.deleted_at IS NULL AND sp.account_status='active' AND NOT EXISTS(SELECT 1 FROM user_blocks b WHERE (b.blocker_id=? AND b.blocked_id=c.author_id) OR (b.blocker_id=c.author_id AND b.blocked_id=?)) ORDER BY c.created_at ASC,c.id ASC LIMIT 200",
      ).bind(sessionResult.user.id, postId, sessionResult.user.id, sessionResult.user.id).all<any>();
      return json({ comments: rows.results || [] });
    }

    const user = sessionResult.user;
    const profile = await ensureSocialProfile(env, user);
    if (profile?.account_status !== "active") return json({ error: "posting_restricted" }, 403);
    let body: any;
    try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
    if (!isRoundsRecord(body)) return json({ error: "invalid_json" }, 400);
    if (body.privacyAttested !== true || body.privacyAttestationVersion !== privacyAttestationVersion) {
      return json({ error: "privacy_attestation_required", version: privacyAttestationVersion }, 400);
    }
    const commentBody = typeof body.body === "string" ? body.body.trim() : "";
    if (commentBody.length < 1 || commentBody.length > 2000) return json({ error: "invalid_comment" }, 400);
    const warnings = getPatientIdentifierWarnings([commentBody]);
    if (warnings.length) return json({ error: "possible_patient_identifiers", matches: warnings }, 422);
    const contentWarnings = getRoundsContentWarnings(env, [commentBody]);
    if (contentWarnings.length) return json({ error: "content_not_allowed", matches: contentWarnings }, 422);
    const recentComments = await env.DB!.prepare(
      "SELECT COUNT(*) AS count FROM post_comments WHERE author_id=? AND created_at>=datetime('now','-1 day')",
    ).bind(user.id).first<{ count: number }>();
    if ((recentComments?.count || 0) >= 60) return json({ error: "comment_rate_limit", limit: 60, windowHours: 24 }, 429);

    const parentId = typeof body.parentCommentId === "string" && body.parentCommentId.trim()
      ? body.parentCommentId.trim()
      : null;
    let parentAuthorId: string | null = null;
    if (parentId) {
      const parent = await env.DB!.prepare(
        "SELECT c.parent_comment_id,c.author_id FROM post_comments c JOIN social_profiles sp ON sp.user_id=c.author_id WHERE c.id=? AND c.post_id=? AND c.moderation_status='visible' AND c.deleted_at IS NULL AND sp.account_status='active' AND NOT EXISTS(SELECT 1 FROM user_blocks b WHERE (b.blocker_id=? AND b.blocked_id=c.author_id) OR (b.blocker_id=c.author_id AND b.blocked_id=?))",
      ).bind(parentId, postId, user.id, user.id).first<{ parent_comment_id: string | null; author_id: string }>();
      if (!parent) return json({ error: "parent_comment_not_found" }, 404);
      if (parent.parent_comment_id) return json({ error: "reply_depth_exceeded" }, 400);
      parentAuthorId = parent.author_id;
    }

    const id = createId();
    await env.DB!.prepare(
      "INSERT INTO post_comments(id,post_id,author_id,parent_comment_id,body,privacy_attestation_version) VALUES(?,?,?,?,?,?)",
    ).bind(id, postId, user.id, parentId, commentBody, privacyAttestationVersion).run();
    const recipient = parentId ? { author_id: parentAuthorId } : post;
    if (recipient?.author_id && recipient.author_id !== user.id) {
      await env.DB!.prepare(
        "INSERT INTO notifications(id,recipient_id,actor_id,kind,post_id,comment_id,payload_json) VALUES(?,?,? ,?, ?,?,?)",
      ).bind(createId(), recipient.author_id, user.id, parentId ? "reply" : "comment", postId, id, JSON.stringify({ postId })).run();
    }
    return json({ created: true, id }, 201);
  }

  const commentDeleteMatch = url.pathname.match(/^\/api\/rounds\/comments\/([^/]+)$/);
  if (commentDeleteMatch && request.method === "DELETE") {
    const sessionResult = await requireSession(request, env, url.origin);
    if (sessionResult.ok === false) return sessionResult.response;
    const commentId = decodeURIComponent(commentDeleteMatch[1]);
    const result = await env.DB!.prepare(
      "UPDATE post_comments SET deleted_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP WHERE id=? AND author_id=? AND deleted_at IS NULL",
    ).bind(commentId, sessionResult.user.id).run();
    if (!result.meta?.changes) return json({ error: "comment_not_found" }, 404);
    return json({ deleted: true });
  }

  return null;
}
