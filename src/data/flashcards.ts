import { pearlsFlashcards } from './pearlsFlashcards';

export type FlashcardRating = 'again' | 'hard' | 'good' | 'easy';
export type FlashcardProgress = {
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  lapses: number;
  dueAt: string;
  lastReviewedAt: string;
  lastRating: FlashcardRating;
};
export type Flashcard = {
  id: string;
  lessonId: string;
  topic: string;
  world: string;
  sectionId: string;
  sectionTitle: string;
  question: string;
  answer: string;
  explanation?: string;
  tags: string[];
  sourceReviewStatus: string;
  sourceTitle?: string;
  sourceChapter?: number;
  isHighYield?: boolean;
  sourcePages?: string;
  sourceEdition?: string;
};

// Curated cards only. Study Room checkpoints are deliberately not auto-converted.
// Pearls of Wisdom chapter order is the canonical editorial sequence.
// Stable sorting preserves the curated order of cards within each chapter.
function getLearnerFacingDeck(card: Flashcard): Pick<Flashcard, 'world' | 'topic'> {
  let { world, topic } = card;
  // Place Chapter 93 high-yield groups inside the established curriculum worlds.
  if (card.sourceChapter === 93) {
    const chapter93Worlds: Record<string, string> = {
      'Breast Surgery': 'Breast',
      'Hand Surgery': 'Hand & Upper Extremity',
      'Skin oncology and vascular anomalies': 'Skin & Soft Tissue',
      'Skin grafts and substitutes': 'Skin & Soft Tissue',
      'Microsurgery and flap surgery': 'Foundations',
      'Craniofacial': 'Head & Neck',
      'Trauma': 'Trauma & Emergency',
      'Burns and wound healing': 'Skin & Soft Tissue',
    };
    world = chapter93Worlds[world] ?? world;
  }

  // Consolidate the trunk and lower-extremity book section under one learner-facing heading.
  if (world === 'Trunk') world = 'Trunk & Lower Extremity';
  const breastMicroTopics = new Set([
    'Accessory breast tissue', 'Breast absence', 'Breast embryology', 'Breast hypoplasia',
    'Congenital breast anomalies', 'Giant fibroadenoma', 'Gynecomastia',
    'Juvenile breast hypertrophy', 'Poland syndrome', 'Tuberous breast',
  ]);
  if (world === 'Breast' && breastMicroTopics.has(topic)) {
    topic = 'Congenital & Benign Breast Conditions';
  }

  if (world === 'Aesthetic Surgery' && topic === 'Blepharoptosis') {
    return { world: 'Head & Neck', topic: 'Eyelid Surgery & Reconstruction' };
  }
  if (world === 'Head & Neck' && topic === 'Eyelid reconstruction') {
    topic = 'Eyelid Surgery & Reconstruction';
  }

  const auricularReconstructionTopics = new Set([
    'Ear reconstruction', 'Alloplastic auricular reconstruction',
    'Auricular soft-tissue coverage', 'Autologous auricular reconstruction',
  ]);
  const congenitalEarTopics = new Set([
    'Auricular anatomy and blood supply', 'Congenital auricular deformities',
    'External ear anatomy and assessment', 'Microtia', 'Microtia and associated conditions',
    'Microtia and auricular embryology', 'Microtia reconstruction planning',
    'Neonatal ear moulding', 'Otoplasty complications', 'Otoplasty techniques',
    'Prominent ear assessment',
  ]);
  if (world === 'Head & Neck' && auricularReconstructionTopics.has(topic)) {
    topic = 'Auricular Reconstruction';
  } else if (world === 'Head & Neck' && congenitalEarTopics.has(topic)) {
    topic = 'Congenital Ear Conditions & Otoplasty';
  }

  if (world === 'Head & Neck' && ['Cleft lip', 'Cleft palate'].includes(topic)) {
    topic = 'Cleft Lip & Palate';
  }
  const headNeckReconstructionTopics = new Set([
    'Head and neck microsurgery', 'Hearing and temporal bone assessment',
    'Maxillary and midface reconstruction', 'Oral cavity reconstruction',
    'Pharyngoesophageal reconstruction', 'Skull base reconstruction',
  ]);
  if (world === 'Head & Neck' && headNeckReconstructionTopics.has(topic)) {
    topic = 'Head & Neck Reconstruction';
  }
  if (world === 'Head & Neck' && ['Scalp reconstruction', 'Scalp and calvarial reconstruction'].includes(topic)) {
    topic = 'Scalp & Calvarial Reconstruction';
  }

  if (world === 'Hand & Upper Extremity' && topic === 'Rheumatoid Hand') {
    topic = 'Hand Arthritis';
  }

  if (world === 'Foundations' && ['Negative Pressure Wound Therapy', 'Tissue Expansion'].includes(topic)) {
    topic = 'Soft-Tissue Reconstruction Adjuncts';
  }
  if (world === 'Foundations' && ['Flap principles and vascular anatomy', 'Perforator flap planning'].includes(topic)) {
    topic = 'Flap Principles & Perforator Planning';
  }
  if (world === 'Foundations' && topic === 'Microsurgery') {
    const principles = new Set([
      'Indications and patient selection', 'Microvascular anastomosis', 'Vein grafts and size discrepancy',
    ]);
    topic = principles.has(card.sectionTitle)
      ? 'Microsurgery: Principles & Anastomosis'
      : 'Microsurgery: Equipment, Monitoring & Salvage';
  }
  if (world === 'Foundations' && topic === 'Perforator Flaps') {
    const design = new Set([
      '6. Perforator selection, flap design and elevation', '4. Workhorse flaps: ALT and DIEP',
    ]);
    topic = design.has(card.sectionTitle)
      ? 'Perforator Flap Design & Workhorse Flaps'
      : 'Perforator Flap Anatomy, Mapping & Salvage';
  }

  if (world === 'Skin & Soft Tissue' && topic === 'Giant congenital melanocytic nevus') {
    topic = 'Melanocytic Nevi & Melanoma Risk';
  }
  if (world === 'Skin & Soft Tissue' && topic === 'Melanoma') {
    const diagnosticSections = new Set([
      'Melanoma biology and epidemiology', 'Clinical and histological subtypes',
      'History and clinical examination',
    ]);
    topic = diagnosticSections.has(card.sectionTitle)
      ? 'Melanocytic Nevi & Melanoma Risk'
      : 'Melanoma: Staging, Treatment & Reconstruction';
  }
  if (['Scar Management', 'Wound Healing', 'Pressure Injuries', 'Pressure sores'].includes(topic)) {
    world = 'Skin & Soft Tissue';
    topic = 'Wound Healing, Scars & Pressure Injuries';
  }

  if (world === 'Trunk & Lower Extremity' && topic === 'Lower extremity reconstruction') {
    topic = card.sourceChapter === 86
      ? 'Lower Extremity Reconstruction: Soft-Tissue & Flap Concepts'
      : 'Lower Extremity Reconstruction: Orthopaedic Concepts';
  }

  return { world, topic };
}

