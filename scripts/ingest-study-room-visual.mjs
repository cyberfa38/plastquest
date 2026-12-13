import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createHash } from 'node:crypto';

const manifest = JSON.parse(await readFile(new URL('../content/study-room-visuals/wound-healing-phases-step-1.json', import.meta.url), 'utf8'));
const imagePath = resolve(process.argv.find((arg) => !arg.startsWith('--') && arg !== process.argv[0] && arg !== process.argv[1]) || '/mnt/data/' + manifest.asset.filename);
const image = await readFile(imagePath);
const dryRun = process.argv.includes('--dry-run');
const apiBase = (process.env.PLASTQUEST_API_BASE || 'https://plastquest.frknyldz38.workers.dev').replace(/\/$/, '');
const cookie = process.env.PLASTQUEST_ADMIN_COOKIE || '';
const langs = ['en', 'tr', 'de', 'es', 'fr'];
const localized = (v) => v && langs.every((l) => typeof v[l] === 'string' && v[l].trim());
const check = (ok, message) => { if (!ok) throw new Error(message); };

check(manifest.schemaVersion === 1, 'Unsupported manifest.');
check(manifest.mode === 'sequence' && manifest.placement === 'after-intro', 'Unexpected placement.');
check(localized(manifest.title) && localized(manifest.caption) && localized(manifest.objective), 'Incomplete localized visual copy.');
check(localized(manifest.asset.alt), 'Incomplete localized alt text.');
check(manifest.hotspots.length === 6, 'Expected six hotspots.');
check(manifest.asset.gridPercent === 10, 'Expected a 10% coordinate grid.');
for (const pin of manifest.hotspots) {
  check(localized(pin.label) && localized(pin.description), 'Incomplete hotspot translations: ' + pin.id);
  check(pin.xPercent >= 0 && pin.xPercent <= 100 && pin.yPercent >= 0 && pin.yPercent <= 100, 'Pin outside image: ' + pin.id);
  check(pin.xPercent % 10 === 0 && pin.yPercent % 10 === 0, 'Pin is not on the 10% grid: ' + pin.id);
}
check(image.length >= 16 && image.length <= 512000, 'WebP must be at most 500 KB.');
check(image.toString('ascii', 0, 4) === 'RIFF' && image.toString('ascii', 8, 12) === 'WEBP', 'Input is not WebP.');
const width = image.readUInt16LE(26) & 0x3fff;
const height = image.readUInt16LE(28) & 0x3fff;
check(width === 1200 && height === 900, 'Expected 1200x900; got ' + width + 'x' + height + '.');
const sha256 = createHash('sha256').update(image).digest('hex');
console.log(JSON.stringify({ visualId: manifest.id, dimensions: [width, height], bytes: image.length, sha256, hotspotCount: manifest.hotspots.length, gridPercent: 10, targetStatus: 'needs_review', autoApproval: false }, null, 2));
if (dryRun) process.exit(0);
check(cookie.trim(), 'Set PLASTQUEST_ADMIN_COOKIE to an authenticated admin session cookie.');

async function request(path, init = {}) {
  const response = await fetch(apiBase + path, { ...init, headers: { ...(init.headers || {}), cookie, 'cache-control': 'no-store' } });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(path + ' returned ' + response.status + ': ' + (body.error || 'unknown error'));
  return body;
}

const listed = await request('/api/admin/visuals');
let visual = (listed.visuals || []).find((v) => v.id === manifest.id);
if (!visual) {
  const created = await request('/api/admin/visuals', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ id: manifest.id, lessonId: manifest.lessonId, sectionId: manifest.sectionId, placement: manifest.placement, category: manifest.category, mode: manifest.mode, provenance: manifest.provenance, title: manifest.title, caption: manifest.caption, objective: manifest.objective, sourceIds: [] })
  });
  visual = { id: created.id, status: created.status, assets: [], hotspots: [] };
}
check(visual.status !== 'approved', 'Refusing to change an approved visual.');
check(visual.lesson_id === undefined || (visual.lesson_id === manifest.lessonId && visual.section_id === manifest.sectionId), 'Visual ID belongs to another lesson/section.');

if (!(visual.assets || []).some((a) => a.id === manifest.asset.id)) {
  const form = new FormData();
  form.set('visualId', manifest.id);
  form.set('assetId', manifest.asset.id);
  form.set('role', manifest.asset.role);
  form.set('sortOrder', String(manifest.asset.sortOrder));
  form.set('file', new Blob([image], { type: 'image/webp' }), manifest.asset.filename);
  form.set('altJson', JSON.stringify(manifest.asset.alt));
  form.set('labelJson', '{}');
  form.set('descriptionJson', '{}');
  form.set('isAiGenerated', 'true');
  const uploaded = await request('/api/admin/visuals/upload', { method: 'POST', body: form });
  console.log('R2 staging object:', uploaded.stagingKey);
} else {
  check(visual.assets.find((a) => a.id === manifest.asset.id).sha256 === sha256, 'Existing asset checksum differs.');
}

const refreshed = await request('/api/admin/visuals');
visual = (refreshed.visuals || []).find((v) => v.id === manifest.id);
check(visual && visual.status !== 'approved', 'Visual missing or approved unexpectedly.');
for (const pin of manifest.hotspots) {
  if ((visual.hotspots || []).some((h) => h.id === pin.id)) continue;
  await request('/api/admin/visuals/' + encodeURIComponent(manifest.id) + '/hotspots', {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ id: pin.id, assetId: manifest.asset.id, xPercent: pin.xPercent, yPercent: pin.yPercent, emphasis: pin.emphasis, label: pin.label, description: pin.description, sortOrder: pin.sortOrder })
  });
}
const finalList = await request('/api/admin/visuals');
const finalVisual = (finalList.visuals || []).find((v) => v.id === manifest.id);
check(finalVisual && finalVisual.status === 'needs_review', 'Ingestion did not finish in needs_review.');
check(finalVisual.hotspots.length === 6, 'Final hotspot count is not six.');
console.log(JSON.stringify({ success: true, visualId: manifest.id, status: finalVisual.status, hotspotCount: finalVisual.hotspots.length, approved: false }, null, 2));
