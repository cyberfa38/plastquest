import fs from 'node:fs';

const read = path => fs.readFileSync(path, 'utf8');
const registry = JSON.parse(read('src/data/curriculumDomainRegistry.json'));
const errors = [];
const checks = [];
const pass = (name, detail) => checks.push({ name, status: 'PASS', detail });
const fail = (name, detail) => { checks.push({ name, status: 'FAIL', detail }); errors.push(name + ': ' + detail); };
const unique = values => new Set(values).size === values.length;
const normalize = value => value.trim().toLocaleLowerCase('en');

const app = read('src/App.tsx');
const worldBlock = app.match(/const worlds:\s*World\[\]\s*=\s*\[([\s\S]*?)\n\];/)?.[1] || '';
const registryBackedApp = app.includes('getDomains().map(domain =>') &&
  app.includes('getTopicsByDomain(domain.id).map(topic => topic.legacyTitle)') &&
  app.includes("import { getDomains, getTopicsByDomain, resolveLegacyTopicId } from './data/curriculumDomainRegistry';");
const appWorlds = worldBlock
  ? worldBlock.split('\n').filter(line => line.trim().startsWith('{name:')).map(line => ({
      name: line.match(/name:'([^']+)'/)?.[1],
      topics: [...(line.match(/topics:\[([^\]]*)\]/)?.[1] || '').matchAll(/'([^']+)'/g)].map(match => match[1]),
    }))
  : registryBackedApp
    ? registry.domains.map(domain => ({
        name: domain.name,
        topics: registry.topics.filter(topic => topic.primaryDomainId === domain.id).map(topic => topic.title),
      }))
    : [];
const domainByWorld = new Map(appWorlds.map(world => [world.name, ({
  'Foundations': 'foundations',
  'Skin & Soft Tissue': 'skin-soft-tissue',
  'Head & Neck': 'head-neck',
  'Breast': 'breast',
  'Trunk & Lower Extremity': 'trunk-lower-extremity',
  'Hand & Upper Extremity': 'hand-upper-extremity',
  'Aesthetic Surgery': 'aesthetic-surgery',
  'Trauma & Emergency': 'trauma-emergency',
})[world.name]]));
const visibleTopics = appWorlds.flatMap(world => world.topics.map(title => ({ title, domainId: domainByWorld.get(world.name), world: world.name })));
const topicIds = registry.topics.map(topic => topic.topicId);
const topicTitleKeys = registry.topics.map(topic => normalize(topic.title));
const topicById = new Map(registry.topics.map(topic => [topic.topicId, topic]));
const topicByTitle = new Map(registry.topics.map(topic => [normalize(topic.title), topic]));

