/** Authenticated PLAST Rounds notification list and read-state routes. */
type NotificationsEnv = {
  ASSETS: { fetch(request: Request): Promise<Response> };
  DB?: {
    prepare(query: string): {
      bind(...values: unknown[]): {
        all<T = unknown>(): Promise<{ results: T[] }>;
        run(): Promise<unknown>;
      };
    };
  };
};
type JsonResponse = (body: unknown, status?: number) => Response;
type SessionResult = (request: Request, env: NotificationsEnv, origin: string) => Promise<any>;
type IsRoundsRecord = (value: unknown) => boolean;

export async function handleRoundsNotificationsRoute(
  request: Request,
  env: NotificationsEnv,
  url: URL,
  json: JsonResponse,
  requireSession: SessionResult,
  isRoundsRecord: IsRoundsRecord,
): Promise<Response | null> {
  if (url.pathname === "/api/rounds/notifications" && request.method === "GET") {
    const sessionResult = await requireSession(request, env, url.origin);
    if (sessionResult.ok === false) return sessionResult.response;
    const viewerId = sessionResult.user.id;
    const limit = Math.max(1, Math.min(50, Number.parseInt(url.searchParams.get("limit") || "30", 10) || 30));
    const rows = await env.DB!.prepare("SELECT n.id,n.kind,n.actor_id AS actorId,n.payload_json AS payloadJson,n.created_at AS createdAt,n.read_at AS readAt,actorSp.handle AS actorHandle,actorMp.display_name AS actorDisplayName,p.title AS postTitle,c.body AS commentBody,SUM(CASE WHEN n.read_at IS NULL THEN 1 ELSE 0 END) OVER () AS unreadCount FROM notifications n LEFT JOIN social_profiles actorSp ON actorSp.user_id=n.actor_id LEFT JOIN member_profiles actorMp ON actorMp.user_id=n.actor_id LEFT JOIN social_posts p ON p.id=n.post_id LEFT JOIN post_comments c ON c.id=n.comment_id WHERE n.recipient_id=? AND (n.actor_id IS NULL OR NOT EXISTS(SELECT 1 FROM user_blocks b WHERE (b.blocker_id=? AND b.blocked_id=n.actor_id) OR (b.blocker_id=n.actor_id AND b.blocked_id=?))) ORDER BY n.created_at DESC,n.id DESC LIMIT ?")
      .bind(viewerId, viewerId, viewerId, limit).all<any>();
    const notifications = rows.results || [];
    return json({ notifications, unreadCount: notifications[0]?.unreadCount || 0 });
  }

  if (url.pathname === "/api/rounds/notifications/read" && request.method === "POST") {
    const sessionResult = await requireSession(request, env, url.origin);
    if (sessionResult.ok === false) return sessionResult.response;
    if (!env.DB) return json({ error: "database_not_configured" }, 503);
    let body: any;
    try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
    if (!isRoundsRecord(body)) return json({ error: "invalid_json" }, 400);
    if (body.markAll === true) {
      await env.DB!.prepare("UPDATE notifications SET read_at=COALESCE(read_at,CURRENT_TIMESTAMP) WHERE recipient_id=?").bind(sessionResult.user.id).run();
    } else if (typeof body.notificationId === "string" && body.notificationId) {
      await env.DB!.prepare("UPDATE notifications SET read_at=COALESCE(read_at,CURRENT_TIMESTAMP) WHERE id=? AND recipient_id=?").bind(body.notificationId, sessionResult.user.id).run();
    } else {
      return json({ error: "invalid_notification_read_request" }, 400);
    }
    return json({ updated: true });
  }

  return null;
}
