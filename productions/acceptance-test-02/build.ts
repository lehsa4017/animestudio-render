/**
 * Acceptance test 02: narration-to-animation via the official animeStudio Director.
 */
import { join } from "node:path";
import { writeFileSync, mkdirSync } from "node:fs";
import type { SceneDoc, ToonDoc } from "@anime-studio/core";
import { type CartoonLook, cartoonCharacter, cartoonInfo, animalCharacter, animalInfo } from "@anime-studio/kit";
import { type Kit, type Line, type Staging, check, describeKit, direct } from "@anime-studio/director";

const dir = join(process.cwd(), "productions/acceptance-test-02");
const W = 1280, H = 720, GROUND = 580;

const NARRATION = `On a rainy evening, courier Eli walks home through the empty city. At a bus shelter, a small brown dog is hiding beneath the bench. Its fur is wet and it trembles whenever a car passes. Eli stops, sets down his delivery bag, and kneels several steps away. He offers an open hand. The dog retreats when the shelter rattles in a gust of wind. Eli stays still. After a long moment, the dog crawls out, sniffs his fingers, and gently touches his hand. Eli takes off his dry scarf and wraps it around the dog. He carefully lifts the dog into his arms and walks away through the rain. At his apartment, he opens the door and carries the dog into a warm room. He places a towel by the heater, lowers the dog onto it, and dries its coat. The dog shakes, then begins to wag its tail. Eli sits on the floor. The dog walks over, rests its head on his knee, and closes its eyes. Outside, the rain continues; inside, neither of them is alone.`;

mkdirSync(dir, { recursive: true });
mkdirSync(join(dir, "characters"), { recursive: true });
writeFileSync(join(dir, "narration.txt"), NARRATION);

const eliLook: CartoonLook = {
  name: "Eli",
  build: "man",
  skin: "#d9a07e",
  hair: "buzz",
  hairColor: "#3a2f2a",
  top: "jacket",
  topColor: "#3a4458",
  bottom: "pants",
  bottomColor: "#333a44",
  shoes: "sneakers",
  shoeColor: "#5a5a5a",
  hat: "cap",
  hatColor: "#2a2f3a",
  stubble: true,
  wrinkles: true,
};

const dogLook = {
  name: "Dog",
  species: "dog" as const,
  color: "#a67c52",
  color2: "#e8d4b8",
  color3: "#7a522c",
  markings: ["muzzle", "chest", "socks"],
  ears: "floppy",
  tail: "stub",
  size: 0.7,
  build: "slim",
};

const eliDoc = cartoonCharacter(eliLook);
const dogDoc = animalCharacter(dogLook);
const characters: Record<string, ToonDoc> = { eli: eliDoc, dog: dogDoc };

const rainStreaks = Array.from({ length: 30 }, (_, i) => {
  const x = ((i * 97) % W) - 100;
  const y = ((i * 131) % (H + 200)) - 100;
  const len = 15 + (i % 10);
  return `<line x1="${x}" y1="${y}" x2="${x - 4}" y2="${y + len}" stroke="#f2f8ff" stroke-width="1.2" stroke-opacity="0.7"/>`;
}).join("");

