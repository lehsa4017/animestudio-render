/**
 * Acceptance test 04: "The Last Delivery"
 *
 * A ~3 minute silent animated short about a bicycle courier delivering an
 * important package to an elderly woman, told across three environments.
 *
 * Pipeline (official animeStudio Director workflow, @anime-studio/director 0.6.2):
 *   kit (characters + sets + props + vehicle) → lines → staging → check() → direct()
 *   → toon validate → toon debug → toon video
 *
 * Nothing here is a custom renderer, timeline, or engine. All animation comes
 * from the Director's documented beats and the kit's documented clips.
 */
import { join } from "node:path";
import { writeFileSync, mkdirSync } from "node:fs";
import type { ToonDoc } from "@anime-studio/core";
import {
  type CartoonLook,
  cartoonCharacter,
  cartoonInfo,
  type HumanLook,
  humanCharacter,
  rigInfo,
} from "@anime-studio/kit";
import { type Kit, type Line, type Staging, check, direct } from "@anime-studio/director";

const dir = join(process.cwd(), "productions/acceptance-test-04");
const W = 1280, H = 720, GROUND = 560;

mkdirSync(dir, { recursive: true });
mkdirSync(join(dir, "characters"), { recursive: true });
writeFileSync(join(dir, "narration.txt"),
  `On a quiet city street at evening, a young bicycle courier rides toward his final delivery. The streetlights come on as the light fades. He checks the package strapped to his back — an important document, addressed to an elderly woman across town. A clock on a nearby tower chimes: he is running out of time. He hurries through the streets, the bicycle carrying him fast.

He reaches an apartment building and leaves his bicycle by the door. He enters the lobby and looks for the right apartment. The elevator is out of order. He climbs the stairs, taking them two at a time, breathless and frustrated. He stops on a landing, checks the number, and keeps going.

Inside an apartment, an elderly woman waits by the window, watching the street below. She checks the door, listens for footsteps. This package matters — she has been waiting all day. She looks at the clock, anxious, and returns to the window.

The courier reaches her door at last. He knocks, out of breath. She opens it, surprised to see him so late. He hands over the package. She opens it and sees what is inside — her face changes, emotion breaking through, eyes filling. The courier sees her reaction, and his urgency softens into something quieter.

They stand together for a moment — a nod, a smile, the quiet weight of what the delivery means. The courier turns to leave, no longer rushed, carrying a quiet satisfaction.

Back on the city street, he mounts his bicycle and rides on, calmer now, the evening air around him. The delivery is done. He rides into the night, a little lighter than when he started.`);

// ═════════════════════════════════════════════════════════════════════════════
// Characters (built with the official kit builders — no custom rigs for people)
// ═════════════════════════════════════════════════════════════════════════════

// Young male bicycle courier — consistent build, clothing, proportions everywhere.
const courierLook: CartoonLook = {
  name: "Courier",
  build: "teen",
  skin: "#e8c39e",
  hair: "animeShort",
  hairColor: "#3d2b1f",
  top: "jacket",
  topColor: "#2a4a6a",
  bottom: "pants",
  bottomColor: "#222a33",
  shoes: "sneakers",
  shoeColor: "#4a4a4a",
  hat: "cap",
  hatColor: "#1a1a1a",
  stubble: false,
  wrinkles: false,
};
const courierDoc = cartoonCharacter(courierLook);
const courierRig = cartoonInfo(courierDoc, courierLook);

// Elderly woman — consistent across every scene she appears in.
const womanLook: HumanLook = {
  name: "Mrs Hale",
  skin: "#d4a882",
  hair: "short",
  hairColor: "#8a7a6a",
  iris: "#6b5a4a",
  outfit: "coat",
  top: "cardigan",
  pants: "skirt",
  shoes: "flats",
  accent: "#b08a5a",
  build: "elder",
  female: true,
};
const womanDoc = humanCharacter(womanLook);
const womanRig = rigInfo(womanDoc, { extent: { front: 85, back: 75 }, height: 460, depth: 24 });

const characters: Record<string, ToonDoc> = { courier: courierDoc, woman: womanDoc };

// ═════════════════════════════════════════════════════════════════════════════
// Bicycle — hand-written rig (documented custom-rig path; the kit has no
// bicycle builder). Side view, facing right, origin at ground between the
// wheels. Wheels carry a `drive` clip with `stride` so the Director's `vehicle`
// and `ride` beats keep them stride-matched to the ground.
// ═════════════════════════════════════════════════════════════════════════════

const INK = "#2a1a12";
const WHEEL_R = 42;
const BIKE_PALETTE: Record<string, string> = { ink: INK, frame: "#4a2a1a", frameDark: "#2a150e", seat: "#2a1a12", handle: "#1a1a1a", tire: "#100a06", rim: "#4a3a2e" };
const WHEEL_Y = -WHEEL_R;            // wheel bottoms sit on y = 0 (ground level)
const WHEEL_BASE = 115;              // distance between wheel centres
const CRANK_Y = WHEEL_Y + 10;        // pedal crank sits just above the axle line
const STRIDE = 2 * Math.PI * WHEEL_R; // one wheel revolution = one stride

