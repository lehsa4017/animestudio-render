/**
 * Production: "The Last Train Ticket" — the official animeStudio Director workflow.
 *
 * Story: on a cold evening, a young man rushes into a nearly empty station. He finds an elderly
 * woman searching anxiously beside a bench, helps her look, and they find a small envelope with
 * her husband's old photograph and a last train ticket. Through her expressions and gestures she
 * shows him she must reach the town where she first met her husband. He helps her to the platform,
 * the evening train arrives, she smiles her thanks and boards. He watches the train leave, then
 * finds a second photograph left on the bench: her and her husband, young and happy. He sits and
 * smiles, understanding he helped preserve a precious memory.
 *
 * Everything is staged with the documented Director beats only (Kit + Lines + Staging -> check()
 * -> direct()); the generated scenes and sequence are not edited by hand.
 *
 *   npx tsx productions/the-last-train-ticket/build.ts
 */
import { join } from "node:path";
import { writeFileSync, mkdirSync } from "node:fs";
import type { ToonDoc } from "@anime-studio/core";
import { type CartoonLook, cartoonCharacter, cartoonInfo } from "@anime-studio/kit";
import { type Kit, type Line, type Staging, check, describeKit, direct } from "@anime-studio/director";

const dir = join(process.cwd(), "productions/the-last-train-ticket");
const W = 1280, H = 720;
const HALL_GROUND = 600;
const PLAT_GROUND = 606;
const INK = "#241f2e";

mkdirSync(dir, { recursive: true });
mkdirSync(join(dir, "characters"), { recursive: true });

// ════════════════════════════════════════════════════════════════════════════════════════════
// CAST — two recurring characters built with the official kit (anime register)
// ════════════════════════════════════════════════════════════════════════════════════════════
const theoLook: CartoonLook = {
  name: "Theo",
  build: "man",
  skin: "#e8b48f",
  hair: "animeShort",
  hairColor: "#2c2420",
  top: "jacket",
  topColor: "#efe6d2", // cream shirt
  top2: "#2f6f7a", // teal jacket
  bottom: "pants",
  bottomColor: "#2b3446",
  shoes: "sneakers",
  shoeColor: "#d9d2c4",
};
const elenaLook: CartoonLook = {
  name: "Elena",
  build: "elder",
  female: true,
  skin: "#e6c2a6",
  hair: "bun",
  hairColor: "#d6d0c8",
  top: "cardigan",
  topColor: "#f0dcc2", // cream blouse
  top2: "#8a3f55", // plum cardigan
  bottom: "longSkirt",
  bottomColor: "#3f3a52",
  shoes: "dress",
  shoeColor: "#6a4a3a",
  glasses: true,
  wrinkles: true,
};
const theoDoc = cartoonCharacter(theoLook, { style: "anime" });
const elenaDoc = cartoonCharacter(elenaLook, { style: "anime" });

// ════════════════════════════════════════════════════════════════════════════════════════════
// THE TRAIN — a hand-written rig (FORMAT §2; the kit has no train builder), as in the
// documented custom-rig path: `drive` (stride-matched wheels + brake dip) and `open`/`close`
// door clips for the Director's `fixture` / door beats, plus a `door` anchor at the doorway.
// ════════════════════════════════════════════════════════════════════════════════════════════
const WHEEL_R = 45;
const WHEEL_Y = -WHEEL_R;
const STRIDE = 2 * Math.PI * WHEEL_R;
const BODY_L = -450, BODY_R = 450, BODY_TOP = -400, BODY_BOTTOM = -85;
const DOOR_L = 42, DOOR_R = 128, DOOR_TOP = -368, DOOR_BOTTOM = -112;
const DOOR_W = DOOR_R - DOOR_L;
const DOOR_SLIDE = 94;

