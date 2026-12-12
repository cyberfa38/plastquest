import fs from 'node:fs';
import path from 'node:path';

const directory = path.join(process.cwd(), 'src/LearningEngine');
const files = fs.readdirSync(directory).filter(name => /Lesson\.tsx?$/.test(name)).sort();
const errors = [];
const totals = { files: files.length, lessonsWithSections: 0, sections: 0, checkpoints: 0, finalQuestions: 0, helperSections: 0, helperQuestions: 0 };

function findArray(source, property) {
  const match = new RegExp('\\b' + property + '\\s*:\\s*\\[').exec(source);
  if (!match) return null;
  const start = source.indexOf('[', match.index);
  let depth = 0, quote = '', escaped = false, lineComment = false, blockComment = false;
  for (let i = start; i < source.length; i++) {
    const c = source[i], next = source[i + 1];
    if (lineComment) { if (c === '\n') lineComment = false; continue; }
    if (blockComment) { if (c === '*' && next === '/') { blockComment = false; i++; } continue; }
    if (quote) { if (escaped) escaped = false; else if (c === '\\') escaped = true; else if (c === quote) quote = ''; continue; }
    if (c === '/' && next === '/') { lineComment = true; i++; continue; }
    if (c === '/' && next === '*') { blockComment = true; i++; continue; }
    if (c === "'" || c === '"' || c === '\`') { quote = c; continue; }
    if (c === '[') depth++;
    else if (c === ']' && --depth === 0) return source.slice(start + 1, i);
  }
  return null;
}

function splitCallArguments(call) {
  const open = call.indexOf('('), close = call.lastIndexOf(')');
  if (open < 0 || close <= open) return [];
  return splitTopLevel(call.slice(open + 1, close));
}

function splitTopLevel(source) {
  const parts = [];
  let start = 0, round = 0, square = 0, curly = 0, quote = '', escaped = false;
  for (let i = 0; i < source.length; i++) {
    const c = source[i];
    if (quote) { if (escaped) escaped = false; else if (c === '\\') escaped = true; else if (c === quote) quote = ''; continue; }
    if (c === "'" || c === '"' || c === '\`') { quote = c; continue; }
    if (c === '(') round++;
    else if (c === ')') round--;
    else if (c === '[') square++;
    else if (c === ']') square--;
    else if (c === '{') curly++;
    else if (c === '}') curly--;
    else if (c === ',' && round === 0 && square === 0 && curly === 0) { parts.push(source.slice(start, i).trim()); start = i + 1; }
  }
  if (source.slice(start).trim()) parts.push(source.slice(start).trim());
  return parts;
}

function topLevelEntries(arraySource) {
  if (arraySource === null) return null;
  const entries = [];
  let i = 0;
  while (i < arraySource.length) {
    while (i < arraySource.length && /[\s,]/.test(arraySource[i])) i++;
    if (i >= arraySource.length) break;
    const start = i;
    let opener, closer, functionName = '';
    if (arraySource[i] === '{') { opener = '{'; closer = '}'; }
    else if (arraySource.startsWith('section(', i)) { opener = '('; closer = ')'; functionName = 'section'; i += functionName.length; }
    else if (arraySource.startsWith('question(', i)) { opener = '('; closer = ')'; functionName = 'question'; i += functionName.length; }
    else throw new Error('Unexpected token in section/question array at offset ' + i);
    let depth = 0, quote = '', escaped = false, lineComment = false, blockComment = false;
    for (; i < arraySource.length; i++) {
      const c = arraySource[i], next = arraySource[i + 1];
      if (lineComment) { if (c === '\n') lineComment = false; continue; }
      if (blockComment) { if (c === '*' && next === '/') { blockComment = false; i++; } continue; }
      if (quote) { if (escaped) escaped = false; else if (c === '\\') escaped = true; else if (c === quote) quote = ''; continue; }
      if (c === '/' && next === '/') { lineComment = true; i++; continue; }
      if (c === '/' && next === '*') { blockComment = true; i++; continue; }
      if (c === "'" || c === '"' || c === '\`') { quote = c; continue; }
      if (c === opener) depth++;
      else if (c === closer && --depth === 0) { i++; break; }
    }
    entries.push(arraySource.slice(start, i));
  }
  return entries;
}