function wheel(cx: number): string {
  const spokes = [0, 60, 120, 180, 240, 300]
    .map((a) => {
      const r = (a * Math.PI) / 180;
      const x = Math.cos(r) * WHEEL_R * 0.3, y = Math.sin(r) * WHEEL_R * 0.3;
      return `<line x1="${cx + x}" y1="${WHEEL_Y + y}" x2="${cx + Math.cos(r) * WHEEL_R * 0.85}" y2="${WHEEL_Y + Math.sin(r) * WHEEL_R * 0.85}" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`;
    })
    .join("");
  return `<circle cx="${cx}" cy="${WHEEL_Y}" r="${WHEEL_R}" fill="#1c1610" stroke="${INK}" stroke-width="2.2"/><circle cx="${cx}" cy="${WHEEL_Y}" r="${WHEEL_R - 8}" fill="none" stroke="#4a3a2e" stroke-width="3"/>${spokes}<circle cx="${cx}" cy="${WHEEL_Y}" r="7" fill="#4a3a2e" stroke="${INK}" stroke-width="2"/>`;
}

const FRAME_L = -WHEEL_BASE / 2 - 10; // rear wheel contact area
const FRAME_R = WHEEL_BASE / 2 + 10;  // front wheel area
const SEAT_X = -22, SEAT_Y = WHEEL_Y - 78;   // saddle above rear wheel
const HANDLE_X = 48, HANDLE_Y = WHEEL_Y - 60; // handlebars above front wheel
const CRANK_X = 0, CRANK_ANCHOR_Y = WHEEL_Y + 14;

const bicycleDoc: ToonDoc = {
  format: "toon", version: 1, name: "bicycle",
  meta: { description: "Delivery bicycle, side view facing right. `drive` cycle spins both wheels with `stride`; `seat` anchor receives a mounted rider; pedals and handlebars are reachable by IK." },
  palette: { ink: INK, frame: "#4a2a1a", frameDark: "#2a150e", seat: "#2a1a12", handle: "#1a1a1a", tire: "#100a06", rim: "#4a3a2e" },
  skeleton: [
    { id: "root" },
    { id: "wheelB", parent: "root", from: [FRAME_L, WHEEL_Y] },
    { id: "wheelF", parent: "root", from: [FRAME_R, WHEEL_Y] },
    { id: "frame", parent: "root", from: [FRAME_L, WHEEL_Y], to: [FRAME_R, WHEEL_Y] },
    { id: "seatPost", parent: "frame", from: [SEAT_X, WHEEL_Y], to: [SEAT_X, SEAT_Y] },
    { id: "handleStem", parent: "frame", from: [HANDLE_X, WHEEL_Y], to: [HANDLE_X, HANDLE_Y] },
    { id: "crank", parent: "frame", from: [CRANK_X, WHEEL_Y + 20], to: [CRANK_X, CRANK_ANCHOR_Y] },
  ],
  parts: [
    { id: "shadow", type: "rigid", bone: "root", art: `<ellipse cx="0" cy="2" rx="130" ry="10" fill="#000" opacity="0.2"/>` },
    { id: "wheelB", type: "rigid", bone: "wheelB", art: wheel(FRAME_L) },
    { id: "wheelF", type: "rigid", bone: "wheelF", art: wheel(FRAME_R) },
    {
      id: "frame",
      type: "rigid",
      bone: "frame",
      art: [
        // Main tubes of the diamond frame (side view simplification).
        `<line x1="${FRAME_L}" y1="${WHEEL_Y}" x2="${SEAT_X}" y2="${WHEEL_Y - 40}" stroke="${BIKE_PALETTE.frame}" stroke-width="7" stroke-linecap="round"/>`,
        `<line x1="${SEAT_X}" y1="${WHEEL_Y - 40}" x2="${FRAME_R}" y2="${WHEEL_Y - 20}" stroke="${BIKE_PALETTE.frame}" stroke-width="7" stroke-linecap="round"/>`,
        `<line x1="${SEAT_X}" y1="${WHEEL_Y - 40}" x2="${SEAT_X}" y2="${SEAT_Y}" stroke="${BIKE_PALETTE.frame}" stroke-width="6" stroke-linecap="round"/>`, // seat tube
        `<line x1="${HANDLE_X}" y1="${WHEEL_Y - 20}" x2="${HANDLE_X}" y2="${HANDLE_Y}" stroke="${BIKE_PALETTE.frame}" stroke-width="6" stroke-linecap="round"/>`, // head tube
        `<line x1="${FRAME_R}" y1="${WHEEL_Y - 20}" x2="${HANDLE_X}" y2="${HANDLE_Y}" stroke="${BIKE_PALETTE.frame}" stroke-width="7" stroke-linecap="round"/>`, // top tube
      ].join(""),
    },
    { id: "seat", type: "rigid", bone: "seatPost", art: `<rect x="${SEAT_X - 26}" y="${SEAT_Y - 8}" width="52" height="10" rx="4" fill="${BIKE_PALETTE.seat}" stroke="${INK}" stroke-width="1.5"/><line x1="${SEAT_X}" y1="${SEAT_Y - 8}" x2="${SEAT_X}" y2="${SEAT_Y + 2}" stroke="${INK}" stroke-width="2"/>` },
    { id: "handlebar", type: "rigid", bone: "handleStem", art: `<line x1="${HANDLE_X - 28}" y1="${HANDLE_Y}" x2="${HANDLE_X + 28}" y2="${HANDLE_Y}" stroke="${BIKE_PALETTE.handle}" stroke-width="5" stroke-linecap="round"/><line x1="${HANDLE_X}" y1="${HANDLE_Y - 10}" x2="${HANDLE_X}" y2="${HANDLE_Y}" stroke="${BIKE_PALETTE.handle}" stroke-width="3"/>` },
    { id: "pedal", type: "rigid", bone: "crank", art: `<circle cx="${CRANK_X}" cy="${CRANK_ANCHOR_Y}" r="9" fill="#3a2a1e" stroke="${INK}" stroke-width="2"/><line x1="${CRANK_X - 7}" y1="${CRANK_ANCHOR_Y}" x2="${CRANK_X + 7}" y2="${CRANK_ANCHOR_Y}" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>` },
  ],
  anchors: {
    // Where the rider's hip goes when mounting.
    seat: { bone: "seatPost", at: [SEAT_X, SEAT_Y - 6] },
    // Where the rider's feet go (pedals, opposite sides of the crank).
    pedalF: { bone: "crank", at: [CRANK_X + 9, CRANK_ANCHOR_Y] },
    pedalB: { bone: "crank", at: [CRANK_X - 9, CRANK_ANCHOR_Y] },
    // Where the rider's hands go (handlebars).
    handlebar: { bone: "handleStem", at: [HANDLE_X, HANDLE_Y] },
  },
  controls: {},
  behaviors: [],
  clips: {
    // One wheel revolution per cycle: wheels turn a full circle, stride keeps
    // them rolling without sliding under `walkTo`/`vehicle`/`ride`.
    drive: {
      duration: 0.8,
      loop: true,
      stride: STRIDE,
      tracks: {
        "bones.wheelB.rotation": [[0, 0, "linear"], [0.8, 360, "linear"]],
        "bones.wheelF.rotation": [[0, 0, "linear"], [0.8, 360, "linear"]],
      },
    },
  },
} as unknown as ToonDoc;

