// Draws the five advisors. Each figure is defined once, in a coordinate system with the
// center of the face at 0,0, and then reused in every scene and portrait.
import trophy from "../art/trophy.svg?raw";
import { ADVISORS } from "../content/advisors.js";
import { t } from "../i18n/index.js";

const HEAD = "M-23 -8 C-23 -34 23 -34 23 -8 C23 13 14 29 0 29 C-14 29 -23 13 -23 -8 Z";
const TORSO = "M-62 100 C-62 62 -48 52 -15 42 L15 42 C48 52 62 62 62 100 Z";

function gradient(id, from, to) {
  return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${from}" /><stop offset="1" stop-color="${to}" /></linearGradient>`;
}

function base(id, { skin, shade, jacket, jacketDark }) {
  return `
    <defs>${gradient(`${id}-jacket`, jacket, jacketDark)}${gradient(`${id}-skin`, skin, shade)}</defs>
    <path fill="url(#${id}-jacket)" d="${TORSO}" />
    <path fill="${shade}" d="M-10 18 H10 V40 C10 50 -10 50 -10 40 Z" />`;
}

function head(id, { skin, shade }) {
  return `
    <ellipse cx="-23" cy="1" rx="4.5" ry="7" fill="${skin}" />
    <ellipse cx="23" cy="1" rx="4.5" ry="7" fill="${shade}" />
    <path fill="url(#${id}-skin)" d="${HEAD}" />
    <path fill="none" stroke="${shade}" stroke-width="2" stroke-linecap="round" d="M1 0 C3 5 5 9 0 10.5" />`;
}

function eyes(iris, lash = "#2a1d18", lashWidth = 1.7) {
  return [-9.5, 9.5].map((x) => `
    <g transform="translate(${x} -2)">
      <ellipse rx="5" ry="3.8" fill="#ffffff" />
      <circle r="2.7" fill="${iris}" />
      <circle r="1.3" fill="#17110e" />
      <circle cx="1" cy="-1.1" r="0.8" fill="#ffffff" />
      <path fill="none" stroke="${lash}" stroke-width="${lashWidth}" stroke-linecap="round" d="M-5.3 -0.8 C-3.5 -5 3.5 -5 5.3 -0.8" />
    </g>`).join("");
}

function brows(color, width, lift = 0) {
  return `<path fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" d="M-15.5 ${-9 - lift} Q-10 ${-12.5 - lift} -4.5 ${-9.5 - lift} M15.5 ${-9 - lift} Q10 ${-12.5 - lift} 4.5 ${-9.5 - lift}" />`;
}

const cheeks = (color) => `<g fill="${color}" opacity="0.35"><circle cx="-14" cy="8.5" r="4.2" /><circle cx="14" cy="8.5" r="4.2" /></g>`;

const smile = (color, width = 2) => `<path fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" d="M-7.5 16.5 Q0 22 7.5 16.5" />`;

const lips = (color) => `<path fill="${color}" d="M-8 15.8 Q-3 14 0 15.5 Q3 14 8 15.8 Q0 23.5 -8 15.8 Z" /><path fill="#ffffff" d="M-5.5 16.4 Q0 17 5.5 16.4 Q0 19.2 -5.5 16.4 Z" />`;

const shirtAndLapels = (shirt, lapel) => `
    <path fill="${shirt}" d="M-13 41 L0 56 L13 41 L19 47 L4 100 H-4 L-19 47 Z" />
    <path fill="${lapel}" d="M-15 41 L-25 46 L-28 62 L-20 65 L-3 100 L-8 74 Z M15 41 L25 46 L28 62 L20 65 L3 100 L8 74 Z" />`;

const COLORS = {
  growth: { skin: "#f6d0b1", shade: "#e2ac88", jacket: "#345a94", jacketDark: "#1d3761", background: "#cfe0f3" },
  inflation: { skin: "#dfa97f", shade: "#c4875e", jacket: "#8250b4", jacketDark: "#53307d", background: "#e6d9f3" },
  chief: { skin: "#fbdcc6", shade: "#e9b799", jacket: "#22457f", jacketDark: "#0f2549", background: "#fbe7b4" },
  money: { skin: "#f3cdb4", shade: "#dda587", jacket: "#56783f", jacketDark: "#334d25", background: "#d8e7cc" },
  employment: { skin: "#8d5a3b", shade: "#6d412a", jacket: "#47535f", jacketDark: "#272f38", background: "#cdeaf0" }
};

