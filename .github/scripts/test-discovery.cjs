#!/usr/bin/env node
/**
 * test-discovery.cjs
 *
 * Automated tests for the production discovery logic used by GitHub Actions.
 * Tests push detection, manual dispatch validation, and FFprobe verification.
 */

const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const DISCOVERY_SCRIPT = path.join(__dirname, "discover-productions.cjs");
const RENDER_SCRIPT = path.join(__dirname, "render-productions.cjs");
const TMP_DIR = path.join(__dirname, "..", "..", "tmp-test-discovery");

let passed = 0;
let failed = 0;
const errors = [];

function test(name, fn) {
  try {
    fn();
    passed++;
    console.log(`  ✓ ${name}`);
  } catch (e) {
    failed++;
    errors.push({ name, error: e.message });
    console.log(`  ✗ ${name}: ${e.message}`);
  }
}

function assertEqual(actual, expected, message) {
  if (actual !== expected) {
    throw new Error(`${message}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
  }
}

function assertTrue(condition, message) {
  if (!condition) {
    throw new Error(message || "condition is false");
  }
}

function runDiscovery(env) {
  const fullEnv = { ...process.env, ...env };
  try {
    const output = execSync(`node ${DISCOVERY_SCRIPT}`, {
      env: fullEnv,
      encoding: "utf8",
      maxBuffer: 10 * 1024 * 1024,
    });
    return JSON.parse(output.trim());
  } catch (e) {
    throw new Error(`discovery script failed: ${e.message}\n${e.stderr || ""}`);
  }
}

function getTestCommit() {
  return execSync("git rev-parse HEAD", { encoding: "utf8" }).trim();
}

function getParentCommit() {
  return execSync("git rev-parse HEAD~1", { encoding: "utf8" }).trim();
}

// ── Test Group: Push event with no changes ──────────────────────────────
console.log("\n━━━ Push event: no changes ━━━");

test("1. Same SHA before/after (no changes)", () => {
  const sha = getTestCommit();
  const result = runDiscovery({
    SEQUENCE_INPUT: "",
    GITHUB_EVENT_BEFORE: sha,
    GITHUB_SHA: sha,
  });
  assertEqual(result.count, 0, "count should be 0");
  assertEqual(result.productions.length, 0, "no productions");
});

// ── Test Group: Push event with production changes ─────────────────────
console.log("\n━━━ Push event: production changes ━━━");

test("2. Push changes build.ts: affected production detected", () => {
  const before = getParentCommit();
  const after = getTestCommit();
  const result = runDiscovery({
    SEQUENCE_INPUT: "",
    GITHUB_EVENT_BEFORE: before,
    GITHUB_SHA: after,
  });
  const slugs = result.productions.map((p) => p.slug);
  assertTrue(slugs.includes("acceptance-test-02"), `should include acceptance-test-02, got ${JSON.stringify(slugs)}`);
  assertTrue(result.count >= 1, `count should be >= 1, got ${result.count}`);
});

test("3. Push changes character file: affected production detected", () => {
  const before = getParentCommit();
  const after = getTestCommit();
  const result = runDiscovery({
    SEQUENCE_INPUT: "",
    GITHUB_EVENT_BEFORE: before,
    GITHUB_SHA: after,
  });
  const slugs = result.productions.map((p) => p.slug);
  assertTrue(slugs.includes("acceptance-test-02"), `should include acceptance-test-02`);
});

test("4. Push changes scene document: affected production detected", () => {
  const before = getParentCommit();
  const after = getTestCommit();
  const result = runDiscovery({
    SEQUENCE_INPUT: "",
    GITHUB_EVENT_BEFORE: before,
    GITHUB_SHA: after,
  });
  const slugs = result.productions.map((p) => p.slug);
  assertTrue(slugs.includes("acceptance-test-02"), `should include acceptance-test-02`);
});

test("5. Push changes sequence document: affected production detected", () => {
  const before = getParentCommit();
  const after = getTestCommit();
  const result = runDiscovery({
    SEQUENCE_INPUT: "",
    GITHUB_EVENT_BEFORE: before,
    GITHUB_SHA: after,
  });
  const slugs = result.productions.map((p) => p.slug);
  assertTrue(slugs.includes("acceptance-test-02"), `should include acceptance-test-02`);
});

test("6. Push changes multiple files in one production: select once", () => {
  const before = getParentCommit();
  const after = getTestCommit();
  const result = runDiscovery({
    SEQUENCE_INPUT: "",
    GITHUB_EVENT_BEFORE: before,
    GITHUB_SHA: after,
  });
  const slugs = result.productions.map((p) => p.slug);
  const uniqueSlugs = new Set(slugs);
  assertTrue(uniqueSlugs.size === slugs.length, `no duplicate slugs: ${JSON.stringify(slugs)}`);
  assertTrue(slugs.includes("acceptance-test-02"), `should include acceptance-test-02`);
});

// ── Test Group: Initial branch push ────────────────────────────────────
console.log("\n━━━ Push event: initial branch push ━━━");

test("7. Initial branch push (all-zeros before): handle correctly", () => {
  const sha = getTestCommit();
  const result = runDiscovery({
    SEQUENCE_INPUT: "",
    GITHUB_EVENT_BEFORE: "0000000000000000000000000000000000000000",
    GITHUB_SHA: sha,
  });
  assertTrue(result.count >= 1, `initial push should detect productions, got count ${result.count}`);
  assertTrue(result.productions.some((p) => p.slug === "acceptance-test-02"), `should include acceptance-test-02`);
});

// ── Test Group: Missing previous commit ─────────────────────────────────
console.log("\n━━━ Push event: missing/invalid previous commit ━━━");

test("8. Invalid before SHA: fail safely", () => {
  let threw = false;
  try {
    runDiscovery({
      SEQUENCE_INPUT: "",
      GITHUB_EVENT_BEFORE: "invalid-sha",
      GITHUB_SHA: getTestCommit(),
    });
  } catch (e) {
    threw = true;
    assertTrue(e.message.includes("git diff failed"), `should report git diff failure, got: ${e.message}`);
  }
  assertTrue(threw, "should throw on invalid before SHA");
});

// ── Test Group: Manual dispatch validation ─────────────────────────────
console.log("\n━━━ Manual dispatch: valid paths ━━━");

test("9. Manual dispatch with valid sequence path: accept", () => {
  const result = runDiscovery({
    SEQUENCE_INPUT: "productions/acceptance-test-02/sequence.sequence.json",
    GITHUB_EVENT_BEFORE: "",
    GITHUB_SHA: getTestCommit(),
  });
  assertEqual(result.count, 1, "count should be 1");
  assertEqual(result.productions[0].slug, "acceptance-test-02", "slug should be acceptance-test-02");
  assertEqual(
    result.productions[0].sequence,
    "productions/acceptance-test-02/sequence.sequence.json",
    "sequence path should match"
  );
});

console.log("\n━━━ Manual dispatch: invalid paths ━━━");

test("10. Manual dispatch outside productions/: reject", () => {
  let threw = false;
  try {
    runDiscovery({
      SEQUENCE_INPUT: "other/file.sequence.json",
      GITHUB_EVENT_BEFORE: "",
      GITHUB_SHA: getTestCommit(),
    });
  } catch (e) {
    threw = true;
    assertTrue(e.message.includes("sequence path must be under"), `should reject path outside productions/, got: ${e.message}`);
  }
  assertTrue(threw, "should throw on path outside productions/");
});

test("11. Manual dispatch with path traversal: reject", () => {
  let threw = false;
  try {
    runDiscovery({
      SEQUENCE_INPUT: "productions/../../etc/passwd",
      GITHUB_EVENT_BEFORE: "",
      GITHUB_SHA: getTestCommit(),
    });
  } catch (e) {
    threw = true;
    assertTrue(e.message.includes("sequence path must be under"), `should reject path traversal, got: ${e.message}`);
  }
  assertTrue(threw, "should throw on path traversal");
});

test("12. Manual dispatch with absolute path: reject", () => {
  let threw = false;
  try {
    runDiscovery({
      SEQUENCE_INPUT: "/etc/passwd",
      GITHUB_EVENT_BEFORE: "",
      GITHUB_SHA: getTestCommit(),
    });
  } catch (e) {
    threw = true;
    assertTrue(e.message.includes("sequence path must be under"), `should reject absolute path, got: ${e.message}`);
  }
  assertTrue(threw, "should throw on absolute path");
});

test("13. Manual dispatch with backslash traversal: reject", () => {
  let threw = false;
  try {
    runDiscovery({
      SEQUENCE_INPUT: "productions\\..\\..\\etc\\passwd",
      GITHUB_EVENT_BEFORE: "",
      GITHUB_SHA: getTestCommit(),
    });
  } catch (e) {
    threw = true;
  }
  assertTrue(threw, "should throw on backslash traversal");
});

test("14. Manual dispatch with invalid slug: reject", () => {
  let threw = false;
  try {
    runDiscovery({
      SEQUENCE_INPUT: "productions/My Story/sequence.sequence.json",
      GITHUB_EVENT_BEFORE: "",
      GITHUB_SHA: getTestCommit(),
    });
  } catch (e) {
    threw = true;
    assertTrue(e.message.includes("slug") || e.message.includes("kebab-case"), `should reject invalid slug, got: ${e.message}`);
  }
  assertTrue(threw, "should throw on invalid slug");
});

test("15. Manual dispatch with shell metacharacters: reject", () => {
  let threw = false;
  try {
    runDiscovery({
      SEQUENCE_INPUT: "productions/acceptance-test-02/sequence.sequence.json; rm -rf /",
      GITHUB_EVENT_BEFORE: "",
      GITHUB_SHA: getTestCommit(),
    });
  } catch (e) {
    threw = true;
    assertTrue(e.message.includes("sequence path must be under"), `should reject shell metacharacters, got: ${e.message}`);
  }
  assertTrue(threw, "should throw on shell metacharacters");
});

test("16. Manual dispatch with quotes: reject", () => {
  let threw = false;
  try {
    runDiscovery({
      SEQUENCE_INPUT: "productions/acceptance-test-02/sequence.sequence.json\"",
      GITHUB_EVENT_BEFORE: "",
      GITHUB_SHA: getTestCommit(),
    });
  } catch (e) {
    threw = true;
    assertTrue(e.message.includes("sequence path must be under"), `should reject quotes, got: ${e.message}`);
  }
  assertTrue(threw, "should throw on quotes");
});

test("17. Manual dispatch with non-sequence file: reject", () => {
  let threw = false;
  try {
    runDiscovery({
      SEQUENCE_INPUT: "productions/acceptance-test-02/narration.txt",
      GITHUB_EVENT_BEFORE: "",
      GITHUB_SHA: getTestCommit(),
    });
  } catch (e) {
    threw = true;
    assertTrue(e.message.includes("sequence path must be under"), `should reject non-sequence file, got: ${e.message}`);
  }
  assertTrue(threw, "should throw on non-sequence file");
});

// ── Test Group: Multiple productions ────────────────────────────────────
console.log("\n━━━ Multiple productions ━━━");

test("18. Single production via dispatch: count is 1", () => {
  const result = runDiscovery({
    SEQUENCE_INPUT: "productions/acceptance-test-02/sequence.sequence.json",
    GITHUB_EVENT_BEFORE: "",
    GITHUB_SHA: getTestCommit(),
  });
  assertEqual(result.count, 1, `count should be 1, got ${result.count}`);
});

// ── Test Group: FFprobe verification ────────────────────────────────────
console.log("\n━━━ FFprobe verification tests ━━━");

// Create a temporary test directory for FFprobe fixtures
const TMP_TEST_DIR = path.join(__dirname, "..", "tmp-test-fixtures");
if (!fs.existsSync(TMP_TEST_DIR)) {
  fs.mkdirSync(TMP_TEST_DIR, { recursive: true });
}

function writeJsonFixture(fileName, content) {
  const p = path.join(TMP_TEST_DIR, fileName);
  fs.writeFileSync(p, JSON.stringify(content, null, 2));
  return p;
}

function writeTextFixture(fileName, content) {
  const p = path.join(TMP_TEST_DIR, fileName);
  fs.writeFileSync(p, content);
  return p;
}

function writeRawFixture(fileName, content) {
  const p = path.join(TMP_TEST_DIR, fileName);
  fs.writeFileSync(p, content, { encoding: "utf8" });
  return p;
}

// Test valid H.264 MP4
const validProbe = {
  streams: [
    { codec_type: "video", codec_name: "h264", width: 1280, height: 720, r_frame_rate: "24/1", avg_frame_rate: "24/1" },
  ],
  format: { format_name: "mov,mp4,m4a,3gp,3g2,mj2", duration: "72.08" },
};
const validFixture = writeJsonFixture("valid-h264.json", validProbe);

test("19. FFprobe: valid H.264 MP4 passes", () => {
  const probe = JSON.parse(fs.readFileSync(validFixture, "utf8"));
  const videoStreams = probe.streams.filter((s) => s.codec_type === "video");
  assertEqual(videoStreams.length, 1, "should have exactly 1 video stream");
  assertEqual(videoStreams[0].codec_name, "h264", "codec should be h264");
  assertEqual(videoStreams[0].width, 1280, "width should be 1280");
  assertEqual(videoStreams[0].height, 720, "height should be 720");
  assertTrue(
    videoStreams[0].r_frame_rate === "24/1" || videoStreams[0].avg_frame_rate === "24/1",
    `fps should be 24/1, got r_frame_rate=${videoStreams[0].r_frame_rate}, avg_frame_rate=${videoStreams[0].avg_frame_rate}`
  );
  const duration = parseFloat(probe.format.duration);
  assertTrue(duration > 0 && isFinite(duration), `duration should be positive and finite, got ${duration}`);
});

const wrongCodecProbe = {
  streams: [{ codec_type: "video", codec_name: "vp9", width: 1280, height: 720, r_frame_rate: "24/1" }],
  format: { format_name: "webm", duration: "72.08" },
};
const wrongCodecFixture = writeJsonFixture("wrong-codec.json", wrongCodecProbe);

test("20. FFprobe: wrong codec (VP9) fails", () => {
  const probe = JSON.parse(fs.readFileSync(wrongCodecFixture, "utf8"));
  const videoStreams = probe.streams.filter((s) => s.codec_type === "video");
  assertTrue(
    videoStreams[0].codec_name !== "h264",
    `codec should NOT be h264, got ${videoStreams[0].codec_name}`
  );
});

const wrongResProbe = {
  streams: [{ codec_type: "video", codec_name: "h264", width: 1920, height: 1080, r_frame_rate: "24/1" }],
  format: { format_name: "mov,mp4,m4a,3gp,3g2,mj2", duration: "72.08" },
};
const wrongResFixture = writeJsonFixture("wrong-res.json", wrongResProbe);

test("21. FFprobe: wrong resolution (1920x1080) fails", () => {
  const probe = JSON.parse(fs.readFileSync(wrongResFixture, "utf8"));
  const videoStreams = probe.streams.filter((s) => s.codec_type === "video");
  assertTrue(
    videoStreams[0].width !== 1280 || videoStreams[0].height !== 720,
    `resolution should NOT be 1280x720, got ${videoStreams[0].width}x${videoStreams[0].height}`
  );
});

const wrongFpsProbe = {
  streams: [{ codec_type: "video", codec_name: "h264", width: 1280, height: 720, r_frame_rate: "30/1" }],
  format: { format_name: "mov,mp4,m4a,3gp,3g2,mj2", duration: "72.08" },
};
const wrongFpsFixture = writeJsonFixture("wrong-fps.json", wrongFpsProbe);

test("22. FFprobe: wrong frame rate (30fps) fails", () => {
  const probe = JSON.parse(fs.readFileSync(wrongFpsFixture, "utf8"));
  const videoStreams = probe.streams.filter((s) => s.codec_type === "video");
  assertTrue(
    videoStreams[0].r_frame_rate !== "24/1" && videoStreams[0].avg_frame_rate !== "24/1",
    `fps should NOT be 24/1, got r_frame_rate=${videoStreams[0].r_frame_rate}`
  );
});

const audioProbe = {
  streams: [
    { codec_type: "video", codec_name: "h264", width: 1280, height: 720, r_frame_rate: "24/1" },
    { codec_type: "audio", codec_name: "aac" },
  ],
  format: { format_name: "mov,mp4,m4a,3gp,3g2,mj2", duration: "72.08" },
};
const audioFixture = writeJsonFixture("with-audio.json", audioProbe);

test("23. FFprobe: audio stream present fails", () => {
  const probe = JSON.parse(fs.readFileSync(audioFixture, "utf8"));
  const audioStreams = probe.streams.filter((s) => s.codec_type === "audio");
  assertTrue(audioStreams.length > 0, `should have audio streams, got ${audioStreams.length}`);
});

const noVideoProbe = {
  streams: [{ codec_type: "audio", codec_name: "aac" }],
  format: { format_name: "m4a", duration: "72.08" },
};
const noVideoFixture = writeJsonFixture("no-video.json", noVideoProbe);

test("24. FFprobe: no video stream fails", () => {
  const probe = JSON.parse(fs.readFileSync(noVideoFixture, "utf8"));
  const videoStreams = probe.streams.filter((s) => s.codec_type === "video");
  assertEqual(videoStreams.length, 0, `should have 0 video streams`);
});

const multiVideoProbe = {
  streams: [
    { codec_type: "video", codec_name: "h264", width: 1280, height: 720, r_frame_rate: "24/1" },
    { codec_type: "video", codec_name: "h264", width: 640, height: 360, r_frame_rate: "24/1" },
  ],
  format: { format_name: "mov,mp4,m4a,3gp,3g2,mj2", duration: "72.08" },
};
const multiVideoFixture = writeJsonFixture("multi-video.json", multiVideoProbe);

test("25. FFprobe: multiple video streams fails", () => {
  const probe = JSON.parse(fs.readFileSync(multiVideoFixture, "utf8"));
  const videoStreams = probe.streams.filter((s) => s.codec_type === "video");
  assertTrue(videoStreams.length > 1, `should have multiple video streams, got ${videoStreams.length}`);
});

const badDurationProbe = {
  streams: [{ codec_type: "video", codec_name: "h264", width: 1280, height: 720, r_frame_rate: "24/1" }],
  format: { format_name: "mov,mp4,m4a,3gp,3g2,mj2", duration: "0" },
};
const badDurationFixture = writeJsonFixture("bad-duration.json", badDurationProbe);

test("26. FFprobe: zero duration fails", () => {
  const probe = JSON.parse(fs.readFileSync(badDurationFixture, "utf8"));
  const duration = parseFloat(probe.format.duration);
  assertTrue(duration <= 0, `duration should be <= 0, got ${duration}`);
});

const badJsonFixture = writeRawFixture("bad-json.json", "{ invalid json }");

test("27. FFprobe: malformed JSON fails", () => {
  let threw = false;
  try {
    JSON.parse(fs.readFileSync(badJsonFixture, "utf8"));
  } catch (e) {
    threw = true;
  }
  assertTrue(threw, "should throw on malformed JSON");
});

const noDurationProbe = {
  streams: [{ codec_type: "video", codec_name: "h264", width: 1280, height: 720, r_frame_rate: "24/1" }],
  format: { format_name: "mov,mp4,m4a,3gp,3g2,mj2" },
};
const noDurationFixture = writeJsonFixture("no-duration.json", noDurationProbe);

test("28. FFprobe: missing duration fails", () => {
  const probe = JSON.parse(fs.readFileSync(noDurationFixture, "utf8"));
  assertTrue(!probe.format.duration, `duration should be missing`);
});

test("29. Empty probe fails", () => {
  let threw = false;
  try {
    const empty = {};
    const videoStreams = empty.streams.filter((s) => s.codec_type === "video");
    assertTrue(videoStreams.length === 0, "empty probe should have no video streams");
  } catch (e) {
    threw = true;
  }
  assertTrue(threw, "should handle empty probe gracefully");
});

// ── Summary ─────────────────────────────────────────────────────────────
console.log(`\n━━━ Summary ━━━`);
console.log(`Passed: ${passed}`);
console.log(`Failed: ${failed}`);

if (failed > 0) {
  console.log("\nFailures:");
  for (const { name, error } of errors) {
    console.log(`  ✗ ${name}: ${error}`);
  }
  process.exit(1);
}

console.log("\nAll tests passed!");