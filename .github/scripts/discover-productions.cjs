#!/usr/bin/env node
/**
 * discover-productions.cjs
 *
 * Discovers which animeStudio productions are affected by a push or manually
 * specified for a workflow_dispatch. Outputs a JSON object to stdout:
 *
 *   { "count": N, "productions": [ { "slug": "...", "sequence": "productions/.../sequence.sequence.json" }, ... ] }
 *
 * Usage (push event):
 *   SEQUENCE_INPUT="" GITHUB_EVENT_BEFORE=<before-sha> GITHUB_SHA=<after-sha> node discover-productions.cjs
 *
 * Usage (workflow_dispatch):
 *   SEQUENCE_INPUT="productions/<slug>/sequence.sequence.json" GITHUB_EVENT_BEFORE="" GITHUB_SHA=<sha> node discover-productions.cjs
 */

const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const sequenceInput = process.env.SEQUENCE_INPUT || "";
const before = process.env.GITHUB_EVENT_BEFORE || "";
const after = process.env.GITHUB_SHA || "";

// ── Helpers ──────────────────────────────────────────────────────────────────

function runGit(...args) {
  const result = spawnSync("git", args, { encoding: "utf8" });
  if (result.status !== 0) {
    const stderr = result.stderr || "";
    throw new Error(`git ${args.join(" ")} failed: ${stderr.trim()}`);
  }
  return result.stdout.trim();
}

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Slug validation: lowercase kebab-case only
const SLUG_RE = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/;
function validateSlug(slug) {
  if (!SLUG_RE.test(slug)) {
    fail(`invalid slug '${slug}': must be lowercase kebab-case (e.g., 'my-story')`);
  }
}

// ── workflow_dispatch: validate the provided sequence path ──────────────────
if (sequenceInput) {
  const m = sequenceInput.match(/^productions\/([^/]+)\/sequence\.sequence\.json$/);
  if (!m) {
    fail(
      `sequence path must be under productions/<slug>/sequence.sequence.json, got: ${sequenceInput}`
    );
  }
  const slug = m[1];
  validateSlug(slug);

  // Resolve to an absolute path to prevent symlink escapes
  const absPath = path.resolve(sequenceInput);
  const repoRoot = path.resolve(".");
  const relative = path.relative(repoRoot, absPath);
  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    fail(`sequence path escapes repository root: ${sequenceInput}`);
  }
  if (!fs.existsSync(sequenceInput)) {
    fail(`sequence file not found: ${sequenceInput}`);
  }
  // Verify it's valid JSON
  try {
    JSON.parse(fs.readFileSync(sequenceInput, "utf8"));
  } catch (e) {
    fail(`sequence file is not valid JSON: ${sequenceInput}: ${e.message}`);
  }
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
  try {
    const mergeBase = runGit("merge-base", "main", "HEAD").trim();
    if (mergeBase) {
      resolveBefore = mergeBase;
    } else {
      // No main branch: compare against empty tree
      resolveBefore = "4b825dc642cb6eb9a060e54bf8d69288fbee4904";
    }
  } catch (e) {
    // No merge-base possible (orphan branch); use empty tree
    resolveBefore = "4b825dc642cb6eb9a060e54bf8d69288fbee4904";
  }
}

let diffOutput;
try {
  diffOutput = runGit("diff", "--name-only", resolveBefore, after);
} catch (e) {
  fail(`git diff failed between ${resolveBefore} and ${after}: ${e.message}`);
}

if (!diffOutput) {
  console.log(JSON.stringify({ count: 0, productions: [] }));
  process.exit(0);
}

// Render-relevant file patterns under productions/<slug>/
// Matches any file inside productions/<slug>/ except node_modules and output/
const renderRelevantPatterns = [
  /^productions\/([^/]+)\/.*\.ts$/,
  /^productions\/([^/]+)\/.*\.js$/,
  /^productions\/([^/]+)\/.*\.json$/,
  /^productions\/([^/]+)\/.*\.md$/,
  /^productions\/([^/]+)\/.*\.svg$/,
  /^productions\/([^/]+)\/.*\.png$/,
  /^productions\/([^/]+)\/.*\.jpg$/,
  /^productions\/([^/]+)\/.*\.jpeg$/,
  /^productions\/([^/]+)\/.*\.webp$/,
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

const productions = [];

for (const slug of Array.from(productionSlugs).sort()) {
  validateSlug(slug);
  const sequence = `productions/${slug}/sequence.sequence.json`;
  // Validate that the production has a sequence file
  if (!fs.existsSync(sequence)) {
    fail(
      `production '${slug}' has changes but no sequence file: ${sequence}`
    );
  }
  // Validate sequence JSON is parseable
  try {
    JSON.parse(fs.readFileSync(sequence, "utf8"));
  } catch (e) {
    fail(
      `production '${slug}' sequence file is not valid JSON: ${sequence}: ${e.message}`
    );
  }
  productions.push({ slug, sequence });
}

console.log(
  JSON.stringify({
    count: productions.length,
    productions,
  })
);