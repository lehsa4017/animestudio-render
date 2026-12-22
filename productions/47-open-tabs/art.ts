/**
 * Production "47 Open Tabs" — sets, screen environments, fixtures and props (SVG art).
 * Every set is a place in the story: Miles's room/workspace, the apartment living room, the
 * kitchen (with the phone drawer), and the diegetic screens of the laptop (browser, mail, portfolio).
 */
import type { ToonDoc } from "@anime-studio/core";

export const W = 1280;
export const H = 720;
export const GROUND = 648;
const INK = "#262230";
const FONT = "'DejaVu Sans', Arial, sans-serif";

/** Solid colour of `fg` at `a` over `bg` (pre-mixed: no opacity groups, which slow resvg). */
export const mix = (fg: string, bg: string, a: number) => {
  const h = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const [r1, g1, b1] = h(fg);
  const [r2, g2, b2] = h(bg);
  const c = (x: number, y: number) => Math.round(x * a + y * (1 - a)).toString(16).padStart(2, "0");
  return `#${c(r1, r2)}${c(g1, g2)}${c(b1, b2)}`;
};
const T = (x: number, y: number, size: number, fill: string, text: string, weight = "normal", anchor = "start") =>
  `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${text}</text>`;

// ════════════════════════════════════════════════════════════════════════════════════════════
// PORTFOLIO ARTWORKS — the two projects (and the earlier busy version) as recognizable pieces
// ════════════════════════════════════════════════════════════════════════════════════════════
/** Adds a placement transform to an artwork's root group without creating a second transform attribute. */
const placeArt = (svg: string, transform: string) => svg.replace(/<g transform="([^"]+)"/, `<g transform="${transform} $1"`);
/** Packaging design: a kraft coffee box with a bold terracotta label and a cup mark. */
export const PACKAGING_ART = (w = 110, h = 110) => {
  const s = w / 110;
  return `
  <g transform="scale(${s})" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round">
    <ellipse cx="0" cy="50" rx="50" ry="7" fill="${mix("#000000", "#b9d2dc", 0.25)}" stroke="none"/>
    <path d="M-44 -40 L0 -52 L44 -40 L44 40 L0 50 L-44 40 Z" fill="#b9854e"/>
    <path d="M-44 -40 L0 -30 L44 -40 L0 -52 Z" fill="#d3a26a"/>
    <path d="M0 -30 L0 50" stroke="#8a5d33" stroke-width="2"/>
    <rect x="-34" y="-12" width="68" height="40" rx="3" fill="#f3ead8"/>
    <rect x="-34" y="-12" width="68" height="10" fill="#c8583a" stroke="none"/>
    <circle cx="0" cy="10" r="11" fill="#c8583a"/>
    <path d="M-6 12 h12 v-5 a6 6 0 0 0 -12 0 Z" fill="#f3ead8" stroke="none"/>
    <path d="M14 8 q7 3 0 7" fill="none" stroke="#f3ead8" stroke-width="2"/>
    ${T(-28, -22, 7.5, "#5a3a20", "NORTHERN ROAST", "bold")}
    ${T(-28, 42, 6, "#f3ead8", "DARK ROAST - 250 g", "bold")}
  </g>`;
};
/** Coffee shop visual identity: the clean, final version (cool teal + one mark + one line). */
export const COFFEE_IDENTITY_ART = (w = 110, h = 110) => {
  const s = w / 110;
  return `
  <g transform="scale(${s})" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round">
    <rect x="-52" y="-52" width="104" height="104" rx="8" fill="#eef3ee"/>
    <rect x="-52" y="-52" width="104" height="26" rx="8" fill="#2f7f7a"/>
    ${T(0, -34, 10, "#f4f1ea", "HARBOR CAFE", "bold", "middle")}
    <circle cx="-18" cy="4" r="24" fill="#2f7f7a"/>
    <path d="M-31 6 h22 v-6 a11 11 0 0 0 -22 0 Z" fill="#f4f1ea" stroke="none"/>
    <path d="M-8 -1 q10 5 0 12" fill="none" stroke="#f4f1ea" stroke-width="3"/>
    <path d="M-27 -8 q4 -5 8 0 M-20 -8 q4 -5 8 0" fill="none" stroke="#e8c07a" stroke-width="2"/>
    <rect x="14" y="-12" width="30" height="8" rx="3" fill="#e8c07a"/>
    <rect x="14" y="2" width="22" height="6" rx="3" fill="#9db8b4"/>
    <rect x="14" y="14" width="26" height="6" rx="3" fill="#9db8b4"/>
    ${T(-42, 40, 7, "#3a4a48", "COFFEE - BAKERY - HARBOR", "bold")}
  </g>`;
};
/** The earlier version of the coffee identity: crowded with extra elements and colors. */
export const COFFEE_BUSY_ART = (w = 110, h = 110) => {
  const s = w / 110;
  return `
  <g transform="scale(${s})" stroke="${INK}" stroke-width="2" stroke-linejoin="round">
    <rect x="-52" y="-52" width="104" height="104" rx="8" fill="#f1e9dc"/>
    <rect x="-52" y="-52" width="104" height="20" fill="#c8583a"/>
    ${T(0, -38, 8, "#fff6e6", "HARBOR CAFE CO.", "bold", "middle")}
    <circle cx="-30" cy="-8" r="14" fill="#e8c07a"/>
    <circle cx="-30" cy="-8" r="6" fill="#c8583a"/>
    <path d="M-44 12 l10 10 l-10 10 M-30 12 l10 10 l-10 10" fill="none" stroke="#2f7f7a" stroke-width="3"/>
    <rect x="-8" y="-16" width="50" height="16" rx="2" fill="#8a3f55"/>
    ${T(-5, -4, 7, "#fff", "EST. 2019", "bold")}
    <rect x="-8" y="6" width="50" height="12" rx="2" fill="#3f6fa8"/>
    <rect x="-8" y="22" width="34" height="10" rx="2" fill="#5f8a5a"/>
    <path d="M-46 36 q20 -12 40 0 q16 10 44 2" fill="none" stroke="#c8583a" stroke-width="4"/>
    <circle cx="38" cy="-28" r="9" fill="#3f6fa8"/>
    <polygon points="20,38 30,26 40,38" fill="#e8c07a"/>
    <rect x="-46" y="44" width="88" height="6" fill="#8a3f55" stroke="none"/>
    ${T(-46, 56, 6, "#3a3a3a", "TEA - CAKES - EVENTS - MERCH - MORE")}
  </g>`;
};

// ════════════════════════════════════════════════════════════════════════════════════════════
// ROOM — Miles's bedroom / workspace. Desk and laptop on the LEFT (x 230..640), window and
// shelf behind, floor line at y = GROUND. Miles sits at the desk facing LEFT; Dylan stands to
// the right of him. The same set and framing open the episode and close it.
// ════════════════════════════════════════════════════════════════════════════════════════════
const roomDeskArt = () => `
  <g stroke="${INK}" stroke-width="3" stroke-linejoin="round">
    <ellipse cx="430" cy="644" rx="250" ry="12" fill="#6f5238" stroke="none"/>
    <!-- chair -->
    <rect x="536" y="368" width="18" height="150" rx="9" fill="#5a6b7c"/>
    <rect x="552" y="526" width="86" height="16" rx="7" fill="#4b5a69"/>
    <rect x="562" y="540" width="10" height="104" fill="#3f4c59"/>
    <rect x="622" y="540" width="10" height="104" fill="#3f4c59"/>
    <!-- desk -->
    <rect x="264" y="484" width="12" height="126" fill="#5d3f2c"/>
    <rect x="612" y="484" width="12" height="126" fill="#5d3f2c"/>
    <rect x="286" y="486" width="340" height="100" fill="#6a452c"/>
    <rect x="304" y="500" width="120" height="70" rx="4" fill="none" stroke="#4f3320" stroke-width="2.4"/>
    <rect x="344" y="530" width="40" height="8" rx="4" fill="#c9a25c" stroke="none"/>
    <rect x="440" y="486" width="180" height="100" fill="#63402a"/>
    <rect x="228" y="466" width="416" height="18" rx="4" fill="#7a5336"/>
    <rect x="228" y="466" width="416" height="5" rx="2" fill="#946a47" stroke="none"/>
    <!-- laptop (screen on the left, facing Miles) -->
    <polygon points="390,464 510,464 512,458 392,458" fill="#343a45"/>
    <polygon points="392,458 402,458 388,356 372,356" fill="#2b303b"/>
    <polygon points="374,360 386,360 398,452 392,456" fill="#5fa8e0" stroke="none"/>
    <circle cx="384" cy="380" r="3" fill="#9fd4ff" stroke="none"/>
    <polygon points="386,364 384,364 286,462 376,462" fill="${mix("#9fd4ff", "#7a5336", 0.16)}" stroke="none"/>
    <!-- desk lamp -->
    <rect x="596" y="452" width="34" height="12" rx="4" fill="#3a414c"/>
    <line x1="616" y1="452" x2="600" y2="396" stroke="#3a414c" stroke-width="5"/>
    <line x1="600" y1="396" x2="548" y2="382" stroke="#3a414c" stroke-width="5"/>
    <path d="M552 368 L520 372 L514 396 L544 402 Z" fill="#c9a25c"/>
  </g>`;