const FIGURES = {
  growth: (id, colors) => `
    ${base(id, colors)}
    ${shirtAndLapels("#ffffff", "#16294a")}
    <path fill="#c96f2e" d="M-4.5 55 L0 52 L4.5 55 L3 61 L6.5 92 L0 100 L-6.5 92 L-3 61 Z" />
    <path fill="none" stroke="#e79a5c" stroke-width="1.6" d="M-3.5 70 L4 64 M-4.5 80 L5 73 M-5.5 90 L6 82" />
    ${head(id, colors)}
    <path fill="#6a4426" opacity="0.22" d="M-22.5 3 C-20 22 -11 29.5 0 29.5 C11 29.5 20 22 22.5 3 C18 11 10 12.5 0 12.5 C-10 12.5 -18 11 -22.5 3 Z" />
    ${cheeks("#ef8f7a")}
    ${eyes("#4b7fb5")}
    ${brows("#5a3a20", 2.6)}
    ${smile("#8c4a35")}
    <path fill="#6a4426" d="M-24.5 -4 C-28 -24 -20 -36 -3 -37 C16 -40 28 -26 24.5 -4 C22.5 -9 21.5 -14 18 -18 C8 -14 -8 -15 -15 -22 C-18 -17 -22.5 -12 -24.5 -4 Z" />
    <path fill="none" stroke="#8b5e38" stroke-width="1.8" stroke-linecap="round" d="M-12 -25 C-4 -33 8 -34 16 -27 M-6 -21 C2 -26 11 -26 18 -22" />
    <g fill="#ffffff" fill-opacity="0.18" stroke="#1c2f52" stroke-width="2">
      <rect x="-17.5" y="-8.5" width="15" height="12.5" rx="4.5" />
      <rect x="2.5" y="-8.5" width="15" height="12.5" rx="4.5" />
      <path fill="none" d="M-2.5 -3.5 Q0 -5.5 2.5 -3.5 M-17.5 -4 L-22 -5 M17.5 -4 L22 -5" />
    </g>`,

  inflation: (id, colors) => `
    <path fill="#2e1c16" d="M-27 -8 C-32 -40 32 -40 27 -8 C28 8 36 20 34 36 C32 54 18 58 12 50 L-12 50 C-18 58 -32 54 -34 36 C-36 20 -28 8 -27 -8 Z" />
    ${base(id, colors)}
    <path fill="#fff1dc" d="M-13 41 Q0 62 13 41 L18 47 L3 86 H-3 L-18 47 Z" />
    <path fill="#c4875e" d="M-10 39 Q0 55 10 39 Z" />
    <path fill="#3f2363" d="M-15 41 L-25 46 L-27 66 L-18 66 L0 100 V88 L-9 66 Z M15 41 L25 46 L27 66 L18 66 L0 100 V88 L9 66 Z" />
    <circle cx="-30" cy="68" r="4" fill="#ffcf4a" stroke="#b27d00" />
    <path fill="none" stroke="#ffcf4a" stroke-width="1.4" d="M-10.5 43 Q0 56 10.5 43" />
    <circle cy="50.5" r="2" fill="#ffcf4a" />
    ${head(id, colors)}
    ${cheeks("#d9614c")}
    ${eyes("#5b3a1e", "#1c100c", 2.4)}
    ${brows("#2e1c16", 2.2, 1)}
    ${lips("#b3323f")}
    <path fill="#3d261d" d="M-25 4 C-30 -20 -22 -38 0 -38 C22 -38 30 -20 25 4 C24 -8 19 -17 8 -25 C2 -18 -14 -14 -20 -11 C-23 -7 -24 -2 -25 4 Z" />
    <path fill="none" stroke="#6b4534" stroke-width="1.8" stroke-linecap="round" d="M5 -27 C-3 -21 -13 -19 -20 -15 M10 -29 C19 -24 23 -15 24 -7 M-29 18 C-32 28 -30 38 -27 44 M29 18 C32 28 30 38 27 44" />
    <g fill="none" stroke="#ffcf4a" stroke-width="1.8"><circle cx="-24" cy="12" r="3.4" /><circle cx="24" cy="12" r="3.4" /></g>`,

  chief: (id, colors) => `
    <path fill="#7a3417" d="M-27 -6 C-32 -42 32 -42 27 -6 C29 6 31 16 28 27 C20 34 -20 34 -28 27 C-31 16 -29 6 -27 -6 Z" />
    ${base(id, colors)}
    ${shirtAndLapels("#ffffff", "#0b1c39")}
    <path fill="#f5b800" d="M-14 41 C-8 50 8 50 14 41 L17 47 C10 57 4 58 3 58 L10 82 L1 78 L-6 84 L-3 58 C-6 57 -12 54 -17 47 Z" />
    <path fill="none" stroke="#c98d00" stroke-width="1.3" stroke-linecap="round" d="M-11 47 Q0 56 11 47 M0 60 L2 75" />
    <g transform="translate(31 67)"><circle r="5" fill="#143366" stroke="#f5b800" stroke-width="1.5" /><path fill="none" stroke="#f5b800" stroke-width="1.2" d="M2 -2 A2.6 2.6 0 1 0 2 2 M-3.5 -0.6 H0.5 M-3.5 0.9 H0.5" /></g>
    ${head(id, colors)}
    ${cheeks("#f0806f")}
    ${brows("#7a3417", 2, 1)}
    ${lips("#c8434a")}`,

  money: (id, colors) => `
    ${base(id, colors)}
    ${shirtAndLapels("#fffdf4", "#2b411f")}
    <path fill="#a9812f" d="M-9 70 L0 84 L9 70 L13 100 H-13 Z" />
    <g fill="#7b5b17"><circle cy="90" r="1.4" /><circle cy="97" r="1.4" /></g>
    <path fill="#c9302c" stroke="#8f1d1a" stroke-width="0.8" d="M0 52 L-13 45 V60 Z M0 52 L13 45 V60 Z" />
    <rect x="-3" y="48.5" width="6" height="7" rx="2" fill="#e14a44" />
    <path fill="#c9cdd1" d="M-24 8 C-31 2 -30 -18 -20 -23 L-17 -8 Z M24 8 C31 2 30 -18 20 -23 L17 -8 Z" />
    ${head(id, colors)}
    <path fill="#ffffff" opacity="0.28" d="M-12 -23 Q-4 -29 5 -26 Q-3 -24 -9 -19 Z" />
    <path fill="none" stroke="#d29a7c" stroke-width="1.3" stroke-linecap="round" d="M-8 -17 Q0 -19.5 8 -17 M-6 -21 Q0 -22.5 6 -21" />
    ${cheeks("#e8705f")}
    ${eyes("#5f7f8c")}
    ${brows("#b4b9be", 3.6)}
    <path fill="none" stroke="#9b4a3c" stroke-width="1.8" stroke-linecap="round" d="M-4 20 Q0 22 4 20" />
    <path fill="#dfe2e5" stroke="#aeb4ba" stroke-width="0.8" d="M0 11.5 C-6 8.5 -15 13 -18.5 20.5 C-11 21.5 -4 20 0 16 C4 20 11 21.5 18.5 20.5 C15 13 6 8.5 0 11.5 Z" />
    <g fill="#ffffff" fill-opacity="0.15" stroke="#8a6a1f" stroke-width="1.6"><circle cx="-9.5" cy="-1.5" r="7.5" /><circle cx="9.5" cy="-1.5" r="7.5" /><path fill="none" d="M-2 -2.5 Q0 -4 2 -2.5 M-17 -2.5 L-22 -4 M17 -2.5 L22 -4" /></g>`,

  employment: (id, colors) => `
    ${base(id, colors)}
    <path fill="#2f9fb8" d="M-13 36 Q0 46 13 36 L15 43 L21 48 L5 100 H-5 L-21 48 L-15 43 Z" />
    <path fill="#24839a" d="M-13 36 Q0 46 13 36 L14.5 43 Q0 53 -14.5 43 Z" />
    <path fill="#1c232b" d="M-16 42 L-26 47 L-29 64 L-20 66 L-4 100 L-9 74 Z M16 42 L26 47 L29 64 L20 66 L4 100 L9 74 Z" />
    <path fill="#f0f4f6" d="M25 70 h13 l-1.5 7 h-10 z" />
    ${head(id, colors)}
    <path fill="#21150f" d="M-23.5 -2 C-23 20 -12 31.5 0 31.5 C12 31.5 23 20 23.5 -2 C20 9 15 11 9 11.5 Q0 9.5 -9 11.5 C-15 11 -20 9 -23.5 -2 Z" />
    <path fill="#a86f4d" d="M-7.5 15 Q0 13 7.5 15 Q7 21.5 0 21.5 Q-7 21.5 -7.5 15 Z" />
    <path fill="#ffffff" d="M-6 15.7 Q0 14.5 6 15.7 Q4.5 19 0 19 Q-4.5 19 -6 15.7 Z" />
    ${eyes("#3a2415", "#130b07")}
    ${brows("#21150f", 3)}
    <path fill="#21150f" d="M-24.5 -2 C-28 -26 -18 -37 0 -37 C18 -37 28 -26 24.5 -2 C23.5 -9 22 -15 18.5 -19 C10 -22.5 -10 -22.5 -18.5 -19 C-22 -15 -23.5 -9 -24.5 -2 Z" />
    <path fill="none" stroke="#4a3225" stroke-width="1.7" stroke-linecap="round" stroke-dasharray="0.1 4.2" d="M-18 -25 C-8 -32 8 -32 18 -25 M-13 -30 C-5 -34.5 5 -34.5 13 -30 M-19 -21 C-8 -26 8 -26 19 -21" />`
};

