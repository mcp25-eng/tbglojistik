// Animated vehicle bands for the transport-mode and lane pages (truck, ship, plane, train).
import { TRUCK_DEFS, truckSvg } from "./truck.mjs";

const SCENE_DEFS = `<svg class="truck-defs" width="0" height="0" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="vsHull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a4d7d"/><stop offset=".45" stop-color="#0f2a4d"/><stop offset="1" stop-color="#07162b"/></linearGradient>
    <linearGradient id="vsWhite" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#e6ebf2"/><stop offset="1" stop-color="#b3bdcb"/></linearGradient>
    <linearGradient id="vsMetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d7dee8"/><stop offset=".5" stop-color="#8794a5"/><stop offset="1" stop-color="#46505e"/></linearGradient>
    <linearGradient id="vsLoco" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a6aa3"/><stop offset=".35" stop-color="#17375f"/><stop offset="1" stop-color="#091b32"/></linearGradient>
    <linearGradient id="vsShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".72" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>
    <linearGradient id="vsTrail" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <radialGradient id="vsRim" cx=".38" cy=".32" r=".85"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#aab5c3"/><stop offset="1" stop-color="#4a5565"/></radialGradient>
  </defs>
</svg>`;

const CONTAINER_COLORS = ["#e56a14", "#c6a56b", "#1f4e79", "#eef1f5", "#2f7f86", "#a8321f"];

function shipSvg() {
  const heights = [3, 4, 4, 5, 5, 5, 5, 4, 5, 4, 3, 3, 2, 2];
  let boxes = "";
  heights.forEach((h, i) => {
    for (let k = 0; k < h; k++) {
      const color = CONTAINER_COLORS[(i * 3 + k * 5 + (i % 2)) % CONTAINER_COLORS.length];
      boxes += `<rect x="${196 + i * 35}" y="${132 - 17 * (k + 1)}" width="33.4" height="16.2" fill="${color}"/><rect x="${196 + i * 35}" y="${132 - 17 * (k + 1)}" width="33.4" height="16.2" fill="url(#vsShade)"/>`;
    }
  });
  const windows = [78, 92, 106, 120]
    .map((y) => `<rect x="92" y="${y}" width="58" height="5" rx="1" fill="#16314f"/>`)
    .join("");
  return `<svg class="truck-art" viewBox="0 0 800 230" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style="overflow:visible">
  <rect x="116" y="8" width="2.4" height="30" fill="#aab5c3"/><rect x="108" y="14" width="18" height="2.4" fill="#aab5c3"/>
  <rect x="104" y="36" width="28" height="22" rx="2" fill="#0c2340"/><rect x="104" y="42" width="28" height="6" fill="#e56a14"/><rect x="102" y="33" width="32" height="4" rx="1.5" fill="#1b3a63"/>
  <rect x="84" y="58" width="76" height="76" rx="3" fill="url(#vsWhite)"/>
  <rect x="78" y="56" width="92" height="14" rx="2" fill="url(#vsWhite)"/><rect x="82" y="59" width="84" height="6" rx="1" fill="#16314f"/>
  ${windows}
  ${boxes}
  <rect x="704" y="124" width="46" height="9" fill="#b3bdcb"/><rect x="740" y="108" width="2.4" height="18" fill="#aab5c3"/>
  <path d="M30 132H700Q748 130 782 102L758 170Q754 178 744 178H70Q48 178 42 162z" fill="url(#vsHull)"/>
  <path d="M44 162Q48 178 70 178H744Q754 178 758 170L762 160H44z" fill="#a8321f"/>
  <path d="M42 160H762" stroke="#e8edf3" stroke-width="2"/>
  <text x="400" y="152" text-anchor="middle" font-family="Outfit, Segoe UI, sans-serif" font-weight="800" font-size="15" letter-spacing="6" fill="rgba(255,255,255,.88)">TBG LOGISTICS</text>
  <path d="M30 132H700Q748 130 782 102" stroke="rgba(255,255,255,.25)" stroke-width="1.4" fill="none"/>
  <ellipse cx="760" cy="176" rx="30" ry="5" fill="rgba(255,255,255,.35)"/>
</svg>`;
}