const roomWindowNight = () => `
  <defs><linearGradient id="roomNightSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1738"/><stop offset="0.7" stop-color="#25356b"/><stop offset="1" stop-color="#4a4a86"/></linearGradient></defs>
  <rect x="112" y="132" width="216" height="196" fill="url(#roomNightSky)"/>
  <circle cx="272" cy="178" r="18" fill="#f4ecc8"/><circle cx="282" cy="170" r="16" fill="#16224a"/>
  ${Array.from({ length: 16 }, (_, i) => `<circle cx="${124 + ((i * 47) % 190)}" cy="${142 + ((i * 31) % 90)}" r="${1 + (i % 2)}" fill="#e8f0ff"/>`).join("")}
  ${Array.from({ length: 8 }, (_, i) => `<rect x="${112 + i * 28}" y="${262 + ((i * 13) % 26)}" width="26" height="66" fill="#141d3a"/>`).join("")}
  ${Array.from({ length: 9 }, (_, i) => `<rect x="${118 + ((i * 51) % 200)}" y="${272 + ((i * 37) % 40)}" width="6" height="8" fill="#ffcf8a"/>`).join("")}`;
const roomWindowDay = () => `
  <defs><linearGradient id="roomDaySky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ec8ee"/><stop offset="1" stop-color="#e6f3fb"/></linearGradient></defs>
  <rect x="112" y="132" width="216" height="196" fill="url(#roomDaySky)"/>
  <circle cx="286" cy="168" r="20" fill="#ffe9a0"/>
  <g fill="#ffffff"><ellipse cx="170" cy="190" rx="30" ry="12"/><ellipse cx="196" cy="182" rx="22" ry="12"/><ellipse cx="240" cy="224" rx="26" ry="10"/></g>
  ${Array.from({ length: 7 }, (_, i) => `<rect x="${112 + i * 32}" y="${278 + ((i * 17) % 24)}" width="30" height="50" fill="#9fb2c4"/>`).join("")}`;
const roomWindowFrame = () => `
  <g stroke="${INK}" stroke-width="3" stroke-linejoin="round">
    <rect x="106" y="126" width="228" height="208" fill="none" stroke="#efe6d2" stroke-width="10"/>
    <rect x="106" y="126" width="228" height="208" fill="none" stroke="${INK}" stroke-width="2.4"/>
    <line x1="220" y1="130" x2="220" y2="330" stroke="#efe6d2" stroke-width="7"/>
    <line x1="110" y1="230" x2="330" y2="230" stroke="#efe6d2" stroke-width="7"/>
    <rect x="90" y="334" width="260" height="14" rx="4" fill="#efe6d2"/>
    <path d="M80 124 h44 v230 h-44 Z" fill="#c98a6a"/>
    <path d="M316 124 h44 v230 h-44 Z" fill="#c98a6a"/>
    <line x1="80" y1="180" x2="124" y2="180" stroke="#a86a50" stroke-width="3"/>
    <line x1="316" y1="200" x2="360" y2="200" stroke="#a86a50" stroke-width="3"/>
  </g>`;
const roomWall = () => `
  <rect x="-200" y="-80" width="1700" height="610" fill="#d6c9b0"/>
  <rect x="-200" y="-80" width="1700" height="54" fill="#c3b497"/>
  <rect x="-200" y="498" width="1700" height="26" fill="#a3937a"/>
  <rect x="-200" y="498" width="1700" height="5" fill="#8c7c64"/>
  <!-- shelf with books and a plant -->
  <g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round">
    <rect x="820" y="196" width="220" height="12" rx="3" fill="#8a6a4a"/>
    <rect x="834" y="150" width="16" height="46" fill="#c8583a"/><rect x="852" y="158" width="14" height="38" fill="#3f6fa8"/>
    <rect x="868" y="146" width="18" height="50" fill="#5f8a5a"/><rect x="888" y="160" width="14" height="36" fill="#e8c07a"/>
    <polygon points="910,196 924,196 920,168 914,168" fill="#c98a6a"/>
    <path d="M917 168 q-14 -18 -4 -30 q10 10 6 30 M917 168 q14 -14 8 -28 q-12 8 -8 28" fill="#5f8a5a" stroke="none"/>
    <rect x="944" y="162" width="24" height="34" rx="4" fill="#4b5a69"/><rect x="972" y="154" width="20" height="42" rx="4" fill="#8a3f55"/>
    <rect x="996" y="166" width="30" height="30" rx="4" fill="#3f6b6b"/>
  </g>
  <!-- framed print -->
  <g stroke="${INK}" stroke-width="3">
    <rect x="862" y="300" width="136" height="104" rx="3" fill="#f1e8d4"/>
    <rect x="876" y="314" width="108" height="76" fill="#2f7f7a" stroke="none"/>
    <circle cx="930" cy="340" r="16" fill="#e8c07a" stroke="none"/>
    <path d="M876 378 q26 -22 52 0 t56 -6 v18 h-108 Z" fill="#1f5a57" stroke="none"/>
  </g>`;
const roomFloor = () => `
  <rect x="-400" y="522" width="2100" height="220" fill="#a5754b"/>
  <rect x="-400" y="522" width="2100" height="6" fill="#7f5736"/>
  ${[556, 598, 648, 704].map((y) => `<line x1="-400" y1="${y}" x2="1700" y2="${y}" stroke="#8f6340" stroke-width="2.4"/>`).join("")}
  ${Array.from({ length: 14 }, (_, i) => `<line x1="${-60 + i * 116}" y1="528" x2="${-96 + i * 116}" y2="720" stroke="#8f6340" stroke-width="2.2"/>`).join("")}
  <ellipse cx="660" cy="672" rx="430" ry="36" fill="#4c6b78"/>
  <ellipse cx="660" cy="672" rx="392" ry="28" fill="none" stroke="#7fa3ae" stroke-width="4"/>`;

const ROOM_MARKS: Record<string, { x: number; y?: number; seat?: number }> = {
  center: { x: 640 },
  door: { x: 140 },
  standL: { x: 470 },
  deskSeat: { x: 600, seat: 120 },
  deskStand: { x: 545 },
  dylanStand: { x: 880 },
  reviewSpot: { x: 860 },
  passSpot: { x: 990 },
  laptop: { x: 420, y: 404 },
  clockMark: { x: 1120, y: 168 },
  phoneSpot: { x: 574, y: 468 },
  sheetSpot: { x: 488, y: 468 },
  sheetHigh: { x: 452, y: 468 },
  papersAt: { x: 574, y: 468 },
  listAt: { x: 574, y: 468 },
  folderAt: { x: 548, y: 468 },
  packAAt: { x: 300, y: 468 },
  packBAt: { x: 566, y: 468 },
  packBusyAt: { x: 566, y: 468 },
  cup1: { x: 626, y: 468 },
  cup2: { x: 606, y: 468 },
  cup3: { x: 586, y: 468 },
  cup4: { x: 556, y: 468 },
  note1: { x: 486, y: 176 },
  note2: { x: 526, y: 214 },
  note3: { x: 746, y: 150 },
  note4: { x: 1004, y: 150 },
  note5: { x: 1088, y: 122 },
  note6: { x: 1150, y: 400 },
  note7: { x: 396, y: 296 },
  note8: { x: 386, y: 404 },
};
export const roomSet = {
  ground: { near: GROUND },
  bounds: [-150, 0, W + 150, H] as [number, number, number, number],
  background: "#2e3a52",
  mood: "night",
  fixtures: [{ id: "wallClock", character: "clock", mark: "clockMark", z: -92, clip: "loop", twos: false }],
  layers: [
    { id: "wall", parallax: 0, z: -100, art: roomWall() },
    { id: "windowNight", parallax: 0, z: -99, moods: ["night", "evening"], art: roomWindowNight() },
    { id: "windowDay", parallax: 0, z: -99, moods: ["day", "morning", "afternoon"], art: roomWindowDay() },
    { id: "windowFrame", parallax: 0, z: -98, art: roomWindowFrame() },
    { id: "floor", parallax: 1, z: -50, art: roomFloor() },
    { id: "desk", parallax: 1, z: -12, art: roomDeskArt() },
  ],
  marks: ROOM_MARKS,
  lighting: {
    ambient: { color: "#1c1f4a", opacity: 0.12 },
    lights: [
      { id: "lamp", type: "point", x: 536, y: 392, radius: 420, glow: 0.38, color: "#ffcf8a", moods: ["night", "evening"], flicker: { amount: 0.03 } },
      { id: "screen", type: "point", x: 380, y: 410, radius: 250, glow: 0.22, color: "#9fd4ff", moods: ["night", "evening"] },
      { id: "sun", type: "point", x: 220, y: 220, radius: 520, glow: 0.3, color: "#fff0b8", moods: ["morning", "day", "afternoon"] },
      { id: "key", type: "directional", angle: 120, glow: 0, moods: ["morning", "day", "afternoon"] },
    ],
    vignette: { color: "#000", opacity: 0.3 },
  },
};

