/** Public PLAST Rounds specialty-category catalog route. */
type RoundsCategoriesEnv = {
  DB?: { prepare(query: string): { all<T = unknown>(): Promise<{ results: T[] }> } };
};
type JsonResponse = (body: unknown, status?: number) => Response;

export async function handleRoundsCategoriesRoute(request: Request, env: RoundsCategoriesEnv, url: URL, json: JsonResponse): Promise<Response | null> {
  if (url.pathname !== "/api/rounds/categories" || request.method !== "GET") return null;
  const rows = await env.DB!.prepare("SELECT id,slug,label,curriculum_domain_id AS curriculumDomainId FROM specialty_categories WHERE is_active=1 ORDER BY sort_order,label").all<any>();
  return json({ categories: rows.results || [] });
}
