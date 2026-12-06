import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';

const require = createRequire(import.meta.url);
const ts = require('typescript');

require.extensions['.ts'] = (module, filename) => {
  const source = readFileSync(filename, 'utf8');
  const result = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
    reportDiagnostics: true,
  });
  const errors = (result.diagnostics || []).filter(d => d.category === ts.DiagnosticCategory.Error);
  if (errors.length) {
    throw new Error(ts.formatDiagnosticsWithColorAndContext(errors, {
      getCurrentDirectory: () => process.cwd(),
      getCanonicalFileName: name => name,
      getNewLine: () => '\n',
    }));
  }
  module._compile(result.outputText, filename);
};

const { flashcards, getFlashcardDecks } = require(resolve(process.cwd(), 'src/data/flashcards.ts'));
if (!Array.isArray(flashcards) || flashcards.length === 0) {
  throw new Error('The curated flashcard catalogue is empty or could not be loaded.');
}

const ids = new Map();
const stems = new Map();
const duplicateStems = [];
const missing = [];
for (const [index, card] of flashcards.entries()) {
  const label = `card #${index + 1} (${card.id || 'missing id'})`;
  for (const field of ['id', 'lessonId', 'topic', 'world', 'sectionId', 'sectionTitle', 'question', 'answer', 'sourceReviewStatus']) {
    if (typeof card[field] !== 'string' || !card[field].trim()) missing.push(`${label}: missing ${field}`);
  }
  if (ids.has(card.id)) throw new Error(`Duplicate flashcard ID: ${card.id} (also ${ids.get(card.id)})`);
  ids.set(card.id, label);
  const stem = String(card.question || '').trim().replace(/\s+/g, ' ').toLocaleLowerCase('en');
  if (stems.has(stem)) duplicateStems.push(`"${card.question}" (${stems.get(stem)} and ${label})`);
  else stems.set(stem, label);
}
if (duplicateStems.length) throw new Error(`Duplicate question stems (\n${duplicateStems.join('\n')}\n)`);
if (missing.length) throw new Error(`Flashcard catalogue has incomplete records:\n${missing.slice(0, 30).join('\n')}`);

const decks = getFlashcardDecks(flashcards);
const visible = decks.flatMap(world => world.topics.map(topic => ({
  world: world.world,
  topic: topic.topic,
  count: topic.cards.length,
  sorted: topic.cards.every((card, index, cards) =>
    index === 0 || cards[index - 1].question.localeCompare(card.question) <= 0
  ),
})));
const unsorted = visible.filter(deck => !deck.sorted);
if (unsorted.length) throw new Error(`Visible decks are not alphabetically sorted by question: ${unsorted.map(d => `${d.world} / ${d.topic}`).join('; ')}`);

const micro = visible.filter(deck => deck.count < 20);
const oversized = visible.filter(deck => deck.count > 35);
console.log(`Flashcard catalogue audit: ${flashcards.length} cards, ${visible.length} visible decks, ${ids.size} unique IDs, ${stems.size} unique question stems.`);
console.log(`Deck-size review: ${micro.length} decks below 20 cards; ${oversized.length} decks above 35 cards.`);
for (const deck of visible) console.log(`  ${deck.world} / ${deck.topic}: ${deck.count} cards`);
for (const [world, topic] of [
  ['Aesthetic Surgery', 'Blepharoplasty'],
  ['Skin & Soft Tissue', 'Melanoma'],
  ['Head & Neck', 'Ear reconstruction'],
  ['Trunk & Lower Extremity', 'Lower extremity reconstruction'],
]) {
  const cards = flashcards.filter(card => card.world === world && card.topic === topic);
  const sections = new Map();
  const chapters = new Map();
  for (const card of cards) {
    sections.set(card.sectionTitle, (sections.get(card.sectionTitle) || 0) + 1);
    chapters.set(card.sourceChapter ?? 'supplementary', (chapters.get(card.sourceChapter ?? 'supplementary') || 0) + 1);
  }
  console.log(`  TARGET DETAIL ${world} / ${topic}: chapters ${[...chapters].map(([name, count]) => `${name} (${count})`).join('; ')}; sections ${[...sections].map(([name, count]) => `${name} (${count})`).join('; ')}`);
}
for (const deck of [...micro, ...oversized]) {
  const cards = flashcards.filter(card => card.world === deck.world && card.topic === deck.topic);
  const sections = new Map();
  for (const card of cards) sections.set(card.sectionTitle, (sections.get(card.sectionTitle) || 0) + 1);
  console.log(`  DETAIL ${deck.world} / ${deck.topic}: ${[...sections].map(([name, count]) => `${name} (${count})`).join('; ')}`);
}
console.log('Flashcard catalogue structural audit passed: required metadata, unique IDs/stems and alphabetical learner-facing order verified.');