// ════════════════════════════════════════════════════════════════════════════════════════════
// LIVING ROOM — sofa on the left, shelf, front door on the right, moving boxes near the door
// ════════════════════════════════════════════════════════════════════════════════════════════
const livingWall = () => `
  <defs><linearGradient id="livingSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ec8ee"/><stop offset="1" stop-color="#e6f3fb"/></linearGradient></defs>
  <rect x="-200" y="-80" width="1700" height="610" fill="#dcd0b9"/>
  <rect x="-200" y="-80" width="1700" height="46" fill="#c9bca0"/>
  <rect x="-200" y="498" width="1700" height="26" fill="#ab9b82"/>
  <rect x="-200" y="498" width="1700" height="5" fill="#93836a"/>
  <!-- window -->
  <rect x="700" y="120" width="230" height="190" fill="url(#livingSky)" stroke="#efe6d2" stroke-width="10"/>
  <rect x="700" y="120" width="230" height="190" fill="none" stroke="${INK}" stroke-width="2.4"/>
  <circle cx="866" cy="164" r="18" fill="#ffe9a0"/>
  <g fill="#ffffff"><ellipse cx="760" cy="190" rx="28" ry="11"/><ellipse cx="788" cy="182" rx="20" ry="11"/></g>
  <rect x="700" y="270" width="230" height="40" fill="#9fb2c4"/>
  <line x1="815" y1="124" x2="815" y2="306" stroke="#efe6d2" stroke-width="6"/>
  <line x1="704" y1="214" x2="926" y2="214" stroke="#efe6d2" stroke-width="6"/>
  <rect x="686" y="310" width="258" height="13" rx="4" fill="#efe6d2" stroke="${INK}" stroke-width="2.4"/>
  <!-- framed pictures -->
  <g stroke="${INK}" stroke-width="3">
    <rect x="452" y="150" width="100" height="132" rx="3" fill="#f1e8d4"/>
    <rect x="466" y="164" width="72" height="104" fill="#c98a6a" stroke="none"/>
    <circle cx="502" cy="200" r="16" fill="#f4ecc8" stroke="none"/>
    <path d="M466 250 q20 -24 40 0 t32 -8 v26 h-72 Z" fill="#8a5d3b" stroke="none"/>
    <rect x="586" y="170" width="80" height="92" rx="3" fill="#f1e8d4"/>
    <rect x="598" y="182" width="56" height="68" fill="#3f6fa8" stroke="none"/>
    <circle cx="626" cy="210" r="12" fill="#e8c07a" stroke="none"/>
  </g>
  <!-- front door -->
  <g stroke="${INK}" stroke-width="3.4" stroke-linejoin="round">
    <rect x="1118" y="186" width="150" height="336" fill="#8a6440"/>
    <rect x="1134" y="206" width="118" height="122" rx="3" fill="none" stroke="#6b4a2c" stroke-width="3"/>
    <rect x="1134" y="346" width="118" height="156" rx="3" fill="none" stroke="#6b4a2c" stroke-width="3"/>
    <circle cx="1150" cy="372" r="7" fill="#e8c07a"/>
    <rect x="1104" y="176" width="178" height="16" rx="3" fill="#efe6d2"/>
  </g>`;
const livingFloor = () => `
  <rect x="-400" y="522" width="2100" height="220" fill="#b08255"/>
  <rect x="-400" y="522" width="2100" height="6" fill="#8a6340"/>
  ${[556, 598, 648, 704].map((y) => `<line x1="-400" y1="${y}" x2="1700" y2="${y}" stroke="#9a7048" stroke-width="2.4"/>`).join("")}
  <ellipse cx="640" cy="676" rx="470" ry="38" fill="#8a3f55"/>
  <ellipse cx="640" cy="676" rx="430" ry="30" fill="none" stroke="#c58a9a" stroke-width="4"/>`;
const livingSofa = () => `
  <g stroke="${INK}" stroke-width="3.4" stroke-linejoin="round">
    <ellipse cx="270" cy="634" rx="230" ry="12" fill="#8a6a4a" stroke="none"/>
    <rect x="64" y="440" width="44" height="170" rx="14" fill="#3f6b8a"/>
    <rect x="432" y="440" width="44" height="170" rx="14" fill="#3f6b8a"/>
    <rect x="80" y="344" width="380" height="112" rx="22" fill="#4f86a8"/>
    <rect x="104" y="470" width="332" height="76" rx="12" fill="#5d97ba"/>
    <rect x="92" y="536" width="356" height="66" rx="12" fill="#3f6b8a"/>
    <rect x="104" y="482" width="158" height="46" rx="10" fill="#6aa6c8"/>
    <rect x="276" y="482" width="158" height="46" rx="10" fill="#6aa6c8"/>
    <rect x="104" y="596" width="18" height="24" fill="#5a3f2c"/><rect x="418" y="596" width="18" height="24" fill="#5a3f2c"/>
  </g>`;
const livingTable = () => `
  <g stroke="${INK}" stroke-width="3.2" stroke-linejoin="round">
    <rect x="488" y="536" width="200" height="14" rx="4" fill="#8a6a4a"/>
    <rect x="504" y="550" width="12" height="72" fill="#6b4f34"/>
    <rect x="660" y="550" width="12" height="72" fill="#6b4f34"/>
    <rect x="524" y="514" width="56" height="22" rx="3" fill="#c8583a"/>
    <rect x="530" y="520" width="44" height="5" rx="2" fill="#f1e8d4" stroke="none"/>
  </g>`;
export const livingSet = {
  ground: { near: GROUND },
  bounds: [-150, 0, W + 150, H] as [number, number, number, number],
  background: "#dcd0b9",
  mood: "morning",
  layers: [
    { id: "wall", parallax: 0, z: -100, art: livingWall() },
    { id: "floor", parallax: 1, z: -50, art: livingFloor() },
    { id: "sofa", parallax: 1, z: -14, art: livingSofa() },
    { id: "table", parallax: 1, z: -11, art: livingTable() },
  ],
  marks: {
    center: { x: 640 },
    sofaSeat: { x: 260, seat: 100 },
    dylanPack: { x: 700 },
    boxSpot: { x: 640 },
    milesSpot: { x: 880 },
    passSpot: { x: 980 },
    door: { x: 1192 },
    boxD1: { x: 1060, y: GROUND },
    boxD2: { x: 1140, y: GROUND },
    boxD3: { x: 1220, y: GROUND },
    boxD4: { x: 1020, y: GROUND },
    boxD5: { x: 1190, y: GROUND },
    tableTop: { x: 548, y: 536 },
    laptopLook: { x: 880, y: 560 },
    screenLook: { x: 420, y: 560 },
  } as Record<string, { x: number; y?: number; seat?: number }>,
  lighting: {
    ambient: { color: "#1c1f4a", opacity: 0.08 },
    lights: [
      { id: "sun", type: "point", x: 815, y: 210, radius: 520, glow: 0.3, color: "#fff0b8", moods: ["morning", "day"] },
      { id: "key", type: "directional", angle: 120, glow: 0, moods: ["morning", "day", "afternoon"] },
    ],
    vignette: { color: "#000", opacity: 0.24 },
  },
};

