import { describe, expect, it } from 'vitest';
import { calculateBoardReadiness, domainFor, topicMatches } from './boardReadiness';
import { flashcards } from './flashcards';

const score = (result: ReturnType<typeof calculateBoardReadiness>[number], id: string) => result.metrics.find(metric => metric.id === id)!;

describe('Board Readiness evidence model', () => {
  it('keeps the five evidence dimensions separate and never creates a single readiness score', () => {
    const [result] = calculateBoardReadiness({});
    expect(result.metrics.map(metric => metric.id)).toEqual(['coverage', 'retention', 'cases', 'boss', 'oral']);
    expect(result).not.toHaveProperty('score');
    expect(result.metrics.every(metric => metric.score === null && metric.confidence === 'Insufficient data')).toBe(true);
  });

  it('caps confidence when a domain has evidence from only one modality', () => {
    const burnCards = flashcards.filter(card => topicMatches('burns', card.topic, card.world, ...card.tags)).slice(0, 12);
    expect(burnCards.length).toBeGreaterThanOrEqual(3);
    const flashcardProgress = Object.fromEntries(burnCards.map((card, index) => [card.id, {
      lastRating: 'easy' as const,
      lastReviewedAt: '2026-12-' + String(index + 1).padStart(2, '0'),
      repetitions: 4,
    }]));
    const result = calculateBoardReadiness({ flashcardProgress }).find(item => item.id === 'burns')!;
    const retention = score(result, 'retention');
    expect(retention.score).toBe(100);
    expect(retention.samples).toBe(burnCards.length);
    expect(retention.confidence).toBe('Low confidence');
    expect(result.metrics.filter(item => item.samples > 0)).toHaveLength(1);
  });

  it('does not count completed case IDs as scored clinical performance', () => {
    const result = calculateBoardReadiness({ done: ['trauma-humerus', 'trauma-ankle-3c'] }).find(item => item.id === 'trauma')!;
    expect(score(result, 'cases').samples).toBe(0);
    expect(score(result, 'cases').score).toBeNull();
  });

  it('uses actual case score history and keeps Boss Exam evidence separate', () => {
    const result = calculateBoardReadiness({
      exams: {
        'trauma-humerus': { attempts: 1, bestScore: 8, maxScore: 10, lastScore: 8, history: [{ date: '2026-12-01', score: 8, maxScore: 10 }], weakPoints: [] },
        'trauma-ankle-3c': { attempts: 1, bestScore: 6, maxScore: 10, lastScore: 6, history: [{ date: '2026-12-02', score: 6, maxScore: 10 }], weakPoints: [] },
        'trauma-tibia-3c': { attempts: 1, bestScore: 7, maxScore: 10, lastScore: 7, history: [{ date: '2026-12-03', score: 7, maxScore: 10 }], weakPoints: [] },
        'boss-trauma': { attempts: 3, bestScore: 9, maxScore: 10, lastScore: 9, history: [{ date: '2026-12-01', score: 7, maxScore: 10 }, { date: '2026-12-02', score: 8, maxScore: 10 }, { date: '2026-12-03', score: 9, maxScore: 10 }], weakPoints: [] },
      },
    }).find(item => item.id === 'trauma')!;
    expect(score(result, 'cases').score).toBe(70);
    expect(score(result, 'cases').samples).toBe(3);
    expect(score(result, 'boss').score).toBe(80);
    expect(score(result, 'boss').samples).toBe(3);
  });

  it('does not let repeated attempts on one case create false confidence', () => {
    const result = calculateBoardReadiness({
      exams: {
        'trauma-humerus': { attempts: 3, bestScore: 9, maxScore: 10, lastScore: 9, history: [{ date: '2026-12-01', score: 7, maxScore: 10 }, { date: '2026-12-02', score: 8, maxScore: 10 }, { date: '2026-12-03', score: 9, maxScore: 10 }], weakPoints: [] },
      },
    }).find(item => item.id === 'trauma')!;
    expect(score(result, 'cases').samples).toBe(1);
    expect(score(result, 'cases').score).toBeNull();
  });

  it('does not classify melanoma as Burns or carpal tunnel as Congenital', () => {
    expect(domainFor('Melanoma · Skin & Soft Tissue')).toBe('tumours');
    expect(domainFor('Carpal Tunnel Syndrome · Hand & Upper Extremity')).toBe('hand');
    expect(domainFor('Burn contracture · Skin & Soft Tissue')).toBe('burns');
  });

  it('honours the explicit curriculum world for hand and burn content', () => {
    expect(topicMatches('hand', 'Tendon injury', 'Hand & Upper Extremity')).toBe(true);
    expect(topicMatches('trauma', 'Tendon injury', 'Hand & Upper Extremity')).toBe(false);
    expect(topicMatches('burns', 'Burn injury', 'Trauma & Emergency')).toBe(true);
  });

  it('does not prioritize mastered weak points', () => {
    const result = calculateBoardReadiness({
      exams: {
        'trauma-humerus': { attempts: 1, bestScore: 5, maxScore: 10, lastScore: 5, history: [{ date: '2026-12-02', score: 5, maxScore: 10 }], weakPoints: [{ title: 'Mastered radial nerve assessment', misses: 8, mastered: true }] },
      },
    }).find(item => item.id === 'trauma')!;
    expect(result.weakest).not.toContain('Mastered radial');
  });

  it('uses insufficient-data labels until at least three observations exist', () => {
    const results = calculateBoardReadiness({
      aiOralHistory: [{ date: '2026-12-10', topic: 'Burns assessment', score: 9, maxScore: 10, weakPoints: [] }],
    });
    const oral = score(results.find(item => item.id === 'burns')!, 'oral');
    expect(oral.score).toBeNull();
    expect(oral.confidence).toBe('Insufficient data');
    expect(oral.samples).toBe(1);
  });
});
