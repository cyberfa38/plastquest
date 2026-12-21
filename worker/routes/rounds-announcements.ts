/** Authenticated PLAST Rounds announcements listing route. */
type AnnouncementsEnv = {
  DB?: { prepare(query: string): { all<T = unknown>(): Promise<{ results: T[] }> } };
};
type JsonResponse = (body: unknown, status?: number) => Response;

export async function handleRoundsAnnouncementsRoute(request: Request, env: AnnouncementsEnv, url: URL, json: JsonResponse): Promise<Response | null> {
  if (url.pathname !== "/api/rounds/announcements" || request.method !== "GET") return null;
  const rows = await env.DB!.prepare("SELECT a.id,a.title,a.body,a.image_url AS imageUrl,a.link_url AS linkUrl,a.created_at AS createdAt,mp.display_name AS authorName FROM rounds_announcements a LEFT JOIN member_profiles mp ON mp.user_id=a.author_id WHERE a.deleted_at IS NULL ORDER BY a.created_at DESC LIMIT 30").all<any>();
  return json({ announcements: rows.results || [] });
}
