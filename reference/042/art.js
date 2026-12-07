// 042 «Пароль, часть 2» — world: a night office (city windows behind glass, desks, cabinets). Scene-specific drawings only;
// recurring props live in tools/props.js (universitySVG added today).
const AK = '#0a130d';
// far layer: night city skyline seen through the office glass, w x h px. Windows lit deterministically by hash()
function skylineSVG(w, h, seed = 0) {
  let s = `<defs><linearGradient id="sky${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1f16"/><stop offset="1" stop-color="#173a2a"/></linearGradient></defs>
    <rect x="0" y="0" width="${w}" height="${h}" fill="url(#sky${seed})"/>`;
  let x = 0, k = 0;
  while (x < w) {
    const bw = 140 + (hash(seed + k * 1.7) * 160 | 0), bh = 380 + (hash(seed + k * 3.1) * 620 | 0), y0 = h - bh;
    s += `<rect x="${x}" y="${y0}" width="${bw}" height="${bh}" fill="${k % 2 ? '#0f2a1f' : '#123325'}"/>`;
    for (let yy = y0 + 30; yy < h - 40; yy += 46) for (let xx = x + 18; xx < x + bw - 30; xx += 36) {
      const r = hash(xx * 0.13 + yy * 0.071 + seed);
      if (r > 0.62) s += `<rect x="${xx}" y="${yy}" width="20" height="26" rx="3" fill="${r > 0.9 ? '#ffd9a0' : '#ff9fd8'}" opacity="${(0.25 + 0.5 * hash(r * 77)).toFixed(2)}"/>`;
    }
    x += bw + 14; k++;
  }
  // window mullions of our office
  for (let xx = 0; xx < w; xx += 380) s += `<rect x="${xx}" y="0" width="26" height="${h}" fill="#071510"/>`;
  s += `<rect x="0" y="${h * 0.42}" width="${w}" height="18" fill="#071510"/>`;
  return `<svg viewBox="0 0 ${w} ${h}" style="width:${w}px;height:${h}px">${s}</svg>`;
}
// mid layer: office furniture silhouettes — filing cabinets and a tall plant, repeated every 900 px
function officeMidSVG(w, h) {
  let s = '';
  for (let x0 = 0; x0 < w; x0 += 900) {
    s += `<g transform="translate(${x0} 0)">
      <rect x="40" y="${h - 520}" width="210" height="520" rx="14" fill="#1d3b30" stroke="${AK}" stroke-width="8"/>
      ${[0, 1, 2, 3].map(i => `<rect x="58" y="${h - 500 + i * 126}" width="174" height="108" rx="10" fill="#27503f" stroke="${AK}" stroke-width="6"/><rect x="118" y="${h - 470 + i * 126}" width="54" height="14" rx="7" fill="#9fc9b3"/>`).join('')}
      <rect x="640" y="${h - 190}" width="120" height="190" rx="16" fill="#8a4a2a" stroke="${AK}" stroke-width="8"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => { const a = -1.2 + i * 0.4, L = 230 + (i % 3) * 60; return `<path d="M700 ${h - 190} Q${700 + Math.sin(a) * L * 0.4} ${h - 190 - L * 0.7} ${(700 + Math.sin(a) * L).toFixed(0)} ${(h - 190 - Math.cos(a) * L).toFixed(0)}" fill="none" stroke="#2f8a4a" stroke-width="30" stroke-linecap="round"/>`; }).join('')}
    </g>`;
  }
  return `<svg viewBox="0 0 ${w} ${h}" style="width:${w}px;height:${h}px">${s}</svg>`;
}
// tiny padlock for the 100-lock grid, viewBox 0 0 60 70. .ms = shackle (y -12 open), .mb = body (fill via class on, see CSS)
function miniLockSVG() {
  return `<svg viewBox="0 0 60 70" style="overflow:visible;left:0;top:0;width:100%;height:100%">
    <path class="ms" d="M16 34 L16 22 Q16 6 30 6 Q44 6 44 22 L44 34" fill="none" stroke="${AK}" stroke-width="9" stroke-linecap="round"/>
    <rect class="mb" x="6" y="30" width="48" height="36" rx="9" stroke="${AK}" stroke-width="6"/><circle cx="30" cy="47" r="5" fill="${AK}"/></svg>`;
}
// sticky note with handwriting, viewBox 0 0 300 260
function stickySVG(id, txt, col = '#ffe14d') {
  return `<svg viewBox="0 0 300 260" style="overflow:visible;left:0;top:0;width:100%;height:100%">
    <path d="M14 22 L286 14 L292 240 L22 250 Z" fill="${col}" stroke="${AK}" stroke-width="9" stroke-linejoin="round"/>
    <path d="M14 22 L286 14 L287 58 L16 64 Z" fill="rgba(0,0,0,.12)"/>
    <text x="152" y="160" text-anchor="middle" style="font:800 ${txt.length > 12 ? 30 : 40}px JB" fill="${AK}" transform="rotate(-3 150 150)">${txt}</text></svg>`;
}
// red X and green tick, viewBox 0 0 120 120
function xMarkSVG() { return `<svg viewBox="0 0 120 120" style="overflow:visible;left:0;top:0;width:100%;height:100%"><path d="M20 20 L100 100 M100 20 L20 100" stroke="${AK}" stroke-width="30" stroke-linecap="round"/><path d="M20 20 L100 100 M100 20 L20 100" stroke="#ff3b5c" stroke-width="16" stroke-linecap="round"/></svg>`; }
function tickSVG() { return `<svg viewBox="0 0 120 120" style="overflow:visible;left:0;top:0;width:100%;height:100%"><circle cx="60" cy="60" r="54" fill="#2fbf6a" stroke="${AK}" stroke-width="9"/><path d="M32 62 L52 82 L90 40" fill="none" stroke="#fff" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/></svg>`; }
// alarm siren (leak alert), viewBox 0 0 200 220. .sglow (o), .srays (o/s)
function sirenSVG() {
  return `<svg viewBox="0 0 200 220" style="overflow:visible;left:0;top:0;width:100%;height:100%">
    <g class="srays" style="transform-origin:100px 110px"><path d="M10 60 L-30 40 M190 60 L230 40 M100 6 L100 -36 M30 20 L4 -10 M170 20 L196 -10" stroke="#ff3b5c" stroke-width="12" stroke-linecap="round"/></g>
    <path d="M40 170 L40 100 Q40 40 100 40 Q160 40 160 100 L160 170 Z" fill="#ff3b5c" stroke="${AK}" stroke-width="10" stroke-linejoin="round"/>
    <path class="sglow" d="M40 170 L40 100 Q40 40 100 40 Q160 40 160 100 L160 170 Z" fill="#ffd0d8" opacity="0"/>
    <path d="M62 110 Q62 70 96 64" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".7"/>
    <rect x="20" y="166" width="160" height="40" rx="12" fill="#3a4250" stroke="${AK}" stroke-width="9"/></svg>`;
}
