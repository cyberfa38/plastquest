/** Authenticated account display-name read and update route. */
import type { Env } from "../index";

type JsonResponse = (body: unknown, status?: number) => Response;
type SessionResult = (request: Request, env: Env, origin: string) => Promise<any>;
type EnsureProfile = (env: Env, user: any) => Promise<void>;

export async function handleAccountDisplayNameRoute(
  request: Request,
  env: Env,
  url: URL,
  json: JsonResponse,
  requireSession: SessionResult,
  ensureProfile: EnsureProfile,
): Promise<Response | null> {
  if (url.pathname !== "/api/account/display-name" ||
      (request.method !== "GET" && request.method !== "PATCH")) return null;

  const sessionResult = await requireSession(request, env, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  if (!env.DB) return json({ error: "database_not_configured" }, 503);
  const user = sessionResult.user;
  await ensureProfile(env, user);

  if (request.method === "GET") {
    const profile = await env.DB.prepare("SELECT display_name, name_change_count FROM member_profiles WHERE user_id=?")
      .bind(user.id).first<{display_name:string;name_change_count:number}>();
    const changesUsed=Number(profile?.name_change_count||0);
    return json({ displayName: profile?.display_name || user.name || "Resident", nameChangesUsed:changesUsed, nameChangesRemaining:Math.max(0,2-changesUsed), canChangeName:changesUsed<2 });
  }

  let body: any;
  try { body = await request.json(); } catch { return json({ error: "invalid_request" }, 400); }
  const displayName = typeof body?.displayName === "string" ? body.displayName.trim().replace(/ +/g, " ") : "";
  if (displayName.length < 2 || displayName.length > 40) return json({ error: "invalid_display_name", message: "Name must be 2–40 characters." }, 400);
  const results = await env.DB.batch([
    env.DB.prepare("UPDATE member_profiles SET display_name=?,name_change_count=name_change_count+1,name_change_used=CASE WHEN name_change_count+1>=2 THEN 1 ELSE 0 END,updated_at=CURRENT_TIMESTAMP WHERE user_id=? AND name_change_count<2")
      .bind(displayName, user.id),
    env.DB.prepare("UPDATE user SET name=?,updatedAt=CURRENT_TIMESTAMP WHERE id=? AND EXISTS(SELECT 1 FROM member_profiles WHERE user_id=? AND name_change_count<=2 AND display_name=?)")
      .bind(displayName, user.id, user.id, displayName)
  ]);
  if (!(results[0]?.meta?.changes || 0)) return json({ error: "name_change_limit_reached", message: "You have used both display-name changes." }, 409);
  const used=await env.DB.prepare("SELECT name_change_count FROM member_profiles WHERE user_id=?").bind(user.id).first<{name_change_count:number}>();
  const changesUsed=Number(used?.name_change_count||0);
  return json({ displayName, nameChangesUsed:changesUsed, nameChangesRemaining:Math.max(0,2-changesUsed), canChangeName:changesUsed<2, updated: true });
}
