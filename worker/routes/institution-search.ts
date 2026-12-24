type InstitutionSearchDependencies = {
  searchInstitutionDirectory(query: string, type: string, country: string): Promise<unknown[]>;
  json(data: unknown, status?: number): Response;
};

/** Handles public, verified institution catalogue search without touching D1. */
export async function handleInstitutionSearchRoute(
  request: Request,
  url: URL,
  dependencies: InstitutionSearchDependencies,
): Promise<Response | null> {
  if (url.pathname !== "/api/institutions/search" || request.method !== "GET") return null;

  const institutions = await dependencies.searchInstitutionDirectory(
    url.searchParams.get("q") || "",
    url.searchParams.get("type") || "",
    url.searchParams.get("country") || "",
  );
  return dependencies.json({ institutions, source: "verified-directory" });
}
