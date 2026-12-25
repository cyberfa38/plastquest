type ProfileRouteUser = { id: string; name?: string | null; email?: string | null };
type ProfileRouteSessionResult =
  | { ok: false; response: Response }
  | { ok: true; user: ProfileRouteUser };

type ProfileRouteStatement = {\n  bind(...values: unknown[]): ProfileRouteStatement;\n  first<T = unknown>(): Promise<T | null>;\n};\n\ntype ProfileRouteEnv = {
  DB?: {
    prepare(query: string): {
      bind(...values: unknown[]): {
        first<T = unknown>(): Promise<T | null>;
      };
    };
    batch(statements: unknown[]): Promise<Array<{ meta?: { changes?: number } }>>;
  };
};

type ProfileRouteDependencies = {
  requireSession(request: Request, origin: string): Promise<ProfileRouteSessionResult>;
  ensureProfile(user: ProfileRouteUser): Promise<unknown>;
  json(data: unknown, status?: number): Response;
};

/** Handles the authenticated member profile read and display-name update endpoints. */
export async function handleProfileRoute(
  request: Request,
  env: ProfileRouteEnv,
  url: URL,
  dependencies: ProfileRouteDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/me" && url.pathname !== "/api/profile") return null;

  if (request.method !== "GET" && request.method !== "POST") {
    return dependencies.json({ error: "method_not_allowed" }, 405);
  }

  const sessionResult = await dependencies.requireSession(request, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;

  const user = sessionResult.user;
  let updatedName: string | undefined;

  if (url.pathname === "/api/profile" && request.method === "POST") {
    if (!env.DB) return dependencies.json({ error: "database_not_configured" }, 503);

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return dependencies.json({ error: "invalid_json" }, 400);
    }

    const displayName = (body as { displayName?: unknown })?.displayName;
    const normalizedName = typeof displayName === "string" ? displayName.trim().replace(/ +/g, " ") : "";
    if (normalizedName.length < 2 || normalizedName.length > 40) {
      return dependencies.json({ error: "invalid_display_name", message: "Name must be 2–40 characters." }, 400);
    }

    await dependencies.ensureProfile(user);
    const results = await env.DB.batch([
      env.DB.prepare("UPDATE member_profiles SET display_name=?,name_change_count=name_change_count+1,name_change_used=CASE WHEN name_change_count+1>=2 THEN 1 ELSE 0 END,updated_at=CURRENT_TIMESTAMP WHERE user_id=? AND name_change_count<2")
        .bind(normalizedName, user.id),
      env.DB.prepare("UPDATE user SET name=?,updatedAt=CURRENT_TIMESTAMP WHERE id=? AND EXISTS(SELECT 1 FROM member_profiles WHERE user_id=? AND name_change_count<=2 AND display_name=?)")
        .bind(normalizedName, user.id, user.id, normalizedName),
    ]);
    if (!(results[0]?.meta?.changes || 0)) {
      return dependencies.json({ error: "name_change_limit_reached", message: "You have used both display-name changes." }, 409);
    }
    updatedName = normalizedName;
  }

  await dependencies.ensureProfile(user);
  const profile = await env.DB!.prepare(
    "SELECT user_id, display_name, role, created_at, updated_at FROM member_profiles WHERE user_id = ?"
  ).bind(user.id).first();

  return dependencies.json({
    user: { id: user.id, name: updatedName || user.name, email: user.email },
    profile,
  });
}
