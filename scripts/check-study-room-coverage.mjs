import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');
const errors = [];
const quoted = value => [...value.matchAll(/'([^']+)'/g)].map(match => match[1]);
const normalize = value => value.trim().toLocaleLowerCase('en');

const app = read('src/App.tsx');
const worldsBlock = app.match(/const worlds:\\s*World\\[\\]\\s*=\\s*\\[([\\s\\S]*?)\\n\\];/);
if (!worldsBlock) {
  errors.push('Could not locate the canonical Study Room world registry.');
}
const worldLines = (worldsBlock?.[1] || '').split('\\n').filter(line => line.trim().startsWith('{name:'));
const visible = [];
const worldCounts = [];
for (const line of worldLines) {
  const name = line.match(/name:'([^']+)'/)?.[1];
  const topicBlock = line.match(/topics:\\[([^\\]]*)\\]/)?.[1];
  if (!name || topicBlock === undefined) {
    errors.push('Could not parse a Study Room world/topic line: ' + line.slice(0, 100));
    continue;
  }
  const topics = quoted(topicBlock);
  worldCounts.push(name + ': ' + topics.length);
  const seen = new Set();
  for (const topic of topics) {
    const key = normalize(topic);
    if (seen.has(key)) errors.push('Duplicate visible topic in ' + name + ': ' + topic);
    seen.add(key);
    visible.push({ world: name, topic });
  }
}
const visibleKeys = new Set(visible.map(item => item.world + '::' + normalize(item.topic)));
if (visible.length !== 145) errors.push('Expected 145 canonical Study Room topics; found ' + visible.length + '. Update the audit deliberately when curriculum scope changes.');

const searchUi = read('src/components/KnowledgeSearch.tsx');
const topicsBlock = searchUi.match(/const topics:Topic\\[\\]\\s*=\\s*\\[([\\s\\S]*?)\\n\\];/);
if (!topicsBlock) errors.push('Could not locate the Medical Search topic catalogue.');
const cards = [];
for (const line of (topicsBlock?.[1] || '').split('\\n')) {
  const world = line.match(/world:"([^"]+)"/)?.[1];
  const topic = line.match(/title:"([^"]+)"/)?.[1];
  if (world && topic) cards.push({ world, topic });
}
const cardKeys = cards.map(item => item.world + '::' + normalize(item.topic));
if (new Set(cardKeys).size !== cardKeys.length) errors.push('Medical Search contains duplicate world/topic cards.');
for (const item of visible) {
  if (!cardKeys.includes(item.world + '::' + normalize(item.topic))) {
    errors.push('Visible Study Room topic is missing from Medical Search: ' + item.world + ' / ' + item.topic);
  }
}
for (const item of cards) {
  if (!visibleKeys.has(item.world + '::' + normalize(item.topic))) {
    errors.push('Medical Search contains a stale or non-canonical topic card: ' + item.world + ' / ' + item.topic);
  }
}
if (cards.length !== visible.length) errors.push('Medical Search card count (' + cards.length + ') does not match Study Room topic count (' + visible.length + ').');

const crosswalk = read('src/data/sourceCrosswalk.ts');
const seedBlock = crosswalk.match(/const topicSeed:[\\s\\S]*?=\\s*\\[([\\s\\S]*?)\\n\\];/);
if (!seedBlock) errors.push('Could not locate the curriculum source crosswalk topic seed.');
const seedTopics = [];
for (const line of (seedBlock?.[1] || '').split('\\n')) {
  const topicBlock = line.match(/topics:\\[([^\\]]*)\\]/)?.[1];
  if (topicBlock !== undefined) seedTopics.push(...quoted(topicBlock));
}
const crosswalkNames = new Set(seedTopics.map(normalize));
for (const item of visible) {
  if (!crosswalkNames.has(normalize(item.topic))) {
    errors.push('Visible Study Room topic is missing from the source crosswalk: ' + item.topic);
  }
}

const directBlock = app.match(/const directLessonTopics = new Set\\(\\[([\\s\\S]*?)\\]\\);/);
if (!directBlock) errors.push('Could not locate direct Study Room lesson routes.');
const directRoutes = new Set(quoted(directBlock?.[1] || '').map(normalize));
const pilotCatalog = read('src/LearningEngine/pilotLessonCatalog.tsx');
const pilotTopics = new Set(pilotCatalog.split('\\n')
  .map(line => line.trim())
  .filter(line => line.startsWith("'") && line.includes("':"))
  .map(line => normalize(line.slice(1, line.indexOf("':")))));
for (const item of visible) {
  const key = normalize(item.topic);
  if (!directRoutes.has(key) && !pilotTopics.has(key)) {
    errors.push('Visible Study Room topic has no direct or pilot route: ' + item.topic);
  }
}

for (const topic of ['Facial fractures', 'Mandibular fractures']) {
  const key = normalize(topic);
  if (!visible.some(item => normalize(item.topic) === key)) errors.push('Required curriculum topic is missing: ' + topic);
  if (!cards.some(item => normalize(item.topic) === key)) errors.push('Required Medical Search topic is missing: ' + topic);
  if (!crosswalkNames.has(key)) errors.push('Required source crosswalk topic is missing: ' + topic);
  if (!directRoutes.has(key)) errors.push('Required dedicated Study Room route is missing: ' + topic);
}

if (errors.length) {
  console.error('Global Study Room coverage validation failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}
console.log('Global Study Room coverage passed: ' + visible.length + ' topics across ' + worldLines.length + ' worlds; ' + cards.length + ' exact Medical Search cards; ' + seedTopics.length + ' source-crosswalk seed entries; all visible topics routed.');
