/** Authenticated community follow/unfollow mutation route. */
import type { Env } from "../index";

type JsonResponse = (body: unknown, status?: number) => Response;
type SessionResult = (request: Request, env: Env, origin: string) => Promise<any>;

export async function handleRoundsFollowsWriteRoute(
  request: Request,
  env: Env,
  url: URL,
  json: JsonResponse,
  requireSession: SessionResult,
  isRoundsRecord: (value: unknown) => value is Record<string, unknown>,
  ensureSocialProfile: (env: Env, user: any) => Promise<unknown>,
  uuidV7: () => string,
): Promise<Response | null> {
  if (url.pathname !== "/api/rounds/follows" || request.method !== "POST") return null;

  const sessionResult = await requireSession(request, env, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  await ensureSocialProfile(env, sessionResult.user);
  let body: any;
  try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
  if (!isRoundsRecord(body)) return json({ error: "invalid_json" }, 400);
  const followedId = typeof body.userId === "string" ? body.userId : "";
  if (!followedId || followedId === sessionResult.user.id) return json({ error: "invalid_follow_target" }, 400);
  const action = body.action === "unfollow" ? "unfollow" : "follow";

  if (action === "unfollow") {
    await env.DB!.prepare("DELETE FROM user_follows WHERE follower_id=? AND followed_id=?")
      .bind(sessionResult.user.id, followedId).run();
  } else {
    const target = await env.DB!.prepare(
      "SELECT account_status,EXISTS(SELECT 1 FROM user_blocks b WHERE (b.blocker_id=? AND b.blocked_id=social_profiles.user_id) OR (b.blocker_id=social_profiles.user_id AND b.blocked_id=?)) AS is_blocked FROM social_profiles WHERE user_id=?"
    ).bind(sessionResult.user.id, sessionResult.user.id, followedId)
      .first<{ account_status: string; is_blocked: number }>();
    if (!target) return json({ error: "user_not_found" }, 404);
    if (target.is_blocked) return json({ error: "user_blocked" }, 403);
    if (target.account_status !== "active") return json({ error: "user_unavailable" }, 403);
    const followed = await env.DB!.prepare("INSERT OR IGNORE INTO user_follows(follower_id,followed_id) VALUES(?,?)")
      .bind(sessionResult.user.id, followedId).run();
    if (followed.meta?.changes) {
      await env.DB!.prepare("INSERT INTO notifications(id,recipient_id,actor_id,kind,payload_json) VALUES(?,?,?,'new_follower','{}')")
        .bind(uuidV7(), followedId, sessionResult.user.id).run();
    }
  }

  return json({ updated: true, following: action === "follow" });
}