function planeSvg() {
  const windows = Array.from({ length: 30 }, (_, i) => `<rect x="${176 + i * 15.6}" y="105" width="6" height="8" rx="3" fill="#1d3552"/>`).join("");
  return `<svg class="truck-art" viewBox="0 0 800 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style="overflow:visible">
  <defs><clipPath id="vsBody"><path d="M30 118Q30 96 74 94L690 88Q762 92 784 118Q762 142 690 146L84 144Q30 142 30 118z"/></clipPath></defs>
  <rect x="-900" y="112" width="930" height="5" fill="url(#vsTrail)" class="trail"/>
  <rect x="-760" y="124" width="790" height="4" fill="url(#vsTrail)" class="trail" opacity=".7"/>
  <path d="M60 108L130 18H170L168 100z" fill="#0c2340"/><path d="M60 108L130 18H146L112 108z" fill="#e56a14" opacity=".92"/>
  <text x="124" y="84" font-family="Outfit, Segoe UI, sans-serif" font-weight="800" font-size="17" letter-spacing="1" fill="#fff">TBG</text>
  <path d="M60 116L172 98L196 104L92 128z" fill="#2a3a52"/>
  <path d="M338 124L548 124L452 190L418 190z" fill="url(#vsMetal)"/>
  <path d="M338 124L548 124L540 130L346 130z" fill="rgba(255,255,255,.35)"/>
  <ellipse cx="448" cy="156" rx="44" ry="17" fill="url(#vsMetal)"/><ellipse cx="486" cy="156" rx="9" ry="13" fill="#10161f"/><rect x="404" y="148" width="40" height="4" rx="2" fill="rgba(255,255,255,.35)"/>
  <g clip-path="url(#vsBody)">
    <rect x="20" y="86" width="780" height="64" fill="url(#vsWhite)"/>
    <rect x="20" y="124" width="780" height="26" fill="#0c2340"/>
    <rect x="20" y="119" width="780" height="5" fill="#e56a14"/>
    <rect x="20" y="86" width="780" height="64" fill="url(#vsShade)"/>
  </g>
  ${windows}
  <path d="M714 100L744 100Q764 104 772 114L726 112z" fill="#14263d"/><path d="M718 102L738 102" stroke="rgba(255,255,255,.5)" stroke-width="2"/>
  <rect x="736" y="119" width="22" height="2" fill="rgba(0,0,0,.25)"/>
  <circle cx="782" cy="118" r="3" fill="#ff4a38" opacity=".9"/>
</svg>`;
}

function wheelSet(cx, cy, r) {
  return `<g transform="translate(${cx} ${cy})"><circle r="${r}" fill="#0a0d12"/><g class="spin"><circle r="${r - 3}" fill="url(#vsRim)"/><circle r="${r * 0.4}" fill="#667386"/><path d="M0 ${-r + 3}V${r - 3}M${-r + 3} 0H${r - 3}" stroke="rgba(30,40,55,.5)" stroke-width="1.6"/></g></g>`;
}

