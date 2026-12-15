import { describe, expect, it } from 'vitest';
import { isSavedItem, normalizeSavedItems, toggleSavedItem } from './savedItems';

describe('saved learning items', () => {
  const section = { type: 'study-room' as const, sourceId: 'world::topic', contentId: 'section-1', title: 'Anatomy', topic: 'world::topic' };
  it('adds a saved item and prevents duplicate records', () => {
    const first = toggleSavedItem([], section);
    const second = toggleSavedItem(first, section);
    expect(first).toHaveLength(1);
    expect(second).toHaveLength(0);
  });
  it('uses content type and source identity to avoid cross-module collisions', () => {
    const values = normalizeSavedItems([
      { ...section, savedAt: '2026-12-15T10:00:00.000Z' },
      { ...section, type: 'flashcard', savedAt: '2026-12-15T10:01:00.000Z' },
    ]);
    expect(values).toHaveLength(2);
  });
  it('sanitizes malformed items and keeps the latest duplicate', () => {
    const values = normalizeSavedItems([
      { ...section, savedAt: '2026-12-14T10:00:00.000Z' },
      { ...section, title: 'Updated title', savedAt: '2026-12-15T10:00:00.000Z' },
      { type: 'unknown', sourceId: 'x', contentId: 'y' },
      null,
    ]);
    expect(values).toHaveLength(1);
    expect(values[0].title).toBe('Updated title');
    expect(isSavedItem(values, section)).toBe(true);
  });
  it('preserves the complete MCQ payload for later practice', () => {\n    const mcq = { type: 'mcq' as const, sourceId: 'lesson-a', contentId: 'q-1', title: 'Which flap?', question: { prompt: 'Which flap?', options: ['A', 'B'], correctIndex: 1, answer: 'B', explanation: 'Clinical rationale.' } };\n    const saved = normalizeSavedItems(toggleSavedItem([], mcq));\n    expect(saved[0].question?.options).toEqual(['A', 'B']);\n    expect(saved[0].question?.correctIndex).toBe(1);\n    expect(saved[0].question?.explanation).toBe('Clinical rationale.');\n  });\n  it('removes only the saved record without mutating its input', () => {
    const saved = toggleSavedItem([], section);
    const removed = toggleSavedItem(saved, section);
    expect(saved).toHaveLength(1);
    expect(removed).toHaveLength(0);
  });
});
