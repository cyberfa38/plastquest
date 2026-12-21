type AdminMembersStatement = {
  bind(...values: unknown[]): AdminMembersStatement;
  first<T = unknown>(): Promise<T | null>;
  all<T = unknown>(): Promise<{ results: T[] }>;
};

type AdminMembersEnv = {
  DB?: { prepare(query: string): AdminMembersStatement };
  TRANSLATION_METRICS_ADMIN_EMAILS?: string;
};

type AdminMembersSessionResult =
  | { ok: false; response: Response }
  | { ok: true; user: { email?: string | null } };

type AdminMembersDependencies = {
  requireSession(request: Request, origin: string): Promise<AdminMembersSessionResult>;
  json(data: unknown, status?: number): Response;
};

/** Handles the admin-only member directory endpoint. Returns null when the route does not match. */
export async function handleAdminMembersRoute(
  request: Request,
  env: AdminMembersEnv,
  url: URL,
  dependencies: AdminMembersDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/admin/members" || request.method !== "GET") return null;

  const { requireSession, json } = dependencies;
  const sessionResult = await requireSession(request, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;

  const allowedEmails = (env.TRANSLATION_METRICS_ADMIN_EMAILS || "")
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);
  const userEmail = (sessionResult.user.email || "").trim().toLowerCase();
  if (!userEmail || !allowedEmails.includes(userEmail)) return json({ error: "forbidden" }, 403);
  if (!env.DB) return json({ error: "database_not_configured" }, 503);

  const query = (url.searchParams.get("q") || "").trim().slice(0, 100);
  const offset = Math.max(0, Math.min(100000, Number.parseInt(url.searchParams.get("offset") || "0", 10) || 0));
  const pattern = "%" + query.toLowerCase() + "%";
  const filterSql = query
    ? "WHERE lower(u.name) LIKE ? OR lower(COALESCE(p.display_name,'')) LIKE ? OR lower(u.email) LIKE ?"
    : "";
  const bindings = query ? [pattern, pattern, pattern] : [];
  const [total, members] = await Promise.all([
    env.DB.prepare("SELECT COUNT(*) AS count FROM user u LEFT JOIN member_profiles p ON p.user_id=u.id " + filterSql)
      .bind(...bindings)
      .first<{ count: number }>(),
    env.DB.prepare("SELECT u.name,u.email,u.createdAt AS joinedAt,p.display_name AS displayName,p.role,COALESCE(e.plan,'free') AS plan,COALESCE(e.status,'active') AS membershipStatus,(SELECT MAX(s.createdAt) FROM session s WHERE s.userId=u.id) AS lastSignInAt FROM user u LEFT JOIN member_profiles p ON p.user_id=u.id LEFT JOIN user_entitlements e ON e.user_id=u.id " + filterSql + " ORDER BY julianday(u.createdAt) DESC LIMIT 50 OFFSET ?")
      .bind(...bindings, offset)
      .all(),
  ]);

  return json({ total: total?.count ?? 0, offset, limit: 50, members: members.results });
}