function trainSvg() {
  let wagons = "";
  const wagonColors = ["#e56a14", "#1f4e79", "#c6a56b", "#2f7f86", "#eef1f5"];
  for (let k = 0; k < 4; k++) {
    const x = 20 + k * 262;
    wagons += `<g>
      <rect x="${x + 4}" y="74" width="236" height="76" rx="3" fill="${wagonColors[(k * 2) % 5]}"/><rect x="${x + 4}" y="74" width="236" height="76" rx="3" fill="url(#vsShade)"/>
      ${Array.from({ length: 22 }, (_, i) => `<path d="M${x + 12 + i * 10.4} 80V144" stroke="rgba(0,0,0,.16)" stroke-width="1.2"/>`).join("")}
      <rect x="${x + 100}" y="104" width="44" height="14" fill="rgba(255,255,255,.85)"/>
      <text x="${x + 122}" y="115" text-anchor="middle" font-family="Outfit, Segoe UI, sans-serif" font-weight="800" font-size="11" fill="#0c2340">TBG</text>
      <rect x="${x}" y="150" width="244" height="10" rx="2" fill="#10161f"/>
      <rect x="${x + 20}" y="160" width="60" height="8" rx="2" fill="#1b232d"/><rect x="${x + 164}" y="160" width="60" height="8" rx="2" fill="#1b232d"/>
      ${wheelSet(x + 36, 176, 10)}${wheelSet(x + 62, 176, 10)}${wheelSet(x + 182, 176, 10)}${wheelSet(x + 208, 176, 10)}
      <rect x="${x + 244}" y="152" width="18" height="4" fill="#2a3340"/>
    </g>`;
  }
  const lx = 1080;
  return `<svg class="truck-art" viewBox="0 0 1400 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style="overflow:visible">
  <path d="M1384 128L1500 96V176L1384 148z" fill="url(#tkBeam)" class="beam"/>
  ${wagons}
  <path d="M${lx} 160V84q0-14 14-14H1290q34 0 52 32l32 46v12H${lx}z" fill="url(#vsLoco)"/>
  <path d="M${lx} 160V84q0-14 14-14H1290q34 0 52 32l32 46v12H${lx}z" fill="url(#vsShade)"/>
  <rect x="${lx}" y="118" width="300" height="9" fill="#e56a14"/><rect x="${lx}" y="129" width="300" height="3" fill="#c6a56b"/>
  <path d="M1262 76h40q16 0 24 14l16 24h-80z" fill="#14263d"/><path d="M1268 78h30" stroke="rgba(255,255,255,.5)" stroke-width="2"/>
  <rect x="${lx + 30}" y="84" width="150" height="26" rx="3" fill="rgba(0,0,0,.35)"/>
  ${Array.from({ length: 9 }, (_, i) => `<path d="M${lx + 38 + i * 16} 88V106" stroke="rgba(255,255,255,.28)" stroke-width="3"/>`).join("")}
  <text x="${lx + 220}" y="108" font-family="Outfit, Segoe UI, sans-serif" font-weight="800" font-size="20" letter-spacing="2" fill="#fff">TBG</text>
  <rect x="${lx + 20}" y="62" width="120" height="8" rx="2" fill="url(#vsMetal)"/>
  <rect x="${lx}" y="154" width="388" height="10" rx="2" fill="#10161f"/>
  <rect x="${lx + 46}" y="162" width="88" height="9" rx="2" fill="#1b232d"/><rect x="${lx + 238}" y="162" width="88" height="9" rx="2" fill="#1b232d"/>
  ${wheelSet(lx + 66, 176, 12)}${wheelSet(lx + 108, 176, 12)}${wheelSet(lx + 258, 176, 12)}${wheelSet(lx + 300, 176, 12)}
  <rect x="1372" y="126" width="9" height="10" rx="3" fill="#fffaf0"/>
</svg>`;
}

