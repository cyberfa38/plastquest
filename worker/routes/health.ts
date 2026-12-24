type HealthRouteStatement = {
  first<T = unknown>(): Promise<T | null>;
};

type HealthRouteEnv = {
  DB?: { prepare(query: string): HealthRouteStatement };
  BETTER_AUTH_SECRET?: string;
  GEMINI_API_KEY?: string;
  GOOGLE_CLIENT_ID?: string;
  GOOGLE_CLIENT_SECRET?: string;
};

type HealthRouteDependencies = {
  json(data: unknown, status?: number): Response;
};

/** Handles the public health endpoint and preserves its database reachability check. */
export async function handleHealthRoute(
  request: Request,
  env: HealthRouteEnv,
  url: URL,
  dependencies: HealthRouteDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/health" || request.method !== "GET") return null;

  let databaseStatus = env.DB ? "bound" : "not_configured";
  let databaseError: string | undefined;
  if (env.DB) {
    try {
      await env.DB.prepare("SELECT 1 AS ok").first();
      databaseStatus = "reachable";
    } catch (error) {
      databaseStatus = "unavailable";
      databaseError = error instanceof Error ? error.message : "database_check_failed";
    }
  }

  const healthy = databaseStatus === "reachable";
  return dependencies.json({
    status: healthy ? "ok" : "degraded",
    service: "plastquest-api",
    auth: env.DB && env.BETTER_AUTH_SECRET ? "configured" : "not_configured",
    database: databaseStatus,
    ai: env.GEMINI_API_KEY ? "configured" : "not_configured",
    googleOAuth: env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET ? "configured" : "not_configured",
    ...(databaseError ? { databaseError } : {}),
  }, healthy ? 200 : 503);
}
