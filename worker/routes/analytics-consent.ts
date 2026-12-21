type AnalyticsConsentStatement = {
  bind(...values: unknown[]): AnalyticsConsentStatement;
  first<T = unknown>(): Promise<T | null>;
  run(): Promise<unknown>;
};

type AnalyticsConsentEnv = {
  DB?: { prepare(query: string): AnalyticsConsentStatement };
};

type AnalyticsConsentSessionResult =
  | { ok: false; response: Response }
  | { ok: true; user: { id: string; name?: string | null; email?: string | null } };

type AnalyticsConsentDependencies = {
  requireSession(request: Request, origin: string): Promise<AnalyticsConsentSessionResult>;
  ensureProfile(user: { id: string; name?: string | null }): Promise<void>;
  json(data: unknown, status?: number): Response;
};

/** Handles the authenticated account analytics-consent endpoint. */
export async function handleAnalyticsConsentRoute(
  request: Request,
  env: AnalyticsConsentEnv,
  url: URL,
  dependencies: AnalyticsConsentDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/account/analytics-consent" || !["GET", "POST"].includes(request.method)) return null;

  const { requireSession, ensureProfile, json } = dependencies;
  const sessionResult = await requireSession(request, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  if (!env.DB) return json({ error: "database_not_configured" }, 503);
  const user = sessionResult.user;
  await ensureProfile(user);

  if (request.method === "GET") {
    const profile = await env.DB.prepare(
      "SELECT analytics_consent AS consent, analytics_consent_updated_at AS updatedAt FROM member_profiles WHERE user_id=?"
    ).bind(user.id).first<{ consent: number; updatedAt: string | null }>();
    return json({ consent: !!profile?.consent, updatedAt: profile?.updatedAt ?? null });
  }

  let body: any;
  try { body = await request.json(); } catch { return json({ error: "invalid_request" }, 400); }
  if (typeof body?.consent !== "boolean") return json({ error: "invalid_consent_value" }, 400);
  await env.DB.prepare(
    "UPDATE member_profiles SET analytics_consent=?,analytics_consent_updated_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP WHERE user_id=?"
  ).bind(body.consent ? 1 : 0, user.id).run();
  return json({ consent: body.consent, updated: true });
}
