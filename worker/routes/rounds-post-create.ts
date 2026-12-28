/** PLAST Rounds post creation route. */
import type { Env } from "../index";

type JsonResponse = (body: unknown, status?: number) => Response;
type SessionResult = (request: Request, env: Env, origin: string) => Promise<any>;

export async function handleRoundsPostCreateRoute(
  request: Request,
  env: Env,
  url: URL,
  json: JsonResponse,
  requireSession: SessionResult,
  isRoundsRecord: (value: unknown) => value is Record<string, unknown>,
  ensureSocialProfile: (env: Env, user: any) => Promise<any>,
  getPatientIdentifierWarnings: (values: string[]) => string[],
  getRoundsContentWarnings: (values: string[]) => string[],
  privacyAttestationVersion: string,
  createId: () => string,
): Promise<Response | null> {
  if (url.pathname !== "/api/rounds/posts" || request.method !== "POST") return null;

  const sessionResult = await requireSession(request, env, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  if (!env.DB) return json({ error: "database_not_configured" }, 503);

  const user = sessionResult.user;
  const profile = await ensureSocialProfile(env, user);
  if (profile?.account_status !== "active") return json({ error: "posting_restricted" }, 403);

  let body: any;
  try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
  if (!isRoundsRecord(body)) return json({ error: "invalid_json" }, 400);
  if (body.privacyAttested !== true || body.privacyAttestationVersion !== privacyAttestationVersion) {
    return json({ error: "privacy_attestation_required", version: privacyAttestationVersion }, 400);
  }

  const requestedPostTypeValue = body.postType as string;
  const requestedPostType = ["case", "technique", "complication", "question", "discussion"].includes(requestedPostTypeValue) ? requestedPostTypeValue : "";
  const postType = requestedPostType === "discussion" ? "question" : requestedPostType;
  const discussionCategoryValue = body.discussionCategory as string;
  const discussionCategory = ["general", "exam", "career", "education", "conference", "clinical"].includes(discussionCategoryValue)
    ? discussionCategoryValue
    : (requestedPostType === "discussion" ? "general" : "clinical");
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const summary = typeof body.clinicalSummary === "string" ? body.clinicalSummary.trim() : "";
  const approach = typeof body.approach === "string" ? body.approach.trim() : "";
  const outcome = typeof body.outcome === "string" ? body.outcome.trim() : "";
  const clinicalQuestion = typeof body.clinicalQuestion === "string" ? body.clinicalQuestion.trim() : "";
  const anatomicalRegion = typeof body.anatomicalRegion === "string" ? body.anatomicalRegion.trim() : (requestedPostType === "discussion" ? "General" : "");
  const pathology = typeof body.pathology === "string" ? body.pathology.trim() : "";
  const flapMethod = typeof body.flapMethod === "string" ? body.flapMethod.trim() : "";
  const ageRange = (body.ageRange == null || body.ageRange === "" ? null : body.ageRange) as string | null;
  const sex = (body.sex == null || body.sex === "" ? null : body.sex) as string | null;
  const specialtyCategoryId = typeof body.specialtyCategoryId === "string" && body.specialtyCategoryId.trim()
    ? body.specialtyCategoryId.trim()
    : null;

  if (!postType || title.length < 5 || title.length > 160 || summary.length < 20 || summary.length > 4000 ||
      approach.length > 4000 || outcome.length > 2000 || clinicalQuestion.length > 1200 ||
      anatomicalRegion.length < 2 || anatomicalRegion.length > 80 || pathology.length > 120 || flapMethod.length > 120) {
    return json({ error: "invalid_post_fields" }, 400);
  }
  if (ageRange !== null && !["0-17", "18-29", "30-49", "50-69", "70+"].includes(ageRange)) {
    return json({ error: "invalid_age_range" }, 400);
  }
  if (sex !== null && !["female", "male", "intersex", "unknown"].includes(sex)) {
    return json({ error: "invalid_sex" }, 400);
  }
  if (specialtyCategoryId && !await env.DB.prepare("SELECT 1 FROM specialty_categories WHERE id=? AND is_active=1").bind(specialtyCategoryId).first()) {
    return json({ error: "invalid_specialty_category" }, 400);
  }

  let pollData: { id: string; question: string; options: string[]; allowsMultiple: boolean } | null = null;
  if (body.poll !== undefined && body.poll !== null) {
    if (!isRoundsRecord(body.poll) || postType !== "question") return json({ error: "invalid_poll" }, 400);
    const pollQuestion = typeof body.poll.question === "string" ? body.poll.question.trim() : "";
    const pollOptions = Array.isArray(body.poll.options)
      ? body.poll.options.map((value: unknown) => typeof value === "string" ? value.trim() : "")
      : [];
    const allowsMultiple = body.poll.allowsMultiple === true;
    if (pollQuestion.length < 8 || pollQuestion.length > 300 || pollOptions.length < 2 || pollOptions.length > 6 ||
        pollOptions.some((value: string) => value.length < 1 || value.length > 100) ||
        new Set(pollOptions.map((value: string) => value.toLocaleLowerCase())).size !== pollOptions.length) {
      return json({ error: "invalid_poll_fields" }, 400);
    }
    const pollPrivacyWarnings = getPatientIdentifierWarnings([pollQuestion, ...pollOptions]);
    if (pollPrivacyWarnings.length) return json({ error: "possible_patient_identifiers", matches: pollPrivacyWarnings }, 422);
    const pollContentWarnings = getRoundsContentWarnings([pollQuestion, ...pollOptions]);
    if (pollContentWarnings.length) return json({ error: "content_not_allowed", matches: pollContentWarnings }, 422);
    pollData = { id: createId(), question: pollQuestion, options: pollOptions, allowsMultiple };
  }

  const privacyWarnings = getPatientIdentifierWarnings([title, summary, approach, outcome, clinicalQuestion, anatomicalRegion, pathology, flapMethod]);
  if (privacyWarnings.length) {
    return json({
      error: "possible_patient_identifiers",
      matches: privacyWarnings,
      message: "Remove names, contact details, exact dates, record numbers and other patient-identifying information before posting.",
    }, 422);
  }
  const contentWarnings = getRoundsContentWarnings([title, summary, approach, outcome, clinicalQuestion]);
  if (contentWarnings.length) {
    return json({ error: "content_not_allowed", matches: contentWarnings, message: "Please remove abusive language or spam links before publishing." }, 422);
  }

  const recentPosts = await env.DB.prepare("SELECT COUNT(*) AS count FROM social_posts WHERE author_id=? AND created_at>=datetime('now','-1 day')")
    .bind(user.id).first<{ count: number }>();
  if ((recentPosts?.count || 0) >= 20) return json({ error: "post_rate_limit", limit: 20, windowHours: 24 }, 429);

  const id = createId();
  const statements = [
    env.DB.prepare("INSERT INTO social_posts(id,author_id,post_type,title,clinical_summary,approach,outcome,clinical_question,anatomical_region,pathology,flap_method,specialty_category_id,age_range,sex,privacy_attestation_version,discussion_category) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
      .bind(id, user.id, postType, title, summary, approach, outcome, clinicalQuestion, anatomicalRegion || "General", pathology, flapMethod, specialtyCategoryId, ageRange, sex, privacyAttestationVersion, discussionCategory),
    env.DB.prepare("INSERT INTO notifications(id,recipient_id,actor_id,kind,post_id,payload_json) SELECT lower(hex(randomblob(16))),f.follower_id,?,'new_post',?,'{}' FROM user_follows f WHERE f.followed_id=? AND NOT EXISTS(SELECT 1 FROM user_blocks b WHERE (b.blocker_id=f.follower_id AND b.blocked_id=?) OR (b.blocker_id=? AND b.blocked_id=f.follower_id))")
      .bind(user.id, id, user.id, user.id, user.id),
  ];
  const adminEmails = (env.TRANSLATION_METRICS_ADMIN_EMAILS || "").split(",").map(value => value.trim().toLowerCase()).filter(Boolean);
  if (adminEmails.length) {
    const placeholders = adminEmails.map(() => "?").join(",");
    statements.push(env.DB.prepare("INSERT INTO notifications(id,recipient_id,actor_id,kind,post_id,payload_json) SELECT lower(hex(randomblob(16))),u.id,?,'new_post',?,? FROM user u WHERE lower(u.email) IN (" + placeholders + ") AND u.id<>?")
      .bind(user.id, id, JSON.stringify({ adminAlert: true, title, discussionCategory, postType }), ...adminEmails, user.id));
  }
  if (pollData) {
    statements.push(env.DB.prepare("INSERT INTO post_polls(id,post_id,question,allows_multiple) VALUES(?,?,?,?)")
      .bind(pollData.id, id, pollData.question, pollData.allowsMultiple ? 1 : 0));
    pollData.options.forEach((option, position) => statements.push(
      env.DB!.prepare("INSERT INTO post_poll_options(id,poll_id,option_text,position) VALUES(?,?,?,?)")
        .bind(createId(), pollData!.id, option, position),
    ));
  }

  await env.DB.batch(statements);
  return json({ created: true, id, privacyAttestationVersion }, 201);
}