const kit: Kit = {
  characters,
  cast: {
    eli: { name: "Eli", scale: 0.8, rig: cartoonInfo(eliDoc, eliLook), speed: { walk: 140, run: 260 } },
    dog: { name: "Dog", scale: 0.5, rig: animalInfo(dogDoc), speed: { walk: 90, run: 160 } },
  },
  sets: {
    street: {
      ground: { near: GROUND },
      bounds: [-400, 0, W + 400, H],
      background: "#080c20",
      layers: [
        { id: "sky", parallax: 0, z: -100, art: `<rect x="-400" y="-200" width="${W + 800}" height="${H + 400}" fill="#080c20"/>` },
        { id: "distant", parallax: 0.25, z: -80, art: `<g fill="#0c101f"><rect x="-400" y="300" width="220" height="240"/><rect x="1200" y="280" width="220" height="260"/></g>` },
        { id: "ground", z: -60, art: `<rect x="-800" y="${GROUND}" width="${W + 1600}" height="200" fill="#161a28"/><path d="M-800 ${GROUND} H${W + 800}" stroke="#242a3c" stroke-width="2"/>` },
        { id: "rain", z: 200, parallax: 0, art: `<g>${rainStreaks}</g>` },
      ],
      marks: { left: { x: 300 }, right: { x: 1100 } },
    },
    shelter: {
      ground: { near: GROUND },
      bounds: [-400, 0, W + 400, H],
      background: "#060a1a",
      layers: [
        { id: "sky", parallax: 0, z: -100, art: `<rect x="-400" y="-200" width="${W + 800}" height="${H + 400}" fill="#060a1a"/>` },
        { id: "distant", parallax: 0.25, z: -80, art: `<g fill="#0c101f"><rect x="-400" y="300" width="220" height="240"/><rect x="1200" y="280" width="220" height="260"/></g>` },
        { id: "ground", z: -60, art: `<rect x="-800" y="${GROUND}" width="${W + 1600}" height="200" fill="#161a28"/><path d="M-800 ${GROUND} H${W + 800}" stroke="#242a3c" stroke-width="2"/>` },
        { id: "shelter", z: -40, parallax: 0.5, art: `<g fill="#1e2436" stroke="#383e52" stroke-width="3" stroke-linejoin="round"><rect x="730" y="180" width="240" height="400"/><rect x="690" y="150" width="320" height="30"/><rect x="730" y="150" width="10" height="30"/><rect x="960" y="150" width="10" height="30"/></g>` },
        { id: "bench", z: 2, art: `<g stroke='#6a5a4a' stroke-width='5' stroke-linecap='round' stroke-linejoin='round' fill='#8a7a6a'><rect x='640' y='${GROUND - 95}' width='190' height='10'/><rect x='650' y='${GROUND - 95}' width='10' height='95'/><rect x='820' y='${GROUND - 95}' width='10' height='95'/></g>` },
        { id: "rain", z: 200, parallax: 0, art: `<g>${rainStreaks}</g>` },
      ],
      marks: { left: { x: 300 }, right: { x: 1100 }, benchL: { x: 640, seat: 95 }, benchR: { x: 840, seat: 95 } },
    },
    apartment: {
      ground: { near: GROUND },
      bounds: [-400, 0, W + 400, H],
      background: "#2a1f2a",
      layers: [
        { id: "walls", z: -100, art: `<rect x="-400" y="-200" width="${W + 800}" height="${H + 400}" fill="#2a1f2a"/>` },
        { id: "floor", z: -60, art: `<rect x="-800" y="${GROUND}" width="${W + 1600}" height="200" fill="#3d2d3d"/><path d="M-800 ${GROUND} H${W + 800}" stroke="#4a3a4a" stroke-width="2"/>` },
        { id: "heater", z: -40, art: `<g fill='#8a5a6a' stroke='#5a3a4a' stroke-width='2'><rect x="1000" y="${GROUND - 40}" width="120" height="40"/><rect x="1010" y="${GROUND - 32}" width="100" height="24" fill="#c98a5a" opacity="0.6"/></g>` },
        { id: "door", z: -30, art: `<g fill='#4a3a4a' stroke='#2a1f2a' stroke-width='3'><rect x="150" y="${GROUND - 200}" width="90" height="200" rx="4"/><circle cx="225" cy="${GROUND - 120}" r="6" fill="#d4a373"/></g>` },
        { id: "window", z: -80, art: `<g fill='#0c101f' stroke='#383e52' stroke-width='2'><rect x="150" y="200" width="200" height="240" rx="8"/><rect x="170" y="220" width="160" height="200" fill="#060a1a"/><line x1="250" y1="200" x2="250" y2="440" stroke="#383e52" stroke-width="2"/><line x1="150" y1="320" x2="350" y2="320" stroke="#383e52" stroke-width="2"/></g>` },
      ],
      marks: { left: { x: 400, seat: 95 }, right: { x: 900 }, heater: { x: 1060 }, door: { x: 200 } },
    },
  },
  props: {
    bag: { art: (o) => `<rect x="-14" y="-28" width="28" height="56" fill="${o.color ?? '#5a4a3a'}" rx="4"/><rect x="-10" y="-24" width="20" height="8" fill="#3a2a2a"/>`, radius: 28, points: { grip: [0, -18] }, carry: "down" },
    scarf: { art: (o) => `<rect x="-18" y="-4" width="36" height="8" fill="${o.color ?? '#d4a373'}" rx="2"/>` },
    towel: { art: (o) => `<rect x="-24" y="-14" width="48" height="28" fill="${o.color ?? '#e8d4b8'}" rx="3"/>` },
  },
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
  ["Narrator", "On a rainy evening, courier Eli walks home through the empty city.", 0.5],
  ["Narrator", "At a bus shelter, a small brown dog is hiding beneath the bench.", 5.5],
  ["Narrator", "Its fur is wet and it trembles whenever a car passes.", 10.5],
  ["Narrator", "Eli stops, sets down his delivery bag, and kneels several steps away.", 14.5],
  ["Narrator", "He offers an open hand.", 20.0],
  ["Narrator", "The dog retreats when the shelter rattles in a gust of wind.", 22.5],
  ["Narrator", "Eli stays still.", 27.0],
  ["Narrator", "After a long moment, the dog crawls out, sniffs his fingers, and gently touches his hand.", 28.5],
  ["Narrator", "Eli takes off his dry scarf and wraps it around the dog.", 35.5],
  ["Narrator", "He carefully lifts the dog into his arms and walks away through the rain.", 40.0],
  ["Narrator", "At his apartment, he opens the door and carries the dog into a warm room.", 45.5],
  ["Narrator", "He places a towel by the heater, lowers the dog onto it, and dries its coat.", 51.5],
  ["Narrator", "The dog shakes, then begins to wag its tail.", 57.5],
  ["Narrator", "Eli sits on the floor.", 60.5],
  ["Narrator", "The dog walks over, rests its head on his knee, and closes its eyes.", 63.0],
  ["Narrator", "Outside, the rain continues; inside, neither of them is alone.", 67.0],
];