function trainWheel(cx: number): string {
  const spokes = [0, 45, 90, 135]
    .map((a) => {
      const r = (a * Math.PI) / 180;
      const x = Math.cos(r) * WHEEL_R, y = Math.sin(r) * WHEEL_R;
      return `<line x1="${cx + x * 0.28}" y1="${WHEEL_Y + y * 0.28}" x2="${cx + x * 0.85}" y2="${WHEEL_Y + y * 0.85}" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
    })
    .join("");
  return `<circle cx="${cx}" cy="${WHEEL_Y}" r="${WHEEL_R}" fill="#1c222e" stroke="${INK}" stroke-width="2.4"/><circle cx="${cx}" cy="${WHEEL_Y}" r="${WHEEL_R - 10}" fill="none" stroke="#39424f" stroke-width="4"/>${spokes}<circle cx="${cx}" cy="${WHEEL_Y}" r="9" fill="#39424f" stroke="${INK}" stroke-width="2.4"/>`;
}
const trainWin = (x: number, y: number, w: number, h: number) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#ffd98a" stroke="${INK}" stroke-width="2.4"/><rect x="${x + 6}" y="${y + 6}" width="${w * 0.42}" height="${h - 12}" rx="6" fill="#fff0c2"/><line x1="${x + w / 2}" y1="${y + 4}" x2="${x + w / 2}" y2="${y + h - 4}" stroke="${INK}" stroke-width="2.4"/>`;

const trainDoc: ToonDoc = {
  format: "toon",
  version: 1,
  name: "train",
  meta: {
    description:
      "Evening commuter train, side view: a `drive` cycle (stride-matched wheels, a bob on the body), a `brake` dip, and the `open` / `close` door clips the Director plays as a passenger boards.",
  },
  palette: {},
  skeleton: [
    { id: "root" },
    { id: "ground" },
    { id: "body", parent: "ground", from: [0, BODY_BOTTOM], to: [0, BODY_TOP] },
    { id: "wheel1", parent: "ground", from: [-300, WHEEL_Y] },
    { id: "wheel2", parent: "ground", from: [-190, WHEEL_Y] },
    { id: "wheel3", parent: "ground", from: [190, WHEEL_Y] },
    { id: "wheel4", parent: "ground", from: [300, WHEEL_Y] },
    { id: "doorA", parent: "body", from: [DOOR_L, DOOR_TOP], to: [DOOR_L + DOOR_W, DOOR_TOP] },
  ],
  parts: [
    { id: "shadow", type: "rigid", bone: "ground", art: `<ellipse cx="0" cy="-2" rx="470" ry="11" fill="#101521"/>` },
    { id: "wheel1", type: "rigid", bone: "wheel1", art: trainWheel(-300) },
    { id: "wheel2", type: "rigid", bone: "wheel2", art: trainWheel(-190) },
    { id: "wheel3", type: "rigid", bone: "wheel3", art: trainWheel(190) },
    { id: "wheel4", type: "rigid", bone: "wheel4", art: trainWheel(300) },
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
        `<rect x="${BODY_L}" y="${BODY_TOP}" width="${BODY_R - BODY_L}" height="${BODY_BOTTOM - BODY_TOP}" rx="28" fill="#2f5d86" stroke="${INK}" stroke-width="2.4"/>`,
        `<rect x="${BODY_L + 6}" y="${BODY_TOP + 6}" width="${BODY_R - BODY_L - 12}" height="16" rx="8" fill="#1e3c55"/>`,
        `<rect x="${BODY_L}" y="-108" width="${BODY_R - BODY_L}" height="23" fill="#d8a93a"/>`,
        `<rect x="${BODY_L}" y="-108" width="${BODY_R - BODY_L}" height="3" fill="#b8882e"/>`,
        trainWin(-410, -350, 60, 80),
        trainWin(-310, -350, 60, 80),
        trainWin(-210, -350, 60, 80),
        trainWin(-110, -350, 60, 80),
        `<rect x="200" y="-355" width="220" height="100" rx="10" fill="#20364d" stroke="${INK}" stroke-width="2.4"/><rect x="214" y="-341" width="90" height="72" rx="6" fill="#ffe2a0"/><rect x="316" y="-341" width="90" height="72" rx="6" fill="#ffe2a0"/>`,
        `<rect x="${DOOR_L}" y="-370" width="${DOOR_R - DOOR_L}" height="${DOOR_BOTTOM - -370}" fill="#12161f" stroke="${INK}" stroke-width="2.4"/>`,
        `<circle cx="432" cy="-130" r="13" fill="#ffd97a" stroke="${INK}" stroke-width="2.4"/><circle cx="432" cy="-130" r="5" fill="#fff3c8"/>`,
        `<line x1="404" y1="-150" x2="404" y2="-110" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
        `<rect x="-440" y="-398" width="880" height="9" rx="4" fill="#1b3550"/>`,
      ].join(""),
    },
    {
      id: "door",
      type: "rigid",
      bone: "doorA",
      art: [
        `<rect x="${DOOR_L}" y="${DOOR_TOP}" width="${DOOR_R - DOOR_L}" height="${DOOR_BOTTOM - DOOR_TOP}" rx="8" fill="#2f5d86" stroke="${INK}" stroke-width="2.4"/>`,
        `<rect x="${DOOR_L + 14}" y="${DOOR_TOP + 18}" width="58" height="66" rx="8" fill="#ffd98a" stroke="${INK}" stroke-width="2.4"/>`,
        `<line x1="${(DOOR_L + DOOR_R) / 2}" y1="${DOOR_TOP + 4}" x2="${(DOOR_L + DOOR_R) / 2}" y2="${DOOR_BOTTOM - 4}" stroke="${INK}" stroke-width="2"/>`,
      ].join(""),
    },
  ],
  anchors: { door: { bone: "ground", at: [85, 0] } },
  controls: {},
  behaviors: [],
  clips: {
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
    brake: {
      duration: 0.6,
      tracks: {
        "bones.body.y": [[0, 0], [0.3, 3], [0.6, 0]],
        "bones.body.rotation": [[0, 0], [0.3, -0.8], [0.6, 0]],
      },
    },
    open: {
      duration: 0.7,
      tracks: { "bones.doorA.y": [[0, 0], [0.7, DOOR_SLIDE, "sineInOut"]] },
    },
    close: {
      duration: 0.5,
      tracks: { "bones.doorA.y": [[0, DOOR_SLIDE], [0.5, 0, "sineInOut"]] },
    },
  },
} as unknown as ToonDoc;

// ── The station clock: a small scenery rig (a set fixture) whose second hand ticks ──────────
const clockTicks = Array.from({ length: 12 }, (_, i) => {
  const a = (i * 30 * Math.PI) / 180;
  return `<line x1="${Math.sin(a) * 36}" y1="${-Math.cos(a) * 36}" x2="${Math.sin(a) * 42}" y2="${-Math.cos(a) * 42}" stroke="${INK}" stroke-width="3"/>`;
}).join("");
const clockHour = (232.5 * Math.PI) / 180, clockMinute = (270 * Math.PI) / 180; // 7:45 in the evening
const clockDoc: ToonDoc = {
  format: "toon",
  version: 1,
  name: "clock",
  skeleton: [{ id: "root" }, { id: "second", parent: "root", from: [0, 0], to: [0, -30] }],
  parts: [
    {
      id: "rim",
      type: "rigid",
      bone: "root",
      art: `<circle r="52" fill="#7d6c58" stroke="${INK}" stroke-width="4"/><circle r="46" fill="#f4ecd8" stroke="${INK}" stroke-width="3"/>${clockTicks}`,
    },
    {
      id: "hands",
      type: "rigid",
      bone: "root",
      art: `<line x1="0" y1="0" x2="${Math.sin(clockHour) * 23}" y2="${-Math.cos(clockHour) * 23}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><line x1="0" y1="0" x2="${Math.sin(clockMinute) * 34}" y2="${-Math.cos(clockMinute) * 34}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle r="5" fill="#b23a3a" stroke="${INK}" stroke-width="2"/>`,
    },
    { id: "secondHand", type: "rigid", bone: "second", art: `<line x1="0" y1="6" x2="0" y2="-38" stroke="#b23a3a" stroke-width="3" stroke-linecap="round"/>` },
  ],
  anchors: {},
  controls: {},
  behaviors: [],
  clips: { loop: { duration: 60, loop: true, tracks: { "bones.second.rotation": [[0, 0, "linear"], [60, 360, "linear"]] } } },
} as unknown as ToonDoc;

// ════════════════════════════════════════════════════════════════════════════════════════════
// PROPS — drawn around their origin, no `back` (the audience sees the photograph, ticket…)
// ════════════════════════════════════════════════════════════════════════════════════════════
const ENVELOPE_ART = `
<g stroke="${INK}" stroke-width="2.6" stroke-linejoin="round">
  <rect x="-28" y="-19" width="56" height="38" rx="4" fill="#efe3c8"/>
  <path d="M-28 -16 L0 4 L28 -16" fill="none" stroke="#b8a17e" stroke-width="2.4"/>
  <circle cx="0" cy="4" r="5" fill="#b23a3a" stroke="${INK}" stroke-width="2"/>
</g>`;
const PHOTO_ART = `
<g stroke="${INK}" stroke-width="3" stroke-linejoin="round" transform="translate(0,-46)">
  <rect x="-34" y="-44" width="68" height="88" rx="3" fill="#efe3c8"/>
  <rect x="-28" y="-38" width="56" height="76" fill="#b8a27c"/>
  <path d="M-26 38 C-26 20 -12 13 0 13 C12 13 26 20 26 38 Z" fill="#6f5b44"/>
  <circle cx="0" cy="-8" r="15" fill="#e8d2ae"/>
  <path d="M-17 -14 C-16 -31 16 -31 17 -14 Z" fill="#5a4632"/>
  <rect x="-22" y="-18" width="44" height="7" rx="3" fill="#4a3828"/>
  <circle cx="-6" cy="-8" r="2" fill="#2a2233" stroke="none"/>
  <circle cx="6" cy="-8" r="2" fill="#2a2233" stroke="none"/>
  <path d="M-6 2 Q0 7 6 2" fill="none" stroke="#4a3828" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M-34 -44 h14 M-34 -44 v14 M34 -44 h-14 M34 -44 v14 M-34 44 h14 M-34 44 v-14 M34 44 h-14 M34 44 v-14" stroke="#8a6a44" stroke-width="2.5"/>
</g>`;
const PHOTO2_ART = `
<g stroke="${INK}" stroke-width="3" stroke-linejoin="round" transform="translate(0,-48)">
  <rect x="-36" y="-46" width="72" height="92" rx="3" fill="#efe3c8"/>
  <rect x="-30" y="-40" width="60" height="80" fill="#bda784"/>
  <!-- the young husband in his cap -->
  <path d="M-28 40 C-28 24 -18 18 -8 18 C2 18 10 24 10 40 Z" fill="#6f5b44"/>
  <circle cx="-9" cy="2" r="13" fill="#e8d2ae"/>
  <path d="M-24 -4 C-23 -19 5 -19 6 -4 Z" fill="#5a4632"/>
  <rect x="-27" y="-8" width="37" height="6" rx="3" fill="#4a3828"/>
  <circle cx="-14" cy="2" r="1.8" fill="#2a2233" stroke="none"/>
  <circle cx="-4" cy="2" r="1.8" fill="#2a2233" stroke="none"/>
  <path d="M-14 10 Q-9 14 -4 10" fill="none" stroke="#4a3828" stroke-width="2.2" stroke-linecap="round"/>
  <!-- the young wife with her hair pinned up -->
  <path d="M8 40 C8 26 16 20 26 20 C36 20 44 26 44 40 Z" fill="#8a3f55"/>
  <circle cx="26" cy="4" r="12" fill="#f0d2b4"/>
  <circle cx="26" cy="-11" r="8" fill="#6a4a36"/>
  <path d="M13 0 C14 -14 38 -14 39 0 C34 -6 18 -6 13 0 Z" fill="#6a4a36"/>
  <circle cx="21" cy="4" r="1.8" fill="#2a2233" stroke="none"/>
  <circle cx="31" cy="4" r="1.8" fill="#2a2233" stroke="none"/>
  <path d="M21 11 Q26 15 31 11" fill="none" stroke="#8a3f55" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M-36 -46 h14 M-36 -46 v14 M36 -46 h-14 M36 -46 v14 M-36 46 h14 M-36 46 v-14 M36 46 h-14 M36 46 v-14" stroke="#8a6a44" stroke-width="2.5"/>
</g>`;
const TICKET_ART = `
<g stroke="${INK}" stroke-width="2.6" stroke-linejoin="round">
  <rect x="-38" y="-18" width="76" height="36" rx="4" fill="#f2d79a"/>
  <line x1="20" y1="-18" x2="20" y2="18" stroke="#b08a4a" stroke-width="2" stroke-dasharray="4 4"/>
  <rect x="-30" y="-11" width="42" height="6" rx="3" fill="#8a5a2b" stroke="none"/>
  <rect x="-30" y="0" width="30" height="5" rx="2.5" fill="#b08a4a" stroke="none"/>
  <circle cx="29" cy="0" r="5" fill="none" stroke="#8a5a2b" stroke-width="2"/>
</g>`;

/** Solid colour of `fg` at `a` over `bg` — lets the art keep soft tints without `opacity` groups,
 *  which resvg draws on a layer of their own (and the CLI guards with a canvas-sized pad: very slow). */
const mix = (fg: string, bg: string, a: number) => {
  const h = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const [r1, g1, b1] = h(fg), [r2, g2, b2] = h(bg);
  const c = (x: number, y: number) => Math.round(x * a + y * (1 - a)).toString(16).padStart(2, "0");
  return `#${c(r1, r2)}${c(g1, g2)}${c(b1, b2)}`;
};

// ════════════════════════════════════════════════════════════════════════════════════════════
// SET 1 — the station hall (cold evening, warm lamps, old clock, wooden bench)
// ════════════════════════════════════════════════════════════════════════════════════════════
function hallWindow(cx: number): string {
  const L = cx - 91, R = cx + 91;
  const specks = [
    [cx - 52, 118], [cx + 24, 96], [cx - 18, 170], [cx + 58, 198], [cx - 60, 244], [cx + 10, 286], [cx + 64, 150],
  ]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${2 + ((x + y) % 2)}" fill="${mix("#e8f0ff", "#2a3d6e", 0.8)}"/>`)
    .join("");
  return `
  <path d="M${L} 340 V150 A91 91 0 0 1 ${R} 150 V340 Z" fill="#22335c" stroke="#6a7a86" stroke-width="10"/>
  <path d="M${L + 11} 330 V155 A80 80 0 0 1 ${R - 11} 155 V330 Z" fill="#2a3d6e"/>
  <path d="M${L + 11} 330 V268 H${R - 11} V330 Z" fill="#5a4a80"/>
  <path d="M${cx - 62} 252 Q${cx - 34} 214 ${cx - 12} 250 Q${cx + 16} 222 ${cx + 40} 254 L${cx + 40} 268 L${cx - 62} 268 Z" fill="#1b2748"/>
  ${specks}
  <g stroke="#6a7a86" stroke-width="6"><line x1="${cx}" y1="70" x2="${cx}" y2="340"/><line x1="${L}" y1="230" x2="${R}" y2="230"/></g>
  <rect x="${L - 14}" y="340" width="${R - L + 28}" height="14" rx="3" fill="#7d6c58" stroke="${INK}" stroke-width="3"/>`;
}
const hallClock = (cx: number, cy: number, r: number) => {
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const a = (i * 30 * Math.PI) / 180;
    return `<line x1="${cx + Math.sin(a) * (r - 10)}" y1="${cy - Math.cos(a) * (r - 10)}" x2="${cx + Math.sin(a) * (r - 4)}" y2="${cy - Math.cos(a) * (r - 4)}" stroke="${INK}" stroke-width="3"/>`;
  }).join("");
  // 7:45 in the evening — the last train is close
  const hour = (232.5 * Math.PI) / 180, minute = (270 * Math.PI) / 180;
  return `
  <circle cx="${cx}" cy="${cy}" r="${r + 6}" fill="#7d6c58" stroke="${INK}" stroke-width="4"/>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="#f4ecd8" stroke="${INK}" stroke-width="3"/>
  ${ticks}
  <line x1="${cx}" y1="${cy}" x2="${cx + Math.sin(hour) * r * 0.5}" y2="${cy - Math.cos(hour) * r * 0.5}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
  <line x1="${cx}" y1="${cy}" x2="${cx + Math.sin(minute) * r * 0.74}" y2="${cy - Math.cos(minute) * r * 0.74}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
  <circle cx="${cx}" cy="${cy}" r="5" fill="#b23a3a" stroke="${INK}" stroke-width="2"/>`;
};
const hallLamp = (x: number) =>
  `<g><line x1="${x}" y1="0" x2="${x}" y2="62" stroke="#17202a" stroke-width="4"/><circle cx="${x}" cy="98" r="112" fill="url(#hallLampGlow)"/><path d="M${x - 28} 62 H${x + 28} L${x + 15} 86 H${x - 15} Z" fill="#26313b" stroke="#17202a" stroke-width="3"/><ellipse cx="${x}" cy="89" rx="13" ry="7" fill="#ffe2a0"/></g>`;
const hallBoard = (x: number, y: number) => {
  const rows = [
    ["#ffd98a", 44], ["#8ee08a", 56], ["#ffd98a", 38], ["#ff9d7a", 48],
  ];
  return `<g stroke="${INK}" stroke-width="3"><rect x="${x}" y="${y}" width="124" height="96" rx="8" fill="#101722"/><rect x="${x + 12}" y="${y + 12}" width="16" height="16" rx="3" fill="#d8a93a" stroke="none"/>${rows
    .map(([c, w], i) => `<rect x="${x + 36}" y="${y + 14 + i * 20}" width="${w as number}" height="9" rx="4" fill="${c}" stroke="none"/>`)
    .join("")}<line x1="${x + 62}" y1="${y}" x2="${x + 62}" y2="${y - 14}" stroke="#2e3a46" stroke-width="4"/></g>`;
};
const hallBench = (cx: number, seatH: number) => {
  const seatY = HALL_GROUND - seatH; // 512
  const L = cx - 208, R = cx + 208;
  return `
  <g stroke="${INK}" stroke-width="4" stroke-linejoin="round">
    <ellipse cx="${cx}" cy="${HALL_GROUND}" rx="236" ry="12" fill="#49413a" stroke="none"/>
    <rect x="${L + 22}" y="${seatY + 8}" width="14" height="${seatH - 8}" fill="#5a3f2c"/>
    <rect x="${R - 36}" y="${seatY + 8}" width="14" height="${seatH - 8}" fill="#5a3f2c"/>
    <rect x="${L + 8}" y="${seatY - 146}" width="${R - L - 16}" height="22" rx="8" fill="#a06f45"/>
    <rect x="${L + 8}" y="${seatY - 108}" width="${R - L - 16}" height="22" rx="8" fill="#a06f45"/>
    <rect x="${L + 8}" y="${seatY - 70}" width="${R - L - 16}" height="22" rx="8" fill="#a06f45"/>
    <rect x="${L - 8}" y="${seatY}" width="${R - L + 16}" height="22" rx="8" fill="#b07a4c"/>
    <rect x="${L - 8}" y="${seatY - 74}" width="18" height="76" rx="7" fill="#8a5d3b"/>
    <rect x="${R - 10}" y="${seatY - 74}" width="18" height="76" rx="7" fill="#8a5d3b"/>
    <rect x="${L + 2}" y="${seatY + 22}" width="16" height="${seatH - 22}" fill="#5a3f2c"/>
    <rect x="${R - 18}" y="${seatY + 22}" width="16" height="${seatH - 22}" fill="#5a3f2c"/>
  </g>`;
};

const hallSet = {
  ground: { near: HALL_GROUND },
  bounds: [-150, 0, W + 150, H] as [number, number, number, number],
  background: "#1d2530",
  mood: "evening",
  fixtures: [{ id: "wallClock", character: "clock", mark: "clock", scale: 1, z: -95, clip: "loop", twos: false }],
  layers: [
    {
      id: "wall",
      parallax: 0,
      z: -100,
      art: `
        <defs><radialGradient id="hallLampGlow"><stop offset="0" stop-color="#ffcf8a" stop-opacity="0.20"/><stop offset="0.55" stop-color="#ffcf8a" stop-opacity="0.08"/><stop offset="1" stop-color="#ffcf8a" stop-opacity="0"/></radialGradient></defs>
        <rect x="-200" y="-100" width="1680" height="820" fill="#34434f"/>
        <rect x="-200" y="-100" width="1680" height="52" fill="#212b34"/>
        <rect x="-200" y="46" width="1680" height="8" fill="#4a5a66"/>
        <rect x="286" y="54" width="28" height="372" fill="#3b4c5a"/>
        <rect x="956" y="54" width="28" height="372" fill="#3b4c5a"/>
        <rect x="-200" y="424" width="1680" height="20" fill="#6b5a48"/>
        <rect x="-200" y="444" width="1680" height="160" fill="#493f37"/>
        ${Array.from({ length: 21 }, (_, i) => `<line x1="${-120 + i * 74}" y1="446" x2="${-120 + i * 74}" y2="600" stroke="#3d352e" stroke-width="2.5"/>`).join("")}
        ${hallWindow(155)}
        ${hallWindow(1125)}
        ${hallBoard(648, 78)}
        ${hallLamp(330)}
        ${hallLamp(980)}
      `,
    },
    {
      id: "floor",
      parallax: 1,
      z: -50,
      art: `
        <rect x="-400" y="${HALL_GROUND}" width="2100" height="160" fill="#5b5148"/>
        <rect x="-400" y="${HALL_GROUND}" width="2100" height="5" fill="#3d352e"/>
        ${[24, 52, 88].map((d) => `<line x1="-400" y1="${HALL_GROUND + d}" x2="1700" y2="${HALL_GROUND + d}" stroke="#4b423b" stroke-width="2.5"/>`).join("")}
        ${Array.from({ length: 12 }, (_, i) => `<line x1="${-40 + i * 122}" y1="${HALL_GROUND + 4}" x2="${-64 + i * 122}" y2="${HALL_GROUND + 120}" stroke="#4b423b" stroke-width="2.5"/>`).join("")}
        <rect x="-400" y="${HALL_GROUND - 12}" width="2100" height="14" fill="#4c443c"/>
      `,
    },
    { id: "bench", parallax: 1, z: -15, art: hallBench(660, 88) },
  ],
  marks: {
    left: { x: 250 },
    helpSpot: { x: 430 },
    bench: { x: 720 },
    benchSeat: { x: 700, seat: 88 },
    envelopeSpot: { x: 530 },
    seatTop: { x: 560, y: HALL_GROUND - 88 },
    benchTop: { x: 820, y: HALL_GROUND - 88 },
    benchPhoto: { x: 800, y: HALL_GROUND - 88 },
    floorL: { x: 360, y: HALL_GROUND },
    floorR: { x: 960, y: HALL_GROUND },
    clock: { x: 860, y: 124 },
    platformGate: { x: 1245, y: 380 },
    doorLeft: { x: 120, y: 560 },
  },
  lighting: {
    ambient: { color: "#1c2550", opacity: 0.22 },
    lights: [
      { id: "lampL", type: "point", x: 330, y: 90, radius: 430, glow: 0.42, color: "#ffcf8a", flicker: { amount: 0.04 } },
      { id: "lampR", type: "point", x: 980, y: 90, radius: 430, glow: 0.42, color: "#ffcf8a", flicker: { amount: 0.04 } },
    ],
    vignette: { color: "#000", opacity: 0.38 },
  },
};

// ════════════════════════════════════════════════════════════════════════════════════════════
// SET 2 — the open platform (dusk sky, snowy town, canopy, rails)
// ════════════════════════════════════════════════════════════════════════════════════════════
const platformSky = `
  <defs>
    <linearGradient id="platSkyG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0f1a3c"/>
      <stop offset="0.5" stop-color="#2b3a72"/>
      <stop offset="0.78" stop-color="#6a4a78"/>
      <stop offset="1" stop-color="#c27a62"/>
    </linearGradient>
  </defs>
  <rect x="-200" y="-100" width="1680" height="820" fill="url(#platSkyG)"/>
  <circle cx="1064" cy="104" r="30" fill="#e3dccd"/>
  <circle cx="1078" cy="96" r="26" fill="#16224a"/>
  ${Array.from({ length: 46 }, (_, i) => {
    const x = ((i * 173) % 1640) - 180, y = ((i * 97) % 430) - 60;
    return `<circle cx="${x}" cy="${y}" r="${1 + (i % 3)}" fill="${mix("#f2f6ff", "#26315e", 0.35 + ((i * 17) % 45) / 100)}"/>`;
  }).join("")}
