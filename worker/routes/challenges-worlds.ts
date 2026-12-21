/** Static PLASTQUEST boss-challenge world catalogue route. */
import { getBossWorldQuestionCounts, getBossWorlds } from "../../src/data/bossExamSources";

type JsonResponse = (body: unknown, status?: number) => Response;

export async function handleChallengesWorldsRoute(request: Request, url: URL, json: JsonResponse): Promise<Response | null> {
  if (url.pathname !== "/api/challenges/worlds" || request.method !== "GET") return null;
  const counts = await getBossWorldQuestionCounts("board-candidate");
  return json({ worlds: getBossWorlds().map(world => ({ ...world, questionCount: counts[world.id] || 0 })) });
}