const lines: Line[] = script.map(([who, text, s], i) => timed(who, text, s, i));

const staging: Staging = {
  animation: { anticipation: 1, life: 1 },
  camera: { style: "dynamic" },
  blocks: [
    // Block 1: street — Eli walking through the city (lines 0–1)
    {
      id: "street", set: "street", from: 0, to: 2,
      cast: [{ id: "eli", at: "left", facing: "right", emotion: "annoyed" }],
      props: [{ id: "bag", kind: "bag", heldBy: "eli" }],
      beats: [
        { line: 0, do: "walk", who: "eli", to: "right" },
        { line: 1, do: "camera", type: "wide", who: "eli" },
      ],
    },
    // Block 2: shelter — bus stop encounter (lines 2–9)
    // Eli far left (x=50), dog far right (x=1500). Dog walks to benchL dx:50 (x=690), no crossing.
    {
      id: "shelter", set: "shelter", from: 2, to: 9,
      cast: [
        { id: "eli", at: "left", dx: -300, facing: "right", emotion: "annoyed" },
        { id: "dog", at: "right", dx: 500, facing: "left", emotion: "scared" },
      ],
      props: [{ id: "bag", kind: "bag", heldBy: "eli" }, { id: "scarf", kind: "scarf", at: { mark: "benchL", dx: 200 } }],
      beats: [
        { line: 2, do: "emotion", who: "dog", value: "scared" },
        { line: 2, do: "gesture", who: "dog", clip: "shake" },
        { line: 2, do: "fx", type: "sparkle", actor: "dog" },
        { line: 2, do: "camera", type: "wide", who: "dog" },
        { line: 3, do: "fx", type: "speedLines", x: 200, y: 400, angle: 0, fill: "#f2f8ff" },
        { line: 3, do: "drop", who: "eli", prop: "bag" },
        { line: 3, do: "sit", who: "eli" },
        { line: 3, do: "emotion", who: "eli", value: "calm" },
        { line: 4, do: "gesture", who: "eli", clip: "present" },
        { line: 4, do: "camera", type: "close", who: "eli" },
        { line: 5, do: "walk", who: "dog", to: { mark: "benchR", dx: 100 } },
        { line: 5, do: "emotion", who: "dog", value: "scared" },
        { line: 5, do: "fx", type: "dust", x: 730, y: 580 },
        { line: 5, do: "fx", type: "surprise", who: "dog" },
        { line: 5, do: "camera", type: "close", who: "dog" },
        { line: 6, do: "emotion", who: "eli", value: "calm" },
        { line: 6, do: "camera", type: "medium", who: ["eli", "dog"] },
        { line: 7, do: "walk", who: "dog", to: { mark: "benchR", dx: 200 } },
        { line: 7, do: "emotion", who: "dog", value: "curious" },
        { line: 7, do: "look", who: "dog", target: "eli" },
        { line: 7, do: "look", who: "eli", target: "dog" },
        { line: 7, do: "gesture", who: "dog", clip: "sniff" },
        { line: 8, do: "pick", who: "eli", prop: "scarf" },
        { line: 8, do: "give", who: "eli", to: "dog", prop: "scarf" },
        { line: 8, do: "emotion", who: "eli", value: "happy" },
        { line: 8, do: "emotion", who: "dog", value: "curious" },
        { line: 9, do: "cradle", who: "eli", target: "dog" },
        { line: 9, do: "emotion", who: "eli", value: "happy" },
        { line: 9, do: "emotion", who: "dog", value: "happy" },
        { line: 9, do: "exit", who: ["eli", "dog"], to: "right" },
      ],
    },
    // Block 3: apartment — warm interior (lines 10–15)
    // Eli at heater (x=1060), dog at right dx:-300 (x=600). Dog walks to near Eli side left (x~950), no crossing.
    {
      id: "apartment", set: "apartment", from: 10, to: 16,
      cast: [
        { id: "eli", at: "heater", facing: "left", emotion: "happy" },
        { id: "dog", at: "left", facing: "right", emotion: "happy" },
      ],
      props: [{ id: "towel", kind: "towel", at: "heater" }],
      beats: [
        { line: 10, do: "enter", who: ["dog"], from: "left" },
        { line: 10, do: "camera", type: "medium", who: ["eli", "dog"] },
        { line: 11, do: "release", who: "eli" },
        { line: 11, do: "lie", who: "dog" },
        { line: 11, do: "pick", who: "eli", prop: "towel" },
        { line: 11, do: "camera", type: "close", who: "dog" },
        { line: 12, do: "gesture", who: "dog", clip: "shake" },
        { line: 12, do: "gesture", who: "dog", clip: "wag" },
        { line: 12, do: "camera", type: "close", who: "dog" },
        { line: 13, do: "sit", who: "eli" },
        { line: 13, do: "emotion", who: "eli", value: "calm" },
        { line: 14, do: "walk", who: "dog", to: { near: "eli", side: "left" } },
        { line: 14, do: "emotion", who: "dog", value: "sleep" },
        { line: 14, do: "camera", type: "close", who: ["eli", "dog"] },
        { line: 15, do: "emotion", who: "eli", value: "happy" },
        { line: 15, do: "emotion", who: "dog", value: "happy" },
        { line: 15, do: "fx", type: "sparkle", x: 260, y: 310 },
        { line: 15, do: "camera", type: "push-in", who: ["eli", "dog"] },
      ],
    },
  ],
};