const allCharacters: Record<string, ToonDoc> = { courier: courierDoc, woman: womanDoc, bicycle: bicycleDoc };

// ═════════════════════════════════════════════════════════════════════════════
// Props
// ═════════════════════════════════════════════════════════════════════════════

const packageArt = (o: { color?: string }) => `<rect x="-16" y="-30" width="32" height="60" rx="4" fill="${o.color ?? "#e8d4b8"}" stroke="${INK}" stroke-width="2"/><rect x="-12" y="-26" width="24" height="8" rx="2" fill="#d4a373"/><line x1="-16" y1="-22" x2="16" y2="-22" stroke="${INK}" stroke-width="1.5"/>`;

// ═════════════════════════════════════════════════════════════════════════════
// Sets (three distinct environments)
// ═════════════════════════════════════════════════════════════════════════════

const streetStreaks = Array.from({ length: 30 }, (_, i) => {
  const x = ((i * 97) % (W + 200)) - 100;
  const y = ((i * 131) % (H + 200)) - 100;
  const len = 12 + (i % 8);
  return `<line x1="${x}" y1="${y}" x2="${x - 3}" y2="${y + len}" stroke="#eef4fb" stroke-width="1" stroke-opacity="0.55"/>`;
}).join("");

const kit: Kit = {
  characters: allCharacters,
  cast: {
    courier: { name: "Courier", scale: 0.85, rig: courierRig, speed: { walk: 160, run: 300 } },
    woman: { name: "Mrs Hale", scale: 0.8, rig: womanRig, speed: { walk: 120, run: 200 } },
  },
  narrators: ["Narrator"],
  sets: {
    // ── Environment A — City street, evening ───────────────────────────────
    street: {
      ground: { near: GROUND },
      bounds: [-600, 0, W + 600, H],
      background: "#141828",
      layers: [
        { id: "sky", parallax: 0, z: -120, art: `<rect x="-600" y="-200" width="${W + 1200}" height="${H + 400}" fill="#141828"/>` },
        { id: "distant", parallax: 0.2, z: -90, art: `<g fill="#0e111d"><rect x="-300" y="320" width="200" height="240" rx="8"/><rect x="900" y="300" width="220" height="260" rx="8"/><rect x="1400" y="340" width="180" height="220" rx="8"/></g>` },
        { id: "buildings", parallax: 0.5, z: -70, art: `<g fill="#1a2030" stroke="#2a3248" stroke-width="2"><rect x="-100" y="260" width="160" height="300" rx="6"/><rect x="420" y="240" width="200" height="320" rx="6"/><rect x="760" y="280" width="140" height="280" rx="6"/></g>` },
        { id: "streetlights", parallax: 0.7, z: -50, art: `<g stroke="#5a6070" stroke-width="4"><line x1="200" y1="120" x2="200" y2="${GROUND}" stroke-linecap="round"/><circle cx="200" cy="100" r="22" fill="#2a2e3a"/><line x1="900" y1="140" x2="900" y2="${GROUND}" stroke-linecap="round"/><circle cx="900" cy="120" r="22" fill="#2a2e3a"/></g>` },
        { id: "street", z: -30, art: `<rect x="-900" y="${GROUND}" width="${W + 1800}" height="${H - GROUND + 40}" fill="#242a38"/><rect x="-900" y="532" width="${W + 1800}" height="8" fill="#3a4052"/><line x1="-900" y1="540" x2="${W + 900}" y2="540" stroke="#1a202c" stroke-width="2"/>` },
        { id: "streak", z: 210, parallax: 0, art: `<g>${streetStreaks}</g>` },
      ],
      marks: { left: { x: 100 }, right: { x: 1100 }, center: { x: 600 }, door: { x: 1050 } },
    },
    // ── Environment B — Apartment building exterior / lobby ────────────────
    building: {
      ground: { near: GROUND },
      bounds: [-600, 0, W + 600, H],
      background: "#121624",
      layers: [
        { id: "sky", parallax: 0, z: -120, art: `<rect x="-600" y="-200" width="${W + 1200}" height="${H + 400}" fill="#121624"/>` },
        { id: "building", parallax: 0.4, z: -80, art: `<g fill="#1c2232" stroke="#2c3448" stroke-width="2"><rect x="380" y="180" width="520" height="400" rx="10"/><rect x="380" y="180" width="520" height="30" rx="6" fill="#242c40"/><rect x="520" y="300" width="120" height="220" rx="6" fill="#161a26" stroke="${INK}" stroke-width="2"/><rect x="610" y="330" width="40" height="120" fill="#2a3246"/><rect x="480" y="230" width="60" height="80" rx="4" fill="#161a26" stroke="${INK}" stroke-width="2"/><rect x="660" y="250" width="60" height="80" rx="4" fill="#161a26" stroke="${INK}" stroke-width="2"/></g>` },
        { id: "door", z: 2, art: `<g fill="#4a3a2e" stroke="${INK}" stroke-width="2.5"><rect x="620" y="${GROUND - 210}" width="100" height="210" rx="6"/><circle cx="700" cy="${GROUND - 120}" r="7" fill="#d4a373"/></g>` },
        { id: "ground", z: -40, art: `<rect x="-900" y="${GROUND}" width="${W + 1800}" height="${H - GROUND + 40}" fill="#2a2e3c"/><line x1="-900" y1="${GROUND + 2}" x2="${W + 900}" y2="${GROUND + 2}" stroke="#3a4052" stroke-width="2"/>` },
      ],
      marks: { entrance: { x: 150 }, door: { x: 670 }, left: { x: 100 }, right: { x: 1100 } },
    },
    lobby: {
      ground: { near: GROUND },
      bounds: [-600, 0, W + 600, H],
      background: "#181c28",
      layers: [
        { id: "walls", z: -100, art: `<rect x="-600" y="-200" width="${W + 1200}" height="${H + 400}" fill="#181c28"/>` },
        { id: "floor", z: -60, art: `<rect x="-900" y="${GROUND}" width="${W + 1800}" height="${H - GROUND + 40}" fill="#303642"/><rect x="-900" y="${GROUND}" width="${W + 1800}" height="4" fill="#404858"/>` },
        { id: "elevator", z: -30, art: `<g fill="#242a36" stroke="${INK}" stroke-width="2.5"><rect x="820" y="${GROUND - 180}" width="140" height="180" rx="6"/><rect x="832" y="${GROUND - 168}" width="116" height="24" rx="3" fill="#161a22"/><circle cx="930" cy="${GROUND - 130}" r="7" fill="#d4a373"/><line x1="820" y1="${GROUND - 90}" x2="960" y2="${GROUND - 90}" stroke="${INK}" stroke-width="2"/></g>` },
        { id: "stairs", z: -20, art: `<g fill="#2a303e" stroke="${INK}" stroke-width="2"><rect x="200" y="${GROUND - 60}" width="200" height="60" rx="4"/><rect x="200" y="${GROUND - 100}" width="180" height="40" rx="4"/><rect x="200" y="${GROUND - 140}" width="160" height="40" rx="4"/><line x1="200" y1="${GROUND}" x2="400" y2="${GROUND}" stroke="${INK}" stroke-width="2"/><line x1="200" y1="${GROUND - 60}" x2="400" y2="${GROUND - 60}" stroke="${INK}" stroke-width="2"/><line x1="200" y1="${GROUND - 100}" x2="380" y2="${GROUND - 100}" stroke="${INK}" stroke-width="2"/><line x1="200" y1="${GROUND - 140}" x2="360" y2="${GROUND - 140}" stroke="${INK}" stroke-width="2"/></g>` },
        { id: "mailboxes", z: 1, art: `<g fill="#242a36" stroke="${INK}" stroke-width="2"><rect x="100" y="${GROUND - 100}" width="28" height="100" rx="3"/><rect x="140" y="${GROUND - 100}" width="28" height="100" rx="3"/><rect x="180" y="${GROUND - 100}" width="28" height="100" rx="3"/><circle cx="114" cy="${GROUND - 40}" r="3" fill="#d4a373"/><circle cx="154" cy="${GROUND - 40}" r="3" fill="#d4a373"/><circle cx="194" cy="${GROUND - 40}" r="3" fill="#d4a373"/></g>` },
      ],
      marks: { entrance: { x: 150 }, stairs: { x: 300 }, elevator: { x: 890 }, left: { x: 100 }, right: { x: 1100 }, "3B": { x: 500 } },
    },
    // ── Environment C — Elderly woman's apartment interior ─────────────────
    apartment: {
      ground: { near: GROUND },
      bounds: [-600, 0, W + 600, H],
      background: "#242230",
      layers: [
        { id: "walls", z: -120, art: `<rect x="-600" y="-200" width="${W + 1200}" height="${H + 400}" fill="#242230"/>` },
        { id: "floor", z: -70, art: `<rect x="-900" y="${GROUND}" width="${W + 1800}" height="${H - GROUND + 40}" fill="#3d364a"/><rect x="-900" y="${GROUND}" width="${W + 1800}" height="4" fill="#4a4258"/>` },
        { id: "window", z: -80, art: `<g fill="#0a0c14" stroke="#3a4052" stroke-width="3"><rect x="720" y="180" width="260" height="340" rx="10"/><rect x="740" y="200" width="220" height="300" fill="#06080e"/><line x1="850" y1="180" x2="850" y2="520" stroke="#3a4052" stroke-width="2"/><line x1="720" y1="340" x2="980" y2="340" stroke="#3a4052" stroke-width="2"/></g>` },
        { id: "clock", z: -40, art: `<g fill="#3a3240" stroke="${INK}" stroke-width="2"><circle cx="200" cy="220" r="50" rx="50"/><circle cx="200" cy="220" r="44" fill="#2a2430" stroke="${INK}" stroke-width="2"/><line x1="200" y1="220" x2="200" y2="170" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><line x1="200" y1="220" x2="240" y2="220" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><circle cx="200" cy="220" r="5" fill="${INK}"/></g>` },
        { id: "chair", z: 2, art: `<g fill="#4a3a2e" stroke="${INK}" stroke-width="2"><rect x="120" y="${GROUND - 110}" width="70" height="100" rx="4"/><rect x="120" y="${GROUND - 190}" width="70" height="10" rx="3"/><line x1="120" y1="${GROUND - 110}" x2="120" y2="${GROUND - 10}" stroke="${INK}" stroke-width="2"/><line x1="190" y1="${GROUND - 110}" x2="190" y2="${GROUND - 10}" stroke="${INK}" stroke-width="2"/></g>` },
        { id: "rug", z: -50, art: `<ellipse cx="400" cy="${GROUND + 20}" rx="180" ry="40" fill="#4a3a2e" opacity="0.5"/>` },
      ],
      marks: { window: { x: 840 }, clock: { x: 200 }, chair: { x: 150, seat: 110 }, door: { x: 100 }, center: { x: 500 }, left: { x: 100 }, right: { x: 1100 } },
    },
    hallway: {
      ground: { near: GROUND },
      bounds: [-600, 0, W + 600, H],
      background: "#202230",
      layers: [
        { id: "walls", z: -120, art: `<rect x="-600" y="-200" width="${W + 1200}" height="${H + 400}" fill="#202230"/>` },
        { id: "floor", z: -70, art: `<rect x="-900" y="${GROUND}" width="${W + 1800}" height="${H - GROUND + 40}" fill="#363848"/><rect x="-900" y="${GROUND}" width="${W + 1800}" height="4" fill="#464858"/>` },
        { id: "door3B", z: 2, art: `<g fill="#4a3a2e" stroke="${INK}" stroke-width="2.5"><rect x="700" y="${GROUND - 200}" width="90" height="200" rx="5"/><circle cx="775" cy="${GROUND - 110}" r="6" fill="#d4a373"/><rect x="700" y="${GROUND - 200}" width="90" height="10" rx="3" fill="#3a3026"/></g>` },
        { id: "door3A", z: 2, art: `<g fill="#4a3a2e" stroke="${INK}" stroke-width="2.5"><rect x="200" y="${GROUND - 200}" width="90" height="200" rx="5"/><circle cx="275" cy="${GROUND - 110}" r="6" fill="#d4a373"/></g>` },
        { id: "clock", z: -60, art: `<g fill="#3a3240" stroke="${INK}" stroke-width="2"><circle cx="950" cy="220" r="44" rx="44"/><circle cx="950" cy="220" r="38" fill="#2a2430" stroke="${INK}" stroke-width="2"/><line x1="950" y1="220" x2="950" y2="180" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><line x1="950" y1="220" x2="990" y2="220" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>` },
        { id: "rug", z: -50, art: `<ellipse cx="500" cy="${GROUND + 20}" rx="160" ry="38" fill="#4a3a2e" opacity="0.5"/>` },
      ],
      marks: { "3B": { x: 745 }, "3A": { x: 245 }, clock: { x: 950 }, left: { x: 100 }, right: { x: 1100 }, center: { x: 500 } },
    },
  },
  props: {
    package: { art: packageArt, radius: 30, points: { grip: [0, -28] }, carry: "down" },
  },
  vehicles: { bicycle: { character: "bicycle", scale: 1, speed: 340 } },
  width: W, height: H, fps: 24,
};