export const flashcards: Flashcard[] = pearlsFlashcards
  .map(card => ({ ...card, ...getLearnerFacingDeck(card), isHighYield: card.sourceChapter === 93 }))
  .sort((a, b) =>
    (a.sourceChapter ?? Number.MAX_SAFE_INTEGER) - (b.sourceChapter ?? Number.MAX_SAFE_INTEGER),
  );

export function scheduleFlashcardReview(
  previous: FlashcardProgress | undefined,
  rating: FlashcardRating,
  now = new Date(),
): FlashcardProgress {
  const prior = previous || {
    repetitions: 0, intervalDays: 0, easeFactor: 2.3, lapses: 0,
    dueAt: now.toISOString(), lastReviewedAt: '', lastRating: 'good' as FlashcardRating,
  };
  const ease = Math.max(1.3, Math.min(3.0, prior.easeFactor || 2.3));
  let repetitions = prior.repetitions || 0;
  let intervalDays = prior.intervalDays || 0;
  let easeFactor = ease;
  let lapses = prior.lapses || 0;
  let dueAt: Date;

  if (rating === 'again') {
    repetitions = 0;
    intervalDays = 0;
    easeFactor = Math.max(1.3, ease - 0.2);
    lapses += 1;
    dueAt = new Date(now.getTime() + 10 * 60 * 1000);
  } else {
    if (rating === 'hard') {
      intervalDays = repetitions === 0 ? 1 : Math.max(1, Math.round(intervalDays * 1.2));
      easeFactor = Math.max(1.3, ease - 0.15);
    } else if (rating === 'good') {
      intervalDays = repetitions === 0 ? 1 : repetitions === 1 ? 3 : Math.max(1, Math.round(intervalDays * ease));
    } else {
      intervalDays = repetitions === 0 ? 4 : Math.max(2, Math.round(intervalDays * ease * 1.3));
      easeFactor = Math.min(3.0, ease + 0.15);
    }
    repetitions += 1;
    dueAt = new Date(now);
    dueAt.setDate(dueAt.getDate() + intervalDays);
  }

  return {
    repetitions, intervalDays, easeFactor, lapses,
    dueAt: dueAt.toISOString(),
    lastReviewedAt: now.toISOString(),
    lastRating: rating,
  };
}