// The chief dozes off while the economy is stable, so her eyes and hair are separate.
const CHIEF_AWAKE = eyes("#3f7d58", "#4a2010", 2.2);
const CHIEF_ASLEEP = `
  <path fill="none" stroke="#14294a" stroke-width="2" d="M-23 -5 L23 -5" />
  <path fill="#3e74c4" stroke="#ffffff" stroke-width="1.5" d="M-19.5 -7 C-19 -12 -5 -11.5 0 -8.5 C5 -11.5 19 -12 19.5 -7 C20 3 12 6.5 6 4 C3 2.5 2 0 0 0 C-2 0 -3 2.5 -6 4 C-12 6.5 -20 3 -19.5 -7 Z" />
  <path fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" d="M-14 -3.5 Q-9.5 0.5 -5 -3.5 M5 -3.5 Q9.5 0.5 14 -3.5" />
  <path fill="none" stroke="#143366" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M31 -14 h6 l-6 7 h6 M38 -29 h8 l-8 9 h8" />`;
const CHIEF_HAIR = `
  <path fill="#93441f" d="M-27 14 C-33 -22 -22 -39 1 -39 C24 -39 33 -20 27 14 C25 2 23 -10 12 -22 C2 -13 -14 -10 -20 -12 C-24 -5 -25 4 -27 14 Z" />
  <path fill="none" stroke="#c06a3a" stroke-width="1.9" stroke-linecap="round" d="M9 -25 C0 -18 -12 -16 -20 -17 M14 -27 C22 -21 26 -12 27 -2 M-6 -34 C-16 -31 -24 -22 -26 -10" />`;

