type EntitlementsSessionResult =
  | { ok: false; response: Response }
  | { ok: true; user: { id: string; name?: string | null } };

type EntitlementsDependencies = {
  requireSession(request: Request, origin: string): Promise<EntitlementsSessionResult>;
  ensureProfile(user: { id: string; name?: string | null }): Promise<void>;
  entitlementPayload(userId: string): Promise<unknown>;
  json(data: unknown, status?: number): Response;
};

/** Handles the authenticated subscription and AI-feature entitlement summary. */
export async function handleEntitlementsRoute(
  request: Request,
  url: URL,
  dependencies: EntitlementsDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/entitlements" || request.method !== "GET") return null;

  const sessionResult = await dependencies.requireSession(request, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;

  await dependencies.ensureProfile(sessionResult.user);
  try {
    return dependencies.json(await dependencies.entitlementPayload(sessionResult.user.id));
  } catch (error) {
    console.error("Entitlement read failed", error instanceof Error ? error.message : String(error));
    return dependencies.json({ error: "entitlements_unavailable" }, 503);
  }
}
