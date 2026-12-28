type DirectMessageStatement = {
  bind(...values: unknown[]): DirectMessageStatement;
  first<T = unknown>(): Promise<T | null>;
  run(): Promise<unknown>;
  all<T = unknown>(): Promise<{ results: T[] }>;
};
type DirectMessageEnv = { DB?: { prepare(query: string): DirectMessageStatement } };
type DirectMessageUser = { id: string };
type DirectMessageDependencies = {
  json(body: unknown, status?: number): Response;
  readAvatarConfig(raw: string | null | undefined): unknown;
};

/** Handles authenticated direct-message conversations and message delivery. */
export async function handleDirectMessagesRoute(
  request: Request,
  env: DirectMessageEnv,
  url: URL,
  user: DirectMessageUser,
  dependencies: DirectMessageDependencies,
): Promise<Response | null> {
  const { json, readAvatarConfig } = dependencies;

  if (url.pathname === "/api/messages/conversations" && request.method === "GET") {
    const rows = await env.DB!.prepare("SELECT c.id,c.updated_at AS updatedAt,CASE WHEN c.user_low=? THEN c.user_high ELSE c.user_low END AS otherUserId,p.display_name AS otherDisplayName,p.avatar_json AS otherAvatar,(SELECT body FROM direct_messages m WHERE m.conversation_id=c.id AND m.deleted_at IS NULL ORDER BY m.created_at DESC,m.id DESC LIMIT 1) AS lastMessage,(SELECT created_at FROM direct_messages m WHERE m.conversation_id=c.id AND m.deleted_at IS NULL ORDER BY m.created_at DESC,m.id DESC LIMIT 1) AS lastMessageAt,(SELECT COUNT(*) FROM direct_messages m WHERE m.conversation_id=c.id AND m.recipient_id=? AND m.read_at IS NULL AND m.deleted_at IS NULL) AS unreadCount FROM direct_conversations c JOIN member_profiles p ON p.user_id=CASE WHEN c.user_low=? THEN c.user_high ELSE c.user_low END WHERE (c.user_low=? OR c.user_high=?) AND NOT EXISTS(SELECT 1 FROM member_friends b WHERE b.status='blocked' AND ((b.user_id=? AND b.friend_user_id=p.user_id) OR (b.friend_user_id=? AND b.user_id=p.user_id))) ORDER BY COALESCE(lastMessageAt,c.updated_at) DESC LIMIT 50")
      .bind(user.id, user.id, user.id, user.id, user.id, user.id, user.id).all<any>();
    return json({ conversations: rows.results || [] });
  }

  if (url.pathname === "/api/messages/start" && request.method === "POST") {
    let body: any;
    try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
    const targetId = typeof body.userId === "string" ? body.userId.trim() : "";
    if (!targetId || targetId === user.id || targetId.length > 200) return json({ error: "invalid_recipient" }, 400);
    const blocked = await env.DB!.prepare("SELECT 1 FROM member_friends WHERE status='blocked' AND ((user_id=? AND friend_user_id=?) OR (user_id=? AND friend_user_id=?)) LIMIT 1").bind(user.id, targetId, targetId, user.id).first();
    if (blocked) return json({ error: "member_blocked" }, 403);
    const friendship = await env.DB!.prepare("SELECT 1 FROM member_friends WHERE status='accepted' AND ((user_id=? AND friend_user_id=?) OR (user_id=? AND friend_user_id=?)) LIMIT 1").bind(user.id, targetId, targetId, user.id).first();
    if (!friendship) return json({ error: "connection_required", message: "Connect with this colleague before sending a message." }, 403);
    const low = user.id < targetId ? user.id : targetId;
    const high = user.id < targetId ? targetId : user.id;
    const conversationId = crypto.randomUUID();
    await env.DB!.prepare("INSERT INTO direct_conversations(id,user_low,user_high) VALUES(?,?,?) ON CONFLICT(user_low,user_high) DO NOTHING").bind(conversationId, low, high).run();
    const existing = await env.DB!.prepare("SELECT id FROM direct_conversations WHERE user_low=? AND user_high=?").bind(low, high).first<{ id: string }>();
    return json({ conversationId: existing?.id || conversationId }, 201);
  }

  const match = url.pathname.match(/^\/api\/messages\/([0-9a-f-]{36})$/i);
  if (!match) return null;

  const conversationId = match[1];
  const conversation = await env.DB!.prepare("SELECT id,user_low,user_high FROM direct_conversations WHERE id=? AND (user_low=? OR user_high=?)").bind(conversationId, user.id, user.id).first<{ id: string; user_low: string; user_high: string }>();
  if (!conversation) return json({ error: "conversation_not_found" }, 404);
  const otherId = conversation.user_low === user.id ? conversation.user_high : conversation.user_low;
  const blocked = await env.DB!.prepare("SELECT 1 FROM member_friends WHERE status='blocked' AND ((user_id=? AND friend_user_id=?) OR (user_id=? AND friend_user_id=?)) LIMIT 1").bind(user.id, otherId, otherId, user.id).first();
  if (blocked) return json({ error: "conversation_not_found" }, 404);

  if (request.method === "GET") {
    await env.DB!.prepare("UPDATE direct_messages SET read_at=CURRENT_TIMESTAMP WHERE conversation_id=? AND recipient_id=? AND read_at IS NULL").bind(conversationId, user.id).run();
    const rows = await env.DB!.prepare("SELECT m.id,m.sender_id AS senderId,m.recipient_id AS recipientId,m.body,m.created_at AS createdAt,m.read_at AS readAt,p.display_name AS senderName FROM direct_messages m JOIN member_profiles p ON p.user_id=m.sender_id WHERE m.conversation_id=? AND m.deleted_at IS NULL ORDER BY m.created_at DESC,m.id DESC LIMIT 100").bind(conversationId).all<any>();
    const other = await env.DB!.prepare("SELECT display_name,avatar_json FROM member_profiles WHERE user_id=?").bind(otherId).first<any>();
    return json({ conversation: { id: conversationId, otherUserId: otherId, otherDisplayName: other?.display_name || "Surgeon", otherAvatar: readAvatarConfig(other?.avatar_json) }, messages: (rows.results || []).reverse() });
  }

  if (request.method === "POST") {
    const friendship = await env.DB!.prepare("SELECT 1 FROM member_friends WHERE status='accepted' AND ((user_id=? AND friend_user_id=?) OR (user_id=? AND friend_user_id=?)) LIMIT 1").bind(user.id, otherId, otherId, user.id).first();
    if (!friendship) return json({ error: "connection_required" }, 403);
    let body: any;
    try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
    const content = typeof body.body === "string" ? body.body.trim() : "";
    if (content.length < 1 || content.length > 2000) return json({ error: "invalid_message", message: "Messages must be 1–2,000 characters." }, 400);
    const recent = await env.DB!.prepare("SELECT COUNT(*) AS count FROM direct_messages WHERE sender_id=? AND created_at>=datetime('now','-1 minute')").bind(user.id).first<{ count: number }>();
    if (Number(recent?.count || 0) >= 20) return json({ error: "message_rate_limited", message: "Please wait a moment before sending more messages." }, 429);
    const id = crypto.randomUUID();
    await env.DB!.prepare("INSERT INTO direct_messages(id,conversation_id,sender_id,recipient_id,body) VALUES(?,?,?,?,?)").bind(id, conversationId, user.id, otherId, content).run();
    await env.DB!.prepare("UPDATE direct_conversations SET updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(conversationId).run();
    return json({ sent: true, message: { id, senderId: user.id, recipientId: otherId, body: content, createdAt: new Date().toISOString(), readAt: null } }, 201);
  }

  return json({ error: "method_not_allowed" }, 405);
}
