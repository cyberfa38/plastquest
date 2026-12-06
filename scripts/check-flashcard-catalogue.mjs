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

const earliestChapterByWorld = new Map();
for (const card of flashcards) {
  const chapter = card.sourceChapter ?? Number.MAX_SAFE_INTEGER;
  earliestChapterByWorld.set(card.world, Math.min(earliestChapterByWorld.get(card.world) ?? Number.MAX_SAFE_INTEGER, chapter));
}
const expectedWorlds = [...earliestChapterByWorld.entries()]
  .sort((a, b) => a[1] - b[1] || a[0].localeCompare(b[0]))
  .map(([world]) => world);
const actualWorlds = decks.map(deck => deck.world);
if (JSON.stringify(actualWorlds) !== JSON.stringify(expectedWorlds)) {
  throw new Error(`Main headings do not follow first Pearls chapter order. Expected: ${expectedWorlds.join(' > ')}; got: ${actualWorlds.join(' > ')}`);
}
if (actualWorlds.includes('Trunk')) throw new Error('The separate Trunk heading remains; it must be merged into Trunk & Lower Extremity.');
const topicOrderErrors = decks.flatMap(deck => {
  const names = deck.topics.map(topic => topic.topic);
  const expected = [...names].sort((a, b) => {
    const aHighYield = /\bhigh[ -]?yield\b/i.test(a);
    const bHighYield = /\bhigh[ -]?yield\b/i.test(b);
    if (aHighYield !== bHighYield) return aHighYield ? -1 : 1;
    return a.localeCompare(b);
  });
  return JSON.stringify(names) === JSON.stringify(expected) ? [] : [deck.world];
});
if (topicOrderErrors.length) throw new Error(`Topics are not High Yield first, then alphabetical: ${topicOrderErrors.join('; ')}`);

const micro = visible.filter(deck => deck.count < 20);
const oversized = visible.filter(deck => deck.count > 35);
const approvedOversized = oversized.filter(deck =>
  deck.world === 'Aesthetic Surgery' && deck.topic === 'Rhinoplasty' && deck.count === 36
);
const unapprovedOversized = oversized.filter(deck => !approvedOversized.includes(deck));
console.log(`Flashcard catalogue audit: ${flashcards.length} cards, ${visible.length} visible decks, ${ids.size} unique IDs, ${stems.size} unique question stems.`);
console.log(`Deck-size review: ${micro.length} decks below 20 cards; ${unapprovedOversized.length} unapproved decks above 35 cards.`);
for (const deck of visible) console.log(`  ${deck.world} / ${deck.topic}: ${deck.count} cards`);
if (approvedOversized.length) console.log('  DOCUMENTED EXCEPTION Aesthetic Surgery / Rhinoplasty: 36 clinically distinct cards retained as one coherent deck.');
if (micro.length || unapprovedOversized.length) {
  throw new Error(`Learner-facing deck-size policy failed. Micro-decks: ${micro.map(d => `${d.world} / ${d.topic} (${d.count})`).join('; ')}. Oversized decks: ${unapprovedOversized.map(d => `${d.world} / ${d.topic} (${d.count})`).join('; ')}.`);
}
console.log('Flashcard catalogue structural audit passed: required metadata, unique IDs/stems, alphabetical order and deck-size policy verified.');
