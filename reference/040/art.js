// 040 world: night boxing arena (violet hall, crowd silhouettes, spotlights) + ring ropes + ring canvas. One-off scenery, props live in props.js.
function arenaFarSVG() {   // 3400 x 1500: hall wall, tiers of crowd silhouettes, scoreboard lights
  let crowd = '';
  for (let row = 0; row < 4; row++) for (let k = 0; k < 70; k++) {
    const x = k * 50 + (row % 2) * 25 + 8 * hash(k * 3.1 + row), y = 760 + row * 120 + 10 * hash(k + row * 7), r = 20 + 6 * hash(k * 1.7 + row);
    const c = ['#2a1a5c', '#331f6e', '#3d2580', '#472b8f'][row];
    crowd += `<circle cx="${x.toFixed(0)}" cy="${(y - r * 1.6).toFixed(0)}" r="${(r * 0.62).toFixed(0)}" fill="${c}"/><path d="M${(x - r).toFixed(0)} ${(y + 40).toFixed(0)} Q${(x - r).toFixed(0)} ${(y - r).toFixed(0)} ${x.toFixed(0)} ${(y - r).toFixed(0)} Q${(x + r).toFixed(0)} ${(y - r).toFixed(0)} ${(x + r).toFixed(0)} ${(y + 40).toFixed(0)} Z" fill="${c}"/>`;
    if (hash(k * 5.3 + row * 11) > 0.93) crowd += `<rect x="${(x - 6).toFixed(0)}" y="${(y - r * 2.6).toFixed(0)}" width="12" height="20" rx="3" fill="#fff6c8" opacity=".85"/>`;   // phone flashlights
  }
  let lamps = ''; for (let k = 0; k < 18; k++) lamps += `<circle cx="${120 + k * 190}" cy="140" r="16" fill="#fff3c4"/><circle cx="${120 + k * 190}" cy="140" r="40" fill="#fff3c4" opacity=".18"/>`;
  return `<svg viewBox="0 0 3400 1500" style="left:0;top:0;width:3400px;height:1500px">
    <defs><linearGradient id="wfa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#120a2e"/><stop offset=".55" stop-color="#22134f"/><stop offset="1" stop-color="#2d1a66"/></linearGradient>
    <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c4" stop-opacity=".32"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></linearGradient></defs>
    <rect width="3400" height="1500" fill="url(#wfa)"/>
    <rect x="0" y="180" width="3400" height="16" fill="#3a2780"/>${lamps}
    ${[300, 900, 1500, 2100, 2700, 3200].map((x, i) => `<path d="M${x} 150 L${x - 260 + i * 30} 1500 L${x + 260 + i * 30} 1500 Z" fill="url(#beam)"/>`).join('')}
    <rect x="1500" y="300" width="400" height="200" rx="20" fill="#0c0720" stroke="#4a33a0" stroke-width="10"/>
    <text x="1700" y="430" text-anchor="middle" font-family="Unb" font-weight="900" font-size="96" fill="#ffd23d" opacity=".75">VS</text>
    ${crowd}</svg>`;
}
function ringMidSVG() {     // 3400 x 1300: ring corner posts + three ropes (in front of the crowd)
  let posts = ''; [400, 1700, 3000].forEach(x => { posts += `<rect x="${x - 26}" y="480" width="52" height="720" rx="14" fill="#c9d2dc" stroke="#0a130d" stroke-width="9"/><rect x="${x - 38}" y="470" width="76" height="60" rx="16" fill="#ff3b5c" stroke="#0a130d" stroke-width="9"/>`; });
  const rope = (y, c) => `<path d="M0 ${y} L3400 ${y}" stroke="#0a130d" stroke-width="30"/><path d="M0 ${y} L3400 ${y}" stroke="${c}" stroke-width="16"/><path d="M0 ${y - 4} L3400 ${y - 4}" stroke="#fff" stroke-width="4" opacity=".35"/>`;
  return `<svg viewBox="0 0 3400 1300" style="left:0;top:0;width:3400px;height:1300px">${rope(620, '#ff3b5c')}${rope(800, '#f4f6f8')}${rope(980, '#4a7dff')}${posts}</svg>`;
}
function ringFloorSVG() {   // 1480 x 600: ring canvas in perspective + apron
  let seams = ''; for (let k = -6; k <= 6; k++) seams += `<path d="M${740 + k * 70} 0 L${740 + k * 190} 600" stroke="#9fa8c8" stroke-width="3" opacity=".35"/>`;
  return `<svg viewBox="0 0 1480 600" style="left:0;top:0;width:1480px;height:600px">
    <defs><linearGradient id="cv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8cfe6"/><stop offset="1" stop-color="#7b84aa"/></linearGradient></defs>
    <rect x="0" y="0" width="1480" height="600" fill="url(#cv)"/>${seams}
    <ellipse cx="740" cy="120" rx="320" ry="60" fill="#ffd23d" opacity=".16"/>
    <rect x="0" y="0" width="1480" height="14" fill="#0a130d" opacity=".5"/></svg>`;
}