`;
const townSilhouette = () => {
  const buildings = Array.from({ length: 13 }, (_, i) => {
    const x = -200 + i * 130 + ((i * 53) % 46);
    const h = 78 + ((i * 41) % 90);
    const y = 546 - h;
    const w = 96 + ((i * 29) % 44);
    const wins = Array.from({ length: 6 }, (_, k) => {
      const wx = x + 12 + (k % 3) * 26, wy = y + 20 + Math.floor(k / 3) * 28;
      return `<rect x="${wx}" y="${wy}" width="10" height="13" fill="${mix("#ffcf8a", "#1d2747", 0.3 + ((i * 7 + k * 13) % 50) / 100)}"/>`;
    }).join("");
    return `<rect x="${x}" y="${y}" width="${w}" height="${h + 6}" fill="#1d2747"/><rect x="${x - 4}" y="${y - 7}" width="${w + 8}" height="9" rx="3" fill="#7a86a0"/>${wins}`;
  }).join("");
  return `
    <path d="M-200 548 V500 Q 120 452 420 492 T 900 486 T 1480 500 V548 Z" fill="#141d3a"/>
    ${buildings}
    <rect x="980" y="392" width="34" height="156" fill="#182142"/><rect x="972" y="384" width="50" height="12" rx="3" fill="#717b96"/><circle cx="997" cy="420" r="10" fill="#dcbd7f"/><circle cx="997" cy="420" r="3" fill="#182142"/>
    <rect x="-200" y="544" width="1680" height="10" fill="#0f1730"/>`;
};
const canopyArt = `
  <defs><radialGradient id="platLampGlow"><stop offset="0" stop-color="#ffcf8a" stop-opacity="0.24"/><stop offset="0.55" stop-color="#ffcf8a" stop-opacity="0.09"/><stop offset="1" stop-color="#ffcf8a" stop-opacity="0"/></radialGradient></defs>
  <g stroke="#0f1622" stroke-width="4" stroke-linejoin="round">
    <path d="M-200 -10 H1480 V74 C 1300 96 1100 84 900 92 C 700 100 500 88 300 96 C 100 104 -50 92 -200 100 Z" fill="#1b2333"/>
    <line x1="-200" y1="74" x2="1480" y2="74" stroke="#2c3a50" stroke-width="5"/>
    <rect x="248" y="90" width="18" height="516" fill="#232d40"/>
    <rect x="1060" y="90" width="18" height="516" fill="#232d40"/>
    <rect x="238" y="120" width="38" height="10" rx="3" fill="#2c3a50"/>
    <rect x="1050" y="120" width="38" height="10" rx="3" fill="#2c3a50"/>
  </g>
  <g>
    <line x1="650" y1="90" x2="650" y2="128" stroke="#0f1622" stroke-width="4"/>
    <circle cx="650" cy="164" r="104" fill="url(#platLampGlow)"/>
    <path d="M622 128 H678 L665 156 H635 Z" fill="#26313b" stroke="#0f1622" stroke-width="3"/>
    <ellipse cx="650" cy="159" rx="13" ry="7" fill="#ffe2a0"/>
  </g>
  <g>
    <rect x="332" y="112" width="230" height="54" rx="8" fill="#16263c" stroke="${INK}" stroke-width="4"/>
    <rect x="346" y="126" width="120" height="10" rx="5" fill="#d9d0ba"/>
    <rect x="346" y="144" width="80" height="8" rx="4" fill="#989790"/>
    <circle cx="528" cy="139" r="16" fill="#d8a93a" stroke="${INK}" stroke-width="3"/>
  </g>`;

