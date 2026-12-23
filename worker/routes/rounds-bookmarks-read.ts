/** Authenticated saved community posts listing route. */
import type { Env } from "../index";

type JsonResponse = (body: unknown, status?: number) => Response;
type SessionResult = (request: Request, env: Env, origin: string) => Promise<any>;

export async function handleRoundsBookmarksReadRoute(
  request: Request,
  env: Env,
  url: URL,
  json: JsonResponse,
  requireSession: SessionResult,
): Promise<Response | null> {
  if (url.pathname !== "/api/rounds/bookmarks" || request.method !== "GET") return null;

  const sessionResult = await requireSession(request, env, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  const viewerId = sessionResult.user.id;
  const limit = Math.max(1, Math.min(50, Number.parseInt(url.searchParams.get("limit") || "25", 10) || 25));
  const rows = await env.DB!.prepare(
    "SELECT p.id,p.author_id AS authorId,p.post_type AS postType,p.title,p.clinical_summary AS clinicalSummary,p.approach,p.outcome,p.clinical_question AS clinicalQuestion,p.anatomical_region AS anatomicalRegion,p.pathology,p.flap_method AS flapMethod,p.age_range AS ageRange,p.sex,p.created_at AS createdAt,sp.handle,mp.display_name AS displayName,mp.avatar_json AS avatarJson,sp.seniority,sp.country_code AS countryCode,sc.label AS specialtyLabel,(SELECT COUNT(*) FROM post_reactions r WHERE r.post_id=p.id AND r.reaction_type='like') AS likes,(SELECT COUNT(*) FROM post_reactions r WHERE r.post_id=p.id AND r.reaction_type='insightful') AS insightful,(SELECT COUNT(*) FROM post_reactions r WHERE r.post_id=p.id AND r.reaction_type='clinical_pearl') AS clinicalPearls,(SELECT COUNT(*) FROM post_comments c WHERE c.post_id=p.id AND c.moderation_status='visible' AND c.deleted_at IS NULL) AS commentCount,(SELECT reaction_type FROM post_reactions mine WHERE mine.post_id=p.id AND mine.user_id=?) AS myReaction,EXISTS(SELECT 1 FROM user_follows f WHERE f.follower_id=? AND f.followed_id=p.author_id) AS isFollowing,1 AS isBookmarked,p.discussion_category AS discussionCategory,(SELECT id FROM post_polls WHERE post_id=p.id) AS pollId FROM post_bookmarks b JOIN social_posts p ON p.id=b.post_id JOIN social_profiles sp ON sp.user_id=p.author_id LEFT JOIN member_profiles mp ON mp.user_id=p.author_id LEFT JOIN specialty_categories sc ON sc.id=p.specialty_category_id WHERE b.user_id=? AND p.moderation_status='visible' AND p.deleted_at IS NULL AND sp.account_status='active' AND NOT EXISTS(SELECT 1 FROM user_blocks block WHERE (block.blocker_id=? AND block.blocked_id=p.author_id) OR (block.blocker_id=p.author_id AND block.blocked_id=?)) ORDER BY b.created_at DESC,b.post_id DESC LIMIT ?"
  ).bind(viewerId, viewerId, viewerId, viewerId, viewerId, limit).all<any>();

  return json({ posts: rows.results || [] });
}
