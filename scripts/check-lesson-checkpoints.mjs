import fs from 'node:fs';
import path from 'node:path';

const directory = path.join(process.cwd(), 'src/LearningEngine');
const files = fs.readdirSync(directory).filter(name => /Lesson\\.tsx?$/.test(name)).sort();
const errors = [];
const totals = { files: files.length, lessonsWithSections: 0, sections: 0, checkpoints: 0, finalQuestions: 0 };

function findArray(source, property) {
  const match = new RegExp('\\\\b' + property + '\\\\s*:\\\\s*\\\\[').exec(source);
  if (!match) return null;
  const start = source.indexOf('[', match.index);
  let depth = 0, quote = '', escaped = false, lineComment = false, blockComment = false;
  for (let i = start; i < source.length; i++) {
    const c = source[i], next = source[i + 1];
    if (lineComment) { if (c === '\\n') lineComment = false; continue; }
    if (blockComment) { if (c === '*' && next === '/') { blockComment = false; i++; } continue; }
    if (quote) { if (escaped) escaped = false; else if (c === '\\\\') escaped = true; else if (c === quote) quote = ''; continue; }
    if (c === '/' && next === '/') { lineComment = true; i++; continue; }
    if (c === '/' && next === '*') { blockComment = true; i++; continue; }
    if (c === "'" || c === '"' || c === '`') { quote = c; continue; }
    if (c === '[') depth++;
    else if (c === ']' && --depth === 0) return source.slice(start + 1, i);
  }
  return null;
}

function topLevelObjects(arraySource) {
  if (arraySource === null) return null;
  const objects = [];
  let i = 0;
  while (i < arraySource.length) {
    while (i < arraySource.length && /[\\s,]/.test(arraySource[i])) i++;
    if (i >= arraySource.length) break;
    if (arraySource[i] !== '{') throw new Error('Unexpected token in object array at offset ' + i);
    const start = i;
    let depth = 0, quote = '', escaped = false, lineComment = false, blockComment = false;
    for (; i < arraySource.length; i++) {
      const c = arraySource[i], next = arraySource[i + 1];
      if (lineComment) { if (c === '\\n') lineComment = false; continue; }
      if (blockComment) { if (c === '*' && next === '/') { blockComment = false; i++; } continue; }
      if (quote) { if (escaped) escaped = false; else if (c === '\\\\') escaped = true; else if (c === quote) quote = ''; continue; }
      if (c === '/' && next === '/') { lineComment = true; i++; continue; }
      if (c === '/' && next === '*') { blockComment = true; i++; continue; }
      if (c === "'" || c === '"' || c === '`') { quote = c; continue; }
      if (c === '{') depth++;
      else if (c === '}' && --depth === 0) { i++; break; }
    }
    objects.push(arraySource.slice(start, i));
  }
  return objects;
}

for (const filename of files) {
  const source = fs.readFileSync(path.join(directory, filename), 'utf8');
  let sections, questions;
  try {
    sections = topLevelObjects(findArray(source, 'sections'));
    questions = topLevelObjects(findArray(source, 'knowledgeCheck'));
  } catch (error) {
    errors.push(filename + ': parser error: ' + error.message);
    continue;
  }
  if (sections === null) {
    errors.push(filename + ': missing structured sections array');
    continue;
  }
  totals.lessonsWithSections++;
  totals.sections += sections.length;
  if (!sections.length) errors.push(filename + ': sections array is empty');
  const sectionIds = new Set();
  const checkpointPrompts = new Set();
  for (const section of sections) {
    const id = section.match(/\\bid\\s*:\\s*['"]([^'"]+)['"]/)?.[1] || '(missing id)';
    if (id === '(missing id)') errors.push(filename + ': section without an id');
    if (sectionIds.has(id)) errors.push(filename + ': duplicate section id ' + id);
    sectionIds.add(id);
    if (!/\\bcheckpoint\\s*:\\s*\\{/.test(section)) {
      errors.push(filename + ': section ' + id + ' has no independent Reveal Answer checkpoint');
      continue;
    }
    totals.checkpoints++;
    const prompt = section.match(/\\bcheckpoint\\s*:\\s*\\{[\\s\\S]*?\\bquestion\\s*:\\s*(['"])(.*?)\\1/)?.[2];
    if (!prompt) errors.push(filename + ': checkpoint ' + id + ' has no question');
    else if (checkpointPrompts.has(prompt.trim().toLowerCase())) errors.push(filename + ': duplicate checkpoint prompt: ' + prompt);
    else checkpointPrompts.add(prompt.trim().toLowerCase());
    if (!/\\bexpectedAnswer\\s*:\\s*['"]/.test(section)) errors.push(filename + ': checkpoint ' + id + ' has no expected answer');
    if (!/\\bexplanation\\s*:\\s*['"]/.test(section)) errors.push(filename + ': checkpoint ' + id + ' has no explanation');
  }
  if (questions === null || !questions.length) {
    errors.push(filename + ': missing or empty final Knowledge Check');
    continue;
  }
  totals.finalQuestions += questions.length;
  const prompts = new Set();
  for (const question of questions) {
    if (!/\\btype\\s*:\\s*['"]single-best-answer['"]/.test(question)) errors.push(filename + ': final Knowledge Check item is not single-best-answer');
    const prompt = question.match(/\\bprompt\\s*:\\s*(['"])(.*?)\\1/)?.[2];
    if (!prompt) errors.push(filename + ': final Knowledge Check item has no prompt');
    else if (prompts.has(prompt.trim().toLowerCase())) errors.push(filename + ': duplicate final Knowledge Check prompt: ' + prompt);
    else prompts.add(prompt.trim().toLowerCase());
    const answer = question.match(/\\bcorrectIndex\\s*:\\s*(\\d+)/)?.[1];
    if (answer !== undefined && Number(answer) > 4) errors.push(filename + ': correctIndex outside five-option range');
  }
}

console.log('Lesson checkpoint audit:', JSON.stringify(totals));
if (errors.length) {
  console.error('Lesson checkpoint audit failed with ' + errors.length + ' issue(s):');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}
console.log('All structured lesson sections have independent checkpoints and a separate final Knowledge Check.');
