#!/usr/bin/env node
/**
 * discover-productions.js
 *
 * Discovers which animeStudio productions are affected by a push or manually
 * specified for a workflow_dispatch. Outputs a JSON object to stdout:
 *
 *   { "count": N, "productions": [ { "slug": "...", "sequence": "productions/.../sequence.sequence.json" }, ... ] }
 *
 * Usage (push event):
 *   SEQUENCE_INPUT="" GITHUB_EVENT_BEFORE=<before-sha> GITHUB_SHA=<after-sha> node discover-productions.js
 *
 * Usage (workflow_dispatch):
 *   SEQUENCE_INPUT="productions/<slug>/sequence.sequence.json" GITHUB_EVENT_BEFORE="" GITHUB_SHA=<sha> node discover-productions.js
 */

const fs = require("fs");
const { execSync } = require("child_process");

const sequenceInput = process.env.SEQUENCE_INPUT || "";
const before = process.env.GITHUB_EVENT_BEFORE || "";
const after = process.env.GITHUB_SHA || "";

function run(cmd) {
  return execSync(cmd, { encoding: "utf8" }).trim();
}

function runOrEmpty(cmd) {
  try {
    return execSync(cmd, { encoding: "utf8" }).trim();
  } catch (e) {
    return "";
  }
}

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

// ── workflow_dispatch: validate the provided sequence path ──────────────────
if (sequenceInput) {
  const m = sequenceInput.match(/^productions\/([^/]+)\/sequence\.sequence\.json$/);
  if (!m) {
    fail(
      `sequence path must be under productions/<slug>/sequence.sequence.json, got: ${sequenceInput}`
    );
  }
  if (!fs.existsSync(sequenceInput)) {
    fail(`sequence file not found: ${sequenceInput}`);
  }
  const slug = m[1];
  console.log(
    JSON.stringify({
      count: 1,
      productions: [{ slug, sequence: sequenceInput }],
    })
  );
  process.exit(0);
}

// ── push event: detect changed render-relevant production files ─────────────
let resolveBefore = before;

if (/^0{40}$/.test(before)) {
  // New branch or no previous commit: try merge-base with main
  const mergeBase = run("git merge-base main HEAD 2>/dev/null || echo ''");
  if (mergeBase) {
    resolveBefore = mergeBase;
  } else {
    // No main branch: compare against empty tree
    resolveBefore = "4b825dc642cb6eb9a060e54bf8d69288fbee4904";
  }
}

let diffOutput;
try {
  diffOutput = run(`git diff --name-only ${resolveBefore} ${after}`);
} catch (e) {
  fail(`git diff failed between ${resolveBefore} and ${after}: ${e.message}`);
}

if (!diffOutput) {
  console.log(JSON.stringify({ count: 0, productions: [] }));
  process.exit(0);
}

// Render-relevant file patterns under productions/<slug>/
const renderRelevantPatterns = [
  /^productions\/([^/]+)\/narration\.txt$/,
  /^productions\/([^/]+)\/build\.ts$/,
  /^productions\/([^/]+)\/characters\/.*\.toon\.json$/,
  /^productions\/([^/]+)\/.*\.scene\.json$/,
  /^productions\/([^/]+)\/sequence\.sequence\.json$/,
  /^productions\/([^/]+)\/BEAT-LEDGER\.md$/,
  /^productions\/([^/]+)\/PRODUCTION-README\.md$/,
  /^productions\/([^/]+)\/frames\/.*\.svg$/,
];

const productionSlugs = new Set();

for (const file of diffOutput.split("\n")) {
  if (!file) continue;
  for (const pattern of renderRelevantPatterns) {
    const m = file.match(pattern);
    if (m) {
      productionSlugs.add(m[1]);
      break;
    }
  }
}

const productions = Array.from(productionSlugs).map((slug) => {
  const sequence = `productions/${slug}/sequence.sequence.json`;
  // Validate that the production has a sequence file
  if (!fs.existsSync(sequence)) {
    fail(
      `production '${slug}' has changes but no sequence file: ${sequence}`
    );
  }
  return { slug, sequence };
});

console.log(
  JSON.stringify({
    count: productions.length,
    productions,
  })
);