export function getFlashcardStats(
  cards: Flashcard[],
  progress: Record<string, FlashcardProgress>,
  now = new Date(),
) {
  let due = 0, fresh = 0, learning = 0, mastered = 0;
  for (const card of cards) {
    const record = progress[card.id];
    if (!record) { fresh += 1; continue; }
    if (record.repetitions >= 5 && record.intervalDays >= 21) mastered += 1;
    else learning += 1;
    if (Date.parse(record.dueAt) <= now.getTime()) due += 1;
  }
  return { total: cards.length, due, fresh, learning, mastered };
}

export function getFlashcardDecks(cards: Flashcard[]) {
  const worlds = new Map<string, Map<string, Flashcard[]>>();
  const firstAppearance = new Map<string, number>();
  cards.forEach((card, index) => {
    if (!worlds.has(card.world)) {
      worlds.set(card.world, new Map());
      firstAppearance.set(card.world, index);
    }
    const topics = worlds.get(card.world)!;
    if (!topics.has(card.topic)) topics.set(card.topic, []);
    topics.get(card.topic)!.push(card);
  });
  // Main headings follow Pearls chapter order. If two worlds first appear
  // in the same chapter, preserve their first appearance in the curated
  // Pearls-ordered card list rather than applying an alphabetical tie-break.
  const worldOrder = [...worlds.entries()]
    .map(([world, topics]) => ({
      world,
      topics,
      firstChapter: Math.min(...[...topics.values()].flat().map(card =>
        card.sourceChapter ?? Number.MAX_SAFE_INTEGER
      )),
      firstAppearance: firstAppearance.get(world) ?? Number.MAX_SAFE_INTEGER,
    }))
    .sort((a, b) => a.firstChapter - b.firstChapter || a.firstAppearance - b.firstAppearance);

  return worldOrder.map(({ world, topics }) => ({
    world,
    topics: [...topics.entries()]
      .sort(([a], [b]) => {
        const aHighYield = /\bhigh[ -]?yield\b/i.test(a);
        const bHighYield = /\bhigh[ -]?yield\b/i.test(b);
        if (aHighYield !== bHighYield) return aHighYield ? -1 : 1;
        return a.localeCompare(b);
      })
      .map(([topic, items]) => ({
        topic,
        cards: [...items].sort((a, b) =>
          a.question.localeCompare(b.question) || a.sectionTitle.localeCompare(b.sectionTitle),
        ),
      })),
  }));
}

export function selectFlashcardSession(
  cards: Flashcard[],
  progress: Record<string, FlashcardProgress>,
  limit: number,
  topic?: string,
  dueOnly = false,
  now = new Date(),
): Flashcard[] {
  const eligible = topic ? cards.filter(card => card.topic === topic) : cards;
  const due = eligible.filter(card => progress[card.id] && Date.parse(progress[card.id].dueAt) <= now.getTime());
  const fresh = dueOnly ? [] : eligible.filter(card => !progress[card.id]);
  const learning = dueOnly ? [] : eligible.filter(card => progress[card.id] && Date.parse(progress[card.id].dueAt) > now.getTime());
  const sortDue = (a: Flashcard, b: Flashcard) =>
    Date.parse(progress[a.id]?.dueAt || '') - Date.parse(progress[b.id]?.dueAt || '');
  return [...due.sort(sortDue), ...fresh, ...learning.sort(sortDue)].slice(0, limit);
}
