/** Authenticated community member discovery route. */
import type { Env } from "../index";

type JsonResponse = (body: unknown, status?: number) => Response;
type SessionResult = (request: Request, env: Env, origin: string) => Promise<any>;

export async function handleRoundsMembersRoute(
  request: Request,
  env: Env,
  url: URL,
  json: JsonResponse,
  requireSession: SessionResult,
): Promise<Response | null> {
  if (url.pathname !== "/api/rounds/members" || request.method !== "GET") return null;

  const sessionResult = await requireSession(request, env, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  if (!env.DB) return json({ error: "database_not_configured" }, 503);

  const viewerId = sessionResult.user.id;
  const query = (url.searchParams.get("q") || "").trim().slice(0, 80).toLowerCase();
  const specialty = (url.searchParams.get("specialty") || "").trim().slice(0, 80);
  const country = (url.searchParams.get("country") || "").trim().slice(0, 2).toUpperCase();
  const limit = Math.max(1, Math.min(50, Number.parseInt(url.searchParams.get("limit") || "30", 10) || 30));
  const where = [
    "sp.account_status='active'",
    "sp.user_id<>?",
    "NOT EXISTS(SELECT 1 FROM user_blocks b WHERE (b.blocker_id=? AND b.blocked_id=sp.user_id) OR (b.blocker_id=sp.user_id AND b.blocked_id=?))"
  ];
  const bindings: any[] = [viewerId, viewerId, viewerId];
  if (query) {
    where.push("(lower(sp.handle) LIKE ? OR lower(mp.display_name) LIKE ? OR lower(sp.bio) LIKE ?)");
    bindings.push("%" + query + "%", "%" + query + "%", "%" + query + "%");
  }
  if (specialty) {
    where.push("sp.specialty_category_id=?");
    bindings.push(specialty);
  }
  if (country) {
    where.push("sp.country_code=?");
    bindings.push(country);
  }
  const rows = await env.DB.prepare(
    "SELECT sp.user_id AS userId,sp.handle,sp.bio,sp.seniority,sp.country_code AS countryCode,sp.specialty_category_id AS specialtyCategoryId,sc.label AS specialtyLabel,mp.display_name AS displayName,mp.avatar_json AS avatarJson,(SELECT COUNT(*) FROM user_follows followers WHERE followers.followed_id=sp.user_id) AS followerCount,EXISTS(SELECT 1 FROM user_follows following WHERE following.follower_id=? AND following.followed_id=sp.user_id) AS isFollowing FROM social_profiles sp LEFT JOIN member_profiles mp ON mp.user_id=sp.user_id LEFT JOIN specialty_categories sc ON sc.id=sp.specialty_category_id WHERE " + where.join(" AND ") + " ORDER BY followerCount DESC,sp.handle COLLATE NOCASE LIMIT ?"
  ).bind(viewerId, ...bindings, limit).all<any>();

  return json({ members: rows.results || [] });
}