// ═════════════════════════════════════════════════════════════════════════════
// Lines — timed narration (estimated word timings, no audio)
// ═════════════════════════════════════════════════════════════════════════════

function timed(speaker: string, text: string, s: number, i: number): Line {
  let t = s;
  const words = text.split(/\s+/).map((w) => {
    const d = 0.12 + 0.045 * w.replace(/[^\p{L}]/gu, "").length;
    const word = { w, s: +t.toFixed(2), e: +(t + d).toFixed(2) };
    t += d + (/[,.!?;—]$/.test(w) ? 0.22 : 0.05);
    return word;
  });
  return { i, speaker, text, s, e: +(t + 0.3).toFixed(2), words };
}

const script: [string, string, number][] = [
  ["Narrator", "On a quiet city street at evening, a young bicycle courier rides toward his final delivery.", 0.5],
  ["Narrator", "The streetlights come on as the light fades.", 8.0],
  ["Narrator", "He checks the package strapped to his back — an important document, addressed to an elderly woman across town.", 12.0],
  ["Narrator", "A clock on a nearby tower chimes: he is running out of time.", 21.0],
  ["Narrator", "He hurries through the streets, the bicycle carrying him fast.", 26.0],
  ["Narrator", "He reaches an apartment building and leaves his bicycle by the door.", 34.0],
  ["Narrator", "He enters the lobby and looks for the right apartment.", 40.0],
  ["Narrator", "The elevator is out of order.", 47.0],
  ["Narrator", "He climbs the stairs, taking them two at a time, breathless and frustrated.", 52.0],
  ["Narrator", "He stops on a landing, checks the number, and keeps going.", 61.0],
  ["Narrator", "Inside an apartment, an elderly woman waits by the window, watching the street below.", 69.0],
  ["Narrator", "She checks the door, listens for footsteps.", 78.0],
  ["Narrator", "This package matters — she has been waiting all day.", 84.0],
  ["Narrator", "She looks at the clock, anxious, and returns to the window.", 90.0],
  ["Narrator", "The courier reaches her door at last.", 97.0],
  ["Narrator", "He knocks, out of breath.", 102.0],
  ["Narrator", "She opens it, surprised to see him so late.", 107.0],
  ["Narrator", "He hands over the package.", 114.0],
  ["Narrator", "She opens it and sees what is inside — her face changes, emotion breaking through, eyes filling.", 119.0],
  ["Narrator", "The courier sees her reaction, and his urgency softens into something quieter.", 129.0],
  ["Narrator", "They stand together for a moment — a nod, a smile, the quiet weight of what the delivery means.", 137.0],
  ["Narrator", "The courier turns to leave, no longer rushed, carrying a quiet satisfaction.", 147.0],
  ["Narrator", "Back on the city street, he mounts his bicycle and rides on, calmer now, the evening air around him.", 155.0],
  ["Narrator", "The delivery is done. He rides into the night, a little lighter than when he started.", 163.0],
];

