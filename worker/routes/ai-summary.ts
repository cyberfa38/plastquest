type AiSummaryEnv = {
  DB?: {
    prepare(query: string): {
      bind(...values: unknown[]): {
        first<T>(): Promise<T | null>;
        all<T>(): Promise<{ results: T[] }>;
      };
    };
  };
};

type AiSummarySessionResult =
  | { ok: false; response: Response }
  | { ok: true; user: { id: string } };

type AiSummaryFeature = "ai_evaluator" | "ai_oral_exam";
type AiSummaryPlan = "free" | "pro";

type AiSummaryDependencies = {
  requireSession(request: Request, origin: string): Promise<AiSummarySessionResult>;
  getEntitlement(userId: string): Promise<{ plan: AiSummaryPlan }>;
  readAiUsage(userId: string, feature: AiSummaryFeature): Promise<{ used: number; reserved?: number }>;
  aiDailyLimit(plan: AiSummaryPlan, feature: AiSummaryFeature): number;
  json(data: unknown, status?: number): Response;
};

/** Returns the authenticated member's AI evaluation summary and evaluator usage. */
export async function handleAiSummaryRoute(
  request: Request,
  env: AiSummaryEnv,
  url: URL,
  dependencies: AiSummaryDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/ai/summary" || request.method !== "GET") return null;

  const sessionResult = await dependencies.requireSession(request, url.origin);
  if (sessionResult.ok === false) return sessionResult.response;
  if (!env.DB) return dependencies.json({ error: "database_not_configured" }, 503);

  const user = sessionResult.user;
  const overall = await env.DB.prepare(
    "SELECT COUNT(*) AS total, AVG(score) AS average, MAX(score) AS best FROM ai_evaluations WHERE user_id = ?"
  ).bind(user.id).first<{ total: number; average: number | null; best: number | null }>();
  const byTopic = await env.DB.prepare(
    "SELECT topic, COUNT(*) AS attempts, AVG(score) AS average, MAX(score) AS best FROM ai_evaluations WHERE user_id = ? GROUP BY topic ORDER BY average ASC"
  ).bind(user.id).all();
  const recent = await env.DB.prepare(
    "SELECT id, topic, score, created_at, weak_point_tags_json FROM ai_evaluations WHERE user_id = ? ORDER BY created_at DESC LIMIT 20"
  ).bind(user.id).all();
  const entitlement = await dependencies.getEntitlement(user.id);
  const ev = await dependencies.readAiUsage(user.id, "ai_evaluator");
  const oral = await dependencies.readAiUsage(user.id, "ai_oral_exam");

  return dependencies.json({
    overall,
    byTopic: byTopic.results,
    recent: recent.results,
    usage: {
      used: ev.used,
      limit: dependencies.aiDailyLimit(entitlement.plan, "ai_evaluator"),
      plan: entitlement.plan,
      period: "weekly",
    },
  });
}
