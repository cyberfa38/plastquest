/** Authenticated account avatar read and update route. */
import type { Env } from "../index";

type JsonResponse = (body: unknown, status?: number) => Response;
type SessionResult = (request: Request, env: Env, origin: string) => Promise<any>;
type EnsureProfile = (env: Env, user: any) => Promise<void>;
type ReadAvatarConfig = (raw: string | null | undefined) => unknown;

export async function handleAccountAvatarRoute(
  request: Request,
  env: Env,
  url: URL,
  json: JsonResponse,
  requireSession: SessionResult,
  ensureProfile: EnsureProfile,
  readAvatarConfig: ReadAvatarConfig,
): Promise<Response | null> {
  if (url.pathname !== "/api/account/avatar" ||
      (request.method !== "GET" && request.method !== "POST")) return null;

  const sessionResult = await requireSession(request, env, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  if (!env.DB) return json({ error: "database_not_configured" }, 503);
  const user = sessionResult.user;
  await ensureProfile(env, user);

  if (request.method === "GET") {
    const profile = await env.DB.prepare("SELECT avatar_json FROM member_profiles WHERE user_id=?")
      .bind(user.id).first<{ avatar_json: string }>();
    return json({ avatar: readAvatarConfig(profile?.avatar_json) });
  }

  let body: any;
  try { body = await request.json(); } catch { return json({ error: "invalid_request" }, 400); }
  const avatar = body?.avatar;
  const allowed = {
    presentation: ["masculine", "feminine"],
    hairStyle: ["short", "curly", "long", "bob", "buzz", "none"],
    beard: ["none", "stubble", "short", "full"],
    accessory: ["none", "glasses", "headband", "mask"]
  } as const;
  if (!avatar || typeof avatar !== "object" ||
      !allowed.presentation.includes(avatar.presentation) ||
      !allowed.hairStyle.includes(avatar.hairStyle) ||
      !allowed.beard.includes(avatar.beard) ||
      !allowed.accessory.includes(avatar.accessory) ||
      !["smile", "smileBig", "cheeky", "serious", "awe"].includes(avatar.expression) ||
      !Number.isInteger(avatar.characterId) || Number(avatar.characterId) < 1 || Number(avatar.characterId) > 100000 ||
      !/^#[0-9A-Fa-f]{6}$/.test(String(avatar.clothingColor || "")) ||
      !/^#[0-9A-Fa-f]{6}$/.test(String(avatar.skinTone || "")) ||
      !/^#[0-9A-Fa-f]{6}$/.test(String(avatar.hairColor || ""))) {
    return json({ error: "invalid_avatar" }, 400);
  }
  const clean = {
    presentation: avatar.presentation, characterId: Number(avatar.characterId),
    hairStyle: avatar.hairStyle, hairColor: avatar.hairColor,
    expression: avatar.expression, beard: avatar.beard, accessory: avatar.accessory,
    outfit: "scrubs", skinTone: avatar.skinTone, clothingColor: avatar.clothingColor
  };
  await env.DB.prepare("UPDATE member_profiles SET avatar_json=?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?")
    .bind(JSON.stringify(clean), user.id).run();
  return json({ avatar: clean, saved: true });
}
