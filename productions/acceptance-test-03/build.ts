/**
 * Acceptance test 03: "A missed train" — official animeStudio Director workflow.
 *
 * Story: A young traveler arrives at a railway platform on a rainy evening,
 * tries to catch a departing train, misses it, recovers, and walks away.
 */
import { join } from "node:path";
import { writeFileSync, mkdirSync } from "node:fs";
import type { ToonDoc } from "@anime-studio/core";
import { type CartoonLook, cartoonCharacter, cartoonInfo } from "@anime-studio/kit";
import { type Kit, type Line, type Staging, check, direct } from "@anime-studio/director";

const dir = join(process.cwd(), "productions/acceptance-test-03");
const W = 1280, H = 720, GROUND = 580;

const NARRATION = `On a rainy evening, a young traveler arrives at a nearly empty railway platform. A train is about to depart. She walks into the station, her step relaxed. She notices the train at the far end of the platform and her expression shifts to concern. She glances at the departure display, then starts running toward the train. As the train doors begin closing, she slows down near the platform edge but misses the train. She stops, bends forward, catches her breath, and watches the train depart. She shows disappointment, then takes a breath and regains composure. She turns toward the empty platform and walks away.`;

mkdirSync(dir, { recursive: true });
mkdirSync(join(dir, "characters"), { recursive: true });
writeFileSync(join(dir, "narration.txt"), NARRATION);

const travelerLook: CartoonLook = {
  name: "Traveler",
  build: "woman",
  skin: "#e0b490",
  hair: "ponytail",
  hairColor: "#4a3a2e",
  top: "tee",
  topColor: "#5a6b7c",
  bottom: "pants",
  bottomColor: "#333a44",
  shoes: "sneakers",
  shoeColor: "#5a5a5a",
};

const travelerDoc = cartoonCharacter(travelerLook);
const characters: Record<string, ToonDoc> = { traveler: travelerDoc };

const rainStreaks = Array.from({ length: 30 }, (_, i) => {
  const x = ((i * 97) % W) - 100;
  const y = ((i * 131) % (H + 200)) - 100;
  const len = 15 + (i % 10);
  return `<line x1="${x}" y1="${y}" x2="${x - 4}" y2="${y + len}" stroke="#f2f8ff" stroke-width="1.2" stroke-opacity="0.7"/>`;
}).join("");

const kit: Kit = {
  characters,
  cast: {
    traveler: { name: "Traveler", scale: 0.8, rig: cartoonInfo(travelerDoc, travelerLook), speed: { walk: 140, run: 260 } },
  },
  sets: {
    platform: {
      ground: { near: GROUND },
      bounds: [-400, 0, W + 400, H],
      background: "#0a0c1a",
      layers: [
        { id: "sky", parallax: 0, z: -100, art: `<rect x="-400" y="-200" width="${W + 800}" height="${H + 400}" fill="#0a0c1a"/>` },
        { id: "platform", z: -60, art: `<rect x="-800" y="${GROUND}" width="${W + 1600}" height="200" fill="#1a1d2e"/><path d="M-800 ${GROUND} H${W + 800}" stroke="#2a2d3e" stroke-width="2"/>` },
        { id: "tracks", z: -50, art: `<g stroke="#1a1d2e" stroke-width="4" stroke-linecap="round"><line x1="-800" y1="${GROUND - 20}" x2="${W + 800}" y2="${GROUND - 20}"/><line x1="-800" y1="${GROUND - 12}" x2="${W + 800}" y2="${GROUND - 12}"/></g>` },
        { id: "train", z: -40, art: `<g fill="#2a2d3e" stroke="#1a1d2e" stroke-width="3"><rect x="900" y="${GROUND - 200}" width="250" height="200" rx="8"/><rect x="920" y="${GROUND - 160}" width="210" height="40" fill="#1a1d2e"/><rect x="920" y="${GROUND - 120}" width="210" height="40" fill="#1a1d2e"/><rect x="920" y="${GROUND - 80}" width="210" height="40" fill="#1a1d2e"/></g>` },
        { id: "display", z: -30, art: `<g fill="#1a1d2e" stroke="#3a4a5a" stroke-width="3"><rect x="600" y="${GROUND - 140}" width="100" height="80" rx="6"/><rect x="610" y="${GROUND - 130}" width="80" height="12" fill="#00ff00"/><rect x="610" y="${GROUND - 110}" width="80" height="12" fill="#ffff00"/></g>` },
        { id: "rain", z: 200, parallax: 0, art: `<g>${rainStreaks}</g>` },
      ],
      marks: { left: { x: 300 }, right: { x: 1100 }, edge: { x: 950 }, train: { x: 1020 }, display: { x: 640 } },
    },
  },
  props: {},
  width: W, height: H, fps: 24,
};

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
  ["Narrator", "A train is about to depart.", 8.0],
  ["Narrator", "She walks into the station, her step relaxed.", 14.0],
  ["Narrator", "She notices the train at the far end of the platform and her expression shifts to concern.", 20.0],
  ["Narrator", "She glances at the departure display, then starts running toward the train.", 28.0],
  ["Narrator", "As the train doors begin closing, she slows down near the platform edge but misses the train.", 38.0],
  ["Narrator", "She stops, bends forward, catches her breath, and watches the train depart.", 48.0],
  ["Narrator", "She shows disappointment, then takes a breath and regains composure.", 58.0],
  ["Narrator", "She turns toward the empty platform and walks away.", 66.0],
];

