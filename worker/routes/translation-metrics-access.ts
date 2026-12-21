type TranslationMetricsSessionResult =
  | { ok: false; response: Response }
  | { ok: true; user: { email?: string | null } };

type TranslationMetricsAccessEnv = {
  TRANSLATION_METRICS_ADMIN_EMAILS?: string;
};

type TranslationMetricsAccessDependencies = {
  requireSession(request: Request, origin: string): Promise<TranslationMetricsSessionResult>;
  json(data: unknown, status?: number): Response;
};

/** Handles the session-protected translation metrics access check. */
export async function handleTranslationMetricsAccessRoute(
  request: Request,
  env: TranslationMetricsAccessEnv,
  url: URL,
  dependencies: TranslationMetricsAccessDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/admin/translation-metrics/access" || request.method !== "GET") return null;

  const sessionResult = await dependencies.requireSession(request, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;

  const allowedEmails = (env.TRANSLATION_METRICS_ADMIN_EMAILS || "")
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);
  const userEmail = (sessionResult.user.email || "").trim().toLowerCase();

  return allowedEmails.includes(userEmail)
    ? dependencies.json({ allowed: true })
    : dependencies.json({ error: "forbidden" }, 403);
}