const platformSet = {
  ground: { near: PLAT_GROUND },
  bounds: [-150, 0, W + 150, H] as [number, number, number, number],
  background: "#101830",
  mood: "evening",
  layers: [
    { id: "sky", parallax: 0, z: -100, art: platformSky },
    { id: "town", parallax: 0.2, z: -90, art: townSilhouette() },
    { id: "floor", parallax: 1, z: -60, art: `<rect x="-400" y="${PLAT_GROUND}" width="2100" height="150" fill="#262c3c"/><rect x="-400" y="596" width="2100" height="10" fill="#d8a93a"/><rect x="-400" y="606" width="2100" height="4" fill="#8a6b1e"/>${[30, 62].map((d) => `<line x1="-400" y1="${PLAT_GROUND + d}" x2="1700" y2="${PLAT_GROUND + d}" stroke="#323a4c" stroke-width="2.5"/>`).join("")}${Array.from({ length: 13 }, (_, i) => `<line x1="${-20 + i * 116}" y1="${PLAT_GROUND + 4}" x2="${-44 + i * 116}" y2="${H + 10}" stroke="#323a4c" stroke-width="2.5"/>`).join("")}` },
    { id: "canopy", parallax: 1, z: -30, art: canopyArt },
    {
      id: "trackbed",
      parallax: 1,
      z: 0.2,
      art: `
        <rect x="-400" y="536" width="2100" height="60" fill="#151b2a"/>
        ${Array.from({ length: 44 }, (_, i) => `<rect x="${-160 + i * 42}" y="558" width="20" height="28" rx="3" fill="#222a3c"/>`).join("")}
        <line x1="-400" y1="588" x2="1700" y2="588" stroke="#5a667c" stroke-width="5"/>
        <line x1="-400" y1="580" x2="1700" y2="580" stroke="#3c465a" stroke-width="3"/>
      `,
    },
  ],
  marks: {
    wait: { x: 430 },
    elderWait: { x: 600 },
    doorSide: { x: 664 },
    doorSpot: { x: 828 },
    trainStop: { x: 830, y: 588 },
    nearLane: { x: 0, y: 588 },
    exitLeft: { x: 130 },
    sign: { x: 447, y: 140 },
    horizon: { x: 1000, y: 360 },
    trackFar: { x: 1350, y: 420 },
  },
  lighting: {
    ambient: { color: "#16204e", opacity: 0.36 },
    lights: [{ id: "lamp", type: "point", x: 650, y: 160, radius: 470, glow: 0.4, color: "#ffd18a" }],
    vignette: { color: "#000", opacity: 0.42 },
  },
};

