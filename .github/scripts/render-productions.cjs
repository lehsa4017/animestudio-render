#!/usr/bin/env node
/**
 * render-productions.cjs
 *
 * Reads the discovery JSON, renders each affected production using the official
 * animeStudio `toon video` command, verifies each MP4 with ffprobe, and writes
 * QA reports. Outputs a JSON manifest of all rendered outputs to stdout:
 *
 *   {
10:  *     "productions": [
11:  *       {
12:  *         "slug": "...",
13:  *         "sequence": "productions/.../sequence.sequence.json",
14:  *         "output": "output/.../final.mp4",
15:  *         "ffprobeJson": "output/.../ffprobe-report.json",
16:  *         "ffprobeReport": "output/.../ffprobe-report.txt",
17:  *         "validationReport": "output/.../validation-report.txt",
18:  *         "duration": 72.08,
19:  *         "codec": "h264",
20:  *         "resolution": "1280x720",
21:  *         "fps": "24/1",
22:  *         "fileSize": 8368204
23:  *       }
24:  *     ]
25:  *   }
26:  */

const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const DISCOVERY_PATH = ".github/outputs/discovery.json";

function run(cmdArray) {
  const result = spawnSync(cmdArray[0], cmdArray.slice(1), {
    encoding: "utf8",
  });
  if (result.status !== 0) {
    const err = new Error(
      `command failed: ${cmdArray.join(" ")}\nstdout: ${result.stdout}\nstderr: ${result.stderr}`
    );
    err.stdout = result.stdout;
    err.stderr = result.stderr;
    err.status = result.status;
    throw err;
  }
  return result.stdout;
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
    run(["./node_modules/.bin/toon", "validate", sequence]);
  } catch (e) {
    fail(`[${slug}] toon validate failed: ${e.stdout}\n${e.stderr}`);
  }
  console.error(`  Validation passed.`);

  // ── Save validation results ─────────────────────────────────────────
  const validationPath = path.join(reportDir, "validation-report.txt");
  try {
    const validationResult = spawnSync(
      "./node_modules/.bin/toon",
      ["validate", sequence, "2>&1"],
      { encoding: "utf8", shell: true }
    );
    fs.writeFileSync(
      validationPath,
      validationResult.stdout || "Validation output capture failed.\n"
    );
  } catch (e) {
    // Non-fatal; validation already passed above
    fs.writeFileSync(validationPath, "Validation output capture failed.\n");
  }

  // ── Render video ────────────────────────────────────────────────────
  console.error(`Rendering video: ${output}`);
  try {
    run(["./node_modules/.bin/toon", "video", sequence, "-o", output]);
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
    ffprobeJson = run([
      "ffprobe",
      "-v",
      "error",
      "-print_format",
      "json",
      "-show_streams",
      "-show_format",
      output,
    ]);
  } catch (e) {
    fail(`[${slug}] ffprobe failed: ${e.stderr}`);
  }

  let probe;
  try {
    probe = JSON.parse(ffprobeJson);
  } catch (e) {
    fail(`[${slug}] ffprobe output is not valid JSON: ${e.message}`);
  }

  const videoStreams = probe.streams.filter((s) => s.codec_type === "video");
  const audioStreams = probe.streams.filter((s) => s.codec_type === "audio");

  // Exactly one video stream
  if (videoStreams.length !== 1) {
    fail(
      `[${slug}] expected exactly 1 video stream, found ${videoStreams.length}`
    );
  }

  const videoStream = videoStreams[0];

  // Validate codec
  if (videoStream.codec_name !== "h264") {
    fail(
      `[${slug}] video codec is '${videoStream.codec_name}', expected 'h264'`
    );
  }

  // Validate resolution
  if (videoStream.width !== 1280 || videoStream.height !== 720) {
    fail(
      `[${slug}] resolution is ${videoStream.width}x${videoStream.height}, expected 1280x720`
    );
  }

  // Validate frame rate (accept both r_frame_rate and avg_frame_rate as "24/1")
  const rFps = videoStream.r_frame_rate;
  const avgFps = videoStream.avg_frame_rate;
  if (rFps !== "24/1" && avgFps !== "24/1") {
    fail(
      `[${slug}] frame rate is r_frame_rate=${rFps}, avg_frame_rate=${avgFps}, expected 24/1`
    );
  }

  // Validate no audio streams
  if (audioStreams.length > 0) {
    fail(
      `[${slug}] MP4 contains ${audioStreams.length} audio stream(s), expected 0`
    );
  }

  // Validate duration
  const durationStr = probe.format.duration;
  if (!durationStr) {
    fail(`[${slug}] ffprobe could not read duration`);
  }
  const duration = parseFloat(durationStr);
  if (!duration || duration <= 0 || !isFinite(duration)) {
    fail(`[${slug}] invalid duration '${durationStr}'`);
  }

  // Container must be MP4
  const formatName = probe.format.format_name || "";
  if (!formatName.includes("mp4") && !formatName.includes("mov")) {
    fail(
      `[${slug}] container format is '${formatName}', expected MP4`
    );
  }

  // Copy MP4 to repository root for easy artifact upload
  const rootCopy = `${slug}-final.mp4`;
  fs.copyFileSync(output, rootCopy);
  console.error(`  Copied MP4 to: ${rootCopy}`);

  console.error(`  FFprobe verification passed:`);
  console.error(`    codec: ${videoStream.codec_name}`);
  console.error(`    resolution: ${videoStream.width}x${videoStream.height}`);
  console.error(`    fps: ${rFps} (avg: ${avgFps})`);
  console.error(`    duration: ${duration}`);
  console.error(`    audio streams: ${audioStreams.length}`);
  console.error(`    file size: ${fileSize} bytes`);

  // ── Write FFprobe JSON report ───────────────────────────────────────
  const ffprobeJsonPath = path.join(reportDir, "ffprobe-report.json");
  fs.writeFileSync(ffprobeJsonPath, ffprobeJson);

  // ── Write human-readable FFprobe report ─────────────────────────────
  const ffprobeReportPath = path.join(reportDir, "ffprobe-report.txt");
  const reportText = `ffprobe verification report for ${output}
====================================
Codec: ${videoStream.codec_name}
Resolution: ${videoStream.width}x${videoStream.height}
Frame rate: ${rFps} (avg: ${avgFps})
Duration: ${duration} seconds
Audio streams: ${audioStreams.length} (silent)
Container: ${formatName}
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
    codec: videoStream.codec_name,
    resolution: `${videoStream.width}x${videoStream.height}`,
    fps: rFps,
    fileSize,
  });

  console.error(`Completed production: ${slug}\n`);
}

console.log(JSON.stringify({ productions: results }, null, 2));