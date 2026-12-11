// 044 «Заклеил камеру ноутбука. Почему Apple просит 0,1 мм?» — Как это работает («делал так все, а зря»), пт 11.12.2026.
// Стиль: монолог предмета — рассказывает наклейка на камере (её рот ходит по голосу до вердикта), маскот действует молча, вердикт и вопрос — маскот.
// Источник: Apple Support 102177 — зазор между экраном и клавиатурой очень маленький, закрывать ноутбук с накладкой на камере может повредить экран;
//   накладка закрывает датчик освещённости (автояркость, True Tone); камера не включается без зелёного индикатора; накладка — не толще 0,1 мм
//   (лист бумаги для принтера), толще — снимать перед тем, как закрыть.
// Свой мир: домашний кабинет ночью (индиго, окна с луной и городом, полки, торшер), янтарный акцент; утро в шутке.
// Планы: A средний (ноутбук на столе, наклейка), B крупный (рамка экрана, наклейка-рассказчик, 0,1 мм и лист бумаги), C средний (наклейку клеят от
//   слежки), D общий (комната сбоку, маскот закрывает крышку), E крупный разрез/масштаб (зазор под лупой: наклейка, камешек в двери, давление, экран),
//   F средний (утро: трещина, «а мне хоть бы что»), G крупный (датчик света, яркость стоит), H общий (взломщик, кнопка, зелёный огонёк),
//   I средний (штамп БАЙТ, совет, вопрос).
// Склейки-превращения: наклейка A → наклейка-рассказчик B; наклейка в зазоре E → наклейка на экране F.
TIMING.words.forEach(w => { w.d = w.d.replace(/\s—$/, ''); });
boot(() => {
  const mk = (par, cls, html) => { const d = document.createElement('div'); d.className = cls; if (html) d.innerHTML = html; (typeof par === 'string' ? $(par) : par).appendChild(d); return d; };
  const clamp = x => Math.max(0, Math.min(1, x));
  const place = (el, x, y, w, h) => { el.style.left = x + 'px'; el.style.top = y + 'px'; if (w) el.style.width = w + 'px'; if (h) el.style.height = h + 'px'; return el; };
  const put = (par, cls, html, x, y, w, h) => place(mk(par, cls, html), x, y, w, h);
  const easeIO = x => (x = clamp(x), x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const W = (k, i) => wt(k, i);
  const q1 = (el, s) => el.querySelector(s);
  const burst = (par, n, x, y, t, dist = 220, seed = 0, cls = 'spark', fall = 0, cols = ['#ffc23d', '#5fd4ff', '#ff5f8a', '#7dff9a', '#ffffff']) => {
    for (let k = 0; k < n; k++) { const s = mk(par, cls); if (cls === 'conf') s.style.background = cols[k % cols.length]; place(s, x - 12, y - 14);
      const a = 2 * Math.PI * (k / n + 0.13 * hash(k + seed)), d = dist * (0.6 + 0.4 * hash(k * 3 + seed));
      hide(s); tw(s, t, 0.06, { o: [0, 1] }, 'lin');
      tw(s, t, 0.8, { x: [0, Math.cos(a) * d], y: [0, Math.sin(a) * d + fall], r: [0, 360 * (hash(k + 9) - 0.5) * 2], s: [1.2, 0.5] }, 'out'); tw(s, t + 0.6, 0.25, { o: [1, 0] }, 'lin'); } };
  const ringAt = (par, x, y, t, sz = 110, col = '#fff') => { const r = mk(par, 'ring'); r.style.borderColor = col; place(r, x - sz / 2, y - sz / 2, sz, sz); hide(r);
    tw(r, t, 0.05, { o: [0, 1] }, 'lin'); tw(r, t, 0.45, { s: [0.4, 1.7] }, 'out'); tw(r, t + 0.25, 0.2, { o: [1, 0] }, 'lin'); };
  const shadow = (par, x, y, w, h = 60) => put(par, 'shd', '', x - w / 2, y - h / 2, w, h);
  const mascot = (par, id, x, y, sz, sh = true) => { const m = put(par, 'mm', mascotSVG(id), x, y, sz, sz); if (sh) { const s = shadow(par, x + sz / 2, y + sz * 0.95, sz * 0.7, 50); s.classList.add('mshd'); m._shd = s; } return m; };
  const chip = (par, cls, txt, x, y, fs) => { const c = put(par, cls, txt, x, y); if (fs) c.style.fontSize = fs + 'px'; return c; };
  const small = c => { c.style.height = '70px'; c.style.lineHeight = '64px'; c.style.padding = '0 28px'; return c; };
  const table = (par, x, y, w, legs = true) => { put(par, 'table', '', x, y, w, 44); if (legs) { put(par, 'table', '', x + 40, y + 40, 34, 260); put(par, 'table', '', x + w - 74, y + 40, 34, 260); } };
  const src = (par, a, b, x, y, w) => put(par, 'nb-panel', `<div style="position:absolute;left:30px;top:20px;font:800 34px JB;color:#fff;white-space:nowrap">${a}</div><div style="position:absolute;left:30px;top:72px;font:700 28px JB;color:#ffe0a0;white-space:nowrap">${b}</div>`, x, y, w, 130);
  const sticker = (par, id, x, y, sz) => { const s = put(par, 'stk', camStickerSVG(id), x, y, sz, sz); s.style.transformOrigin = '50% 60%'; return s; };
  // front laptop in two parts: the lid (opens with sy from its bottom edge) and the base. Camera dot at (cx, cy) on the top bezel.
  const lapFront = (par, id, x, y, w, scrBg = 'linear-gradient(180deg,#1d3b6a,#0d1a33)') => {
    const k = w / 520, h = 270 * k;
    shadow(par, x + w / 2, y + h + 62 * k, w * 1.05, 50 * k);
    const base = put(par, 'lbase', `<svg viewBox="0 0 520 70" style="left:0;top:0;width:100%;height:100%;overflow:visible"><defs><linearGradient id="lfb${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3e8ee"/><stop offset="1" stop-color="#8a96a3"/></linearGradient></defs><path d="M4 6 L516 6 L494 62 L26 62 Z" fill="url(#lfb${id})" stroke="#0a130d" stroke-width="10" stroke-linejoin="round"/><rect x="210" y="14" width="100" height="12" rx="6" fill="#7a8692"/></svg>`, x, y + h - 6 * k, w, 70 * k);
    const lid = put(par, 'llid', `<svg viewBox="0 0 520 270" style="left:0;top:0;width:100%;height:100%;overflow:visible"><defs><linearGradient id="lfl${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6dde5"/><stop offset="1" stop-color="#8a96a3"/></linearGradient></defs><rect x="6" y="6" width="508" height="262" rx="22" fill="url(#lfl${id})" stroke="#0a130d" stroke-width="10"/><rect x="20" y="20" width="480" height="236" rx="12" fill="#11151f"/><circle cx="260" cy="27" r="5" fill="#3a4257"/><circle class="lled" cx="244" cy="27" r="3.5" fill="#1a2a1e"/></svg>`, x, y, w, h);
    lid.style.transformOrigin = '50% 100%';
    const scr = put(lid, 'lscr', '', 30 * k, 40 * k, 460 * k, 210 * k); scr.style.background = scrBg; scr.style.borderRadius = 6 * k + 'px'; scr.style.overflow = 'hidden';
    return { lid, base, scr, cx: x + w / 2, cy: y + 27 * k, k, x, y, w, h };
  };
  const onCam = (L, id, sz) => sticker(L.lid, id, L.w / 2 - sz / 2, 27 * L.k - sz * 0.55, sz);
  const winRow = (scr, n = 3) => { const ws = []; for (let i = 0; i < n; i++) ws.push(put(scr, 'win', '', 0, 0)); return ws; };

  // ---------- world ----------
  $('#far').innerHTML = roomFarSVG(); $('#mid').innerHTML = roomMidSVG(); $('#floor').innerHTML = roomFloorSVG();
  dof('#far', 4); dof('#mid', 1.6);
  lookFX({ grain: 0.1, tint: 'transparent' });

  // ================= layouts =================
  // ----- A: medium: an open laptop on the desk, a talking sticker on its camera; the title and the number -----
  const buildA = (cam, s) => {
    const t1 = put(cam, 'lbl', 'ЗАКЛЕИЛ <i>КАМЕРУ?</i>', 0, 175, 1080); t1.style.fontSize = '68px';
    const num = put(cam, 'big', '<i>0,1</i> ММ', 0, 300, 1080); num.style.fontSize = '120px';
    table(cam, 20, 1035, 1040);
    const Lp = lapFront(cam, 'a' + s, 40, 600, 700);
    put(Lp.scr, 'win', '', 30, 30, 260, 150).style.cssText += ';border-radius:14px;background:linear-gradient(180deg,#ffc23d,#ff8a3d);opacity:.85';
    put(Lp.scr, 'win', '', 320, 60, 250, 190).style.cssText += ';border-radius:14px;background:linear-gradient(180deg,#5fd4ff,#3a6aff);opacity:.8';
    const st = onCam(Lp, 'a' + s, 130);
    const arrow = put(cam, 'arrowD', '', 355, 470); arrow.style.borderTopColor = 'var(--acc)';
    const m = mascot(cam, 'am' + s, 700, 820, 360);
    return { t1, num, Lp, st, arrow, m };
  };
  const A = buildA('#A .cam', ''), A2 = buildA('#A2 .cam', '2');

  // ----- B: close-up: the screen's top bezel fills the frame; the sticker narrates; 0,1 mm between two jaws; a sheet of paper -----
  const camB = $('#B .cam');
  const bBez = put(camB, 'bez', bezelCamSVG('b'), 40, 380, 1000, 333);
  shadow(camB, 540, 730, 900, 60);
  const bSt = sticker(camB, 'b', 370, 350, 340);
  const bSrc = src(camB, 'APPLE SUPPORT', 'НАКЛАДКА НА КАМЕРУ', 140, 175, 800);
  const bJawT = put(camB, 'jaw', '', 450, 820, 560), bJawB = put(camB, 'jaw', '', 450, 1060, 560);
  const bNum = put(camB, 'big', '<i>0,1</i> ММ', 380, 905, 700); bNum.style.fontSize = '120px';
  const bPaper = put(camB, 'paper', '', 450, 1180, 560, 14);
  const bPapL = small(chip(camB, 'nb-chip chipL', 'ЛИСТ БУМАГИ', 520, 1210, 38));
  const bM = mascot(camB, 'bm', 20, 900, 340);
  const bQ = put(camB, 'qm', '?', 800, 360); bQ.style.fontSize = '170px';

  // ----- C: medium: someone could peek through the camera; the mascot sticks the sticker on -----
  const camC = $('#C .cam');
  table(camC, 20, 1080, 1040);
  const cL = lapFront(camC, 'c', 170, 620, 740, 'linear-gradient(180deg,#2a2050,#120c28)');
  const cHk = put(cL.scr, 'hk', hackerSVG('c'), 210 * cL.k, 30 * cL.k, 200 * cL.k, 255 * cL.k);
  const cDark = put(cL.scr, 'dimmer', '');
  const cSt = sticker(camC, 'c', 0, 0, 120);
  const cSpy = small(chip(camC, 'nb-chip r chipL r', 'СЛЕЖКА', 60, 420, 44));
  const cM = mascot(camC, 'cm', 20, 860, 360);
  const cEyeQ = put(camC, 'qm', '?', 760, 420); cEyeQ.style.color = '#ff7a90';

  // ----- D: general: the room from the side; the mascot closes the lid -----
  const camD = $('#D .cam');
  table(camD, 60, 1120, 960);
  const dLap = put(camD, 'lside', laptopSideSVG('d'), 150, 715, 600, 360);
  const dM = mascot(camD, 'dm', 690, 790, 330);
  const dLamp = put(camD, 'lamp', lampSVG('d'), 60, 600, 150, 520);
  const dRing = put(camD, 'ring', '', 0, 0);

  // ----- E: close-up cutaway (scale): the gap between the screen and the keyboard under a magnifier -----
  const camE = $('#E .cam');
  const eCut = put(camE, 'cut', cutawaySVG('e'), 40, 640, 1000, 420);
  const eScr = small(chip(camE, 'nb-chip b chipL b', 'ЭКРАН', 640, 560, 40));
  const eKb = small(chip(camE, 'nb-chip chipL', 'КЛАВИАТУРА', 560, 1080, 40));
  const eGapA = put(camE, 'arrowD', '', 830, 772); eGapA.style.borderTopColor = '#5fd4ff';
  const eGapB = put(camE, 'arrowD', '', 830, 858); eGapB.style.borderTopColor = '#5fd4ff'; eGapB.style.transform = 'rotate(180deg)';
  const eSt = sticker(camE, 'e', 165, 785, 100);
  const eIn = put(camE, 'inset', '', 640, 160, 360, 360);
  const eDoor = put(eIn, 'door', doorSVG('e'), 80, 40, 170, 310); eDoor.style.transformOrigin = '0 50%';
  const ePeb = put(eIn, 'pebble', '', 250, 300, 50, 40);
  const ePress = [0, 1, 2].map(k => put(camE, 'press', '', 140 + k * 210, 470));
  const ePressA = ePress.map((p, k) => { const a = put(camE, 'arrowD', '', 121 + k * 210, 560); return a; });
  const eStress = [0, 1, 2, 3, 4].map(k => put(camE, 'stress', '', 220 + k * 40, 790));
  const eM = mascot(camE, 'em', 30, 950, 330);

  // ----- F: medium, the joke: morning; the laptop opens; a crack; the sticker whistles -----
  const camF = $('#F .cam');
  const fWin = put(camF, 'sunwin', '', 640, 170, 360, 360);
  const fSun = put(fWin, 'sun', sunSVG('f'), 90, 140, 180, 180);
  table(camF, 20, 1062, 1040);
  const fL = lapFront(camF, 'f', 60, 640, 680, 'linear-gradient(180deg,#5fd4ff,#2a6aff)');
  const fCr = put(fL.scr, 'crk', crackWebSVG('f'), 10, -20, 590, 383);
  const fSt = onCam(fL, 'f', 120);
  const fNotes = [0, 1, 2].map(k => { const n = put(camF, 'note', '♪', 400 + k * 70, 560); n.style.fontSize = (60 + 12 * k) + 'px'; return n; });
  const fM = mascot(camF, 'fm', 700, 830, 360);
  const fFx = put(camF, 'fx', '', 0, 0, 1080, 1920);

  // ----- G: close-up: the bezel; the sticker slides over the light sensor; outside it gets dark, the brightness does not follow -----
  const camG = $('#G .cam');
  const gWin = put(camG, 'sunwin', '', 60, 170, 300, 300);
  const gSun = put(gWin, 'sun', sunSVG('g'), 60, 60, 180, 180);
  const gNight = put(gWin, 'dimmer', ''); gNight.style.background = 'linear-gradient(180deg,#0c1638,#2a3a7a)';
  const gBez = put(camG, 'bez', bezelCamSVG('g'), 40, 520, 1000, 333);
  const gSt = sticker(camG, 'g', 370, 490, 340);
  const gSen = small(chip(camG, 'nb-chip chipL', 'ДАТЧИК СВЕТА', 560, 875, 40));
  const gSl = put(camG, 'sl', sliderSVG('g'), 160, 985, 760, 166);
  const gAuto = small(chip(camG, 'nb-chip r chipL r', 'АВТОЯРКОСТЬ', 300, 1180, 42));
  const gX = put(camG, 'xmark', '✕', 790, 1150); gX.style.fontSize = '110px';
  const gM = mascot(camG, 'gm', 700, 0, 330, false); place(gM, 690, 150);

  // ----- H: general: the hacker presses «КАМЕРА» — the green light comes on at once -----
  const camH = $('#H .cam');
  table(camH, 260, 1128, 560);
  const hL = lapFront(camH, 'h', 340, 880, 400);
  const hGlow = put(camH, 'ledglow', '', hL.cx - 16 * hL.k - 70, hL.cy - 70, 140, 140);
  const hHk = put(camH, 'hk', hackerSVG('h'), 20, 820, 240, 305);
  const hBtn = put(camH, 'btn', bigButtonSVG('h', '#5aff78', 'КАМЕРА'), 220, 740, 180, 180);
  const hChip = small(chip(camH, 'nb-chip g chipL g', 'ЗЕЛЁНЫЙ ОГОНЁК', 330, 420, 42));
  const hSrc = src(camH, 'APPLE SUPPORT', 'БЕЗ ОГОНЬКА КАМЕРА НЕ ВКЛЮЧИТСЯ', 60, 200, 960);
  const hM = mascot(camH, 'hm', 760, 820, 300);
  const hQ = put(camH, 'qm', '?', 470, 520);

  // ----- I: medium: the verdict stamp; thinner than paper, or take it off; the question -----
  const camI = $('#I .cam');
  const iQ = put(camI, 'nb-panel', '<div style="position:absolute;left:0;top:26px;width:100%;text-align:center;font:900 46px Unb;color:#fff;white-space:nowrap">ЗАКЛЕИЛ КАМЕРУ —</div><div style="position:absolute;left:0;top:86px;width:100%;text-align:center;font:900 46px Unb;color:#ffc23d;white-space:nowrap">И В БЕЗОПАСНОСТИ?</div>', 110, 170, 860, 160);
  const iSt = put(camI, 'stampB', 'БАЙТ', 290, 300, 500);
  table(camI, 440, 1182, 620);
  const iL = lapFront(camI, 'i', 470, 860, 520);
  const iStk = onCam(iL, 'i', 110);
  const iPap = put(camI, 'paper', '', 120, 620, 380, 12);
  const iThin = small(chip(camI, 'nb-chip g chipL g', 'ТОНЬШЕ БУМАГИ', 80, 520, 40));
  const iChk = put(camI, 'check', '✓', 510, 470); iChk.style.fontSize = '120px';
  const iOff = small(chip(camI, 'nb-chip chipL', 'ИЛИ СНИМАЙ', 560, 700, 40));
  const iM = mascot(camI, 'im', 30, 800, 400);
  const iQm = put(camI, 'qm', '?', 470, 560); iQm.style.fontSize = '170px';
  const iFx = put(camI, 'fx', '', 0, 0, 1080, 1920);

  mascotLife(); mascotTalk();
  // ---------- cuts, camera, parallax, grade ----------
  const cut = k => L(k).t0 - 0.12;
  const tB = cut('h2'), tC = cut('f1'), tD = cut('f2'), tE = cut('f3'), tF = cut('j1'), tG = cut('s1'), tH = cut('s2'), tI = L('v1').t0 - 0.02, tLoop = TOTAL - 0.5;
  const CUTS = [0, tB, tC, tD, tE, tF, tG, tH, tI], IDS = ['#A', '#B', '#C', '#D', '#E', '#F', '#G', '#H', '#I'];
  sceneCuts(IDS, CUTS);
  IDS.forEach((s, i) => { if (s === '#D') return; const t0 = CUTS[i] + (i ? 0.25 : 0.5), t1 = i < IDS.length - 1 ? CUTS[i + 1] + 0.3 : TOTAL; tw(s + ' > .cam', t0, t1 - t0, { s: [1, 1.06] }, 'lin'); });
  tw('#A2 > .cam', 0, 0.001, { s: [1, 1] });
  IDS.forEach((s, i) => { if (i) handheld(s + ' > .cam', 6, i * 1.7); });
  const camX = t => { let x = 0; CUTS.forEach((c, i) => { if (i) x += 220 * easeIO((t - c + 0.35) / 0.7); }); x -= 1760 * easeIO((t - tLoop) / 0.6); return x; };
  const step = (pts, t) => { let v = pts[0][1], pv = v, tc = 0; for (const [tt, o] of pts) if (t >= tt) { pv = v; v = o; tc = tt; } return pv + (v - pv) * clamp((t - tc + 0.25) / 0.5); };
  const CLOSE = [[0, 0], [tB, 1], [tC, 0], [tD, -0.4], [tE, 1], [tF, 0], [tG, 1], [tH, -0.4], [tI, 0]];   // 1 = close-up (room falls away), -0.4 = general (room pulls back)
  custom(t => {
    const x = camX(t), cl = step(CLOSE, t);
    $('#far').style.transform = `translate(${(-x * 0.06).toFixed(1)}px,${(-120 * cl).toFixed(1)}px) scale(${(1 + 0.12 * cl).toFixed(3)})`;
    $('#mid').style.transform = `translate(${(-x * 0.25).toFixed(1)}px,${(6 * Math.sin(W2 * 4 * t) + 950 * Math.max(0, cl) - 60 * Math.min(0, cl)).toFixed(1)}px) scale(${(1 + 0.25 * Math.min(0, cl)).toFixed(3)})`;
    $('#floor').style.transform = `translate(${(-x * 0.5 % 260).toFixed(1)}px,${(420 * Math.max(0, cl) + 150 * Math.min(0, cl)).toFixed(1)}px)`;
  });
  grade(0, 'rgba(255,194,61,.08)'); grade(tB, 'rgba(95,140,255,.12)'); grade(tC, 'rgba(255,59,92,.10)'); grade(tD, 'rgba(255,194,61,.10)');
  grade(tE, 'rgba(95,212,255,.14)'); grade(tF, 'rgba(255,170,80,.22)'); grade(tG, 'rgba(255,230,120,.12)'); grade(tH, 'rgba(90,255,120,.10)'); grade(tI, 'rgba(255,194,61,.10)'); grade(tLoop + 0.3, 'rgba(255,194,61,.08)');
  $$('.mm').forEach((m, i) => { if (!m.closest('#A2')) idle(m, t => ({ y: 6 * Math.sin(W2 * 16 * t + i), r: 1.4 * Math.sin(W2 * 8 * t + i) })); });
  // the sticker narrates until the verdict; the mascot keeps quiet until then
  const tTalk = L('v1').t0 - 0.05;
  $$('.mm').forEach(m => mascotQuiet(m, 0, tTalk));
  $$('.stk').forEach((s, i) => {
    const mo = q1(s, '.stMouth'), eye = q1(s, '.stEye');
    tw(mo, 0, 0.001, { sy: [0.35, 0.35] });
    if (!s.closest('#A2')) idle(mo, t => (t < tTalk && t > 0.05 ? { sy: 1.0 * Math.pow(clamp((venv(t) - 0.07) / 0.55), 0.8) } : {}));
    const P = TOTAL / 8 + hash(i) * 1.1, ph = hash(i * 2.3) * P;
    idle(eye, t => { if (t < 0.6 || t > TOTAL - 0.8) return {}; const u = (t + ph) % P; return u < 0.16 ? { sy: -0.9 * Math.sin(Math.PI * u / 0.16) } : {}; });
    tw(eye, 0, 0.001, { sy: [1, 1] });
  });
  const stLook = (s, t, x, y, d = 0.25) => tw(q1(s, '.stPup'), t, d, { x: [s._px || 0, x], y: [s._py || 0, y] }, 'out') || (s._px = x, s._py = y);
  const stBrow = (s, t, y) => { tw(q1(s, '.stBrow'), t, 0.25, { y: [s._by || 0, y] }, 'out'); s._by = y; };
  const hop = (el, t, h = 60) => { tw(el, t - 0.1, 0.1, { sy: [1, 0.85], sx: [1, 1.1] }, 'out'); tw(el, t, 0.22, { y: [0, -h], sy: [0.85, 1.08], sx: [1.1, 0.95] }, 'out'); tw(el, t + 0.22, 0.2, { y: [-h, 0], sy: [1.08, 1], sx: [0.95, 1] }, 'in'); tw(el, t + 0.42, 0.3, { sy: [0.88, 1], sx: [1.1, 1] }, 'back'); };

  // ================= A: «Заклеил камеру ноутбука — и в безопасности?» =================
  tw('#A', 0, 0.5, { s: [1.13, 1] }, 'out5'); sfx('impact', 0.02);
  [A, A2].forEach(o => { mascotPose(o.m, 0, 'think', 0.001); });
  idle(A.arrow, t => (t < tB + 0.5 ? { y: 14 * Math.sin(t * 7) } : {})); idle(A2.arrow, () => ({}));
  hop(A.st, W('hook', 0) + 0.05, 30); punch(A.t1, W('hook', 1), 0.08); sfx('pop', W('hook', 1), 0.3);
  stLook(A.st, W('hook', 2), -8, -6); mascotPose(A.m, W('hook', 2), 'pointL');
  punch(A.num, W('hook', 5) - 0.1, 0.1); sfx('blip', W('hook', 5), 0.35); stBrow(A.st, W('hook', 5), -8);
  mascotPose(A.m, W('hook', 5), 'shrug'); focus('#A > .cam', W('hook', 5), A.Lp.cx, A.Lp.cy, 1.12, 0.4);

  // ================= B: «Я — та самая наклейка. Apple разрешает мне одну десятую миллиметра. Это как лист бумаги. Почему так мало?» =================
  morphCut('#A', '#B', tB, A.st, bSt, 0.6, 0);
  hide([bSrc, bJawT, bJawB, bNum, bPaper, bPapL, bQ]);
  hop(bSt, W('h2', 0) + 0.05, 70); sfx('pop', W('h2', 0) + 0.1, 0.4); stLook(bSt, W('h2', 0), 0, 8);
  mascotPose(bM, tB + 0.2, 'pointUp');
  slideIn(bSrc, W('h2', 4) - 0.1, 'left', 0.6, 500); sfx('whoosh', W('h2', 4) - 0.1, 0.3); stLook(bSt, W('h2', 4), -10, -10);
  // «одну десятую миллиметра»: two jaws close to a hair-thin gap, the number lands
  tw([bJawT, bJawB], W('h2', 6) - 0.1, 0.25, { o: [0, 1] }, 'lin');
  tw(bJawT, W('h2', 6) - 0.1, 0.9, { y: [-120, 85] }, 'inOut'); tw(bJawB, W('h2', 6) - 0.1, 0.9, { y: [120, -112] }, 'inOut');
  tw([bJawT, bJawB], W('h2', 7) + 0.75, 0.25, { o: [1, 0] }, 'lin');
  popIn(bNum, W('h2', 7) + 0.1, 0.4); sfx('ding', W('h2', 7) + 0.1, 0.45); sfx('clink', W('h2', 7) + 0.75, 0.4);
  mascotPose(bM, W('h2', 7), 'point'); focus('#B > .cam', W('h2', 7) + 0.15, 640, 960, 1.1, 0.5); stLook(bSt, W('h2', 7), 10, 10);
  // «Это как лист бумаги»: a sheet slides in under the number
  tw(bSrc, W('h3', 0) - 0.1, 0.3, { o: [1, 0], y: [0, -60] }, 'in');
  tw(bPaper, W('h3', 2) - 0.1, 0.5, { o: [0, 1], x: [500, 0] }, 'expo'); sfx('whoosh', W('h3', 2) - 0.1, 0.3);
  slideIn(bPapL, W('h3', 3) - 0.05, 'right', 0.5, 300); mascotPose(bM, W('h3', 2), 'hold');
  // «Почему так мало?»
  popIn(bQ, W('h3', 4), 0.4); idle(bQ, t => ({ r: 8 * Math.sin(t * 5) })); sfx('pop', W('h3', 4), 0.35);
  stBrow(bSt, W('h3', 4), 6); stLook(bSt, W('h3', 4), 12, -10); tw(bSt, W('h3', 4), 0.35, { r: [0, -8] }, 'back');
  mascotPose(bM, W('h3', 5), 'shrug');

  // ================= C: «Меня клеят от слежки через камеру.» =================
  tWhip('#B', '#C', tC);
  hide([cSpy, cEyeQ]); tw(cDark, 0, 0.001, { o: [0, 0] });
  idle(q1(cHk, '.hkpup'), t => ({ x: 6 * Math.sin(t * 3) }));
  mascotPose(cM, tC + 0.1, 'hold');
  // the sticker sits in the mascot's glove, then flies along an arc onto the camera
  const cx0 = 300, cy0 = 880, cx1 = cL.cx - 60, cy1 = cL.cy - 66, tFly = W('f1', 1) - 0.05, dFly = 0.5;
  custom(t => { const u = clamp((t - tFly) / dFly), e = easeIO(u); const x = cx0 + (cx1 - cx0) * e, y = cy0 + (cy1 - cy0) * e - 280 * Math.sin(Math.PI * e);
    cSt.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${(360 * e).toFixed(1)}deg) scale(${(1 - 0.0 * e).toFixed(3)})`; });
  mascotPose(cM, tFly - 0.1, 'pointUp', 0.2); sfx('whoosh', tFly, 0.35); sfx('thud', tFly + dFly, 0.5); shake(tFly + dFly, 0.2, 8);
  tw(cDark, tFly + dFly, 0.12, { o: [0, 0.97] }, 'lin');
  slideIn(cSpy, W('f1', 3) - 0.05, 'left', 0.5, 300); sfx('buzz', W('f1', 3), 0.3);
  tw(q1(cHk, '.hkeye'), W('f1', 3), 0.2, { sy: [1, 1.5] }, 'back');
  popIn(cEyeQ, W('f1', 5), 0.35); sfx('pop', W('f1', 5), 0.3); mascotPose(cM, W('f1', 4), 'cheer');
  focus('#C > .cam', tFly + dFly, cL.cx, cL.cy + 40, 1.12, 0.4);

  // ================= D: «А теперь ты закрываешь крышку.» (general, from the side) =================
  tSlideUp('#C', '#D', tD);
  tw('#D > .cam', tD - 0.2, tE - tD + 0.6, { s: [0.92, 1.02] }, 'lin');
  mascotPose(dM, tD + 0.1, 'pointL');
  const tClose = W('f2', 3) - 0.1;
  tw(q1(dLap, '.lsLid'), tClose, 1.0, { r: [0, -100] }, 'inOut');
  mascotPose(dM, tClose - 0.1, 'hold', 0.25); tw(dM, tClose, 0.5, { x: [0, -50] }, 'inOut'); tw(dM, tClose + 0.6, 0.4, { x: [-50, 0] }, 'out');
  sfx('whoosh', tClose, 0.3); sfx('thud', tClose + 1.0, 0.5); shake(tClose + 1.0, 0.18, 6);
  mascotPose(dM, W('f2', 4) + 0.3, 'point');

  // ================= E: «У макбука между экраном и клавиатурой почти нет места. Я встаю между ними, как камешек в двери. Крышка давит на меня, а я — на экран.» =================
  tCircle('#D', '#E', tE, 540, 840, 0.6);
  tw('#E > .cam', tE - 0.3, 1.0, { s: [0.6, 1] }, 'out5');   // scale: from the whole laptop into the gap
  hide([eScr, eKb, eGapA, eGapB, eSt, eIn, ...ePress, ...ePressA, ...eStress]);
  tw(q1(eCut, '.cxRed'), 0, 0.001, { o: [0, 0] });
  mascotPose(eM, tE + 0.2, 'think');
  slideIn(eScr, W('f3', 3) - 0.05, 'right', 0.5, 300); sfx('whoosh', W('f3', 3), 0.25); punch(q1(eCut, '.cxLid'), W('f3', 3) + 0.05, 0.03);
  slideIn(eKb, W('f3', 5) - 0.05, 'right', 0.5, 300); sfx('whoosh', W('f3', 5), 0.25);
  // «почти нет места»: two arrows squeeze the gap; the camera pushes in on it
  tw([eGapA, eGapB], W('f3', 6) - 0.05, 0.2, { o: [0, 1] }, 'lin');
  idle(eGapA, t => (t > W('f3', 6) ? { y: 10 * Math.abs(Math.sin(t * 8)) } : {})); idle(eGapB, t => (t > W('f3', 6) ? { y: -10 * Math.abs(Math.sin(t * 8)) } : {}));
  focus('#E > .cam', W('f3', 6), 850, 840, 1.25, 0.6); mascotPose(eM, W('f3', 7), 'shock'); sfx('blip', W('f3', 7), 0.35);
  tw([eGapA, eGapB], W('f4', 0), 0.25, { o: [1, 0] }, 'lin');
  // «Я встаю между ними»: the sticker slides into the gap, the lid lifts on it
  tw(eSt, W('f4', 1) - 0.1, 0.55, { o: [0, 1], x: [-260, 0] }, 'expo'); sfx('whoosh', W('f4', 1) - 0.1, 0.3);
  tw(q1(eCut, '.cxLid'), W('f4', 3) - 0.1, 0.45, { r: [0, -3.4] }, 'out'); sfx('clink', W('f4', 3), 0.35);
  stLook(eSt, W('f4', 3), -6, -8); mascotPose(eM, W('f4', 2), 'pointL');
  // «как камешек в двери»: inset — a door shuts on a pebble and bounces back
  popIn(eIn, W('f4', 5) - 0.15, 0.4); sfx('pop', W('f4', 5) - 0.1, 0.35);
  tw(eDoor, 0, 0.001, { sx: [0.55, 0.55] }); tw(ePeb, 0, 0.001, { o: [1, 1] });
  tw(eDoor, W('f4', 6) - 0.1, 0.25, { sx: [0.55, 0.97] }, 'in'); tw(eDoor, W('f4', 6) + 0.15, 0.3, { sx: [0.97, 0.9] }, 'out'); sfx('thud', W('f4', 6) + 0.15, 0.5);
  tw(eIn, W('f5', 0) - 0.1, 0.3, { o: [1, 0], s: [1, 0.6] }, 'in');
  // «Крышка давит на меня, а я — на экран»
  ePress.forEach((p, k) => { tw([p, ePressA[k]], W('f5', 1) - 0.05 + k * 0.06, 0.2, { o: [0, 1] }, 'lin'); idle([p, ePressA[k]], t => (t > W('f5', 1) ? { y: 18 * Math.abs(Math.sin((t - W('f5', 1)) * 7 + k)) } : {})); });
  tw(q1(eCut, '.cxLid'), W('f5', 1), 0.6, { r: [-3.4, -2.2] }, 'out'); sfx('thud', W('f5', 1), 0.4);
  tw(eSt, W('f5', 3) - 0.05, 0.3, { sy: [1, 0.8], sx: [1, 1.12] }, 'out'); tw(q1(eSt, '.stEye'), W('f5', 3), 0.2, { sy: [1, 0.35] }, 'out');
  mascotPose(eM, W('f5', 2), 'shock');
  const tRed = W('f5', 7) - 0.1;
  tw(q1(eCut, '.cxRed'), tRed, 0.25, { o: [0, 0.85] }, 'lin'); sfx('glitch', tRed, 0.5); shake(tRed + 0.1, 0.25, 10);
  eStress.forEach((s, k) => { tw(s, tRed + k * 0.04, 0.25, { o: [0, 1], sx: [0, 1], r: [-150 + k * 30, -150 + k * 30] }, 'out'); });
  focus('#E > .cam', tRed, 260, 820, 1.15, 0.5);

  // ================= F: «Утром открываешь — а на экране трещина. А мне хоть бы что.» =================
  morphCut('#E', '#F', tF, eSt, fSt, 0.6, -20);
  hide([...fNotes]); tw($$('.crk', fCr), 0, 0.001, { dash: [100, 100] });
  tw(fSun, tF, 2.2, { y: [140, 0] }, 'out');
  tw(fL.lid, 0, 0.001, { sy: [0.08, 0.08] }); tw(fL.lid, W('j1', 1) - 0.05, 0.7, { sy: [0.08, 1] }, 'back'); sfx('whoosh', W('j1', 1), 0.3);
  mascotPose(fM, tF + 0.1, 'wave'); mascotPose(fM, W('j1', 1), 'pointL');
  const tCrack = W('j1', 5) - 0.05;
  $$('.crk', fCr).forEach((p, k) => tw(p, tCrack + (k < 5 ? 0 : 0.12), 0.35, { dash: [100, 0] }, 'out'));
  sfx('clink', tCrack, 0.6); sfx('glitch', tCrack + 0.05, 0.4); shake(tCrack + 0.05, 0.3, 14);
  mascotPose(fM, tCrack, 'shock'); focus('#F > .cam', tCrack, fL.cx, fL.y + fL.h * 0.45, 1.18, 0.55);
  // «А мне хоть бы что»: the sticker grins and whistles
  mascotPose(fM, W('j1', 6) + 0.1, 'facepalm');
  stLook(fSt, W('j1', 6), 10, -6); stBrow(fSt, W('j1', 6), -10); tw(fSt, W('j1', 6), 0.3, { r: [0, 10] }, 'back');
  idle(fSt, t => (t > W('j1', 8) && t < tG + 0.4 ? { r: 6 * Math.sin((t - W('j1', 8)) * 6) } : {}));
  fNotes.forEach((n, k) => { const t0 = W('j1', 7) + k * 0.2; tw(n, t0, 0.15, { o: [0, 1] }, 'lin'); tw(n, t0, 1.1, { y: [0, -160], x: [0, 40 * (k - 1)], r: [-10, 10] }, 'out'); tw(n, t0 + 0.8, 0.3, { o: [1, 0] }, 'lin'); });
  sfx('blip', W('j1', 7), 0.3); sfx('blip', W('j1', 8), 0.3);

  // ================= G: «Ещё я закрываю датчик света, и автояркость не работает.» =================
  tZoom('#F', '#G', tG);
  hide([gSen, gAuto, gX]); tw(gNight, 0, 0.001, { o: [0, 0] });
  tw(q1(gBez, '.bzLed'), 0, 0.001, { o: [0, 0] }); tw(q1(gBez, '.bzLedGlow'), 0, 0.001, { o: [0, 0] });
  tw(q1(gSl, '.sfill'), 0, 0.001, { sx: [0.85, 0.85] }); tw(q1(gSl, '.sknob'), 0, 0.001, { x: [416, 416] });
  mascotPose(gM, tG + 0.1, 'think');
  // «закрываю датчик света»: the sticker slides from the lens over the sensor; the sensor goes dark
  tw(gSt, W('s1', 2) - 0.05, 0.6, { x: [0, 185] }, 'expo'); sfx('whoosh', W('s1', 2), 0.3); stLook(gSt, W('s1', 2), 10, 0);
  tw(q1(gBez, '.bzSensorLit'), W('s1', 3), 0.15, { o: [1, 0] }, 'lin');
  slideIn(gSen, W('s1', 3) - 0.05, 'right', 0.5, 300); mascotPose(gM, W('s1', 3), 'point');
  // outside it gets dark — the brightness slider does not move
  tw(gNight, W('s1', 5), 0.6, { o: [0, 1] }, 'inOut'); tw(gSun, W('s1', 5), 0.6, { y: [0, 200] }, 'in');
  idle(q1(gSl, '.sknob'), t => (t > W('s1', 6) && t < W('s1', 7) + 0.4 ? { x: 6 * Math.sin(t * 30) } : {}));
  slideIn(gAuto, W('s1', 6) - 0.05, 'left', 0.5, 300); sfx('whoosh', W('s1', 6), 0.25);
  popIn(gX, W('s1', 7), 0.35); sfx('buzz', W('s1', 7), 0.45); mascotPose(gM, W('s1', 7), 'shrug');
  focus('#G > .cam', W('s1', 7), 540, 1060, 1.1, 0.4);

  // ================= H: «А слежка? В макбуке камера не включается без зелёного огонька.» (general) =================
  tDrop('#G', '#H', tH);
  hide([hGlow, hChip, hSrc, hQ]); tw(q1(hL.lid, '.lled'), 0, 0.001, { o: [1, 1] });
  tw(hHk, tH - 0.1, 0.8, { x: [-260, 0] }, 'expo'); idle(q1(hHk, '.hkpup'), t => ({ x: 5 * Math.sin(t * 4) }));
  popIn(hQ, W('s2', 1), 0.35); idle(hQ, t => ({ r: 7 * Math.sin(t * 5) })); sfx('pop', W('s2', 1), 0.35); mascotPose(hM, W('s2', 1), 'think');
  tw(hQ, W('s2', 3), 0.2, { o: [1, 0] }, 'lin');
  slideIn(hSrc, W('s2', 3) - 0.1, 'left', 0.55, 500); sfx('whoosh', W('s2', 3), 0.3);
  // «камера не включается»: the hacker presses КАМЕРА — the green light comes on at the same moment
  const tPress = W('s2', 6);
  tw(q1(hHk, '.hkarmR'), tPress - 0.25, 0.2, { r: [0, -40] }, 'out'); tw(hBtn, tPress, 0.08, { sy: [1, 0.85] }, 'in'); tw(hBtn, tPress + 0.08, 0.25, { sy: [0.85, 1] }, 'back'); sfx('tick', tPress, 0.6);
  const led = q1(hL.lid, '.lled'); custom(t => { led.setAttribute('fill', t > tPress + 0.05 && t < tI + 0.5 ? '#5aff78' : '#1a2a1e'); });
  tw(hGlow, tPress + 0.05, 0.15, { o: [0, 1], s: [0.3, 1.2] }, 'out'); idle(hGlow, t => (t > tPress + 0.2 ? { s: 1 + 0.12 * Math.sin(t * 9) } : {})); sfx('blip', tPress + 0.05, 0.5);
  ringAt(camH, hL.cx - 16 * hL.k, hL.cy, tPress + 0.05, 120, '#5aff78');
  slideIn(hChip, W('s2', 8) - 0.05, 'right', 0.5, 300); sfx('whoosh', W('s2', 8), 0.25);
  tw(q1(hHk, '.hkeye'), W('s2', 8), 0.2, { sy: [1, 1.5] }, 'back'); tw(hHk, W('s2', 9), 0.5, { x: [0, -60], r: [0, -6] }, 'out');
  mascotPose(hM, tPress, 'pointL'); focus('#H > .cam', W('s2', 9), hL.cx, hL.cy, 1.3, 0.5);

  // ================= I: «Так что, заклеил — и в безопасности? Байт. Клеишь — бери тоньше бумаги или снимай, когда закрываешь. А у тебя камера заклеена?» =================
  tWhip('#H', '#I', tI, 0.46, -1);
  hide([iQ, iSt, iPap, iThin, iChk, iOff, iQm]);
  slideIn(iQ, W('v1', 0) - 0.05, 'left', 0.5, 500); sfx('whoosh', W('v1', 0), 0.35);
  mascotPose(iM, tI + 0.1, 'think'); mascotPose(iM, W('v1', 2), 'pointUp');
  const tSt = W('v1', 6) - 0.02;
  tw(iM, tSt - 0.42, 0.22, { y: [0, -90] }, 'out'); tw(iM, tSt - 0.2, 0.18, { y: [-90, 0] }, 'in'); mascotPose(iM, tSt - 0.45, 'pointUp', 0.25); mascotPose(iM, tSt - 0.18, 'point', 0.18);
  stamp(iSt, tSt, -7, 26); burst(iFx, 24, 540, 380, tSt + 0.05, 420, 61, 'conf', 140); sfx('ding', tSt + 0.2, 0.4);
  tw(iQ, tSt + 0.05, 0.12, { o: [1, 0] }, 'lin'); mascotPose(iM, tSt + 0.4, 'cheer');
  stBrow(iStk, tSt, 8); tw(q1(iStk, '.stMouth'), tSt, 0.2, { sy: [0.35, -0.35] }, 'out');
  // «бери тоньше бумаги»
  const tV2 = W('v2', 1) - 0.1;
  tw(iSt, tV2, 0.3, { o: [1, 0] }, 'lin');
  tw(iPap, tV2, 0.5, { o: [0, 1], x: [-400, 0] }, 'expo'); slideIn(iThin, W('v2', 2) - 0.05, 'left', 0.5, 300); sfx('whoosh', W('v2', 2), 0.3);
  popIn(iChk, W('v2', 3), 0.35); sfx('ding', W('v2', 3), 0.4); mascotPose(iM, W('v2', 1), 'point');
  // «или снимай, когда закрываешь»: the sticker peels off and flies away, the lid closes
  slideIn(iOff, W('v2', 5) - 0.1, 'right', 0.5, 300);
  const tPeel = W('v2', 5) + 0.05;
  tw(iStk, tPeel, 0.6, { x: [0, 260], y: [0, -380], r: [0, 200], s: [1, 0.7] }, 'out'); tw(iStk, tPeel + 0.45, 0.2, { o: [1, 0] }, 'lin'); sfx('whoosh', tPeel, 0.4); sfx('pop', tPeel, 0.4);
  tw(iL.lid, W('v2', 7), 0.45, { sy: [1, 0.08] }, 'inOut'); sfx('thud', W('v2', 7) + 0.45, 0.4);
  mascotPose(iM, W('v2', 5), 'cheer');
  // «А у тебя камера заклеена?»
  tw([iPap, iThin, iChk, iOff], W('ask', 0) - 0.1, 0.25, { o: [1, 0] }, 'lin');
  popIn(iQm, W('ask', 2), 0.4); idle(iQm, t => ({ r: 6 * Math.sin(t * 5) })); sfx('pop', W('ask', 2), 0.4);
  mascotPose(iM, W('ask', 0), 'wave');
  tw([iQm, iL.lid, iL.base], tLoop + 0.02, 0.3, { o: [1, 0] }, 'in');
  loopTo('#A2', tLoop); tw(iM, tLoop + 0.3, 0.001, { o: [1, 0] }); tw($$('#I .mshd'), tLoop + 0.3, 0.001, { o: [1, 0] });
}, {});
