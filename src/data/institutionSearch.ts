export type TurkeyInstitution = {
  id: string;
  type: 'university' | 'hospital' | 'clinic';
  countryCode: 'TR';
  countryName: string;
  name: string;
  source: string;
  sourceUrl: string | null;
  aliases: Array<{ name: string; language: string }>;
};

export type TurkeyInstitutionCatalogue = {
  version: number;
  generatedAt: string;
  countryCode: 'TR';
  source: string;
  institutions: TurkeyInstitution[];
};

export function normalizeInstitutionQuery(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ı/g, 'i')
    .toLocaleLowerCase('en')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

function scoreName(name: string, query: string): number {
  const normalized = normalizeInstitutionQuery(name);
  if (!normalized) return 0;
  if (normalized === query) return 1000;
  if (normalized.startsWith(query)) return 900;
  const tokens = normalized.split(' ');
  if (tokens.some(token => token.startsWith(query))) return 800;
  if (normalized.includes(` ${query}`)) return 700;
  if (normalized.includes(query)) return 500;
  const queryTokens = query.split(' ').filter(Boolean);
  if (queryTokens.length > 1 && queryTokens.every(part => normalized.includes(part))) return 300;
  return 0;
}

export function searchTurkeyInstitutions(
  catalogue: TurkeyInstitutionCatalogue,
  query: string,
  type: 'university' | 'hospital',
  limit = 30,
): TurkeyInstitution[] {
  const normalizedQuery = normalizeInstitutionQuery(query);
  if (normalizedQuery.length < 2) return [];
  const ranked = catalogue.institutions
    .filter(item => item.countryCode === 'TR' && item.type === type)
    .map(item => {
      const canonicalScore = scoreName(item.name, normalizedQuery);
      const aliasScore = item.aliases.reduce((best, alias) => Math.max(best, scoreName(alias.name, normalizedQuery)), 0);
      return { item, score: Math.max(canonicalScore, aliasScore) };
    })
    .filter(result => result.score > 0)
    .sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name, 'tr'))
    .slice(0, Math.max(1, Math.min(100, limit)));
  return ranked.map(result => result.item);
}
