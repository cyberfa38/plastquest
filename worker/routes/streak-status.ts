type StreakStatusEnv = {
  DB?: unknown;
};

type StreakStatusSessionResult =
  | { ok: false; response: Response }
  | { ok: true; user: { id: string } };

type VerifiedStreakStatus = {
  currentStreak: number;
  longestStreak: number;
  activeToday: boolean;
  lastActivityDay: string | null;
  claimedMilestones: number[];
  newlyAwardedMilestones: number[];
  milestoneAwardedXP: number;
};

type StreakStatusDependencies = {
  requireSession(request: Request, origin: string): Promise<StreakStatusSessionResult>;
  ensureProfile(user: { id: string }): Promise<unknown>;
  recordVerifiedActivityAndSyncStreak(userId: string, source: null): Promise<VerifiedStreakStatus>;
  json(data: unknown, status?: number): Response;
};

/** Returns the authenticated member's server-verified UTC streak status. */
export async function handleStreakStatusRoute(
  request: Request,
  env: StreakStatusEnv,
  url: URL,
  dependencies: StreakStatusDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/streaks/status" || request.method !== "GET") return null;

  const sessionResult = await dependencies.requireSession(request, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;

  await dependencies.ensureProfile(sessionResult.user);
  if (!env.DB) return dependencies.json({ error: "database_not_configured" }, 503);

  const status = await dependencies.recordVerifiedActivityAndSyncStreak(sessionResult.user.id, null);
  return dependencies.json({
    ...status,
    nextMilestone: [3, 7, 14, 30].find(days => days > status.currentStreak) || null,
  });
}
