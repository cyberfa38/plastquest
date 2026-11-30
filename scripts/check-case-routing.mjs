import fs from 'node:fs';

const catalog = fs.readFileSync('src/data/caseCatalog.ts', 'utf8');
const arena = fs.readFileSync('src/CaseArena.tsx', 'utf8');
const detailed = fs.readFileSync('src/DetailedTraumaCase.tsx', 'utf8');

const caseIds = [...catalog.matchAll(/id:'([^']+)'/g)].map((m) => m[1]);
const dedicated = new Set(['trauma-humerus', 'trauma-ankle-3c']);
const routed = new Set([...arena.matchAll(/'([^']+)'/g)].map((m) => m[1]));
const missingRoutes = caseIds.filter((id) => !dedicated.has(id) && !routed.has(id));
const requiredDataImports = [
  'reconstructionCases',
  'aestheticCases',
  'handDegloving2',
  'facialPalsyCase',
];
const missingImports = requiredDataImports.filter((name) => !detailed.includes(name));
const requiredMappingNames = [
  'detailedTraumaCases',
  'electricalBurnCase',
  'additionalBurnHandCases',
  'breastCases',
  'congenitalCases',
  'tumourCases',
  'reconstructionCases',
  'aestheticCases',
  'handDegloving2',
  'facialPalsyCase',
];
const missingMappings = requiredMappingNames.filter((name) => !detailed.includes(name));

if (caseIds.length !== 36) {
  console.error(`Expected 36 case catalog entries; found ${caseIds.length}.`);
  process.exitCode = 1;
}
if (missingRoutes.length) {
  console.error('Cases missing explicit routes:', missingRoutes.join(', '));
  process.exitCode = 1;
}
if (missingImports.length || missingMappings.length) {
  console.error('Detailed case resolver missing imports/mappings:', [...new Set([...missingImports, ...missingMappings])].join(', '));
  process.exitCode = 1;
}
if (!process.exitCode) {
  console.log(`Case routing audit passed: ${caseIds.length} catalog cases, all explicitly routed.`);
}