// ════════════════════════════════════════════════════════════════════════════════════════════
// KIT
// ════════════════════════════════════════════════════════════════════════════════════════════
const kit: Kit = {
  characters: { theo: theoDoc, elena: elenaDoc, train: trainDoc, clock: clockDoc },
  cast: {
    theo: { name: "Theo", aliases: ["the young man"], scale: 0.8, rig: cartoonInfo(theoDoc, theoLook), speed: { walk: 270, run: 500 } },
    elena: { name: "Elena", aliases: ["the elderly woman"], scale: 0.82, rig: cartoonInfo(elenaDoc, elenaLook), speed: { walk: 270, run: 500 } },
  },
  narrators: ["Narrator"],
  sets: { hall: hallSet, platform: platformSet },
  props: {
    envelope: { art: () => ENVELOPE_ART, radius: 19 },
    photo: { art: () => PHOTO_ART, radius: 44 },
    ticket: { art: () => TICKET_ART, radius: 18 },
    photo2: { art: () => PHOTO2_ART, radius: 46 },
    clockMark: { art: () => `<circle cx="0" cy="0" r="2" fill="none"/>`, radius: 2 },
  },
  vehicles: { train: { character: "train", scale: 1, speed: 480 } },
  width: W,
  height: H,
  fps: 24,
};

