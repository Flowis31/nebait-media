// 043 world: a bedroom at night (wine-red wallpaper, window with the moon and the city, shelves, nightstand) + one-off diagrams.
// Repeating props (phone character, wireless pad, thermometer, battery, mascot) live in tools/props.js and tools/mascot.js.
function roomFarSVG() {      // 3400 x 1500: wallpaper, two windows with the night city and the moon, picture frames
  let stripes = ''; for (let k = 0; k < 68; k++) stripes += `<rect x="${k * 50}" y="0" width="22" height="1500" fill="#4a1630" opacity=".35"/>`;
  let city = ''; for (let k = 0; k < 18; k++) { const h = 80 + 160 * hash(k * 2.3), w = 40 + 30 * hash(k + 4); city += `<rect x="${k * 38}" y="${520 - h}" width="${w}" height="${h}" fill="#1a1440"/>`;
    for (let j = 0; j < 4; j++) if (hash(k * 7 + j) > 0.55) city += `<rect x="${k * 38 + 8 + 14 * (j % 2)}" y="${530 - h + 18 + 30 * Math.floor(j / 2)}" width="8" height="12" fill="#ffd98a" opacity=".8"/>`; }
  let stars = ''; for (let k = 0; k < 40; k++) stars += `<circle cx="${(hash(k * 3.3) * 660).toFixed(0)}" cy="${(hash(k * 5.1) * 300).toFixed(0)}" r="${(1.5 + 2 * hash(k)).toFixed(1)}" fill="#fff" opacity="${(0.4 + 0.5 * hash(k + 2)).toFixed(2)}"/>`;
  const win = (x, id) => `<g transform="translate(${x} 180)"><defs><clipPath id="wc${id}"><rect x="0" y="0" width="660" height="560" rx="20"/></clipPath>
      <linearGradient id="ws${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c0a2c"/><stop offset="1" stop-color="#3a1f5c"/></linearGradient></defs>
    <g clip-path="url(#wc${id})"><rect width="660" height="560" fill="url(#ws${id})"/>${stars}<circle cx="500" cy="120" r="60" fill="#fff4cf"/><circle cx="520" cy="108" r="60" fill="url(#ws${id})" opacity=".0"/>
      <circle cx="500" cy="120" r="110" fill="#fff4cf" opacity=".08"/>${city}</g>
    <rect x="0" y="0" width="660" height="560" rx="20" fill="none" stroke="#2a0f1c" stroke-width="26"/><path d="M330 0 L330 560 M0 280 L660 280" stroke="#2a0f1c" stroke-width="18"/>
    <rect x="-30" y="560" width="720" height="34" rx="10" fill="#5a2a3a"/>
    <path d="M-60 -30 Q40 300 -20 640 L-90 640 Z" fill="#7a2440"/><path d="M720 -30 Q620 300 680 640 L750 640 Z" fill="#7a2440"/></g>`;
  const frame = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${c}" stroke="#2a0f1c" stroke-width="14"/><path d="M${x + 20} ${y + h - 30} L${x + w * 0.4} ${y + h * 0.4} L${x + w * 0.6} ${y + h * 0.65} L${x + w * 0.75} ${y + h * 0.5} L${x + w - 20} ${y + h - 30} Z" fill="#2a0f1c" opacity=".45"/>`;
  return `<svg viewBox="0 0 3400 1500" style="left:0;top:0;width:3400px;height:1500px">
    <defs><linearGradient id="rwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a0c1e"/><stop offset=".6" stop-color="#3d1229"/><stop offset="1" stop-color="#2a0c1e"/></linearGradient></defs>
    <rect width="3400" height="1500" fill="url(#rwall)"/>${stripes}
    ${win(380, 'a')}${win(2200, 'b')}${frame(1340, 260, 300, 220, '#ff9a5c')}${frame(1720, 330, 220, 300, '#5fe0ff')}
    <rect x="0" y="1120" width="3400" height="40" fill="#1e0814" opacity=".7"/></svg>`;
}
function roomMidSVG() {      // 3400 x 1300: wardrobe, bookshelf, a lamp, the headboard of the bed (between the wall and the stage)
  let books = ''; for (let k = 0; k < 14; k++) books += `<rect x="${1520 + k * 30}" y="${470 - 60 * hash(k * 1.9)}" width="24" height="${120 + 60 * hash(k * 1.9)}" fill="${['#ff9a5c', '#5fe0ff', '#ffd84d', '#c86bff', '#7dff9a'][k % 5]}" stroke="#14060e" stroke-width="5"/>`;
  return `<svg viewBox="0 0 3400 1300" style="left:0;top:0;width:3400px;height:1300px">
    <rect x="120" y="200" width="420" height="1100" rx="20" fill="#3a1424" stroke="#14060e" stroke-width="12"/><path d="M330 220 L330 1290" stroke="#14060e" stroke-width="10"/><circle cx="305" cy="760" r="12" fill="#ffcf7a"/><circle cx="355" cy="760" r="12" fill="#ffcf7a"/>
    <rect x="1480" y="560" width="520" height="26" rx="8" fill="#5a2a3a" stroke="#14060e" stroke-width="8"/>${books}
    <g transform="translate(2500 520)"><path d="M0 0 L140 0 L180 160 L-40 160 Z" fill="#ffcf7a" stroke="#14060e" stroke-width="10"/><rect x="62" y="160" width="16" height="420" fill="#14060e"/>
      <ellipse cx="70" cy="200" rx="300" ry="260" fill="#ffcf7a" opacity=".10"/></g>
    <rect x="2900" y="700" width="460" height="600" rx="40" fill="#4a1a30" stroke="#14060e" stroke-width="12"/><rect x="2940" y="740" width="380" height="200" rx="26" fill="#5a2440"/></svg>`;
}
function roomFloorSVG() {    // 1480 x 600: wooden floor in perspective + round rug
  let planks = ''; for (let k = -10; k <= 10; k++) planks += `<path d="M${740 + k * 80} 0 L${740 + k * 230} 600" stroke="#2a0f0a" stroke-width="5" opacity=".55"/>`;
  return `<svg viewBox="0 0 1480 600" style="left:0;top:0;width:1480px;height:600px">
    <defs><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a3a22"/><stop offset="1" stop-color="#3a1c10"/></linearGradient></defs>
    <rect width="1480" height="600" fill="url(#fl)"/>${planks}
    <ellipse cx="740" cy="210" rx="520" ry="120" fill="#5fe0ff" opacity=".12"/><ellipse cx="740" cy="210" rx="420" ry="90" fill="none" stroke="#5fe0ff" stroke-width="8" opacity=".18"/>
    <rect x="0" y="0" width="1480" height="16" fill="#14060e" opacity=".6"/></svg>`;
}
// cutaway of the charging pair, viewBox 0 0 900 760: the phone's back plate (top) with its receiving coil, the pad (bottom) with the
// sending coil, both coils as copper spirals in perspective. Rig: .cpCoilB (pad coil, glow o), .cpCoilT (phone coil, glow o),
// .cpField{k} (k = 0..5, field loops, pathLength 100: tween dash 100 -> 0), .cpWire (wire from the phone coil to the battery, dash),
// .cpBat (battery fill, sx 0..1, origin left), .cpPhone (the whole phone slab, y), .cpGlowB/.cpGlowT (soft glows, o)
function coilPairSVG(id) {
  const spiral = (cx, cy, rx, ry, n, cls) => { let p = ''; for (let k = 0; k < n; k++) { const f = 1 - k / (n + 1.2); p += `<ellipse cx="${cx}" cy="${cy}" rx="${(rx * f).toFixed(1)}" ry="${(ry * f).toFixed(1)}" fill="none" stroke="#14060e" stroke-width="15"/><ellipse cx="${cx}" cy="${cy}" rx="${(rx * f).toFixed(1)}" ry="${(ry * f).toFixed(1)}" fill="none" stroke="url(#cu${id})" stroke-width="8"/>`; }
    return `<g class="${cls}">${p}</g>`; };
  let field = ''; [[150, 0.9], [210, 0.75], [270, 0.6], [630, 0.6], [690, 0.75], [750, 0.9]].forEach(([x, k], i) => {
    const side = x < 450 ? -1 : 1, x0 = 450 + side * 60 * k, x1 = 450 + side * 70 * k;
    field += `<path class="cpField${i}" pathLength="100" d="M${x0} 560 C${x} 520 ${x} 330 ${x1} 290" fill="none" stroke="#5fe0ff" stroke-width="10" stroke-linecap="round" stroke-dasharray="100" stroke-dashoffset="100" opacity=".95"/>`; });
  return `<svg viewBox="0 0 900 760" style="left:0;top:0;width:100%;height:100%;overflow:visible">
    <defs><linearGradient id="cu${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd2a0"/><stop offset=".5" stop-color="#e07a3a"/><stop offset="1" stop-color="#9a4a1a"/></linearGradient>
      <linearGradient id="pb${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5878"/><stop offset="1" stop-color="#1c2333"/></linearGradient>
      <linearGradient id="ph${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a7ff0"/><stop offset="1" stop-color="#3446b0"/></linearGradient>
      <radialGradient id="gl${id}"><stop offset="0" stop-color="#5fe0ff" stop-opacity=".6"/><stop offset="1" stop-color="#5fe0ff" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="450" cy="730" rx="420" ry="34" fill="#000" opacity=".35"/>
    <path d="M40 580 L40 640 Q40 712 450 712 Q860 712 860 640 L860 580 Z" fill="url(#pb${id})" stroke="#14060e" stroke-width="12" stroke-linejoin="round"/>
    <ellipse cx="450" cy="580" rx="410" ry="110" fill="#2a3346" stroke="#14060e" stroke-width="12"/>
    <ellipse class="cpGlowB" cx="450" cy="580" rx="330" ry="100" fill="url(#gl${id})" opacity="0"/>
    ${spiral(450, 580, 300, 80, 6, 'cpCoilB')}
    <circle cx="450" cy="680" r="9" fill="#7dff8a" stroke="#14060e" stroke-width="5"/>
    ${field}
    <g class="cpPhone">
      <path d="M90 250 L90 300 Q90 360 450 360 Q810 360 810 300 L810 250 Z" fill="url(#ph${id})" stroke="#14060e" stroke-width="12" stroke-linejoin="round"/>
      <ellipse cx="450" cy="250" rx="360" ry="96" fill="#5a6ee0" stroke="#14060e" stroke-width="12"/>
      <ellipse class="cpGlowT" cx="450" cy="290" rx="300" ry="90" fill="url(#gl${id})" opacity="0"/>
      ${spiral(450, 292, 240, 62, 5, 'cpCoilT')}
      <path class="cpWire" pathLength="100" d="M690 292 C760 260 760 170 720 130" fill="none" stroke="#ffd84d" stroke-width="12" stroke-linecap="round" stroke-dasharray="100" stroke-dashoffset="100"/>
      <g transform="translate(600 40)"><rect x="0" y="0" width="220" height="96" rx="18" fill="#0b1424" stroke="#14060e" stroke-width="10"/><rect x="220" y="28" width="18" height="40" rx="6" fill="#14060e"/>
        <rect class="cpBat" x="10" y="10" width="200" height="76" rx="10" fill="#7dff8a" style="transform-origin:10px 48px;transform:scaleX(.15)"/></g>
      <path d="M140 220 Q300 168 520 176" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".3"/></g></svg>`;
}
// top view of a wireless pad (round) with its coil, viewBox 0 0 600 600. Rig: .tpCoil (coil rings, o), .tpLed (o)
function padTopSVG(id) {
  let rings = ''; for (let k = 0; k < 6; k++) rings += `<circle cx="300" cy="300" r="${200 - k * 30}" fill="none" stroke="#14060e" stroke-width="14"/><circle cx="300" cy="300" r="${200 - k * 30}" fill="none" stroke="#e07a3a" stroke-width="7"/>`;
  return `<svg viewBox="0 0 600 600" style="left:0;top:0;width:100%;height:100%;overflow:visible">
    <defs><radialGradient id="tp${id}" cx="45%" cy="40%"><stop offset="0" stop-color="#4a5878"/><stop offset="1" stop-color="#1c2333"/></radialGradient></defs>
    <circle cx="310" cy="320" r="290" fill="#000" opacity=".35"/>
    <circle cx="300" cy="300" r="280" fill="url(#tp${id})" stroke="#14060e" stroke-width="14"/>
    <g class="tpCoil" opacity=".9">${rings}</g>
    <circle class="tpLed" cx="300" cy="540" r="12" fill="#7dff8a" stroke="#14060e" stroke-width="6"/>
    <path d="M110 200 Q200 70 360 60" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".2"/></svg>`;
}
// top view of a phone lying face down (we see its back), viewBox 0 0 300 600; its receiving coil is drawn faintly through the back.
// Rig: .tphCoil (o), .tphHeat (red glow, o)
function phoneTopSVG(id, col = '#4a5fd8') {
  let rings = ''; for (let k = 0; k < 4; k++) rings += `<circle cx="150" cy="320" r="${110 - k * 26}" fill="none" stroke="#ffd2a0" stroke-width="6" stroke-dasharray="14 10"/>`;
  return `<svg viewBox="0 0 300 600" style="left:0;top:0;width:100%;height:100%;overflow:visible">
    <defs><linearGradient id="tph${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a8cff"/><stop offset="1" stop-color="${col}"/></linearGradient>
      <radialGradient id="tphh${id}"><stop offset="0" stop-color="#ff5a2a" stop-opacity=".85"/><stop offset="1" stop-color="#ff5a2a" stop-opacity="0"/></radialGradient></defs>
    <rect x="16" y="24" width="276" height="566" rx="50" fill="#000" opacity=".3"/>
    <rect x="6" y="6" width="288" height="578" rx="50" fill="url(#tph${id})" stroke="#14060e" stroke-width="12"/>
    <ellipse class="tphHeat" cx="150" cy="320" rx="200" ry="220" fill="url(#tphh${id})" opacity="0"/>
    <g class="tphCoil" opacity=".75">${rings}</g>
    <rect x="30" y="34" width="110" height="130" rx="30" fill="#2a3346" stroke="#14060e" stroke-width="9"/><circle cx="68" cy="76" r="22" fill="#0b1424" stroke="#14060e" stroke-width="6"/><circle cx="104" cy="126" r="22" fill="#0b1424" stroke="#14060e" stroke-width="6"/>
    <path d="M40 220 L40 520" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".22"/></svg>`;
}
// a coil as a little character (ring of copper with eyes), viewBox 0 0 300 200. Rig: .ccPup (x), .ccLid (sy, origin 150 90), .ccMouth (sy)
function coilCharSVG(id) {
  return `<svg viewBox="0 0 300 200" style="left:0;top:0;width:100%;height:100%;overflow:visible">
    <defs><linearGradient id="cc${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd2a0"/><stop offset=".5" stop-color="#e07a3a"/><stop offset="1" stop-color="#9a4a1a"/></linearGradient></defs>
    ${[0, 1, 2].map(k => `<ellipse cx="150" cy="110" rx="${140 - k * 26}" ry="${80 - k * 15}" fill="none" stroke="#14060e" stroke-width="16"/><ellipse cx="150" cy="110" rx="${140 - k * 26}" ry="${80 - k * 15}" fill="none" stroke="url(#cc${id})" stroke-width="8"/>`).join('')}
    <g class="ccEyes"><ellipse cx="122" cy="92" rx="22" ry="26" fill="#fff" stroke="#14060e" stroke-width="7"/><ellipse cx="178" cy="92" rx="22" ry="26" fill="#fff" stroke="#14060e" stroke-width="7"/>
      <g class="ccPup"><circle cx="122" cy="96" r="10" fill="#14060e"/><circle cx="178" cy="96" r="10" fill="#14060e"/></g>
      <g class="ccLid" style="transform-origin:150px 66px;transform:scaleY(0)"><rect x="96" y="64" width="108" height="30" fill="#e07a3a" stroke="#14060e" stroke-width="6"/></g></g>
    <g class="ccMouth" style="transform-origin:150px 136px"><path d="M132 132 Q150 148 168 132" fill="none" stroke="#14060e" stroke-width="7" stroke-linecap="round"/></g></svg>`;
}
// U-shaped magnet, viewBox 0 0 200 200
function magnetSVG(id) {
  return `<svg viewBox="0 0 200 200" style="left:0;top:0;width:100%;height:100%;overflow:visible">
    <path d="M40 30 L40 110 Q40 176 100 176 Q160 176 160 110 L160 30 L118 30 L118 110 Q118 134 100 134 Q82 134 82 110 L82 30 Z" fill="#ff3b5c" stroke="#14060e" stroke-width="10" stroke-linejoin="round"/>
    <rect x="40" y="10" width="42" height="40" fill="#e9eef2" stroke="#14060e" stroke-width="10"/><rect x="118" y="10" width="42" height="40" fill="#e9eef2" stroke="#14060e" stroke-width="10"/>
    <path d="M56 70 L56 112" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".5"/></svg>`;
}
