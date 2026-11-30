import fs from 'node:fs';

const indexPath = 'src/data/caseReview2014Index.ts';
const catalogPath = 'src/data/caseCatalog.ts';
const index = fs.readFileSync(indexPath, 'utf8');
const catalog = fs.readFileSync(catalogPath, 'utf8');

const caseNumbers = [...index.matchAll(/sourceCase:\s*(\d+)/g)].map(m => Number(m[1]));
const included = caseNumbers.filter(n => n >= 6 && n <= 50);
const excluded = caseNumbers.filter(n => n >= 1 && n <= 5);
const unique = new Set(included);
const mappings = [...index.matchAll(/existingCaseId:\s*'([^']+)'/g)].map(m => m[1]);
const missing = mappings.filter(id => !catalog.includes(`id:'${id}'`));

const ok = included.length === 45 && unique.size === 45 && excluded.length === 5 && missing.length === 0;
console.log(`2014 Case Review index: ${included.length}/45 included, ${excluded.length}/5 facial-fracture cases excluded, ${unique.size} unique`);
if (missing.length) console.error('Mapped existing case IDs missing from catalog:', missing.join(', '));
if (!ok) process.exit(1);
console.log('Source-case index audit passed.');
