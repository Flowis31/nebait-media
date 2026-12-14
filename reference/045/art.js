// 045 «Мегапиксели, часть 2» — world: a night park in a city (stars, skyline, trees, street lamps). Scene-specific drawings only;
// recurring props live in tools/props.js (moonSVG, pigeonSVG, pedestalSVG, streetLampSVG added today).
const AK = '#0a130d';
// far layer: starry sky with a sleeping skyline, w x h px; stars and windows from hash()
function nightSkySVG(w, h, seed = 0) {
  let s = `<defs><linearGradient id="nsk${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0820"/><stop offset=".7" stop-color="#2a1a4a"/><stop offset="1" stop-color="#3d2560"/></linearGradient></defs>
    <rect x="0" y="0" width="${w}" height="${h}" fill="url(#nsk${seed})"/>`;
  for (let k = 0; k < 160; k++) { const x = hash(k * 2.31 + seed) * w, y = hash(k * 5.17 + seed) * h * 0.6, r = 1.5 + hash(k * 7.7) * 3.2;
    s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="#fff6d8" opacity="${(0.35 + 0.6 * hash(k * 3.3)).toFixed(2)}"/>`; }
  let x = 0, k = 0;
  while (x < w) {
    const bw = 120 + (hash(seed + k * 1.7) * 150 | 0), bh = 220 + (hash(seed + k * 3.1) * 420 | 0), y0 = h - bh;
    s += `<rect x="${x}" y="${y0}" width="${bw}" height="${bh}" fill="${k % 2 ? '#1c1236' : '#22163f'}"/>`;
    for (let yy = y0 + 26; yy < h - 30; yy += 42) for (let xx = x + 16; xx < x + bw - 26; xx += 32) {
      const r = hash(xx * 0.13 + yy * 0.071 + seed);
      if (r > 0.78) s += `<rect x="${xx}" y="${yy}" width="16" height="22" rx="3" fill="${r > 0.93 ? '#ffd9a0' : '#9f8cff'}" opacity="${(0.25 + 0.45 * hash(r * 77)).toFixed(2)}"/>`;
    }
    x += bw + 10; k++;
  }
  return `<svg viewBox="0 0 ${w} ${h}" style="width:${w}px;height:${h}px">${s}</svg>`;
}
// mid layer: park — round trees, bushes and benches, repeated every 1000 px
function parkMidSVG(w, h) {
  let s = '';
  for (let x0 = 0; x0 < w; x0 += 1000) {
    const tree = (cx, r, c) => `<rect x="${cx - 16}" y="${h - 260}" width="32" height="260" rx="10" fill="#2a1a2e" stroke="${AK}" stroke-width="7"/>
      <circle cx="${cx}" cy="${h - 300}" r="${r}" fill="${c}" stroke="${AK}" stroke-width="8"/><circle cx="${cx - r * 0.55}" cy="${h - 250}" r="${r * 0.62}" fill="${c}" stroke="${AK}" stroke-width="8"/>
      <circle cx="${cx + r * 0.55}" cy="${h - 255}" r="${r * 0.6}" fill="${c}" stroke="${AK}" stroke-width="8"/><path d="M${cx - r * 0.5} ${h - 360} q${r * 0.3} ${-r * 0.3} ${r * 0.7} ${-r * 0.2}" stroke="#fff" stroke-width="7" opacity=".15" fill="none" stroke-linecap="round"/>`;
    s += `<g transform="translate(${x0} 0)">${tree(120, 130, '#25305a')}${tree(720, 160, '#1f2a52')}
      <rect x="330" y="${h - 110}" width="260" height="26" rx="8" fill="#5a3a5a" stroke="${AK}" stroke-width="7"/><rect x="330" y="${h - 160}" width="260" height="22" rx="8" fill="#5a3a5a" stroke="${AK}" stroke-width="7"/>
      <rect x="350" y="${h - 84}" width="18" height="84" fill="#2a1a2e"/><rect x="552" y="${h - 84}" width="18" height="84" fill="#2a1a2e"/>
      <ellipse cx="470" cy="${h - 20}" rx="200" ry="40" fill="#2f2550" opacity=".7"/></g>`;
  }
  return `<svg viewBox="0 0 ${w} ${h}" style="width:${w}px;height:${h}px">${s}</svg>`;
}
// phone screen: night viewfinder with a moon and the shutter button (for phonePropSVG's screen slot, 220x420 viewBox)
function viewfinderScreen(txt = '') {
  return `<rect x="22" y="44" width="176" height="330" rx="18" fill="#140f2a"/>
    <circle cx="140" cy="110" r="22" fill="#fff4c2" opacity=".9"/><path d="M22 300 Q80 250 130 280 Q170 260 198 276 L198 374 L22 374 Z" fill="#241b44"/>
    ${[0, 1, 2, 3, 4, 5].map(k => `<circle cx="${40 + k * 28}" cy="${70 + (k % 3) * 34}" r="2.5" fill="#fff" opacity=".7"/>`).join('')}
    ${txt ? `<rect x="34" y="176" width="152" height="54" rx="12" fill="rgba(0,0,0,.6)"/><text x="110" y="200" text-anchor="middle" font-family="Mont" font-weight="900" font-size="17" fill="#ffe14d">${txt}</text><text x="110" y="220" text-anchor="middle" font-family="Mont" font-weight="800" font-size="13" fill="#fff">ночная съёмка</text>` : ''}
    <g class="shut" style="transform-origin:110px 340px"><circle cx="110" cy="340" r="24" fill="#fff" stroke="#c9cbd6" stroke-width="6"/></g>
    <rect class="flashScr" x="22" y="44" width="176" height="330" rx="18" fill="#fff" style="opacity:0"/>`;
}
// a single dark frame card (one exposure): small noisy photo, w=120 h=150
function frameCard(k) {
  let nz = ''; for (let i = 0; i < 26; i++) nz += `<rect x="${(10 + hash(k * 9.1 + i * 1.7) * 92).toFixed(0)}" y="${(10 + hash(k * 4.3 + i * 2.9) * 100).toFixed(0)}" width="7" height="7" fill="${['#ff4d5e', '#4dff88', '#4d8cff', '#fff'][i % 4]}" opacity=".7"/>`;
  return `<svg viewBox="0 0 120 150" style="left:0;top:0;width:100%;height:100%;overflow:visible"><rect x="3" y="3" width="114" height="144" rx="10" fill="#fbf8f1" stroke="${AK}" stroke-width="6"/>
    <rect x="10" y="10" width="100" height="108" rx="4" fill="#1b1534"/><circle cx="82" cy="34" r="11" fill="#fff4c2" opacity=".5"/><path d="M10 96 Q40 76 64 90 Q86 80 110 88 L110 118 L10 118 Z" fill="#2c2350"/>${nz}</svg>`;
}
function xMarkSVG() { return `<svg viewBox="0 0 100 100" style="left:0;top:0;width:100%;height:100%"><path d="M18 18 L82 82 M82 18 L18 82" stroke="${AK}" stroke-width="30" stroke-linecap="round"/><path d="M18 18 L82 82 M82 18 L18 82" stroke="#ff3b5c" stroke-width="16" stroke-linecap="round"/></svg>`; }
