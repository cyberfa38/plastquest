import { freeFlaps, type FlapSpec } from '../data/freeFlapAtlas';

export type FreeFlapDrillKind = 'pedicle' | 'mathes' | 'indication';

export type FreeFlapDrillOption = {
  id: string;
  text: string;
};

export type FreeFlapDrill = {
  id: string;
  flapId: string;
  kind: FreeFlapDrillKind;
  question: string;
  options: FreeFlapDrillOption[];
  correctOptionId: string;
  explanation: string;
};

const MATHES_TYPES = [1, 2, 3, 4, 5] as const;
const VASCULAR_TERMINALS = ['artery', 'vein', 'nerve', 'system', 'perforator'] as const;

/** Normalize wording before duplicate and anatomical-root checks. */
export function normalizeDrillText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

function namedAnatomicalRoots(value: string): string[] {
  const words = normalizeDrillText(value).split(' ').filter(Boolean);
  const roots = new Set<string>();

  words.forEach((word, index) => {
    if (!VASCULAR_TERMINALS.includes(word as (typeof VASCULAR_TERMINALS)[number])) return;
    // Keep the complete named structure (up to three preceding words), not
    // generic words such as "artery" or "vein" on their own.
    for (let count = 1; count <= 3 && index - count >= 0; count += 1) {
      const phrase = words.slice(index - count, index + 1).join(' ');
      if (phrase.split(' ').length >= 2) roots.add(phrase);
    }
  });

  return [...roots];
}

/**
 * Reject exact/contained duplicates and options that repeat a named vessel,
 * nerve or vascular-system root from the correct answer.
 */
export function hasAnatomicalRootCollision(correct: string, candidate: string): boolean {
  const normalizedCorrect = normalizeDrillText(correct);
  const normalizedCandidate = normalizeDrillText(candidate);
  if (!normalizedCorrect || !normalizedCandidate) return true;
  if (normalizedCorrect === normalizedCandidate) return true;

  const shorter = normalizedCorrect.length <= normalizedCandidate.length
    ? normalizedCorrect
    : normalizedCandidate;
  const longer = normalizedCorrect.length > normalizedCandidate.length
    ? normalizedCorrect
    : normalizedCandidate;
  if (shorter.length >= 8 && longer.includes(shorter)) return true;

  const candidateText = ` ${normalizedCandidate} `;
  return namedAnatomicalRoots(correct).some((root) =>
    candidateText.includes(` ${root} `),
  );
}

function createRandom(seed?: string | number): () => number {
  if (seed === undefined) return Math.random;
  const seedText = String(seed);
  let state = 2166136261;
  for (let index = 0; index < seedText.length; index += 1) {
    state ^= seedText.charCodeAt(index);
    state = Math.imul(state, 16777619);
  }
  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled<T>(items: T[], random: () => number): T[] {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const target = Math.floor(random() * (index + 1));
    [result[index], result[target]] = [result[target], result[index]];
  }
  return result;
}

function uniqueByNormalizedText(values: string[]): string[] {
  const seen = new Set<string>();
  return values.filter((value) => {
    const normalized = normalizeDrillText(value);
    if (!normalized || seen.has(normalized)) return false;
    seen.add(normalized);
    return true;
  });
}

function selectDistractors(
  correct: string,
  candidates: string[],
  random: () => number,
  count = 3,
): string[] {
  const safeCandidates = shuffled(uniqueByNormalizedText(candidates), random)
    .filter((candidate) => !hasAnatomicalRootCollision(correct, candidate));
  if (safeCandidates.length < count) {
    throw new Error(
      `Insufficient collision-free distractors for "${correct}": expected ${count}, found ${safeCandidates.length}`,
    );
  }
  return safeCandidates.slice(0, count);
}

type Draft = Omit<FreeFlapDrill, 'options' | 'correctOptionId'> & {
  correctText: string;
  distractorTexts: string[];
};

function makeDrafts(flaps: FlapSpec[], random: () => number): Draft[] {
  const drafts: Draft[] = [];

  for (const flap of flaps) {
    const otherFlaps = flaps.filter((candidate) => candidate.id !== flap.id);

    drafts.push({
      id: `${flap.id}:pedicle`,
      flapId: flap.id,
      kind: 'pedicle',
      question: `Which is the dominant vascular pedicle of the ${flap.name} flap?`,
      correctText: flap.pedicle,
      distractorTexts: selectDistractors(
        flap.pedicle,
        otherFlaps.map((candidate) => candidate.pedicle),
        random,
      ),
      explanation: flap.pedicle,
    });

    if (flap.mathes !== undefined) {
      const otherTypes = uniqueByNormalizedText(
        MATHES_TYPES
          .filter((type) => type !== flap.mathes)
          .map((type) => `Type ${type}`),
      );
      drafts.push({
        id: `${flap.id}:mathes`,
        flapId: flap.id,
        kind: 'mathes',
        question: `What is the Mathes–Nahai classification of ${flap.name}?`,
        correctText: `Type ${flap.mathes}`,
        distractorTexts: shuffled(otherTypes, random).slice(0, 3),
        explanation: `Type ${flap.mathes}: vascular pattern shown in the schematic.`,
      });
    }

    const correctIndication = flap.indications[0];
    drafts.push({
      id: `${flap.id}:indication`,
      flapId: flap.id,
      kind: 'indication',
      question: `Which defect is a characteristic indication for the ${flap.name} flap?`,
      correctText: correctIndication,
      distractorTexts: selectDistractors(
        correctIndication,
        otherFlaps.flatMap((candidate) => candidate.indications),
        random,
      ),
      explanation: flap.indications.join('; '),
    });
  }

  return drafts;
}

/**
 * Generate the atlas drill from the current flap records.
 * Supplying a seed makes question order, distractors and answer positions repeatable.
 */
export function createFreeFlapDrills(
  flaps: FlapSpec[] = freeFlaps,
  seed?: string | number,
): FreeFlapDrill[] {
  const random = createRandom(seed);
  const drafts = shuffled(makeDrafts(flaps, random), random);
  const answerPositions = shuffled(
    drafts.map((_, index) => index % 4),
    random,
  );

  return drafts.map((draft, index) => {
    const correctOptionId = `${draft.id}:correct`;
    const distractors = shuffled(draft.distractorTexts, random).map((text, optionIndex) => ({
      id: `${draft.id}:distractor:${optionIndex + 1}`,
      text,
    }));
    const options = [...distractors];
    options.splice(answerPositions[index], 0, {
      id: correctOptionId,
      text: draft.correctText,
    });

    return {
      id: draft.id,
      flapId: draft.flapId,
      kind: draft.kind,
      question: draft.question,
      options,
      correctOptionId,
      explanation: draft.explanation,
    };
  });
}
