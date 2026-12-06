import fs from 'node:fs';

const catalog = fs.readFileSync('src/data/caseCatalog.ts', 'utf8');
const registry = fs.readFileSync('src/data/caseRegistry.ts', 'utf8');
const caseContent = fs.readFileSync('src/data/caseContent.ts', 'utf8');
const detailed = fs.readFileSync('src/DetailedTraumaCase.tsx', 'utf8');

const caseIds = [...catalog.matchAll(/id:'([^']+)'/g)].map((m) => m[1]);
const dedicated = new Set(['trauma-humerus', 'trauma-ankle-3c']);
const routeOverrides = new Map(
  [...registry.matchAll(/'([^']+)':\s*'(gustilo|radial-humerus|facial-trauma-boss|panfacial-boss|universal)'/g)]
    .map((match) => [match[1], match[2]]),
);
const defaultDetailedRoute = /DEFAULT_CASE_EXPERIENCE:\s*CaseExperience\s*=\s*'detailed'/.test(registry);
const missingRoutes = caseIds.filter((id) => !routeOverrides.has(id) && !defaultDetailedRoute);
const unknownRouteIds = [...routeOverrides.keys()].filter((id) => !caseIds.includes(id));
const universalIds = [...routeOverrides.entries()].filter(([, route]) => route === 'universal').map(([id]) => id);
const missingUniversalContent = universalIds.filter((id) => !caseContent.includes(`'${id}': {`));

const dataFiles = [
  'src/data/detailedTraumaCases.ts',
  'src/data/electricalBurnCase.ts',
  'src/data/additionalBurnHandCases.ts',
  'src/data/breastCases.ts',
  'src/data/congenitalCases.ts',
  'src/data/tumourCases.ts',
  'src/data/reconstructionCases.ts',
  'src/data/aestheticCases.ts',
  'src/data/handDegloving2.ts',
  'src/data/facialPalsyCase.ts',
  'src/data/facialTraumaCase.ts',
  'src/data/panfacialTraumaCase.ts',
  'src/data/caseContent.ts',
  'src/data/caseReviewLipCancer.ts',
  'src/data/cleftLipDeep.ts',
  'src/data/flexorTendonCase.ts',
  'src/data/digitalNerveCase.ts',
  'src/data/handArterialInjuryCase.ts',
  'src/data/extensorTendonCase.ts',
  'src/data/tendonTransferCase.ts',
  'src/data/ulnarClawCase.ts',
  'src/data/opponensplastyCase.ts',
  'src/data/combinedMedianUlnarCase.ts',
  'src/data/peripheralNerveRepairCase.ts',
  'src/data/brachialPlexusCase.ts',
  'src/data/obstetricBrachialPlexusCase.ts',
];
const allCaseData = dataFiles.map((path) => fs.readFileSync(path, 'utf8')).join('\\n');
const dataKeys = new Set([...allCaseData.matchAll(/(?:'([^']+)'\s*:\s*\{|id:\s*'([^']+)'[\s,])/g)].map((m) => m[1] || m[2]));
const missingData = caseIds.filter((id) => !dedicated.has(id) && !dataKeys.has(id));

const requiredResolvers = [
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
  'facialTraumaCase',
  'panfacialTraumaCase',
  'caseReviewLipCancerCases',
  'cleftLipDeepCase',
  'flexorTendonCase',
  'digitalNerveCase',
  'handArterialInjuryCase',
  'extensorTendonCase',
  'tendonTransferCase',
  'ulnarClawCase',
  'opponensplastyCase',
  'combinedMedianUlnarCase',
  'peripheralNerveRepairCase',
  'brachialPlexusCase',
  'obstetricBrachialPlexusCase',
];
const missingResolvers = requiredResolvers.filter((name) => !detailed.includes(name));

if (caseIds.length !== 50) {
  console.error(`Expected 50 catalog cases; found ${caseIds.length}.`);
  process.exitCode = 1;
}
if (unknownRouteIds.length) {
  console.error('Case registry contains unknown IDs:', unknownRouteIds.join(', '));
  process.exitCode = 1;
}
if (missingUniversalContent.length) {
  console.error('Universal cases missing structured content:', missingUniversalContent.join(', '));
  process.exitCode = 1;
}
if (missingRoutes.length) {
  console.error('Cases missing explicit routes:', missingRoutes.join(', '));
  process.exitCode = 1;
}
if (missingData.length) {
  console.error('Cases missing detailed content data:', missingData.join(', '));
  process.exitCode = 1;
}
if (missingResolvers.length) {
  console.error('Detailed case resolver missing modules:', missingResolvers.join(', '));
  process.exitCode = 1;
}
if (!process.exitCode) {
  console.log(`Case integrity audit passed: ${caseIds.length} cases are routed and have dedicated content or components.`);
}