const issues = check(staging, lines, kit, { strict: true });
for (const i of issues) console.log(`[${i.severity}] ${i.where}: ${i.message}`);
if (issues.some((i) => i.severity === "error")) process.exit(1);
console.log(`check: ${issues.length} issue(s), no errors.`);

const { sequence, scenes } = direct(staging, lines, kit);

// Rebuild sequence shots so they tile sequentially in episode time.
// `direct()` sets `from` to the internal scene time offset (near 0 for each block),
// which makes shots overlap. Override with explicit sequential shots that play
// each scene from its start for its full duration.
const shotList = Object.keys(scenes).map((id, i) => {
  const sceneDoc = scenes[id];
  const dur = sceneDoc.duration;
  const from = i === 0 ? 0 : 0;
  return { scene: id, from: 0, duration: dur };
});

const fixedSequence = {
  ...sequence,
  shots: shotList,
};

for (const [id, doc] of Object.entries(characters)) {
  writeFileSync(join(dir, "characters", `${id}.toon.json`), JSON.stringify(doc, null, 2));
}
const files: Record<string, SceneDoc> = {};
for (const [id, scene] of Object.entries(scenes)) {
  const doc = { ...scene, characters: Object.fromEntries(Object.keys(scene.characters).map((c) => [c, `./characters/${c}.toon.json`])) };
  if (id === "street") {
    doc.script = doc.script || [];
    doc.script.push({ at: 0, action: "particles", preset: "rain", space: "screen", layer: "over" } as any);
  }
  writeFileSync(join(dir, `${id}.scene.json`), JSON.stringify(doc, null, 2));
  files[id] = doc;
}
writeFileSync(join(dir, "sequence.sequence.json"), JSON.stringify({ ...fixedSequence, scenes: Object.fromEntries(Object.keys(fixedSequence.scenes).map((id) => [id, `./${id}.scene.json`])) }, null, 2));

console.log(`Written: ${Object.keys(characters).length} characters, ${Object.keys(scenes).length} scenes, 1 sequence`);
console.log(`Total duration: ${shotList.reduce((acc, s) => acc + s.duration, 0)}s`);
fixedSequence.shots.forEach((s: any) => console.log(`  shot: scene=${s.scene} from=${s.from} dur=${s.duration}`));