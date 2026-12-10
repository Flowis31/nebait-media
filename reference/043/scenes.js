// 043 «Миф №3: 3 часа на беспроводной зарядке. Батарее хуже?» — Байт или не байт, серия «Миф про телефон №3», чт 10.12.2026.
// Стиль: проверка мифа на глазах — два телефона по три часа (подставка и провод), градусники; маскот — рассказчик и лаборант.
// Источники: University of Warwick 26.06.2019 / ACS Energy Letters 2019: провод не выше 27 °C за 3 часа, подставка — пик 30,5 °C,
//   криво положенный телефон держит пик 125 минут против 55; выше 30 °C — повышенная температура, батарея служит меньше.
//   Apple Support HT208078: класть по центру подставки.
// Свой мир: спальня ночью (винные обои, окна с луной и городом, полки, деревянный пол), голубой акцент поля, оранжевый — тепло.
// Планы: A средний (телефон на подставке, тумбочка), B общий/масштаб (камера отъезжает: два телефона, подставка и провод),
//   C крупный (разрез: две катушки, поле, ток, тепло), D средний (лаборатория: два градусника, 27 и 30,5), E крупный (градусник
//   и батарея, линия 30°), F вид сверху (криво положенный телефон, жара вдвое дольше), G средний (шутка: катушки ищут друг друга
//   в темноте), H средний (штамп НЕ БАЙТ, тепло, по центру, следующий миф, вопрос).
// Склейки-превращения: телефон на подставке → левый телефон общего плана (A→B), градусник подставки → большой градусник (D→E).
TIMING.words.forEach(w => { w.d = w.d.replace(/\s—$/, ''); });
boot(() => {
  const mk = (par, cls, html) => { const d = document.createElement('div'); d.className = cls; if (html) d.innerHTML = html; (typeof par === 'string' ? $(par) : par).appendChild(d); return d; };
  const clamp = x => Math.max(0, Math.min(1, x));
  const place = (el, x, y, w, h) => { el.style.left = x + 'px'; el.style.top = y + 'px'; if (w) el.style.width = w + 'px'; if (h) el.style.height = h + 'px'; return el; };
  const put = (par, cls, html, x, y, w, h) => place(mk(par, cls, html), x, y, w, h);
  const easeIO = x => (x = clamp(x), x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const W = (k, i) => wt(k, i);
  const q1 = (el, s) => el.querySelector(s);
  const jump = (el, t, h = 80, d = 0.5) => {
    tw(el, t - 0.12, 0.12, { sy: [1, 0.86], sx: [1, 1.08] }, 'out');
    tw(el, t, d / 2, { y: [0, -h], sy: [0.86, 1.08], sx: [1.08, 0.95] }, 'out');
    tw(el, t + d / 2, d / 2, { y: [-h, 0], sy: [1.08, 1], sx: [0.95, 1] }, 'in');
    tw(el, t + d, 0.08, { sy: [1, 0.88], sx: [1, 1.1] }, 'out'); tw(el, t + d + 0.08, 0.3, { sy: [0.88, 1], sx: [1.1, 1] }, 'back');
  };
  const burst = (par, n, x, y, t, dist = 220, seed = 0, cls = 'spark', fall = 0, cols = ['#5fe0ff', '#ffd84d', '#ff8a3d', '#ff5f8a', '#7dff9a']) => {
    for (let k = 0; k < n; k++) { const s = mk(par, cls); if (cls === 'conf') s.style.background = cols[k % cols.length]; place(s, x - 12, y - 14);
      const a = 2 * Math.PI * (k / n + 0.13 * hash(k + seed)), d = dist * (0.6 + 0.4 * hash(k * 3 + seed));
      hide(s); tw(s, t, 0.06, { o: [0, 1] }, 'lin');
      tw(s, t, 0.8, { x: [0, Math.cos(a) * d], y: [0, Math.sin(a) * d + fall], r: [0, 360 * (hash(k + 9) - 0.5) * 2], s: [1.2, 0.5] }, 'out'); tw(s, t + 0.6, 0.25, { o: [1, 0] }, 'lin'); } };
  const ringAt = (par, x, y, t, sz = 110, col = '#fff') => { const r = mk(par, 'ring'); r.style.borderColor = col; place(r, x - sz / 2, y - sz / 2, sz, sz); hide(r);
    tw(r, t, 0.05, { o: [0, 1] }, 'lin'); tw(r, t, 0.45, { s: [0.4, 1.7] }, 'out'); tw(r, t + 0.25, 0.2, { o: [1, 0] }, 'lin'); };
  const shadow = (par, x, y, w, h = 60) => put(par, 'shd', '', x - w / 2, y - h / 2, w, h);
  const mascot = (par, id, x, y, sz, sh = true) => { const m = put(par, 'mm', mascotSVG(id), x, y, sz, sz); if (sh) { const s = shadow(par, x + sz / 2, y + sz * 0.95, sz * 0.7, 50); s.classList.add('mshd'); m._shd = s; } return m; };
  const chip = (par, cls, txt, x, y, fs) => { const c = put(par, cls, txt, x, y); if (fs) c.style.fontSize = fs + 'px'; return c; };
  const chipC = (par, cls, txt, cx, y, fs) => { const c = chip(par, cls, txt, 0, y, fs); c.style.left = (cx - c.offsetWidth / 2) + 'px'; return c; };
  const small = c => { c.style.height = '70px'; c.style.lineHeight = '64px'; c.style.padding = '0 28px'; return c; };
  // phone character with a screen layer (._scr) for gauges; feet end at y + w * 606 / 300
  const phone = (par, id, x, y, w, col = '#4a5fd8', sh = true) => {
    const h = w * 560 / 300, k = w / 300;
    if (sh) shadow(par, x + w / 2, y + w * 606 / 300, w * 0.8, Math.max(20, w * 0.14));
    const p = put(par, 'tph', talkPhoneSVG(id, col), x, y, w, h);
    p._scr = put(p, 'scr', '', 44 * k, 250 * k, 212 * k, 200 * k); p._k = k;
    return p; };
  const gauge = (p, w0 = 0.6) => { const k = p._k; const g = put(p._scr, 'gbar', '', 18 * k, 26 * k, 176 * k, 70 * k); const f = put(g, 'gfill', ''); tw(f, 0, 0.001, { sx: [w0, w0] });
    const tx = put(p._scr, 'gtxt', '', 0, 110 * k, 212 * k); tx.style.fontSize = Math.round(56 * k) + 'px'; return { g, f, tx }; };
  const pface = (p, t, kind) => {
    const P = { rest: [0, 0, 0, 0.12], shock: [-60, 60, -14, 0.8], happy: [-40, 40, -8, 0.5], sad: [10, -10, 8, 0.12], up: [-150, 150, -10, 0.7], hot: [-100, 100, 6, 0.5], tired: [20, -20, 10, 0.4] }[kind];
    const A = p._f || [0, 0, 0, 0.12];
    tw(q1(p, '.karmL'), t, 0.35, { r: [A[0], P[0]] }, 'back'); tw(q1(p, '.karmR'), t, 0.35, { r: [A[1], P[1]] }, 'back');
    tw(q1(p, '.kbrow'), t, 0.3, { y: [A[2], P[2]] }, 'out'); tw(q1(p, '.kmouth'), t, 0.3, { sy: [A[3], P[3]] }, 'out'); p._f = P; };
  const pad = (par, id, x, y, w) => { const p = put(par, 'pad', wirelessPadSVG(id), x, y, w, w * 170 / 400); return p; };
  const padWaves = (p, t0, t1 = 999) => { tw(q1(p, '.wpwave'), 0, 0.001, { o: [0, 0] }); tw(q1(p, '.wpwave'), t0, 0.25, { o: [0, 1] }, 'lin');
    idle(q1(p, '.wpwave'), t => (t > t0 && t < t1 ? { y: -26 * ((t * 1.6) % 1) } : {})); idle(q1(p, '.wpring'), t => (t > t0 && t < t1 ? { s: 1 + 0.08 * Math.sin(t * 7) } : {})); };
  const heat = (par, x, y, h = 120, col = '#ff8a3d') => put(par, 'heatw', `<svg viewBox="0 0 50 110" style="left:0;top:0;width:100%;height:100%;overflow:visible"><path d="M25 105 Q5 85 25 65 Q45 45 25 25 Q8 10 25 2" fill="none" stroke="#14060e" stroke-width="15" stroke-linecap="round"/><path d="M25 105 Q5 85 25 65 Q45 45 25 25 Q8 10 25 2" fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round"/></svg>`, x, y, h * 50 / 110, h);
  const rise = (el, t0, t1, P = 1.0, dy = 140, ph = 0) => custom(t => { if (t < t0 || t > t1) { el.style.opacity = 0; return; } const u = ((t - t0 + ph) % P) / P; el.style.transform = `translateY(${(-dy * u).toFixed(1)}px)`; el.style.opacity = (Math.min(1, u * 4) * (1 - u)).toFixed(2); });
  const bolt = (par, x, y, sz = 64, col = '#ffd84d') => put(par, 'bolt', `<svg viewBox="0 0 64 96" style="left:0;top:0;width:100%;height:100%;overflow:visible"><path d="M38 2 L6 54 L30 54 L22 94 L58 36 L34 36 Z" fill="${col}" stroke="#0a130d" stroke-width="7" stroke-linejoin="round"/></svg>`, x, y, sz, sz * 1.5);
  const cable = (par, x0, y0, x1, y1, col = '#f4f6f8', sag = 80) => put(par, 'cab', `<svg viewBox="0 0 1080 1920" style="left:0;top:0;width:1080px;height:1920px;overflow:visible"><path pathLength="100" class="cabp" d="M${x0} ${y0} C${x0} ${y0 + sag} ${x1} ${y1 + sag} ${x1} ${y1}" fill="none" stroke="#0a130d" stroke-width="24" stroke-linecap="round" style="stroke-dasharray:100"/><path pathLength="100" class="cabp" d="M${x0} ${y0} C${x0} ${y0 + sag} ${x1} ${y1 + sag} ${x1} ${y1}" fill="none" stroke="${col}" stroke-width="11" stroke-linecap="round" style="stroke-dasharray:100"/></svg>`, 0, 0, 1080, 1920);
  const table = (par, x, y, w, legs = true) => { put(par, 'table', '', x, y, w, 44); if (legs) { put(par, 'table', '', x + 40, y + 40, 34, 260); put(par, 'table', '', x + w - 74, y + 40, 34, 260); } };
  const thermo = (par, id, x, y, w, lvl) => { const t = put(par, 'th', thermometerSVG(id), x, y, w, w * 400 / 120); tw(q1(t, '.thfill'), 0, 0.001, { sy: [lvl, lvl] }); return t; };
  const src = (par, a, b, x, y, w) => put(par, 'nb-panel', `<div style="position:absolute;left:30px;top:20px;font:800 34px JB;color:#fff;white-space:nowrap">${a}</div><div style="position:absolute;left:30px;top:72px;font:700 28px JB;color:#ffc9e0;white-space:nowrap">${b}</div>`, x, y, w, 130);

  // ---------- world ----------
  $('#far').innerHTML = roomFarSVG(); $('#mid').innerHTML = roomMidSVG(); $('#floor').innerHTML = roomFloorSVG();
  dof('#far', 4); dof('#mid', 1.6);
  lookFX({ grain: 0.1, tint: 'transparent' });

  // ================= layouts =================
  // ----- A: medium: a phone stands on the wireless pad on the nightstand and charges; the mascot asks -----
  const buildA = (cam, s) => {
    const t1 = put(cam, 'lbl', 'БЕСПРОВОДНАЯ', 0, 170, 1080); t1.style.fontSize = '66px';
    const t2 = put(cam, 'lbl', 'ЗАРЯДКА <i>ВРЕДИТ?</i>', 0, 290, 1080); t2.style.fontSize = '66px';
    table(cam, 30, 1150, 640);
    const p0 = pad(cam, 'a' + s, 90, 1040, 470);
    const ph = phone(cam, 'a' + s, 195, 565, 260, '#4a5fd8', false); ph.id = 'aph' + s;
    const G = gauge(ph, 0.35);
    const m = mascot(cam, 'am' + s, 620, 790, 380);
    const myth = small(chip(cam, 'nb-chip chipL', 'МИФ №3', 40, 440, 46));
    const hw = [0, 1, 2].map(k => heat(cam, 230 + k * 85, 470, 110));
    return { t1, t2, p0, ph, G, m, myth, hw };
  };
  const A = buildA('#A .cam', ''), A2 = buildA('#A2 .cam', '2');

  // ----- B: general/scale: the camera pulls back: two phones, one on a pad, one on a cable; a stopwatch and «3 ЧАСА» -----
  const camB = $('#B .cam');
  table(camB, 40, 1020, 1000);
  const bPad = pad(camB, 'b', 90, 930, 330);
  const bPL = phone(camB, 'bl', 175, 620, 160, '#4a5fd8', false); bPL.id = 'bpl';
  const bPR = phone(camB, 'br', 760, 620, 160, '#4a5fd8', false); bPR.id = 'bpr';
  shadow(camB, 840, 1018, 140, 22);
  const bGL = gauge(bPL, 0.3), bGR = gauge(bPR, 0.3);
  const bSock = put(camB, 'sock', socketSVG('b'), 920, 700, 130, 130);
  const bCab = cable(camB, 840, 1000, 985, 765, '#f4f6f8', 160);
  const bSw = put(camB, 'sw', stopwatchSVG('b'), 420, 330, 240, 288);
  const bNum = put(camB, 'big', '<i>3</i> ЧАСА', 0, 180, 1080); bNum.style.fontSize = '130px';
  const bChL = small(chipC(camB, 'nb-chip chipL', 'ПОДСТАВКА', 255, 1100, 38)), bChR = small(chipC(camB, 'nb-chip w chipL w', 'ПРОВОД', 840, 1100, 38));
  const bM = mascot(camB, 'bm', 400, 700, 300);

  // ----- C: close-up: cutaway of the pad and the phone's back: two copper coils, the field, the current, the heat -----
  const camC = $('#C .cam');
  const cTint = put(camC, 'redtint', '', 60, 420, 960, 900); cTint.style.background = 'radial-gradient(closest-side,rgba(255,90,40,.5),rgba(255,90,40,0))';
  const cCut = put(camC, 'cut', coilPairSVG('c'), 90, 470, 900, 760);
  const cM = mascot(camC, 'cm', 40, 150, 320);
  const cQ = put(camC, 'qm', '?', 340, 170); cQ.style.fontSize = '150px';
  const cChB = small(chip(camC, 'nb-chip chipL', 'КАТУШКА', 620, 1150, 38));
  const cChT = small(chip(camC, 'nb-chip chipL', 'КАТУШКА', 70, 600, 38));
  const cChF = small(chip(camC, 'nb-chip chipL', 'ПОЛЕ', 790, 880, 38));
  const cChI = small(chip(camC, 'nb-chip g chipL g', 'ТОК', 560, 390, 38));
  const cTh = thermo(camC, 'c', 920, 200, 90, 0.25);
  const cHeat = []; for (let k = 0; k < 7; k++) cHeat.push(heat(camC, 200 + k * 105, 820 + 60 * hash(k * 2.2), 130));
  const cBolts = [0, 1, 2].map(k => bolt(camC, 770, 650, 44));

  // ----- D: medium: the lab. Left: phone on a cable + thermometer; right: phone on a pad + thermometer; 27° and 30,5° -----
  const camD = $('#D .cam');
  const dUni = put(camD, 'uni', universitySVG('d'), 370, 150, 340, 272);
  const dSrc = src(camD, 'UNIVERSITY OF WARWICK', 'ACS ENERGY LETTERS, 2019', 120, 440, 840);
  table(camD, 20, 1130, 1040, false);
  const dPL = phone(camD, 'dl', 50, 790, 170, '#4a5fd8'), dPR = phone(camD, 'dr', 700, 772, 170, '#4a5fd8', false);
  dPL.id = 'dpl'; dPR.id = 'dpr'; const dGL = gauge(dPL, 0.5), dGR = gauge(dPR, 0.5); dGL.tx.textContent = '50%'; dGR.tx.textContent = '50%';
  const dPad = pad(camD, 'd', 640, 1080, 290);
  const dCab = cable(camD, 135, 1130, 10, 1300, '#f4f6f8', 60);
  const dThL = thermo(camD, 'dl', 250, 760, 100, 0.2), dThR = thermo(camD, 'dr', 900, 760, 100, 0.2);
  const dDL = put(camD, 'deg', '20°', 20, 610, 420), dDR = put(camD, 'deg', '20°', 560, 610, 440);
  dDL.style.fontSize = '92px'; dDR.style.fontSize = '92px';
  const dM = mascot(camD, 'dm', 345, 880, 330);
  const dMag = put(camD, 'mag', magnifierSVG('d'), 300, 780, 170, 170);

  // ----- E: close-up: a big thermometer with the 30° line; the battery ages faster above it -----
  const camE = $('#E .cam');
  const eTint = put(camE, 'redtint', '', 0, 300, 1080, 900);
  const eTh = thermo(camE, 'e', 110, 330, 200, 0.55);
  const eLine = put(camE, 'line30', '', 120, 0, 860);
  const eL30 = small(chip(camE, 'nb-chip r chipL r', '30°', 330, 0, 44));
  const eBat = put(camE, 'bat', batterySVG('e', '#7dff8a'), 420, 520, 560, 261);
  const eWr = [0, 1, 2].map(k => put(camE, 'wrinkle', '', 520 + k * 140, 570 + 20 * (k % 2)));
  const eHB = put(camE, 'tbar', '', 420, 810, 560); const eHF = put(eHB, 'tfill', ''); eHF.style.background = 'linear-gradient(90deg,#3dff8a,#b8ff3d)';
  const eHL = put(camE, 'lbl', 'ЗДОРОВЬЕ', 420, 905, 560); eHL.style.fontSize = '46px';
  const eOld = small(chip(camE, 'nb-chip r chipL r', 'СТАРЕЕТ БЫСТРЕЕ', 60, 1130, 40));
  const eM = mascot(camE, 'em', 640, 975, 330);
  const eHeat = [0, 1, 2, 3].map(k => heat(camE, 480 + k * 130, 470, 100));

  // ----- F: top view: the round pad; the phone lands crooked; its coil misses the pad coil; the heat stays twice as long -----
  const camF = $('#F .cam');
  const fPad = put(camF, 'ptop', padTopSVG('f'), 230, 330, 620, 620);
  const fPh = put(camF, 'phtop', phoneTopSVG('f'), 545, 370, 260, 520); fPh.style.transformOrigin = '50% 50%';
  const fCr = small(chip(camF, 'nb-chip r chipL r', 'КРИВО', 70, 360, 44));
  const fBars = [['РОВНО', 0.42, 'linear-gradient(90deg,#ffb27a,#ff8a3d)'], ['КРИВО', 0.95, 'linear-gradient(90deg,#ff7a5a,#ff3b5c)']].map(([lb, v, c], i) => {
    const b = put(camF, 'tbar', '', 300, 1000 + i * 120, 700); const f = put(b, 'tfill', ''); f.style.background = c;
    const l = put(camF, 'lbl', lb, 40, 1012 + i * 120, 250); l.style.fontSize = '50px'; l.style.textAlign = 'left'; return { b, f, l, v }; });
  const fX2 = put(camF, 'big', '<i>×2</i>', 700, 1210, 340); fX2.style.fontSize = '110px';
  const fHot = put(camF, 'deg', '', 0, 0);
  const fM = mascot(camF, 'fm', 760, 120, 300, false);
  const fClock = put(camF, 'sw', stopwatchSVG('f'), 60, 520, 160, 192);

  // ----- G: medium, the joke: night, the lights are off; two coil characters look for each other; the mascot gropes for the charger -----
  const camG = $('#G .cam');
  const gDark = put(camG, 'dark', '');
  const gBeam = put(camG, 'beam', '', 150, 840, 560, 760);
  table(camG, 100, 1170, 880);
  const gPad = pad(camG, 'g', 290, 1030, 500);
  const gCB = put(camG, 'cch', coilCharSVG('gb'), 360, 920, 360, 240);
  const gHolder = put(camG, 'hold', '', 390, 470, 300, 200);
  const gPh = put(gHolder, 'phtop', phoneTopSVG('g'), 0, 0, 300, 200); gPh.innerHTML = `<svg viewBox="0 0 600 300" style="left:0;top:0;width:100%;height:100%;overflow:visible"><rect x="10" y="40" width="580" height="200" rx="60" fill="#5a6ee0" stroke="#14060e" stroke-width="14"/><path d="M60 70 L540 70" stroke="#fff" stroke-width="10" opacity=".25" stroke-linecap="round"/></svg>`;
  const gCT = put(gHolder, 'cch', coilCharSVG('gt'), -30, 90, 360, 240);
  const gM = mascot(camG, 'gm', 0, 740, 390);
  const gLamp = put(camG, 'lamp', '', 0, 0, 1080, 1920); gLamp.style.background = 'radial-gradient(60% 40% at 50% 50%,rgba(255,220,150,.35),rgba(255,220,150,0))';
  const gHeart = put(camG, 'qm', '♥', 470, 760); gHeart.style.color = '#ff5f8a'; gHeart.style.fontSize = '130px';
  const gFx = put(camG, 'fx', '', 0, 0, 1080, 1920);

  // ----- H: medium: verdict stamp; heat, not the pad; put the phone in the centre; next myth; the question -----
  const camH = $('#H .cam');
  const hQ = put(camH, 'nb-panel', '<div style="position:absolute;left:0;top:26px;width:100%;text-align:center;font:900 46px Unb;color:#fff;white-space:nowrap">БЕСПРОВОДНАЯ ЗАРЯДКА</div><div style="position:absolute;left:0;top:86px;width:100%;text-align:center;font:900 46px Unb;color:#5fe0ff;white-space:nowrap">ВРЕДИТ БАТАРЕЕ?</div>', 110, 170, 860, 160);
  const hSt = put(camH, 'stampB', 'НЕ БАЙТ', 165, 300, 750); hSt.style.whiteSpace = 'nowrap'; hSt.style.fontSize = '104px';
  const hSrc = src(camH, 'APPLE SUPPORT', 'КЛАДИТЕ ПО ЦЕНТРУ ПОДСТАВКИ', 80, 520, 680);
  table(camH, 480, 1180, 580);
  const hPad = pad(camH, 'h', 560, 1070, 420);
  const hPh = phone(camH, 'h', 660, 630, 220, '#4a5fd8', false); hPh.id = 'hph';
  const hHeat = [0, 1].map(k => heat(camH, 680 + k * 140, 560, 110));
  const hTh = thermo(camH, 'h', 950, 640, 80, 0.75);
  const hWl = small(chip(camH, 'nb-chip chipL', 'БЕСПРОВОДКА', 60, 560, 40)), hHt = small(chip(camH, 'nb-chip r chipL r', 'ЛИШНЕЕ ТЕПЛО', 60, 660, 40));
  const hX = put(camH, 'xbig', '', 50, 585, 420); hX.style.height = '24px'; hX.style.transformOrigin = '0 50%';
  const hChk = put(camH, 'check', '✓', 880, 860);
  const hCen = small(chip(camH, 'nb-chip g chipL g', 'ПО ЦЕНТРУ', 580, 1250, 40));
  const hM = mascot(camH, 'hm', 40, 760, 400);
  const hNext = small(chip(camH, 'nb-chip chipL', 'МИФ №4', 600, 420, 44));
  const hMag = put(camH, 'magn', magnetSVG('h'), 860, 380, 130, 130);
  const hCase = small(chip(camH, 'nb-chip w chipL w', 'МАГНИТНЫЙ ЧЕХОЛ', 300, 510, 40));
  const hQm = put(camH, 'qm', '?', 470, 640); hQm.style.fontSize = '150px';
  const hFx = put(camH, 'fx', '', 0, 0, 1080, 1920);

  mascotLife(); mascotTalk();
  // phones blink
  $$('.tph .keye').forEach((e, i) => { tw(e, 0, 0.001, { sy: [1, 1] }); if (e.closest('#A2')) return; const P = TOTAL / 9 + hash(i) * 1.3, ph = hash(i * 2.3) * P; idle(e, t => { if (t < 0.6 || t > TOTAL - 0.8) return {}; const u = (t + ph) % P; return u < 0.15 ? { sy: -0.9 * Math.sin(Math.PI * u / 0.15) } : {}; }); });

  // ---------- cuts, camera, parallax, grade ----------
  const cut = k => L(k).t0 - 0.12;
  const tB = cut('h2'), tC = cut('f1'), tD = cut('e1'), tE = cut('w1'), tF = cut('w2'), tG = cut('j1'), tH = L('v1').t0 - 0.02, tLoop = TOTAL - 0.5;
  const CUTS = [0, tB, tC, tD, tE, tF, tG, tH], IDS = ['#A', '#B', '#C', '#D', '#E', '#F', '#G', '#H'];
  sceneCuts(IDS, CUTS);
  IDS.forEach((s, i) => { if (s === '#B') return; const t0 = CUTS[i] + (i ? 0.25 : 0.5), t1 = i < IDS.length - 1 ? CUTS[i + 1] + 0.3 : TOTAL; tw(s + ' > .cam', t0, t1 - t0, { s: [1, 1.06] }, 'lin'); });
  tw('#A2 > .cam', 0, 0.001, { s: [1, 1] });
  IDS.forEach((s, i) => { if (i) handheld(s + ' > .cam', 6, i * 1.7); });
  const camX = t => { let x = 0; CUTS.forEach((c, i) => { if (i) x += 220 * easeIO((t - c + 0.35) / 0.7); }); x -= 1540 * easeIO((t - tLoop) / 0.6); return x; };
  const step = (pts, t) => { let v = pts[0][1], pv = v, tc = 0; for (const [tt, o] of pts) if (t >= tt) { pv = v; v = o; tc = tt; } return pv + (v - pv) * clamp((t - tc + 0.25) / 0.5); };
  const CLOSE = [[0, 0], [tC, 1], [tD, 0], [tE, 1], [tF, 1.6], [tG, 0], [tH, 0]];   // 1 = close-up (room falls away), 1.6 = top view
  custom(t => {
    const x = camX(t), cl = step(CLOSE, t);
    $('#far').style.transform = `translate(${(-x * 0.06).toFixed(1)}px,${(-120 * cl).toFixed(1)}px) scale(${(1 + 0.12 * cl).toFixed(3)})`;
    $('#mid').style.transform = `translate(${(-x * 0.25).toFixed(1)}px,${(6 * Math.sin(W2 * 4 * t) + 950 * cl).toFixed(1)}px)`;
    $('#floor').style.transform = `translate(${(-x * 0.5 % 230).toFixed(1)}px,${(-1100 * Math.max(0, cl - 1) / 0.6 + 420 * Math.min(cl, 1)).toFixed(1)}px)`;
  });
  grade(0, 'rgba(95,224,255,.10)'); grade(tB, 'rgba(255,200,120,.10)'); grade(tC, 'rgba(95,224,255,.16)'); grade(tD, 'rgba(255,255,255,.06)');
  grade(tE, 'rgba(255,80,60,.20)'); grade(tF, 'rgba(255,120,60,.16)'); grade(tG, 'rgba(60,80,255,.22)'); grade(tH, 'rgba(95,224,255,.12)'); grade(tLoop + 0.3, 'rgba(95,224,255,.10)');
  $$('.mm').forEach((m, i) => { if (!m.closest('#A2')) idle(m, t => ({ y: 6 * Math.sin(W2 * 16 * t + i), r: 1.4 * Math.sin(W2 * 8 * t + i) })); });
  const drive = (G, fn, t0, t1) => custom(t => { if (t < t0 || t > t1) return; const v = clamp(fn(t)); G.f.style.transform = `scaleX(${v.toFixed(4)})`; G.tx.textContent = Math.round(v * 100) + '%';
    G.f.style.background = v < 0.2 ? 'linear-gradient(90deg,#ff3b5c,#ff7a90)' : 'linear-gradient(90deg,#3dff8a,#b8ff3d)'; });

  // ================= A: «Миф номер три: беспроводная зарядка вредит батарее?» =================
  tw('#A', 0, 0.5, { s: [1.13, 1] }, 'out5'); sfx('impact', 0.02); sfx('zap', 0.05, 0.3);
  [A, A2].forEach(o => { pface(o.ph, 0, 'happy'); mascotPose(o.m, 0, 'pointL', 0.001); });
  padWaves(A.p0, -1, tB + 0.6); tw(q1(A.p0, '.wpwave'), 0, 0.001, { o: [1, 1] });
  idle(q1(A2.p0, '.wpwave'), () => ({})); tw(q1(A2.p0, '.wpwave'), 0, 0.001, { o: [1, 1] });
  drive(A.G, t => 0.35 + 0.3 * clamp(t / 3.4), 0, tB + 0.5); A2.G.tx.textContent = '35%'; A2.G.f.style.transform = 'scaleX(0.35)';
  idle(A.ph, t => (t < tB + 0.5 ? { y: -6 * Math.abs(Math.sin(t * 4)) } : {}));
  A.hw.forEach((h, k) => rise(h, W('hook', 3) - 0.1, tB + 0.6, 0.9, 120, k * 0.3)); A2.hw.forEach(h => h.style.opacity = 0);
  hide(A.myth); tw(A2.myth, 0, 0.001, { o: [0, 0] });
  slideIn(A.myth, 0.2, 'left', 0.6, 400); sfx('whoosh', 0.2, 0.3);
  punch(A.t1, W('hook', 1), 0.08); sfx('pop', W('hook', 1), 0.3);
  punch(A.t2, W('hook', 3), 0.1); sfx('pop', W('hook', 3), 0.3);
  pface(A.ph, W('hook', 3), 'hot'); mascotPose(A.m, W('hook', 3), 'think'); focus('#A > .cam', W('hook', 3), 330, 800, 1.1, 0.4);

  // ================= B: «Один телефон три часа на подставке, другой — на проводе.» (scale: camera pulls back) =================
  morphCut('#A', '#B', tB, A.ph, bPL, 0.6, 0);
  tw('#B > .cam', tB - 0.1, 1.3, { s: [1.4, 1.0] }, 'inOut'); tw('#B > .cam', tB + 1.2, tC - tB - 0.9, { s: [1.0, 1.05] }, 'lin');
  hide([bChL, bChR, bNum, bSw]); tw($$('.cabp', bCab), 0, 0.001, { dash: [100, 100] });
  padWaves(bPad, W('h2', 5));
  mascotPose(bM, tB + 0.1, 'pointL');
  jump(bPL, W('h2', 0), 50, 0.4); pface(bPL, W('h2', 0), 'happy');
  popIn(bNum, W('h2', 2) - 0.05, 0.4); sfx('ding', W('h2', 2), 0.4);
  tw(bSw, W('h2', 2) - 0.1, 0.4, { o: [0, 1], y: [-80, 0] }, 'back'); tw(q1(bSw, '.swhand'), W('h2', 2), 2.4, { r: [0, 1080] }, 'inOut'); for (let k = 0; k < 6; k++) sfx('tick', W('h2', 3) + k * 0.25, 0.3);
  slideIn(bChL, W('h2', 5), 'left', 0.5, 300); sfx('whoosh', W('h2', 5), 0.3);
  mascotPose(bM, W('h2', 6), 'point'); jump(bPR, W('h2', 6), 50, 0.4); pface(bPR, W('h2', 6), 'happy');
  tw($$('.cabp', bCab), W('h2', 7), 0.5, { dash: [100, 0] }, 'out'); sfx('clink', W('h2', 8), 0.4);
  slideIn(bChR, W('h2', 8) - 0.1, 'right', 0.5, 300); sfx('whoosh', W('h2', 8) - 0.1, 0.3);
  drive(bGL, t => 0.3 + 0.5 * clamp((t - W('h2', 5)) / 2.2), tB - 0.4, tC + 0.6); drive(bGR, t => 0.3 + 0.5 * clamp((t - W('h2', 8)) / 1.2), tB - 0.4, tC + 0.6);
  focus('#B > .cam', W('h2', 3), 540, 420, 1.08, 0.5);

  // ================= C: «Как без провода? В подставке катушка, она гонит магнитное поле. Катушка в телефоне ловит его и делает ток. Но часть энергии уходит в тепло.» =================
  tCircle('#B', '#C', tC, 540, 1000);
  hide([cQ, cChB, cChT, cChF, cChI, cTint, cTh]); cHeat.forEach(h => h.style.opacity = 0); cBolts.forEach(b => hide(b));
  tw(q1(cCut, '.cpPhone'), 0, 0.001, { y: [-420, -420], o: [0, 0] });
  mascotPose(cM, tC + 0.1, 'shrug'); popIn(cQ, W('f1', 2) - 0.1, 0.4); idle(cQ, t => ({ r: 7 * Math.sin(t * 5) })); sfx('pop', W('f1', 2), 0.35);
  tw(cQ, W('f1', 4), 0.25, { o: [1, 0] }, 'lin');
  // «В подставке катушка»: the coil lights up
  mascotPose(cM, W('f1', 4), 'point');
  tw(q1(cCut, '.cpGlowB'), W('f1', 5) - 0.1, 0.4, { o: [0, 1] }, 'out'); punch(q1(cCut, '.cpCoilB'), W('f1', 5), 0.06); sfx('blip', W('f1', 5), 0.4);
  slideIn(cChB, W('f1', 5), 'right', 0.5, 300);
  // «гонит магнитное поле»: field loops draw on and pulse upward
  const tField = W('f1', 7);
  for (let k = 0; k < 6; k++) { const p = q1(cCut, '.cpField' + k); tw(p, tField + k * 0.06, 0.55, { dash: [100, 0] }, 'out');
    custom(t => { if (t < tField + 0.7 || t > tD + 0.5) return; p.style.strokeDashoffset = 0; p.style.opacity = (0.55 + 0.45 * Math.sin(t * 9 - k)).toFixed(2); }); }
  sfx('riser', tField, 0.3); slideIn(cChF, W('f1', 8), 'right', 0.5, 300);
  focus('#C > .cam', W('f1', 8), 540, 900, 1.1, 0.5);
  // «Катушка в телефоне ловит его»: the phone's back slides in on top
  const tPh = W('f2', 0) - 0.1;
  tw(q1(cCut, '.cpPhone'), tPh, 0.5, { y: [-420, 0], o: [0, 1] }, 'out'); sfx('whoosh', tPh, 0.35); sfx('thud', tPh + 0.45, 0.4);
  slideIn(cChT, W('f2', 2), 'left', 0.5, 300); mascotPose(cM, W('f2', 0), 'pointUp');
  tw(q1(cCut, '.cpGlowT'), W('f2', 3), 0.4, { o: [0, 1] }, 'out'); punch(q1(cCut, '.cpCoilT'), W('f2', 3), 0.06); sfx('blip', W('f2', 3), 0.4);
  // «и делает ток»: wire draws to the battery, bolts run, the battery fills
  tw(q1(cCut, '.cpWire'), W('f2', 6) - 0.1, 0.4, { dash: [100, 0] }, 'out'); sfx('zap', W('f2', 7), 0.4);
  slideIn(cChI, W('f2', 7), 'right', 0.5, 250);
  tw(q1(cCut, '.cpBat'), W('f2', 7), 2.2, { sx: [0.15, 0.85] }, 'inOut');
  cBolts.forEach((b, k) => { const t0 = W('f2', 7) + k * 0.25; tw(b, t0, 0.001, { o: [0, 1] }); custom(t => { if (t < t0 || t > tD + 0.4) return; const u = ((t - t0) % 0.75) / 0.75; b.style.transform = `translate(${(20 * u).toFixed(1)}px,${(-220 * u).toFixed(1)}px) scale(${(1 - 0.4 * u).toFixed(2)})`; b.style.opacity = (1 - u).toFixed(2); }); });
  mascotPose(cM, W('f2', 7), 'cheer');
  // «Но часть энергии уходит в тепло»: orange heat waves rise from the coils, the thermometer climbs, red tint
  const tHeat = W('f3', 1) - 0.05;
  cHeat.forEach((h, k) => rise(h, tHeat + k * 0.07, tD + 0.5, 0.9, 200, k * 0.13));
  tw(cTint, tHeat, 0.6, { o: [0, 0.8] }, 'lin'); popIn(cTh, tHeat, 0.4); tw(q1(cTh, '.thfill'), tHeat + 0.2, 1.2, { sy: [0.25, 0.7] }, 'out');
  sfx('riser2', tHeat, 0.3); mascotPose(cM, W('f3', 3), 'shock'); focus('#C > .cam', W('f3', 5), 540, 820, 1.12, 0.4);

  // ================= D: «В Уорикском университете это померили градусником. На проводе телефон не грелся выше двадцати семи градусов. На подставке — тридцать с половиной.» =================
  tWhip('#C', '#D', tD);
  hide([dUni, dSrc, dDL, dDR, dMag]);
  padWaves(dPad, tD);
  popIn(dUni, W('e1', 1), 0.5); sfx('pop', W('e1', 1), 0.35); idle(q1(dUni, '.uflag'), t => ({ sx: 1 + 0.08 * Math.sin(t * 6) }));
  slideIn(dSrc, W('e1', 3), 'left', 0.6, 500); sfx('whoosh', W('e1', 3), 0.3);
  mascotPose(dM, tD + 0.1, 'pointUp');
  tw(dMag, W('e1', 5) - 0.1, 0.45, { o: [0, 1], x: [-200, 0], y: [200, 0], r: [-30, 0] }, 'back'); mascotPose(dM, W('e1', 5), 'hold');
  idle(dMag, t => (t > W('e1', 5) + 0.3 ? { r: 5 * Math.sin(t * 4), x: 60 * Math.sin((t - W('e1', 5)) * 1.3) } : {}));
  tw(dSrc, W('e2', 0) - 0.1, 0.3, { o: [1, 0], y: [0, -60] }, 'in');
  // «На проводе … двадцати семи»
  punch(dPL, W('e2', 1), 0.07); mascotPose(dM, W('e2', 1), 'pointL'); pface(dPL, W('e2', 1), 'happy');
  popIn(dDL, W('e2', 3), 0.35);
  const tL = W('e2', 5), tR = W('e3', 1);
  tw(q1(dThL, '.thfill'), tL - 0.2, 1.0, { sy: [0.2, 0.5] }, 'out');
  custom(t => { if (t < tD || t > tE + 0.5) return; dDL.innerHTML = Math.round(20 + 7 * clamp((t - tL + 0.2) / 0.9)) + '°'; });
  punch(dDL, W('e2', 6) + 0.1, 0.14); sfx('ding', W('e2', 6) + 0.1, 0.4); focus('#D > .cam', W('e2', 6), 420, 800, 1.05, 0.5);
  // «На подставке — тридцать с половиной»
  punch(dPR, W('e3', 1), 0.07); mascotPose(dM, W('e3', 1), 'point'); pface(dPR, W('e3', 1), 'hot');
  popIn(dDR, W('e3', 1), 0.35);
  tw(q1(dThR, '.thfill'), tR, 1.0, { sy: [0.2, 0.72] }, 'out');
  custom(t => { if (t < tD || t > tE + 0.5) return; const v = 20 + 10.5 * clamp((t - tR) / (W('e3', 2) + 0.3 - tR)); dDR.textContent = (v >= 30.45 ? '30,5°' : Math.floor(v) + '°'); dDR.style.color = v >= 30.45 ? '#5fe0ff' : '#fff'; });
  punch(dDR, W('e3', 2) + 0.3, 0.16); sfx('ding', W('e3', 2) + 0.3, 0.5); sfx('buzz', W('e3', 2) + 0.35, 0.3);
  mascotPose(dM, W('e3', 2) + 0.2, 'shock'); focus('#D > .cam', W('e3', 2) + 0.2, 540, 820, 1.05, 0.5);

  // ================= E: «Ерунда? Но выше тридцати батарея уже стареет быстрее.» =================
  morphCut('#D', '#E', tE, dThR, eTh, 0.6, 0);
  const y30 = 330 + (14 + 306 * (1 - 0.62)) * (200 / 120);   // fill level 0.62 of the tube
  place(eLine, 120, y30 - 5); place(eL30, 330, y30 - 90);
  hide([eLine, eL30, eOld, eTint]); eWr.forEach(w => hide(w)); eHeat.forEach(h => h.style.opacity = 0);
  tw(q1(eTh, '.thfill'), 0, 0.001, { sy: [0.55, 0.55] });
  tw(q1(eBat, '.bfill'), 0, 0.001, { sx: [0.9, 0.9] }); tw(eHF, 0, 0.001, { sx: [1, 1] });
  mascotPose(eM, W('w1', 0), 'shrug'); sfx('pop', W('w1', 0), 0.3);
  // «выше тридцати»: the line slides in, the mercury climbs past it
  tw(eLine, W('w1', 2) - 0.1, 0.45, { o: [0, 1], sx: [0, 1] }, 'out'); eLine.style.transformOrigin = '0 50%'; slideIn(eL30, W('w1', 3) - 0.1, 'left', 0.45, 200); sfx('blip', W('w1', 3), 0.4);
  tw(q1(eTh, '.thfill'), W('w1', 3) + 0.1, 0.9, { sy: [0.55, 0.78] }, 'out'); tw(eTint, W('w1', 3) + 0.2, 0.6, { o: [0, 0.8] }, 'lin');
  mascotPose(eM, W('w1', 2), 'pointL'); focus('#E > .cam', W('w1', 3), 420, y30, 1.06, 0.4);
  // «батарея уже стареет быстрее»: the battery's health drains, wrinkles appear, heat waves
  punch(eBat, W('w1', 4), 0.06);
  eHeat.forEach((h, k) => rise(h, W('w1', 4) + k * 0.1, tF + 0.5, 0.9, 140, k * 0.2));
  tw(eHF, W('w1', 6) - 0.1, 1.0, { sx: [1, 0.55] }, 'in'); sfx('buzz', W('w1', 6), 0.4);
  tw(q1(eBat, '.bfill'), W('w1', 6), 0.9, { sx: [0.9, 0.6] }, 'out');
  custom(t => { if (t < tE || t > tF + 0.5) return; const p = clamp((t - W('w1', 6)) / 0.9); eHF.style.background = p > 0.5 ? 'linear-gradient(90deg,#ff8a3d,#ffd84d)' : 'linear-gradient(90deg,#3dff8a,#b8ff3d)'; });
  eWr.forEach((w, k) => tw(w, W('w1', 6) + k * 0.12, 0.3, { o: [0, 1], sx: [0.3, 1] }, 'back'));
  slideIn(eOld, W('w1', 7) - 0.1, 'down', 0.45, 200); sfx('whoosh', W('w1', 7), 0.3);
  mascotPose(eM, W('w1', 6), 'facepalm');

  // ================= F: «А положишь телефон криво — жара держится вдвое дольше.» (top view) =================
  tSlideUp('#E', '#F', tF);
  hide([fCr, fX2]); fBars.forEach(b => { hide([b.b, b.l]); tw(b.f, 0, 0.001, { sx: [0, 0] }); });
  tw(fPh, 0, 0.001, { o: [0, 0] });
  mascotPose(fM, tF + 0.1, 'think');
  // the phone drops in from above and lands crooked
  const tLand = W('w2', 2) + 0.1;
  tw(fPh, W('w2', 1) - 0.05, 0.001, { o: [0, 1] });
  tw(fPh, W('w2', 1) - 0.05, 0.45, { y: [-700, 0], r: [-40, 24], s: [1.25, 1] }, 'out'); sfx('whoosh', W('w2', 1), 0.35); sfx('thud', tLand, 0.5); shake(tLand, 0.2, 8);
  popIn(fCr, W('w2', 3), 0.4); sfx('buzz', W('w2', 3), 0.3); mascotPose(fM, W('w2', 3), 'pointL');
  idle(q1(fPad, '.tpCoil'), t => (t > W('w2', 3) && t < tG + 0.4 ? { s: 1 + 0.03 * Math.sin(t * 12) } : {}));
  // «жара держится»: the phone glows hot over the missed coil
  tw(q1(fPh, '.tphHeat'), W('w2', 4) - 0.05, 0.5, { o: [0, 1] }, 'out'); idle(q1(fPh, '.tphHeat'), t => (t > W('w2', 4) + 0.5 ? { s: 1 + 0.06 * Math.sin(t * 8) } : {}));
  focus('#F > .cam', W('w2', 4), 650, 640, 1.1, 0.4);
  // «вдвое дольше»: two time bars, crooked one runs twice as long
  fBars.forEach((b, i) => { slideIn([b.b, b.l], W('w2', 5) - 0.1 + i * 0.12, 'left', 0.45, 200); tw(b.f, W('w2', 5) + 0.15 + i * 0.12, i ? 1.0 : 0.5, { sx: [0, b.v] }, i ? 'inOut' : 'out'); });
  tw(q1(fClock, '.swhand'), W('w2', 5), 1.4, { r: [0, 720] }, 'inOut');
  popIn(fX2, W('w2', 6), 0.4); sfx('ding', W('w2', 6) + 0.05, 0.45); mascotPose(fM, W('w2', 6), 'shock');

  // ================= G: «Катушки ищут друг друга, как ты зарядку ночью.» (the joke, in the dark) =================
  tDrop('#F', '#G', tG);
  hide([gLamp, gHeart]); tw(gDark, 0, 0.001, { o: [1, 1] });
  mascotPose(gM, tG + 0.1, 'hold');
  // the coils look around (eyes left-right) while the phone hovers and drifts over the pad
  [gCB, gCT].forEach((c, k) => idle(q1(c, '.ccPup'), t => ({ x: 9 * Math.sin(t * 5 + k * 2) })));
  idle(gHolder, t => { if (t < tG || t > W('j1', 6) + 0.05) return {}; const u = t - tG; return { x: 170 * Math.sin(u * 2.4), y: 30 * Math.sin(u * 4.1), r: 8 * Math.sin(u * 2.4) }; });
  // flashlight beam sweeps from the mascot's hand
  idle(gBeam, t => ({ r: 32 * Math.sin((t - tG) * 2.2) }));
  // «как ты зарядку»: the mascot gropes with both arms
  for (let k = 0; k < 3; k++) { mascotPose(gM, W('j1', 4) + k * 0.25, k % 2 ? 'hold' : 'shock', 0.2); sfx('tick', W('j1', 4) + k * 0.25, 0.3); }
  // «ночью»: the lamp clicks on, the phone drops onto the pad, the coils meet, a heart
  const tMeet = W('j1', 6) + 0.05;
  tw(gHolder, tMeet, 0.35, { y: [0, 360] }, 'in'); sfx('thud', tMeet + 0.35, 0.5);
  tw(gDark, tMeet + 0.3, 0.3, { o: [1, 0.35] }, 'lin'); tw(gLamp, tMeet + 0.3, 0.3, { o: [0, 1] }, 'lin'); tw(gBeam, tMeet + 0.3, 0.2, { o: [1, 0] }, 'lin'); sfx('clink', tMeet + 0.3, 0.4);
  popIn(gHeart, tMeet + 0.45, 0.4); sfx('ding', tMeet + 0.45, 0.45); burst(gFx, 14, 540, 960, tMeet + 0.4, 260, 31, 'spark');
  tw(q1(gCB, '.ccMouth'), tMeet + 0.4, 0.3, { sy: [1, 1.6] }, 'back'); tw(q1(gCT, '.ccMouth'), tMeet + 0.4, 0.3, { sy: [1, 1.6] }, 'back');
  padWaves(gPad, tMeet + 0.4);
  mascotPose(gM, tMeet + 0.45, 'cheer'); focus('#G > .cam', tMeet + 0.4, 540, 1000, 1.12, 0.3);

  // ================= H: «Так что, вредит? Не байт. Но вредит не сама беспроводка, а лишнее тепло. Клади телефон ровно по центру. Следующий миф — магнитный чехол. А ты заряжаешь без провода?» =================
  tZoom('#G', '#H', tH);
  hide([hQ, hSt, hSrc, hWl, hHt, hX, hChk, hCen, hNext, hMag, hCase, hQm, hTh]); hHeat.forEach(h => h.style.opacity = 0);
  // the phone sits crooked on the pad until «по центру»
  tw(hPh, 0, 0.001, { x: [110, 110], r: [14, 14] });
  padWaves(hPad, tH);
  slideIn(hQ, W('v1', 0) - 0.05, 'left', 0.5, 500); sfx('whoosh', W('v1', 0), 0.35);
  mascotPose(hM, tH + 0.1, 'think'); mascotPose(hM, W('v1', 2), 'pointUp');
  const tSt = W('v1', 3) - 0.02;
  tw(hM, tSt - 0.42, 0.22, { y: [0, -90] }, 'out'); tw(hM, tSt - 0.2, 0.18, { y: [-90, 0] }, 'in'); mascotPose(hM, tSt - 0.45, 'pointUp', 0.25); mascotPose(hM, tSt - 0.18, 'point', 0.18);
  stamp(hSt, tSt, -7, 26); burst(hFx, 24, 540, 380, tSt + 0.05, 420, 61, 'conf', 140); sfx('ding', tSt + 0.2, 0.4);
  tw(hQ, tSt + 0.05, 0.12, { o: [1, 0] }, 'lin');
  mascotPose(hM, tSt + 0.4, 'cheer');
  // «не сама беспроводка, а лишнее тепло»
  const tV2 = W('v2', 4) - 0.1;
  slideIn(hWl, tV2, 'left', 0.45, 300); tw(hX, W('v2', 5), 0.25, { o: [0, 1], sx: [0, 1], r: [-4, -4] }, 'out'); sfx('slam', W('v2', 5) + 0.05, 0.4);
  slideIn(hHt, W('v2', 6) - 0.05, 'left', 0.45, 300); sfx('whoosh', W('v2', 6), 0.3);
  popIn(hTh, W('v2', 6), 0.4); hHeat.forEach((h, k) => rise(h, W('v2', 6) + k * 0.2, W('v3', 4) + 0.2, 0.9, 120, k * 0.4));
  pface(hPh, W('v2', 6), 'hot'); mascotPose(hM, W('v2', 2), 'shrug'); mascotPose(hM, W('v2', 6), 'point');
  punch(hTh, W('v2', 7), 0.12);
  // «Клади телефон ровно по центру»: the phone slides to the centre and straightens; the pad ring flashes; a check mark
  const tCen = W('v3', 2);
  tw([hWl, hHt, hX, hTh], W('v3', 0), 0.3, { o: [1, 0] }, 'lin');
  slideIn(hSrc, W('v3', 0), 'left', 0.55, 400); mascotPose(hM, W('v3', 0), 'point');
  tw(hPh, tCen - 0.1, 0.6, { x: [110, 0], r: [14, 0] }, 'out'); sfx('whoosh', tCen - 0.1, 0.3);
  tw(q1(hPad, '.wpring'), W('v3', 4), 0.4, { s: [1, 1.3] }, 'back'); ringAt(camH, 770, 1100, W('v3', 4), 260, '#7dff8a');
  popIn(hChk, W('v3', 4), 0.4); sfx('ding', W('v3', 4), 0.45); slideIn(hCen, W('v3', 4) - 0.05, 'down', 0.45, 150);
  pface(hPh, W('v3', 4), 'happy'); mascotPose(hM, W('v3', 4), 'cheer');
  // «Следующий миф — магнитный чехол»
  const tNx = W('next', 0) - 0.1;
  tw([hSt, hSrc, hChk, hCen], tNx, 0.3, { o: [1, 0] }, 'lin');
  slideIn(hNext, W('next', 0), 'right', 0.5, 400); sfx('whoosh', W('next', 0), 0.3);
  popIn(hMag, W('next', 2) - 0.05, 0.4); idle(hMag, t => (t > W('next', 2) ? { r: 8 * Math.sin(t * 6) } : {})); sfx('clink', W('next', 2), 0.4);
  slideIn(hCase, W('next', 2), 'left', 0.5, 300);
  mascotPose(hM, W('next', 0), 'pointUp');
  // «А ты заряжаешь без провода?»
  tw([hNext, hMag, hCase], W('ask', 0) - 0.1, 0.25, { o: [1, 0] }, 'lin');
  popIn(hQm, W('ask', 2), 0.4); idle(hQm, t => ({ r: 6 * Math.sin(t * 5) })); sfx('pop', W('ask', 2), 0.4);
  mascotPose(hM, W('ask', 0), 'wave');
  tw([hQm, hPh, hPad], tLoop + 0.02, 0.3, { o: [1, 0] }, 'in');
  loopTo('#A2', tLoop); tw(hM, tLoop + 0.3, 0.001, { o: [1, 0] }); tw($$('#H .mshd'), tLoop + 0.3, 0.001, { o: [1, 0] });
}, {});
