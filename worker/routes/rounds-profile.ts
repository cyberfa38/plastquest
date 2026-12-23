/** Authenticated community profile read and update route. */
import type { Env } from "../index";

type JsonResponse = (body: unknown, status?: number) => Response;
type SessionUser = { id: string; name?: string | null; email?: string | null };
type SessionResult = (request: Request, env: Env, origin: string) => Promise<{ ok: false; response: Response } | { ok: true; user: SessionUser }>;
type EnsureSocialProfile = (env: Env, user: { id: string; name?: string | null }) => Promise<any>;
type NormalizeHandle = (value: unknown) => string | null;
type PatientWarnings = (values: string[]) => string[];
type ContentWarnings = (values: string[]) => string[];
type IsRoundsRecord = (value: unknown) => value is Record<string, any>;

export async function handleRoundsProfileRoute(
  request: Request,
  env: Env,
  url: URL,
  json: JsonResponse,
  requireSession: SessionResult,
  ensureSocialProfile: EnsureSocialProfile,
  normalizeRoundsHandle: NormalizeHandle,
  getPatientIdentifierWarnings: PatientWarnings,
  getRoundsContentWarnings: ContentWarnings,
  isRoundsRecord: IsRoundsRecord,
): Promise<Response | null> {
  if (url.pathname !== "/api/rounds/profile" ||
      (request.method !== "GET" && request.method !== "PUT")) return null;

  const sessionResult = await requireSession(request, env, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  if (!env.DB) return json({ error: "database_not_configured" }, 503);
  const user = sessionResult.user;
  await ensureSocialProfile(env, user);

  if (request.method === "GET") {
    const profile = await env.DB.prepare(
      "SELECT sp.user_id AS userId,sp.handle,sp.bio,sp.country_code AS countryCode,sp.seniority,sp.account_status AS accountStatus,sp.specialty_category_id AS specialtyCategoryId,sc.label AS specialtyLabel,COALESCE(NULLIF(mp.display_name,''),u.name,'Surgeon') AS displayName,mp.avatar_json AS avatarJson FROM social_profiles sp LEFT JOIN specialty_categories sc ON sc.id=sp.specialty_category_id LEFT JOIN member_profiles mp ON mp.user_id=sp.user_id LEFT JOIN user u ON u.id=sp.user_id WHERE sp.user_id=?"
    ).bind(user.id).first<any>();
    const admins = (env.TRANSLATION_METRICS_ADMIN_EMAILS || "").split(",").map(x => x.trim().toLowerCase()).filter(Boolean);
    return json({ profile: profile ? { ...profile, isAdmin: !!user.email && admins.includes(user.email.toLowerCase()) } : null });
  }

  let body: any;
  try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
  if (!isRoundsRecord(body)) return json({ error: "invalid_json" }, 400);
  const handle = normalizeRoundsHandle(body.handle);
  const bio = typeof body.bio === "string" ? body.bio.trim().slice(0, 280) : "";
  const countryCode = typeof body.countryCode === "string" && /^[A-Za-z]{2}$/.test(body.countryCode.trim()) ? body.countryCode.trim().toUpperCase() : null;
  const seniority = typeof body.seniority === "string" && ["student", "resident", "specialist", "consultant", "other"].includes(body.seniority) ? body.seniority : "resident";
  const specialtyCategoryId = typeof body.specialtyCategoryId === "string" && body.specialtyCategoryId.trim() ? body.specialtyCategoryId.trim() : null;

  if (!handle) return json({ error: "invalid_handle", message: "Use 3–24 letters, numbers or underscores." }, 400);
  if (getPatientIdentifierWarnings([bio]).length) return json({ error: "possible_patient_identifiers" }, 422);
  if (getRoundsContentWarnings([bio]).length) return json({ error: "content_not_allowed", message: "Please remove abusive or spam content from your profile." }, 422);
  if (specialtyCategoryId) {
    const category = await env.DB.prepare("SELECT 1 FROM specialty_categories WHERE id=? AND is_active=1").bind(specialtyCategoryId).first();
    if (!category) return json({ error: "invalid_specialty_category" }, 400);
  }
  try {
    await env.DB.batch([
      env.DB.prepare("UPDATE social_profiles SET handle=?,bio=?,country_code=?,seniority=?,specialty_category_id=?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?")
        .bind(handle, bio, countryCode, seniority, specialtyCategoryId, user.id),
    ]);
  } catch (error) {
    const message = error instanceof Error ? error.message : "";
    if (/unique/i.test(message)) return json({ error: "handle_unavailable" }, 409);
    throw error;
  }
  return json({
    updated: true,
    profile: await env.DB.prepare("SELECT handle,bio,country_code AS countryCode,seniority,specialty_category_id AS specialtyCategoryId FROM social_profiles WHERE user_id=?").bind(user.id).first<any>(),
  });
}
