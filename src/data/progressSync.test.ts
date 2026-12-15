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

  it('adds independent XP events earned on separate devices', () => {
    const merged = mergeProgressStates(
      { xp: 125, xpBase: 100, xpEvents: [{ id: 'device-a:1', amount: 25, createdAt: '2026-12-10T08:00:00Z', source: 'learn' }] },
      { xp: 140, xpBase: 100, xpEvents: [{ id: 'device-b:1', amount: 40, createdAt: '2026-12-10T08:05:00Z', source: 'case' }] },
    );
    expect(merged.xp).toBe(165);
    expect(merged.xpEvents).toHaveLength(2);
    expect(merged.xpBase).toBe(100);
    expect(merged.xpEvents.map((event: { source?: string }) => event.source).sort()).toEqual(['case', 'learn']);
  });

  it('counts the same XP event only once when both devices sync it', () => {
    const event = { id: 'shared-reward', amount: 30, createdAt: '2026-12-10T08:00:00Z', source: 'achievement' };
    const merged = mergeProgressStates(
      { xp: 130, xpBase: 100, xpEvents: [event] },
      { xp: 130, xpBase: 100, xpEvents: [event] },
    );
    expect(merged.xp).toBe(130);
    expect(merged.xpEvents).toHaveLength(1);
  });

  it('preserves legacy XP as a baseline when introducing the event ledger', () => {
    const merged = mergeProgressStates({ xp: 120 }, { xp: 150 });
    expect(merged.xp).toBe(150);
    expect(merged.xpBase).toBe(150);
    expect(merged.xpEvents).toEqual([]);
  });
  it('does not let an empty or invalid remote daily quest erase valid local progress', () => {
    const merged = mergeProgressStates(
      { dailyQuest: { date: '2026-12-11', counts: { learn: 2, case: 1, review: 3 }, claimed: false } },
      { dailyQuest: { date: '', counts: { learn: 0, case: 0, review: 0 }, claimed: false } },
    );
    expect(merged.dailyQuest.date).toBe('2026-12-11');
    expect(merged.dailyQuest.counts).toEqual({ learn: 2, case: 1, review: 3 });
  });

  it('derives lastScore from the newest merged exam history item', () => {
    const merged = mergeProgressStates(
      { exams: { 'boss-hand': { maxScore: 10, lastScore: 5, history: [{ date: '2026-12-01T10:00:00Z', score: 5, maxScore: 10 }] } } },
      { exams: { 'boss-hand': { maxScore: 12, lastScore: 8, history: [{ date: '2026-12-10T10:00:00Z', score: 8, maxScore: 10 }] } } },
    );
    expect(merged.exams['boss-hand'].lastScore).toBe(8);
    expect(merged.exams['boss-hand'].maxScore).toBe(12);
  });

  it('merges lesson snapshots and spaced-review records from both devices', () => {
    const merged = mergeProgressStates(
      {
        lessonProgress: { 'lesson-a': { completed: ['intro'], answers: { q1: 'A' }, checked: { q1: true }, finished: false, updatedAt: '2026-12-10T10:00:00Z' } },
        lessonReviewQueue: [{ lessonId: 'lesson-a', questionId: 'q1', tags: ['anatomy'], misses: 1, lastAttemptAt: '2026-12-10T10:00:00Z' }],
      },
      {
        lessonProgress: { 'lesson-a': { completed: ['review'], answers: { q2: 'B' }, checked: { q2: true }, finished: true, updatedAt: '2026-12-11T10:00:00Z' } },
        lessonReviewQueue: [{ lessonId: 'lesson-a', questionId: 'q1', tags: ['vascular'], misses: 2, lastAttemptAt: '2026-12-11T10:00:00Z' }],
      },
    );
    expect(merged.lessonProgress['lesson-a'].completed).toEqual(['review', 'intro']);
    expect(merged.lessonProgress['lesson-a'].checked).toEqual({ q1: true, q2: true });
    expect(merged.lessonProgress['lesson-a'].answers).toEqual({ q1: 'A', q2: 'B' });
    expect(merged.lessonProgress['lesson-a'].finished).toBe(true);
    expect(merged.lessonReviewQueue).toHaveLength(1);
    expect(merged.lessonReviewQueue[0]).toMatchObject({ misses: 2, tags: ['vascular', 'anatomy'] });
  });

  it('preserves per-activity mastery scores and study recall/apply ratings', () => {
    const merged = mergeProgressStates(
      {
        masteryRecords: { breast: { score: 70, activityScores: { learn: 70, oral: 60 }, lastActivity: '2026-12-10T10:00:00Z' } },
        studyProgress: { breast: { attempts: 2, mastery: 70, recallRating: 2, applyRating: 3, lastStudied: '2026-12-10T10:00:00Z' } },
      },
      {
        masteryRecords: { breast: { score: 65, activityScores: { learn: 65, oral: 80, recall: 55 }, lastActivity: '2026-12-11T10:00:00Z' } },
        studyProgress: { breast: { attempts: 1, mastery: 65, recallRating: 4, applyRating: 2, lastStudied: '2026-12-11T10:00:00Z' } },
      },
    );
    expect(merged.masteryRecords.breast.activityScores).toEqual({ learn: 70, oral: 80, recall: 55 });
    expect(merged.studyProgress.breast).toMatchObject({ attempts: 2, mastery: 70, recallRating: 4, applyRating: 3 });
  });

  it('combines guest progress with existing account and cloud progress', () => {
    const guest = { completedTopics: ['Hand Surgery'], rewardLedger: ['quest:guest'], xp: 80, studyProgress: { hand: { attempts: 2, mastery: 60, lastStudied: '2026-12-12T10:00:00Z' } } };
    const account = { completedTopics: ['Breast'], rewardLedger: ['quest:account'], xp: 120, studyProgress: { breast: { attempts: 1, mastery: 40, lastStudied: '2026-12-11T10:00:00Z' } } };
    const cloud = { completedTopics: ['Burns'], rewardLedger: ['quest:cloud'], xp: 150 };
    const localWithGuest = mergeProgressStates(guest, account);
    const merged = mergeProgressStates(localWithGuest, cloud);
    expect(merged.completedTopics).toEqual(['Burns', 'Breast', 'Hand Surgery']);
    expect(merged.rewardLedger).toEqual(['quest:cloud', 'quest:account', 'quest:guest']);
    expect(merged.studyProgress).toHaveProperty('hand');
    expect(merged.studyProgress).toHaveProperty('breast');
    expect(merged.xp).toBe(150);
  });

  it('merges saved learning items across devices without resurrecting removed records', () => {
    const saved = { id: 'flashcard:lesson-a:card-1', type: 'flashcard', sourceId: 'lesson-a', contentId: 'card-1', title: 'Card', savedAt: '2026-12-15T10:00:00.000Z' };
    const merged = mergeProgressStates(
      { savedItems: [], savedItemTombstones: { 'flashcard:lesson-a:card-1': '2026-12-15T10:05:00.000Z' } },
      { savedItems: [saved], savedItemTombstones: {} },
    );
    expect(merged.savedItems).toEqual([]);
    expect(merged.savedItemTombstones['flashcard:lesson-a:card-1']).toBe('2026-12-15T10:05:00.000Z');
  });

  it('keeps a newly re-saved item newer than an older removal tombstone', () => {
    const saved = { id: 'flashcard:lesson-a:card-1', type: 'flashcard', sourceId: 'lesson-a', contentId: 'card-1', title: 'Card', savedAt: '2026-12-15T10:10:00.000Z' };
    const merged = mergeProgressStates(
      { savedItems: [saved], savedItemTombstones: {} },
      { savedItems: [], savedItemTombstones: { 'flashcard:lesson-a:card-1': '2026-12-15T10:05:00.000Z' } },
    );
    expect(merged.savedItems).toHaveLength(1);
    expect(merged.savedItemTombstones).toEqual({});
  });
});
