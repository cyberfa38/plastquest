import { describe, expect, it } from 'vitest';
import { mergeProgressStates } from './progressSync';

describe('mergeProgressStates', () => {
  it('preserves independent completed topics and one-time reward ledgers', () => {
    const merged = mergeProgressStates(
      { completedTopics: ['Breast'], rewardLedger: ['quest:one'], xp: 120 },
      { completedTopics: ['Hand Surgery'], rewardLedger: ['quest:two'], xp: 150 },
    );
    expect(merged.completedTopics).toEqual(['Hand Surgery', 'Breast']);
    expect(merged.rewardLedger).toEqual(['quest:two', 'quest:one']);
    expect(merged.xp).toBe(150);
  });

  it('merges exam history and weak points without duplicating matching attempts', () => {
    const merged = mergeProgressStates(
      { exams: { 'boss-hand': { attempts: 1, bestScore: 7, xpEarned: 80, history: [{ date: '2026-12-01', score: 7, maxScore: 10 }], weakPoints: [{ key: 'nerve', misses: 1, mastered: false }] } } },
      { exams: { 'boss-hand': { attempts: 1, bestScore: 8, xpEarned: 90, history: [{ date: '2026-12-02', score: 8, maxScore: 10 }], weakPoints: [{ key: 'nerve', misses: 2, mastered: true }] } } },
    );
    expect(merged.exams['boss-hand'].attempts).toBe(2);
    expect(merged.exams['boss-hand'].bestScore).toBe(8);
    expect(merged.exams['boss-hand'].history).toHaveLength(2);
    expect(merged.exams['boss-hand'].weakPoints[0]).toMatchObject({ key: 'nerve', misses: 2, mastered: true });
  });

  it('keeps the latest flashcard and study records while retaining mastered flags', () => {
    const merged = mergeProgressStates(
      { flashcardProgress: { card: { repetitions: 2, lastReviewedAt: '2026-12-01T10:00:00Z' } }, oralWeakPointMastery: { anatomy: { mastered: true, successStreak: 3, lastReviewed: '2026-12-01T10:00:00Z' } } },
      { flashcardProgress: { card: { repetitions: 1, lastReviewedAt: '2026-11-30T10:00:00Z' } }, oralWeakPointMastery: { anatomy: { mastered: false, successStreak: 1, lastReviewed: '2026-12-02T10:00:00Z' } } },
    );
    expect(merged.flashcardProgress.card.repetitions).toBe(2);
    expect(merged.oralWeakPointMastery.anatomy.mastered).toBe(false);
    expect(merged.oralWeakPointMastery.anatomy.successStreak).toBe(1);
  });
});