// ════════════════════════════════════════════════════════════════════════════════════════════
// KITCHEN — counter with the drawer (fixture rig), upper cabinets, fridge
// ════════════════════════════════════════════════════════════════════════════════════════════
const kitchenWall = () => `
  <rect x="-200" y="-80" width="1700" height="610" fill="#e6dcc9"/>
  <rect x="-200" y="-80" width="1700" height="44" fill="#d2c5ab"/>
  <rect x="-200" y="498" width="1700" height="26" fill="#b3a488"/>
  <!-- tiles -->
  ${Array.from({ length: 13 }, (_, i) => `<line x1="${480 + i * 54}" y1="330" x2="${480 + i * 54}" y2="466" stroke="#d0c4ab" stroke-width="2"/>`).join("")}
  ${[366, 402, 438].map((y) => `<line x1="480" y1="${y}" x2="1130" y2="${y}" stroke="#d0c4ab" stroke-width="2"/>`).join("")}
  <!-- upper cabinets -->
  <g stroke="${INK}" stroke-width="3" stroke-linejoin="round">
    <rect x="500" y="110" width="240" height="190" fill="#7b8c79"/>
    <line x1="620" y1="114" x2="620" y2="296" stroke="#5f6e5d" stroke-width="3"/>
    <rect x="604" y="196" width="8" height="26" rx="4" fill="#e8dcc2"/><rect x="628" y="196" width="8" height="26" rx="4" fill="#e8dcc2"/>
    <rect x="760" y="110" width="200" height="190" fill="#7b8c79"/>
    <rect x="860" y="196" width="8" height="26" rx="4" fill="#e8dcc2"/>
    <rect x="990" y="196" width="130" height="12" rx="3" fill="#8a6a4a"/>
    <rect x="1002" y="152" width="24" height="44" rx="4" fill="#c8583a"/><rect x="1030" y="160" width="22" height="36" rx="4" fill="#e8c07a"/>
    <rect x="1056" y="146" width="26" height="50" rx="4" fill="#3f6fa8"/><rect x="1086" y="162" width="20" height="34" rx="4" fill="#5f8a5a"/>
  </g>
  <!-- fridge -->
  <g stroke="${INK}" stroke-width="3.2" stroke-linejoin="round">
    <rect x="1140" y="196" width="132" height="372" rx="8" fill="#d3d8db"/>
    <line x1="1140" y1="392" x2="1272" y2="392" stroke="#9aa3a8" stroke-width="3"/>
    <rect x="1152" y="230" width="8" height="60" rx="4" fill="#9aa3a8"/>
    <rect x="1152" y="420" width="8" height="70" rx="4" fill="#9aa3a8"/>
    <rect x="1176" y="250" width="30" height="36" rx="2" fill="#e8c07a" stroke="none"/>
    <rect x="1214" y="244" width="34" height="46" rx="2" fill="#f1e8d4" stroke="none"/>
    <line x1="1222" y1="254" x2="1240" y2="254" stroke="#c8583a" stroke-width="3"/><line x1="1222" y1="264" x2="1236" y2="264" stroke="#8a8a8a" stroke-width="3"/>
  </g>`;
const kitchenFloor = () => `
  <rect x="-400" y="522" width="2100" height="220" fill="#c7b795"/>
  <rect x="-400" y="522" width="2100" height="6" fill="#a39372"/>
  ${[568, 622, 684].map((y) => `<line x1="-400" y1="${y}" x2="1700" y2="${y}" stroke="#ab9b7a" stroke-width="2.4"/>`).join("")}
  ${Array.from({ length: 12 }, (_, i) => `<line x1="${-40 + i * 130}" y1="528" x2="${-70 + i * 130}" y2="720" stroke="#ab9b7a" stroke-width="2.2"/>`).join("")}`;
const kitchenCounter = () => `
  <g stroke="${INK}" stroke-width="3.2" stroke-linejoin="round">
    <rect x="486" y="480" width="640" height="160" fill="#7b8c79"/>
    <line x1="700" y1="484" x2="700" y2="640" stroke="#5f6e5d" stroke-width="3"/>
    <line x1="1100" y1="484" x2="1100" y2="640" stroke="#5f6e5d" stroke-width="3"/>
    <rect x="722" y="520" width="10" height="30" rx="5" fill="#e8dcc2"/>
    <rect x="1036" y="540" width="10" height="30" rx="5" fill="#e8dcc2"/>
    <rect x="1118" y="540" width="10" height="30" rx="5" fill="#e8dcc2"/>
    <rect x="476" y="462" width="660" height="20" rx="4" fill="#e9e4da"/>
    <rect x="476" y="462" width="660" height="5" rx="2" fill="#fbf8f2" stroke="none"/>
    <!-- kettle on the counter -->
    <rect x="576" y="420" width="56" height="42" rx="10" fill="#c8583a"/>
    <path d="M632 432 q16 6 4 22" fill="none" stroke="${INK}" stroke-width="4"/>
    <path d="M584 420 q20 -16 40 0" fill="none" stroke="${INK}" stroke-width="4"/>
    <!-- a jar and a bowl -->
    <rect x="730" y="418" width="34" height="44" rx="5" fill="#cfe0e6" stroke="${INK}" stroke-width="2.6"/>
    <rect x="734" y="408" width="26" height="12" rx="3" fill="#8a6a4a" stroke="${INK}" stroke-width="2.6"/>
    <path d="M1000 462 q28 -26 56 0 Z" fill="#e8c07a" stroke="${INK}" stroke-width="2.8"/>
  </g>`;
export const kitchenSet = {
  ground: { near: GROUND },
  bounds: [-150, 0, W + 150, H] as [number, number, number, number],
  background: "#e6dcc9",
  mood: "morning",
  fixtures: [{ id: "drawer", character: "drawer", mark: "drawerSpot", z: 4 }],
  layers: [
    { id: "wall", parallax: 0, z: -100, art: kitchenWall() },
    { id: "floor", parallax: 1, z: -50, art: kitchenFloor() },
    { id: "counter", parallax: 1, z: -12, art: kitchenCounter() },
  ],
  marks: {
    center: { x: 640 },
    drawerSpot: { x: 900, y: 466 },
    drawerInside: { x: 884, y: 506 },
    drawerStand: { x: 796 },
    kitchenDoor: { x: 150 },
    counterTop: { x: 610, y: 462 },
    drawerFront: { x: 900, y: 492 },
  } as Record<string, { x: number; y?: number }>,
  lighting: {
    ambient: { color: "#1c1f4a", opacity: 0.06 },
    lights: [
      { id: "sun", type: "point", x: 360, y: 240, radius: 560, glow: 0.3, color: "#fff0b8" },
      { id: "key", type: "directional", angle: 120, glow: 0 },
    ],
    vignette: { color: "#000", opacity: 0.22 },
  },
};

/** The kitchen drawer: a small scenery rig whose front slides out (`open`) and back (`close`). */
export const drawerDoc: ToonDoc = {
  format: "toon",
  version: 1,
  name: "drawer",
  skeleton: [{ id: "root" }, { id: "front", parent: "root", from: [0, 26] }],
  parts: [
    { id: "hole", type: "rigid", bone: "root", art: `<rect x="-68" y="0" width="136" height="54" fill="#2b2723"/><rect x="-68" y="0" width="136" height="8" fill="#181512"/>` },
    {
      id: "front",
      type: "rigid",
      bone: "front",
      art: `<rect x="-72" y="-4" width="144" height="56" rx="3" fill="#7b8c79" stroke="#262230" stroke-width="3"/><rect x="-72" y="-4" width="144" height="7" fill="#8fa08c"/><rect x="-16" y="16" width="32" height="9" rx="4" fill="#e8dcc2" stroke="#262230" stroke-width="2.4"/>`,
    },
  ],
  anchors: {},
  controls: {},
  behaviors: [],
  clips: {
    open: { duration: 0.55, tracks: { "bones.front.x": [[0, 0, "sineInOut"], [0.55, 86, "sineInOut"]] } },
    close: { duration: 0.5, tracks: { "bones.front.x": [[0, 86, "sineInOut"], [0.5, 0, "sineInOut"]] } },
  },
} as unknown as ToonDoc;