function forkliftSvg() {
  const boxes = [
    `<rect x="228" y="130" width="52" height="36" fill="#c6a56b"/><rect x="228" y="130" width="52" height="36" fill="url(#vsShade)"/><rect x="250" y="130" width="8" height="36" fill="rgba(255,255,255,.35)"/>`,
    `<rect x="282" y="130" width="54" height="36" fill="#e9edf3"/><rect x="282" y="130" width="54" height="36" fill="url(#vsShade)"/><rect x="282" y="144" width="54" height="5" fill="#e56a14"/>`,
    `<rect x="240" y="96" width="62" height="34" fill="#a8774a"/><rect x="240" y="96" width="62" height="34" fill="url(#vsShade)"/><rect x="266" y="96" width="8" height="34" fill="rgba(255,255,255,.3)"/>`
  ].join("");
  return `<svg class="truck-art" viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style="overflow:visible">
  <ellipse cx="190" cy="205" rx="170" ry="6" fill="#000" opacity=".5"/>
  <rect x="198" y="30" width="8" height="166" fill="url(#vsMetal)"/><rect x="214" y="30" width="8" height="166" fill="url(#vsMetal)"/>
  <rect x="198" y="48" width="24" height="4" fill="#46505e"/><rect x="198" y="104" width="24" height="4" fill="#46505e"/>
  <g class="lift">
    <rect x="206" y="112" width="14" height="70" fill="#1c2430"/>
    <rect x="216" y="120" width="6" height="62" fill="url(#vsMetal)"/>
    <rect x="216" y="176" width="130" height="7" fill="url(#vsMetal)"/>
    <rect x="226" y="166" width="112" height="10" fill="#b98a55"/><rect x="226" y="166" width="112" height="10" fill="url(#vsShade)"/>
    <rect x="248" y="168" width="14" height="8" fill="#6d4d2c"/><rect x="292" y="168" width="14" height="8" fill="#6d4d2c"/>
    ${boxes}
  </g>
  <path d="M14 196V104Q14 92 28 92H70V196z" fill="#e56a14"/><path d="M14 196V104Q14 92 28 92H70V196z" fill="url(#vsShade)"/>
  <rect x="60" y="112" width="140" height="84" rx="8" fill="url(#vsLoco)"/><rect x="60" y="148" width="140" height="8" fill="#e56a14"/>
  <rect x="60" y="112" width="140" height="84" rx="8" fill="url(#vsShade)"/>
  <text x="130" y="184" text-anchor="middle" font-family="Outfit, Segoe UI, sans-serif" font-weight="800" font-size="16" letter-spacing="2" fill="rgba(255,255,255,.9)">TBG</text>
  <rect x="80" y="70" width="8" height="42" rx="3" fill="#1a2330"/><rect x="84" y="94" width="38" height="20" rx="5" fill="#222d3b"/>
  <circle cx="156" cy="108" r="12" fill="none" stroke="#2a3340" stroke-width="3"/>
  <rect x="84" y="36" width="4" height="58" fill="#0c2340"/><rect x="170" y="36" width="4" height="76" fill="#0c2340"/>
  <rect x="78" y="28" width="104" height="9" rx="3" fill="#0c2340"/>
  ${Array.from({ length: 6 }, (_, i) => `<path d="M${88 + i * 16} 29V36" stroke="rgba(255,255,255,.35)" stroke-width="2"/>`).join("")}
  <rect x="126" y="18" width="8" height="10" rx="2" fill="#7a5a10"/><circle class="beacon" cx="130" cy="17" r="6" fill="#ffb02e"/>
  <rect x="168" y="124" width="10" height="7" rx="2" fill="#fffaf0"/>
  ${wheelSet(176, 180, 24)}${wheelSet(48, 187, 17)}
</svg>`;
}

const ICONS = {
  box: `<path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"/>`,
  truck: `<path d="M2 6h12v10H2zM14 10h4l3 3v3h-7z"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>`,
  ship: `<path d="M3 16l2.2 4h13.6L21 16l-9-3zM12 13V5h5v4M7 10h5"/>`,
  train: `<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 21l2-4M15 21l-2-4"/>`,
  check: `<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>`
};

export const SECTOR_ICONS = [
  ICONS.ship,
  `<circle cx="12" cy="12" r="3.2"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>`,
  `<path d="M3 15l1.6-5A2 2 0 0 1 6.5 8.5h11a2 2 0 0 1 1.9 1.5L21 15v3H3z"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/>`,
  `<path d="M9 3h6M10 3v6l-5.5 9.5A1.5 1.5 0 0 0 5.8 21h12.4a1.5 1.5 0 0 0 1.3-2.5L14 9V3M7.5 15h9"/>`,
  `<circle cx="7" cy="8" r="3"/><circle cx="17" cy="8" r="3"/><circle cx="12" cy="16" r="3"/>`,
  `<path d="M8 3L3 6l2 4 3-1v12h8V9l3 1 2-4-5-3a4 4 0 0 1-8 0z"/>`,
  `<path d="M12 7c-2-2-7-1-7 5 0 4 3 9 7 8 4 1 7-4 7-8 0-6-5-7-7-5zM12 7c0-2 1-4 3-4"/>`,
  `<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>`,
  `<path d="M4 21V9l8-5 8 5v12zM9 21v-6h6v6M8 11h2M14 11h2"/>`,
  `<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>`,
  `<circle cx="9" cy="20" r="1.6"/><circle cx="18" cy="20" r="1.6"/><path d="M2 3h3l2.5 12h11L21 7H6"/>`,
  `<path d="M6 3h12M6 21h12M6 3c-2 4-2 14 0 18M18 3c2 4 2 14 0 18M7 8h10M7 16h10"/>`
];

