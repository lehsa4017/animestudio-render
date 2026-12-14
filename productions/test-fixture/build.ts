/**
 * Test fixture: minimal production to verify the narration-to-animation workflow.
 *
 * This is NOT a real production and is NOT intended to be rendered by GitHub Actions.
 * It demonstrates the production methodology using @anime-studio/director.
 *
 * To build: npx tsx productions/test-fixture/build.ts
 * To validate: npx @anime-studio/cli validate productions/test-fixture/*.json
 */

import { join } from "node:path";
import { writeFileSync, mkdirSync } from "node:fs";
import type { SceneDoc, ToonDoc } from "@anime-studio/core";
import { type CartoonLook, cartoonCharacter, cartoonInfo } from "@anime-studio/kit";
import { type Kit, type Line, type Staging, check, direct } from "@anime-studio/director";

const dir = join(process.cwd(), "productions/test-fixture");
const W = 1280, H = 720, GROUND = 580;

mkdirSync(dir, { recursive: true });
mkdirSync(join(dir, "characters"), { recursive: true });
writeFileSync(join(dir, "narration.txt"), `A small bird wakes up at dawn, flies to a nearby tree, and sings a morning song.`);

const birdLook: CartoonLook = {
  name: "Birdie",
  build: "woman",
  skin: "#f4a460",
  hair: "buzz",
  hairColor: "#ffd700",
  top: "tee",
  topColor: "#ff6b60",
  bottom: "shorts",
  bottomColor: "#87ceeb",
  shoes: "sneakers",
  shoeColor: "#ffd700",
};

const birdDoc = cartoonCharacter(birdLook);
const characters: Record<string, ToonDoc> = { bird: birdDoc };

const kit: Kit = {
  characters,
  cast: {
    bird: { name: "Birdie", scale: 0.6, rig: cartoonInfo(birdDoc, birdLook), speed: { walk: 140, run: 260 } },
  },
  sets: {
    forest: {
      ground: { near: GROUND },
      bounds: [-400, 0, W + 400, H],
      background: "#2d5a27",
      layers: [
        { id: "sky", parallax: 0, z: -100, art: `<rect x="-400" y="-200" width="${W + 800}" height="${H + 400}" fill="#87ceeb"/>` },
        { id: "ground", z: -60, art: `<rect x="-800" y="${GROUND}" width="${W + 1600}" height="200" fill="#2d5a27"/><path d="M-800 ${GROUND} H${W + 800}" stroke="#1e4d1e" stroke-width="2"/>` },
      ],
      marks: { left: { x: 300 }, right: { x: 900 } },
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
  ["Narrator", "A small bird wakes up at dawn, flies to a nearby tree, and sings a morning song.", 0.5],
];

const lines: Line[] = script.map(([who, text, s], i) => timed(who, text, s, i));

const staging: Staging = {
  animation: { anticipation: 1, life: 1 },
  camera: { style: "dynamic" },
  blocks: [
    {
      id: "forest", set: "forest", from: 0, to: 1,
      cast: [{ id: "bird", at: "left", facing: "right", emotion: "happy" }],
      beats: [
        { line: 0, do: "walk", who: "bird", to: "right" },
        { line: 0, do: "gesture", who: "bird", clip: "talk" },
        { line: 0, do: "camera", type: "wide", who: "bird" },
      ],
    },
  ],
};

const issues = check(staging, lines, kit, { strict: true });
for (const i of issues) console.log(`[${i.severity}] ${i.where}: ${i.message}`);
if (issues.some((i) => i.severity === "error")) process.exit(1);
console.log(`check: ${issues.length} issue(s), no errors.`);

const { sequence, scenes } = direct(staging, lines, kit);

for (const [id, doc] of Object.entries(characters)) {
  writeFileSync(join(dir, "characters", `${id}.toon.json`), JSON.stringify(doc, null, 2));
}
for (const [id, scene] of Object.entries(scenes)) {
  const doc = { ...scene, characters: Object.fromEntries(Object.keys(scene.characters).map((c) => [c, `./characters/${c}.toon.json`])) };
  writeFileSync(join(dir, `${id}.scene.json`), JSON.stringify(doc, null, 2));
}
writeFileSync(join(dir, "sequence.sequence.json"), JSON.stringify({ ...sequence, scenes: Object.fromEntries(Object.keys(sequence.scenes).map((id) => [id, `./${id}.scene.json`])) }, null, 2));

console.log(`Written: ${Object.keys(characters).length} characters, ${Object.keys(scenes).length} scenes, 1 sequence`);
console.log(`Total duration: ${sequence.duration}s`);