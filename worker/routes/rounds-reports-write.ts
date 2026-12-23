/** Authenticated community report submission route. */
import type { Env } from "../index";

type JsonResponse = (body: unknown, status?: number) => Response;
type SessionResult = (request: Request, env: Env, origin: string) => Promise<any>;
type ReportTarget = "post" | "comment" | "user";

export async function handleRoundsReportsWriteRoute(
  request: Request,
  env: Env,
  url: URL,
  json: JsonResponse,
  requireSession: SessionResult,
  isRoundsRecord: (value: unknown) => value is Record<string, unknown>,
  getPatientIdentifierWarnings: (values: string[]) => string[],
  getRoundsContentWarnings: (values: string[]) => string[],
  createReportId: () => string,
): Promise<Response | null> {
  if (url.pathname !== "/api/rounds/reports" || request.method !== "POST") return null;

  const sessionResult = await requireSession(request, env, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;

  let body: any;
  try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
  if (!isRoundsRecord(body)) return json({ error: "invalid_json" }, 400);

  const targetType = body.targetType as ReportTarget;
  const targetId = typeof body.targetId === "string" ? body.targetId : "";
  const allowedReasons = ["patient_information", "harassment", "misinformation", "spam", "other"];
  const reason = typeof body.reason === "string" && allowedReasons.includes(body.reason)
    ? body.reason
    : "other";
  const details = typeof body.details === "string" ? body.details.trim().slice(0, 1000) : "";

  if (!targetId || !["post", "comment", "user"].includes(targetType)) {
    return json({ error: "invalid_report_target" }, 400);
  }
  if (getPatientIdentifierWarnings([details]).length) {
    return json({ error: "possible_patient_identifiers", message: "Do not include patient-identifying information in a report." }, 422);
  }
  if (getRoundsContentWarnings([details]).length) return json({ error: "content_not_allowed" }, 422);

  const recentReports = await env.DB!.prepare(
    "SELECT COUNT(*) AS count FROM post_reports WHERE reporter_id=? AND created_at>=datetime('now','-1 day')"
  ).bind(sessionResult.user.id).first<{ count: number }>();
  if ((recentReports?.count || 0) >= 20) return json({ error: "report_rate_limit", limit: 20, windowHours: 24 }, 429);

  let postId: string | null = null;
  let commentId: string | null = null;
  let reportedUserId: string | null = null;

  if (targetType === "post") {
    const target = await env.DB!.prepare("SELECT id,author_id FROM social_posts WHERE id=?")
      .bind(targetId).first<{ id: string; author_id: string }>();
    if (!target) return json({ error: "report_target_not_found" }, 404);
    postId = target.id;
  } else if (targetType === "comment") {
    const target = await env.DB!.prepare("SELECT id FROM post_comments WHERE id=?")
      .bind(targetId).first<{ id: string }>();
    if (!target) return json({ error: "report_target_not_found" }, 404);
    commentId = target.id;
  } else {
    if (targetId === sessionResult.user.id) return json({ error: "cannot_report_self" }, 400);
    const target = await env.DB!.prepare("SELECT user_id FROM social_profiles WHERE user_id=?")
      .bind(targetId).first<{ user_id: string }>();
    if (!target) return json({ error: "report_target_not_found" }, 404);
    reportedUserId = target.user_id;
  }

  const reportId = createReportId();
  const statements = [
    env.DB!.prepare("INSERT INTO post_reports(id,reporter_id,post_id,comment_id,reported_user_id,reason,details) VALUES(?,?,?,?,?,?,?)")
      .bind(reportId, sessionResult.user.id, postId, commentId, reportedUserId, reason, details),
  ];
  if (postId) {
    statements.push(env.DB!.prepare("UPDATE social_posts SET moderation_status='hidden',updated_at=CURRENT_TIMESTAMP WHERE id=? AND (SELECT COUNT(DISTINCT reporter_id) FROM post_reports WHERE post_id=? AND created_at>=datetime('now','-1 day'))>=3")
      .bind(postId, postId));
  }
  if (commentId) {
    statements.push(env.DB!.prepare("UPDATE post_comments SET moderation_status='hidden',updated_at=CURRENT_TIMESTAMP WHERE id=? AND (SELECT COUNT(DISTINCT reporter_id) FROM post_reports WHERE comment_id=? AND created_at>=datetime('now','-1 day'))>=3")
      .bind(commentId, commentId));
  }

  try {
    await env.DB!.batch(statements);
  } catch (error) {
    if (/unique/i.test(error instanceof Error ? error.message : "")) return json({ error: "duplicate_report" }, 409);
    throw error;
  }

  return json({ submitted: true, id: reportId });
}