const sprite = `
  <svg class="sprite" aria-hidden="true">
    <defs>
      ${gradient("table-top", "#d9a871", "#b27a45")}
      ${gradient("room-wall", "#f3f0e8", "#d9e0e2")}
      ${gradient("room-sky", "#8ec5e8", "#e9f4f9")}
    </defs>
    ${Object.entries(FIGURES).map(([id, draw]) => `<g id="figure-${id}">${draw(`figure-${id}`, COLORS[id])}</g>`).join("")}
    <g id="chief-awake">${CHIEF_AWAKE}</g>
    <g id="chief-asleep">${CHIEF_ASLEEP}</g>
    <g id="chief-hair">${CHIEF_HAIR}</g>
  </svg>`;
document.body.insertAdjacentHTML("beforeend", sprite);

function drawFigure(id) {
  if (id !== "chief") return `<use href="#figure-${id}" />`;
  return '<use href="#figure-chief" /><use class="awake" href="#chief-awake" /><use class="asleep" href="#chief-asleep" /><use href="#chief-hair" />';
}

export function drawPortrait(id) {
  return `
    <svg class="portrait" viewBox="-54 -50 108 108" aria-hidden="true" style="background: ${COLORS[id].background}">
      ${drawFigure(id)}
    </svg>`;
}