/** Wall clock fixture for the room: second hand ticks. */
const clockTicks = Array.from({ length: 12 }, (_, i) => {
  const a = (i * 30 * Math.PI) / 180;
  return `<line x1="${Math.sin(a) * 30}" y1="${-Math.cos(a) * 30}" x2="${Math.sin(a) * 36}" y2="${-Math.cos(a) * 36}" stroke="${INK}" stroke-width="3"/>`;
}).join("");
const hourA = (270 * Math.PI) / 180, minuteA = (60 * Math.PI) / 180; // late night: past 11
export const clockDoc: ToonDoc = {
  format: "toon",
  version: 1,
  name: "clock",
  skeleton: [{ id: "root" }, { id: "second", parent: "root", from: [0, 0], to: [0, -26] }],
  parts: [
    { id: "rim", type: "rigid", bone: "root", art: `<circle r="46" fill="#7d6c58" stroke="${INK}" stroke-width="4"/><circle r="40" fill="#f4ecd8" stroke="${INK}" stroke-width="3"/>${clockTicks}` },
    { id: "hands", type: "rigid", bone: "root", art: `<line x1="0" y1="0" x2="${Math.sin(hourA) * 18}" y2="${-Math.cos(hourA) * 18}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><line x1="0" y1="0" x2="${Math.sin(minuteA) * 28}" y2="${-Math.cos(minuteA) * 28}" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/><circle r="4" fill="#b23a3a" stroke="${INK}" stroke-width="2"/>` },
    { id: "secondHand", type: "rigid", bone: "second", art: `<line x1="0" y1="5" x2="0" y2="-33" stroke="#b23a3a" stroke-width="2.6" stroke-linecap="round"/>` },
  ],
  anchors: {},
  controls: {},
  behaviors: [],
  clips: { loop: { duration: 60, loop: true, tracks: { "bones.second.rotation": [[0, 0, "linear"], [60, 360, "linear"]] } } },
} as unknown as ToonDoc;

// ════════════════════════════════════════════════════════════════════════════════════════════
// THE LAPTOP SCREEN — browser with 47 open tabs (and the final browser with ONE tab)
// ════════════════════════════════════════════════════════════════════════════════════════════
const tabColors = ["#e6ebf0", "#dbe3ea", "#eef2f5", "#d5dee6", "#e9eef2"];
export function browserSet(tabCount: number, mode: "page" | "blank" | "notes") {
  const step = tabCount > 1 ? Math.min(24, 1090 / tabCount) : 200;
  const tabW = step - 2;
  const tabs = Array.from({ length: tabCount }, (_, i) => {
    const x = 8 + i * step;
    const c = tabColors[i % tabColors.length];
    const active = i === tabCount - 1;
    const fav = ["#c8583a", "#3f6fa8", "#5f8a5a", "#e8c07a", "#8a3f55", "#2f7f7a"][i % 6];
    return `<g><rect x="${x}" y="${active ? 6 : 10}" width="${tabW}" height="${active ? 40 : 36}" rx="6" fill="${active ? "#f6f5f0" : c}" stroke="#9aa7b4" stroke-width="1.4"/><rect x="${x + 5}" y="${active ? 17 : 20}" width="10" height="10" rx="2" fill="${fav}"/>${tabW > 30 ? `<rect x="${x + 19}" y="${active ? 20 : 23}" width="${tabW - 26}" height="5" rx="2" fill="#8d9aa8"/>` : ""}</g>`;
  }).join("");
  const stripEnd = 8 + tabCount * step;
  const chip = `${tabCount} ${tabCount === 1 ? "TAB" : "TABS"}`;
  const page =
    mode === "blank"
      ? `<rect x="150" y="112" width="980" height="580" rx="6" fill="#ffffff" stroke="#c8cfd6" stroke-width="2"/>
         <rect x="190" y="152" width="180" height="14" rx="4" fill="#dfe5ea"/>
         <rect x="190" y="200" width="2" height="26" fill="#2f6fa8"/>`
      : mode === "notes"
        ? `<rect x="150" y="112" width="980" height="580" rx="6" fill="#ffffff" stroke="#c8cfd6" stroke-width="2"/>
           <rect x="190" y="146" width="240" height="16" rx="4" fill="#2f3f55"/>
           ${[
             "1. Tell us about the packaging project.",
             "2. How did you choose the colors?",
             "3. What was your design process?",
             "4. How did you simplify the final piece?",
             "5. What would you improve next?",
           ]
             .map((q, i) => T(192, 204 + i * 62, 22, "#31465e", q))
             .join("")}
           <rect x="190" y="520" width="2" height="26" fill="#2f6fa8"/>`
        : `<rect x="0" y="88" width="1280" height="632" fill="#f4f1ea"/>
           <rect x="0" y="88" width="200" height="632" fill="#2b3a4a"/>
           ${["Home", "Tutorials", "Portfolios", "Tools", "Clients", "Fun"].map((s, i) => T(26, 150 + i * 54, 20, i === 1 ? "#ffd98a" : "#c3d0dc", s)).join("")}
           <rect x="232" y="120" width="740" height="230" rx="10" fill="#3f6fa8"/>
           <circle cx="602" cy="235" r="44" fill="#f6f5f0"/><polygon points="588,214 588,256 624,235" fill="#3f6fa8"/>
           ${T(250, 392, 30, "#2f3f55", "Design Tutorial: Layout that Works", "bold")}
           ${[0, 1, 2, 3, 4].map((i) => `<rect x="250" y="${424 + i * 34}" width="${i === 4 ? 380 : 680}" height="12" rx="6" fill="#cfd6dc"/>`).join("")}
           ${[0, 1, 2].map((i) => `<rect x="1000" y="${130 + i * 190}" width="230" height="160" rx="10" fill="#e4e0d4"/><rect x="1014" y="${144 + i * 190}" width="202" height="86" rx="6" fill="${["#c98a6a", "#5f8a5a", "#8a3f55"][i]}"/><rect x="1014" y="${242 + i * 190}" width="150" height="10" rx="5" fill="#b9b3a4"/>`).join("")}`;
  const art = `
    <rect x="0" y="0" width="1280" height="720" fill="#f6f5f0"/>
    <rect x="0" y="0" width="1280" height="46" fill="#c6d0da"/>
    ${tabs}
    <rect x="${stripEnd}" y="14" width="26" height="26" rx="5" fill="#dbe3ea" stroke="#9aa7b4" stroke-width="1.4"/>
    ${T(stripEnd + 13, 33, 20, "#4a5a6a", "+", "bold", "middle")}
    <rect x="1148" y="8" width="118" height="32" rx="16" fill="${tabCount === 1 ? "#2f7f7a" : "#1f2a44"}"/>
    ${T(1207, 31, 17, "#ffffff", chip, "bold", "middle")}
    <rect x="0" y="46" width="1280" height="42" fill="#eef1f4"/>
    <circle cx="30" cy="67" r="9" fill="#43566a"/><circle cx="68" cy="67" r="9" fill="#9aa7b4"/><circle cx="106" cy="67" r="9" fill="#9aa7b4"/>
    <rect x="140" y="54" width="880" height="26" rx="13" fill="#ffffff" stroke="#c8cfd6" stroke-width="1.6"/>
    <circle cx="160" cy="67" r="6" fill="none" stroke="#7a8a9a" stroke-width="2.4"/>
    ${T(176, 72, 15, "#4a5a6a", tabCount === 1 ? "mail.local/drafts/interview-notes" : "designhub.example/tutorial/layout-that-works")}
    <g><rect x="1166" y="56" width="28" height="22" rx="3" fill="#ffffff" stroke="#43566a" stroke-width="2.2"/><path d="M1166 58 l14 11 l14 -11" fill="none" stroke="#43566a" stroke-width="2.2"/><circle cx="1188" cy="58" r="9" fill="#c8583a"/></g>
    ${T(1188, 62, 12, "#ffffff", "1", "bold", "middle")}
    ${page}
    <rect x="0" y="0" width="1280" height="720" fill="none" stroke="#9aa7b4" stroke-width="4"/>`;
  const marks: Record<string, { x: number; y: number }> = {
    center: { x: 640, y: 360 },
    counter: { x: 1207, y: 24 },
    inbox: { x: 1188, y: 58 },
    stripStart: { x: 20, y: 30 },
    stripEnd: { x: Math.min(stripEnd, 1100), y: 30 },
    pageCenter: { x: 640, y: 400 },
    blankTop: { x: 300, y: 170 },
    blankMid: { x: 560, y: 380 },
  };
  for (let i = 0; i < tabCount; i++) marks[`tab${i + 1}`] = { x: Math.round(8 + i * step + tabW / 2), y: 28 };
  return {
    ground: { near: 700 },
    bounds: [-150, 0, W + 150, H] as [number, number, number, number],
    background: "#f6f5f0",
    mood: "day",
    layers: [{ id: "browser", parallax: 0, z: -100, art }],
    marks,
  };
}

