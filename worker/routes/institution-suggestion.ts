type InstitutionSuggestionStatement = {
  bind(...values: unknown[]): InstitutionSuggestionStatement;
  first<T = unknown>(): Promise<T | null>;
  run(): Promise<unknown>;
};
type InstitutionSuggestionEnv = { DB?: { prepare(query: string): InstitutionSuggestionStatement } };
type InstitutionSuggestionUser = { id: string };
type JsonResponse = (body: unknown, status?: number) => Response;

/** Handles authenticated institution suggestions with the original duplicate check and insert. */
export async function handleInstitutionSuggestionRoute(
  request: Request,
  env: InstitutionSuggestionEnv,
  url: URL,
  user: InstitutionSuggestionUser,
  json: JsonResponse,
): Promise<Response | null> {
  if (url.pathname !== "/api/institutions/suggest" || request.method !== "POST") return null;

  let body: any;
  try { body = await request.json(); } catch { return json({ error: "invalid_json" }, 400); }
  const type = String(body.type || "");
  const name = typeof body.name === "string" ? body.name.trim().replace(/\\s+/g, " ") : "";
  const countryName = typeof body.countryName === "string" ? body.countryName.trim().slice(0, 100) : "";
  const countryCode = typeof body.countryCode === "string" && /^[A-Z]{2}$/i.test(body.countryCode.trim())
    ? body.countryCode.trim().toUpperCase()
    : null;

  if (!["university", "hospital", "clinic", "research"].includes(type) || name.length < 3 || name.length > 180) {
    return json({ error: "invalid_institution_suggestion" }, 400);
  }

  const duplicate = await env.DB!.prepare("SELECT id FROM institution_suggestions WHERE suggested_by=? AND institution_type=? AND lower(institution_name)=lower(?) AND status='pending' LIMIT 1")
    .bind(user.id, type, name)
    .first<{ id: string }>();
  if (duplicate) return json({ suggested: true, duplicate: true });

  const id = crypto.randomUUID();
  await env.DB!.prepare("INSERT INTO institution_suggestions(id,suggested_by,institution_type,country_name,country_code,institution_name) VALUES(?,?,?,?,?,?)")
    .bind(id, user.id, type, countryName || null, countryCode, name)
    .run();
  return json({ suggested: true, suggestionId: id }, 201);
}
