import { execFileSync } from 'node:child_process';
import { appendFileSync } from 'node:fs';

const output = process.env.GITHUB_OUTPUT;
const eventName = process.env.GITHUB_EVENT_NAME || '';
const baseRef = process.env.GITHUB_BASE_REF || 'main';
let files = [];
let fullValidation = true;
let reason = 'Could not safely determine changed files; using full validation.';

try {
  if (eventName === 'workflow_dispatch') {
    reason = 'Manual workflow run; using full validation.';
  } else {
    execFileSync('git', ['fetch', '--no-tags', '--depth=1', 'origin', baseRef], { stdio: 'ignore' });
    const diff = execFileSync('git', ['diff', '--name-only', `origin/${baseRef}...HEAD'], { encoding: 'utf8' });
    files = diff.split(/\\r?\\n/).filter(Boolean);
    const fastPath = files.length > 0 && files.every((file) =>
      /^(src\\/(components|pages)\\/.*\\.(tsx|css)|src\\/styles\\.css|public\\/.*|docs\\/.*|README(?:\\..*)?)$/i.test(file)
    );
    fullValidation = !fastPath;
    reason = fastPath
      ? `UI-only change (${files.length} files); running compile, security and Worker checks without the full clinical suite.`
      : `Non-UI or mixed change (${files.length} files); running full validation.`;
  }
} catch (error) {
  fullValidation = true;
  reason = `Change detection failed; failing safe to full validation: ${error.message}`;
}

if (output) appendFileSync(output, `full_validation=${String(fullValidation)}\\n`);
console.log(reason);
if (files.length) console.log(files.map((file) => ` - ${file}`).join('\\n'));
