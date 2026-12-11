import { describe, expect, it } from 'vitest';
import { calculateBoardReadiness } from './boardReadiness';

const score = (result: ReturnType<typeof calculateBoardReadiness>[number], id: string) => result.metrics.find(metric => metric.id === id)!;

describe('Board Readiness evidence model', () => {
  it('keeps the five evidence dimensions separate and never creates a single readiness score', () => {
    const [result] = calculateBoardReadiness({});
    expect(result.metrics.map(metric => metric.id)).toEqual(['coverage', 'retention', 'cases', 'boss', 'oral']);
    expect(result).not.toHaveProperty('score');
    expect(result.metrics.every(metric => metric.score === null && metric.confidence === 'Insufficient data')).toBe(true);
  });

  it('does not count completed case IDs as scored clinical performance', () => {
    const [result] = calculateBoardReadiness({ done: ['trauma-humerus', 'trauma-ankle-3c'] });
    expect(score(result, 'cases').samples).toBe(0);
    expect(score(result, 'cases').score).toBeNull();
  });

  it('uses actual case score history and keeps Boss Exam evidence separate', () => {
    const [result] = calculateBoardReadiness({
      exams: {
        'trauma-humerus': { attempts: 2, bestScore: 9, maxScore: 10, lastScore: 6, history: [{ date: '2026-12-01', score: 8, maxScore: 10 }, { date: '2026-12-02', score: 6, maxScore: 10 }], weakPoints: [] },
        'boss-trauma': { attempts: 3, bestScore: 9, maxScore: 10, lastScore: 9, history: [{ date: '2026-12-01', score: 7, maxScore: 10 }, { date: '2026-12-02', score: 8, maxScore: 10 }, { date: '2026-12-03', score: 9, maxScore: 10 }], weakPoints: [] },
      },
    });
    expect(score(result, 'cases').score).toBe(70);
    expect(score(result, 'cases').samples).toBe(2);
    expect(score(result, 'boss').score).toBe(80);
    expect(score(result, 'boss').samples).toBe(3);
  });

  it('does not classify melanoma as Burns or carpal tunnel as Congenital', () => {
    const results = calculateBoardReadiness({
      flashcardProgress: {
        'known-melanoma-card': { lastRating: 'easy', lastReviewedAt: '2026-12-10', repetitions: 4 },
        'known-carpal-card': { lastRating: 'good', lastReviewedAt: '2026-12-10', repetitions: 3 },
      },
    });
    expect(score(results.find(item => item.id === 'tumours')!, 'retention').samples).toBeGreaterThan(0);
    expect(score(results.find(item => item.id === 'burns')!, 'retention').samples).toBe(0);
    expect(score(results.find(item => item.id === 'hand')!, 'retention').samples).toBeGreaterThan(0);
    expect(score(results.find(item => item.id === 'congenital')!, 'retention').samples).toBe(0);
  });

  it('does not prioritize mastered weak points', () => {
    const [result] = calculateBoardReadiness({
      exams: {
        'trauma-humerus': { attempts: 1, bestScore: 5, maxScore: 10, lastScore: 5, history: [{ date: '2026-12-02', score: 5, maxScore: 10 }], weakPoints: [{ title: 'Mastered radial nerve assessment', misses: 8, mastered: true }] },
      },
    });
    expect(result.weakest).not.toContain('Mastered radial');
  });

  it('uses insufficient-data labels until at least three observations exist', () => {
    const results = calculateBoardReadiness({
      aiOralHistory: [{ date: '2026-12-10', topic: 'Burns assessment', score: 9, maxScore: 10 }],
    });
    const oral = score(results.find(item => item.id === 'burns')!, 'oral');
    expect(oral.score).toBeNull();
    expect(oral.confidence).toBe('Insufficient data');
    expect(oral.samples).toBe(1);
  });
});
