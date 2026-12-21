/** Authenticated member professional-profile read and update routes. */
import type { Env } from "../index";

type JsonResponse = (body: unknown, status?: number) => Response;
type SessionResult = (request: Request, env: Env, origin: string) => Promise<any>;

export async function handleMemberProfessionalProfileRoute(
  request: Request,
  env: Env,
  url: URL,
  json: JsonResponse,
  requireSession: SessionResult,
): Promise<Response | null> {
  if (url.pathname !== "/api/member/professional-profile" ||
      (request.method !== "GET" && request.method !== "POST")) return null;

  const sessionResult = await requireSession(request, env, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  const user = sessionResult.user;

  if (request.method === "GET") {
    const profile = await env.DB!.prepare("SELECT country_name,university_name,current_institution_name,professional_profile_public,show_country,show_university,show_institution FROM member_profiles WHERE user_id=?").bind(user.id).first<any>();
    return json({ profile: profile || { country_name: null, university_name: null, current_institution_name: null, professional_profile_public: 0, show_country: 0, show_university: 0, show_institution: 0 } });
  }

  if (!env.DB) return json({ error: "database_not_configured" }, 503);
  let body: any;
  try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
  const clean = (value: unknown, max: number) => typeof value === "string" ? value.trim().replace(/\s+/g, " ").slice(0, max) || null : null;
  const countryName = clean(body.countryName, 100);
  const universityName = clean(body.universityName, 180);
  const institutionName = clean(body.currentInstitutionName, 180);
  const flags = ["professionalProfilePublic", "showCountry", "showUniversity", "showInstitution"];
  if (flags.some(key => typeof body[key] !== "boolean")) return json({ error: "invalid_profile_visibility" }, 400);
  const publicProfile = body.professionalProfilePublic ? 1 : 0;
  await env.DB.prepare("UPDATE member_profiles SET country_name=?,university_name=?,current_institution_name=?,professional_profile_public=?,show_country=?,show_university=?,show_institution=?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?")
    .bind(countryName, universityName, institutionName, publicProfile, publicProfile && body.showCountry ? 1 : 0, publicProfile && body.showUniversity ? 1 : 0, publicProfile && body.showInstitution ? 1 : 0, user.id).run();
  return json({ saved: true });
}
