import { readFileSync } from 'node:fs';

const ui = readFileSync(new URL('../src/components/Flashcards.tsx', import.meta.url), 'utf8');
const data = readFileSync(new URL('../src/data/pearlsFlashcards.ts', import.meta.url), 'utf8');

const forbiddenUiPatterns = [
  /card\.sourceTitle/,
  /card\.sourceChapter/,
  /card\.sourcePages/,
  /card\.sourceEdition/,
  /Source:/i,
  /Pearls/i,
  /Clinical validation pending/i,
  /Clinical review complete/i,
  /sourceReviewStatus/i,
];

const leaks = forbiddenUiPatterns
  .filter(pattern => pattern.test(ui))
  .map(pattern => pattern.toString());

if (leaks.length > 0) {
  throw new Error(`Learner-facing Flashcards UI exposes internal source provenance: ${leaks.join(', ')}`);
}

if (/Clinical validation pending|Clinical review complete|sourceReviewStatus/i.test(ui)) {
  throw new Error('Learner-facing Flashcards UI must not expose editorial validation status.');
}

if (!data.includes('sourceTitle:') || !data.includes('sourceChapter:') || !data.includes('sourcePages:') || !data.includes('sourceEdition:')) {
  throw new Error('Internal flashcard source provenance metadata must be retained for editorial traceability.');
}

console.log('Flashcard privacy check passed: source provenance and editorial validation status remain hidden from learners.');
