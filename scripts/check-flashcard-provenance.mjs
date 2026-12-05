import { readFileSync } from 'node:fs';

const ui = readFileSync(new URL('../src/components/Flashcards.tsx', import.meta.url), 'utf8');
const data = readFileSync(new URL('../src/data/pearlsFlashcards.ts', import.meta.url), 'utf8');

const forbiddenUiPatterns = [
  /card\\.sourceTitle/,
  /card\\.sourceChapter/,
  /card\\.sourcePages/,
  /card\\.sourceEdition/,
  /Source:/i,
  /Pearls of Wisdom/i,
];

const leaks = forbiddenUiPatterns
  .filter(pattern => pattern.test(ui))
  .map(pattern => pattern.toString());

if (leaks.length > 0) {
  throw new Error(`Learner-facing Flashcards UI exposes internal source provenance: ${leaks.join(', ')}`);
}

if (!ui.includes('flashcard-review-status')) {
  throw new Error('Flashcards UI must keep clinical review status separate from source attribution.');
}

if (!data.includes('sourceTitle:') || !data.includes('sourceChapter:') || !data.includes('sourcePages:') || !data.includes('sourceEdition:')) {
  throw new Error('Internal flashcard source provenance metadata must be retained for editorial traceability.');
}

console.log('Flashcard provenance check passed: source metadata is retained internally and hidden from learners.');
