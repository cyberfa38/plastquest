import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const indexPath = path.join(root, 'src/data/lessonSearchIndex.ts');
const source = fs.readFileSync(indexPath, 'utf8');
const errors = [];

const imports = [...source.matchAll(/import\s*\{([^}]+)\}\s*from\s*['"]([^'"]+)['"]/g)];
const lessonImports = [];
for (const match of imports) {
  const names = match[1].split(',').map(value => value.trim().split(/\s+as\s+/)[0]).filter(Boolean);
  for (const name of names) {
    if (/Lesson|Scaffold/.test(name)) lessonImports.push({ name, module: match[2] });
  }
}
const listMatch = source.match(/const lessons:\s*PlasticSurgeryLesson\[\]\s*=\s*\[([\s\S]*?)\];/);
if (!listMatch) {
  errors.push('Could not locate the structured lesson registry.');
} else {
  const registered = new Set(listMatch[1].match(/[A-Za-z_$][\w$]*/g) || []);
  for (const item of lessonImports) {
    if (!registered.has(item.name)) errors.push('Imported lesson is not registered in search index: ' + item.name);
  }
}
for (const required of [
  'section.content',
  'section.bullets',
  'section.table?.headers',
  'section.table?.rows',
  'section.checkpoint?.question',
  'section.checkpoint?.expectedAnswer',
  'section.checkpoint?.explanation',
  'section.levelContent',
  'lesson.tags',
  'lesson.sources',
  'lesson.sourceReviewStatus',
]) {
  if (!source.includes(required)) errors.push('Search index is missing a required searchable field: ' + required);
}
if (!source.includes("lesson.sourceReviewStatus !== 'unmapped'")) {
  errors.push('Unmapped lesson content must remain excluded from the learner-facing index.');
}
if (!source.includes("lesson.id + ':' + section.id")) {
  errors.push('Search records must retain stable lesson/section identifiers for direct navigation.');
}
const pilotCatalogPath = path.join(root, 'src/LearningEngine/pilotLessonCatalog.tsx');
const pilotCatalog = fs.readFileSync(pilotCatalogPath, 'utf8');
const pilotLines = pilotCatalog.split('\n');
const pilotImports = [
  ...pilotLines
    .filter(line => line.startsWith('import '))
    .map(line => { const moduleName = line.split("from './")[1]?.split("'")[0]; return moduleName ? moduleName + '.tsx' : undefined; }),
  ...[...pilotCatalog.matchAll(/import\(['"]\.\/([^'"]+)['"]\)/g)]
    .map(match => match[1] + '.tsx'),
].filter(Boolean);
const pilotTopics = pilotLines
  .map(line => line.trim())
  .filter(line => line.startsWith("'") && line.includes("':"))
  .map(line => line.slice(1, line.indexOf("':")));
if (!pilotImports.length || !pilotTopics.length) errors.push('Could not read the registered interactive pilot catalog.');
for (const file of pilotImports) {
  if (!source.includes(file + '?raw')) errors.push('Registered interactive pilot is missing from Medical Search: ' + file);
}
for (const topic of pilotTopics) {
  if (!source.includes("topic:'" + topic + "'")) errors.push('Registered pilot topic has no searchable entry: ' + topic);
}
if (!source.includes("import { pearlsFlashcards } from './pearlsFlashcards'")) errors.push('Pearls flashcards are missing from the Medical Search index imports.');
if (!source.includes("...pearlsFlashcards.map(card => ({")) errors.push('Pearls flashcard records are not included in the Medical Search index.');
for (const field of ['card.question', 'card.answer', 'card.explanation', 'card.tags', 'card.sourceTitle', 'card.sourceChapter', 'card.sourcePages']) {
  if (!source.includes(field)) errors.push('Flashcard Medical Search indexing is missing field: ' + field);
}
const searchUiPath = path.join(root, 'src/components/KnowledgeSearch.tsx');
const searchUi = fs.readFileSync(searchUiPath, 'utf8');
for (const topicName of ['Facial fractures', 'Mandibular fractures']) {
  if (!searchUi.includes("title:\"" + topicName + "\"")) {
    errors.push('Required fracture topic is missing from learner-facing Medical Search: ' + topicName);
  }
}
if (!searchUi.includes('onOpenFlashcard') || !searchUi.includes("entry.kind === 'flashcard'")) errors.push('Medical Search flashcard results must provide a direct review action.');
if (!searchUi.includes('const normalizeSearchText') || !searchUi.includes('replace(/') || !searchUi.includes("split(' ')") || !searchUi.includes('const searchable=normalizeSearchText') || !searchUi.includes('const haystack=normalizeSearchText')) {
  errors.push('Medical Search must normalize punctuation and whitespace before matching.');
}
for (const synonym of ['stsg', 'ftsg', 'diep', 'tram', 'alt', 'siea', 'bcc', 'scc', 'npwt', 'vca']) {
  if (!searchUi.includes(synonym + ':')) errors.push('Clinical synonym mapping is missing: ' + synonym);
}
if (!source.includes("kind:'interactive-pilot'") || !source.includes('extractPilotText')) {
  errors.push('Standalone pilot content extraction is not registered in the search index.');
}
for (const [lessonName, topicName] of [
  ['facialFracturesLesson', 'Facial fractures'],
  ['mandibularFracturesLesson', 'Mandibular fractures'],
]) {
  if (!source.includes("import { " + lessonName + " }")) {
    errors.push('Required fracture lesson is missing from Medical Search imports: ' + topicName);
  }
  if (!listMatch?.[1]?.includes(lessonName)) {
    errors.push('Required fracture lesson is missing from the structured search registry: ' + topicName);
  }
}
if (errors.length) {
  console.error('Lesson search index validation failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}
console.log('Lesson search index validation passed (' + lessonImports.length + ' imported lesson records checked; Pearls flashcards included).');