// ════════════════════════════════════════════════════════════════════════════════════════════
// LINES — timed narration (silent film: narrator lines carry timing only, no audio)
// ════════════════════════════════════════════════════════════════════════════════════════════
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
  ["Narrator", "On a cold evening, a young man rushes into a nearly empty train station.", 0.4],
  ["Narrator", "He stops when he sees an elderly woman searching anxiously beside a wooden bench.", 6.8],
  ["Narrator", "She has lost something small and precious, and her hands tremble as she searches.", 13.2],
  ["Narrator", "The young man steps closer and helps her search.", 19.6],
  ["Narrator", "Under the bench, he spots a small envelope half hidden in the shadows.", 24.4],
  ["Narrator", "He holds it out to her with a gentle smile.", 29.8],
  ["Narrator", "Inside, she finds her husband's old photograph and one last train ticket.", 34.6],
  ["Narrator", "Her eyes shine as she holds the picture to her heart and shows him the young man she loved.", 40.8],
  ["Narrator", "She presses a hand to her heart and points toward the far platform, where their story began.", 48.0],
  ["Narrator", "The young man takes the ticket and glances at the station clock. The last train leaves in minutes.", 55.2],
  ["Narrator", "He leads her quickly toward the platform.", 63.4],
  ["Narrator", "On the cold platform, the evening train arrives in a rush of wind and light.", 68.6],
  ["Narrator", "He guides her gently to the open door. She turns and gives him a grateful smile.", 75.0],
  ["Narrator", "The doors close, and the last train carries her away into the night.", 81.4],
  ["Narrator", "He watches the lights until they vanish.", 87.4],
  ["Narrator", "Then he notices a second photograph left on the bench.", 92.6],
  ["Narrator", "It shows her and her husband, young and happy, on the day they first met.", 98.4],
  ["Narrator", "He smiles, understanding that he helped preserve a precious memory.", 104.6],
  ["Narrator", "The station falls quiet, and the last train ticket is safely on its way home.", 111.0],
];
const lines: Line[] = script.map(([who, text, s], i) => timed(who, text, s, i));

