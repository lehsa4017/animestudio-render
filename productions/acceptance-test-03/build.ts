/**
 * Acceptance test 03: "A missed train" — the official animeStudio Director workflow.
 *
 * Story: a young traveler misses his train at a rainy railway platform.
 *
 * Everything here is staged with the documented Director beats only:
 *   enter, walk, run (the native run beat — no post-processing of generated
 *   scenes), look, take, emotion, gesture, face, exit, camera, vehicle, fixture.
 *
 * The train is a hand-written `*.toon.json` rig (the documented path for objects
 * the kit builders cannot make, per the animestudio-characters skill's
 * custom-rig reference and FORMAT.md §2). Its `drive` clip carries a `stride`,
 * so the Director's `vehicle` beat drives it with stride-matched wheels, and
 * its `open` / `close` clips are played by the documented `fixture` beat.
 */
import { join } from "node:path";
import { writeFileSync, mkdirSync } from "node:fs";
import type { ToonDoc } from "@anime-studio/core";
import { type CartoonLook, cartoonCharacter, cartoonInfo } from "@anime-studio/kit";
import { type Kit, type Line, type Staging, check, direct } from "@anime-studio/director";

const dir = join(process.cwd(), "productions/acceptance-test-03");
const W = 1280, H = 720, GROUND = 580;

const NARRATION = `On a rainy evening, a young traveler arrives at a nearly empty railway platform. He walks in out of the rain, his step easy and unhurried. Then he notices the train waiting at the far end of the platform. He glances up at the departure display, and his eyes go wide. It is about to leave — he breaks into a run. The doors slide shut in front of him, and the train pulls away. He stops at the edge and watches the lights vanish into the rain. He hangs his head, disappointed. Then he takes a breath, straightens up, and walks away. The platform falls quiet; only the rain keeps falling.`;

mkdirSync(dir, { recursive: true });
mkdirSync(join(dir, "characters"), { recursive: true });
writeFileSync(join(dir, "narration.txt"), NARRATION);

// ── Cast: the traveler (official kit builder) ────────────────────────────────────────────────
const travelerLook: CartoonLook = {
  name: "Traveler",
  build: "teen",
  skin: "#e2b48e",
  hair: "curtains",
  hairColor: "#3a2c22",
  top: "jacket",
  topColor: "#4a7c59",
  bottom: "pants",
  bottomColor: "#2f3a4a",
  shoes: "sneakers",
  shoeColor: "#d8d3c8",
  backpack: { shape: "pack", color: "#8a5a3a" },
};
const travelerDoc = cartoonCharacter(travelerLook);

// ── The train: a hand-written rig (FORMAT.md §2; the kit has no train builder) ───────────────
// Setup space: origin at rail level under the middle of the train, facing right.
// Bones: `ground` (the shadow), `body` (the coach, so the drive cycle can bob it),
// one pivot bone per wheel (so `drive` can turn them), `doorA` under `body` (so the
// documented `fixture` clips `open` / `close` can slide the door).
const INK = "#2b2238"; // the kit cast's own ink and line weight (drawing-sets skill)
const WHEEL_R = 45;
const WHEEL_Y = -WHEEL_R; // wheel centres: the rims rest on y = 0 (rail level)
const STRIDE = 2 * Math.PI * WHEEL_R; // one wheel revolution of ground per drive cycle

