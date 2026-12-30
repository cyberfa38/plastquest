const ORAL_WEAK_POINT_TAG_ALIASES: Record<string,string> = {
  "clinical-assessment":"clinical-assessment","clinical assessment":"clinical-assessment","initial assessment":"clinical-assessment","patient assessment":"clinical-assessment","safety":"clinical-assessment","prioritisation":"clinical-assessment","prioritization":"clinical-assessment","abcde":"clinical-assessment",
  "anatomy":"anatomy","anatomical knowledge":"anatomy","surgical anatomy":"anatomy",
  "investigations":"investigations","investigation":"investigations","investigation selection":"investigations","imaging":"investigations","diagnostic tests":"investigations",
  "diagnosis":"diagnosis","classification":"diagnosis","differential diagnosis":"diagnosis",
  "decision-making":"decision-making","decision making":"decision-making","clinical reasoning":"decision-making","judgement":"decision-making","judgment":"decision-making",
  "operative-planning":"operative-planning","operative planning":"operative-planning","surgical planning":"operative-planning","technical planning":"operative-planning",
  "reconstruction":"reconstruction","reconstructive planning":"reconstruction","flap selection":"reconstruction","reconstructive options":"reconstruction",
  "complications":"complications","complication management":"complications","complication recognition":"complications",
  "perioperative-care":"perioperative-care","perioperative care":"perioperative-care","postoperative care":"perioperative-care","rehabilitation":"perioperative-care","follow-up":"perioperative-care",
  "communication":"communication","communication and structure":"communication","structured communication":"communication","presentation":"communication"
};

function normalizeOralWeakPointTags(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const normalized = value
    .filter((item): item is string => typeof item === "string")
    .map(item => ORAL_WEAK_POINT_TAG_ALIASES[item.trim().toLowerCase()])
    .filter((tag): tag is string => !!tag);
  return [...new Set(normalized)].slice(0, 5);
}

function normalizeEvaluationWeakPointTags(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const normalized = value
    .filter((item): item is string => typeof item === "string")
    .map(item => {
      const raw = item.trim().toLowerCase();
      return ORAL_WEAK_POINT_TAG_ALIASES[raw] || raw.replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 64);
    })
    .filter((tag): tag is string => !!tag && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(tag));
  return [...new Set(normalized)].slice(0, 5);
}

function isValidEvaluationReport(value: any): boolean {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const text = (item: unknown, maxLength: number): item is string =>
    typeof item === "string" && item.trim().length > 0 && item.length <= maxLength;
  const stringArray = (item: unknown, maxItems: number, maxLength: number): item is string[] =>
    Array.isArray(item) && item.length <= maxItems && item.every(entry => text(entry, maxLength));
  return Number.isFinite(value.score) && value.score >= 0 && value.score <= 10 &&
    value.maxScore === 10 &&
    text(value.overall, 1200) &&
    stringArray(value.strengths, 10, 240) &&
    stringArray(value.missingPoints, 20, 240) &&
    stringArray(value.criticalOmissions, 20, 240) &&
    text(value.clinicalReasoning, 1600) &&
    text(value.communication, 1200) &&
    text(value.improvedAnswer, 4000) &&
    text(value.nextDrill, 1200) &&
    stringArray(value.weakPointTags, 20, 96);
}

export { normalizeOralWeakPointTags, normalizeEvaluationWeakPointTags, isValidEvaluationReport };
