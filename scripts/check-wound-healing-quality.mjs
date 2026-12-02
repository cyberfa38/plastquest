import { readFileSync } from 'node:fs';

const file = 'src/LearningEngine/lessonSchema.ts';
const source = readFileSync(file, 'utf8');
const marker = 'knowledgeCheck: [';
const start = source.indexOf(marker);
if (start < 0) throw new Error('Wound Healing knowledgeCheck array was not found.');

const open = source.indexOf('[', start);
let depth = 0;
let inString = false;
let escaped = false;
let end = -1;
for (let i = open; i < source.length; i += 1) {
  const char = source[i];
  if (inString) {
    if (escaped) escaped = false;
    else if (char === '\\') escaped = true;
    else if (char === '"') inString = false;
    continue;
  }
  if (char === '"') inString = true;
  else if (char === '[') depth += 1;
  else if (char === ']') {
    depth -= 1;
    if (depth === 0) { end = i; break; }
  }
}
if (end < 0) throw new Error('Could not safely parse Wound Healing question array.');

let questions;
try {
  questions = JSON.parse(source.slice(open, end + 1));
} catch (error) {
  throw new Error(`Wound Healing questions must remain valid JSON records: ${error.message}`);
}

const errors = [];
const ids = new Set();
if (questions.length !== 20) errors.push(`Expected 20 Wound Healing questions; found ${questions.length}.`);

for (const [index, question] of questions.entries()) {
  const label = question.id || `question #${index + 1}`;
  if (!question.id) errors.push(`${label}: missing stable id.`);
  else if (ids.has(question.id)) errors.push(`${label}: duplicate id.`);
  else ids.add(question.id);

  if (question.type !== 'single-best-answer') errors.push(`${label}: unsupported question type.`);
  if (!question.prompt?.trim()) errors.push(`${label}: missing prompt.`);
  if (!Array.isArray(question.options) || question.options.length !== 4 || question.options.some(option => typeof option !== 'string' || !option.trim())) {
    errors.push(`${label}: expected exactly four non-empty options.`);
  }
  if (!Number.isInteger(question.correctIndex) || question.correctIndex < 0 || question.correctIndex >= (question.options?.length ?? 0)) {
    errors.push(`${label}: correctIndex is outside the option range.`);
  }
  if (!question.answer?.trim() || !question.explanation?.trim()) errors.push(`${label}: answer and explanation are required.`);
  if (!question.sourceId || !question.sourceTopic) errors.push(`${label}: sourceId and sourceTopic are required.`);
  if (!['draft', 'source-mapped', 'content-inspected', 'clinically-reviewed', 'approved'].includes(question.reviewStatus)) {
    errors.push(`${label}: missing or invalid reviewStatus.`);
  }
  if (question.reviewStatus === 'approved' && !question.clinicalReviewer) {
    errors.push(`${label}: approved status requires a clinicalReviewer field.`);
  }
}

const lessonStatus = source.match(/sourceReviewStatus:\s*'([^']+)'/)?.[1];
if (!lessonStatus) errors.push('Lesson-level sourceReviewStatus is missing.');
if (!['unmapped', 'mapped', 'inspected', 'reviewed', 'approved'].includes(lessonStatus)) {
  errors.push(`Invalid lesson sourceReviewStatus: ${lessonStatus}.`);
}
const sourceBlock = source.match(/sources:\s*\[([\s\S]*?)\],\s*sections:/)?.[1];
if (!sourceBlock) errors.push('Lesson source records are missing.');
else {
  const sourceRecords = [...sourceBlock.matchAll(/\{\s*sourceId:\s*'([^']+)'[\s\S]*?mappingVerified:\s*(true|false),\s*contentInspected:\s*(true|false)\s*\}/g)];
  if (!sourceRecords.length) errors.push('No parseable lesson source records were found.');
  if (['mapped', 'inspected', 'reviewed', 'approved'].includes(lessonStatus) && sourceRecords.some(record => record[2] !== 'true')) {
    errors.push('Mapped or higher lesson status requires every listed source mapping to be verified.');
  }
  if (['inspected', 'reviewed', 'approved'].includes(lessonStatus) && sourceRecords.some(record => record[3] !== 'true')) {
    errors.push('Inspected or higher lesson status requires every listed source to be content-inspected.');
  }
}
if (['unmapped', 'mapped', 'inspected'].includes(lessonStatus) && questions.some(q => ['clinically-reviewed', 'approved'].includes(q.reviewStatus))) {
  errors.push('Question clinical approval cannot exceed the lesson-level review gate.');
}
if (questions.some(q => q.reviewStatus === 'approved') && lessonStatus !== 'approved') {
  errors.push('Approved questions require an approved lesson.');
}

if (errors.length) {
  console.error('Wound Healing quality gate FAILED');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log(`Wound Healing quality gate passed: ${questions.length} questions, unique IDs, four options, valid answer indexes, explanations, source metadata and lesson/source status consistency. Lesson review status: ${lessonStatus}.`);
