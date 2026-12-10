import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = relative => fs.readFileSync(path.join(root, relative), 'utf8');
const errors = [];
const normalize = value => value.normalize('NFKC').trim().toLocaleLowerCase('en').replace(/[’']/g, "'").replace(/\s+/g, ' ');
const quoted = value => [...value.matchAll(/'([^']+)'/g)].map(match => match[1]);

// The curriculum registry is the canonical Study Room catalogue. App.tsx now
// projects this registry into the existing world presentation at runtime.
const registry = JSON.parse(read('src/data/curriculumDomainRegistry.json'));
const app = read('src/App.tsx');
const registryBackedApp =
  app.includes('getDomains().map(domain =>') &&
  app.includes('getTopicsByDomain(domain.id).map(topic => topic.legacyTitle)') &&
  app.includes("import { getDomains, getTopicsByDomain, resolveLegacyTopicId } from './data/curriculumDomainRegistry';");
if (!registryBackedApp) errors.push('Study Room is not rendering from the canonical curriculum registry.');

const domainNames = new Map(registry.domains.map(domain => [domain.id, domain.name]));
const visible = registry.topics.map(topic => ({
  world: domainNames.get(topic.primaryDomainId),
  topic: topic.title,
  domainId: topic.primaryDomainId
}));
if (visible.length !== 145) errors.push('Expected 145 canonical Study Room topics; found ' + visible.length + '. Update the audit deliberately when curriculum scope changes.');
if (new Set(registry.topics.map(topic => topic.topicId)).size !== registry.topics.length) {
  errors.push('Curriculum registry contains duplicate immutable topic IDs.');
}
if (new Set(registry.topics.map(topic => normalize(topic.title))).size !== registry.topics.length) {
  errors.push('Curriculum registry contains duplicate topic titles.');
}
for (const topic of registry.topics) {
  const domain = registry.domains.find(item => item.id === topic.primaryDomainId);
  if (!domain || !domain.subZones.some(zone => zone.id === topic.subZoneId)) {
    errors.push('Invalid domain/sub-zone mapping: ' + topic.title);
  }
}

// Medical Search remains a separately authored catalogue, but every card must
// resolve to one canonical Study Room topic in the same domain.
const searchUi = read('src/components/KnowledgeSearch.tsx');
const topicsBlock = searchUi.match(/const topics:Topic\[\]\s*=\s*\[([\s\S]*?)\n\];/);
if (!topicsBlock) errors.push('Could not locate the Medical Search topic catalogue.');
const cards = [];
for (const line of (topicsBlock?.[1] || '').split('\n')) {
  const world = line.match(/world:"([^"]+)"/)?.[1];
  const topic = line.match(/title:"([^"]+)"/)?.[1];
  if (world && topic) cards.push({ world, topic });
}
const cardKeys = cards.map(item => item.world + '::' + normalize(item.topic));
if (new Set(cardKeys).size !== cardKeys.length) errors.push('Medical Search contains duplicate world/topic cards.');
const visibleKeys = new Set(visible.map(item => item.world + '::' + normalize(item.topic)));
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

// Preserve the source-crosswalk and lesson-routing safeguards.
const crosswalk = read('src/data/sourceCrosswalk.ts');
const seedBlock = crosswalk.match(/const topicSeed:[\s\S]*?=\s*\[([\s\S]*?)\n\];/);
if (!seedBlock) errors.push('Could not locate the curriculum source crosswalk topic seed.');
const seedTopics = [];
for (const line of (seedBlock?.[1] || '').split('\n')) {
  const topicBlock = line.match(/topics:\[([^\]]*)\]/)?.[1];
  if (topicBlock !== undefined) seedTopics.push(...quoted(topicBlock));
}
const crosswalkNames = new Set(seedTopics.map(normalize));
for (const item of visible) {
  if (!crosswalkNames.has(normalize(item.topic))) {
    errors.push('Visible Study Room topic is missing from the source crosswalk: ' + item.topic);
  }
}

const directBlock = app.match(/const directLessonTopics = new Set\(\[([\s\S]*?)\]\);/);
if (!directBlock) errors.push('Could not locate direct Study Room lesson routes.');
const directRoutes = new Set(quoted(directBlock?.[1] || '').map(normalize));
const pilotCatalog = read('src/LearningEngine/pilotLessonCatalog.tsx');
const pilotTopics = new Set(pilotCatalog.split('\n')
  .map(line => line.trim())
  .filter(line => line.startsWith("'") && line.includes("':"))
  .map(line => normalize(line.slice(1, line.indexOf("':")))));
for (const item of visible) {
  const key = normalize(item.topic);
  if (!directRoutes.has(key) && !pilotTopics.has(key)) {
    errors.push('Visible Study Room topic has no direct or pilot route: ' + item.topic);
  }
}

if (errors.length) {
  console.error('Global Study Room coverage validation failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}
console.log('Global Study Room coverage passed: ' + visible.length + ' canonical topics across ' + registry.domains.length + ' domains; ' + cards.length + ' exact Medical Search cards; ' + seedTopics.length + ' source-crosswalk seed entries; all visible topics routed.');
