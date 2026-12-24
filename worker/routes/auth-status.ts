type AuthStatusRouteEnv = {
  DB?: unknown;
  BETTER_AUTH_SECRET?: string;
  BETTER_AUTH_URL?: string;
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
  TRANSLATION_METRICS_ADMIN_EMAILS?: string;
};

type AuthStatusSession = {
  user?: { email?: unknown } | null;
};

type AuthStatusRouteDependencies = {
  json(data: unknown, status?: number): Response;
  createAuth(env: AuthStatusRouteEnv): {
    api: {
      getSession(input: { headers: Headers }): Promise<AuthStatusSession | null>;
    };
  };
};

/** Reports safe auth configuration publicly and detailed diagnostics only to configured admins. */
export async function handleAuthStatusRoute(
  request: Request,
  env: AuthStatusRouteEnv,
  url: URL,
  dependencies: AuthStatusRouteDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/auth-status") return null;

  const cookieHeader = request.headers.get("cookie") || "";
  const configured = !!env.DB && !!env.BETTER_AUTH_SECRET;
  const googleConfigured = !!env.GOOGLE_CLIENT_ID && !!env.GOOGLE_CLIENT_SECRET;
  let activeSession: AuthStatusSession | null = null;
  let sessionError: string | undefined;
  if (configured) {
    try {
      activeSession = await dependencies.createAuth(env).api.getSession({ headers: request.headers });
    } catch (error) {
      sessionError = error instanceof Error ? error.message : "session_check_error";
    }
  }

  const sessionFound = !!activeSession?.user;
  const safeState = { configured, googleConfigured, sessionFound };
  const allowedEmails = (env.TRANSLATION_METRICS_ADMIN_EMAILS || "")
    .split(",").map(value => value.trim().toLowerCase()).filter(Boolean);
  const sessionEmail = String(activeSession?.user?.email || "").trim().toLowerCase();
  if (!sessionFound || !sessionEmail || !allowedEmails.includes(sessionEmail)) {
    return dependencies.json(safeState);
  }

  const cookieNames = cookieHeader.split(";").map(value => value.trim().split("=")[0]).filter(Boolean);
  return dependencies.json({
    ...safeState,
    databaseConfigured: !!env.DB,
    secretConfigured: !!env.BETTER_AUTH_SECRET,
    requestOrigin: url.origin,
    canonicalAuthUrl: env.BETTER_AUTH_URL || "https://plastquest.frknyldz38.workers.dev",
    cookiePresent: cookieHeader.length > 0,
    cookieNames,
    sessionError,
  });
}
