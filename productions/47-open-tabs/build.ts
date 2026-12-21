/**
 * Production: "47 OPEN TABS" — one complete episode, authored with the official animeStudio
 * Director workflow (Kit + Lines + Staging -> check(strict) -> direct() -> toon-scene / toon-sequence).
 *
 * Everything is staged with the documented Director beats. Miles Grant and Dylan Ross are built once
 * with `cartoonCharacter` (anime register) and reused in every block. Sets, fixtures and props come
 * from `./art.ts`; the timed narration from `./script-lines.ts`; the blocks from ./blocks-a..d.ts.
 *
 *   npx tsx productions/47-open-tabs/build.ts
 */
import { join } from "node:path";
import { writeFileSync, mkdirSync } from "node:fs";
import type { ToonDoc } from "@anime-studio/core";
import { type CartoonLook, cartoonCharacter, cartoonInfo } from "@anime-studio/kit";
import { type Cut, type Kit, type Line, type Staging, check, describeKit, direct } from "@anime-studio/director";
import { W, H, PROPS, roomSet, livingSet, kitchenSet, browserSet, mailSet, portfolioSet, folderGridSet, drawerDoc, clockDoc } from "./art.js";
import { buildLines } from "./script-lines.js";
import { blocksA } from "./blocks-a.js";
import { blocksB } from "./blocks-b.js";
import { blocksC } from "./blocks-c.js";
import { blocksD } from "./blocks-d.js";

const dir = join(process.cwd(), "productions/47-open-tabs");
mkdirSync(dir, { recursive: true });
mkdirSync(join(dir, "characters"), { recursive: true });

// ════════════════════════════════════════════════════════════════════════════════════════════
// CAST — built once, reused in every block
// ════════════════════════════════════════════════════════════════════════════════════════════
const milesLook: CartoonLook = {
  name: "Miles",
  build: "man",
  skin: "#e6b08a",
  hair: "animeShort",
  hairColor: "#3a2a20",
  top: "hoodie",
  topColor: "#3f6fa8", // blue hoodie
  top2: "#2c4f7c",
  bottom: "pants",
  bottomColor: "#2b2f3d",
  shoes: "sneakers",
  shoeColor: "#d9d2c4",
};
const dylanLook: CartoonLook = {
  name: "Dylan",
  build: "man",
  tall: 1.04,
  skin: "#c98f68",
  hair: "animeShort",
  hairColor: "#1f1c1a",
  top: "shirt",
  topColor: "#5f8a5a", // green shirt
  bottom: "pants",
  bottomColor: "#3b3a36",
  shoes: "canvas",
  shoeColor: "#2c2c2c",
};
const milesDoc = cartoonCharacter(milesLook, { style: "anime" });
const dylanDoc = cartoonCharacter(dylanLook, { style: "anime" });
const SCALE = 0.72;

// ════════════════════════════════════════════════════════════════════════════════════════════
// KIT — characters, sets, props
// ════════════════════════════════════════════════════════════════════════════════════════════
const kit = {
  characters: {
    miles: milesDoc,
    dylan: dylanDoc,
    drawer: drawerDoc,
    clock: clockDoc,
  } as Record<string, ToonDoc>,
  cast: {
    miles: { name: "Miles", aliases: ["Miles Grant"], scale: SCALE, rig: cartoonInfo(milesDoc, milesLook), speed: { walk: 320, run: 520 } },
    dylan: { name: "Dylan", aliases: ["Dylan Ross"], scale: SCALE, rig: cartoonInfo(dylanDoc, dylanLook), speed: { walk: 320, run: 520 } },
  },
  narrators: ["Narrator"],
  sets: {
    room: roomSet,
    living: livingSet,
    kitchen: kitchenSet,
    browser47: browserSet(47, "page"),
    browser1: browserSet(1, "notes"),
    mailInbox: mailSet({ kind: "inbox", subject: "(1 unread)" }),
    mailNorthline: mailSet({
      kind: "message",
      from: "Northline Design Studio",
      subject: "Portfolio pieces: we like your work",
      body: [
        "Hi Miles,",
        "We came across one of your earlier projects",
        "and we really like your work.",
        "",
        "We would like you to submit a few completed",
        "portfolio pieces, so we can consider you",
        "for a position at Northline Design Studio.",
      ],
      badge: { text: "SUBMIT WITHIN 7 DAYS", x: 930, y: 560 },
    }),
    mailSent: mailSet({
      kind: "sent",
      subject: "Portfolio: Miles Grant",
      body: ["Hi Northline team,", "Please find my two completed portfolio pieces attached."],
      attachments: ["Packaging_Design.pdf", "Coffee_Shop_Identity.pdf"],
    }),
    mailInvite: mailSet({
      kind: "invite",
      from: "Northline Design Studio",
      subject: "Interview invitation: Miles Grant",
      body: [
        "Hi Miles,",
        "Thank you for sending your portfolio.",
        "We reviewed your pieces and were impressed.",
        "",
        "We would like to invite you to an interview",
        "with our design team at Northline.",
      ],
      badge: { text: "YOU ARE INVITED TO AN INTERVIEW", x: 930, y: 560, color: "#1f5a57" },
    }),
    portfolio: portfolioSet(),
    folderGrid: folderGridSet(),
  },
  props: PROPS,
  width: W,
  height: H,
  fps: 24,
} as unknown as Kit;