const lines: Line[] = script.map(([who, text, s], i) => timed(who, text, s, i));

// ═════════════════════════════════════════════════════════════════════════════
// Staging — Director blocks, one per scene
// ═════════════════════════════════════════════════════════════════════════════

const staging: Staging = {
  animation: { anticipation: 1, life: 1, holds: 0.4 },
  camera: { style: "dynamic" },
  blocks: [
    // ═══ Environment A — City street, evening ═══
    // Scene 1: Establishing shot — city street at evening.
    {
      id: "street-establish", set: "street", from: 0, to: 1,
      cast: [{ id: "courier", at: "left", facing: "right", emotion: "calm" }],
      vehicles: [{ id: "bicycle", kind: "bicycle", at: "left", facing: "right" }],
      beats: [
        { line: 0, do: "camera", type: "wide", who: "courier" },
      ],
    },
    // Scene 2: Courier rides through the street, checks package, notices time, hurries.
    {
      id: "street-ride", set: "street", from: 1, to: 5,
      cast: [{ id: "courier", at: "left", facing: "right", emotion: "calm" }],
      vehicles: [{ id: "bicycle", kind: "bicycle", at: "left", facing: "right" }],
      props: [{ id: "package", kind: "package", heldBy: "courier" }],
      beats: [
        { line: 1, do: "camera", type: "follow", who: "courier" },
        { line: 1, do: "ride", who: "courier", vehicle: "bicycle", to: "center" },
        { line: 2, do: "camera", type: "close", who: "courier" },
        { line: 2, do: "look", who: "courier", target: "package" },
        { line: 2, do: "emotion", who: "courier", value: "determined" },
        { line: 3, do: "emotion", who: "courier", value: "annoyed" },
        { line: 3, do: "fx", type: "surprise", who: "courier" },
        { line: 4, do: "camera", type: "follow", who: "courier" },
        { line: 4, do: "ride", who: "courier", vehicle: "bicycle", to: "right" },
        { line: 4, do: "emotion", who: "courier", value: "determined" },
        { line: 5, do: "dismount", who: "courier", vehicle: "bicycle" },
        { line: 5, do: "camera", type: "medium", who: "courier" },
        { line: 5, do: "emotion", who: "courier", value: "determined" },
      ],
    },
    // ═══ Environment B — Apartment building ═══
    // Scene 4: Building exterior — enters the lobby.
    {
      id: "building-exterior", set: "building", from: 6, to: 7,
      cast: [{ id: "courier", at: "entrance", facing: "right", emotion: "determined" }],
      props: [{ id: "package", kind: "package", heldBy: "courier" }],
      beats: [
        { line: 6, do: "camera", type: "wide", who: "courier" },
        { line: 6, do: "enter", who: "courier", from: "left" },
        { line: 6, do: "camera", type: "follow", who: "courier" },
      ],
    },
    // Scene 5: Lobby — looks for apartment, elevator broken, climbs stairs, frustrated.
    {
      id: "building-lobby", set: "lobby", from: 7, to: 10,
      cast: [{ id: "courier", at: "entrance", facing: "right", emotion: "determined" }],
      props: [{ id: "package", kind: "package", heldBy: "courier" }],
      beats: [
        { line: 7, do: "camera", type: "medium", who: "courier" },
        { line: 7, do: "walk", who: "courier", to: "elevator" },
        { line: 7, do: "look", who: "courier", target: "elevator" },
        { line: 8, do: "emotion", who: "courier", value: "annoyed" },
        { line: 8, do: "fx", type: "anger", who: "courier" },
        { line: 8, do: "camera", type: "close", who: "courier" },
        { line: 9, do: "walk", who: "courier", to: "stairs" },
        { line: 9, do: "emotion", who: "courier", value: "determined" },
        { line: 9, do: "camera", type: "follow", who: "courier" },
        { line: 10, do: "walk", who: "courier", to: "right" },
        { line: 10, do: "emotion", who: "courier", value: "sleep" },
        { line: 10, do: "camera", type: "medium", who: "courier" },
      ],
    },
    // ═══ Environment C — Elderly woman's apartment ═══
    // Scene 6: Woman waits by the window, anxious.
    {
      id: "apartment-wait", set: "apartment", from: 10, to: 14,
      cast: [{ id: "woman", at: "window", facing: "left", emotion: "nervous" }],
      beats: [
        { line: 10, do: "camera", type: "medium", who: "woman" },
        { line: 11, do: "look", who: "woman", target: "door" },
        { line: 11, do: "emotion", who: "woman", value: "nervous" },
        { line: 11, do: "fx", type: "sweat", who: "woman" },
        { line: 12, do: "gesture", who: "woman", clip: "think" },
        { line: 12, do: "camera", type: "close", who: "woman" },
        { line: 13, do: "look", who: "woman", target: "clock" },
        { line: 13, do: "emotion", who: "woman", value: "scared" },
        { line: 13, do: "fx", type: "anger", who: "woman" },
        { line: 13, do: "camera", type: "close", who: "woman" },
      ],
    },
    // Scene 7: Courier reaches her door, knocks.
    {
      id: "apartment-approach", set: "hallway", from: 14, to: 16,
      cast: [{ id: "courier", at: "right", facing: "left", emotion: "sleep" }],
      props: [{ id: "package", kind: "package", heldBy: "courier" }],
      beats: [
        { line: 14, do: "camera", type: "medium", who: "courier" },
        { line: 14, do: "walk", who: "courier", to: "3B" },
        { line: 15, do: "camera", type: "close", who: "courier" },
        { line: 15, do: "emotion", who: "courier", value: "sleep" },
        { line: 15, do: "gesture", who: "courier", clip: "present" },
      ],
    },
    // Scene 8: Woman opens the door, package is handed over.
    {
      id: "apartment-open", set: "apartment", from: 16, to: 17,
      cast: [
        { id: "woman", at: "door", facing: "right", emotion: "surprised" },
        { id: "courier", at: "right", facing: "left", emotion: "sleep" },
      ],
      props: [{ id: "package", kind: "package", heldBy: "courier" }],
      beats: [
        { line: 16, do: "camera", type: "two-shot", who: ["woman", "courier"] },
        { line: 16, do: "emotion", who: "woman", value: "surprised" },
        { line: 16, do: "fx", type: "surprise", who: "woman" },
        { line: 17, do: "give", who: "courier", to: "woman", prop: "package" },
        { line: 17, do: "camera", type: "close", who: "woman" },
      ],
    },
    // Scene 9: She opens the package, becomes emotional.
    {
      id: "apartment-emotion", set: "apartment", from: 17, to: 19,
      cast: [{ id: "woman", at: "center", facing: "front", emotion: "surprised" }, { id: "courier", at: "right", facing: "left", emotion: "sleep" }],
      props: [{ id: "package", kind: "package", heldBy: "woman" }],
      beats: [
        { line: 18, do: "camera", type: "close", who: "woman" },
        { line: 18, do: "emotion", who: "woman", value: "sad" },
        { line: 18, do: "gesture", who: "woman", clip: "cry" },
        { line: 18, do: "fx", type: "sparkle", who: "woman" },
        { line: 19, do: "look", who: "courier", target: "woman" },
        { line: 19, do: "emotion", who: "courier", value: "calm" },
        { line: 19, do: "camera", type: "close", who: "courier" },
      ],
    },
    // Scene 10: Quiet human moment together.
    {
      id: "apartment-moment", set: "apartment", from: 19, to: 20,
      cast: [{ id: "woman", at: "center", facing: "right", emotion: "calm" }, { id: "courier", at: "right", facing: "left", emotion: "calm" }],
      props: [{ id: "package", kind: "package", heldBy: "woman" }],
      beats: [
        { line: 20, do: "camera", type: "two-shot", who: ["woman", "courier"] },
        { line: 20, do: "emotion", who: "woman", value: "happy" },
        { line: 20, do: "emotion", who: "courier", value: "happy" },
        { line: 20, do: "fx", type: "sparkle", x: 600, y: 400 },
        { line: 20, do: "camera", type: "push-in", who: ["woman", "courier"] },
      ],
    },
    // Scene 11: Courier turns to leave.
    {
      id: "apartment-leave", set: "hallway", from: 20, to: 21,
      cast: [{ id: "courier", at: "3B", facing: "right", emotion: "happy" }],
      beats: [
        { line: 21, do: "camera", type: "medium", who: "courier" },
        { line: 21, do: "face", who: "courier", direction: "right" },
        { line: 21, do: "emotion", who: "courier", value: "serene" },
        { line: 21, do: "walk", who: "courier", to: "right" },
        { line: 21, do: "camera", type: "follow", who: "courier" },
      ],
    },
    // ═══ Final scene — back to the city street ═══
    // Scene 12: Mounts bicycle, rides on into the night.
    {
      id: "street-final", set: "street", from: 21, to: 23,
      cast: [{ id: "courier", at: "left", facing: "right", emotion: "serene" }],
      vehicles: [{ id: "bicycle", kind: "bicycle", at: "left", facing: "right" }],
      beats: [
        { line: 22, do: "camera", type: "wide", who: "courier" },
        { line: 22, do: "ride", who: "courier", vehicle: "bicycle", to: "right" },
        { line: 22, do: "camera", type: "follow", who: "courier" },
        { line: 22, do: "emotion", who: "courier", value: "serene" },
        { line: 23, do: "camera", type: "wide", who: "courier" },
        { line: 23, do: "ride", who: "courier", vehicle: "bicycle", to: "right" },
        { line: 23, do: "camera", type: "follow", who: "courier" },
      ],
    },
  ],
};

