type AccountDeletionUser = { id: string; email?: string | null };
type AccountDeletionSessionResult =
  | { ok: false; response: Response }
  | { ok: true; user: AccountDeletionUser };

type AccountDeletionStatement = {
  bind(...values: unknown[]): AccountDeletionStatement;
};

type AccountDeletionEnv = {
  DB?: {
    prepare(query: string): AccountDeletionStatement;
    batch(statements: AccountDeletionStatement[]): Promise<unknown>;
  };
};

type AccountDeletionDependencies = {
  requireSession(request: Request, origin: string): Promise<AccountDeletionSessionResult>;
  json(data: unknown, status?: number): Response;
};

/** Handles permanent deletion of the authenticated account and its associated data. */
export async function handleAccountDeletionRoute(
  request: Request,
  env: AccountDeletionEnv,
  url: URL,
  dependencies: AccountDeletionDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/account" || request.method !== "DELETE") return null;

  const sessionResult = await dependencies.requireSession(request, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  if (!env.DB) return dependencies.json({ error: "database_not_configured" }, 503);

  const userId = sessionResult.user.id;
  const email = (sessionResult.user.email || "").trim();

  try {
    await env.DB.batch([
      env.DB.prepare("DELETE FROM friend_challenge_attempts WHERE user_id=? OR challenge_id IN (SELECT id FROM friend_challenges WHERE challenger_id=? OR challenged_id=?)").bind(userId, userId, userId),
      env.DB.prepare("DELETE FROM member_friends WHERE user_id=? OR friend_user_id=?").bind(userId, userId),
      env.DB.prepare("DELETE FROM member_reports WHERE reporter_user_id=? OR reported_user_id=?").bind(userId, userId),
      env.DB.prepare("DELETE FROM friend_challenges WHERE challenger_id=? OR challenged_id=?").bind(userId, userId),
      env.DB.prepare("DELETE FROM verified_rematch_questions WHERE user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM verified_boss_exam_attempts WHERE user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM verified_study_sessions WHERE user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM verified_flashcard_reviews WHERE user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM verified_flashcard_daily_rewards WHERE user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM verified_flap_drill_sessions WHERE user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM verified_flap_drill_daily_rewards WHERE user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM verified_activity_days WHERE user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM ai_oral_exam_sessions WHERE user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM ai_evaluations WHERE user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM ai_evaluation_usage WHERE user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM ai_request_idempotency WHERE user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM ai_usage_reservations WHERE user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM ai_feature_usage WHERE user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM tts_usage_daily WHERE user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM audio_transcription_reservations WHERE user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM audio_transcription_usage WHERE user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM translation_user_usage_daily WHERE user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM subscription_events WHERE app_user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM progress_sync_snapshots WHERE user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM progress_sync_state WHERE user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM user_entitlements WHERE user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM memberships WHERE user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM xp_transactions WHERE user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM topic_progress WHERE user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM case_progress WHERE user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM boss_exam_attempts WHERE user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM weak_points WHERE user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM session WHERE userId=?").bind(userId),
      env.DB.prepare("DELETE FROM account WHERE userId=?").bind(userId),
      env.DB.prepare("DELETE FROM verification WHERE identifier=? OR (length(identifier)>length(?) AND substr(identifier,-length(?))=? AND substr(identifier,-length(?)-1,1) IN (':','/'))").bind(email, email, email, email, email),
      env.DB.prepare("DELETE FROM member_profiles WHERE user_id=?").bind(userId),
      env.DB.prepare("DELETE FROM user WHERE id=?").bind(userId),
    ]);

    const response = dependencies.json({ deleted: true });
    const headers = new Headers(response.headers);
    const cookieNames = (request.headers.get("cookie") || "")
      .split(";")
      .map(value => value.trim().split("=")[0])
      .filter(name => /session_token(?:\.sig)?$/i.test(name));
    for (const name of cookieNames) {
      headers.append("set-cookie", name + "=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT");
    }
    return new Response(response.body, { status: response.status, headers });
  } catch (error) {
    console.error("Account deletion failed", error instanceof Error ? error.message : String(error));
    return dependencies.json({ error: "account_deletion_failed" }, 500);
  }
}
