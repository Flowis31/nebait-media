// 041 world: a gamer's desk at night — dark teal room, shelf with boxes and plants, a window with city lights (far, blurred),
// a warm desk lamp and cable clutter (mid), the wooden desk top (floor). Widths 3400 so camX parallax has room.
function roomFarSVG() {
  let lights = '';
  for (let k = 0; k < 70; k++) { const x = 1500 + hash(k * 2.3) * 900, y = 260 + hash(k * 5.7 + 1) * 520, r = 5 + hash(k * 1.1) * 9;
    lights += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="${['#ffd27a', '#7fe8ff', '#ff9a6a'][k % 3]}" opacity="${(0.35 + hash(k) * 0.5).toFixed(2)}"/>`; }
  let books = '';
  for (let k = 0; k < 16; k++) { const x = 420 + k * 46 + (k > 7 ? 120 : 0), h = 120 + hash(k * 3.3) * 70;
    books += `<rect x="${x}" y="${560 - h}" width="38" height="${h.toFixed(0)}" rx="5" fill="${['#2f6f7a', '#a8563a', '#3a4f8a', '#c79a3a', '#6a3a6a'][k % 5]}" stroke="#061418" stroke-width="5"/>`; }
  return `<svg viewBox="0 0 3400 1500" style="left:0;top:0;width:3400px;height:1500px;overflow:visible">
    <defs><linearGradient id="wnd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d2f4a"/><stop offset="1" stop-color="#1d4a5a"/></linearGradient></defs>
    <rect x="1450" y="180" width="1000" height="700" rx="24" fill="url(#wnd)" stroke="#061418" stroke-width="16"/>${lights}
    <path d="M1950 180 L1950 880 M1450 530 L2450 530" stroke="#061418" stroke-width="18"/>
    <circle cx="2250" cy="320" r="60" fill="#f4ecd9" opacity=".75"/>
    <rect x="360" y="560" width="900" height="26" rx="8" fill="#5a3f2a" stroke="#061418" stroke-width="6"/>${books}
    <rect x="1080" y="470" width="120" height="90" rx="12" fill="#2b5a4a" stroke="#061418" stroke-width="6"/><path d="M1140 470 Q1100 400 1120 360 M1140 470 Q1160 390 1190 380 M1140 470 Q1140 400 1150 340" stroke="#3fae6a" stroke-width="16" fill="none" stroke-linecap="round"/>
    <rect x="2650" y="300" width="380" height="520" rx="20" fill="#163a44" stroke="#061418" stroke-width="10"/><circle cx="2840" cy="560" r="120" fill="#0f2b33" stroke="#061418" stroke-width="10"/><circle cx="2840" cy="560" r="50" fill="#ff9a3d" opacity=".55"/>
  </svg>`;
}
function roomMidSVG() {
  return `<svg viewBox="0 0 3400 1300" style="left:0;top:0;width:3400px;height:1300px;overflow:visible">
    <defs><radialGradient id="lglow" cx="50%" cy="0%" r="90%"><stop offset="0" stop-color="rgba(255,190,110,.42)"/><stop offset="1" stop-color="rgba(255,190,110,0)"/></radialGradient></defs>
    <path d="M760 210 L460 1300 L1500 1300 L1060 210 Z" fill="url(#lglow)"/>
    <path d="M700 -40 L860 120" stroke="#061418" stroke-width="22"/><path d="M800 100 Q910 60 1020 210 L760 230 Z" fill="#ff9a3d" stroke="#061418" stroke-width="14" stroke-linejoin="round"/>
    <rect x="2300" y="260" width="360" height="260" rx="16" fill="#1f3f4a" stroke="#061418" stroke-width="10"/><path d="M2340 460 L2420 380 L2480 430 L2560 330 L2620 420" stroke="#5fe0ff" stroke-width="12" fill="none" stroke-linejoin="round"/>
    <path d="M200 1300 Q400 1100 300 1000 Q240 940 380 900" stroke="#061418" stroke-width="26" fill="none"/><path d="M200 1300 Q400 1100 300 1000 Q240 940 380 900" stroke="#2f4f5a" stroke-width="12" fill="none"/>
    <path d="M3000 1300 Q2860 1120 2960 1000" stroke="#061418" stroke-width="26" fill="none"/><path d="M3000 1300 Q2860 1120 2960 1000" stroke="#7a4a8a" stroke-width="12" fill="none"/>
  </svg>`;
}
function roomFloorSVG() {
  let grain = '';
  for (let k = 0; k < 14; k++) { const y = 40 + k * 38 + hash(k) * 10; grain += `<path d="M0 ${y.toFixed(0)} Q740 ${(y + 14 * (hash(k * 2) - 0.5)).toFixed(0)} 1480 ${y.toFixed(0)}" stroke="#4a2f1c" stroke-width="${(3 + hash(k * 3) * 4).toFixed(1)}" fill="none" opacity=".55"/>`; }
  return `<svg viewBox="0 0 1480 600" style="left:0;top:0;width:1480px;height:600px;overflow:visible">
    <defs><linearGradient id="desk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a36"/><stop offset="1" stop-color="#3a2416"/></linearGradient></defs>
    <rect x="0" y="0" width="1480" height="600" fill="url(#desk)"/>${grain}<rect x="0" y="0" width="1480" height="14" fill="#c08a5a"/>
  </svg>`;
}