// ════════════════════════════════════════════════════════════════════════════════════════════
// STAGING — blocks + beats, timed to the lines, places are marks or people
// ════════════════════════════════════════════════════════════════════════════════════════════
const staging: Staging = {
  animation: { anticipation: 1, life: 1 },
  camera: { style: "dynamic" },
  blocks: [
    // ── Block 1: the hall — the young man rushes in, sees her searching, steps closer ────────
    {
      id: "hall-search",
      set: "hall",
      from: 0,
      to: 4,
      cast: [
        { id: "theo", at: "left", facing: "right", emotion: "calm", enter: { line: 0, offset: 2.0, from: "left", run: true } },
        { id: "elena", at: "bench", facing: "left", emotion: "nervous" },
      ],
      props: [{ id: "envelope", kind: "envelope", at: "envelopeSpot" }],
      beats: [
        // Elena searches beside the bench while the hall sits quiet
        { line: 0, offset: 0.4, do: "look", who: "elena", target: "floorL" },
        { line: 0, offset: 0.9, do: "gesture", who: "elena", clip: "shrug" },
        { line: 0, word: "rushes", offset: -0.2, do: "camera", type: "follow", who: "theo" },
        { line: 0, word: "rushes", offset: 0.0, do: "fx", type: "dust", who: "theo" },
        { line: 0, word: "station", offset: 0.4, do: "camera", type: "two-shot", who: ["theo", "elena"] },
        // L1 — he stops and sees her; she looks up, then keeps searching
        { line: 1, offset: 0.0, do: "look", who: "theo", target: "elena" },
        { line: 1, word: "sees", do: "take", who: "theo", target: "elena" },
        { line: 1, offset: 0.6, do: "look", who: "elena", target: "theo" },
        { line: 1, offset: 1.8, do: "look", who: "elena", target: "floorL" },
        { line: 1, offset: 2.6, do: "emotion", who: "theo", value: "sad" },
        { line: 1, word: "searching", offset: 0.1, do: "face", who: "elena", direction: "right" },
        { line: 1, word: "searching", offset: 0.4, do: "look", who: "elena", target: "floorR" },
        { line: 1, word: "bench", do: "face", who: "elena", direction: "left" },
        { line: 1, end: true, offset: 0.1, do: "camera", type: "close", who: "elena" },
        // L2 — her loss: worry, a hand to her face, answers
        { line: 2, offset: 0.1, do: "look", who: "elena", target: "theo" },
        { line: 2, offset: 0.2, do: "emotion", who: "elena", value: "teary" },
        { line: 2, word: "small", do: "look", who: "elena", target: "floorL" },
        { line: 2, word: "hands", do: "gesture", who: "elena", clip: "cry", until: { line: 2, word: "tremble", offset: 0.1 } },
        { line: 2, word: "searches", offset: 0.0, do: "look", who: "elena", target: "bench" },
        // L3 — he steps closer to help
        { line: 3, offset: 0.0, do: "camera", type: "two-shot", who: ["theo", "elena"] },
        { line: 3, offset: 0.1, do: "emotion", who: "theo", value: "determined" },
        { line: 3, offset: 0.3, do: "emotion", who: "elena", value: "calm" },
        { line: 3, offset: 0.3, do: "look", who: "elena", target: "theo" },
        { line: 3, offset: 0.4, do: "walk", who: "theo", to: "helpSpot" },
        { line: 3, word: "helps", offset: 0.0, do: "emotion", who: "theo", value: "calm" },
        { line: 3, word: "helps", offset: 0.1, do: "look", who: "theo", target: "floorL" },
        { line: 3, word: "her", offset: 0.3, do: "look", who: "elena", target: "floorL" },
      ],
    },
    // ── Block 2: the hall — he spots the envelope under the bench and hands it to her ───────
    {
      id: "hall-envelope",
      set: "hall",
      from: 4,
      to: 6,
      camera: { type: "medium", who: ["theo", "elena"] },
      cast: [
        { id: "theo", at: "helpSpot", facing: "right", emotion: "calm" },
        { id: "elena", at: "bench", facing: "left", emotion: "calm" },
      ],
      props: [{ id: "envelope", kind: "envelope", at: "envelopeSpot" }],
      beats: [
        // L4 — the find
        { line: 4, offset: 0.2, do: "look", who: "theo", target: "envelope" },
        { line: 4, word: "spots", offset: 0.1, do: "take", who: "theo", target: "envelope" },
        { line: 4, word: "bench", offset: 0.15, do: "camera", type: "close", who: "envelope" },
        { line: 4, word: "envelope", offset: -0.1, do: "camera", type: "medium", who: "theo" },
        { line: 4, word: "envelope", offset: 0.0, do: "pick", who: "theo", prop: "envelope" },
        { line: 4, word: "hidden", offset: 0.1, do: "emotion", who: "theo", value: "calm" },
        { line: 4, word: "shadows", offset: 0.0, do: "look", who: "elena", target: "theo" },
        { line: 4, word: "shadows", offset: 0.3, do: "emotion", who: "elena", value: "surprised" },
        // L5 — he holds it out to her
        { line: 5, offset: 0.0, do: "camera", type: "two-shot", who: ["theo", "elena"] },
        { line: 5, offset: 0.1, do: "emotion", who: "theo", value: "happy" },
        { line: 5, word: "holds", do: "give", who: "theo", to: "elena", prop: "envelope" },
        { line: 5, word: "gentle", offset: -0.1, do: "camera", type: "close", who: "elena" },
        { line: 5, word: "gentle", offset: 0.0, do: "emotion", who: "elena", value: "happy" },
        { line: 5, word: "smile", offset: 0.0, do: "look", who: "elena", target: "theo" },
      ],
    },
    // ── Block 3: the hall — the photograph and the ticket; her story through gestures ───────
    {
      id: "hall-photo",
      set: "hall",
      from: 6,
      to: 9,
      camera: { type: "close", who: "elena" },
      cast: [
        { id: "theo", at: "helpSpot", facing: "right", emotion: "calm" },
        { id: "elena", at: "bench", facing: "left", emotion: "calm" },
      ],
      props: [
        { id: "photo", kind: "photo", heldBy: "elena" },
        { id: "ticket", kind: "ticket", at: "seatTop" },
        { id: "envelope", kind: "envelope", at: "benchTop" },
      ],
      beats: [
        // L6 — she lifts the old photograph from the envelope
        { line: 6, offset: 0.2, do: "hold", who: "elena", prop: "photo", until: { line: 8, offset: 0.0 } },
        { line: 6, offset: 0.3, do: "emotion", who: "elena", value: "teary" },
        { line: 6, offset: 0.5, do: "look", who: "elena", target: "photo" },
        { line: 6, word: "husband's", offset: 0.4, do: "camera", type: "two-shot", who: ["theo", "elena"] },
        { line: 6, word: "old", offset: 0.0, do: "emotion", who: "elena", value: "starry" },
        { line: 6, word: "photograph", offset: 0.2, do: "look", who: "theo", target: "photo" },
        { line: 6, word: "ticket", offset: 0.0, do: "look", who: "elena", target: "ticket" },
        { line: 6, word: "ticket", offset: 0.3, do: "look", who: "theo", target: "ticket" },
        // L7 — she holds the picture to her heart and shows him
        { line: 7, offset: 0.0, do: "camera", type: "close", who: "elena" },
        { line: 7, offset: 0.1, do: "emotion", who: "elena", value: "happy" },
        { line: 7, offset: 0.2, do: "look", who: "elena", target: "photo" },
        { line: 7, offset: 0.8, do: "look", who: "elena", target: "theo" },
        { line: 7, word: "shows", offset: -0.1, do: "camera", type: "two-shot", who: ["theo", "elena"] },
        { line: 7, word: "shows", offset: 0.2, do: "look", who: "theo", target: "photo" },
        { line: 7, word: "young", offset: 0.0, do: "emotion", who: "theo", value: "happy" },
        { line: 7, word: "loved", offset: 0.2, do: "emotion", who: "elena", value: "teary" },
        // L8 — hand to heart, then she points toward the far platform
        { line: 8, offset: 0.0, do: "camera", type: "close", who: "elena" },
        { line: 8, offset: 0.1, do: "emotion", who: "elena", value: "calm" },
        { line: 8, offset: 0.2, do: "look", who: "elena", target: "theo" },
        { line: 8, word: "presses", do: "gesture", who: "elena", clip: "sing", until: { line: 8, word: "points", offset: -0.25 } },
        { line: 8, word: "points", offset: -0.3, do: "face", who: "elena", direction: "right" },
        { line: 8, word: "points", offset: -0.1, do: "camera", type: "two-shot", who: ["theo", "elena"] },
        { line: 8, word: "points", offset: 0.0, do: "look", who: "elena", target: "platformGate" },
        { line: 8, word: "points", offset: 0.0, do: "gesture", who: "elena", clip: "point", until: { line: 8, word: "where", offset: -0.1 } },
        { line: 8, word: "far", offset: -0.1, do: "look", who: "theo", target: "platformGate" },
        { line: 8, word: "where", offset: 0.0, do: "face", who: "elena", direction: "left" },
        { line: 8, word: "where", offset: 0.2, do: "look", who: "elena", target: "theo" },
        { line: 8, word: "story", do: "emotion", who: "elena", value: "teary" },
        { line: 8, word: "began", offset: 0.3, do: "emotion", who: "theo", value: "determined" },
        { line: 8, end: true, offset: 0.3, do: "emotion", who: "elena", value: "calm" },
      ],
    },
    // ── Block 4: the hall — the ticket and the clock; they hurry toward the platform ────────
    {
      id: "hall-ticket",
      set: "hall",
      from: 9,
      to: 11,
      camera: { type: "medium", who: ["theo", "elena"] },
      cast: [
        { id: "theo", at: "helpSpot", facing: "right", emotion: "determined" },
        { id: "elena", at: "bench", facing: "left", emotion: "calm" },
      ],
      props: [
        { id: "photo", kind: "photo", heldBy: "elena" },
        { id: "ticket", kind: "ticket", at: "seatTop" },
        { id: "envelope", kind: "envelope", at: "benchTop" },
      ],
      beats: [
        // L9 — he takes the ticket, reads it, glances at the clock
        { line: 9, offset: 0.1, do: "look", who: "elena", target: "theo" },
        { line: 9, offset: 0.2, do: "emotion", who: "theo", value: "calm" },
        { line: 9, word: "takes", offset: 0.0, do: "camera", type: "medium", who: "theo" },
        { line: 9, word: "ticket", offset: 0.0, do: "pick", who: "theo", prop: "ticket" },
        { line: 9, word: "ticket", offset: 0.5, do: "hold", who: "theo", prop: "ticket", until: { line: 9, word: "last", offset: -0.2 } },
        { line: 9, word: "ticket", offset: 0.5, do: "camera", type: "close", who: "theo" },
        { line: 9, word: "glances", offset: 0.0, do: "look", who: "theo", target: "wallClock" },
        { line: 9, word: "station", offset: 0.0, do: "camera", type: "close", who: "wallClock" },
        { line: 9, word: "last", offset: -0.05, do: "camera", type: "medium", who: "theo" },
        { line: 9, word: "last", offset: 0.05, do: "take", who: "theo", target: "wallClock" },
        { line: 9, word: "leaves", offset: 0.1, do: "emotion", who: "elena", value: "nervous" },
        { line: 9, word: "minutes", offset: 0.0, do: "camera", type: "two-shot", who: ["theo", "elena"] },
        { line: 9, word: "minutes", offset: 0.1, do: "emotion", who: "elena", value: "surprised" },
        { line: 9, end: true, offset: 0.2, do: "emotion", who: "theo", value: "determined" },
        { line: 9, end: true, offset: 0.3, do: "look", who: "theo", target: "elena" },
        { line: 9, end: true, offset: 0.4, do: "emotion", who: "elena", value: "calm" },
        // L10 — he leads her quickly toward the platform
        { line: 10, offset: 0.0, do: "look", who: "elena", target: "theo" },
        { line: 10, offset: 0.1, do: "emotion", who: "theo", value: "happy" },
        { line: 10, offset: 0.2, do: "camera", type: "wide" },
        { line: 10, offset: 0.3, do: "exit", who: ["theo", "elena"], to: "right" },
      ],
    },
    // ── Block 5: the platform — the last train arrives, she boards, it leaves ───────────────
    {
      id: "platform-train",
      set: "platform",
      from: 11,
      to: 15,
      camera: { type: "wide" },
      cast: [
        { id: "theo", at: "wait", facing: "right", emotion: "calm", enter: { line: 11, offset: 0.4, from: "left" } },
        { id: "elena", at: "elderWait", facing: "right", emotion: "nervous", enter: { line: 11, offset: 0.1, from: "left" } },
      ],
      props: [{ id: "photo", kind: "photo", heldBy: "elena" }],
      beats: [
        // L11 — they reach the platform; the train arrives
        { line: 11, offset: 1.2, do: "camera", type: "follow", who: "elena" },
        { line: 11, word: "arrives", offset: -0.4, do: "camera", type: "wide" },
        {
          line: 11, word: "arrives", offset: -0.3,
          do: "vehicle", kind: "train", lane: "near", dir: "right", id: "train", stop: "trainStop", duration: 3.2,
          until: { line: 13, word: "carries", offset: 0.3 },
        },
        { line: 11, word: "rush", offset: 0.1, do: "fx", type: "speedLines", at: [640, 330] },
        { line: 11, end: true, offset: -0.35, do: "fx", type: "dust", at: "trainStop" },
        // L12 — he guides her to the door; she turns and gives him a grateful smile, then boards
        { line: 12, offset: 0.0, do: "camera", type: "two-shot", who: ["theo", "elena"] },
        { line: 12, offset: 0.1, do: "emotion", who: "theo", value: "happy" },
        { line: 12, offset: 0.2, do: "emotion", who: "elena", value: "calm" },
        { line: 12, offset: 0.2, do: "walk", who: "elena", to: "doorSpot" },
        { line: 12, offset: 0.3, do: "walk", who: "theo", to: "doorSide" },
        { line: 12, word: "turns", offset: -0.35, do: "camera", type: "close", who: "elena" },
        { line: 12, word: "turns", offset: -0.2, do: "face", who: "elena", direction: "left" },
        { line: 12, word: "gives", offset: 0.0, do: "emotion", who: "elena", value: "happy" },
        { line: 12, word: "gives", offset: 0.0, do: "camera", type: "two-shot", who: ["theo", "elena"] },
        { line: 12, word: "grateful", offset: 0.0, do: "gesture", who: "elena", clip: "sing", until: { line: 12, end: true, offset: -0.25 } },
        { line: 12, word: "grateful", offset: 0.3, do: "emotion", who: "theo", value: "happy" },
        { line: 12, word: "smile", offset: 0.3, do: "look", who: "theo", target: "elena" },
        { line: 12, end: true, offset: -0.55, do: "exit", who: "elena", through: "train" },
        // L13 — the doors close and the last train carries her away
        { line: 13, offset: 0.0, do: "camera", type: "wide" },
        { line: 13, word: "night", offset: 0.4, do: "camera", type: "medium", who: "theo" },
        // L14 — he watches the lights until they vanish, then turns back
        { line: 14, offset: 0.2, do: "emotion", who: "theo", value: "sad" },
        { line: 14, offset: 0.9, do: "camera", type: "close", who: "theo" },
        { line: 14, word: "vanish", offset: 0.3, do: "emotion", who: "theo", value: "calm" },
        { line: 14, end: true, offset: 0.2, do: "camera", type: "wide" },
        { line: 14, end: true, offset: 0.4, do: "face", who: "theo", direction: "left" },
        { line: 14, end: true, offset: 0.6, do: "walk", who: "theo", to: "exitLeft" },
      ],
    },
    // ── Block 6: the hall — the second photograph on the bench; he sits and smiles ──────────
    {
      id: "hall-photo2",
      set: "hall",
      from: 15,
      to: 19,
      transition: "fade",
      camera: { type: "wide" },
      cast: [{ id: "theo", at: "left", facing: "right", emotion: "calm", enter: { line: 15, offset: 0.0, from: "left" } }],
      props: [
        { id: "photo2", kind: "photo2", at: "benchPhoto" },
        { id: "envelope", kind: "envelope", at: "benchTop" },
      ],
      beats: [
        // L15 — he comes back in and notices the second photograph on the bench
        { line: 15, offset: 0.9, do: "camera", type: "follow", who: "theo" },
        { line: 15, word: "photograph", offset: 0.3, do: "look", who: "theo", target: "photo2" },
        { line: 15, word: "photograph", offset: 0.4, do: "camera", type: "close", who: "photo2" },
        { line: 15, word: "photograph", offset: 0.5, do: "take", who: "theo", target: "photo2" },
        { line: 15, word: "bench", offset: 0.1, do: "camera", type: "medium", who: "theo" },
        { line: 15, end: true, offset: 0.3, do: "emotion", who: "theo", value: "calm" },
        // L16 — he picks it up and looks at it: her and her husband, young and happy
        { line: 16, offset: 0.3, do: "pick", who: "theo", prop: "photo2" },
        { line: 16, offset: 0.9, do: "hold", who: "theo", prop: "photo2", until: { line: 18, end: true, offset: 0.2 } },
        { line: 16, offset: 1.1, do: "camera", type: "close", who: "theo" },
        { line: 16, offset: 1.2, do: "look", who: "theo", target: "photo2" },
        { line: 16, offset: 0.6, do: "emotion", who: "theo", value: "calm" },
        { line: 16, word: "happy", offset: 0.0, do: "emotion", who: "theo", value: "happy" },
        // L17 — he smiles, understanding he helped preserve a precious memory; sits on the bench
        { line: 17, word: "smiles", offset: 0.0, do: "emotion", who: "theo", value: "happy" },
        { line: 17, word: "smiles", offset: 0.2, do: "fx", type: "sparkle", prop: "photo2" },
        { line: 17, word: "understanding", offset: 0.3, do: "emotion", who: "theo", value: "serene" },
        { line: 17, word: "precious", offset: 0.0, do: "emotion", who: "theo", value: "happy" },
        { line: 17, word: "memory", offset: -0.3, do: "look", who: "theo", target: "photo2" },
        { line: 17, word: "memory", offset: 0.4, do: "camera", type: "medium", who: "theo" },
        // L18 — the quiet hall; he sits with the photograph and smiles
        { line: 18, offset: 0.2, do: "camera", type: "pull-out", who: "theo", to: "wide", duration: 6.0 },
        { line: 18, offset: 0.6, do: "look", who: "theo", target: "photo2" },
        { line: 18, offset: 1.0, do: "emotion", who: "theo", value: "serene" },
        { line: 18, offset: 2.6, do: "emotion", who: "theo", value: "happy" },
      ],
    },
  ],
};

// 1. Check first: errors are staging mistakes; strict runs the motion checks every frame.
const issues = check(staging, lines, kit, { strict: true });
for (const i of issues) console.log(`[${i.severity}] ${i.where}: ${i.message}`);
if (issues.some((i) => i.severity === "error")) process.exit(1);
console.log(`check: ${issues.length} issue(s), no errors. Kit offers: ${describeKit(kit).actions.length} actions`);

// 2. Direct: one continuous scene per block + the sequence that cuts between them.
const { sequence, scenes } = direct(staging, lines, kit);

// 3. Write the documents the CLI validates.
for (const [id, doc] of Object.entries(kit.characters)) {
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
  JSON.stringify({ ...sequence, scenes: Object.fromEntries(Object.keys(sequence.scenes).map((id) => [id, `./${id}.scene.json`])) }, null, 2),
);
console.log(`Written: ${Object.keys(kit.characters).length} characters, ${Object.keys(scenes).length} scenes, 1 sequence`);
console.log(`Total duration: ${sequence.duration}s`);
for (const s of sequence.shots) console.log(`  shot: scene=${s.scene} from=${s.from} dur=${s.duration} transition=${JSON.stringify(s.transition ?? "cut")}`);
