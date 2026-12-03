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
const pilotFiles = [
  'ReconstructivePrinciplesPilot.tsx',
  'HandExaminationPilot.tsx',
  'FlexorTendonPilot.tsx',
  'ExtensorTendonPilot.tsx',
  'PeripheralNervePilot.tsx',
  'HandFracturesPilot.tsx',
];
for (const file of pilotFiles) {
  if (!source.includes(file + '?raw')) errors.push('Standalone pilot content is missing from search index: ' + file);
}
if (!source.includes("kind:'interactive-pilot'") || !source.includes('extractPilotText')) {
  errors.push('Standalone pilot content extraction is not registered in the search index.');
}
if (source.includes('facialFracturesLesson') || source.includes('Facial fractures')) {
  errors.push('Facial fractures must remain excluded from the PLASTQUEST learner-facing search index.');
}
if (errors.length) {
  console.error('Lesson search index validation failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}
console.log('Lesson search index validation passed (' + lessonImports.length + ' imported lesson records checked).');
