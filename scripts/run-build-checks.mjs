import { spawn } from 'node:child_process';

// Independent contract checks; bounded concurrency avoids runner memory pressure.
const checks = ["node scripts/check-curriculum-domain-registry.mjs","node scripts/check-case-routing.mjs","node scripts/check-case-static-references.mjs","python3 scripts/test-ai-quota.py","python3 scripts/test-study-room-visuals.py","node scripts/check-case-review-index.mjs","node scripts/check-wound-healing-quality.mjs","node scripts/check-lesson-search-index.mjs","node scripts/check-lesson-visuals.mjs","node scripts/test-lesson-visuals-validator.mjs","node scripts/check-study-room-coverage.mjs","node scripts/check-lesson-checkpoints.mjs","node scripts/check-flashcard-provenance.mjs","node scripts/check-flashcard-catalogue.mjs","node scripts/check-clinical-quality-benchmark.mjs","node scripts/test-semantic-score-review-roundtrip.mjs","node scripts/prepare-semantic-score-review.mjs --check","node scripts/import-semantic-score-review.mjs --check","npm run test:clinical-semantic-calibration","npm run test:clinical-semantic-calibration:strict","npm run test:institution-search"];
const concurrency = 3;
let next = 0;
let failed = false;
const failures = [];

function run(command) {
  return new Promise(resolve => {
    const child = spawn(command, { shell: true, stdio: ['ignore', 'pipe', 'pipe'] });
    let stdout = '';
    let stderr = '';
    child.stdout.setEncoding('utf8').on('data', chunk => { stdout += chunk; });
    child.stderr.setEncoding('utf8').on('data', chunk => { stderr += chunk; });
    child.on('error', error => resolve({ command, code: 1, stdout, stderr: stderr + error.message }));
    child.on('close', code => resolve({ command, code: code === null ? 1 : code, stdout, stderr }));
  });
}

async function worker() {
  while (!failed) {
    const index = next++;
    if (index >= checks.length) return;
    const command = checks[index];
    const started = Date.now();
    const result = await run(command);
    const duration = ((Date.now() - started) / 1000).toFixed(1);
    process.stdout.write('\n[build-check ' + (result.code === 0 ? 'PASS' : 'FAIL') + ' ' + duration + 's] ' + command + '\n');
    if (result.stdout) process.stdout.write(result.stdout);
    if (result.stderr) process.stderr.write(result.stderr);
    if (result.code !== 0) { failed = true; failures.push({ command, code: result.code }); }
  }
}

await Promise.all(Array.from({ length: Math.min(concurrency, checks.length) }, () => worker()));
if (failures.length) {
  for (const failure of failures) process.stderr.write('\nFailed: ' + failure.command + ' (exit ' + failure.code + ')\n');
  process.exit(1);
}
console.log('All ' + checks.length + ' independent build checks passed with concurrency=' + concurrency + '.');
