import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const assetRoot = path.join(root, 'public/assets/study-room');
const manifestPath = path.join(assetRoot, 'approved-manifest.json');
if (!existsSync(assetRoot)) {
  console.log('Lesson visual audit passed: no Study Room visual assets are published yet.');
  process.exit(0);
}
if (!existsSync(manifestPath)) throw new Error('Study Room visual assets exist but approved-manifest.json is missing.');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
const sourceRoot = path.join(root, 'src/LearningEngine');
function walkSource(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walkSource(full) : /\.tsx?$/.test(entry.name) ? [full] : [];
  });
}
const sourceFiles = existsSync(sourceRoot) ? walkSource(sourceRoot) : [];
const sourceText = sourceFiles.map(file => readFileSync(file, 'utf8')).join('\n');
const errors = [];
const ids = new Set();
function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}
const records = Array.isArray(manifest.assets) ? manifest.assets : [];
for (const record of records) {
  if (!record.assetId || ids.has(record.assetId)) errors.push('Missing or duplicate assetId: ' + record.assetId);
  ids.add(record.assetId);
  if (record.reviewStatus !== 'approved') errors.push(record.assetId + ': only approved assets may be published.');
  if (!record.reviewerId || !record.assetVersion || !record.reviewedAt || !Number.isFinite(Date.parse(record.reviewedAt))) errors.push(record.assetId + ': incomplete clinical approval record.');
  const relative = String(record.srcWebp || '').replace(/^\/+/, '');
  const publicRoot = path.resolve(root, 'public');
  const file = path.resolve(publicRoot, relative);
  const approvedRoot = path.resolve(publicRoot, 'assets/study-room/approved') + path.sep;
  if (!relative.startsWith('assets/study-room/approved/') || !file.startsWith(approvedRoot) || !existsSync(file)) {
    errors.push(record.assetId + ': missing or disallowed published asset path.');
    continue;
  }
  const actual = createHash('sha256').update(readFileSync(file)).digest('hex');
  if (actual !== String(record.sha256 || '').toLowerCase()) errors.push(record.assetId + ': SHA-256 mismatch.');
  if (!sourceText.includes(record.assetId) || !sourceText.includes(record.sha256)) errors.push(record.assetId + ': manifest approval/hash is not referenced by lesson source.');
}
const published = walk(assetRoot).filter(file => file.toLowerCase().endsWith('.webp'));
const listed = new Set(records.map(record => path.resolve(root, 'public', String(record.srcWebp || '').replace(/^\/+/, ''))));
for (const file of published) if (!listed.has(path.resolve(file))) errors.push('Unmanifested public WebP: ' + path.relative(root, file));
for (const match of sourceText.matchAll(/assetId\s*:\s*['"]([^'"]+)['"]/g)) {
  if (!ids.has(match[1])) errors.push('Lesson source references an asset missing from approved manifest: ' + match[1]);
}
if (errors.length) {
  console.error('Study Room visual audit FAILED');
  for (const error of errors) console.error('- ' + error);
  process.exit(1);
}
console.log('Study Room visual audit passed: ' + records.length + ' approved assets with matching SHA-256 hashes.');
