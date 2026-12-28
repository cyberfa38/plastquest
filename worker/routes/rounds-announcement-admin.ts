/** Admin-only PLAST Rounds announcement create/delete routes. */
import type { Env } from "../index";

type JsonResponse = (body: unknown, status?: number) => Response;
type SessionUser = { id: string; email?: string | null };
type SessionResult = (request: Request, env: Env, origin: string) => Promise<any>;
type IsRoundsRecord = (value: unknown) => value is Record<string, any>;
type IsAdmin = (user: SessionUser) => boolean;

export async function handleRoundsAnnouncementAdminRoute(
  request: Request,
  env: Env,
  url: URL,
  json: JsonResponse,
  requireSession: SessionResult,
  isRoundsRecord: IsRoundsRecord,
  isAdmin: IsAdmin,
  uuidV7: () => string,
): Promise<Response | null> {
  if (url.pathname === "/api/admin/rounds/announcements" && request.method === "POST") {
    const sessionResult = await requireSession(request, env, url.origin);
    if (sessionResult.ok === false) return sessionResult.response;
    if (!isAdmin(sessionResult.user)) return json({ error: "forbidden" }, 403);

    let body: any;
    try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
    if (!isRoundsRecord(body)) return json({ error: "invalid_json" }, 400);
    const title = typeof body.title === "string" ? body.title.trim().slice(0, 160) : "";
    const content = typeof body.body === "string" ? body.body.trim().slice(0, 4000) : "";
    const safeUrl = (value: unknown) => {
      if (value == null || value === "") return null;
      if (typeof value !== "string" || value.length > 2048) return undefined;
      try {
        const parsed = new URL(value);
        return parsed.protocol === "https:" ? parsed.toString() : undefined;
      } catch { return undefined; }
    };
    const imageUrl = safeUrl(body.imageUrl);
    const linkUrl = safeUrl(body.linkUrl);
    if (title.length < 5 || content.length < 10) return json({ error: "invalid_announcement" }, 400);
    if (imageUrl === undefined || linkUrl === undefined) return json({ error: "https_url_required" }, 400);

    const id = uuidV7();
    await env.DB!.prepare(
      "INSERT INTO rounds_announcements(id,author_id,title,body,image_url,link_url) VALUES(?,?,?,?,?,?)"
    ).bind(id, sessionResult.user.id, title, content, imageUrl, linkUrl).run();
    return json({ created: true, id }, 201);
  }

  const match = url.pathname.match(/^\/api\/admin\/rounds\/announcements\/([^/]+)$/);
  if (!match || request.method !== "DELETE") return null;
  const sessionResult = await requireSession(request, env, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  if (!isAdmin(sessionResult.user)) return json({ error: "forbidden" }, 403);
  const result = await env.DB!.prepare(
    "UPDATE rounds_announcements SET deleted_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP WHERE id=? AND deleted_at IS NULL"
  ).bind(decodeURIComponent(match[1])).run();
  if (!result.meta?.changes) return json({ error: "announcement_not_found" }, 404);
  return json({ deleted: true });
}
