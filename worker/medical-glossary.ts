type MedicalGlossaryTranslation = { preferred: string; alternatives?: string[]; avoid?: string[] };
type MedicalGlossaryEntry = { id: string; english: string; category?: string; translations: Record<string, MedicalGlossaryTranslation | undefined>; preserveOriginal?: boolean; reviewStatus?: string };
type CompiledMedicalGlossaryEntry = { entry: MedicalGlossaryEntry; pattern: RegExp };
type MedicalGlossaryAssets = { ASSETS: { fetch(request: Request): Promise<Response> } };

let medicalGlossaryPromise: Promise<CompiledMedicalGlossaryEntry[]> | null = null;

function escapeGlossaryPattern(value: string): string {
  const slash = String.fromCharCode(92);
  const special = ".*+?^${}()|[]" + slash;
  let escaped = "";
  for (const character of value) escaped += special.includes(character) ? slash + character : character;
  return escaped.split(" ").join(slash + "s+");
}

export async function loadMedicalGlossary(env: MedicalGlossaryAssets, origin: string): Promise<CompiledMedicalGlossaryEntry[]> {
  if (!medicalGlossaryPromise) {
    medicalGlossaryPromise = (async () => {
      try {
        const response = await env.ASSETS.fetch(new Request(new URL("/plastquest-medical-glossary-v5.json", origin)));
        if (!response.ok || !response.headers.get("content-type")?.includes("application/json")) return [];
        const payload = await response.json() as { entries?: MedicalGlossaryEntry[] };
        if (!Array.isArray(payload.entries)) return [];
        const seen = new Set<string>();
        return payload.entries.flatMap((entry) => {
          if (!entry || typeof entry.id !== "string" || typeof entry.english !== "string" || entry.reviewStatus !== "verified" || seen.has(entry.id)) return [];
          seen.add(entry.id);
          const escaped = escapeGlossaryPattern(entry.english.trim());
          if (!escaped) return [];
          return [{ entry, pattern: new RegExp("(^|[^A-Za-z0-9])" + escaped + "($|[^A-Za-z0-9])", "i") }];
        });
      } catch (error) {
        console.warn("[PLASTQUEST] Medical glossary unavailable; translation will continue without glossary.", error);
        return [];
      }
    })();
  }
  return medicalGlossaryPromise;
}

export function buildMedicalGlossaryPrompt(glossary: CompiledMedicalGlossaryEntry[], chunk: string, targetLang: string): string {
  const matches = glossary.filter(({ entry, pattern }) => Boolean(entry.translations?.[targetLang]?.preferred) && pattern.test(chunk))
    .sort((a, b) => b.entry.english.length - a.entry.english.length).slice(0, 60);
  if (!matches.length) return "";
  const lines = matches.map(({ entry }) => {
    const translation = entry.translations[targetLang]!;
    const instruction = entry.preserveOriginal
      ? "retain the recognised original term; use \"" + translation.preferred + "\" only as an explanatory equivalent when needed"
      : "preferred equivalent: \"" + translation.preferred + "\"";
    const avoid = (translation.avoid || []).filter(Boolean);
    return "- " + entry.english + " [" + (entry.category || "plastic_surgery") + "]: " + instruction + (avoid.length ? "; avoid: " + avoid.map(value => "\"" + value + "\"").join(", ") : "");
  });
  return "SPECIALIST MEDICAL GLOSSARY — " + targetLang.toUpperCase() + " (use only when the exact clinical context matches; do not force a term into a different context):\n" + lines.join("\n") + "\n";
}
