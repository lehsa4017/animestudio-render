#!/usr/bin/env node
/**
 * render-productions.js
 *
 * Reads the discovery JSON, renders each affected production using the official
 * animeStudio `toon video` command, verifies each MP4 with ffprobe, and writes
 * QA reports. Outputs a JSON manifest of all rendered outputs to stdout:
 *
 *   {
 *     "productions": [
 *       {
 *         "slug": "...",
 *         "sequence": "productions/.../sequence.sequence.json",
 *         "output": "output/.../final.mp4",
 *         "ffprobeJson": "output/.../ffprobe-report.json",
 *         "ffprobeReport": "output/.../ffprobe-report.txt",
 *         "validationReport": "output/.../validation-report.txt",
 *         "duration": 72.08,
 *         "codec": "h264",
 *         "resolution": "1280x720",
 *         "fps": "24/1",
 *         "fileSize": 8368204
 *       }
 *     ]
 *   }
 */

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const DISCOVERY_PATH = ".github/outputs/discovery.json";

function run(cmd) {
  return execSync(cmd, { encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] });
}

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Read discovery
let discovery;
try {
  discovery = JSON.parse(fs.readFileSync(DISCOVERY_PATH, "utf8"));
} catch (e) {
  fail(`cannot read discovery file ${DISCOVERY_PATH}: ${e.message}`);
}

const { productions } = discovery;

if (!productions || productions.length === 0) {
  console.error(JSON.stringify({ productions: [] }));
  process.exit(0);
}

const results = [];

for (const { slug, sequence } of productions) {
  console.error(`\n============================================`);
  console.error(`Rendering production: ${slug}`);
  console.error(`Sequence: ${sequence}`);
  console.error(`============================================\n`);

  const output = `output/${slug}/final.mp4`;
  const reportDir = `output/${slug}`;
  fs.mkdirSync(reportDir, { recursive: true });

  // ── Validate sequence ───────────────────────────────────────────────
  console.error(`Validating sequence: ${sequence}`);
  try {
    run(`./node_modules/.bin/toon validate "${sequence}"`);
  } catch (e) {
    fail(`[${slug}] toon validate failed: ${e.stdout}\n${e.stderr}`);
  }
  console.error(`  Validation passed.`);

  // ── Save validation results ─────────────────────────────────────────
  const validationPath = path.join(reportDir, "validation-report.txt");
  try {
    const validationOutput = run(`./node_modules/.bin/toon validate "${sequence}" 2>&1 || true`);
    fs.writeFileSync(validationPath, validationOutput);
  } catch (e) {
    // Non-fatal; validation already passed above
    fs.writeFileSync(validationPath, "Validation output capture failed.\n");
  }

  // ── Render video ────────────────────────────────────────────────────
  console.error(`Rendering video: ${output}`);
  try {
    run(`./node_modules/.bin/toon video "${sequence}" -o "${output}"`);
  } catch (e) {
    fail(`[${slug}] toon video failed: ${e.stdout}\n${e.stderr}`);
  }

  // ── Verify output file exists and is non-empty ──────────────────────
  if (!fs.existsSync(output)) {
    fail(`[${slug}] rendered MP4 not found: ${output}`);
  }
  const fileSize = fs.statSync(output).size;
  if (fileSize <= 0) {
    fail(`[${slug}] rendered MP4 is empty: ${output}`);
  }

  // ── Run ffprobe ─────────────────────────────────────────────────────
  console.error(`Verifying MP4: ${output}`);
  let ffprobeJson;
  try {
    ffprobeJson = run(
      `ffprobe -v error -print_format json -show_streams -show_format "${output}"`
    );
  } catch (e) {
    fail(`[${slug}] ffprobe failed: ${e.stderr}`);
  }

  let probe;
  try {
    probe = JSON.parse(ffprobeJson);
  } catch (e) {
    fail(`[${slug}] ffprobe output is not valid JSON: ${e.message}`);
  }

  const videoStream = probe.streams.find((s) => s.codec_type === "video");
  if (!videoStream) {
    fail(`[${slug}] no video stream found in MP4`);
  }

  const audioStreams = probe.streams.filter((s) => s.codec_type === "audio");
  const duration = parseFloat(probe.format.duration);
  const codec = videoStream.codec_name;
  const width = videoStream.width;
  const height = videoStream.height;
  const fps = videoStream.r_frame_rate;

  // Validate codec
  if (codec !== "h264") {
    fail(`[${slug}] video codec is '${codec}', expected 'h264'`);
  }

  // Validate resolution
  if (width !== 1280 || height !== 720) {
    fail(`[${slug}] resolution is ${width}x${height}, expected 1280x720`);
  }

  // Validate frame rate
  if (fps !== "24/1") {
    fail(`[${slug}] frame rate is ${fps}, expected 24/1`);
  }

  // Validate no audio
  if (audioStreams.length > 0) {
    fail(`[${slug}] MP4 contains ${audioStreams.length} audio stream(s), expected 0`);
  }

  // Validate duration
  if (!duration || duration <= 0 || !isFinite(duration)) {
    fail(`[${slug}] invalid duration '${duration}'`);
  }

  // Copy MP4 to repository root for easy artifact upload
  const rootCopy = `${slug}-final.mp4`;
  fs.copyFileSync(output, rootCopy);
  console.error(`  Copied MP4 to: ${rootCopy}`);

  console.error(`  FFprobe verification passed:`);
  console.error(`    codec: ${codec}`);
  console.error(`    resolution: ${width}x${height}`);
  console.error(`    fps: ${fps}`);
  console.error(`    duration: ${duration}`);
  console.error(`    audio streams: ${audioStreams.length}`);
  console.error(`    file size: ${fileSize} bytes`);

  // Copy MP4 to repository root for easy artifact upload
  const rootCopy = `${slug}-final.mp4`;
  fs.copyFileSync(output, rootCopy);

  // ── Write FFprobe JSON report ───────────────────────────────────────
  const ffprobeJsonPath = path.join(reportDir, "ffprobe-report.json");
  fs.writeFileSync(ffprobeJsonPath, ffprobeJson);

  // ── Write human-readable FFprobe report ─────────────────────────────
  const ffprobeReportPath = path.join(reportDir, "ffprobe-report.txt");
  const reportText = `ffprobe verification report for ${output}
====================================
Codec: ${codec}
Resolution: ${width}x${height}
Frame rate: ${fps}
Duration: ${duration} seconds
Audio streams: ${audioStreams.length} (silent)
Container: MP4
File size: ${fileSize} bytes
All checks passed.
`;
  fs.writeFileSync(ffprobeReportPath, reportText);

  results.push({
    slug,
    sequence,
    output,
    ffprobeJson: ffprobeJsonPath,
    ffprobeReport: ffprobeReportPath,
    validationReport: validationPath,
    duration,
    codec,
    resolution: `${width}x${height}`,
    fps,
    fileSize,
  });

  console.error(`Completed production: ${slug}\n`);
}

console.log(JSON.stringify({ productions: results }, null, 2));