// ════════════════════════════════════════════════════════════════════════════════════════════
// LINES + STAGING
// ════════════════════════════════════════════════════════════════════════════════════════════
const lines: Line[] = buildLines();
const blocks = [...blocksA, ...blocksB, ...blocksC, ...blocksD];

/** The final silent montage recalls earlier moments (official replay cuts). */
const cuts: Cut[] = [
  { line: 243, replay: { block: "browser-rabbit", line: 35 }, transition: "crossfade" },
  { line: 244, replay: { block: "room-progress", line: 162 }, transition: "crossfade" },
  { line: 245, replay: { block: "choose-two", line: 125 }, transition: "crossfade" },
  { line: 246, replay: { block: "kitchen-put", line: 136 }, transition: "crossfade" },
  { line: 247, replay: { block: "room-recover", line: 184 }, until: { line: 247, offset: 1.7 }, transition: "crossfade" },
];

const staging: Staging = {
  animation: { anticipation: 1, life: 1, arcs: 1 },
  camera: { style: "dynamic" },
  blocks,
  cuts,
  missing: [
    { kind: "gesture", name: "typing", why: "No dedicated typing animation; typing is shown with the talk/present clips, the paper and the screen inserts." },
    { kind: "beat", name: "place prop on a surface", why: "No beat puts a prop down on a table; the blank sheet, the tally sheet and the finished pieces sit on set marks." },
    { kind: "gesture", name: "open a drawer (hand on handle)", why: "The drawer is a scenery rig whose `open`/`close` clips play on a `fixture` beat while Miles stands beside it." },
  ],
};

// 1. Mandatory official validation: strict Director check (errors + picture/motion checks every frame).
const issues = check(staging, lines, kit, { strict: true });
for (const i of issues) console.log(`[${i.severity}] ${i.where}: ${i.message}`);
const errors = issues.filter((i) => i.severity === "error");
console.log(`check: ${issues.length} issue(s), ${errors.length} error(s). Kit offers ${describeKit(kit).actions.length} actions.`);
if (errors.length || process.argv.includes("--no-write")) process.exit(errors.length ? 1 : 0);

// 2. Direct: one continuous scene per block + one sequence for the whole episode.
const { sequence, scenes } = direct(staging, lines, kit);

// Fix duplicate transform attributes in SVG art (invalid SVG that resvg rejects).
// Some generated layers carry two `transform` attributes on one element; combine them.
function fixDupTransforms(v: any): any {
  if (typeof v === "string") {
    return v.replace(/transform="([^"]+)" transform="([^"]+)"/g, 'transform="$1 $2"');
  }
  if (Array.isArray(v)) return v.map(fixDupTransforms);
  if (v && typeof v === "object") {
    const r: any = {};
    for (const [k, x] of Object.entries(v)) r[k] = fixDupTransforms(x);
    return r;
  }
  return v;
}

// 3. Write the documents the official CLI validates and renders.
for (const [id, doc] of Object.entries(kit.characters)) {
  writeFileSync(join(dir, "characters", `${id}.toon.json`), JSON.stringify(doc, null, 2));
}
for (const [id, scene] of Object.entries(scenes)) {
  const fixed = fixDupTransforms(scene) as any;
  const doc = {
    ...fixed,
    characters: Object.fromEntries(Object.keys(fixed.characters).map((c) => [c, `./characters/${c}.toon.json`])),
  };
  writeFileSync(join(dir, `${id}.scene.json`), JSON.stringify(doc, null, 2));
}
writeFileSync(
  join(dir, "sequence.sequence.json"),
  JSON.stringify({ ...sequence, scenes: Object.fromEntries(Object.keys(sequence.scenes).map((id) => [id, `./${id}.scene.json`])) }, null, 2),
);
console.log(`Written: ${Object.keys(kit.characters).length} characters, ${Object.keys(scenes).length} scenes, 1 sequence.`);
// Shots run one after another; a transition overlaps the previous shot by its duration. (`from` is
// the in-point inside the source scene — 0 except for replay cuts.)
let end = 0;
sequence.shots.forEach((sh, i) => (end += sh.duration - (i ? (sh.transition?.duration ?? 0) : 0)));
console.log(`Total duration: ${end.toFixed(1)} s = ${(end / 60).toFixed(2)} min (${sequence.shots.length} shots, ${lines.length} lines, ${blocks.length} blocks, ${cuts.length} replay cuts).`);