function sectorsHtml() {
  const tile = (path, i) => `<span class="sc-tile" style="--i:${i}"><svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${path}</svg></span>`;
  const row = (list, cls) => {
    const set = [0, 1, 2].flatMap(() => list).map((p, i) => tile(p, i)).join("");
    return `<div class="sc-row ${cls}"><div class="sc-track">${set}${set}</div></div>`;
  };
  return `<div class="sc-rows" aria-hidden="true">${row(SECTOR_ICONS.slice(0, 6), "")}${row(SECTOR_ICONS.slice(6), "rev")}</div>`;
}

const TERMS = ["FCL", "LCL", "FTL", "LTL", "EXW", "FOB", "CIF", "DAP", "DDP", "B/L", "AWB", "CMR", "ATR", "EUR.1", "ADR", "IMO"];

function guideHtml() {
  const chip = (t, i) => `<span class="gd-chip${i % 5 === 0 ? " hot" : ""}">${t}</span>`;
  const row = (list, cls) => {
    const set = [0, 1, 2].flatMap(() => list).map(chip).join("");
    return `<div class="gd-row ${cls}"><div class="gd-track">${set}${set}</div></div>`;
  };
  return `<div class="gd-grid" aria-hidden="true"></div><div class="gd-rows" aria-hidden="true">${row(TERMS.slice(0, 8), "")}${row(TERMS.slice(8), "rev")}</div>`;
}

function bridgesHtml() {
  const hangers = [];
  for (let x = 330; x <= 880; x += 22) {
    const y = 130 - 90 * Math.pow((x - 600) / 293, 2);
    hangers.push(`<path d="M${x} ${y.toFixed(1)}V168"/>`);
  }
  // side spans: quadratic beziers (0,168)-(150,80)-(307,40); solve y for a given x
  const sideY = (x) => {
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 30; i++) {
      const t = (lo + hi) / 2;
      const bx = 2 * (1 - t) * t * 150 + t * t * 307;
      if (bx < x) lo = t; else hi = t;
    }
    const t = (lo + hi) / 2;
    return (1 - t) * (1 - t) * 168 + 2 * (1 - t) * t * 80 + t * t * 40;
  };
  for (let x = 20; x < 300; x += 28) hangers.push(`<path d="M${x} ${sideY(x).toFixed(1)}V168"/>`);
  for (let x = 910; x < 1200; x += 28) hangers.push(`<path d="M${x} ${sideY(1200 - x).toFixed(1)}V168"/>`);
  return `<svg class="br-art" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id="brWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14466f"/><stop offset="1" stop-color="#04101e"/></linearGradient>
    <linearGradient id="brDeck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f86a6"/><stop offset="1" stop-color="#26364d"/></linearGradient></defs>
    <rect x="0" y="210" width="1200" height="90" fill="url(#brWater)"/>
    <g stroke="rgba(190,205,225,.55)" stroke-width="1.2" fill="none" vector-effect="non-scaling-stroke">${hangers.join("")}</g>
    <path d="M0 168Q150 80 307 40Q600 220 893 40Q1050 80 1200 168" stroke="#aebdd2" stroke-width="2.4" fill="none" vector-effect="non-scaling-stroke"/>
    <rect x="300" y="36" width="14" height="190" fill="url(#brDeck)"/><rect x="886" y="36" width="14" height="190" fill="url(#brDeck)"/>
    <rect x="292" y="34" width="30" height="6" fill="#aebdd2"/><rect x="878" y="34" width="30" height="6" fill="#aebdd2"/>
    <rect x="0" y="168" width="1200" height="9" fill="url(#brDeck)"/>
    <rect x="0" y="176" width="1200" height="4" fill="#0b1626"/>
    <rect x="300" y="210" width="14" height="4" fill="#0b1626"/><rect x="886" y="210" width="14" height="4" fill="#0b1626"/>
  </svg>`;
}

function aboutHtml() {
  return `${bridgesHtml()}
  <div class="ms-v v-plane"><div class="ms-inner">${planeSvg()}</div></div>
  <div class="ms-v v-ship"><div class="ms-inner">${shipSvg()}</div></div>
  <div class="ms-v v-truck"><div class="ms-inner">${truckSvg({ brand: false })}</div></div>`;
}