const lines: Line[] = script.map(([who, text, s], i) => timed(who, text, s, i));

const staging: Staging = {
  animation: { anticipation: 1, life: 1 },
  camera: { style: "dynamic" },
  blocks: [
    // Block 1: arrive — traveler walks into station from left (lines 0–1)
    {
      id: "arrive", set: "platform", from: 0, to: 2,
      cast: [{ id: "traveler", at: "left", facing: "right", emotion: "calm" }],
      beats: [
        { line: 0, do: "walk", who: "traveler", to: "right" },
        { line: 1, do: "camera", type: "wide", who: "traveler" },
      ],
    },
    // Block 2: notice — sees train at far end, expression shifts to concern (lines 2–3)
    {
      id: "notice", set: "platform", from: 2, to: 4,
      cast: [{ id: "traveler", at: "right", dx: -150, facing: "left", emotion: "calm" }],
      beats: [
        { line: 2, do: "emotion", who: "traveler", value: "surprised" },
        { line: 2, do: "camera", type: "close", who: "traveler" },
        { line: 3, do: "emotion", who: "traveler", value: "scared" },
      ],
    },
    // Block 3: display — glances at departure board (line 4)
    {
      id: "display", set: "platform", from: 4, to: 5,
      cast: [{ id: "traveler", at: "display", facing: "right", emotion: "scared" }],
      beats: [
        { line: 4, do: "camera", type: "close", who: "traveler" },
        { line: 4, do: "emotion", who: "traveler", value: "surprised" },
      ],
    },
    // Block 4: run — runs toward the train (line 5)
    {
      id: "run", set: "platform", from: 5, to: 6,
      cast: [{ id: "traveler", at: "left", facing: "right", emotion: "determined" }],
      beats: [
        { line: 5, do: "walk", who: "traveler", to: { mark: "train", dx: -50 }, clip: "run" },
      ],
    },
    // Block 5: miss — doors closing, slows down, reaches platform edge but misses (line 6)
    {
      id: "miss", set: "platform", from: 6, to: 7,
      cast: [{ id: "traveler", at: "edge", facing: "right", emotion: "scared" }],
      beats: [
        { line: 6, do: "emotion", who: "traveler", value: "scared" },
        { line: 6, do: "camera", type: "close", who: "traveler" },
      ],
    },
    // Block 6: recover — bends forward, catches breath, disappointment, composure (line 7)
    {
      id: "recover", set: "platform", from: 7, to: 8,
      cast: [{ id: "traveler", at: "edge", facing: "right", emotion: "sad" }],
      beats: [
        { line: 7, do: "sit", who: "traveler" },
        { line: 7, do: "gesture", who: "traveler", clip: "facepalm" },
        { line: 7, do: "emotion", who: "traveler", value: "calm" },
      ],
    },
    // Block 7: leave — turns and walks away from the empty platform (line 8)
    {
      id: "leave", set: "platform", from: 8, to: 9,
      cast: [{ id: "traveler", at: "right", facing: "left", emotion: "calm" }],
      beats: [
        { line: 8, do: "walk", who: "traveler", to: "left" },
      ],
    },
  ],
};

const issues = check(staging, lines, kit, { strict: true });
for (const i of issues) console.log(`[${i.severity}] ${i.where}: ${i.message}`);
if (issues.some((i) => i.severity === "error")) process.exit(1);
console.log(`check: ${issues.length} issue(s), no errors.`);

const { sequence, scenes } = direct(staging, lines, kit);

// The Director's `do: "walk"` beat maps to walkTo with the default `walk` clip.
// For the run block we need the `run` clip at its natural stride speed.
// Compute the run's natural speed from the rig's run clip.
const runDoc = characters.traveler;
const runClip = runDoc.clips?.run;
let runSpeed = 260;
if (runClip && typeof runClip.stride === "number" && typeof runClip.duration === "number") {
  runSpeed = (runClip.stride * kit.cast.traveler.scale) / runClip.duration;
}

for (const [id, doc] of Object.entries(characters)) {
  writeFileSync(join(dir, "characters", `${id}.toon.json`), JSON.stringify(doc, null, 2));
}
for (const [id, scene] of Object.entries(scenes)) {
  const doc = { ...scene, characters: Object.fromEntries(Object.keys(scene.characters).map((c) => [c, `./characters/${c}.toon.json`])) };
  // Post-process the run scene: the Director's `walk` beat uses the `walk` clip by default.
  // Change it to `run` at natural stride speed so the run reads as a run, not slow-motion walk.
  if (id === "run") {
    const script = doc.script ?? [];
    for (const action of script) {
      if (action.action === "walkTo" && action.clip === "walk") {
        action.clip = "run";
        action.speed = runSpeed;
      }
    }
    doc.script = script;
  }
  writeFileSync(join(dir, `${id}.scene.json`), JSON.stringify(doc, null, 2));
}
writeFileSync(join(dir, "sequence.sequence.json"), JSON.stringify({ ...sequence, scenes: Object.fromEntries(Object.keys(sequence.scenes).map((id) => [id, `./${id}.scene.json`])) }, null, 2));

console.log(`Written: ${Object.keys(characters).length} characters, ${Object.keys(scenes).length} scenes, 1 sequence`);
console.log(`Total duration: ${sequence.duration}s`);
sequence.shots.forEach((s: any) => console.log(`  shot: scene=${s.scene} from=${s.from} dur=${s.duration}`));
