// 044 world: a home office at night — indigo wall, a window with the moon and the city, shelves with books and a plant, a wooden floor.
function roomFarSVG() {
  let s = '';
  for (let k = 0; k < 5; k++) {   // windows every 700 px (the camera pans right on every cut)
    const x = 260 + k * 700;
    s += `<g><rect x="${x}" y="230" width="380" height="520" rx="18" fill="#1b2a5a" stroke="#070b1a" stroke-width="14"/>
      <rect x="${x + 16}" y="246" width="348" height="488" fill="url(#sky)"/>
      <circle cx="${x + 270}" cy="340" r="46" fill="#fff3c4"/><circle cx="${x + 288}" cy="328" r="40" fill="#22356e"/>`;
    for (let b = 0; b < 6; b++) { const bx = x + 20 + b * 58, bh = 120 + 140 * hash(b + k * 7); s += `<rect x="${bx}" y="${734 - bh}" width="50" height="${bh}" fill="#121a3a"/>`;
      for (let w = 0; w < 5; w++) if (hash(b * 5 + w + k) > 0.45) s += `<rect x="${bx + 10 + (w % 2) * 20}" y="${744 - bh + 16 + Math.floor(w / 2) * 34}" width="10" height="14" fill="#ffd27a" opacity=".8"/>`; }
    s += `<path d="M${x + 190} 246 L${x + 190} 734 M${x + 16} 490 L${x + 364} 490" stroke="#070b1a" stroke-width="12"/></g>`;
    const sx = x + 430;   // a shelf with books between the windows
    s += `<rect x="${sx}" y="520" width="220" height="16" fill="#6a4a30" stroke="#070b1a" stroke-width="6"/>`;
    for (let b = 0; b < 6; b++) s += `<rect x="${sx + 10 + b * 32}" y="${430 + 20 * hash(b + k)}" width="26" height="${90 - 20 * hash(b + k)}" rx="4" fill="${['#ff5f6d', '#5fb0ff', '#ffc23d', '#7dff8a', '#c88aff', '#ff8a3d'][b]}" opacity=".7" stroke="#070b1a" stroke-width="4"/>`;
  }
  return `<svg viewBox="0 0 3400 1500" style="left:0;top:0;width:3400px;height:1500px"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1638"/><stop offset="1" stop-color="#2a3a7a"/></linearGradient></defs>
    <rect x="0" y="0" width="3400" height="1500" fill="url(#wall)"/>
    <defs><linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141c3c"/><stop offset="1" stop-color="#1e2a55"/></linearGradient></defs>
    ${s}<rect x="0" y="1180" width="3400" height="40" fill="#0e1430"/></svg>`;
}
function roomMidSVG() {
  let s = '';
  for (let k = 0; k < 4; k++) {   // a tall plant and a floor lamp, alternating
    const x = 120 + k * 860;
    s += `<g><rect x="${x}" y="1010" width="150" height="160" rx="20" fill="#c8643a" stroke="#070b1a" stroke-width="10"/>
      <path d="M${x + 75} 1010 Q${x - 20} 860 ${x + 10} 720 M${x + 75} 1010 Q${x + 80} 820 ${x + 140} 700 M${x + 75} 1010 Q${x + 190} 900 ${x + 210} 800" stroke="#2e7a4a" stroke-width="18" fill="none" stroke-linecap="round"/>
      <ellipse cx="${x + 10}" cy="730" rx="46" ry="22" fill="#3fa862" transform="rotate(-40 ${x + 10} 730)"/><ellipse cx="${x + 140}" cy="712" rx="46" ry="22" fill="#3fa862" transform="rotate(30 ${x + 140} 712)"/><ellipse cx="${x + 206}" cy="804" rx="40" ry="20" fill="#3fa862" transform="rotate(20 ${x + 206} 804)"/></g>`;
    const lx = x + 470;
    s += `<g><path d="M${lx} 1170 L${lx} 640" stroke="#070b1a" stroke-width="16"/><path d="M${lx - 70} 1170 L${lx + 70} 1170" stroke="#070b1a" stroke-width="18" stroke-linecap="round"/>
      <path d="M${lx - 90} 640 L${lx + 90} 640 L${lx + 50} 540 L${lx - 50} 540 Z" fill="#ffc23d" stroke="#070b1a" stroke-width="10"/>
      <ellipse cx="${lx}" cy="760" rx="220" ry="160" fill="url(#lampglow)"/></g>`;
  }
  return `<svg viewBox="0 0 3400 1300" style="left:0;top:0;width:3400px;height:1300px;overflow:visible"><defs><radialGradient id="lampglow"><stop offset="0" stop-color="rgba(255,194,61,.22)"/><stop offset="1" stop-color="rgba(255,194,61,0)"/></radialGradient></defs>${s}</svg>`;
}
function roomFloorSVG() {
  let s = '';
  for (let k = 0; k < 12; k++) s += `<rect x="${k * 130}" y="0" width="130" height="600" fill="${k % 2 ? '#3a2418' : '#432a1c'}"/><path d="M${k * 130} 0 L${k * 130} 600" stroke="#1c110b" stroke-width="5"/>`;
  return `<svg viewBox="0 0 1480 600" style="left:0;top:0;width:1480px;height:600px">${s}<rect x="0" y="0" width="1480" height="14" fill="#1c110b"/></svg>`;
}
// big side cutaway of the closed laptop (scene E), viewBox 0 0 1000 420: lid slab 0..1000 x 40..190 (screen glass at its bottom 168..190),
//   base slab 0..1000 x 214..360 (keys on top). Groups: .cxLid (r around its right end 980,115 — the hinge side), .cxGlass (fill change: o of .cxRed)
function cutawaySVG(id) {
  let keys = ''; for (let k = 0; k < 13; k++) keys += `<rect x="${30 + k * 72}" y="200" width="58" height="18" rx="5" fill="#2b3142" stroke="#0a130d" stroke-width="5"/>`;
  return `<svg viewBox="0 0 1000 420" style="left:0;top:0;width:100%;height:100%;overflow:visible"><defs>
    <linearGradient id="cxA${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3e8ee"/><stop offset="1" stop-color="#8a96a3"/></linearGradient>
    <linearGradient id="cxG${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fd4ff"/><stop offset="1" stop-color="#1a5fd8"/></linearGradient></defs>
    <ellipse cx="500" cy="392" rx="480" ry="22" fill="#000" opacity=".35"/>
    <rect x="0" y="214" width="1000" height="146" rx="28" fill="url(#cxA${id})" stroke="#0a130d" stroke-width="12"/>${keys}
    <path d="M40 246 L940 246" stroke="#fff" stroke-width="7" opacity=".35" stroke-linecap="round"/>
    <g class="cxLid" style="transform-origin:980px 115px">
      <rect x="0" y="40" width="1000" height="150" rx="28" fill="url(#cxA${id})" stroke="#0a130d" stroke-width="12"/>
      <path d="M40 70 L940 70" stroke="#fff" stroke-width="7" opacity=".4" stroke-linecap="round"/>
      <rect x="20" y="160" width="960" height="26" rx="8" fill="url(#cxG${id})" stroke="#0a130d" stroke-width="7"/>
      <rect class="cxRed" x="20" y="160" width="960" height="26" rx="8" fill="#ff3b5c"/>
    </g></svg>`;
}
