/** Admin-only PLAST Rounds report review and moderation routes. */
import type { Env } from "../index";

type JsonResponse = (body: unknown, status?: number) => Response;
type SessionResult = (request: Request, env: Env, origin: string) => Promise<any>;
type IsAdmin = (user: { email?: string | null }) => boolean;
type IsRecord = (value: unknown) => value is Record<string, any>;

export async function handleAdminRoundsReportsRoute(
  request: Request,
  env: Env,
  url: URL,
  json: JsonResponse,
  requireSession: SessionResult,
  isAdmin: IsAdmin,
  isRecord: IsRecord,
): Promise<Response | null> {
  const reportMatch = url.pathname.match(/^\\/api\\/admin\\/rounds\\/reports\\/([^/]+)$/);
  if (!(url.pathname === "/api/admin/rounds/reports" && request.method === "GET") &&
      !(reportMatch && request.method === "POST")) return null;

  const sessionResult = await requireSession(request, env, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  if (!isAdmin(sessionResult.user)) return json({ error: "forbidden" }, 403);

  if (request.method === "GET") {
    const status = url.searchParams.get("status");
    const where = ["open", "reviewing", "resolved", "dismissed"].includes(status || "") ? "WHERE r.status=?" : "";
    const rows = await env.DB!.prepare("SELECT r.id,r.post_id AS postId,r.comment_id AS commentId,r.reported_user_id AS reportedUserId,r.reason,r.details,r.status,r.created_at AS createdAt,p.title AS postTitle,c.body AS commentBody,reporterSp.handle AS reporterHandle FROM post_reports r LEFT JOIN social_posts p ON p.id=r.post_id LEFT JOIN post_comments c ON c.id=r.comment_id LEFT JOIN social_profiles reporterSp ON reporterSp.user_id=r.reporter_id " + where + " ORDER BY CASE r.status WHEN 'open' THEN 0 WHEN 'reviewing' THEN 1 ELSE 2 END,r.created_at ASC LIMIT 100")
      .bind(...(where ? [status] : [])).all<any>();
    return json({ reports: rows.results || [] });
  }

  let body: any;
  try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
  if (!isRecord(body)) return json({ error: "invalid_json" }, 400);
  const reportId = decodeURIComponent(reportMatch![1]);
  const report = await env.DB!.prepare("SELECT post_id,comment_id,reported_user_id FROM post_reports WHERE id=?").bind(reportId).first<any>();
  if (!report) return json({ error: "report_not_found" }, 404);

  let notificationRecipient = report.reported_user_id || null;
  if (report.post_id) notificationRecipient = (await env.DB!.prepare("SELECT author_id FROM social_posts WHERE id=?").bind(report.post_id).first<{ author_id: string }>())?.author_id || null;
  if (report.comment_id) notificationRecipient = (await env.DB!.prepare("SELECT author_id FROM post_comments WHERE id=?").bind(report.comment_id).first<{ author_id: string }>())?.author_id || null;

  const action = body.action;
  if (["hide", "remove", "restore"].includes(action)) {
    const status = action === "hide" ? "hidden" : action === "remove" ? "removed" : "visible";
    if (report.post_id) await env.DB!.prepare("UPDATE social_posts SET moderation_status=?,updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(status, report.post_id).run();
    else if (report.comment_id) await env.DB!.prepare("UPDATE post_comments SET moderation_status=?,updated_at=CURRENT_TIMESTAMP WHERE id=?").bind(status, report.comment_id).run();
    else return json({ error: "action_not_applicable" }, 400);
  } else if (action === "suspend_user" || action === "unsuspend_user") {
    if (!report.reported_user_id) return json({ error: "action_not_applicable" }, 400);
    await env.DB!.prepare("UPDATE social_profiles SET account_status=? WHERE user_id=?").bind(action === "suspend_user" ? "suspended" : "active", report.reported_user_id).run();
  } else if (!["reviewing", "resolve", "dismiss"].includes(action)) {
    return json({ error: "invalid_moderation_action" }, 400);
  }

  const status = action === "reviewing" ? "reviewing" : action === "dismiss" ? "dismissed" : "resolved";
  await env.DB!.prepare("UPDATE post_reports SET status=?,reviewed_at=CURRENT_TIMESTAMP,reviewer_id=? WHERE id=?").bind(status, sessionResult.user.id, reportId).run();
  if (notificationRecipient && notificationRecipient !== sessionResult.user.id && ["hide", "remove", "restore", "suspend_user", "unsuspend_user"].includes(action)) {
    const recipientExists = await env.DB!.prepare("SELECT 1 FROM user WHERE id=?").bind(notificationRecipient).first();
    if (recipientExists) await env.DB!.prepare("INSERT INTO notifications(id,recipient_id,actor_id,kind,post_id,comment_id,payload_json) VALUES(lower(hex(randomblob(16))),?,?,'moderation',?,?,?)")
      .bind(notificationRecipient, sessionResult.user.id, report.post_id, report.comment_id, JSON.stringify({ action })).run();
  }
  return json({ updated: true, status });
}
