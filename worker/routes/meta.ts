/** Public application metadata. This route intentionally performs no database or network work. */
type MetaRouteEnv = {
  DB?: unknown;
  BETTER_AUTH_SECRET?: string;
};

export function handleMetaRoute(request: Request, env: MetaRouteEnv, url: URL): Response | null {
  if (url.pathname !== "/api/meta" || request.method !== "GET") return null;

  return Response.json({
    name: "PLASTQUEST",
    stage: "private-beta-prototype",
    membership: "preview",
    authentication: env.DB && env.BETTER_AUTH_SECRET ? "configured" : "not_configured",
    cloudProgress: env.DB ? "v1" : "not_configured",
  });
}
