// 040 «Миф №2: 500 зарядок, быстрая против медленной. Кто кого?» — Байт или не байт, серия «Миф про телефон №2», чт 03.12.2026.
// Стиль: проверка мифа на глазах — ринг из одинаковых телефонов, 500 раундов «почти с нуля до ста»; маскот — рефери и рассказчик.
// Источники: тест HTX Studio (разбор BGR и Notebookcheck): iPhone 12 медленно −11,8%, быстро −12,3% (на 0,5% больше) после 500 циклов;
//   iQOO 7 на 120 Вт быстро −8,5% против −8,8% медленно. Battery University BU-409: ток падает к концу заряда. Apple Support 118431: жара
//   навсегда сокращает срок батареи.
// Свой мир: ночная боксёрская арена (фиолетовый зал, зрители с фонариками, прожекторы, канаты ринга, настил), золотой акцент.
// Планы: A средний (ринг: два телефона и рефери), B общий/масштаб (стол с шестью телефонами), C средний (большой телефон, 500 циклов),
//   D крупный (разрез батареи и пожарный шланг), E средний (шутка: кот и шланг), F крупный (кран внутри телефона), G средний (итог 500 раундов),
//   H крупный (андроид на 120 ватт), I средний (штамп, жара, следующий миф, вопрос).
// Склейки-превращения: телефон со стола → большой телефон (B→C), шланг → шланг у крана (E→F), быстрый айфон → андроид (G→H).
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
  const burst = (par, n, x, y, t, dist = 220, seed = 0, cls = 'spark', fall = 0, cols = ['#ffd23d', '#5fc8ff', '#ff8a3d', '#ff5f8a', '#7dff9a']) => {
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
  // phone character with a screen layer (._scr) for gauges
  const phone = (par, id, x, y, w, col = '#4a5fd8', sh = true) => {
    const h = w * 560 / 300, k = w / 300;
    if (sh) shadow(par, x + w / 2, y + h * 1.04, w * 0.8, Math.max(20, w * 0.14));
    const p = put(par, 'tph', talkPhoneSVG(id, col), x, y, w, h);
    p._scr = put(p, 'scr', '', 44 * k, 250 * k, 212 * k, 200 * k); p._k = k;
    return p; };
  const gauge = (p, w0 = 0.6) => { const k = p._k; const g = put(p._scr, 'gbar', '', 18 * k, 26 * k, 176 * k, 70 * k); const f = put(g, 'gfill', ''); tw(f, 0, 0.001, { sx: [w0, w0] });
    const tx = put(p._scr, 'gtxt', '', 0, 110 * k, 212 * k); tx.style.fontSize = Math.round(56 * k) + 'px'; return { g, f, tx }; };
  const pface = (p, t, kind) => {
    const P = { rest: [0, 0, 0, 0.12], shock: [-60, 60, -14, 0.8], happy: [-40, 40, -8, 0.5], sad: [10, -10, 8, 0.12], up: [-150, 150, -10, 0.7], guard: [-120, 120, -6, 0.3], tired: [20, -20, 10, 0.4] }[kind];
    const A = p._f || [0, 0, 0, 0.12];
    tw(q1(p, '.karmL'), t, 0.35, { r: [A[0], P[0]] }, 'back'); tw(q1(p, '.karmR'), t, 0.35, { r: [A[1], P[1]] }, 'back');
    tw(q1(p, '.kbrow'), t, 0.3, { y: [A[2], P[2]] }, 'out'); tw(q1(p, '.kmouth'), t, 0.3, { sy: [A[3], P[3]] }, 'out'); p._f = P; };
  const gloves = (p, col) => { const k = p._k;     const L1 = put(p, 'glv', boxingGloveSVG(p.id + 'gl', col), -90 * k, 330 * k, 130 * k, 111 * k), R1 = put(p, 'glv', boxingGloveSVG(p.id + 'gr', col), 260 * k, 330 * k, 130 * k, 111 * k);
    L1.style.transform = 'scaleX(-1)'; return [L1, R1]; };
  const bolt = (par, x, y, sz = 64, col = '#ffd23d') => put(par, 'bolt', `<svg viewBox="0 0 64 96" style="left:0;top:0;width:100%;height:100%;overflow:visible"><path d="M38 2 L6 54 L30 54 L22 94 L58 36 L34 36 Z" fill="${col}" stroke="#0a130d" stroke-width="7" stroke-linejoin="round"/></svg>`, x, y, sz, sz * 1.5);
  const arc = (el, t0, d, dx, dy, h = 220) => idle(el, t => { if (t >= t0 + d) return {}; const p = t < t0 ? 0 : (t - t0) / d, e = easeIO(p); return { x: dx * (1 - e), y: dy * (1 - e) - h * Math.sin(Math.PI * e), r: 18 * Math.sin(Math.PI * e) }; });
  const cable = (par, x0, y0, x1, y1, col = '#f4f6f8', sag = 80) => put(par, 'cab', `<svg viewBox="0 0 1080 1920" style="left:0;top:0;width:1080px;height:1920px;overflow:visible"><path d="M${x0} ${y0} C${x0} ${y0 + sag} ${x1} ${y1 + sag} ${x1} ${y1}" fill="none" stroke="#0a130d" stroke-width="24" stroke-linecap="round"/><path d="M${x0} ${y0} C${x0} ${y0 + sag} ${x1} ${y1 + sag} ${x1} ${y1}" fill="none" stroke="${col}" stroke-width="11" stroke-linecap="round"/></svg>`, 0, 0, 1080, 1920);

  // ---------- world ----------
  $('#far').innerHTML = arenaFarSVG(); $('#mid').innerHTML = ringMidSVG(); $('#floor').innerHTML = ringFloorSVG();
  dof('#far', 4); dof('#mid', 1.4);
  lookFX({ grain: 0.1, tint: 'transparent' });

  // ================= layouts =================
  // ----- A: medium: the ring. Fast phone (left, red gloves) vs slow phone (right, blue gloves), the mascot referees -----
  const buildA = (cam, s) => {
    const t1 = put(cam, 'lbl', 'БЫСТРАЯ <i>VS</i> МЕДЛЕННАЯ', 0, 168, 1080); t1.style.fontSize = '50px';
    const n = put(cam, 'big', '<i>500</i>', 0, 262, 1080); n.style.fontSize = '230px';
    const n2 = put(cam, 'lbl', 'РАУНДОВ', 0, 500, 1080); n2.style.fontSize = '64px';
    const pf = phone(cam, 'af' + s, 90, 690, 250, '#4a5fd8'), ps = phone(cam, 'as' + s, 720, 690, 250, '#4a5fd8');
    pf.id = 'apf' + s; ps.id = 'aps' + s;
    const gf = gloves(pf, '#ff3b5c'), gs = gloves(ps, '#4a7dff');
    const bf = put(pf._scr, 'ic', '', 0, 0), bs = put(ps._scr, 'ic', '', 0, 0);
    const Gf = gauge(pf, 0.25), Gs = gauge(ps, 0.25);
    const cf = chipC(cam, 'nb-chip r chipL r', 'БЫСТРАЯ', 215, 1195, 34), cs = chipC(cam, 'nb-chip w chipL w', 'МЕДЛЕННАЯ', 845, 1195, 34);
    [cf, cs].forEach(c => { c.style.height = '66px'; c.style.lineHeight = '60px'; c.style.padding = '0 26px'; });
    const m = mascot(cam, 'am' + s, 365, 860, 350);
    const myth = chip(cam, 'nb-chip chipL', 'МИФ №2', 40, 586, 46);
    const bolts = [0, 1, 2].map(k => bolt(cam, 60 + k * 10, 1240, 54));
    return { t1, n, n2, pf, ps, gf, gs, Gf, Gs, cf, cs, m, myth, bolts };
  };
  const A = buildA('#A .cam', ''), A2 = buildA('#A2 .cam', '2');
  const camA = $('#A .cam');
  const aQ = put(camA, 'qm', '?', 480, 590); aQ.style.fontSize = '130px';
  A2.bolts.forEach(b => b.style.opacity = 0);
  // bolts flowing along the fast phone's cable and a snail on the slow one
  const aCabF = cable(camA, 215, 1160, 30, 1330, '#ffd23d', 60), aCabS = cable(camA, 845, 1160, 1050, 1330, '#f4f6f8', 60);
  $('#A .cam').insertBefore(aCabF, $('#A .cam').firstChild); $('#A .cam').insertBefore(aCabS, $('#A .cam').firstChild);
  { const c2f = cable('#A2 .cam', 215, 1160, 30, 1330, '#ffd23d', 60), c2s = cable('#A2 .cam', 845, 1160, 1050, 1330, '#f4f6f8', 60); $('#A2 .cam').insertBefore(c2f, $('#A2 .cam').firstChild); $('#A2 .cam').insertBefore(c2s, $('#A2 .cam').firstChild); }
  const aSnail = put(camA, 'sn', snailSVG('as'), 930, 1250, 100, 72);
  const aSnail2 = put('#A2 .cam', 'sn', snailSVG('as2'), 930, 1250, 100, 72);

  // ----- B: general/scale: a long table with six identical phones, three fast on the left, three slow on the right -----
  const camB = $('#B .cam');
  const bTab = put(camB, 'table', '', 30, 880, 1020, 44);
  put(camB, 'table', '', 90, 920, 34, 300); put(camB, 'table', '', 956, 920, 34, 300);
  const bPh = [], bG = [];
  [70, 200, 330, 590, 720, 850].forEach((x, i) => { const p = phone(camB, 'b' + i, x, 640, 120, '#4a5fd8', false); shadow(camB, x + 60, 878, 100, 18); bPh.push(p); bG.push(gauge(p, 0.3)); });
  const bChF = chipC(camB, 'nb-chip r chipL r', 'БЫСТРО', 265, 520, 40), bChS = chipC(camB, 'nb-chip w chipL w', 'МЕДЛЕННО', 785, 520, 40);
  const bBolts = [0, 1, 2].map(k => bolt(camB, 110 + k * 130, 940, 50));
  const bSn = [0, 1, 2].map(k => put(camB, 'sn', snailSVG('bs' + k), 600 + k * 130, 950, 100, 72));
  const bM = mascot(camB, 'bm', 430, 1020, 240);
  const bSrc = put(camB, 'nb-panel', '<div style="position:absolute;left:30px;top:20px;font:800 34px JB;color:#fff;white-space:nowrap">ТЕСТ HTX STUDIO</div><div style="position:absolute;left:30px;top:72px;font:700 28px JB;color:#d7c9ff;white-space:nowrap">РАЗБОР BGR, NOTEBOOKCHECK</div>', 60, 200, 560, 130);

  // ----- C: medium: one big phone, its gauge runs 5% -> 100% again and again; the counter climbs to 500 -----
  const camC = $('#C .cam');
  const cPh = phone(camC, 'c', 90, 420, 330, '#4a5fd8'); cPh.id = 'cph';
  const cG = gauge(cPh, 0.05);
  const cCnt = put(camC, 'cnt', '<i>×</i>1', 430, 360, 520);
  const cLbl = put(camC, 'lbl', 'РАЗ ПОДРЯД', 430, 580, 520); cLbl.style.fontSize = '60px'; cLbl.style.textAlign = 'right';
  const cM = mascot(camC, 'cm', 560, 820, 360);
  const cSw = put(camC, 'sw', stopwatchSVG('c'), 790, 690, 150, 180);
  const cBolts = [0, 1, 2, 3].map(k => bolt(camC, 180 + k * 46, 1110, 44));

  // ----- D: close-up: battery cut-away, a fire hose blasts current in under pressure; it bulges and heats up -----
  const camD = $('#D .cam');
  const dTint = put(camD, 'redtint', '', 100, 480, 880, 640);
  const dBat = put(camD, 'bc', batteryCutSVG('d'), 110, 520, 860, 531); dBat.style.transformOrigin = '50% 50%';
  const dIons = []; for (let k = 0; k < 14; k++) dIons.push(put(camD, 'ion', ionSVG('di' + k, '#ffe14d'), 0, 0, 70, 77));
  const dHose = put(camD, 'hose', fireHoseSVG('d'), -300, 300, 620, 220); dHose.style.transformOrigin = '0 50%'; dHose.style.transform = 'rotate(18deg)';
  const dTh = put(camD, 'th', thermometerSVG('d'), 860, 230, 90, 300);
  const dM = mascot(camD, 'dm', 640, 980, 300);
  const dSw = []; for (let k = 0; k < 3; k++) dSw.push(put(camD, 'sweat', '', 300 + k * 220, 470, 26, 40));

  // ----- E: medium, the joke: feeding a cat from a fire hose -----
  const camE = $('#E .cam');
  shadow(camE, 790, 1120, 300, 50);
  const eCat = put(camE, 'cat', catSVG('e'), 600, 700, 370, 432); eCat.style.transformOrigin = '50% 100%';
  shadow(camE, 600, 1150, 300, 40);
  const eBowl = put(camE, 'dish', dishSVG('e', 'couscous', '#ff5f8a'), 470, 1010, 260, 156);
  const eM = mascot(camE, 'em', 0, 760, 380);
  const eHose = put(camE, 'hose', fireHoseSVG('e'), 200, 950, 500, 177);
  const eKib = []; for (let k = 0; k < 16; k++) eKib.push(put(camE, 'kib', '', 590, 1050));
  const eQ = put(camE, 'qm', '!', 880, 640); eQ.style.fontSize = '140px'; eQ.style.color = '#ff3b5c';

  // ----- F: close-up: the tap inside the phone. Wide open while the battery is empty, screwed down near full -----
  const camF = $('#F .cam');
  const fHose = put(camF, 'hose', fireHoseSVG('f'), -218, 718, 360, 128);
  const fBatW = put(camF, 'batw', batterySVG('f', '#7dff8a'), 252, 1012, 420, 196); fBatW.style.transform = 'rotate(-90deg)'; fBatW.style.transformOrigin = '50% 50%';
  const fValve = put(camF, 'valve', valveSVG('f'), 200, 632, 360, 320);
  const fPh = phone(camF, 'f', 50, 420, 250, '#4a5fd8'); fPh.id = 'fph';
  const fPct = put(camF, 'pct', '0%', 600, 1060); fPct.style.fontSize = '96px';
  const fSrc = put(camF, 'nb-panel', '<div style="position:absolute;left:30px;top:20px;font:800 34px JB;color:#fff;white-space:nowrap">BATTERY UNIVERSITY</div><div style="position:absolute;left:30px;top:72px;font:700 28px JB;color:#d7c9ff;white-space:nowrap">ТОК ПАДАЕТ К КОНЦУ ЗАРЯДА</div>', 360, 200, 600, 130);
  const fM = mascot(camF, 'fm', 650, 640, 320);
  const fLblO = chip(camF, 'nb-chip g chipL g', 'ОТКРЫТ', 560, 880, 38), fLblC = chip(camF, 'nb-chip w chipL w', 'ПРИКРУЧЕН', 560, 880, 38);

  // ----- G: medium: after 500 rounds. Capacity bars over both corners; the mascot with a magnifier -----
  const camG = $('#G .cam');
  const gBell = put(camG, 'bell', chimeBellSVG('g'), 430, 170, 220, 220);
  const gS = phone(camG, 'gs', 70, 760, 200, '#4a5fd8'), gF = phone(camG, 'gf', 810, 760, 200, '#4a5fd8'); gS.id = 'gsp'; gF.id = 'gfp';
  const gGs = gloves(gS, '#4a7dff'), gGf = gloves(gF, '#ff3b5c');
  const gChS = chipC(camG, 'nb-chip w chipL w', 'МЕДЛЕННЫЙ', 270, 420, 36), gChF = chipC(camG, 'nb-chip r chipL r', 'БЫСТРЫЙ', 810, 420, 36);
  const hb = (x, y, w, col) => { const b = put(camG, 'hbar', '', x, y, w); const f = put(b, 'hfill', ''); f.style.background = col; return { b, f }; };
  const gBs = hb(60, 520, 420, 'linear-gradient(90deg,#3dff8a,#b8ff3d)'), gBf = hb(600, 520, 420, 'linear-gradient(90deg,#3dff8a,#b8ff3d)');
  const gLs = put(camG, 'pct', '−12%', 150, 630); gLs.style.color = '#ff7a90';
  const gLf = put(camG, 'pct', '+0,5%', 700, 630); gLf.style.color = '#ffd23d';
  const gSliver = put(camG, 'sl', '', 960, 528, 0, 68); gSliver.style.cssText += ';background:#ff3b5c;border-radius:4px';
  const gM = mascot(camG, 'gm', 350, 830, 380);
  const gMag = put(camG, 'mag', magnifierSVG('g'), 820, 440, 220, 220);

  // ----- H: close-up: the Android phone on 120 W; loss columns: slow vs fast, fast lost even less -----
  const camH = $('#H .cam');
  const hPh = phone(camH, 'h', 80, 470, 320, '#2fae5a'); hPh.id = 'hph';
  const hGl = gloves(hPh, '#ffd23d');
  const h120 = chipC(camH, 'nb-chip chipL', '120 ВТ', 240, 360, 52);
  const hBolt = bolt(camH, 330, 330, 70);
  const hColS = put(camH, 'vbar', '', 560, 560, 150, 420), hColF = put(camH, 'vbar', '', 770, 560, 150, 420);
  hColS.style.background = 'linear-gradient(180deg,#ff7a90,#ff3b5c)'; hColF.style.background = 'linear-gradient(180deg,#ffe58a,#ffb32d)';
  const hLS = chipC(camH, 'nb-chip w chipL w', 'МЕДЛ.', 635, 1000, 32), hLF = chipC(camH, 'nb-chip r chipL r', 'БЫСТР.', 845, 1000, 32);
  const hHead = put(camH, 'lbl', 'ПОТЕРЯЛ', 520, 440, 440); hHead.style.fontSize = '56px';
  const hLess = chipC(camH, 'nb-chip g chipL g', 'ДАЖЕ МЕНЬШЕ', 740, 1110, 40);
  const hM = mascot(camH, 'hm', 300, 1010, 260);
  const hSrc = put(camH, 'nb-panel', '<div style="position:absolute;left:30px;top:20px;font:800 34px JB;color:#fff;white-space:nowrap">ТЕСТ HTX STUDIO</div><div style="position:absolute;left:30px;top:72px;font:700 28px JB;color:#d7c9ff;white-space:nowrap">500 ЦИКЛОВ</div>', 60, 190, 460, 130);

  // ----- I: medium: the verdict stamp, heat is the real enemy, next myth, the question -----
  const camI = $('#I .cam');
  const iQ = put(camI, 'nb-panel', '<div style="position:absolute;left:0;top:26px;width:100%;text-align:center;font:900 46px Unb;color:#fff;white-space:nowrap">БЫСТРАЯ ЗАРЯДКА</div><div style="position:absolute;left:0;top:86px;width:100%;text-align:center;font:900 46px Unb;color:#ffd23d;white-space:nowrap">УБИВАЕТ БАТАРЕЮ?</div>', 110, 170, 860, 160);
  const iSt = put(camI, 'stampB', 'БАЙТ', 240, 300);
  const iM = mascot(camI, 'im', 60, 720, 400);
  const iSun = put(camI, 'sun', sunSVG('i'), 700, 380, 260, 260);
  const iPh = phone(camI, 'i', 690, 640, 200, '#4a5fd8');
  const iTh = put(camI, 'th', thermometerSVG('i'), 900, 620, 70, 233);
  const iSweat = [0, 1].map(k => put(camI, 'sweat', '', 680 + k * 210, 700, 26, 40));
  const iHeat = chip(camI, 'nb-chip r chipL r', 'ЖАРА', 700, 1100, 44), iSpd = chip(camI, 'nb-chip chipL', 'СКОРОСТЬ', 300, 1100, 44);
  const iX = put(camI, 'xbig', '', 290, 1125, 320); iX.style.height = '30px';
  const iApple = put(camI, 'nb-panel', '<div style="position:absolute;left:30px;top:20px;font:800 32px JB;color:#fff;white-space:nowrap">APPLE SUPPORT</div><div style="position:absolute;left:30px;top:68px;font:700 26px JB;color:#d7c9ff;white-space:nowrap">ЖАРА СОКРАЩАЕТ СРОК БАТАРЕИ</div>', 60, 540, 600, 120);
  const iPad = put(camI, 'pad', wirelessPadSVG('i'), 600, 1010, 360, 153);
  const iNext = chip(camI, 'nb-chip chipL', 'МИФ №3', 640, 560, 44);
  const iQm = put(camI, 'qm', '?', 820, 760); iQm.style.fontSize = '160px';
  const iFx = put(camI, 'fx', '', 0, 0, 1080, 1920);

  mascotLife(); mascotTalk();
  // phones blink
  $$('.tph .keye').forEach((e, i) => { tw(e, 0, 0.001, { sy: [1, 1] }); if (e.closest('#A2')) return; const P = TOTAL / 9 + hash(i) * 1.3, ph = hash(i * 2.3) * P; idle(e, t => { if (t < 0.6 || t > TOTAL - 0.8) return {}; const u = (t + ph) % P; return u < 0.15 ? { sy: -0.9 * Math.sin(Math.PI * u / 0.15) } : {}; }); });

  // ---------- cuts, camera, parallax, grade ----------
  const cut = k => L(k).t0 - 0.12;
  const tB = cut('f1'), tC = cut('f2'), tD = cut('m1'), tE = cut('j1'), tF = cut('m2'), tG = cut('r1'), tH = cut('r4'), tI = cut('v1'), tLoop = TOTAL - 0.5;
  const CUTS = [0, tB, tC, tD, tE, tF, tG, tH, tI], IDS = ['#A', '#B', '#C', '#D', '#E', '#F', '#G', '#H', '#I'];
  sceneCuts(IDS, CUTS);
  IDS.forEach((s, i) => { if (s === '#B') return; const t0 = CUTS[i] + (i ? 0.25 : 0.5), t1 = i < IDS.length - 1 ? CUTS[i + 1] + 0.3 : TOTAL; tw(s + ' > .cam', t0, t1 - t0, { s: [1, 1.06] }, 'lin'); });
  tw('#A2 > .cam', 0, 0.001, { s: [1, 1] });
  IDS.forEach((s, i) => { if (i) handheld(s + ' > .cam', 6, i * 1.7); });
  const camX = t => { let x = 0; CUTS.forEach((c, i) => { if (i) x += 220 * easeIO((t - c + 0.35) / 0.7); }); x -= 1760 * easeIO((t - tLoop) / 0.6); return x; };
  // close-ups (C? no: D, F, H) push the ropes and floor down/away; the scale shot B raises the camera over the table
  const step = (pts, t) => { let v = pts[0][1], pv = v, tc = 0; for (const [tt, o] of pts) if (t >= tt) { pv = v; v = o; tc = tt; } return pv + (v - pv) * clamp((t - tc + 0.25) / 0.5); };
  const CLOSE = [[0, 0], [tD, 1], [tE, 0], [tF, 1], [tG, 0], [tH, 1], [tI, 0]];
  custom(t => {
    const x = camX(t), cl = step(CLOSE, t);
    $('#far').style.transform = `translate(${(-x * 0.06).toFixed(1)}px,${(-120 * cl).toFixed(1)}px) scale(${(1 + 0.12 * cl).toFixed(3)})`;
    $('#mid').style.transform = `translate(${(-x * 0.25).toFixed(1)}px,${(6 * Math.sin(W2 * 4 * t) + 950 * cl).toFixed(1)}px)`;
    $('#floor').style.transform = `translate(${(-x * 0.5 % 200).toFixed(1)}px,${(420 * cl).toFixed(1)}px)`;
  });
  grade(0, 'rgba(255,210,61,.10)'); grade(tB, 'rgba(120,90,255,.12)'); grade(tC, 'rgba(95,200,255,.12)'); grade(tD, 'rgba(255,80,60,.20)'); grade(tE, 'rgba(255,150,60,.22)');
  grade(tF, 'rgba(95,200,255,.16)'); grade(tG, 'rgba(255,210,61,.12)'); grade(tH, 'rgba(120,255,150,.14)'); grade(tI, 'rgba(255,59,92,.14)'); grade(tLoop + 0.3, 'rgba(255,210,61,.10)');
  $$('.mm').forEach((m, i) => { if (!m.closest('#A2')) idle(m, t => ({ y: 6 * Math.sin(W2 * 16 * t + i), r: 1.4 * Math.sin(W2 * 8 * t + i) })); });
  // gauge text helper: a bar fill driven by a function of t
  const drive = (G, fn, t0, t1) => custom(t => { if (t < t0 || t > t1) return; const v = clamp(fn(t)); G.f.style.transform = `scaleX(${v.toFixed(4)})`; G.tx.textContent = Math.round(v * 100) + '%';
    G.f.style.background = v < 0.2 ? 'linear-gradient(90deg,#ff3b5c,#ff7a90)' : 'linear-gradient(90deg,#3dff8a,#b8ff3d)'; });

  // ================= A: «Быстрая зарядка против медленной. Пятьсот раундов. Чья батарея сдохнет первой?» =================
  tw('#A', 0, 0.5, { s: [1.13, 1] }, 'out5'); sfx('impact', 0.02); sfx('boom', 0.0, 0.4);
  [A, A2].forEach(o => { pface(o.pf, 0, 'guard'); pface(o.ps, 0, 'guard'); mascotPose(o.m, 0, 'point', 0.001); });
  // boxers bounce from frame 0 (fast one bounces quicker); gauges already charging
  idle(A.pf, t => (t < tB + 0.5 ? { y: -14 * Math.abs(Math.sin(t * 7)) } : {})); idle(A.ps, t => (t < tB + 0.5 ? { y: -10 * Math.abs(Math.sin(t * 3.5)) } : {}));
  A.gf.concat(A.gs).forEach((g, k) => idle(g, t => (t < tB + 0.5 ? { y: 10 * Math.sin(t * 9 + k), r: 8 * Math.sin(t * 6 + k) } : {})));
  drive(A.Gf, t => 0.25 + 0.6 * clamp(t / 2.6), 0, tB + 0.5); drive(A.Gs, t => 0.25 + 0.12 * clamp(t / 4), 0, tB + 0.5);
  A2.Gf.tx.textContent = '25%'; A2.Gs.tx.textContent = '25%'; A2.Gf.f.style.transform = 'scaleX(0.25)'; A2.Gs.f.style.transform = 'scaleX(0.25)';
  A.bolts.forEach((b, k) => { const P = 0.6, ph = k * 0.2; custom(t => { if (t > tB + 0.5) return; const u = ((t + ph) % P) / P; b.style.transform = `translate(${(-30 * u).toFixed(1)}px,${(-180 * u).toFixed(1)}px) scale(${(1 - 0.4 * u).toFixed(2)})`; b.style.opacity = (1 - u).toFixed(2); }); });
  idle(aSnail, t => ({ x: -8 * t }));
  punch(A.t1, W('hook', 0), 0.1); sfx('pop', W('hook', 0), 0.4);
  hide(A.myth); tw(A2.myth, 0, 0.001, { o: [0, 0] });
  slideIn(A.myth, 0.25, 'left', 0.6, 400); sfx('whoosh', 0.25, 0.3);
  punch(A.pf, W('hook', 0), 0.08); punch(A.ps, W('hook', 3), 0.08);
  mascotPose(A.m, W('hook', 3), 'pointL');
  punch(A.n, W('hook', 4), 0.16); sfx('ding', W('hook', 4), 0.4); focus('#A > .cam', W('hook', 4), 540, 380, 1.1, 0.35);
  mascotPose(A.m, W('hook', 4), 'pointUp');
  // «Чья батарея сдохнет первой?»: the referee shrugs, both gauges flash red, a question mark
  mascotPose(A.m, W('h2', 0), 'shrug');
  pface(A.pf, W('h2', 2), 'shock'); pface(A.ps, W('h2', 2), 'shock');
  hide(aQ); popIn(aQ, W('h2', 2), 0.4); sfx('pop', W('h2', 2), 0.4); idle(aQ, t => ({ r: 7 * Math.sin(t * 5) }));
  custom(t => { if (t < W('h2', 2) || t > tB + 0.5) return; const on = Math.floor((t - W('h2', 2)) * 6) % 2 === 0; [A.Gf, A.Gs].forEach(G => { G.g.style.borderColor = on ? '#ff3b5c' : '#0a130d'; }); });
  mascotPose(A.m, W('h2', 3), 'think');

  // ================= B: «Взяли одинаковые айфоны: одни заряжали быстро, другие медленно.» (scale: camera pulls back over the table) =================
  tZoom('#A', '#B', tB);
  tw('#B > .cam', tB - 0.1, 1.4, { s: [1.55, 1.0] }, 'inOut'); tw('#B > .cam', tB + 1.3, tC - tB - 1.0, { s: [1.0, 1.05] }, 'lin');
  hide(bChF); hide(bChS); hide(bSrc); bBolts.forEach(b => hide(b)); bSn.forEach(s => hide(s));
  bPh.forEach((p, i) => { tw(p, tB + 0.2 + i * 0.07, 0.4, { y: [-120, 0], o: [0, 1] }, 'back'); sfx('tick', tB + 0.2 + i * 0.07, 0.35); });
  slideIn(bSrc, W('f1', 1), 'left', 0.6, 500); sfx('whoosh', W('f1', 1), 0.3);
  mascotPose(bM, W('f1', 0), 'pointUp'); mascotPose(bM, W('f1', 3), 'pointL'); mascotPose(bM, W('f1', 6), 'point');
  slideIn(bChF, W('f1', 4), 'left', 0.5, 300); sfx('whoosh', W('f1', 4), 0.3);
  bBolts.forEach((b, k) => { tw(b, W('f1', 4) + k * 0.08, 0.3, { o: [0, 1], s: [0.3, 1] }, 'back'); sfx('zap', W('f1', 4) + k * 0.08, 0.25); idle(b, t => (t > W('f1', 4) ? { y: -8 * Math.abs(Math.sin(t * 10 + k)) } : {})); });
  slideIn(bChS, W('f1', 6), 'right', 0.5, 300); sfx('whoosh', W('f1', 6), 0.3);
  bSn.forEach((s, k) => { tw(s, W('f1', 6) + k * 0.08, 0.35, { o: [0, 1], y: [40, 0] }, 'back'); idle(s, t => (t > W('f1', 6) ? { x: -12 * (t - W('f1', 6)) } : {})); });
  bG.forEach((G, i) => { const fast = i < 3, t0 = i < 3 ? W('f1', 4) : W('f1', 6); drive(G, t => 0.3 + (t < t0 ? 0 : (fast ? 0.6 : 0.15) * clamp((t - t0) / 1.4)), tB - 0.4, tC + 0.6); });
  focus('#B > .cam', W('f1', 6), 600, 760, 1.06, 0.4);

  // ================= C: «Почти с нуля до ста — пятьсот раз подряд.» =================
  morphCut('#B', '#C', tC, bPh[0], cPh, 0.6, 0);
  hide(cLbl); cBolts.forEach(b => hide(b));
  const tFast = W('f2', 4) - 0.1, tEndC = tD + 0.4;
  // one slow full cycle 5% -> 100% on «почти с нуля до ста», then ever faster cycles on «пятьсот раз подряд»
  drive(cG, t => { if (t < tC + 0.2) return 0.05; if (t < tFast) return 0.05 + 0.95 * easeIO((t - tC - 0.2) / (tFast - tC - 0.25));
    const u = t - tFast, f = 1.6 + 5 * u; const ph = (u * f) % 1; return ph < 0.5 ? 1 - 1.9 * ph : 0.05 + 1.9 * (ph - 0.5); }, tC - 0.5, tEndC);
  custom(t => { if (t < tC - 0.4 || t > tEndC) return; const n = t < tFast ? 1 : Math.min(500, Math.round(1 + 499 * Math.pow(clamp((t - tFast) / (W('f2', 6) + 0.2 - tFast)), 1.6))); cCnt.innerHTML = '<i>×</i>' + n; });
  for (let k = 0; k < 8; k++) sfx('tick', tFast + k * 0.12, 0.3);
  punch(cCnt, W('f2', 4), 0.12); punch(cCnt, W('f2', 6) + 0.2, 0.18); sfx('ding', W('f2', 6) + 0.2, 0.45);
  slideIn(cLbl, W('f2', 5), 'right', 0.45, 300);
  mascotPose(cM, tC + 0.2, 'pointL'); mascotPose(cM, W('f2', 4), 'shock'); mascotPose(cM, W('f2', 6), 'facepalm');
  tw(q1(cSw, '.swhand'), tFast, 1.2, { r: [0, 1440] }, 'in');
  pface(cPh, tC + 0.3, 'happy'); pface(cPh, tFast + 0.3, 'tired');
  idle(cPh, t => (t > tFast && t < tEndC ? { r: 2.5 * Math.sin(t * 18) } : {}));
  cBolts.forEach((b, k) => { tw(b, tC + 0.3 + k * 0.08, 0.3, { o: [0, 1] }, 'lin'); idle(b, t => (t > tC ? { y: -60 * (((t * 2 + k * 0.25) % 1)), s: 1 - 0.3 * (((t * 2 + k * 0.25) % 1)) } : {})); });
  focus('#C > .cam', W('f2', 6), 600, 560, 1.08, 0.4);

  // ================= D: «Быструю боятся: будто ток льют в батарею под напором.» =================
  tWhip('#C', '#D', tD);
  hide(dTint); dSw.forEach(s => hide(s));
  tw(q1(dHose, '.fhjet'), 0, 0.001, { sx: [0, 0], o: [0, 0] });
  dIons.forEach(i => hide(i));
  mascotPose(dM, tD + 0.15, 'think');
  // the hose swings in and opens on «льют»
  tw(dHose, tD + 0.1, 0.5, { x: [-300, 0] }, 'out'); sfx('whoosh', tD + 0.1, 0.3);
  const tPour = W('m1', 4) - 0.05;
  tw(q1(dHose, '.fhjet'), tPour, 0.25, { sx: [0, 0.6], o: [0, 1] }, 'out'); sfx('boom', tPour, 0.4); sfx('riser', tPour, 0.3);
  tw(q1(dHose, '.fhgauge'), tPour, 0.4, { r: [0, 110] }, 'back'); idle(q1(dHose, '.fhbody'), t => (t > tPour ? { sy: 1 + 0.06 * Math.sin(t * 30) } : {}));
  dIons.forEach((ion, k) => { const P = 0.7, t0 = tPour + k * 0.09; tw(ion, t0, 0.001, { o: [0, 1] });
    custom(t => { if (t < t0 || t > tE + 0.5) return; const u = ((t - t0) % P) / P, x0 = 230, y0 = 470, x1 = 300 + 520 * hash(k * 1.3), y1 = 640 + 300 * hash(k * 2.7);
      ion.style.transform = `translate(${(x0 + (x1 - x0) * u).toFixed(1)}px,${(y0 + (y1 - y0) * u).toFixed(1)}px) rotate(${(u * 200).toFixed(0)}deg)`; ion.style.opacity = u < 0.9 ? 1 : 0; }); });
  // «под напором»: the battery bulges, tints red, heats up and sweats
  const tPress = W('m1', 8);
  tw(dBat, tPress - 0.1, 0.4, { sx: [1, 1.06], sy: [1, 1.1] }, 'back'); idle(dBat, t => (t > tPress + 0.3 ? { s: 1 + 0.015 * Math.sin(t * 22) } : {}));
  tw(dTint, tPress - 0.1, 0.5, { o: [0, 1] }, 'lin'); tw(q1(dTh, '.thfill'), tD, 0.001, { sy: [0.25, 0.25] }); tw(q1(dTh, '.thfill'), tPress - 0.2, 0.9, { sy: [0.25, 0.95] }, 'out');
  dSw.forEach((s, k) => { tw(s, tPress + 0.1 + k * 0.1, 0.25, { o: [0, 1] }, 'lin'); tw(s, tPress + 0.1 + k * 0.1, 0.9, { y: [0, 120] }, 'in'); });
  sfx('buzz', tPress, 0.4); shake(tPress, 0.25, 8);
  mascotPose(dM, W('m1', 4), 'shock'); focus('#D > .cam', tPress, 540, 780, 1.12, 0.4);

  // ================= E: «Как кормить кота из пожарного шланга.» =================
  tDrop('#D', '#E', tE);
  eKib.forEach(k => hide(k)); hide(eQ); tw(q1(eHose, '.fhjet'), 0, 0.001, { sx: [0, 0], o: [0, 0] });
  mascotPose(eM, tE + 0.1, 'hold');
  tw(q1(eCat, '.cpup'), W('j1', 1), 0.3, { x: [0, -8] }, 'out'); tw(q1(eCat, '.chead'), W('j1', 1), 0.4, { r: [0, -8] }, 'back');
  idle(q1(eCat, '.ctail'), t => ({ r: 10 * Math.sin(t * 3) }));
  const tBlast = W('j1', 4) + 0.05;
  tw(q1(eHose, '.fhjet'), tBlast, 0.2, { sx: [0, 0.42], o: [0, 1] }, 'out'); sfx('boom', tBlast, 0.6); sfx('whoosh', tBlast, 0.5); shake(tBlast + 0.05, 0.4, 16);
  tw(eHose, tBlast, 0.15, { x: [0, -40], r: [0, -6] }, 'out'); tw(eHose, tBlast + 0.15, 0.4, { x: [-40, 0], r: [-6, 0] }, 'back');
  tw(eM, tBlast, 0.15, { x: [0, -40] }, 'out'); tw(eM, tBlast + 0.15, 0.4, { x: [-40, 0] }, 'back');
  eKib.forEach((k, i) => { const a = -Math.PI / 2 + (i / 15 - 0.2) * 2.2, d = 260 + 200 * hash(i * 3.1); tw(k, tBlast, 0.001, { o: [0, 1] });
    tw(k, tBlast, 0.9, { x: [0, Math.cos(a) * d + 150], y: [0, Math.sin(a) * d + 300], r: [0, 400 * hash(i)] }, 'lin'); tw(k, tBlast + 0.75, 0.2, { o: [1, 0] }, 'lin'); });
  tw(eBowl, tBlast, 0.35, { x: [0, 120], r: [0, 25] }, 'out');
  tw(eCat, tBlast + 0.05, 0.35, { x: [0, 150], r: [0, 14], sx: [1, 0.85] }, 'out');
  tw(q1(eCat, '.cearL'), tBlast, 0.3, { r: [0, -40] }, 'back'); tw(q1(eCat, '.cearR'), tBlast, 0.3, { r: [0, 40] }, 'back');
  tw(q1(eCat, '.ceye'), tBlast, 0.2, { sy: [1, 0.4] }, 'out'); tw(q1(eCat, '.cbrow'), tBlast, 0.3, { y: [0, 10] }, 'out'); tw(q1(eCat, '.cmouth'), tBlast, 0.3, { sy: [1, -1] }, 'back');
  idle(q1(eCat, '.ctail'), t => (t > tBlast ? { r: 28 * Math.sin((t - tBlast) * 16) } : {}));
  popIn(eQ, tBlast + 0.3, 0.4); idle(eQ, t => ({ r: 8 * Math.sin(t * 6) })); sfx('buzz', tBlast + 0.35, 0.4);
  mascotPose(eM, tBlast + 0.45, 'shock');
  focus('#E > .cam', tBlast + 0.1, 600, 950, 1.1, 0.6);

  // ================= F: «Но кран у этого шланга держит сам телефон. Батарея пустая — кран открыт. Ближе к полной — телефон его прикручивает.» =================
  morphCut('#E', '#F', tF, eHose, fHose, 0.6, 0); { const c = $('#morph').lastChild; const j = c.querySelector('.fhjet'); if (j) j.style.opacity = 0; }
  hide(fSrc); hide(fLblO); hide(fLblC); hide(fPct); hide(q1(fValve, '.vdrip'));
  tw(q1(fValve, '.vstream'), 0, 0.001, { sx: [0, 0], o: [0, 0] });
  tw(q1(fBatW, '.bfill'), 0, 0.001, { sx: [0.02, 0.02] });
  mascotPose(fM, tF + 0.1, 'pointL');
  // «держит сам телефон»: the phone grabs the wheel
  pface(fPh, W('m2', 5), 'rest'); tw(q1(fPh, '.karmR'), W('m2', 5), 0.4, { r: [0, -95] }, 'back'); punch(fPh, W('m2', 6), 0.06); sfx('clink', W('m2', 6), 0.5);
  ringAt(camF, 380, 690, W('m2', 6), 160, '#ffd23d');
  focus('#F > .cam', W('m2', 6), 330, 700, 1.15, 0.5);
  // «Батарея пустая — кран открыт»: thick stream, the battery fills fast
  const tOpen = W('m3', 2) - 0.05, tClose = W('m3', 7);
  popIn(fPct, W('m3', 0), 0.35); tw(q1(fBatW, '.bfill'), W('m3', 0), 0.001, { sx: [0.02, 0.02] });
  tw(q1(fValve, '.vwheel'), tOpen - 0.15, 0.4, { r: [0, 200] }, 'out'); sfx('clink', tOpen - 0.1, 0.4);
  tw(q1(fValve, '.vstream'), tOpen, 0.3, { sx: [0.2, 1.4], o: [0, 1] }, 'out'); sfx('riser', tOpen, 0.3);
  slideIn(fLblO, W('m3', 3), 'right', 0.45, 300); sfx('blip', W('m3', 3), 0.35);
  // fill: fast to 80% while open, then crawls to 100% after the phone screws the tap down
  const fillAt = t => t < tOpen ? 0.02 : t < tClose ? 0.02 + 0.78 * easeIO((t - tOpen) / (tClose - tOpen + 0.1)) : 0.8 + 0.2 * clamp((t - tClose) / (tG - tClose + 0.2));
  custom(t => { if (t < tF || t > tG + 0.5) return; const v = fillAt(t); q1(fBatW, '.bfill').style.transform = `scaleX(${v.toFixed(4)})`; fPct.textContent = Math.round(v * 100) + '%'; });
  tw(fLblO, W('m3', 4), 0.3, { o: [1, 0] }, 'lin');
  mascotPose(fM, W('m3', 0), 'point'); mascotPose(fM, W('m3', 4), 'think');
  // «Ближе к полной — телефон его прикручивает»
  tw(q1(fPh, '.karmR'), tClose - 0.05, 0.5, { r: [-95, -60] }, 'inOut'); tw(fPh, tClose - 0.05, 0.5, { r: [0, 4] }, 'inOut');
  tw(q1(fValve, '.vwheel'), tClose - 0.05, 0.7, { r: [200, -160] }, 'inOut'); sfx('clink', tClose, 0.4); sfx('clink', tClose + 0.3, 0.3);
  tw(q1(fValve, '.vstream'), tClose, 0.6, { sx: [1.4, 0.25] }, 'inOut');
  slideIn(fLblC, tClose + 0.1, 'right', 0.45, 300); sfx('blip', tClose + 0.1, 0.35);
  slideIn(fSrc, W('m3', 5), 'right', 0.6, 500); sfx('whoosh', W('m3', 5), 0.3);
  pface(fPh, tClose + 0.4, 'happy'); mascotPose(fM, tClose + 0.2, 'cheer');
  focus('#F > .cam', tClose + 0.3, 460, 980, 1.12, 0.5);

  // ================= G: «Пятьсот зарядок позади. Медленный айфон потерял почти двенадцать процентов ёмкости. А быстрый? Всего на полпроцента больше.» =================
  tCircle('#F', '#G', tG, 540, 700);
  hide(gLs); hide(gLf); hide(gMag); tw(gSliver, 0, 0.001, { o: [0, 0] });
  pface(gS, 0, 'tired'); pface(gF, 0, 'tired');
  [gGs, gGf].forEach(gl => gl.forEach(g => tw(g, 0, 0.001, { y: [40, 40], r: [0, 0] })));
  tw(gBs.f, 0, 0.001, { sx: [1, 1] }); tw(gBf.f, 0, 0.001, { sx: [1, 1] });
  // the bell
  tw(q1(gBell, '.cbell2'), W('r1', 0), 0.6, { r: [-25, 0] }, 'elastic'); sfx('ding', W('r1', 0), 0.6); sfx('ding', W('r1', 1), 0.4);
  ['.cr1', '.cr2', '.cr3'].forEach((c, k) => { const e = q1(gBell, c); if (!e) return; tw(e, W('r1', 0) + k * 0.08, 0.5, { s: [0.6, 1.3], o: [1, 0] }, 'out'); });
  mascotPose(gM, W('r1', 0), 'pointUp');
  // «Медленный айфон потерял почти двенадцать процентов»
  punch(gS, W('r1', 3), 0.08); mascotPose(gM, W('r1', 3), 'pointL');
  tw(gBs.f, W('r1', 5), 0.7, { sx: [1, 0.882] }, 'out'); sfx('buzz', W('r1', 5) + 0.1, 0.35);
  popIn(gLs, W('r1', 6), 0.4); sfx('pop', W('r1', 6), 0.4); pface(gS, W('r1', 6), 'sad');
  focus('#G > .cam', W('r1', 6), 320, 620, 1.1, 0.6);
  // «А быстрый?»: drumroll, the mascot brings the magnifier
  mascotPose(gM, W('r2', 0), 'think'); for (let k = 0; k < 6; k++) sfx('tick', W('r2', 0) + k * 0.09, 0.35);
  tw(gMag, W('r2', 1) - 0.1, 0.45, { o: [0, 1], x: [-300, 0], y: [300, 0], r: [-30, 0] }, 'back'); sfx('whoosh', W('r2', 1) - 0.1, 0.3);
  idle(gMag, t => (t > W('r2', 1) + 0.3 ? { r: 4 * Math.sin(t * 4) } : {}));
  // «Всего на полпроцента больше»: the fast bar loses a hair more
  tw(gBf.f, W('r3', 0), 0.7, { sx: [1, 0.877] }, 'out');
  tw(gSliver, W('r3', 1), 0.001, { o: [0, 1] });
  custom(t => { if (t < W('r3', 1) || t > tH + 0.5) return; const p = clamp((t - W('r3', 1)) / 0.4); place(gSliver, 600 + 9 + 402 * 0.877 - 6 * p, 529, 2 + 14 * p, 66); });
  popIn(gLf, W('r3', 2), 0.4); sfx('ding', W('r3', 2) + 0.05, 0.45); pface(gF, W('r3', 2), 'happy'); jump(gF, W('r3', 3), 40, 0.4);
  mascotPose(gM, W('r3', 2), 'shock'); focus('#G > .cam', W('r3', 1), 760, 620, 1.12, 0.8);

  // ================= H: «А у андроида на сто двадцать ватт быстрый потерял даже меньше.» =================
  morphCut('#G', '#H', tH, gF, hPh, 0.6, 0);
  hide(h120); hide(hBolt); hide(hSrc); hide(hLess); hide(hHead); hide(hLS); hide(hLF);
  tw([hColS, hColF], 0, 0.001, { sy: [0, 0] });
  pface(hPh, tH + 0.3, 'guard');
  slideIn(hSrc, tH + 0.3, 'left', 0.6, 500); sfx('whoosh', tH + 0.3, 0.3);
  popIn(h120, W('r4', 3), 0.4); sfx('pop', W('r4', 3), 0.4);
  tw(hBolt, W('r4', 4), 0.3, { o: [0, 1], s: [0.3, 1], r: [-20, 0] }, 'back'); sfx('zap', W('r4', 4), 0.5); idle(hBolt, t => (t > W('r4', 4) ? { s: 1 + 0.06 * Math.sin(t * 20) } : {}));
  mascotPose(hM, tH + 0.2, 'pointUp');
  slideIn(hHead, W('r4', 6), 'right', 0.45, 300);
  slideIn([hLS, hLF], W('r4', 6), 'down', 0.45, 120);
  tw(hColS, W('r4', 6), 0.6, { sy: [0, 1] }, 'out'); tw(hColF, W('r4', 6) + 0.15, 0.6, { sy: [0, 0.966] }, 'out'); sfx('riser2', W('r4', 6), 0.3);
  slideIn(hLess, W('r4', 8) - 0.1, 'down', 0.45, 200); sfx('ding', W('r4', 8), 0.45);
  pface(hPh, W('r4', 8), 'up'); hGl.forEach((g, k) => tw(g, W('r4', 8), 0.35, { y: [0, -160], x: [0, k ? 40 : -40] }, 'back'));
  mascotPose(hM, W('r4', 8), 'cheer'); focus('#H > .cam', W('r4', 8), 600, 800, 1.06, 0.5);

  // ================= I: «Быстрая зарядка убивает батарею? Байт. Батарею старит жара, а не скорость. Следующий миф — беспроводная зарядка. А ты заряжаешь быстрой?» =================
  tSlideUp('#H', '#I', tI);
  hide(iQ); hide(iSt); hide(iSun); hide(iPh); hide($$('#I .shd')[1]); hide(iTh); iSweat.forEach(s => hide(s)); hide(iHeat); hide(iSpd); hide(iX); hide(iApple); hide(iPad); hide(iNext); hide(iQm);
  slideIn(iQ, W('v1', 0) - 0.05, 'left', 0.5, 500); sfx('whoosh', W('v1', 0), 0.35);
  mascotPose(iM, tI + 0.1, 'think'); mascotPose(iM, W('v1', 2), 'pointUp');
  const tSt = W('v1', 4) - 0.02;
  tw(iM, tSt - 0.42, 0.22, { y: [0, -90] }, 'out'); tw(iM, tSt - 0.2, 0.18, { y: [-90, 0] }, 'in'); mascotPose(iM, tSt - 0.45, 'pointUp', 0.25); mascotPose(iM, tSt - 0.18, 'point', 0.18);
  stamp(iSt, tSt, -7, 26); burst(iFx, 24, 540, 380, tSt + 0.05, 420, 61, 'conf', 140); sfx('ding', tSt + 0.2, 0.4);
  tw(iQ, tSt + 0.05, 0.12, { o: [1, 0] }, 'lin');
  mascotPose(iM, tSt + 0.4, 'cheer');
  // «Батарею старит жара»: the sun burns a sweating phone, the thermometer climbs
  tw([iPh, $$('#I .shd')[1]], W('v2', 0) - 0.1, 0.45, { o: [0, 1], y: [120, 0] }, 'back'); pface(iPh, W('v2', 0), 'sad');
  tw(iSun, W('v2', 2) - 0.15, 0.45, { o: [0, 1], y: [-200, 0] }, 'back'); idle(q1(iSun, '.sunrays'), t => ({ r: t * 30 })); sfx('riser2', W('v2', 2) - 0.2, 0.3);
  tw(iTh, W('v2', 2), 0.3, { o: [0, 1] }, 'lin'); tw(q1(iTh, '.thfill'), W('v2', 2), 0.001, { sy: [0.3, 0.3] }); tw(q1(iTh, '.thfill'), W('v2', 2) + 0.1, 0.8, { sy: [0.3, 0.95] }, 'out');
  iSweat.forEach((s, k) => { tw(s, W('v2', 2) + 0.3 + k * 0.15, 0.2, { o: [0, 1] }, 'lin'); tw(s, W('v2', 2) + 0.3 + k * 0.15, 0.9, { y: [0, 140] }, 'in'); });
  slideIn(iHeat, W('v2', 2), 'right', 0.45, 300); slideIn(iApple, W('v2', 2) + 0.2, 'left', 0.6, 400);
  mascotPose(iM, W('v2', 2), 'pointUp');
  slideIn(iSpd, W('v2', 5) - 0.15, 'left', 0.45, 300); iX.style.transformOrigin = '0 50%'; tw(iX, W('v2', 5) + 0.15, 0.25, { o: [0, 1], sx: [0, 1], r: [-6, -6] }, 'out'); sfx('slam', W('v2', 5) + 0.2, 0.5);
  mascotPose(iM, W('v2', 5), 'shrug');
  focus('#I > .cam', W('v2', 2), 600, 760, 1.04, 0.5);
  // «Следующий миф — беспроводная зарядка»: heat leaves, the pad rolls in, the phone hops onto it
  const tNx = W('next', 0) - 0.1;
  tw([iSun, iTh, iHeat, iSpd, iX, iApple], tNx, 0.3, { o: [1, 0] }, 'lin'); iSweat.forEach(s => tw(s, tNx, 0.2, { o: [1, 0] }, 'lin'));
  slideIn(iNext, W('next', 0), 'right', 0.5, 400); sfx('whoosh', W('next', 0), 0.3);
  slideIn(iPad, W('next', 2) - 0.2, 'right', 0.5, 400); sfx('whoosh', W('next', 2) - 0.2, 0.3);
  const tHop = W('next', 3) - 0.1;
  tw(iPh, tHop - 0.1, 0.001, { y: [0, 0] }); tw($$('#I .shd')[1], tHop, 0.2, { o: [1, 0] }, 'lin');
  tw(iPh, tHop, 0.25, { y: [0, -200] }, 'out'); tw(iPh, tHop + 0.25, 0.25, { y: [-200, -40] }, 'in'); sfx('thud', tHop + 0.5, 0.4); pface(iPh, tHop, 'happy');
  tw(q1(iPad, '.wpring'), tHop + 0.5, 0.4, { o: [0, 1], s: [0.6, 1] }, 'back'); idle(q1(iPad, '.wpwave'), t => (t > tHop + 0.5 ? { y: -20 * ((t * 1.5) % 1) } : {})); tw(q1(iPad, '.wpwave'), 0, 0.001, { o: [0, 0] }); tw(q1(iPad, '.wpwave'), tHop + 0.5, 0.3, { o: [0, 1] }, 'lin');
  mascotPose(iM, W('next', 0), 'point');
  // «А ты заряжаешь быстрой?»
  popIn(iQm, W('ask', 2), 0.4); idle(iQm, t => ({ r: 6 * Math.sin(t * 5) })); sfx('pop', W('ask', 2), 0.4);
  mascotPose(iM, W('ask', 0), 'wave');
  tw([iSt, iQm, iNext, iPad, iPh], tLoop + 0.02, 0.3, { o: [1, 0] }, 'in');
  loopTo('#A2', tLoop); tw(iM, tLoop + 0.3, 0.001, { o: [1, 0] }); tw($$('#I .mshd'), tLoop + 0.3, 0.001, { o: [1, 0] });
}, {});