const drawTrophy = (x, y, size) => trophy.replace("<svg ", `<svg x="${x}" y="${y}" width="${size}" height="${size}" `);

const SKYLINE = "M0 90 V52 h26 V36 h22 v16 h14 V20 l13 -14 l13 14 v32 h20 V40 h30 v18 h16 V28 h24 v24 h18 V12 h5 V0 h4 v12 h5 v40 h24 V34 h28 v22 h14 V44 h22 v46 Z";

/** Draws the table with the things that lie on it. */
function drawTable(cx, cy, rx, ry) {
  return `
    <ellipse cx="${cx}" cy="${cy + ry * 0.32}" rx="${rx * 0.99}" ry="${ry}" fill="#6d4629" />
    <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#table-top)" />
    <ellipse cx="${cx}" cy="${cy - ry * 0.04}" rx="${rx * 0.94}" ry="${ry * 0.88}" fill="none" stroke="#ffffff" stroke-opacity="0.35" stroke-width="2" />`;
}

const laptop = (x, y) => `
  <g transform="translate(${x} ${y})">
    <path fill="#2b3a48" d="M-23 -26 h46 a3 3 0 0 1 3 3 L24 2 H-24 L-26 -23 a3 3 0 0 1 3 -3 Z" />
    <circle cy="-12" r="3" fill="#8fa6b8" />
    <path fill="#a9b8c4" d="M-29 2 H29 L32 7 H-32 Z" />
  </g>`;
const mug = (x, y, color) => `
  <g transform="translate(${x} ${y})">
    <path fill="none" stroke="${color}" stroke-width="3" d="M8 -9 c8 -1 8 9 0 8" />
    <path fill="${color}" d="M-9 -13 H9 V1 Q0 7 -9 1 Z" />
    <ellipse cy="-13" rx="9" ry="3" fill="#4a2f1c" stroke="#ffffff" />
  </g>`;
const report = (x, y, angle, color) => `
  <g transform="translate(${x} ${y}) rotate(${angle})">
    <path fill="#ffffff" stroke="#c4ccd2" d="M-20 -8 H20 L25 10 H-25 Z" />
    <path fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" d="M-16 5 L-6 -1 L3 3 L16 -5" />
  </g>`;
const plant = (x, y) => `
  <g transform="translate(${x} ${y})">
    <path fill="#3f8a4d" d="M0 0 C-30 -8 -34 -40 -26 -52 C-12 -44 -2 -24 0 0 C-6 -34 0 -62 10 -72 C20 -54 14 -24 0 0 C10 -26 24 -40 38 -40 C38 -22 22 -4 0 0 Z" />
    <path fill="none" stroke="#2c6a39" stroke-width="1.5" d="M0 0 C-10 -18 -18 -34 -24 -46 M0 0 C4 -24 8 -46 10 -64 M0 0 C10 -14 22 -28 34 -36" />
    <path fill="#c66b3d" d="M-17 -4 H17 L12 26 H-12 Z" />
    <path fill="#a9542b" d="M-19 -6 H19 V2 H-19 Z" />
  </g>`;

const TEAM_SEATS = [[150, 128], [303, 112], [460, 104], [617, 112], [770, 128]];

