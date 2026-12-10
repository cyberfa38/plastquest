import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const node = process.execPath;
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "plastquest-semantic-review-"));
const packetPath = path.join(tempDir, "review.md");
const keyPath = path.join(tempDir, "answer-key.json");
const resultsPath = path.join(tempDir, "reviewer-results.json");
const reviewer = "roundtrip-test-reviewer";

function run(script, args) {
  const result = spawnSync(node, [path.join(root, script), ...args], {
    cwd: root,
    encoding: "utf8"
  });
  assert.equal(
    result.status,
    0,
    `${script} failed (exit ${result.status})\nstdout:\n${result.stdout}\nstderr:\n${result.stderr}`
  );
  return result.stdout;
}

try {
  run("scripts/prepare-semantic-score-review.mjs", [
    "--reviewer", reviewer,
    "--seed", "automated-roundtrip-test",
    "--output", packetPath,
    "--key-output", keyPath
  ]);

  let packet = fs.readFileSync(packetPath, "utf8");
  const scoreLinePattern = /^(\\s*-\\s*[a-z_]+\\s*:\\s*)_{4,}(\\s*\\/\\s*10\\s*)$/gm;
  const scoreLines = [...packet.matchAll(scoreLinePattern)];
  assert.ok(scoreLines.length > 0, "generated packet must contain blank rubric score fields");
  packet = packet.replace(scoreLinePattern, "$1 7.5$2");
  fs.writeFileSync(packetPath, packet, "utf8");

  run("scripts/import-semantic-score-review.mjs", [
    "--packet", packetPath,
    "--key", keyPath,
    "--reviewer-id", reviewer,
    "--output", resultsPath
  ]);

  const results = JSON.parse(fs.readFileSync(resultsPath, "utf8"));
  assert.equal(results.entries.length, 12, "all 12 benchmark variants must be imported");
  const importedIds = new Set();

  for (const entry of results.entries) {
    assert.ok(entry.variantId, "each result must retain its variant ID");
    assert.ok(!importedIds.has(entry.variantId), "variant IDs must be unique");
    importedIds.add(entry.variantId);
    assert.equal(entry.reviewerId, reviewer, "reviewer alias must be preserved");
    assert.deepEqual(
      Object.keys(entry.reviewerRubricScores).sort(),
      [...entry.expectedDomains].sort(),
      "every expected rubric domain must be imported exactly once"
    );
    for (const score of Object.values(entry.reviewerRubricScores)) {
      assert.equal(score, 7.5, "numeric reviewer scores must survive the round trip");
    }
    assert.ok(
      entry.modelRubricScores && Object.values(entry.modelRubricScores).every(value => value === null),
      "the importer must never fabricate or overwrite model scores"
    );
  }

  assert.equal(importedIds.size, 12);
  console.log(`Semantic review round-trip passed: ${scoreLines.length} rubric scores across 12 answers; model scores remain blank.`);
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}