function warehouseHtml() {
  return `<div class="wh-racks" aria-hidden="true"></div>
  <div class="ms-ground" aria-hidden="true"><i class="lane"></i></div>
  <div class="ms-v"><div class="ms-inner">${forkliftSvg()}</div></div>`;
}

function customsHtml() {
  const docs = [0, 1, 2, 3]
    .map((k) => `<div class="cu-doc" style="--k:${k}"><b></b><i></i><i></i><i></i><i></i><span class="cu-mark">TBG</span></div>`)
    .join("");
  return `<div class="cu-wm" aria-hidden="true"></div>
  <div class="cu-stamp" aria-hidden="true"><s></s><u></u><em></em></div>
  <div class="cu-docs" aria-hidden="true">${docs}</div>
  <div class="cu-belt" aria-hidden="true"></div>`;
}

function trackHtml() {
  const nodes = ["box", "truck", "ship", "train", "check"]
    .map((n, i) => `<span class="tk-node" style="--i:${i};left:${i * 25}%"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[n]}</svg></span>`)
    .join("");
  return `<div class="tk-route" aria-hidden="true">
    <i class="tk-line"></i><i class="tk-fill"></i>
    ${nodes}
    <div class="tk-pin"><svg viewBox="0 0 64 36" width="64" height="36"><rect x="2" y="2" width="60" height="30" rx="3" fill="#e56a14"/><rect x="2" y="2" width="60" height="30" rx="3" fill="url(#vsShade)"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${10 + i * 6} 5V29" stroke="rgba(0,0,0,.2)" stroke-width="1.4"/>`).join("")}<rect x="2" y="2" width="6" height="30" fill="#b9490a"/><rect x="56" y="2" width="6" height="30" fill="#b9490a"/><rect x="16" y="33" width="6" height="3" fill="#0a0d12"/><rect x="42" y="33" width="6" height="3" fill="#0a0d12"/></svg></div>
  </div>`;
}

const KINDS = {
  about: { html: aboutHtml, defs: SCENE_DEFS + TRUCK_DEFS },
  sectors: { html: sectorsHtml, defs: "" },
  guide: { html: guideHtml, defs: "" },
  wh: { html: warehouseHtml, defs: SCENE_DEFS },
  customs: { html: customsHtml, defs: "" },
  track: { html: trackHtml, defs: SCENE_DEFS },
  road: { svg: () => truckSvg({ brand: true }), defs: TRUCK_DEFS },
  sea: { svg: shipSvg, defs: SCENE_DEFS },
  air: { svg: planeSvg, defs: SCENE_DEFS },
  rail: { svg: trainSvg, defs: SCENE_DEFS + TRUCK_DEFS }
};

// page file name -> animation kind
export const SERVICE_SCENE = {
  "karayolu.html": "road",
  "kargo.html": "road",
  "proje-kargo.html": "road",
  "denizyolu.html": "sea",
  "tersane-gemi.html": "sea",
  "havayolu.html": "air",
  "demiryolu.html": "rail",
  "intermodal.html": "rail",
  "depolama.html": "wh",
  "gumruk.html": "customs"
};

export const LANE_SCENE = {
  "hat-turkiye.html": "road",
  "hat-avrupa.html": "road",
  "hat-balkanlar.html": "road",
  "hat-kafkasya.html": "road",
  "hat-orta-dogu.html": "road",
  "hat-iskandinavya.html": "sea",
  "hat-asya.html": "sea",
  "hat-afrika.html": "sea",
  "hat-amerika.html": "air"
};

export function modeScene(kind, label = "") {
  const k = KINDS[kind];
  if (!k) return "";
  const inner = k.html
    ? k.html()
    : `<div class="ms-ground" aria-hidden="true"><i class="lane"></i></div>
  <div class="ms-v"><div class="ms-inner">${k.svg()}</div></div>`;
  return `
${k.defs}
<section class="mode-scene ms-${kind}" role="img" aria-label="${label.replace(/"/g, "&quot;")}">
  <div class="fog fog-a" aria-hidden="true"></div>
  ${inner}
</section>`;
}
