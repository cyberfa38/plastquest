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
  sourcePages?: string;
  sourceEdition?: string;
};

// Curated cards only. Study Room checkpoints are deliberately not auto-converted.
// Pearls of Wisdom chapter order is the canonical editorial sequence.
// Stable sorting preserves the curated order of cards within each chapter.
export const flashcards: Flashcard[] = [...pearlsFlashcards].sort(
  (a, b) => (a.sourceChapter ?? Number.MAX_SAFE_INTEGER) - (b.sourceChapter ?? Number.MAX_SAFE_INTEGER),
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
  for (const card of cards) {
    if (!worlds.has(card.world)) worlds.set(card.world, new Map());
    const topics = worlds.get(card.world)!;
    if (!topics.has(card.topic)) topics.set(card.topic, []);
    topics.get(card.topic)!.push(card);
  }
  return [...worlds.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([world, topics]) => ({
      world,
      topics: [...topics.entries()]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([topic, items]) => ({
          topic,
          cards: [...items].sort((a, b) =>
            a.sectionTitle.localeCompare(b.sectionTitle) || a.question.localeCompare(b.question),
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
