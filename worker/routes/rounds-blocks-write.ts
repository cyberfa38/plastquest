/** Authenticated community member block/unblock mutation route. */
import type { Env } from "../index";

type JsonResponse = (body: unknown, status?: number) => Response;
type SessionResult = (request: Request, env: Env, origin: string) => Promise<any>;

export async function handleRoundsBlocksWriteRoute(
  request: Request,
  env: Env,
  url: URL,
  json: JsonResponse,
  requireSession: SessionResult,
  isRoundsRecord: (value: unknown) => value is Record<string, unknown>,
): Promise<Response | null> {
  if (url.pathname !== "/api/rounds/blocks" || request.method !== "POST") return null;

  const sessionResult = await requireSession(request, env, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  let body: any;
  try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
  if (!isRoundsRecord(body)) return json({ error: "invalid_json" }, 400);
  const blockedId = typeof body.userId === "string" ? body.userId : "";
  if (!blockedId || blockedId === sessionResult.user.id) return json({ error: "invalid_block_target" }, 400);
  const action = body.action === "unblock" ? "unblock" : "block";

  if (action === "unblock") {
    await env.DB!.prepare("DELETE FROM user_blocks WHERE blocker_id=? AND blocked_id=?").bind(sessionResult.user.id, blockedId).run();
  } else {
    const target = await env.DB!.prepare("SELECT 1 FROM user WHERE id=?").bind(blockedId).first();
    if (!target) return json({ error: "user_not_found" }, 404);
    await env.DB!.batch([
      env.DB!.prepare("INSERT OR IGNORE INTO user_blocks(blocker_id,blocked_id) VALUES(?,?)").bind(sessionResult.user.id, blockedId),
      env.DB!.prepare("DELETE FROM user_follows WHERE (follower_id=? AND followed_id=?) OR (follower_id=? AND followed_id=?)").bind(sessionResult.user.id, blockedId, blockedId, sessionResult.user.id),
    ]);
  }

  return json({ updated: true, blocked: action === "block" });
}