// ════════════════════════════════════════════════════════════════════════════════════════════
// MAIL — the laptop's mail app (inbox, Northline message, sent message, interview invitation)
// ════════════════════════════════════════════════════════════════════════════════════════════
export type MailSpec = {
  kind: "inbox" | "message" | "sent" | "invite";
  from?: string;
  subject: string;
  body?: string[];
  badge?: { text: string; x: number; y: number; color?: string };
  attachments?: string[];
};
export function mailSet(spec: MailSpec) {
  const unread = spec.kind === "inbox" || spec.kind === "message" || spec.kind === "invite";
  const listRows = [
    { from: "Northline Design Studio", subj: "Portfolio pieces: we like your work", time: "21:14", unread: unread, hot: true },
    { from: "Design Weekly", subj: "10 layout trends this year", time: "18:02", unread: false },
    { from: "Client: Harbor Market", subj: "Invoice question", time: "Mon", unread: false },
    { from: "Tutorial Hub", subj: "New course: faster workflow", time: "Sun", unread: false },
  ];
  const sidebar = `
    <rect x="0" y="0" width="220" height="720" fill="#e9e5dc"/>
    <rect x="0" y="0" width="1280" height="44" fill="#3a4a5c"/>
    ${T(20, 29, 18, "#f4f1ea", "Mail", "bold")}
    ${T(1160, 29, 14, "#c3d0dc", "miles.grant@mail.local")}
    ${["Inbox", "Starred", "Sent", "Drafts", "Archive"].map((s, i) => `<rect x="14" y="${76 + i * 44}" width="192" height="34" rx="8" fill="${i === (spec.kind === "sent" ? 2 : 0) ? "#cfd8e0" : "none"}"/>${T(28, 100 + i * 44, 17, "#2f3f55", s, i === 0 ? "bold" : "normal", "start")}`).join("")}
      ${unread ? `<circle cx="180" cy="90" r="11" fill="#c8583a"/>${T(180, 95, 13, "#fff", "1", "bold", "middle")}` : ""}`;
  const rows = spec.kind === "sent"
    ? `<rect x="220" y="44" width="340" height="676" fill="#f7f5f0"/>
       <rect x="236" y="60" width="308" height="78" rx="6" fill="#e3e8ee"/>
       ${T(252, 86, 15, "#6a7a8a", "To: Northline Design Studio")}
       ${T(252, 110, 17, "#2f3f55", "Portfolio: Miles Grant", "bold")}
       ${T(252, 130, 13, "#8a97a4", "Sent just now")}`
    : `<rect x="220" y="44" width="360" height="676" fill="#f7f5f0"/>
       ${listRows.map((r, i) => `<g><rect x="220" y="${44 + i * 86}" width="360" height="86" fill="${i === 0 && unread ? "#e3ecf4" : "#f7f5f0"}"/><line x1="220" y1="${130 + i * 86}" x2="580" y2="${130 + i * 86}" stroke="#d8d2c6" stroke-width="2"/>${r.unread ? `<circle cx="244" cy="${86 + i * 86}" r="6" fill="#c8583a"/>` : ""}${T(260, 78 + i * 86, 16, "#2f3f55", r.from, r.unread ? "bold" : "normal")}${T(566, 78 + i * 86, 12, "#8a97a4", r.time, "normal", "end")}${T(260, 104 + i * 86, 14, "#5a6a7a", r.subj)}</g>`).join("")}`;
  let pane = "";
  if (spec.kind === "message" || spec.kind === "invite") {
    const body = (spec.body ?? []).map((l, i) => T(614, 232 + i * 36, 21, "#2f3f55", l)).join("");
    pane = `
      <rect x="580" y="44" width="700" height="676" fill="#ffffff"/>
      <rect x="580" y="44" width="700" height="10" fill="#3a4a5c"/>
      <rect x="614" y="80" width="44" height="44" rx="10" fill="#1f5a57"/>${T(636, 110, 22, "#fff", "N", "bold", "middle")}
      ${T(674, 98, 22, "#2f3f55", spec.from ?? "Northline Design Studio", "bold")}
      ${T(674, 122, 15, "#7a8a9a", "hello@northline.studio  -  to me")}
      ${T(614, 170, 26, "#1f2a44", spec.subject, "bold")}
      <line x1="614" y1="188" x2="1246" y2="188" stroke="#d8dde2" stroke-width="2"/>
      ${body}`;
  } else if (spec.kind === "sent") {
    const att = (spec.attachments ?? []).map((a, i) => `<g><rect x="614" y="${430 + i * 62}" width="480" height="50" rx="8" fill="#f1f3f5" stroke="#c3ccd4" stroke-width="2"/><rect x="626" y="${440 + i * 62}" width="30" height="30" rx="4" fill="${i === 0 ? "#c8583a" : "#2f7f7a"}"/><path d="M632 ${456 + i * 62} h18 M632 ${464 + i * 62} h12" stroke="#fff" stroke-width="2.4"/>${T(670, 462 + i * 62, 18, "#2f3f55", a)}${T(1070, 462 + i * 62, 14, "#7a8a9a", "PDF", "bold", "end")}</g>`).join("");
    pane = `
      <rect x="560" y="44" width="720" height="676" fill="#ffffff"/>
      <rect x="560" y="44" width="720" height="10" fill="#3a4a5c"/>
      ${T(596, 106, 28, "#1f2a44", spec.subject, "bold")}
      ${T(596, 138, 15, "#7a8a9a", "To: Northline Design Studio <hello@northline.studio>")}
      <line x1="596" y1="158" x2="1246" y2="158" stroke="#d8dde2" stroke-width="2"/>
      ${(spec.body ?? []).map((l, i) => T(596, 200 + i * 36, 21, "#2f3f55", l)).join("")}
      ${att}
      <g><rect x="596" y="580" width="330" height="66" rx="33" fill="#2f7f7a"/><circle cx="634" cy="613" r="17" fill="#ffffff"/><path d="M625 613 l7 8 l13 -16" fill="none" stroke="#2f7f7a" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>${T(664, 622, 24, "#ffffff", "Message sent", "bold")}</g>`;
  } else if (spec.kind === "inbox") {
    pane = `<rect x="580" y="44" width="700" height="676" fill="#f1eee7"/>${T(930, 380, 20, "#9aa3ab", "Select a message to read", "normal", "middle")}`;
  }
  const badge = spec.badge
    ? `<g><rect x="${spec.badge.x - 170}" y="${spec.badge.y - 28}" width="340" height="56" rx="12" fill="${spec.badge.color ?? "#c8583a"}"/>${T(spec.badge.x, spec.badge.y + 9, 24, "#ffffff", spec.badge.text, "bold", "middle")}</g>`
    : "";
  const art = `
    <rect x="0" y="0" width="1280" height="720" fill="#f7f5f0"/>
    ${sidebar}
    ${rows}
    ${pane}
    ${badge}
    <rect x="0" y="0" width="1280" height="720" fill="none" stroke="#3a4a5c" stroke-width="4"/>`;
  return {
    ground: { near: 700 },
    bounds: [-150, 0, W + 150, H] as [number, number, number, number],
    background: "#f7f5f0",
    mood: "day",
    layers: [{ id: "mail", parallax: 0, z: -100, art }],
    marks: {
      center: { x: 640, y: 360 },
      message: { x: 900, y: 330 },
      subject: { x: 900, y: 170 },
      badge: { x: spec.badge?.x ?? 640, y: spec.badge?.y ?? 360 },
      badgeLeft: { x: (spec.badge?.x ?? 640) - 140, y: spec.badge?.y ?? 360 },
      attachA: { x: 860, y: 462 },
      attachB: { x: 860, y: 524 },
      sentBadge: { x: 760, y: 614 },
      row1: { x: 400, y: 86 },
      cursorStart: { x: 980, y: 430 },
    } as Record<string, { x: number; y: number }>,
  };
}