function unquote(value) {
  const text = value.trim();
  if (text.length < 2 || !["'", '"', '\`'].includes(text[0]) || text.at(-1) !== text[0]) return '';
  return text.slice(1, -1);
}

function isCurriculumMetaQuestion(prompt) {
  return /explicitly included|explicitly specified|according to (the )?(uems|curriculum|source)|what does (the )?(uems|curriculum|source) say|which (knowledge|competencies) (is|are) (listed|included)/i.test(prompt);
}

function mappedSectionCheckpoint(source, id) {
  const match = source.match(/const sectionCheckpoints[\s\S]*?=\s*\{([\s\S]*?)\n\};/);
  if (!match || !source.includes('checkpoint:sectionCheckpoints[id]')) return false;
  return match[1].includes("'" + id + "':") || match[1].includes('"' + id + '":') || match[1].includes(id + ':');
}

for (const filename of files) {
  const source = fs.readFileSync(path.join(directory, filename), 'utf8');
  let sections, questions;
  try {
    sections = topLevelEntries(findArray(source, 'sections'));
    questions = topLevelEntries(findArray(source, 'knowledgeCheck'));
  } catch (error) {
    errors.push(filename + ': parser error: ' + error.message);
    continue;
  }
  if (sections === null) { errors.push(filename + ': missing structured sections array'); continue; }
  totals.lessonsWithSections++;
  totals.sections += sections.length;
  if (!sections.length) errors.push(filename + ': sections array is empty');
  const sectionIds = new Set(), checkpointPrompts = new Set();
  for (const section of sections) {
    if (section.startsWith('section(')) {
      const args = splitCallArguments(section);
      const id = unquote(args[0]) || '(missing id)';
      totals.helperSections++;
      if (args.length >= 8) {
        const prompt = unquote(args[5]), answer = unquote(args[6]), explanation = unquote(args[7]);
        totals.checkpoints++;
        if (!prompt || !answer || !explanation) errors.push(filename + ': helper section ' + id + ' has incomplete checkpoint content');
        if (prompt && isCurriculumMetaQuestion(prompt)) errors.push(filename + ': helper checkpoint ' + id + ' uses curriculum-meta wording instead of a clinical question');
        else if (checkpointPrompts.has(prompt.trim().toLowerCase())) errors.push(filename + ': duplicate checkpoint prompt: ' + prompt);
        else checkpointPrompts.add(prompt.trim().toLowerCase());
      } else if (mappedSectionCheckpoint(source, id)) {
        totals.checkpoints++;
      } else {
        errors.push(filename + ': helper section ' + id + ' has no independent Reveal Answer checkpoint');
      }
      if (id === '(missing id)') errors.push(filename + ': helper section without an id');
      if (sectionIds.has(id)) errors.push(filename + ': duplicate section id ' + id);
      sectionIds.add(id);
      continue;
    }
    const id = section.match(/\bid\s*:\s*['"]([^'"]+)['"]/)?.[1] || '(missing id)';
    if (id === '(missing id)') errors.push(filename + ': section without an id');
    if (sectionIds.has(id)) errors.push(filename + ': duplicate section id ' + id);
    sectionIds.add(id);
    if (!/\bcheckpoint\s*:\s*\{/.test(section)) { errors.push(filename + ': section ' + id + ' has no independent Reveal Answer checkpoint'); continue; }
    totals.checkpoints++;
    const prompt = section.match(/\bcheckpoint\s*:\s*\{[\s\S]*?\bquestion\s*:\s*(['"])(.*?)\1/)?.[2];
    if (!prompt) errors.push(filename + ': checkpoint ' + id + ' has no question');
    else if (isCurriculumMetaQuestion(prompt)) errors.push(filename + ': checkpoint ' + id + ' uses curriculum-meta wording instead of a clinical question');
    else if (checkpointPrompts.has(prompt.trim().toLowerCase())) errors.push(filename + ': duplicate checkpoint prompt: ' + prompt);
    else checkpointPrompts.add(prompt.trim().toLowerCase());
    if (!/\bexpectedAnswer\s*:\s*['"]/.test(section)) errors.push(filename + ': checkpoint ' + id + ' has no expected answer');
    if (!/\bexplanation\s*:\s*['"]/.test(section)) errors.push(filename + ': checkpoint ' + id + ' has no explanation');
  }
  if (questions === null || !questions.length) { errors.push(filename + ': missing or empty final Knowledge Check'); continue; }
  totals.finalQuestions += questions.length;
  const prompts = new Set();
  for (const question of questions) {
    if (question.startsWith('question(')) {
      const args = splitCallArguments(question);
      if (args.length < 7) { errors.push(filename + ': helper Knowledge Check item has incomplete arguments'); continue; }
      totals.helperQuestions++;
      const prompt = unquote(args[1]);
      if (!prompt) errors.push(filename + ': helper Knowledge Check item has no prompt');
      else if (isCurriculumMetaQuestion(prompt)) errors.push(filename + ': final Knowledge Check item uses curriculum-meta wording instead of a clinical question');
      else if (prompts.has(prompt.trim().toLowerCase())) errors.push(filename + ': duplicate final Knowledge Check prompt: ' + prompt);
      else prompts.add(prompt.trim().toLowerCase());
      const optionCount = splitTopLevel(args[2].trim().slice(1, -1)).length;
      if (optionCount < 4 || optionCount > 5) errors.push(filename + ': helper Knowledge Check item must have four or five answer options');
      const answer = Number(args[3]);
      if (!Number.isInteger(answer) || answer < 0 || answer > 4 || answer >= optionCount) errors.push(filename + ': helper Knowledge Check correctIndex outside answer-option range');
      continue;
    }
    if (!/\btype\s*:\s*['"]single-best-answer['"]/.test(question)) errors.push(filename + ': final Knowledge Check item is not single-best-answer');
    const prompt = question.match(/\bprompt\s*:\s*(['"])(.*?)\1/)?.[2];
    if (!prompt) errors.push(filename + ': final Knowledge Check item has no prompt');
    else if (isCurriculumMetaQuestion(prompt)) errors.push(filename + ': final Knowledge Check item uses curriculum-meta wording instead of a clinical question');
    else if (prompts.has(prompt.trim().toLowerCase())) errors.push(filename + ': duplicate final Knowledge Check prompt: ' + prompt);
    else prompts.add(prompt.trim().toLowerCase());
    const answer = question.match(/\bcorrectIndex\s*:\s*(\d+)/)?.[1];
    if (answer !== undefined && Number(answer) > 4) errors.push(filename + ': correctIndex outside five-option range');
  }
}

// The congenital melanocytic nevi pilot is a structured scaffold in lessonSchema.ts,
// not a standalone *Lesson.ts file. Include it explicitly so its section checkpoints
// are covered by this same release gate.
{
  const file = 'src/LearningEngine/lessonSchema.ts';
  const fullSource = fs.readFileSync(file, 'utf8');
  const marker = 'export const congenitalMelanocyticNeviLessonScaffold';
  const start = fullSource.indexOf(marker);
  const nextExport = start >= 0 ? fullSource.indexOf('\nexport const ', start + marker.length) : -1;
  if (start < 0 || nextExport < 0) {
    errors.push('Could not locate the congenital melanocytic nevi scaffold in lessonSchema.ts.');
  } else {
    const source = fullSource.slice(start, nextExport);
    let sections, questions;
    const prompts = new Set();
    const normalise = value => value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    try {
      sections = topLevelEntries(findArray(source, 'sections'));
      questions = topLevelEntries(findArray(source, 'knowledgeCheck'));
    } catch (error) {
      errors.push('Congenital melanocytic nevi scaffold parser error: ' + error.message);
    }
    if (sections === null || !sections?.length) {
      errors.push('Congenital melanocytic nevi scaffold has no structured sections.');
    } else {
      if (sections.length !== 12) errors.push('Congenital melanocytic nevi must retain 12 teaching sections; found ' + sections.length + '.');
      totals.sections += sections.length;
      const ids = new Set();
      for (const section of sections) {
        const id = section.match(/"id"\s*:\s*"([^"]+)"/)?.[1] || '(missing id)';
        if (ids.has(id)) errors.push('Congenital melanocytic nevi has duplicate section id ' + id + '.');
        ids.add(id);
        const checkpoint = section.match(/"checkpoint"\s*:\s*\{([\s\S]*?)\}/);
        if (!checkpoint) {
          errors.push('Congenital melanocytic nevi section ' + id + ' has no independent Reveal Answer checkpoint.');
          continue;
        }
        const prompt = checkpoint[1].match(/"question"\s*:\s*"([^"]+)"/)?.[1] || '';
        const answer = checkpoint[1].match(/"expectedAnswer"\s*:\s*"([^"]+)"/)?.[1] || '';
        const explanation = checkpoint[1].match(/"explanation"\s*:\s*"([^"]+)"/)?.[1] || '';
        totals.checkpoints++;
        if (!prompt || !answer || !explanation) errors.push('Congenital melanocytic nevi checkpoint ' + id + ' has incomplete content.');
        if (prompt && normalise(prompt) === normalise(answer)) errors.push('Congenital melanocytic nevi checkpoint ' + id + ' repeats its answer in the prompt.');
        if (prompt && isCurriculumMetaQuestion(prompt)) errors.push('Congenital melanocytic nevi checkpoint ' + id + ' uses curriculum-meta wording.');
        if (prompt && prompts.has(normalise(prompt))) errors.push('Congenital melanocytic nevi has duplicate checkpoint prompt: ' + prompt);
        prompts.add(normalise(prompt));
      }
    }
    if (questions === null || !questions?.length) {
      errors.push('Congenital melanocytic nevi scaffold has no final Knowledge Check.');
    } else {
      if (questions.length !== 20) errors.push('Congenital melanocytic nevi must retain 20 final MCQs; found ' + questions.length + '.');
      totals.finalQuestions += questions.length;
      const finalPrompts = new Set();
      for (const question of questions) {
        const prompt = question.match(/"prompt"\s*:\s*"([^"]+)"/)?.[1] || '';
        const id = question.match(/"id"\s*:\s*"([^"]+)"/)?.[1] || '(missing id)';
        if (!prompt) errors.push('Congenital melanocytic nevi final question ' + id + ' has no prompt.');
        if (prompt && finalPrompts.has(prompt.toLowerCase())) errors.push('Congenital melanocytic nevi has duplicate final MCQ prompt: ' + prompt);
        finalPrompts.add(prompt.toLowerCase());
        if (prompt && prompts.has(normalise(prompt))) errors.push('Congenital melanocytic nevi checkpoint duplicates a final MCQ prompt: ' + prompt);
        const options = question.match(/"options"\\s*:\\s*\\[([\\s\\S]*?)\\]/)?.[1] ?? null;
        if (options === null || splitTopLevel(options).length !== 5) errors.push('Congenital melanocytic nevi final question ' + id + ' must have five options.');
        const answer = Number(question.match(/"correctIndex"\s*:\s*(\d+)/)?.[1]);
        if (!Number.isInteger(answer) || answer < 0 || answer > 4) errors.push('Congenital melanocytic nevi final question ' + id + ' has an invalid correctIndex.');
      }
    }
  }
}

console.log('Lesson checkpoint audit:', JSON.stringify(totals));
if (totals.sections !== totals.checkpoints) errors.push('Section/checkpoint total mismatch: ' + totals.sections + ' sections versus ' + totals.checkpoints + ' checkpoints.');
if (errors.length) {
  console.error('Lesson checkpoint audit failed with ' + errors.length + ' issue(s):');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}
console.log('All structured lesson sections have independent checkpoints and a separate final Knowledge Check.');
