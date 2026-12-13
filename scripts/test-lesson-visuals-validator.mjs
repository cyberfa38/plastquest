import { strict as assert } from 'node:assert';
import { createHash } from 'node:crypto';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('./check-lesson-visuals.mjs', import.meta.url));
const temp = mkdtempSync(path.join(os.tmpdir(), 'pq-visual-audit-'));
const assetDir = path.join(temp, 'public/assets/study-room/approved');
mkdirSync(assetDir, { recursive: true });
const asset = path.join(assetDir, 'test.webp');
const bytes = Buffer.from('test-image-content');
writeFileSync(asset, bytes);
const srcWebp = '/assets/study-room/approved/test.webp';
const record = { assetId: 'test-visual', srcWebp, reviewStatus: 'approved', reviewerId: 'clinical-reviewer-id', reviewedAt: '2026-12-13T12:00:00.000Z', assetVersion: 'v1', sha256: createHash('sha256').update(bytes).digest('hex') };
const manifest = path.join(temp, 'public/assets/study-room/approved-manifest.json');
const sourceDir = path.join(temp, 'src/LearningEngine');
mkdirSync(sourceDir, { recursive: true });
const sourceFile = path.join(sourceDir, 'visualFixtureLesson.ts');
const run = () => spawnSync(process.execPath, [script], { cwd: temp, encoding: 'utf8' });
const save = value => writeFileSync(manifest, JSON.stringify({ assets: [value] }, null, 2));
try {
  writeFileSync(sourceFile, `const visual = { assetId: 'test-visual', sha256: '${record.sha256}' };`);
  save(record);
  assert.equal(run().status, 0, 'valid approved asset should pass');
  save({ ...record, sha256: '0'.repeat(64) });
  assert.notEqual(run().status, 0, 'hash mismatch must fail');
  save({ ...record, reviewStatus: 'draft' });
  assert.notEqual(run().status, 0, 'unapproved asset must fail');
  save({ ...record, reviewerId: '' });
  assert.notEqual(run().status, 0, 'missing reviewer must fail');
  save(record);
  writeFileSync(path.join(assetDir, 'orphan.webp'), 'not-in-manifest');
  assert.notEqual(run().status, 0, 'unmanifested public WebP must fail');
  console.log('Lesson visual validator tests passed: valid manifest plus hash, review, reviewer and orphan-asset negative cases.');
} finally {
  rmSync(temp, { recursive: true, force: true });
}
