#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { readdirSync } from "node:fs";

const migrationDir = "migrations";
const base = process.env.GITHUB_BASE_SHA;
const head = process.env.GITHUB_HEAD_SHA;

if (!base || !head) {
  if (process.env.GITHUB_EVENT_NAME === "pull_request") {
    console.error("Migration prefix guard: pull-request base/head SHA is missing; refusing to skip validation.");
    process.exit(1);
  }
  console.log("Migration prefix guard: no pull-request comparison range; skipped.");
  process.exit(0);
}

const added = execFileSync(
  "git",
  ["diff", "--diff-filter=A", "--name-only", `${base}...${head}`, "--", migrationDir],
  { encoding: "utf8" },
).split("\n").map((value) => value.trim()).filter(Boolean);

if (added.length === 0) {
  console.log("Migration prefix guard: no new migration files.");
  process.exit(0);
}

const existing = readdirSync(migrationDir).filter((name) => name.endsWith(".sql"));
const usedPrefixes = new Set();
const allExistingPrefixes = [];

for (const name of existing) {
  const prefixMatch = name.match(/^(\d{4})/);
  if (prefixMatch) allExistingPrefixes.push(Number(prefixMatch[1]));
  const canonicalMatch = name.match(/^(\d{4})_/);
  if (canonicalMatch) usedPrefixes.add(canonicalMatch[1]);
}

const maxPrefix = Math.max(0, ...allExistingPrefixes);
const errors = [];
const addedPrefixes = new Set();

for (const path of added) {
  const name = path.slice(migrationDir.length + 1);
  const match = name.match(/^(\d{4})_([a-z0-9]+(?:_[a-z0-9]+)*)\.sql$/);
  if (!match) {
    errors.push(`${path}: use the canonical NNNN_lowercase_underscored_name.sql format.`);
    continue;
  }

  const [, prefix] = match;
  if (Number(prefix) <= maxPrefix) {
    errors.push(`${path}: new migrations must use a prefix greater than the current maximum ${String(maxPrefix).padStart(4, "0")}.`);
  }
  if (usedPrefixes.has(prefix) || addedPrefixes.has(prefix)) {
    errors.push(`${path}: migration prefix ${prefix} is already in use.`);
  }
  addedPrefixes.add(prefix);
}

if (errors.length) {
  console.error("Migration prefix guard failed:\n" + errors.map((error) => `- ${error}`).join("\n"));
  process.exit(1);
}

console.log(`Migration prefix guard passed for ${added.length} new migration(s). Historical filenames and applied migrations were not modified.`);