/** One wheel: tyre, rim, hub and four spokes, drawn about its centre. */
function wheel(cx: number): string {
  const spokes = [0, 45, 90, 135]
    .map((a) => {
      const r = (a * Math.PI) / 180;
      const x = Math.cos(r) * WHEEL_R, y = Math.sin(r) * WHEEL_R;
      return `<line x1="${cx + x * 0.28}" y1="${WHEEL_Y + y * 0.28}" x2="${cx + x * 0.85}" y2="${WHEEL_Y + y * 0.85}" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
    })
    .join("");
  return `<circle cx="${cx}" cy="${WHEEL_Y}" r="${WHEEL_R}" fill="#1c222e" stroke="${INK}" stroke-width="2.4"/><circle cx="${cx}" cy="${WHEEL_Y}" r="${WHEEL_R - 10}" fill="none" stroke="#39424f" stroke-width="4"/>${spokes}<circle cx="${cx}" cy="${WHEEL_Y}" r="9" fill="#39424f" stroke="${INK}" stroke-width="2.4"/>`;
}

/** A window of the coach. */
const win = (x: number, y: number, w: number, h: number) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#a8cbe8" stroke="${INK}" stroke-width="2.4"/><rect x="${x + 6}" y="${y + 6}" width="${w * 0.42}" height="${h - 12}" rx="6" fill="#c9e2f5"/>`;

const BODY_L = -450, BODY_R = 450, BODY_TOP = -400, BODY_BOTTOM = -85;
const DOOR_L = 42, DOOR_R = 128, DOOR_TOP = -368, DOOR_BOTTOM = -112;
const DOOR_W = DOOR_R - DOOR_L;
const DOOR_SLIDE = 94; // how far the `open` clip slides the door panel

const trainDoc: ToonDoc = {
  format: "toon",
  version: 1,
  name: "train",
  meta: {
    description:
      "Commuter train, side view: a `drive` cycle (stride-matched wheels, a bob on the body) and the `open` / `close` door clips the director's `fixture` beat plays.",
  },
  palette: {
    ink: INK,
    body: "#3e6d94",
    bodyDark: "#325b7d",
    roof: "#2a4d68",
    window: "#a8cbe8",
    chassis: "#232a38",
    wheel: "#1c222e",
    hub: "#39424f",
    interior: "#12161f",
    stripe: "#d8a93a",
    headlight: "#ffd97a",
  },
  skeleton: [
    { id: "root" },
    { id: "ground" },
    { id: "body", parent: "ground", from: [0, BODY_BOTTOM], to: [0, BODY_TOP] },
    { id: "wheel1", parent: "ground", from: [-300, WHEEL_Y] },
    { id: "wheel2", parent: "ground", from: [-190, WHEEL_Y] },
    { id: "wheel3", parent: "ground", from: [190, WHEEL_Y] },
    { id: "wheel4", parent: "ground", from: [300, WHEEL_Y] },
    // The door bone points along its slide direction, so the `open` clip's
    // `bones.doorA.x` offset slides the panel across the doorway (a zero-length
    // pivot would inherit the parent's up-pointing axis and move it vertically).
    { id: "doorA", parent: "body", from: [DOOR_L, DOOR_TOP], to: [DOOR_L + DOOR_W, DOOR_TOP] },
  ],
  parts: [
    // Draw order = array order: shadow, wheels, bogies, coach body, sliding door.
    {
      id: "shadow",
      type: "rigid",
      bone: "ground",
      art: `<ellipse cx="0" cy="-2" rx="470" ry="11" fill="#000" opacity="0.18"/>`,
    },
    { id: "wheel1", type: "rigid", bone: "wheel1", art: wheel(-300) },
    { id: "wheel2", type: "rigid", bone: "wheel2", art: wheel(-190) },
    { id: "wheel3", type: "rigid", bone: "wheel3", art: wheel(190) },
    { id: "wheel4", type: "rigid", bone: "wheel4", art: wheel(300) },
    // The two bogies the wheels sit in.
    {
      id: "bogies",
      type: "rigid",
      bone: "body",
      art: `<g stroke="${INK}" stroke-width="2.4"><rect x="-330" y="-72" width="170" height="42" rx="10" fill="#232a38"/><rect x="160" y="-72" width="170" height="42" rx="10" fill="#232a38"/></g>`,
    },
    {
      id: "coach",
      type: "rigid",
      bone: "body",
      art: [
        // The coach shell, its roof band, the yellow skirt, windows, the dark
        // doorway and the front cab.
        `<rect x="${BODY_L}" y="${BODY_TOP}" width="${BODY_R - BODY_L}" height="${BODY_BOTTOM - BODY_TOP}" rx="28" fill="#3e6d94" stroke="${INK}" stroke-width="2.4"/>`,
        `<rect x="${BODY_L + 6}" y="${BODY_TOP + 6}" width="${BODY_R - BODY_L - 12}" height="16" rx="8" fill="#2a4d68"/>`,
        `<rect x="${BODY_L}" y="-108" width="${BODY_R - BODY_L}" height="23" fill="#d8a93a"/>`,
        `<rect x="${BODY_L}" y="-108" width="${BODY_R - BODY_L}" height="3" fill="#b8882e"/>`,
        win(-410, -350, 60, 80),
        win(-310, -350, 60, 80),
        win(-210, -350, 60, 80),
        win(-110, -350, 60, 80),
        win(200, -355, 220, 100),
        // The doorway (dark interior) the sliding door covers when shut.
        `<rect x="${DOOR_L}" y="-370" width="${DOOR_R - DOOR_L}" height="${DOOR_BOTTOM - (-370)}" fill="#12161f" stroke="${INK}" stroke-width="2.4"/>`,
        // Headlight and a front grab bar on the nose.
        `<circle cx="432" cy="-130" r="13" fill="#ffd97a" stroke="${INK}" stroke-width="2.4"/><circle cx="432" cy="-130" r="5" fill="#fff3c8"/>`,
        `<line x1="404" y1="-150" x2="404" y2="-110" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
      ].join(""),
    },
    {
      id: "door",
      type: "rigid",
      bone: "doorA",
      art: [
        // Drawn closed, over the doorway; the `open` clip slides it ${DOOR_SLIDE} aside.
        `<rect x="${DOOR_L}" y="${DOOR_TOP}" width="${DOOR_R - DOOR_L}" height="${DOOR_BOTTOM - DOOR_TOP}" rx="8" fill="#3e6d94" stroke="${INK}" stroke-width="2.4"/>`,
        `<rect x="${DOOR_L + 14}" y="${DOOR_TOP + 18}" width="58" height="66" rx="8" fill="#a8cbe8" stroke="${INK}" stroke-width="2.4"/>`,
        `<line x1="${(DOOR_L + DOOR_R) / 2}" y1="${DOOR_TOP + 4}" x2="${(DOOR_L + DOOR_R) / 2}" y2="${DOOR_BOTTOM - 4}" stroke="${INK}" stroke-width="2"/>`,
      ].join(""),
    },
  ],
  anchors: {},
  controls: {},
  behaviors: [],
  clips: {
    // One revolution of ground per cycle: the wheels turn a full circle and the
    // body rides a gentle bob and pitch. `stride` makes `walkTo` (the Director's
    // vehicle drive) keep the wheels on the rail at any speed.
    drive: {
      duration: 0.9,
      loop: true,
      stride: STRIDE,
      tracks: {
        "bones.wheel1.rotation": [[0, 0, "linear"], [0.9, 360, "linear"]],
        "bones.wheel2.rotation": [[0, 0, "linear"], [0.9, 360, "linear"]],
        "bones.wheel3.rotation": [[0, 0, "linear"], [0.9, 360, "linear"]],
        "bones.wheel4.rotation": [[0, 0, "linear"], [0.9, 360, "linear"]],
        "bones.body.y": [[0, 0], [0.45, -2.5], [0.9, 0]],
        "bones.body.rotation": [[0, 0], [0.45, 0.35], [0.9, 0]],
      },
    },
    open: {
      duration: 0.7,
      // doorA's local frame is rotated by its vertical parent `body`: `.y` slides horizontally.
      // `done: true` holds this clip's LAST pose, so the block starts with the door open (y = DOOR_SLIDE).
      tracks: { "bones.doorA.y": [[0, 0], [0.7, DOOR_SLIDE, "sineInOut"]] },
    },
    close: {
      duration: 0.5,
      // Starts from the open state (y = DOOR_SLIDE) and slides back to cover the doorway (y = 0).
      tracks: { "bones.doorA.y": [[0, DOOR_SLIDE], [0.5, 0, "sineInOut"]] },
    },
  },
} as unknown as ToonDoc;

const characters: Record<string, ToonDoc> = { traveler: travelerDoc, train: trainDoc };

// ── Set: the railway platform on a rainy evening ────────────────────────────────────────────
const rainStreaks = Array.from({ length: 34 }, (_, i) => {
  const x = ((i * 97) % (W + 200)) - 150;
  const y = ((i * 131) % (H + 200)) - 150;
  const len = 15 + (i % 10) * 2;
  return `<line x1="${x}" y1="${y}" x2="${x - 4}" y2="${y + len}" stroke="#f2f8ff" stroke-width="1.2" stroke-opacity="0.65"/>`;
}).join("");

const litWindows = Array.from({ length: 26 }, (_, i) => {
  const x = -460 + ((i * 173) % 2100);
  const y = 400 + ((i * 61) % 130);
  return `<rect x="${x}" y="${y}" width="9" height="12" fill="#d8b13a" opacity="${0.25 + ((i * 37) % 40) / 100}"/>`;
}).join("");

const kit: Kit = {
  characters,
  cast: {
    traveler: { name: "Traveler", scale: 0.8, rig: cartoonInfo(travelerDoc, travelerLook) },
  },
  narrators: ["Narrator"],
  sets: {
    platform: {
      ground: { near: GROUND },
      bounds: [-500, 0, W + 500, H],
      background: "#0c1020",
      layers: [
        {
          id: "sky",
          parallax: 0,
          z: -100,
          art: `<rect x="-600" y="-250" width="${W + 1300}" height="${H + 500}" fill="#0c1020"/>`,
        },
        {
          id: "skyline",
          parallax: 0.15,
          z: -85,
          art: `<g fill="#141a2c">${Array.from({ length: 14 }, (_, i) => `<rect x="${-480 + i * 150 + ((i * 53) % 60)}" y="${370 + ((i * 47) % 90)}" width="${90 + ((i * 29) % 70)}" height="220" opacity="${0.6 + ((i * 13) % 30) / 100}"/>`).join("")}${litWindows}</g>`,
        },
        {
          // The track bed the train stands on (under the near lane, z 0.2):
          // its rail sits at y 565, where the vehicle beat places the wheels.
          id: "trackbed",
          z: 0.2,
          art: `<rect x="-900" y="522" width="${W + 2200}" height="60" fill="#191d2e"/><line x1="-900" y1="565" x2="${W + 1300}" y2="565" stroke="#3a4358" stroke-width="4"/><line x1="-900" y1="574" x2="${W + 1300}" y2="574" stroke="#2a3145" stroke-width="2"/>`,
        },
        {
          // The platform floor, with the yellow safety line at its edge.
          id: "floor",
          z: -60,
          art: `<rect x="-900" y="${GROUND}" width="${W + 2200}" height="${H - GROUND + 40}" fill="#232838"/><rect x="-900" y="576" width="${W + 2200}" height="7" fill="#d8a93a"/><rect x="-900" y="583" width="${W + 2200}" height="3" fill="#8a6b1e"/>`,
        },
        {
          id: "canopy",
          z: -30,
          art: `<g stroke="#2e3550" stroke-width="3"><rect x="-350" y="118" width="1900" height="40" rx="8" fill="#1a2233"/><rect x="240" y="158" width="16" height="${GROUND - 158}" fill="#20293c"/><rect x="720" y="158" width="16" height="${GROUND - 158}" fill="#20293c"/><rect x="1200" y="158" width="16" height="${GROUND - 158}" fill="#20293c"/><line x1="-330" y1="124" x2="1530" y2="124" stroke="#39424f" stroke-width="3"/></g>`,
        },
        {
          // Departure display, hanging from the canopy (abstract rows, no text).
          id: "display",
          z: -25,
          art: `<g><line x1="285" y1="158" x2="285" y2="176" stroke="#2e3550" stroke-width="4"/><rect x="230" y="176" width="110" height="86" rx="8" fill="#10151f" stroke="#2e3550" stroke-width="3"/><rect x="242" y="188" width="60" height="9" rx="3" fill="#3fd97a"/><rect x="242" y="205" width="78" height="8" rx="3" fill="#3fd97a"/><rect x="242" y="222" width="52" height="8" rx="3" fill="#d8b13a"/><rect x="242" y="239" width="66" height="7" rx="3" fill="#d8b13a"/></g>`,
        },
        { id: "rain", z: 200, parallax: 0, art: `<g>${rainStreaks}</g>` },
      ],
      marks: {
        entrance: { x: 80 },
        spotA: { x: 250 },
        display: { x: 285, y: 220 },
        edge: { x: 920 },
        trainStop: { x: 850 },
      },
    },
  },
  props: {},
  // The train as a vehicle the Director can drive (DIRECTOR.md "Vehicles"):
  // `drive` clip + `stride` keeps its wheels on the rail; `speed` is its cruise.
  vehicles: { train: { character: "train", scale: 1, speed: 550 } },
  width: W,
  height: H,
  fps: 24,
};

// ── Lines: the soundtrack, timed (estimated word timings, no audio) ─────────────────────────
function timed(speaker: string, text: string, s: number, i: number): Line {
  let t = s;
  const words = text.split(/\s+/).map((w) => {
    const d = 0.12 + 0.045 * w.replace(/[^\p{L}]/gu, "").length;
    const word = { w, s: +t.toFixed(2), e: +(t + d).toFixed(2) };
    t += d + (/[,.!?]$/.test(w) ? 0.18 : 0.04);
    return word;
  });
  return { i, speaker, text, s, e: +(t + 0.25).toFixed(2), words };
}

const script: [string, string, number][] = [
  ["Narrator", "On a rainy evening, a young traveler arrives at a nearly empty railway platform.", 0.5],
  ["Narrator", "He walks in out of the rain, his step easy and unhurried.", 7.5],
  ["Narrator", "Then he notices the train waiting at the far end of the platform.", 14.0],
  ["Narrator", "He glances up at the departure display, and his eyes go wide.", 20.0],
  ["Narrator", "It is about to leave — he breaks into a run.", 26.0],
  ["Narrator", "The doors slide shut in front of him, and the train pulls away.", 31.0],
  ["Narrator", "He stops at the edge and watches the lights vanish into the rain.", 37.0],
  ["Narrator", "He hangs his head, disappointed.", 43.0],
  ["Narrator", "Then he takes a breath, straightens up, and walks away.", 47.0],
  ["Narrator", "The platform falls quiet; only the rain keeps falling.", 53.0],
];

const lines: Line[] = script.map(([who, text, s], i) => timed(who, text, s, i));

// ── Staging: one continuous scene (one location, continuous action), cut with the camera ────
const staging: Staging = {
  animation: { anticipation: 1, life: 1 },
  camera: { style: "dynamic" },
  blocks: [
    {
      id: "platform",
      set: "platform",
      from: 0,
      to: 10,
      camera: { type: "wide" },
      cast: [
        {
          id: "traveler",
          at: "spotA",
          facing: "right",
          emotion: "calm",
          enter: { line: 0, offset: 2.0, from: "left" },
        },
      ],
      beats: [
        // The train stands at the platform from the first frame, doors open;
        // this beat is also the moment it pulls away (word "away").
        { line: 0, offset: 0.2, do: "fixture", id: "train", value: "open", done: true },
        { line: 0, do: "camera", type: "wide" },
        // Walk-in (tracked by the camera).
        { line: 1, offset: 0.5, do: "camera", type: "follow", who: "traveler" },
        // He notices the train: gaze first, then the take (anticipation → reaction).
        { line: 2, offset: 0.4, do: "look", who: "traveler", target: "train" },
        { line: 2, offset: 0.7, do: "take", who: "traveler", target: "train" },
        { line: 2, offset: 1.6, do: "camera", type: "close", who: "traveler" },
        // The departure display: a glance up, then concern.
        { line: 3, offset: 0.5, do: "look", who: "traveler", target: "display" },
        { line: 3, offset: 0.8, do: "camera", type: "medium", who: "traveler" },
        { line: 3, offset: 2.2, do: "emotion", who: "traveler", value: "scared" },
        // The run (the native `run` beat), timed to the word "run".
        { line: 4, word: "run", do: "run", who: "traveler", to: { mark: "edge", dx: -30 } },
        { line: 4, word: "run", do: "fx", type: "dust", who: "traveler" },
        { line: 4, word: "run", do: "camera", type: "follow", who: "traveler" },
        // The doors slide shut in front of him, the train pulls away.
        { line: 5, word: "shut", do: "fixture", id: "train", value: "close" },
        { line: 5, word: "away", do: "vehicle", kind: "train", id: "train", from: "trainStop", dir: "right", duration: 3.4 },
        { line: 5, word: "away", do: "camera", type: "follow", who: "train" },
        // He watches it go.
        { line: 6, offset: 0.4, do: "look", who: "traveler", target: "train" },
        { line: 6, offset: 0.8, do: "camera", type: "medium", who: "traveler" },
        // Disappointment: face, emotion, a facepalm.
        { line: 7, offset: 0.3, do: "emotion", who: "traveler", value: "sad" },
        { line: 7, offset: 0.6, do: "camera", type: "close", who: "traveler" },
        { line: 7, offset: 1.0, do: "gesture", who: "traveler", clip: "facepalm" },
        // Recovery: composure, turn, walk away into the rain.
        { line: 8, word: "breath", do: "emotion", who: "traveler", value: "calm" },
        { line: 8, word: "walks", do: "face", who: "traveler", direction: "left" },
        { line: 8, word: "away", do: "exit", who: "traveler", to: "left" },
        { line: 9, offset: 0.5, do: "camera", type: "wide" },
      ],
    },
  ],
};

// 1. Check first: errors are staging mistakes; strict runs the motion checks every frame.
const issues = check(staging, lines, kit, { strict: true });
for (const i of issues) console.log(`[${i.severity}] ${i.where}: ${i.message}`);
if (issues.some((i) => i.severity === "error")) process.exit(1);
console.log(`check: ${issues.length} issue(s), no errors.`);

// 2. Direct: one continuous scene per block + the sequence that cuts between them.
const { sequence, scenes } = direct(staging, lines, kit);

// 3. Write the documents the CLI validates (as the official director example does).
for (const [id, doc] of Object.entries(characters)) {
  writeFileSync(join(dir, "characters", `${id}.toon.json`), JSON.stringify(doc, null, 2));
}
for (const [id, scene] of Object.entries(scenes)) {
  const doc = {
    ...scene,
    characters: Object.fromEntries(Object.keys(scene.characters).map((c) => [c, `./characters/${c}.toon.json`])),
  };
  writeFileSync(join(dir, `${id}.scene.json`), JSON.stringify(doc, null, 2));
}
writeFileSync(
  join(dir, "sequence.sequence.json"),
  JSON.stringify(
    { ...sequence, scenes: Object.fromEntries(Object.keys(sequence.scenes).map((id) => [id, `./${id}.scene.json`])) },
    null,
    2,
  ),
);

console.log(`Written: ${Object.keys(characters).length} characters, ${Object.keys(scenes).length} scenes, 1 sequence`);
console.log(`Shots: ${JSON.stringify(sequence.shots)}`);