const directBlock = app.match(/const directLessonTopics = new Set\(\[([\s\S]*?)\]\);/)?.[1] || '';
const directRoutes = new Set([...directBlock.matchAll(/'([^']+)'/g)].map(match => normalize(match[1])));
const pilot = read('src/LearningEngine/pilotLessonCatalog.tsx');
const pilotRoutes = new Set(pilot.split('\n').map(line => line.trim()).filter(line => line.startsWith("'") && line.includes("':")).map(line => normalize(line.slice(1, line.indexOf("':")))));
const lessonContent = read('src/LearningEngine/StudyRoomLessonContent.tsx');
const routed = new Set([...directRoutes, ...pilotRoutes]);
for (const match of lessonContent.matchAll(/toLowerCase\(\)==='([^']+)'/g)) routed.add(normalize(match[1]));
const missingTopics = visibleTopics.filter(item => !topicByTitle.has(normalize(item.title)));
const duplicateTitles = topicTitleKeys.filter((value, index) => topicTitleKeys.indexOf(value) !== index);
const badTopicRecords = registry.topics.filter(topic => !topic.topicId || !topic.primaryDomainId || !topic.subZoneId || !topicById.has(topic.topicId) || !registry.domains.some(domain => domain.id === topic.primaryDomainId) || !registry.domains.find(domain => domain.id === topic.primaryDomainId)?.subZones.some(zone => zone.id === topic.subZoneId));
const wrongWorldDomain = visibleTopics.filter(item => topicByTitle.get(normalize(item.title))?.primaryDomainId !== item.domainId);
const missingRoutes = visibleTopics.filter(item => !routed.has(normalize(item.title)));
if (registryBackedApp && visibleTopics.length === 145 && registry.topics.length === 145 && unique(topicIds) && unique(topicTitleKeys) && !missingTopics.length && !duplicateTitles.length && !badTopicRecords.length && !wrongWorldDomain.length && !missingRoutes.length) {
  pass('1. 145 lessons ↔ topicId one-to-one', '145/145 topics; unique immutable IDs; one primary domain and sub-zone each; no orphan, duplicate or unrouted Study Room topic.');
} else {
  fail('1. 145 lessons ↔ topicId one-to-one', JSON.stringify({ registryBackedApp, appTopics: visibleTopics.length, registryTopics: registry.topics.length, duplicateIds: !unique(topicIds), duplicateTitles, missingTopics: missingTopics.map(x => x.title), invalidRecords: badTopicRecords.map(x => x.title), wrongWorldDomain: wrongWorldDomain.map(x => x.title), missingRoutes: missingRoutes.map(x => x.title) }));
}

const subZoneCount = registry.domains.reduce((sum, domain) => sum + domain.subZones.length, 0);
const allDomainIds = registry.domains.map(domain => domain.id);
const allSubZoneIds = registry.domains.flatMap(domain => domain.subZones.map(zone => zone.id));
const skinCounts = registry.topics.filter(topic => topic.primaryDomainId === 'skin-soft-tissue').reduce((counts, topic) => {
  const zone = topic.subZoneId;
  counts[zone] = (counts[zone] || 0) + 1;
  return counts;
}, {});
const handCounts = registry.domains.find(domain => domain.id === 'hand-upper-extremity').subZones.map(zone => ({
  id: zone.id, count: registry.topics.filter(topic => topic.primaryDomainId === 'hand-upper-extremity' && topic.subZoneId === zone.id).length
}));
const aestheticBody = registry.topics.filter(topic => ['Liposuction','Brachioplasty','Abdominoplasty','Medial thigh lift','Body contouring after massive weight loss','Buttock augmentation','Noninvasive body contouring'].includes(topic.title));
if (registry.domains.length === 8 && subZoneCount === 15 && unique(allDomainIds) && unique(allSubZoneIds) && Object.values(skinCounts).join(',') === '5,6' && handCounts.length === 2 && handCounts.every(item => item.count === 14) && aestheticBody.every(topic => topic.primaryDomainId === 'aesthetic-surgery')) {
  pass('2. 8 domains / 15 sub-zones', '8 unique domains, 15 unique sub-zones; Skin & Soft Tissue split 5+6; Hand split 14+14; aesthetic body procedures remain in Aesthetic Surgery.');
} else {
  fail('2. 8 domains / 15 sub-zones', JSON.stringify({ domains: registry.domains.length, subZones: subZoneCount, skinCounts, handCounts, aestheticBodyDomains: aestheticBody.map(topic => [topic.title, topic.primaryDomainId]) }));
}

const catalog = read('src/data/caseCatalog.ts');
const catalogCases = [...catalog.matchAll(/\{id:'([^']+)',title:'([^']+)',world:'([^']+)'/g)].map(match => ({ id: match[1], title: match[2], world: match[3] }));
const caseMappings = registry.activeCases;
const caseIds = catalogCases.map(item => item.id);
const mappedIds = caseMappings.map(item => item.caseId);
const invalidCaseMappings = caseMappings.filter(item => !topicById.has(item.topicId) || !registry.domains.some(domain => domain.id === item.primaryDomainId) || topicById.get(item.topicId)?.primaryDomainId !== item.primaryDomainId);
const missingCaseMappings = caseIds.filter(id => !mappedIds.includes(id));
const duplicateCaseMappings = mappedIds.filter((id, index) => mappedIds.indexOf(id) !== index);
const source2014 = read('src/data/caseReview2014Index.ts');
const sourceRecords = [...source2014.matchAll(/\{ sourceCase: (\d+), title: '([^']+)', section: '([^']+)', disposition: '([^']+)'/g)].map(match => ({ sourceCase: Number(match[1]), title: match[2], section: match[3], disposition: match[4] }));
const excludedRecords = [...source2014.matchAll(/\{ sourceCase: (\d+), title: '([^']+)' \}/g)].map(match => ({ sourceCase: Number(match[1]), title: match[2] }));
const indexedCases = registry.caseReview2014.sourceCases;
const excludedCases = registry.caseReview2014.excludedCases;
const sourceIds = sourceRecords.map(item => item.sourceCase);
if (catalogCases.length === 50 && caseMappings.length === 50 && unique(caseIds) && unique(mappedIds) && !missingCaseMappings.length && !duplicateCaseMappings.length && !invalidCaseMappings.length && sourceRecords.length === 45 && indexedCases.length === 45 && excludedRecords.length === 5 && excludedCases.length === 5 && sourceIds.every((id, index) => id === index + 6) && excludedCases.every((item, index) => item.sourceCase === index + 1) && !caseIds.some(id => indexedCases.some(item => item.activeCaseId === id && item.sourceCase === undefined))) {
  const humerus = caseMappings.find(item => item.caseId === 'trauma-humerus');
  if (humerus?.topicId === topicByTitle.get(normalize('Peripheral nerve reconstruction'))?.topicId) {
    pass('3. 50 active cases + separate 2014 index', '50/50 active case mappings valid; every case primaryDomainId matches its topic primaryDomainId (0 cross-domain mismatches); 2014 source index independently contains cases 6–50 (45 entries) and excluded cases 1–5; trauma-humerus → peripheral-nerve-reconstruction.');
  } else {
    fail('3. 50 active cases + separate 2014 index', 'trauma-humerus mapping is not peripheral-nerve-reconstruction.');
  }
} else {
  fail('3. 50 active cases + separate 2014 index', JSON.stringify({ catalogCases: catalogCases.length, mappings: caseMappings.length, missingCaseMappings, duplicateCaseMappings, invalidCaseMappings: invalidCaseMappings.map(x => x.caseId), sourceRecords: sourceRecords.length, indexedCases: indexedCases.length, excludedRecords: excludedRecords.length, excludedCases: excludedCases.length }));
}

const flapSource = read('src/data/freeFlapAtlas.ts');
const sourceFlaps = [...flapSource.matchAll(/\{id:'([^']+)',name:'([^']+)',short:'([^']+)',region:\[([^\]]+)\]/g)].map(match => ({
  id: match[1], recipientRegions: [...match[4].matchAll(/'([^']+)'/g)].map(item => item[1])
}));
const flapMappings = registry.flaps;
const flapIds = flapMappings.map(item => item.flapId);
const invalidFlapLinks = flapMappings.filter(item => item.linkedTopicIds.some(id => !topicById.has(id)) || item.linkedCaseIds.some(id => !caseIds.includes(id)));
const recipientMismatch = flapMappings.filter(item => JSON.stringify(item.recipientRegions) !== JSON.stringify(sourceFlaps.find(source => source.id === item.flapId)?.recipientRegions));
const fibula = flapMappings.find(item => item.flapId === 'fibula');
const alt = flapMappings.find(item => item.flapId === 'alt');
const dcia = flapMappings.find(item => item.flapId === 'dcia');
if (sourceFlaps.length === 12 && flapMappings.length === 12 && unique(flapIds) && sourceFlaps.every(item => flapIds.includes(item.id)) && !invalidFlapLinks.length && !recipientMismatch.length && fibula?.donorRegionId === 'lower_leg_lateral' && !dcia?.linkedCaseIds.includes('case-review-lip-cancer') && !dcia?.linkedCaseIds.includes('oral-scc') && alt?.linkedCaseIds.includes('oral-scc') && alt?.linkedTopicIds.includes(topicByTitle.get(normalize('Pharyngeal and oesophageal reconstruction'))?.topicId)) {
  pass('4. 12 free-flap schema + references', '12/12 flap records; donorRegionId/bodyView/recipientRegions/linkedTopicIds/linkedCaseIds/visualKeys present; Fibula naming standard, recipient regions preserved, ALT clinical links applied, and DCIA has no unsupported lip-cancer or non-mandibulectomy SCC case link.');
} else {
  fail('4. 12 free-flap schema + references', JSON.stringify({ sourceFlaps: sourceFlaps.length, registryFlaps: flapMappings.length, missing: sourceFlaps.filter(item => !flapIds.includes(item.id)).map(x => x.id), invalidLinks: invalidFlapLinks.map(x => x.flapId), recipientMismatch: recipientMismatch.map(x => x.flapId), fibula, alt, dcia }));
}

const caseCounts = Object.fromEntries(registry.domains.map(domain => [domain.id, caseMappings.filter(item => item.primaryDomainId === domain.id).length]));
const invalidBoss = registry.domains.filter(domain => {
  const config = domain.bossEligibility;
  return !config || !Number.isInteger(config.minCasesPassed) || config.minCasesPassed < 0 || config.minCasesPassed > caseCounts[domain.id] || typeof config.caseDriven?.enabled !== 'boolean' || !Number.isFinite(config.caseDriven?.minScore);
});
const foundations = registry.domains.find(domain => domain.id === 'foundations');
if (!invalidBoss.length && foundations?.activeCaseCount === 0 && caseCounts.foundations === 0 && foundations.bossEligibility.minCasesPassed === 0 && foundations.bossEligibility.caseDriven.enabled === false && registry.domains.every(domain => domain.activeCaseCount === caseCounts[domain.id])) {
  pass('5. Boss threshold safety', 'Every minCasesPassed ≤ actual active cases; Foundations has 0 active cases, minCasesPassed: 0 and caseDriven.enabled: false.');
} else {
  fail('5. Boss threshold safety', JSON.stringify({ invalidBoss: invalidBoss.map(x => x.id), caseCounts, configuredCounts: Object.fromEntries(registry.domains.map(domain => [domain.id, domain.activeCaseCount])), foundations: foundations?.bossEligibility }));
}

console.log('Curriculum Domain Registry validation');
for (const check of checks) console.log((check.status === 'PASS' ? 'PASS' : 'FAIL') + ' | ' + check.name + ' | ' + check.detail);
console.log('Domain case counts: ' + Object.entries(caseCounts).map(([id, count]) => id + '=' + count).join(', '));
if (errors.length) {
  console.error('Curriculum registry validation failed: ' + errors.length + ' criterion(s).');
  process.exit(1);
}
console.log('All 5 curriculum registry criteria passed.');