// ═════════════════════════════════════════════════════════════════════════════
// Validate + generate
// ═════════════════════════════════════════════════════════════════════════════

const issues = check(staging, lines, kit, { strict: true });
for (const i of issues) console.log(`[${i.severity}] ${i.where}: ${i.message}`);
if (issues.some((i) => i.severity === "error")) process.exit(1);
console.log(`check: ${issues.length} issue(s), no errors.`);

const { sequence, scenes } = direct(staging, lines, kit);

for (const [id, doc] of Object.entries(allCharacters)) {
  writeFileSync(join(dir, "characters", `${id}.toon.json`), JSON.stringify(doc, null, 2));
}
for (const [id, scene] of Object.entries(scenes)) {
  const doc = { ...scene, characters: Object.fromEntries(Object.keys(scene.characters).map((c) => [c, `./characters/${c}.toon.json`])) };
  writeFileSync(join(dir, `${id}.scene.json`), JSON.stringify(doc, null, 2));
}
writeFileSync(join(dir, "sequence.sequence.json"), JSON.stringify({ ...sequence, scenes: Object.fromEntries(Object.keys(sequence.scenes).map((id) => [id, `./${id}.scene.json`])) }, null, 2));

console.log(`Written: ${Object.keys(allCharacters).length} characters, ${Object.keys(scenes).length} scenes, 1 sequence`);
console.log(`Total duration: ${sequence.duration}s`);
sequence.shots.forEach((s: any) => console.log(`  shot: scene=${s.scene} from=${s.from} dur=${s.duration}`));
