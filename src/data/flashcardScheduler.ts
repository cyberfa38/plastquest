import type { FlashcardProgress, FlashcardRating } from './flashcards';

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