// ════════════════════════════════════════════════════════════════════════════════════════════
// PORTFOLIO FOLDER — the three unfinished projects; and the crowded project folder grid
// ════════════════════════════════════════════════════════════════════════════════════════════
const folderBoard = () => `
  <rect x="0" y="0" width="1280" height="720" fill="#3b3129"/>
  ${Array.from({ length: 18 }, (_, i) => `<line x1="${-100 + i * 90}" y1="0" x2="${-100 + i * 90}" y2="720" stroke="#332a23" stroke-width="3"/>`).join("")}
  <rect x="70" y="44" width="1140" height="640" rx="14" fill="#2f3b4a"/>
  <rect x="70" y="44" width="1140" height="40" rx="14" fill="#3f4d5e"/>
  <rect x="70" y="66" width="1140" height="18" fill="#3f4d5e"/>
  ${T(104, 72, 19, "#e8edf2", "PORTFOLIO - MILES GRANT", "bold")}`;
export function portfolioSet() {
  const art = `${folderBoard()}
    <rect x="140" y="370" width="280" height="330" rx="10" fill="#24303c"/>
    <rect x="500" y="370" width="280" height="330" rx="10" fill="#24303c"/>
    <rect x="860" y="370" width="280" height="330" rx="10" fill="#24303c"/>
    <rect x="140" y="110" width="1000" height="2" fill="none"/>`;
  return {
    ground: { near: 700 },
    bounds: [-150, 0, W + 150, H] as [number, number, number, number],
    background: "#3b3129",
    mood: "day",
    layers: [{ id: "folder", parallax: 0, z: -100, art }],
    marks: {
      center: { x: 640, y: 360 },
      cardPackAt: { x: 280, y: 376 },
      cardCoffeeAt: { x: 640, y: 376 },
      cardConceptAt: { x: 1000, y: 376 },
      offRight: { x: 1460, y: 376 },
      offTop: { x: 280, y: 376 },
      title: { x: 380, y: 70 },
    } as Record<string, { x: number; y: number }>,
  };
}
export function folderGridSet() {
  const cards = [] as string[];
  const names = ["logo_v1", "poster_a", "pack_old", "menu", "flyer_2", "type_test", "pack_v3", "cafe_id", "icons", "layout_x", "badge", "colors", "sketch1", "sketch2", "brochure", "label", "web_draft", "sign"];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 6; c++) {
      const i = r * 6 + c;
      const x = 150 + c * 168, y = 100 + r * 186;
      if (i === 7) {
        // the packaging project (col 1, row 1)
        cards.push(`<g><rect x="${x}" y="${y}" width="150" height="160" rx="8" fill="#f3ead8" stroke="#c8583a" stroke-width="3"/>${placeArt(PACKAGING_ART(84, 84), `translate(${x + 75},${y + 70})`)}${T(x + 75, y + 146, 13, "#3a3a3a", "pack v3", "bold", "middle")}</g>`);
      } else if (i === 16) {
        // the coffee shop identity (col 4, row 2)
        cards.push(`<g><rect x="${x}" y="${y}" width="150" height="160" rx="8" fill="#eef3ee" stroke="#2f7f7a" stroke-width="3"/>${placeArt(COFFEE_IDENTITY_ART(84, 84), `translate(${x + 75},${y + 70})`)}${T(x + 75, y + 146, 13, "#2f4f4c", "cafe id", "bold", "middle")}</g>`);
      } else {
        const col = ["#d9d2c4", "#cfd8e0", "#e4d6c8", "#d6dfd2"][i % 4];
        cards.push(`<g><rect x="${x}" y="${y}" width="150" height="160" rx="8" fill="${col}"/><rect x="${x + 12}" y="${y + 12}" width="126" height="96" rx="5" fill="${mix("#ffffff", col, 0.4)}"/><rect x="${x + 14}" y="${y + 122}" width="86" height="9" rx="4" fill="#8d8a82"/><rect x="${x + 14}" y="${y + 138}" width="56" height="7" rx="3" fill="#a8a49a"/>${T(x + 140, y + 24, 12, "#8a5a2b", "WIP", "bold", "end")}</g>`);
      }
    }
  }
  const art = `${folderBoard()}
    ${T(104, 72, 19, "#e8edf2", "PROJECTS - 18 UNFINISHED FILES", "bold")}
    ${cards.join("")}
    <rect x="100" y="60" width="1080" height="2" fill="none"/>`;
  return {
    ground: { near: 700 },
    bounds: [-150, 0, W + 150, H] as [number, number, number, number],
    background: "#3b3129",
    mood: "day",
    layers: [{ id: "grid", parallax: 0, z: -100, art }],
    marks: {
      center: { x: 640, y: 360 },
      packCard: { x: 393, y: 180 },
      cafeCard: { x: 897, y: 552 },
      gridTL: { x: 225, y: 180 },
      gridTR: { x: 1065, y: 180 },
      gridBL: { x: 225, y: 552 },
      gridBR: { x: 1065, y: 552 },
      gridTop: { x: 640, y: 120 },
      gridMid: { x: 640, y: 360 },
      gridLow: { x: 640, y: 600 },
      pickAAt: { x: 393, y: 180 },
      pickBAt: { x: 897, y: 552 },
      offRight: { x: 1460, y: 300 },
    } as Record<string, { x: number; y: number }>,
  };
}

// ════════════════════════════════════════════════════════════════════════════════════════════
// PROPS — by kind. Standing props have their origin at the bottom centre; held props at the grip.
// ════════════════════════════════════════════════════════════════════════════════════════════
/** A portfolio piece card; origin at its bottom centre so it stands on the desk. */
const cardFrame = (inner: string, tag?: string) => `
  <g stroke="${INK}" stroke-width="3" stroke-linejoin="round">
    <rect x="-60" y="-142" width="120" height="142" rx="8" fill="#f6f2e8"/>
    <rect x="-60" y="-142" width="120" height="118" fill="#ffffff"/>
    <g transform="translate(0,-76)">${inner}</g>
    ${tag ? `<rect x="-50" y="-26" width="64" height="18" rx="6" fill="#c8583a"/><text x="-18" y="-13" font-family="${FONT}" font-size="11" font-weight="bold" fill="#fff" text-anchor="middle">${tag}</text>` : ""}
  </g>`;
