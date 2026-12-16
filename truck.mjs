// High-detail vector semi-trailer (facing right). Used by the homepage road scene.
export const TRUCK_DEFS = `<svg class="truck-defs" width="0" height="0" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="tkBox" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#eef1f6"/><stop offset="1" stop-color="#c3ccd8"/></linearGradient>
    <linearGradient id="tkCab" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a6aa3"/><stop offset=".28" stop-color="#1c426f"/><stop offset=".7" stop-color="#112b4c"/><stop offset="1" stop-color="#091a30"/></linearGradient>
    <linearGradient id="tkCabLow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14325a"/><stop offset="1" stop-color="#06111f"/></linearGradient>
    <linearGradient id="tkGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b4d3ee"/><stop offset=".35" stop-color="#5c88b3"/><stop offset=".7" stop-color="#1f3b5c"/><stop offset="1" stop-color="#0d1a2b"/></linearGradient>
    <linearGradient id="tkChrome" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f7fb"/><stop offset=".35" stop-color="#9ba7b6"/><stop offset=".55" stop-color="#e8edf3"/><stop offset="1" stop-color="#6c7887"/></linearGradient>
    <linearGradient id="tkTank" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9eef4"/><stop offset=".3" stop-color="#aeb9c7"/><stop offset=".7" stop-color="#6d7a8a"/><stop offset="1" stop-color="#3b4553"/></linearGradient>
    <linearGradient id="tkSheen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".45" stop-color="#fff" stop-opacity=".32"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <linearGradient id="tkShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".25" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient>
    <linearGradient id="tkBeam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff4cf" stop-opacity=".8"/><stop offset="1" stop-color="#fff4cf" stop-opacity="0"/></linearGradient>
    <radialGradient id="tkRim" cx=".38" cy=".32" r=".85"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#b8c2cf"/><stop offset="1" stop-color="#5a6676"/></radialGradient>
    <radialGradient id="tkTire" cx=".5" cy=".5" r=".5"><stop offset=".72" stop-color="#0d1117"/><stop offset="1" stop-color="#030508"/></radialGradient>
    <filter id="tkBlur" x="-10%" y="-200%" width="120%" height="500%"><feGaussianBlur stdDeviation="5"/></filter>
  </defs>
</svg>`;

const GY = 212; // ground line
const R = 23; // tire radius
const CY = GY - R;

function wheel(x) {
  const studs = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2;
    return `<circle cx="${(Math.cos(a) * 8.6).toFixed(2)}" cy="${(Math.sin(a) * 8.6).toFixed(2)}" r="1.5" fill="#2a3340"/>`;
  }).join("");
  return `<g transform="translate(${x} ${CY})">
    <circle r="${R}" fill="url(#tkTire)"/>
    <circle r="${R - 1.5}" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="1"/>
    <circle r="${R - 6}" fill="none" stroke="#1b232d" stroke-width="2.6"/>
    <circle r="${R - 9}" fill="#0a0d12"/>
    <g class="spin">
      <circle r="13.5" fill="url(#tkRim)"/>
      <circle r="13.5" fill="none" stroke="#49546a" stroke-width="1"/>
      <circle r="9.6" fill="none" stroke="rgba(30,40,55,.55)" stroke-width="1"/>
      ${studs}
      <circle r="4.6" fill="#8e9aaa"/><circle r="2.2" fill="#d8dee7"/>
    </g>
  </g>`;
}

function guard(x, w = 31) {
  return `<path d="M${x - w} ${GY - 36}a${w} ${w} 0 0 1 ${w * 2} 0v4h-${w * 2}z" fill="#080d14"/>`;
}

