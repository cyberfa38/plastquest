import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const errors = [];
const study = read('src/LearningEngine/StudyRoomLessonContent.tsx');
const pilots = read('src/LearningEngine/pilotLessonCatalog.tsx');
const search = read('src/data/lessonSearchIndex.ts');
const app = read('src/App.tsx');
const board = read('src/data/boardReadiness.ts');

const staticLessonImports = study.match(/^import \{ \w+Lesson \} from ['"]\.\//gm) || [];
if (staticLessonImports.length) errors.push('Study Room still statically imports ' + staticLessonImports.length + ' standalone lessons.');
const loaderBlock = study.match(/studyRoomLessonLoaders:[\s\S]*?= \{([\s\S]*?)\n\};/);
if (!loaderBlock) errors.push('Could not locate the explicit Study Room dynamic loader map.');
const loaderEntries = loaderBlock ? [...loaderBlock[1].matchAll(/^\s*['"]([^'"]+)['"]:\s*\(\)\s*=>\s*import\(['"]\.\/([^'"]+)['"]\)\.then\(module\s*=>\s*module\.(\w+)\),?$/gm)] : [];
const loaderKeys = loaderEntries.map(match => match[1]);
const loaderModules = loaderEntries.map(match => match[2]);
if (loaderEntries.length !== 109) errors.push('Expected 109 explicit Study Room topic aliases; found ' + loaderEntries.length + '.');
if (new Set(loaderKeys).size !== loaderKeys.length) errors.push('Study Room dynamic loader map contains duplicate topic keys.');
if (new Set(loaderModules).size !== 104) errors.push('Expected 104 standalone lesson modules; found ' + new Set(loaderModules).size + '.');
for (const moduleName of new Set(loaderModules)) {
  const ts = path.join(root, 'src/LearningEngine', moduleName + '.ts');
  const tsx = path.join(root, 'src/LearningEngine', moduleName + '.tsx');
  if (!fs.existsSync(ts) && !fs.existsSync(tsx)) errors.push('Missing dynamic lesson module: ' + moduleName);
}
if (study.includes('lessonSearchIndex') || study.includes('pearlsFlashcards')) errors.push('Study Room must not import the Medical Search index or Pearls flashcard catalogue.');

const pilotImports = [...pilots.matchAll(/import\(['"]\.\/([^'"]+)['"]\)/g)].map(match => match[1]);
const pilotTopics = [...pilots.matchAll(/^\s*'([^']+)':\s*\(\)\s*=>\s*import/gm)].map(match => match[1]);
if (new Set(pilotImports).size !== 34) errors.push('Expected 34 unique lazy pilot modules; found ' + new Set(pilotImports).size + '.');
if (pilotTopics.length !== 35) errors.push('Expected 35 pilot topic aliases; found ' + pilotTopics.length + '.');
if (new Set(pilotTopics).size !== pilotTopics.length) errors.push('Pilot catalog contains duplicate topic keys.');
for (const moduleName of new Set(pilotImports)) {
  if (!search.includes(moduleName + '.tsx?raw')) errors.push('Lazy pilot is missing from Medical Search source extraction: ' + moduleName);
}
if (board.includes("from './flashcards'") || !board.includes("from './flashcardMetadata.generated'")) {
  errors.push('Board Readiness must use the compact metadata module, not the full flashcard catalogue.');
}
if (!app.includes("const KnowledgeSearch = lazy(() => import('./components/KnowledgeSearch'))")) errors.push('Medical Search must remain isolated behind its lazy route.');
if (errors.length) {
  console.error('Lazy-loading regression check failed:');
  for (const error of errors) console.error(' - ' + error);
  process.exit(1);
}
console.log('Lazy-loading regression passed: 104 lesson modules / 109 topic aliases, 34 pilot modules / 35 topic aliases, Medical Search isolated, Board Readiness metadata-only.');
