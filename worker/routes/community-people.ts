type CommunityPeopleStatement = {
  bind(...values: unknown[]): CommunityPeopleStatement;
  all<T = unknown>(): Promise<{ results: T[] }>;
};
type CommunityPeopleEnv = { DB?: { prepare(query: string): CommunityPeopleStatement } };
type CommunityPeopleUser = { id: string };
type CommunityPeopleDependencies = {
  json(body: unknown, status?: number): Response;
  readAvatarConfig(raw: string | null | undefined): unknown;
};

/** Handles public professional-profile discovery while preserving the existing D1 query. */
export async function handleCommunityPeopleRoute(
  request: Request,
  env: CommunityPeopleEnv,
  url: URL,
  user: CommunityPeopleUser,
  dependencies: CommunityPeopleDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/community/people" || request.method !== "GET") return null;

  const { json, readAvatarConfig } = dependencies;
  const query = (url.searchParams.get("q") || "").trim().replace(/[%_\\\\]/g, " ").slice(0, 80);
  const country = (url.searchParams.get("country") || "").trim().slice(0, 100);
  const institution = (url.searchParams.get("institution") || "").trim().slice(0, 180);
  if (query.length === 1) return json({ people: [] });

  const rows = await env.DB!.prepare("SELECT p.user_id,p.display_name,p.avatar_json,CASE WHEN p.show_country=1 THEN p.country_name ELSE NULL END AS country_name,CASE WHEN p.show_university=1 THEN p.university_name ELSE NULL END AS university_name,CASE WHEN p.show_institution=1 THEN p.current_institution_name ELSE NULL END AS institution_name,CASE WHEN EXISTS(SELECT 1 FROM member_friends f WHERE f.status='accepted' AND ((f.user_id=? AND f.friend_user_id=p.user_id) OR (f.user_id=p.user_id AND f.friend_user_id=?))) THEN 'accepted' WHEN EXISTS(SELECT 1 FROM member_friends f WHERE f.status='pending' AND ((f.user_id=? AND f.friend_user_id=p.user_id) OR (f.user_id=p.user_id AND f.friend_user_id=?))) THEN 'pending' ELSE 'none' END AS friend_status FROM member_profiles p WHERE p.professional_profile_public=1 AND (?='' OR p.display_name LIKE ?) AND (?='' OR (p.show_country=1 AND p.country_name LIKE ?)) AND (?='' OR (p.show_university=1 AND p.university_name LIKE ?)) AND (?='' OR (p.show_institution=1 AND p.current_institution_name LIKE ?)) AND NOT EXISTS(SELECT 1 FROM member_friends b WHERE b.status='blocked' AND ((b.user_id=? AND b.friend_user_id=p.user_id) OR (b.friend_user_id=? AND b.user_id=p.user_id))) ORDER BY CASE WHEN p.user_id=? THEN 0 ELSE 1 END,p.display_name LIMIT 30")
    .bind(user.id, user.id, user.id, user.id, query, query ? "%" + query + "%" : "", country, country ? "%" + country + "%" : "", url.searchParams.get("university") || "", url.searchParams.get("university") ? "%" + url.searchParams.get("university") + "%" : "", institution, institution ? "%" + institution + "%" : "", user.id, user.id, user.id).all<any>();

  const people = (rows.results || []).map((row: any) => ({
    userId: row.user_id,
    displayName: row.display_name,
    avatar: readAvatarConfig(row.avatar_json),
    country: row.country_name,
    university: row.university_name,
    institution: row.institution_name,
    friendStatus: row.friend_status,
    isYou: row.user_id === user.id,
  }));
  return json({ people });
}
