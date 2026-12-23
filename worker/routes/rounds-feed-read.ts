/** Authenticated community feed read route. */
import type { Env } from "../index";

type JsonResponse = (body: unknown, status?: number) => Response;
type SessionResult = (request: Request, env: Env, origin: string) => Promise<any>;

export async function handleRoundsFeedReadRoute(
  request: Request,
  env: Env,
  url: URL,
  json: JsonResponse,
  requireSession: SessionResult,
): Promise<Response | null> {
  if (url.pathname !== "/api/rounds/feed" || request.method !== "GET") return null;

  const sessionResult = await requireSession(request, env, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  if (!env.DB) return json({ error: "database_not_configured" }, 503);

  const viewerId = sessionResult.user.id;
  const limit = Math.max(1, Math.min(50, Number.parseInt(url.searchParams.get("limit") || "20", 10) || 20));
  const cursorCreatedAt = url.searchParams.get("cursorCreatedAt");
  const cursorId = url.searchParams.get("cursorId");
  const region = (url.searchParams.get("region") || "").trim().slice(0, 80);
  const category = (url.searchParams.get("specialty") || "").trim().slice(0, 80);
  const flap = (url.searchParams.get("flap") || "").trim().slice(0, 120);
  const query = (url.searchParams.get("q") || "").trim().slice(0, 120);
  const followingOnly = url.searchParams.get("tab") === "following";
  const where = [
    "p.moderation_status='visible'",
    "p.deleted_at IS NULL",
    "sp.account_status='active'",
    "NOT EXISTS (SELECT 1 FROM user_blocks b WHERE (b.blocker_id=? AND b.blocked_id=p.author_id) OR (b.blocker_id=p.author_id AND b.blocked_id=?))",
  ];
  const bindings: any[] = [viewerId, viewerId, viewerId, viewerId, viewerId];

  if (followingOnly) {
    where.push("EXISTS (SELECT 1 FROM user_follows f WHERE f.follower_id=? AND f.followed_id=p.author_id)");
    bindings.push(viewerId);
  }
  if (region) { where.push("p.anatomical_region=?"); bindings.push(region); }
  if (category) { where.push("p.specialty_category_id=?"); bindings.push(category); }
  if (flap) { where.push("p.flap_method LIKE ?"); bindings.push("%" + flap + "%"); }
  if (query) {
    const terms = query.split(/\s+/).map(term => term.replace(/[^\p{L}\p{N}_-]/gu, "")).filter(Boolean).slice(0, 8);
    if (!terms.length) return json({ posts: [], nextCursor: null });
    const match = terms.map(term => '"' + term.replace(/"/g, '""') + '"').join(" AND ");
    where.push("social_posts_fts MATCH ?");
    bindings.push(match);
  }
  if (cursorCreatedAt && cursorId) {
    where.push("(p.created_at<? OR (p.created_at=? AND p.id<?))");
    bindings.push(cursorCreatedAt, cursorCreatedAt, cursorId);
  }

  const ftsJoin = query ? " JOIN social_posts_fts ON social_posts_fts.rowid=p.rowid" : "";
  const rows = await env.DB.prepare(
    "SELECT p.id,p.author_id AS authorId,p.post_type AS postType,p.title,p.clinical_summary AS clinicalSummary,p.approach,p.outcome,p.clinical_question AS clinicalQuestion,p.anatomical_region AS anatomicalRegion,p.pathology,p.flap_method AS flapMethod,p.age_range AS ageRange,p.sex,p.created_at AS createdAt,p.updated_at AS updatedAt,sp.handle,mp.display_name AS displayName,mp.avatar_json AS avatarJson,sp.seniority,sp.country_code AS countryCode,sc.label AS specialtyLabel,(SELECT COUNT(*) FROM post_reactions r WHERE r.post_id=p.id AND r.reaction_type='like') AS likes,(SELECT COUNT(*) FROM post_reactions r WHERE r.post_id=p.id AND r.reaction_type='insightful') AS insightful,(SELECT COUNT(*) FROM post_reactions r WHERE r.post_id=p.id AND r.reaction_type='clinical_pearl') AS clinicalPearls,(SELECT COUNT(*) FROM post_comments c WHERE c.post_id=p.id AND c.moderation_status='visible' AND c.deleted_at IS NULL) AS commentCount,(SELECT reaction_type FROM post_reactions mine WHERE mine.post_id=p.id AND mine.user_id=?) AS myReaction,(EXISTS(SELECT 1 FROM user_follows f WHERE f.follower_id=? AND f.followed_id=p.author_id)) AS isFollowing,(EXISTS(SELECT 1 FROM post_bookmarks b WHERE b.user_id=? AND b.post_id=p.id)) AS isBookmarked,p.discussion_category AS discussionCategory,(SELECT id FROM post_polls WHERE post_id=p.id) AS pollId FROM social_posts p" + ftsJoin + " JOIN social_profiles sp ON sp.user_id=p.author_id LEFT JOIN member_profiles mp ON mp.user_id=p.author_id LEFT JOIN specialty_categories sc ON sc.id=p.specialty_category_id WHERE " + where.join(" AND ") + " ORDER BY p.created_at DESC,p.id DESC LIMIT ?"
  ).bind(...bindings, limit + 1).all<any>();

  const items = rows.results || [];
  const hasMore = items.length > limit;
  if (hasMore) items.pop();
  const last = items[items.length - 1];
  return json({ posts: items, nextCursor: hasMore && last ? { createdAt: last.createdAt, id: last.id } : null });
}
