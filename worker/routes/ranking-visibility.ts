type RankingVisibilityStatement = {
  bind(...values: unknown[]): RankingVisibilityStatement;
  first<T = unknown>(): Promise<T | null>;
  run(): Promise<unknown>;
};

type RankingVisibilityEnv = {
  DB?: { prepare(query: string): RankingVisibilityStatement };
};

type JsonResponse = (data: unknown, status?: number) => Response;

/** Handles the authenticated member's ranking visibility preference. */
export async function handleRankingVisibilityRoute(
  request: Request,
  env: RankingVisibilityEnv,
  url: URL,
  userId: string,
  json: JsonResponse,
): Promise<Response | null> {
  if (url.pathname !== "/api/ranking/visibility") return null;

  if (request.method === "GET") {
    const profile = await env.DB!.prepare(
      "SELECT ranking_public FROM member_profiles WHERE user_id=?"
    ).bind(userId).first<{ ranking_public: number }>();
    return json({ public: !!(profile?.ranking_public ?? 0) });
  }

  if (request.method === "POST") {
    let body: any;
    try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
    if (typeof body.public !== "boolean") return json({ error: "invalid_visibility" }, 400);
    await env.DB!.prepare(
      "UPDATE member_profiles SET ranking_public=?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?"
    ).bind(body.public ? 1 : 0, userId).run();
    return json({ visibility: body.public });
  }

  return null;
}