export function truckSvg({ brand = true, zones = false } = {}) {
  // trailer box x 20..612, y 28..156
  const posts = [80, 176, 272, 368, 464, 560];
  const postShapes = posts
    .map((x) => `<rect x="${x - 2}" y="34" width="4" height="114" fill="rgba(60,72,90,.22)"/><rect x="${x - 1}" y="34" width="1.2" height="114" fill="rgba(255,255,255,.7)"/>`)
    .join("");
  const straps = posts
    .map((x) => `<rect x="${x + 6}" y="56" width="3" height="46" rx="1" fill="#2b3342"/><rect x="${x + 4.5}" y="76" width="6" height="8" rx="1.4" fill="url(#tkChrome)"/>`)
    .join("");
  const pleats = Array.from({ length: 64 }, (_, i) => `<path d="M${30 + i * 9.1} 36V146" stroke="rgba(70,84,105,.07)" stroke-width="1"/>`).join("");
  const zoneRects = zones
    ? Array.from({ length: 6 }, (_, i) => `<rect class="zone z${i}" x="${33 + i * 96}" y="40" width="88" height="62" rx="5"/>`).join("")
    : "";
  const mark = brand
    ? `<text x="318" y="84" text-anchor="middle" font-family="Outfit, Segoe UI, sans-serif" font-weight="800" font-size="60" letter-spacing="4" fill="#0c2340">TBG</text><text x="322" y="103" text-anchor="middle" font-family="Outfit, Segoe UI, sans-serif" font-weight="700" font-size="13" letter-spacing="9" fill="#8d6b34">LOGISTICS</text>`
    : "";
  return `<svg class="truck-art" viewBox="0 0 800 230" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" style="overflow:visible">
  <ellipse cx="400" cy="${GY - 1}" rx="392" ry="9" fill="#000" opacity=".6" filter="url(#tkBlur)"/>
  <path d="M762 126L930 84V176L762 140z" fill="url(#tkBeam)" class="beam"/>

  <!-- trailer chassis, legs, underrun bar -->
  <rect x="22" y="156" width="592" height="13" rx="3" fill="#0a1019"/>
  <rect x="420" y="168" width="7" height="34" fill="#1a222d"/><rect x="414" y="200" width="19" height="4" rx="1" fill="#2c3644"/>
  <rect x="12" y="160" width="26" height="9" rx="2" fill="#141b25"/>
  <rect x="190" y="166" width="60" height="16" rx="3" fill="#10161f"/>

  <!-- trailer box -->
  <rect x="20" y="28" width="592" height="128" rx="6" fill="url(#tkBox)"/>
  ${pleats}
  ${postShapes}
  <rect x="20" y="28" width="592" height="7" rx="3" fill="url(#tkChrome)"/>
  <rect x="20" y="148" width="592" height="8" rx="2" fill="url(#tkChrome)"/>
  <rect x="20" y="112" width="592" height="9" fill="#e56a14"/>
  <rect x="20" y="123" width="592" height="3" fill="#c6a56b"/>
  <rect x="20" y="128" width="592" height="20" fill="#0c2340"/>
  ${straps}
  <rect x="20" y="28" width="592" height="128" rx="6" fill="url(#tkShade)"/>
  <rect x="120" y="28" width="130" height="128" fill="url(#tkSheen)" opacity=".5"/>
  <rect x="360" y="28" width="150" height="128" fill="url(#tkSheen)" opacity=".38"/>
  ${zoneRects}
  ${mark}
  <!-- rear lights, reflectors, plate -->
  <rect x="14" y="120" width="8" height="28" rx="2" fill="#a3140b"/><rect x="15" y="124" width="6" height="8" rx="1.5" fill="#ff4a38"/><rect x="15" y="136" width="6" height="6" rx="1.5" fill="#ffb02e"/>
  <rect x="26" y="136" width="18" height="9" rx="1.5" fill="#f5f6f8"/>
  <rect x="48" y="150" width="3" height="6" fill="#d66a14"/><rect x="590" y="150" width="3" height="6" fill="#d66a14"/>

  <!-- air hoses, exhaust, fifth wheel area -->
  <path d="M606 118q12 22 30 8" stroke="#d9302c" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <path d="M606 124q12 24 30 12" stroke="#e6c21d" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <rect x="618" y="46" width="8" height="112" rx="3" fill="url(#tkChrome)"/>
  <rect x="616" y="42" width="12" height="7" rx="2" fill="#5d6876"/>
  <rect x="470" y="164" width="290" height="14" rx="3" fill="#0a1019"/>
  <rect x="500" y="158" width="46" height="8" rx="2" fill="#262f3b"/>

  <!-- tractor: roof fairing + cab -->
  <path d="M630 66V40q0-8 9-8h50q8 0 14 6l24 26z" fill="url(#tkCab)"/>
  <path d="M630 66V40q0-8 9-8h50q8 0 14 6l24 26z" fill="url(#tkShade)"/>
  <path d="M640 166V76q0-14 14-14h74q10 0 14 9l16 42q4 9 4 20v33z" fill="url(#tkCab)"/>
  <path d="M640 118h122v8H640z" fill="#e56a14"/>
  <path d="M640 130h122v36H640z" fill="url(#tkCabLow)"/>
  <path d="M640 166V76q0-14 14-14h74q10 0 14 9l16 42q4 9 4 20v33z" fill="url(#tkShade)"/>
  <path d="M664 62h64l22 52h-86z" fill="url(#tkSheen)" opacity=".45"/>
  <!-- door, glass, handles, mirror -->
  <path d="M686 70h40q6 0 9 6l16 34h-65z" fill="url(#tkGlass)"/>
  <path d="M686 70v90M686 112h65" stroke="rgba(0,0,0,.45)" stroke-width="1.4" fill="none"/>
  <path d="M692 70h42" stroke="url(#tkChrome)" stroke-width="2"/>
  <rect x="694" y="124" width="14" height="3.4" rx="1.7" fill="url(#tkChrome)"/>
  <rect x="744" y="74" width="9" height="34" rx="2.4" fill="#0b121c"/><rect x="745" y="76" width="2" height="30" fill="rgba(255,255,255,.25)"/>
  <path d="M741 92h5" stroke="#2a3340" stroke-width="3"/>
  <!-- step, skirt, fuel tank -->
  <rect x="674" y="152" width="46" height="5" rx="1" fill="url(#tkChrome)"/>
  <rect x="600" y="170" width="90" height="26" rx="13" fill="url(#tkTank)"/>
  <rect x="624" y="170" width="3" height="26" fill="rgba(0,0,0,.5)"/><rect x="664" y="170" width="3" height="26" fill="rgba(0,0,0,.5)"/>
  <rect x="468" y="172" width="70" height="20" rx="8" fill="url(#tkTank)" opacity=".9"/>
  <!-- front: lamp, grille, bumper, visor -->
  <rect x="755" y="121" width="9" height="12" rx="3" fill="#fffaf0"/><rect x="756" y="123" width="4" height="8" rx="1.5" fill="#ffe9a3"/>
  <rect x="756" y="136" width="8" height="12" rx="2" fill="#0b121c"/><rect x="757" y="139" width="6" height="2" fill="url(#tkChrome)"/><rect x="757" y="143" width="6" height="2" fill="url(#tkChrome)"/>
  <rect x="750" y="158" width="20" height="13" rx="4" fill="#0d1520"/><rect x="752" y="160" width="14" height="3" rx="1.5" fill="rgba(255,255,255,.22)"/>
  <rect x="757" y="150" width="6" height="5" rx="2" fill="#f4e9c0"/>
  <path d="M738 62q14 4 20 22" stroke="url(#tkChrome)" stroke-width="2.4" fill="none"/>
  <!-- mudguards + wheels -->
  ${guard(150)}${guard(198)}${guard(246)}${guard(520, 33)}${guard(700, 33)}
  <rect x="56" y="156" width="24" height="3" fill="#0a1019"/><rect x="64" y="159" width="9" height="26" rx="1.5" fill="#10161f"/>
  ${wheel(150)}${wheel(198)}${wheel(246)}${wheel(520)}${wheel(700)}
</svg>`;
}
