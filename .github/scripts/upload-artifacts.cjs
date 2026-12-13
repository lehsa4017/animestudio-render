#!/usr/bin/env node
/**
 * upload-artifacts.js
 *
 * Uploads all rendered production artifacts to GitHub Actions using the
 * REST API (artifact create + upload). Requires GITHUB_TOKEN to be set.
 *
 * Reads the render manifest from stdin (JSON):
 *
 *   { "productions": [ { "slug": "...", "output": "...", "ffprobeJson": "...", ... } ] }
 *
 * For each production, uploads:
 *   - <slug>-render: the final MP4
 *   - <slug>-ffprobe: the ffprobe JSON report
 *   - <slug>-ffprobe-txt: the human-readable ffprobe report
 *   - <slug>-validation: the toon validate report
 *   - <slug>-ledger: BEAT-LEDGER.md (if it exists)
 *   - <slug>-frames: the frames directory (if it exists)
 */

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
if (!GITHUB_TOKEN) {
  console.error("error: GITHUB_TOKEN is not set");
  process.exit(1);
}

const GITHUB_REPOSITORY = process.env.GITHUB_REPOSITORY;
if (!GITHUB_REPOSITORY) {
  console.error("error: GITHUB_REPOSITORY is not set");
  process.exit(1);
}

const RUN_ID = process.env.GITHUB_RUN_ID || "unknown";

const MANIFEST_PATH = ".github/outputs/render-manifest.json";

function run(cmd) {
  return execSync(cmd, { encoding: "utf8" });
}

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Read render manifest
let manifest;
try {
  manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
} catch (e) {
  fail(`cannot read render manifest ${MANIFEST_PATH}: ${e.message}`);
}

const { productions } = manifest;

if (!productions || productions.length === 0) {
  console.log("No productions to upload.");
  process.exit(0);
}

const BASE_URL = `https://api.github.com/repos/${GITHUB_REPOSITORY}/actions/artifacts`;

function apiCall(method, url, body = null, headers = {}) {
  const args = [
    "-s",
    "-X",
    method,
    "-H",
    `Authorization: Bearer ${GITHUB_TOKEN}`,
    "-H",
    "Accept: application/vnd.github+json",
    "-H",
    "X-GitHub-Api-Version: 2022-11-28",
  ];
  for (const [k, v] of Object.entries(headers)) {
    args.push("-H", `${k}: ${v}`);
  }
  if (body) {
    args.push("-d", body);
  }
  args.push(url);
  try {
    return run(`curl ${args.join(" ")}`);
  } catch (e) {
    fail(`API call ${method} ${url} failed: ${e.message}`);
  }
}

function createArtifact(name, size) {
  const body = JSON.stringify({ name, size });
  const response = apiCall("POST", `${BASE_URL}`, body);
  let parsed;
  try {
    parsed = JSON.parse(response);
  } catch (e) {
    fail(`failed to parse artifact creation response: ${response}`);
  }
  if (parsed.url) {
    return parsed.url;
  }
  fail(`artifact creation failed: ${response}`);
}

function uploadFile(uploadUrl, filePath) {
  const fileSize = fs.statSync(filePath).size;
  const content = fs.readFileSync(filePath);
  // Write to temp file for curl --data-binary
  const tmpFile = `/tmp/gh-artifact-${Date.now()}`;
  fs.writeFileSync(tmpFile, content);
  try {
    run(
      `curl -s -X PUT "${uploadUrl}" ` +
        `-H "Authorization: Bearer ${GITHUB_TOKEN}" ` +
        `-H "Content-Length: ${fileSize}" ` +
        `--data-binary @"${tmpFile}"`
    );
  } catch (e) {
    fail(`file upload failed for ${filePath}: ${e.message}`);
  } finally {
    try {
      fs.unlinkSync(tmpFile);
    } catch (e) {
      // ignore
    }
  }
}

for (const { slug, output, ffprobeJson, ffprobeReport, validationReport } of productions) {
  console.log(`\nUploading artifacts for production: ${slug}`);

  // ── MP4 ─────────────────────────────────────────────────────────────
  const mp4Size = fs.statSync(output).size;
  const mp4UploadUrl = createArtifact(`${slug}-render`, mp4Size);
  uploadFile(mp4UploadUrl, output);
  console.log(`  Uploaded ${slug}-render (${mp4Size} bytes)`);

  // ── FFprobe JSON ────────────────────────────────────────────────────
  const jsonSize = fs.statSync(ffprobeJson).size;
  const jsonUploadUrl = createArtifact(`${slug}-ffprobe`, jsonSize);
  uploadFile(jsonUploadUrl, ffprobeJson);
  console.log(`  Uploaded ${slug}-ffprobe (${jsonSize} bytes)`);

  // ── FFprobe text ────────────────────────────────────────────────────
  const txtSize = fs.statSync(ffprobeReport).size;
  const txtUploadUrl = createArtifact(`${slug}-ffprobe-txt`, txtSize);
  uploadFile(txtUploadUrl, ffprobeReport);
  console.log(`  Uploaded ${slug}-ffprobe-txt (${txtSize} bytes)`);

  // ── Validation report ───────────────────────────────────────────────
  const valSize = fs.statSync(validationReport).size;
  const valUploadUrl = createArtifact(`${slug}-validation`, valSize);
  uploadFile(valUploadUrl, validationReport);
  console.log(`  Uploaded ${slug}-validation (${valSize} bytes)`);

  // ── Beat ledger ─────────────────────────────────────────────────────
  const ledgerPath = `productions/${slug}/BEAT-LEDGER.md`;
  if (fs.existsSync(ledgerPath)) {
    const ledgerSize = fs.statSync(ledgerPath).size;
    const ledgerUploadUrl = createArtifact(`${slug}-ledger`, ledgerSize);
    uploadFile(ledgerUploadUrl, ledgerPath);
    console.log(`  Uploaded ${slug}-ledger (${ledgerSize} bytes)`);
  }

  // ── QA frames ───────────────────────────────────────────────────────
  const framesDir = `productions/${slug}/frames`;
  if (fs.existsSync(framesDir)) {
    // Zip the frames directory
    const zipPath = `/tmp/${slug}-frames-${Date.now()}.zip`;
    try {
      run(`cd productions/${slug} && zip -r "${zipPath}" frames/`);
    } catch (e) {
      console.log(`  Warning: could not zip frames directory: ${e.message}`);
      continue;
    }
    const zipSize = fs.statSync(zipPath).size;
    const zipUploadUrl = createArtifact(`${slug}-frames`, zipSize);
    uploadFile(zipUploadUrl, zipPath);
    console.log(`  Uploaded ${slug}-frames (${zipSize} bytes)`);
    try {
      fs.unlinkSync(zipPath);
    } catch (e) {
      // ignore
    }
  }
}

console.log(`\nAll artifacts uploaded for ${productions.length} production(s).`);