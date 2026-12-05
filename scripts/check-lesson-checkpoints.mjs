import fs from 'node:fs';
import path from 'node:path';

const directory = path.join(process.cwd(), 'src/LearningEngine');
const files = fs.readdirSync(directory).filter(name => /Lesson\.tsx?$/.test(name)).sort();
const errors = [];
const totals = { files: files.length, lessonsWithSections: 0, sections: 0, checkpoints: 0, finalQuestions: 0, helperSections: 0 };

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

function splitArguments(call) {
  const open = call.indexOf('('), close = call.lastIndexOf(')');
  if (open < 0 || close <= open) return [];
  const body = call.slice(open + 1, close);
  const args = [];
  let start = 0, round = 0, square = 0, curly = 0, quote = '', escaped = false;
  for (let i = 0; i < body.length; i++) {
    const c = body[i];
    if (quote) { if (escaped) escaped = false; else if (c === '\\') escaped = true; else if (c === quote) quote = ''; continue; }
    if (c === "'" || c === '"' || c === '\`') { quote = c; continue; }
    if (c === '(') round++;
    else if (c === ')') round--;
    else if (c === '[') square++;
    else if (c === ']') square--;
    else if (c === '{') curly++;
    else if (c === '}') curly--;
    else if (c === ',' && round === 0 && square === 0 && curly === 0) { args.push(body.slice(start, i).trim()); start = i + 1; }
  }
  args.push(body.slice(start).trim());
  return args;
}

function topLevelEntries(arraySource) {
  if (arraySource === null) return null;
  const entries = [];
  let i = 0;
  while (i < arraySource.length) {
    while (i < arraySource.length && /[\s,]/.test(arraySource[i])) i++;
    if (i >= arraySource.length) break;
    const start = i;
    let opener, closer;
    if (arraySource[i] === '{') { opener = '{'; closer = '}'; }
    else if (arraySource.startsWith('section(', i) || arraySource.startsWith('question(', i)) { opener = '('; closer = ')'; i += arraySource.startsWith('section(', i) ? 'section'.length : 'question'.length; }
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
      const args = splitArguments(section);
      const id = unquote(args[0]) || '(missing id)';
      totals.helperSections++;
      if (args.length >= 8) {
        const prompt = unquote(args[5]), answer = unquote(args[6]), explanation = unquote(args[7]);
        totals.checkpoints++;
        if (!prompt || !answer || !explanation) errors.push(filename + ': helper section ' + id + ' has incomplete checkpoint content');
        else if (checkpointPrompts.has(prompt.trim().toLowerCase())) errors.push(filename + ': duplicate checkpoint prompt: ' + prompt);
        else checkpointPrompts.add(prompt.trim().toLowerCase());
      } else {
        const mapMatch = source.match(/const sectionCheckpoints\\s*:[^=]+=[\\s\\S]*?\\{([\\s\\S]*?)\\n\\};/);
        const escapedId = id.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\      if (args.length < 8) { errors.push(filename + ': helper section has no complete checkpoint arguments'); continue; }
      const id = unquote(args[0]) || '(missing id)';
      const prompt = unquote(args[5]), answer = unquote(args[6]), explanation = unquote(args[7]);
      totals.helperSections++;
      totals.checkpoints++;
      if (!prompt || !answer || !explanation) errors.push(filename + ': helper section ' + id + ' has incomplete checkpoint content');
      else if (checkpointPrompts.has(prompt.trim().toLowerCase())) errors.push(filename + ': duplicate checkpoint prompt: ' + prompt);
      else checkpointPrompts.add(prompt.trim().toLowerCase());');
        const mapped = mapMatch && new RegExp("['\\\"]?" + escapedId + "['\\\"]?\\\\s*:\").test(mapMatch[1]);
        if (!mapped) errors.push(filename + ': helper section ' + id + ' has no independent Reveal Answer checkpoint');
        else totals.checkpoints++;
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
      const args = splitArguments(question);
      if (args.length < 7) { errors.push(filename + ': helper Knowledge Check item has incomplete arguments'); continue; }
      const prompt = unquote(args[1]);
      if (!prompt) errors.push(filename + ': helper Knowledge Check item has no prompt');
      else if (prompts.has(prompt.trim().toLowerCase())) errors.push(filename + ': duplicate final Knowledge Check prompt: ' + prompt);
      else prompts.add(prompt.trim().toLowerCase());
      const optionCount = (args[2].match(/['"][\s\S]*?['"]/g) || []).length;
      if (optionCount < 4 || optionCount > 5) errors.push(filename + ': helper Knowledge Check item must have four or five answer options');
      const answer = Number(args[3]);
      if (!Number.isInteger(answer) || answer < 0 || answer > 4) errors.push(filename + ': helper Knowledge Check correctIndex outside five-option range');
      continue;
    }
    if (!/\btype\s*:\s*['"]single-best-answer['"]/.test(question)) errors.push(filename + ': final Knowledge Check item is not single-best-answer');
    const prompt = question.match(/\bprompt\s*:\s*(['"])(.*?)\1/)?.[2];
    if (!prompt) errors.push(filename + ': final Knowledge Check item has no prompt');
    else if (prompts.has(prompt.trim().toLowerCase())) errors.push(filename + ': duplicate final Knowledge Check prompt: ' + prompt);
    else prompts.add(prompt.trim().toLowerCase());
    const answer = question.match(/\bcorrectIndex\s*:\s*(\d+)/)?.[1];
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