export const PROPS = {
  /** Empty takeaway coffee cup (origin bottom centre). */
  cup: {
    radius: 28,
    points: { grip: [0, -10], top: [0, -56] },
    art: () => `<g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"><path d="M-20 0 L-15 -52 L15 -52 L20 0 Z" fill="#efe7d8"/><rect x="-18" y="-46" width="36" height="12" fill="#b9854e"/><path d="M-17 -34 h34 l-2 16 h-30 Z" fill="#c8583a" stroke="none"/><ellipse cx="0" cy="-52" rx="15" ry="5" fill="#d9d0be"/><ellipse cx="0" cy="-52" rx="10" ry="3" fill="#8a6440" stroke="none"/></g>`,
  },
  /** Sticky note (origin its centre). */
  note: {
    radius: 22,
    art: () => `<g transform="rotate(-4)"><rect x="-20" y="-20" width="40" height="40" fill="#f2d86a" stroke="#b89a2e" stroke-width="2"/><path d="M-12 -8 h24 M-12 0 h20 M-12 8 h22" stroke="#a88c3a" stroke-width="2.4"/><path d="M10 -20 l10 10 l-10 0 Z" fill="#d9bd4e" stroke="#b89a2e" stroke-width="1.6"/></g>`,
  },
  /** A stack of loose papers (origin bottom centre). */
  papers: {
    radius: 20,
    art: () => `<g stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"><path d="M-30 0 L-34 -34 L24 -38 L30 0 Z" fill="#f4f1ea"/><path d="M-26 -8 L-28 -40 L30 -42 L32 -8 Z" fill="#ffffff"/><path d="M-18 -30 h34 M-18 -22 h26" stroke="#b9c2cc" stroke-width="2.4"/></g>`,
  },
  /** The tally sheet: exactly 53 marks (five rows of ten, then three). */
  sheet: {
    radius: 40,
    art: () => {
      const marks: string[] = [];
      for (let i = 0; i < 53; i++) {
        const col = i % 10, row = Math.floor(i / 10);
        const x = -44 + col * 9, y = -118 + row * 15;
        marks.push(`<line x1="${x}" y1="${y + 3}" x2="${x + 2}" y2="${y + 12}" stroke="#2f3f55" stroke-width="2.6" stroke-linecap="round"/>`);
      }
      return `<g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"><rect x="-52" y="-128" width="104" height="128" rx="4" fill="#fbf8f0"/><line x1="-40" y1="-124" x2="-40" y2="-4" stroke="#e0b8b0" stroke-width="2"/><text x="-32" y="-112" font-family="${FONT}" font-size="11" font-weight="bold" fill="#7a8a9a">TONIGHT</text>${marks.join("")}</g>`;
    },
  },
  /** Phone: screen art, back, grip near the bottom. */
  phone: {
    radius: 26,
    points: { grip: [0, 16], top: [0, -26] },
    art: () => `<g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"><rect x="-15" y="-28" width="30" height="56" rx="6" fill="#2c3440"/><rect x="-11" y="-23" width="22" height="44" rx="3" fill="#9fd4ff"/><circle cx="0" cy="24" r="2" fill="#5a6a7a" stroke="none"/></g>`,
    back: () => `<g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"><rect x="-15" y="-28" width="30" height="56" rx="6" fill="#3a4452"/><circle cx="-6" cy="-18" r="3.4" fill="#1c222c" stroke="none"/></g>`,
  },
  /** Portfolio folder (origin bottom centre). */
  folder: {
    radius: 34,
    art: () => `<g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"><path d="M-44 0 L-44 -62 L-10 -62 L-2 -52 L44 -52 L44 0 Z" fill="#c9a25c"/><rect x="-34" y="-44" width="68" height="8" rx="3" fill="#f6f2e8" stroke="none"/><rect x="-44" y="-12" width="88" height="6" fill="#a8853f" stroke="none"/></g>`,
  },
  /** The packaging design piece (finished). */
  packA: {
    radius: 56,
    art: () => cardFrame(PACKAGING_ART(92, 92), "DONE"),
  },
  /** The coffee shop identity, crowded earlier version. */
  packBusy: {
    radius: 56,
    art: () => cardFrame(COFFEE_BUSY_ART(92, 92), "DRAFT"),
  },
  /** The coffee shop identity, simplified final version. */
  packB: {
    radius: 56,
    art: () => cardFrame(COFFEE_IDENTITY_ART(92, 92), "DONE"),
  },
  /** The to-do list Miles wrote four months earlier. */
  list: {
    radius: 40,
    art: () => `<g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"><rect x="-48" y="-144" width="96" height="142" rx="4" fill="#fffdf6"/><text x="-36" y="-122" font-family="${FONT}" font-size="12" font-weight="bold" fill="#2f3f55">TO DO</text>${["PORTFOLIO", "NEW CLIENTS", "NEW TOOLS", "SKILLS"].map((s, i) => `<rect x="-36" y="${-108 + i * 24}" width="12" height="12" rx="2" fill="none" stroke="#2f3f55" stroke-width="2.2"/><text x="-18" y="${-98 + i * 24}" font-family="${FONT}" font-size="10" font-weight="bold" fill="#3a4a5c">${s}</text>`).join("")}</g>`,
  },
  /** A book Dylan packs (held, origin centre). */
  book: {
    radius: 22,
    art: () => `<g stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"><rect x="-26" y="-18" width="52" height="36" rx="3" fill="#3f6fa8"/><rect x="-26" y="-18" width="10" height="36" fill="#2f5585"/><rect x="-8" y="-10" width="26" height="5" rx="2" fill="#e8edf2" stroke="none"/></g>`,
  },
  /** Closed moving box (origin bottom centre). */
  box: {
    radius: 54,
    art: () => `<g stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"><rect x="-60" y="-96" width="120" height="96" rx="3" fill="#c9975c"/><rect x="-60" y="-96" width="120" height="16" fill="#a87a44"/><rect x="-8" y="-96" width="16" height="96" fill="#e3d2b4" stroke="none"/><path d="M-60 -80 h120" stroke="#8a6234" stroke-width="2.2"/><rect x="10" y="-52" width="36" height="22" rx="2" fill="#f4f1ea"/><path d="M15 -45 h24 M15 -38 h16" stroke="#8a8a8a" stroke-width="2"/></g>`,
  },
  /** Open moving box with flaps out (origin bottom centre). */
  boxOpen: {
    radius: 58,
    art: () => `<g stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"><path d="M-60 -96 L-84 -122 L-30 -112 Z" fill="#c9975c"/><path d="M60 -96 L84 -122 L30 -112 Z" fill="#c9975c"/><path d="M-60 -96 L60 -96 L60 0 L-60 0 Z" fill="#c9975c"/><rect x="-52" y="-98" width="104" height="16" fill="#3a2e24"/><rect x="-8" y="-80" width="16" height="80" fill="#e3d2b4" stroke="none"/></g>`,
  },
  /** Screen cursor arrow. */
  cursor: {
    radius: 14,
    art: () => `<g stroke="#ffffff" stroke-width="3.4" stroke-linejoin="round"><polygon points="0,0 0,30 8,23 14,36 20,33 14,21 24,21" fill="#1f2a44"/></g>`,
  },
  /** Portfolio card: packaging design. */
  cardPack: {
    radius: 150,
    art: () => `<g stroke="${INK}" stroke-width="3" stroke-linejoin="round"><rect x="-130" y="-160" width="260" height="330" rx="10" fill="#fbf8f0"/><rect x="-114" y="-144" width="228" height="210" rx="6" fill="#f4e6d0"/>${placeArt(PACKAGING_ART(150, 150), "translate(0,-44)")}<rect x="-114" y="84" width="120" height="14" rx="5" fill="#b9854e" stroke="none"/><rect x="-114" y="110" width="196" height="10" rx="5" fill="#cfc6b4" stroke="none"/><rect x="-114" y="130" width="150" height="10" rx="5" fill="#ded6c6" stroke="none"/><rect x="62" y="80" width="52" height="24" rx="8" fill="#c8583a"/><text x="88" y="97" font-family="${FONT}" font-size="13" font-weight="bold" fill="#fff" text-anchor="middle">WIP</text></g>`,
  },
  /** Portfolio card: coffee shop identity. */
  cardCoffee: {
    radius: 150,
    art: () => `<g stroke="${INK}" stroke-width="3" stroke-linejoin="round"><rect x="-130" y="-160" width="260" height="330" rx="10" fill="#fbf8f0"/><rect x="-114" y="-144" width="228" height="210" rx="6" fill="#eef3ee"/>${placeArt(COFFEE_IDENTITY_ART(150, 150), "translate(0,-44)")}<rect x="-114" y="84" width="130" height="14" rx="5" fill="#2f7f7a" stroke="none"/><rect x="-114" y="110" width="180" height="10" rx="5" fill="#cfc6b4" stroke="none"/><rect x="-114" y="130" width="140" height="10" rx="5" fill="#ded6c6" stroke="none"/><rect x="62" y="80" width="52" height="24" rx="8" fill="#c8583a"/><text x="88" y="97" font-family="${FONT}" font-size="13" font-weight="bold" fill="#fff" text-anchor="middle">WIP</text></g>`,
  },
  /** Portfolio card: the third, long-developed concept (still unfinished). */
  cardConcept: {
    radius: 150,
    art: () => `<g stroke="${INK}" stroke-width="3" stroke-linejoin="round"><rect x="-130" y="-160" width="260" height="330" rx="10" fill="#fbf8f0"/><rect x="-114" y="-144" width="228" height="210" rx="6" fill="#ece6f2"/><circle cx="0" cy="-40" r="56" fill="none" stroke="#8a6aa8" stroke-width="10" stroke-dasharray="14 10"/><path d="M-40 -40 q40 -44 80 0 t-80 0" fill="none" stroke="#8a6aa8" stroke-width="5"/><path d="M-70 -110 h60 M-70 -94 h40" stroke="#b9a8cc" stroke-width="6"/><rect x="-114" y="84" width="90" height="14" rx="5" fill="#8a6aa8" stroke="none"/><rect x="-114" y="110" width="200" height="10" rx="5" fill="#cfc6b4" stroke="none"/><rect x="-114" y="130" width="120" height="10" rx="5" fill="#ded6c6" stroke="none"/><rect x="62" y="80" width="52" height="24" rx="8" fill="#c8583a"/><text x="88" y="97" font-family="${FONT}" font-size="13" font-weight="bold" fill="#fff" text-anchor="middle">WIP</text></g>`,
  },
  /** Selection frame for the two chosen projects. */
  pickFrame: {
    radius: 90,
    art: () => `<g><rect x="-80" y="-90" width="160" height="180" rx="12" fill="none" stroke="#ffd24a" stroke-width="7"/><circle cx="66" cy="-76" r="18" fill="#2f7f7a" stroke="#fff" stroke-width="4"/><path d="M57 -76 l6 7 l12 -14" fill="none" stroke="#fff" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/></g>`,
  },
};
export type PropKind = keyof typeof PROPS;