/** The council room of the team view, with an info pin above each advisor. */
export function drawCouncilRoom() {
  const pin = `
    <g class="advisor-pin">
      <path fill="#1e5aa8" stroke="#ffffff" stroke-width="2" d="M0 17 L-6 10 A12 12 0 1 1 6 10 Z" />
      <circle cy="-6.5" r="1.9" fill="#ffffff" />
      <path stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" d="M0 -1 V5" />
    </g>`;
  const windows = [22, 249, 476, 703].map((x) => `
    <svg x="${x}" y="14" width="195" height="170" viewBox="0 0 195 170">
      <rect width="195" height="170" fill="url(#room-sky)" />
      <path fill="#ffffff" opacity="0.75" d="M${150 - x / 8} 44 a12 12 0 0 1 22 -6 a10 10 0 0 1 14 9 a7 7 0 0 1 -2 13 h-34 a8 8 0 0 1 0 -16 Z" />
      <path fill="#8fb0c6" transform="translate(${-x / 7} 82) scale(0.98)" d="${SKYLINE}" />
      <path fill="#6f94ae" transform="translate(${-90 + x / 9} 112) scale(0.9)" d="${SKYLINE}" />
      <rect x="1.5" y="1.5" width="192" height="167" fill="none" stroke="#ffffff" stroke-width="6" />
    </svg>`);
  return `
    <svg role="group" aria-label="${t("team.scene")}" data-text-label="team.scene" viewBox="0 0 920 356">
      <rect width="920" height="356" rx="12" fill="url(#room-wall)" />
      ${windows.join("")}
      <path fill="#c9d0d1" d="M0 184 H920 V192 H0 Z" />
      ${plant(48, 206)}${plant(872, 206)}
      ${TEAM_SEATS.map(([x, y], index) => `
        <g class="advisor-seat" data-advisor="${ADVISORS[index].id}" transform="translate(${x} ${y})">
          <path fill="#39485a" d="M-42 90 V8 Q-42 -14 -20 -14 H20 Q42 -14 42 8 V90 Z" />
          <g transform="scale(1.12)">${drawFigure(ADVISORS[index].id)}</g>
          <g transform="translate(0 -64)">${pin}</g>
        </g>`).join("")}
      ${drawTable(460, 262, 440, 66)}
      ${laptop(160, 254)}${mug(236, 262, "#c9302c")}${report(318, 246, -4, "#1e5aa8")}
      ${drawTrophy(424, 204, 72)}
      ${report(610, 248, 5, "#4b7730")}${mug(690, 262, "#2f9fb8")}${laptop(764, 254)}
    </svg>`;
}

const WELCOME_SEATS = [[140, 112], [264, 96], [390, 88], [516, 96], [640, 112]];

/** The picture on the welcome screen. */
export function drawWelcomeScene() {
  return `
    <svg class="welcome-scene" viewBox="0 0 780 300" aria-hidden="true">
      <g fill="#8fa9b4" opacity="0.35">
        <path transform="translate(40 88) scale(1.15)" d="${SKYLINE}" />
        <path transform="translate(400 88) scale(1.05 1.15)" d="${SKYLINE}" />
      </g>
      <g fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity="0.65">
        <path stroke="#1e5aa8" d="M20 190 L130 128 L210 150 L330 60 L450 84 L580 30 L700 52 L760 18" />
        <path stroke="#e0a11a" d="M20 214 L140 178 L250 186 L380 120 L520 118 L640 74 L760 82" />
      </g>
      ${WELCOME_SEATS.map(([x, y], index) => `<g transform="translate(${x} ${y}) scale(1.15)">${drawFigure(ADVISORS[index].id)}</g>`).join("")}
      ${drawTable(390, 230, 360, 49)}
      ${laptop(150, 232)}${mug(222, 240, "#c9302c")}${report(288, 226, -4, "#1e5aa8")}
      ${drawTrophy(350, 170, 80)}
      ${report(496, 228, 5, "#4b7730")}${mug(566, 240, "#2f9fb8")}${laptop(634, 232)}
    </svg>`;
}
