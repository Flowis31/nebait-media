// 041 «Флешку выдёргивают без «извлечь». Файлы выживут?» — Как это работает, пт 04.12.2026 («делал так все, а зря»).
// Стиль: проверка мифа на глазах — маскот копирует фото, выдёргивает флешку без «извлечь», прячет её под колпак; ответ — в конце.
// Источник: Microsoft Learn «Manage default media removal policy» (Windows 11, Windows 10): с Windows 10 версии 1809 по умолчанию
//   «Быстрое удаление» (Quick removal): запись не кэшируется, извлекать можно без Safely Remove Hardware, но работа может быть медленнее;
//   раньше по умолчанию была «Оптимальная производительность» (Better performance): запись кэшируется, без извлечения — риск потерять данные.
// Свой мир: стол геймера ночью (бирюзовая комната, полка, окно с огнями города, настольная лампа, деревянный стол), оранжевый акцент.
// Планы: A крупный (флешка в порту, 2 клика), B средний (опыт: копирование и рывок), C крупный (флешка под колпаком), D общий/разрез
//   (ноутбук → карман-память → флешка), E крупный (шутка: кнопка «извлечь»), F средний (настройка и прямая запись), G крупный (фото на месте),
//   H средний (штамп, два условия, вопрос).
// Склейки-превращения: флешка в руке маскота → флешка под колпаком (B→C), флешка из схемы → флешка у ноутбука (F→G).
TIMING.words.forEach(w => { w.d = w.d.replace(/\s—$/, ''); });
boot(() => {
  const mk = (par, cls, html) => { const d = document.createElement('div'); d.className = cls; if (html) d.innerHTML = html; (typeof par === 'string' ? $(par) : par).appendChild(d); return d; };
  const clamp = x => Math.max(0, Math.min(1, x));
  const place = (el, x, y, w, h) => { el.style.left = x + 'px'; el.style.top = y + 'px'; if (w) el.style.width = w + 'px'; if (h) el.style.height = h + 'px'; return el; };
  const put = (par, cls, html, x, y, w, h) => place(mk(par, cls, html), x, y, w, h);
  const easeIO = x => (x = clamp(x), x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const W = (k, i) => wt(k, i);
  const q1 = (el, s) => el.querySelector(s);
  const burst = (par, n, x, y, t, dist = 220, seed = 0, cls = 'spark', fall = 0, cols = ['#ff9a3d', '#5fe0ff', '#ffe14d', '#ff5f8a', '#7dff9a']) => {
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
  const arc = (el, t0, d, dx, dy, h = 220, spin = 18) => idle(el, t => { if (t >= t0 + d) return {}; const p = t < t0 ? 0 : (t - t0) / d, e = easeIO(p); return { x: dx * (1 - e), y: dy * (1 - e) - h * Math.sin(Math.PI * e), r: spin * Math.sin(Math.PI * e) }; });
  // flash drive at x,y with width w (height = w*220/560); returns the element. lap(): laptop at x,y,w + where its right port is.
  const flash = (par, id, x, y, w, face = true) => put(par, 'fd', flashDriveSVG(id, face), x, y, w, w * 220 / 560);
  const lap = (par, id, x, y, w, scr = '') => { const l = put(par, 'lap', laptopSVG(id, scr), x, y, w, w * 360 / 520); const k = w / 520;
    l._k = k; l._port = { x: x + 500 * k, y: y + 312 * k }; l._scr = { x: x + 70 * k, y: y + 40 * k, w: 380 * k, h: 210 * k }; shadow(par, x + w / 2, y + 345 * k, w * 0.95, 60); return l; };
  const plugAt = (l, w) => ({ x: l._port.x - 22 * w / 560, y: l._port.y - 110 * w / 560 });   // flash drive top-left so its plug enters the port
  const fdFace = (f, t, kind) => {
    const P = { rest: [0, 0.15, 1, 0], shock: [-10, 0.9, 0, 0], happy: [-6, 0.5, 1.2, 0], sad: [8, 0.1, -1, 0], scared: [-12, 0.6, 0, 1], wink: [-6, 0.12, 1.2, 0] }[kind];
    const A = f._f || [0, 0.15, 1, 0];
    tw(q1(f, '.fdBrow'), t, 0.3, { y: [A[0], P[0]] }, 'out'); tw(q1(f, '.fdMouth'), t, 0.3, { sy: [A[1], P[1]] }, 'out');
    tw(q1(f, '.fdSmile'), t, 0.3, { sy: [A[2], P[2]] }, 'out'); tw(q1(f, '.fdSweat'), t, 0.25, { o: [A[3], P[3]] }, 'lin'); f._f = P; };
  const photo = (par, id, x, y, w = 80) => put(par, 'ph', photoSVG(id), x, y, w, w * 1.2);
  const usbIcon = `<svg viewBox="0 0 44 44" style="left:0;top:0;width:100%;height:100%"><path d="M22 4 L22 34 M22 34 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M22 16 L12 22 L12 26 M22 22 L32 16 L32 12" stroke="#e8f2f8" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="28" y="6" width="8" height="8" fill="#e8f2f8"/><circle cx="12" cy="28" r="4" fill="#e8f2f8"/></svg>`;
  const ejectPop = (par, x, y, w = 430) => { const p = put(par, 'ui', '', x, y, w, 150);
    put(p, 'usbic', usbIcon, 22, 18, 40, 40); put(p, 'tt', 'Безопасное извлечение', 74, 20).style.fontSize = '25px';
    p._btn = put(p, 'btn', 'Извлечь флешку', 22, 74, w - 58, 52); p._btn.style.lineHeight = '44px'; return p; };

  // ---------- world ----------
  $('#far').innerHTML = roomFarSVG(); $('#mid').innerHTML = roomMidSVG(); $('#floor').innerHTML = roomFloorSVG();
  dof('#far', 4); dof('#mid', 1.4);
  lookFX({ grain: 0.1, tint: 'transparent' });

  // ================= A: close-up. The flash drive in the laptop port, the eject pop-up, «2 КЛИКА» =================
  const buildA = (cam, s) => {
    const t1 = put(cam, 'lbl', 'ВЫДЕРНУТЬ БЕЗ', 0, 200, 1080); t1.style.fontSize = '62px';
    const t2 = put(cam, 'big', '<i>«ИЗВЛЕЧЬ»?</i>', 0, 280, 1080); t2.style.fontSize = '104px';
    const l = lap(cam, 'a' + s, -520, 560, 1000);
    const f = flash(cam, 'a' + s, 0, 0, 500); const pa = plugAt(l, 500); place(f, pa.x, pa.y);
    const pop = ejectPop(cam, 16, 720, 330);
    const cur = put(cam, 'cur', cursorSVG('a' + s), 250, 960, 70, 98);
    const n = put(cam, 'big', '<i>2</i>', 600, 440, 260); n.style.fontSize = '230px';
    const nl = put(cam, 'lbl', 'КЛИКА', 580, 670, 300); nl.style.fontSize = '58px';
    const m = mascot(cam, 'am' + s, 690, 760, 290, false);
    const phs = [0, 1, 2].map(k => photo(cam, 'ap' + k + s, 520 + k * 130, 1080, 100));
    const qm = put(cam, 'qm', '?', 900, 1000); qm.style.fontSize = '120px';
    return { t1, t2, l, f, pop, cur, n, nl, m, phs, qm };
  };
  const A = buildA('#A .cam', ''), A2 = buildA('#A2 .cam', '2');
  A2.phs.forEach(p => p.style.opacity = 0); A2.qm.style.opacity = 0;

  // ================= B: medium. The experiment: copy photos, wait, yank =================
  const camB = $('#B .cam');
  const bChip = chip(camB, 'nb-chip chipL', 'ОПЫТ', 40, 200, 46);
  const bL = lap(camB, 'b', 120, 620, 700);
  const bF = flash(camB, 'b', 0, 0, 250); { const p = plugAt(bL, 250); place(bF, p.x, p.y); }
  const bWin = put(camB, 'ui', '', bL._scr.x + 16, bL._scr.y + 40, bL._scr.w - 32, 170);
  put(bWin, 'tt', 'Копирование фото…', 24, 18).style.fontSize = '28px';
  const bBar = put(bWin, 'ubar', '', 24, 74, bL._scr.w - 96, 40), bFill = put(bBar, 'ufill', '');
  const bOk = put(bWin, 'ok', '✓', bL._scr.w - 120, 100);
  const bM = mascot(camB, 'bm', 10, 900, 360);
  const bPh = [0, 1, 2, 3].map(k => photo(camB, 'bp' + k, 430, 790, 78));
  const bEj = put(camB, 'nb-panel red', '<div style="position:absolute;left:34px;top:22px;font:900 44px Unb;color:#fff;white-space:nowrap">«ИЗВЛЕЧЬ»</div>', 560, 380, 420, 104);
  const bX = put(camB, 'xbig', '', 560, 410, 420); bX.style.height = '40px';
  const bFx = put(camB, 'fx', '', 0, 0, 1080, 1920);

  // ================= C: close-up. The flash drive under a glass cloche: «Результат — в конце» =================
  const camC = $('#C .cam');
  shadow(camC, 540, 1180, 620, 70);
  const cCl = put(camC, 'cl', clocheSVG('c'), 260, 600, 560, 587);
  const cF = flash(camC, 'c', 365, 1000, 350);
  camC.appendChild(cCl);                                  // glass in front of the drive
  const cLbl = chipC(camC, 'nb-chip chipL', 'РЕЗУЛЬТАТ — В КОНЦЕ', 540, 230, 44);
  const cM = mascot(camC, 'cm', 40, 860, 300);
  const cQm = put(camC, 'qm', '?', 780, 720); cQm.style.fontSize = '170px';

  // ================= D: wide / cut-away. BEFORE: laptop → pocket (computer memory) → flash drive =================
  const camD = $('#D .cam');
  const dChip = chip(camD, 'nb-chip chipL', 'РАНЬШЕ', 40, 200, 46);
  const dL = lap(camD, 'd', 30, 340, 470);
  const dWin = chipC(camD, 'nb-chip w chipL w', 'WINDOWS', 265, 300, 34);
  const dCable = put(camD, 'cab', `<svg viewBox="0 0 1080 1920" style="left:0;top:0;width:1080px;height:1920px;overflow:visible"><path d="M${dL._port.x} ${dL._port.y} C 560 700 560 1170 650 1170" fill="none" stroke="#0a130d" stroke-width="22" stroke-linecap="round"/><path class="dcl" d="M${dL._port.x} ${dL._port.y} C 560 700 560 1170 650 1170" fill="none" stroke="#7d8a96" stroke-width="10" stroke-linecap="round"/></svg>`, 0, 0, 1080, 1920);
  const dPkB = put(camD, 'pk', pocketSVG('d', 'back'), 350, 650, 360, 377);
  const dPh = [0, 1, 2, 3, 4].map(k => photo(camD, 'dp' + k, 430 + (k % 3) * 60, 700 + (k % 2) * 34, 84));
  const dPkF = put(camD, 'pk', pocketSVG('d', 'front'), 350, 650, 360, 377);
  const dMem = chipC(camD, 'nb-chip chipL', 'ПАМЯТЬ КОМПЬЮТЕРА', 600, 560, 32);
  const dF = flash(camD, 'd', 640, 1110, 320);
  const dClock = put(camD, 'clk', clockSVG('d'), 760, 760, 160, 169);
  const dGone = chipC(camD, 'nb-chip r chipL r', 'ПРОПАЛО', 530, 1060, 56);
  const dM = mascot(camD, 'dm', 20, 960, 320);
  const dFx = put(camD, 'fx', '', 0, 0, 1080, 1920);

  // ================= E: close-up joke. The habit: slam the big «ИЗВЛЕЧЬ» button =================
  const camE = $('#E .cam');
  const eChip = chip(camE, 'nb-chip chipL', 'ПРИВЫЧКА', 40, 200, 46);
  shadow(camE, 640, 1260, 600, 70);
  const eBtn = put(camE, 'btn2', bigButtonSVG('e', '#ff3b5c', 'ИЗВЛЕЧЬ'), 330, 860, 620, 443);
  const eM = mascot(camE, 'em', 80, 720, 400);
  const ePops = [0, 1, 2, 3, 4].map(k => { const p = put(camE, 'ui', '', 520 - k * 18, 330 + k * 70, 430, 96);
    put(p, 'usbic', usbIcon, 18, 22, 40, 40); put(p, 'tt', 'Можно извлечь', 70, 26).style.fontSize = '27px'; return p; });

  // ================= F: medium. NOW: «Быстрое удаление» by default, the file goes straight to the drive, the pocket is empty =================
  const camF = $('#F .cam');
  const fChip = chip(camF, 'nb-chip g chipL g', 'СЕЙЧАС', 40, 200, 46);
  const fWin = put(camF, 'lbl', 'WINDOWS <i>10</i> И <i>11</i>', 0, 300, 1080); fWin.style.fontSize = '76px';
  const fSet = put(camF, 'nb-panel', '', 30, 420, 760, 330);
  const fHdr = put(fSet, 'src', 'ПО УМОЛЧАНИЮ', 10, 16); fHdr.style.fontSize = '30px'; fHdr.style.color = '#ffcf9a';
  const rad = (y, t1, t2, on) => { const r = put(fSet, 'rad', '', 30, y); put(r, 'rc', ''); const d = put(r, 'rd', ''); put(r, 'rt', t1); put(r, 'rs', t2); if (!on) d.style.opacity = 0; r._d = d; return r; };
  const fR1 = rad(86, 'Быстрое удаление', 'пишет сразу, без кармана', true), fR2 = rad(200, 'Оптимальная производительность', 'через карман: жми «извлечь»', false);
  fR2.style.opacity = 0.55; fR1.querySelector('.rt').style.color = 'var(--acc)';
  const fSrc = put(camF, 'nb-panel src', 'MICROSOFT LEARN: С WINDOWS 10 ВЕРСИИ 1809<br>ПО УМОЛЧАНИЮ «БЫСТРОЕ УДАЛЕНИЕ»', 30, 800, null, null);
  const fL = lap(camF, 'f', 30, 760, 400);
  const fPkB = put(camF, 'pk', pocketSVG('f', 'back'), 470, 520, 200, 210), fPkF = put(camF, 'pk', pocketSVG('f', 'front'), 470, 520, 200, 210);
  const fF = flash(camF, 'f', 540, 990, 330);
  const fPh = [0, 1, 2].map(k => photo(camF, 'fp' + k, 190, 820, 74));
  const fBar = put(camF, 'rowbar', '', 120, 1150, 760), fFill = put(fBar, 'rowfill', ''); fFill.style.background = 'linear-gradient(90deg,#3dff8a,#b8ff3d)';
  const fSnail = put(camF, 'sn', snailSVG('f'), 100, 1068, 120, 82);
  const fSlow = chip(camF, 'nb-chip chipL', 'ЧУТЬ МЕДЛЕННЕЕ', 560, 1240, 32);
  const fM = mascot(camF, 'fm', 780, 760, 260);

  // ================= G: close-up. The drive goes back in: all photos are there =================
  const camG = $('#G .cam');
  const gL = lap(camG, 'g', -100, 700, 820);
  const gF = flash(camG, 'g', 0, 0, 300); { const p = plugAt(gL, 300); place(gF, p.x, p.y); }
  const gWin = put(camG, 'ui', '', gL._scr.x + 14, gL._scr.y + 14, gL._scr.w - 28, gL._scr.h - 28);
  put(gWin, 'usbic', usbIcon, 20, 14, 40, 40); put(gWin, 'tt', 'Флешка: фото', 70, 16).style.fontSize = '28px';
  const gTh = [0, 1, 2, 3, 4, 5].map(k => photo(gWin, 'gt' + k, 26 + (k % 3) * 186, 66 + Math.floor(k / 3) * 128, 100));
  const gChk = gTh.map((th, k) => put(gWin, 'ok', '✓', 110 + (k % 3) * 186, 120 + Math.floor(k / 3) * 128));
  gChk.forEach(c => c.style.fontSize = '50px');
  const gM = mascot(camG, 'gm', 650, 470, 300);
  const gYes = chipC(camG, 'nb-chip g chipL g', 'ВСЕ ФОТО НА МЕСТЕ', 330, 560, 46);
  const gFx = put(camG, 'fx', '', 0, 0, 1080, 1920);

  // ================= H: medium. Verdict stamp, two conditions, the question =================
  const camH = $('#H .cam');
  const hQ = put(camH, 'nb-panel', '<div style="position:absolute;left:36px;top:24px;font:900 44px/1.15 Unb;color:#fff;white-space:nowrap">ВЫДЕРНУЛ —<br><span style="position:static;color:var(--acc)">ФАЙЛЫ ПРОПАЛИ?</span></div>', 120, 280, 840, 170);
  const hSt = put(camH, 'stampB', 'БАЙТ', 240, 280);
  const hC1 = put(camH, 'nb-panel cond', '<i>1</i>&nbsp;ДОЖДИСЬ КОНЦА КОПИРОВАНИЯ', 60, 530, null, null); hC1.style.fontSize = '34px';
  const hC2 = put(camH, 'nb-panel red cond', '<span style="position:static;display:block;line-height:1.25"><i>2</i>&nbsp;НЕ ВКЛЮЧАЙ<br>«ОПТИМАЛЬНУЮ ПРОИЗВОДИТЕЛЬНОСТЬ»</span>', 60, 670, null, null); hC2.style.fontSize = '29px'; hC2.style.height = '150px';
  const hM = mascot(camH, 'hm', 300, 870, 420);
  const hF = flash(camH, 'h', 690, 1130, 300);
  const hQm = put(camH, 'qm', '?', 800, 880); hQm.style.fontSize = '170px';
  const hFx = put(camH, 'fx', '', 0, 0, 1080, 1920);

  mascotLife(); mascotTalk();

  // ---------- cuts, camera, parallax, grade ----------
  const cut = k => L(k).t0 - 0.12;
  const tB = cut('e1'), tC = cut('w0'), tD = cut('w1'), tE = cut('w5'), tF = cut('n1'), tG = cut('r1'), tH = cut('v1'), tLoop = TOTAL - 0.45;
  const CUTS = [0, tB, tC, tD, tE, tF, tG, tH], IDS = ['#A', '#B', '#C', '#D', '#E', '#F', '#G', '#H'];
  sceneCuts(IDS, CUTS);
  IDS.forEach((s, i) => { const t0 = CUTS[i] + (i ? 0.25 : 0.5), t1 = i < IDS.length - 1 ? CUTS[i + 1] + 0.3 : TOTAL; tw(s + ' > .cam', t0, t1 - t0, { s: [1, 1.06] }, 'lin'); });
  tw('#A2 > .cam', 0, 0.001, { s: [1, 1] });
  IDS.forEach((s, i) => { if (i) handheld(s + ' > .cam', 6, i * 1.7); });
  const camX = t => { let x = 0; CUTS.forEach((c, i) => { if (i) x += 220 * easeIO((t - c + 0.35) / 0.7); }); x -= 1540 * easeIO((t - tLoop) / 0.45); return x; };
  const step = (pts, t) => { let v = pts[0][1], pv = v, tc = 0; for (const [tt, o] of pts) if (t >= tt) { pv = v; v = o; tc = tt; } return pv + (v - pv) * clamp((t - tc + 0.25) / 0.5); };
  const CLOSE = [[0, 1], [tB, 0], [tC, 1], [tD, 0], [tE, 1], [tF, 0], [tG, 1], [tH, 0], [tLoop, 1]];
  custom(t => {
    const x = camX(t), cl = step(CLOSE, t);
    $('#far').style.transform = `translate(${(-x * 0.06).toFixed(1)}px,${(-120 * cl).toFixed(1)}px) scale(${(1 + 0.12 * cl).toFixed(3)})`;
    $('#mid').style.transform = `translate(${(-x * 0.25).toFixed(1)}px,${(6 * Math.sin(W2 * 4 * t) + 700 * cl).toFixed(1)}px)`;
    $('#floor').style.transform = `translate(${(-x * 0.5 % 200).toFixed(1)}px,${(420 * cl).toFixed(1)}px)`;
  });
  grade(0, 'rgba(255,154,61,.10)'); grade(tB, 'rgba(95,224,255,.10)'); grade(tC, 'rgba(120,90,255,.12)'); grade(tD, 'rgba(255,200,120,.26)');
  grade(cut('w4') + 0.5, 'rgba(255,60,60,.20)'); grade(tE, 'rgba(255,120,60,.22)'); grade(tF, 'rgba(95,224,255,.14)'); grade(tG, 'rgba(120,255,150,.16)');
  grade(tH, 'rgba(255,154,61,.12)'); grade(tLoop + 0.3, 'rgba(255,154,61,.10)');
  $$('.mm').forEach((m, i) => { if (!m.closest('#A2')) idle(m, t => ({ y: 6 * Math.sin(W2 * 16 * t + i), r: 1.4 * Math.sin(W2 * 8 * t + i) })); });
  // flash drives blink their eyes
  $$('.fd .fdEye').forEach((e, i) => { if (e.closest('#A2')) return; const P = TOTAL / 11 + hash(i) * 1.1, ph = hash(i * 2.3) * P; idle(e, t => { if (t < 0.6 || t > TOTAL - 0.8) return {}; const u = (t + ph) % P; return u < 0.15 ? { sy: -0.9 * Math.sin(Math.PI * u / 0.15) } : {}; }); });

  // ================= A: «Два клика на «извлечь» — и только потом вынимаешь флешку. А если выдернуть — файлы пропадут?» =================
  tw('#A', 0, 0.5, { s: [1.13, 1] }, 'out5'); sfx('impact', 0.02); sfx('boom', 0.0, 0.35);
  [A, A2].forEach(o => { mascotPose(o.m, 0, 'think', 0.001); fdFace(o.f, 0, 'rest'); });
  A.phs.forEach(p => hide(p)); hide(A.qm);
  // cursor: click 1 on the pop-up title, click 2 on «Извлечь флешку»
  const clk = (t, x, y) => { tw(A.cur, t - 0.25, 0.25, { x: [A.cur._x || 0, x], y: [A.cur._y || 0, y] }, 'inOut'); A.cur._x = x; A.cur._y = y;
    tw(q1(A.cur, '.cuclick'), t, 0.3, { o: [1, 0], s: [0.3, 1.4] }, 'out'); tw(A.cur, t, 0.08, { s: [1, 0.85] }, 'out'); tw(A.cur, t + 0.08, 0.15, { s: [0.85, 1] }, 'out'); sfx('tick', t, 0.7); };
  clk(W('hook', 0) + 0.05, -60, -150); punch(A.n, W('hook', 0) + 0.05, 0.18);
  clk(W('hook', 3) + 0.05, -40, -80); punch(A.n, W('hook', 3) + 0.05, 0.22); punch(A.pop._btn, W('hook', 3) + 0.05, 0.1);
  A.pop._btn.style.transformOrigin = '50% 50%';
  mascotPose(A.m, W('hook', 1), 'point'); mascotPose(A.m, W('hook', 5), 'pointL');
  // «вынимаешь флешку»: the drive slides half out and back in
  tw(A.f, W('hook', 7), 0.35, { x: [0, 70] }, 'out'); tw(A.f, W('hook', 8) + 0.25, 0.3, { x: [70, 0] }, 'inOut');
  fdFace(A.f, W('hook', 7), 'happy');
  // «А если выдернуть — файлы пропадут?»: a sharp yank, photos pop out of the drive and fade, the drive panics
  tw(A.f, W('h2', 2), 0.12, { x: [0, 140], r: [0, 5] }, 'in'); tw(A.f, W('h2', 2) + 0.14, 0.4, { x: [140, 60], r: [5, 0] }, 'back');
  sfx('whoosh', W('h2', 2), 0.6); shake(W('h2', 2) + 0.1, 0.25, 10); fdFace(A.f, W('h2', 2) + 0.05, 'scared');
  A.phs.forEach((p, k) => { const t = W('h2', 3) + k * 0.12; tw(p, t, 0.35, { o: [0, 1], y: [-30, -170 - 30 * k], r: [0, (k - 1) * 14] }, 'back'); sfx('pop', t, 0.35);
    tw(q1(p, '.phnoise'), W('h2', 4) + 0.1 + k * 0.08, 0.3, { o: [0, 1] }, 'lin'); tw(p, W('h2', 4) + 0.35 + k * 0.08, 0.3, { o: [1, 0.35] }, 'lin'); });
  popIn(A.qm, W('h2', 4) + 0.05, 0.4); idle(A.qm, t => ({ r: 7 * Math.sin(t * 5) })); sfx('buzz', W('h2', 4) + 0.1, 0.35);
  mascotPose(A.m, W('h2', 0), 'think'); mascotPose(A.m, W('h2', 4), 'shock');
  focus('#A > .cam', W('h2', 3), 700, 1060, 1.1, 0.6);

  // ================= B: «Проверяем: копирую фото, жду конца копирования. Выдёргиваю. Без всякого «извлечь».» =================
  tZoom('#A', '#B', tB);
  hide(bChip); hide(bWin); hide(bOk); bPh.forEach(p => hide(p)); hide(bEj); hide(bX); tw(bFill, 0, 0.001, { sx: [0, 0] });
  slideIn(bChip, W('e1', 0), 'left', 0.55, 300); sfx('whoosh', W('e1', 0), 0.3);
  mascotPose(bM, tB + 0.1, 'point'); fdFace(bF, 0, 'rest');
  popIn(bWin, W('e1', 1) - 0.05, 0.35); sfx('blip', W('e1', 1), 0.4);
  const tCp0 = W('e1', 1), tCp1 = W('e1', 5) + 0.25;
  tw(bFill, tCp0 + 0.1, tCp1 - tCp0 - 0.1, { sx: [0, 1] }, 'inOut');
  const bFr = bF.getBoundingClientRect();
  bPh.forEach((p, k) => { const t0 = tCp0 + 0.15 + k * 0.5; tw(p, t0, 0.08, { o: [0, 1] }, 'lin'); tw(p, t0, 0.001, { x: [0, 0] });
    arc(p, t0, 0.55, 0, 0, 160, 30); tw(p, t0, 0.55, { x: [0, bFr.left + 110 - 469], y: [0, bFr.top + 20 - 790], s: [1, 0.45] }, 'inOut'); tw(p, t0 + 0.5, 0.1, { o: [1, 0] }, 'lin');
    sfx('pop', t0 + 0.5, 0.3); tw(q1(bF, '.fled'), t0 + 0.45, 0.06, { o: [0, 1] }, 'lin'); tw(q1(bF, '.fled'), t0 + 0.6, 0.06, { o: [1, 0] }, 'lin'); });
  mascotPose(bM, W('e1', 3), 'think'); idle(q1(bM, '.legR'), t => (t > W('e1', 3) && t < tCp1 ? { r: 10 * Math.max(0, Math.sin((t - W('e1', 3)) * 18)) } : {}));
  tw(bOk, tCp1, 0.35, { o: [0, 1], s: [0.3, 1] }, 'back'); sfx('ding', tCp1, 0.45);
  tw(bWin, tCp1 + 0.35, 0.25, { o: [1, 0], s: [1, 0.85] }, 'in');
  // «Выдёргиваю»: the drive flies out of the port into the mascot's raised hand
  const tYank = W('e2', 0) + 0.05, mR = bM.getBoundingClientRect();
  mascotPose(bM, tYank - 0.25, 'pointUp', 0.25);
  arc(bF, tYank, 0.6, 0, 0, 260, -40);
  const bHx = mR.left + 200, bHy = mR.top - 20;
  tw(bF, tYank, 0.6, { x: [0, bHx - bFr.left], y: [0, bHy - bFr.top] }, 'inOut');
  const bF2 = flash(camB, 'b2', bHx, bHy, 250); hide(bF2); tw(bF2, tYank + 0.6, 0.001, { o: [0, 1] }); tw(bF, tYank + 0.6, 0.001, { o: [1, 0] });
  fdFace(bF2, tYank + 0.6, 'shock'); idle(bF2, t => (t > tYank + 0.6 ? { r: 3 * Math.sin(t * 9) } : {}));
  burst(bFx, 14, bL._port.x, bL._port.y, tYank + 0.02, 160, 3); sfx('zap', tYank, 0.5); sfx('whoosh', tYank, 0.6); shake(tYank + 0.05, 0.25, 12);
  fdFace(bF, tYank, 'shock');
  // «Без всякого «извлечь»»: the eject panel slides in and gets crossed out
  slideIn(bEj, W('e2', 1) - 0.1, 'right', 0.45, 400); sfx('whoosh', W('e2', 1) - 0.1, 0.3);
  bX.style.transformOrigin = '0 50%'; tw(bX, W('e2', 3), 0.25, { o: [0, 1], sx: [0, 1], r: [-8, -8] }, 'out'); sfx('slam', W('e2', 3) + 0.05, 0.5);
  mascotPose(bM, W('e2', 1) + 0.3, 'cheer');
  focus('#B > .cam', tYank + 0.3, 300, 760, 1.1, 0.5);

  // ================= C: «Результат — в конце. А откуда страх?» =================
  morphCut('#B', '#C', tC, bF2, cF, 0.6, 25);
  hide(cLbl); hide(cQm);
  tw(q1(cCl, '.dmglass'), 0, 0.001, { y: [-900, -900] });
  tw(q1(cCl, '.dmglass'), W('w0', 0), 0.32, { y: [-900, 0] }, 'in'); tw(q1(cCl, '.dmglass'), W('w0', 0) + 0.32, 0.3, { y: [0, -24] }, 'out'); tw(q1(cCl, '.dmglass'), W('w0', 0) + 0.62, 0.25, { y: [-24, 0] }, 'in');
  sfx('clink', W('w0', 0) + 0.32, 0.8); shake(W('w0', 0) + 0.34, 0.2, 9);
  slideIn(cLbl, W('w0', 1), 'down', 0.5, 200); sfx('whoosh', W('w0', 1), 0.3);
  mascotPose(cM, tC + 0.15, 'point'); mascotPose(cM, W('w0', 3), 'think');
  fdFace(cF, tC + 0.3, 'sad'); fdFace(cF, W('w0', 4), 'scared');
  idle(cF, t => (t > W('w0', 4) && t < tD + 0.5 ? { x: 3 * Math.sin(t * 60) } : {}));
  popIn(cQm, W('w0', 5), 0.4); idle(cQm, t => ({ r: 7 * Math.sin(t * 5) })); sfx('pop', W('w0', 5), 0.4);
  focus('#C > .cam', W('w0', 1), 540, 980, 1.14, 0.7);

  // ================= D: «Раньше Windows не спешила писать на флешку. Она складывала файлы в карман — в память компьютера, и дописывала потом.
  //                     Выдернул раньше времени — всё, что в кармане, пропало.» =================
  tCircle('#C', '#D', tD, 540, 900);
  hide(dChip); hide(dWin); dPh.forEach(p => hide(p)); hide(dMem); hide(dClock); hide(dGone);
  slideIn(dChip, tD + 0.15, 'left', 0.55, 300); sfx('whoosh', tD + 0.15, 0.3);
  slideIn(dWin, W('w1', 1), 'up', 0.45, 120); sfx('blip', W('w1', 1), 0.35);
  mascotPose(dM, tD + 0.2, 'pointUp'); fdFace(dF, 0, 'rest');
  // «не спешила писать»: the drive waits with its mouth open, nothing comes
  fdFace(dF, W('w1', 3), 'sad'); idle(dF, t => (t > W('w1', 3) && t < W('w2', 0) ? { r: 2 * Math.sin(t * 8) } : {}));
  // «складывала файлы в карман»: five photos arc from the screen into the pocket
  const dLs = dL._scr, dPkR = dPkF.getBoundingClientRect();
  dPh.forEach((p, k) => { const t0 = W('w2', 1) + k * 0.22, sx = dLs.x + dLs.w / 2 - 38 - parseFloat(p.style.left), sy = dLs.y + dLs.h / 2 - 45 - parseFloat(p.style.top);
    tw(p, t0, 0.06, { o: [0, 1] }, 'lin'); arc(p, t0, 0.5, sx, sy, 180, 40); sfx('pop', t0 + 0.45, 0.3); });
  tw(dPkF, W('w2', 4), 0.12, { sy: [1, 1.06] }, 'out'); tw(dPkF, W('w2', 4) + 0.12, 0.35, { sy: [1.06, 1] }, 'back');
  slideIn(dMem, W('w2', 6), 'down', 0.5, 160); sfx('whoosh', W('w2', 6), 0.3); mascotPose(dM, W('w2', 4), 'point');
  focus('#D > .cam', W('w2', 6), 530, 820, 1.1, 0.6);
  // «и дописывала потом»: a clock spins, one photo crawls slowly from the pocket to the drive
  popIn(dClock, W('w3', 1), 0.35); idle(q1(dClock, '.cmin'), t => (t > W('w3', 1) ? { r: (t - W('w3', 1)) * 720 } : {})); sfx('tick', W('w3', 1), 0.5); sfx('tick', W('w3', 2), 0.5);
  const dSlow = dPh[4], dFr = dF.getBoundingClientRect();
  tw(dSlow, W('w3', 1), 1.0, { x: [0, dFr.left + 120 - parseFloat(dSlow.style.left)], y: [0, dFr.top - 40 - parseFloat(dSlow.style.top)], s: [1, 0.5] }, 'inOut');
  tw(dSlow, W('w3', 1) + 0.95, 0.12, { o: [1, 0] }, 'lin'); tw(q1(dF, '.fled'), W('w3', 1) + 0.95, 0.06, { o: [0, 1] }, 'lin'); tw(q1(dF, '.fled'), W('w3', 1) + 1.1, 0.06, { o: [1, 0] }, 'lin');
  fdFace(dF, W('w3', 2) + 0.2, 'happy'); tw(dClock, W('w4', 0) - 0.1, 0.25, { o: [1, 0] }, 'lin');
  // «Выдернул раньше времени»: the drive is yanked away to the right, the cable snaps
  const tPull = W('w4', 0) + 0.05;
  tw(dF, tPull, 0.35, { x: [0, 520], r: [0, 18], blur: [0, 6] }, 'in'); sfx('whoosh', tPull, 0.6); sfx('zap', tPull + 0.1, 0.5);
  tw(q1(dCable, '.dcl'), tPull + 0.1, 0.2, { o: [1, 0.2] }, 'lin');
  burst(dFx, 12, 650, 1170, tPull + 0.12, 140, 5);
  mascotPose(dM, tPull, 'shock');
  // «всё, что в кармане, пропало»: the pocket rips, the photos fall out, go to noise and vanish
  tw(q1(dPkF, '.pktear'), W('w4', 3), 0.15, { o: [0, 1] }, 'lin'); sfx('glitch', W('w4', 3), 0.6); shake(W('w4', 3) + 0.05, 0.3, 14);
  dPh.slice(0, 4).forEach((p, k) => { const t0 = W('w4', 4) + k * 0.1;
    tw(p, t0, 0.8, { y: [0, 420 + 60 * k], x: [0, (k - 1.5) * 60], r: [0, (k - 1.5) * 40] }, 'in');
    tw(q1(p, '.phnoise'), t0 + 0.1, 0.3, { o: [0, 1] }, 'lin'); tw(p, t0 + 0.55, 0.3, { o: [1, 0] }, 'lin'); });
  slideIn(dGone, W('w4', 7) - 0.05, 'down', 0.4, 150); sfx('slam', W('w4', 7), 0.5); shake(W('w4', 7) + 0.05, 0.25, 12);
  mascotPose(dM, W('w4', 6), 'facepalm');
  focus('#D > .cam', W('w4', 6), 530, 950, 1.1, 0.55);

  // ================= E: «Отсюда и привычка жать «извлечь».» =================
  tWhip('#D', '#E', tE);
  hide(eChip); ePops.forEach(p => hide(p));
  slideIn(eChip, tE + 0.15, 'left', 0.55, 300); sfx('whoosh', tE + 0.15, 0.3);
  mascotPose(eM, tE + 0.1, 'point');
  const arm = q1(eM, '.armR');
  const hits = []; for (let th = W('w5', 2); th < tF - 0.2; th += 0.27) hits.push(th);
  hits.forEach((th, k) => { tw(arm, th - 0.11, 0.11, { r: [-120, 20] }, 'in'); tw(arm, th + 0.04, 0.12, { r: [20, -120] }, 'out');
    tw(q1(eBtn, '.bbcap'), th, 0.05, { y: [0, 30] }, 'lin'); tw(q1(eBtn, '.bbcap'), th + 0.06, 0.14, { y: [30, 0] }, 'out');
    tw(q1(eBtn, '.bbglow'), th, 0.05, { o: [0, 1] }, 'lin'); tw(q1(eBtn, '.bbglow'), th + 0.06, 0.18, { o: [1, 0] }, 'lin');
    sfx('clink', th, 0.55); if (k < ePops.length) { slideIn(ePops[k], th + 0.03, 'right', 0.35, 260); sfx('blip', th + 0.05, 0.3); } });
  tw(arm, hits[0] - 0.3, 0.2, { r: [0, -120] }, 'out');
  idle(eM, t => (t > hits[0] && t < tF ? { y: -8 * Math.abs(Math.sin((t - hits[0]) * Math.PI / 0.27)) } : {}));
  tw(q1(eM, '.brR'), W('w5', 2), 0.2, { y: [0, -10] }, 'out');
  focus('#E > .cam', W('w5', 3), 600, 1000, 1.1, 0.6);

  // ================= F: «Но в Windows 10 и 11 по умолчанию «быстрое удаление». Файл пишется сразу на флешку, карман пустой. Цена — запись чуть медленнее.» ==
  tDrop('#E', '#F', tF);
  hide(fChip); hide(fWin); hide(fSet); hide(fSrc); hide(fL); hide($$('#F .shd')[0]); hide(fPkB); hide(fPkF); hide(fF); fPh.forEach(p => hide(p)); hide(fBar); hide(fSnail); hide(fSlow);
  tw(fFill, 0, 0.001, { sx: [0, 0] }); tw(fR1._d, 0, 0.001, { s: [0, 0] });
  slideIn(fChip, tF + 0.15, 'left', 0.55, 300); sfx('whoosh', tF + 0.15, 0.3);
  popIn(fWin, W('n1', 2), 0.4); sfx('pop', W('n1', 2), 0.4); punch(fWin, W('n1', 5), 0.1);
  slideIn(fSet, W('n1', 6), 'right', 0.55, 500); sfx('whoosh', W('n1', 6), 0.3);
  tw(fR1._d, W('n1', 8) + 0.05, 0.3, { s: [0, 1] }, 'back'); sfx('ding', W('n1', 8) + 0.05, 0.5); ringAt(fSet, 30 + 46, 86 + 48, W('n1', 8) + 0.05, 110, '#ff9a3d');
  slideIn(fSrc, W('n1', 8) + 0.2, 'left', 0.6, 500);
  mascotPose(fM, tF + 0.2, 'pointL'); mascotPose(fM, W('n1', 8), 'cheer');
  focus('#F > .cam', W('n1', 8) + 0.1, 540, 640, 1.07, 0.55);
  // n2: the panel leaves, the diagram arrives: laptop → straight into the drive, pocket stays empty
  const tN2 = W('n2', 0) - 0.15;
  tw([fSet, fWin, fSrc], tN2, 0.3, { o: [1, 0], y: [0, -80] }, 'in');
  [fL, $$('#F .shd')[0]].forEach(e => slideIn(e, tN2 + 0.1, 'left', 0.5, 300)); slideIn(fF, tN2 + 0.1, 'right', 0.5, 300); [fPkB, fPkF].forEach(e => popIn(e, tN2 + 0.2, 0.35));
  mascotPose(fM, W('n2', 0), 'point');
  const fLs = fL._scr, fFr = fF.getBoundingClientRect();
  fPh.forEach((p, k) => { const t0 = W('n2', 1) + k * 0.25, sx = fLs.x + fLs.w / 2 - 37 - 190, sy = fLs.y + fLs.h / 2 - 44 - 820, ex = fFr.left + 140 - 190, ey = fFr.top + 10 - 820;
    tw(p, t0, 0.06, { o: [0, 1] }, 'lin'); tw(p, t0, 0.55, { x: [sx, ex], y: [sy, ey], s: [1, 0.5] }, 'inOut'); idle(p, t => (t > t0 && t < t0 + 0.55 ? { y: -90 * Math.sin(Math.PI * (t - t0) / 0.55) } : {}));
    tw(p, t0 + 0.5, 0.08, { o: [1, 0] }, 'lin'); sfx('pop', t0 + 0.5, 0.3); tw(q1(fF, '.fled'), t0 + 0.5, 0.05, { o: [0, 1] }, 'lin'); tw(q1(fF, '.fled'), t0 + 0.62, 0.05, { o: [1, 0] }, 'lin'); });
  fdFace(fF, W('n2', 3), 'happy');
  // «карман пустой»: the pocket wobbles, a moth flies out
  tw(q1(fPkF, '.pkflap'), W('n2', 5), 0.12, { r: [0, -6] }, 'out'); tw(q1(fPkF, '.pkflap'), W('n2', 5) + 0.12, 0.35, { r: [-6, 0] }, 'back');
  tw(q1(fPkF, '.pkmoth'), W('n2', 5) + 0.05, 0.1, { o: [0, 1] }, 'lin'); tw(q1(fPkF, '.pkmoth'), W('n2', 5) + 0.05, 1.0, { y: [40, -160], x: [0, 60] }, 'out');
  idle(q1(fPkF, '.pkmoth'), t => ({ sy: 1 - 0.5 * Math.abs(Math.sin(t * 30)) })); tw(q1(fPkF, '.pkmoth'), W('n2', 6) + 0.6, 0.3, { o: [1, 0] }, 'lin');
  sfx('whoosh', W('n2', 5), 0.25); mascotPose(fM, W('n2', 5), 'shrug');
  focus('#F > .cam', W('n2', 5), 570, 640, 1.12, 0.5);
  // «Цена — запись чуть медленнее»: a progress bar with a snail riding it
  slideIn(fBar, W('n3', 0) - 0.1, 'down', 0.45, 160); popIn(fSnail, W('n3', 0), 0.35);
  tw(fFill, W('n3', 1), tG - W('n3', 1) + 0.3, { sx: [0, 0.8] }, 'lin');
  tw(fSnail, W('n3', 1), tG - W('n3', 1) + 0.3, { x: [0, 0.8 * 760 - 90] }, 'lin');
  slideIn(fSlow, W('n3', 2), 'right', 0.45, 300); sfx('blip', W('n3', 2), 0.35);
  mascotPose(fM, W('n3', 0), 'think');

  // ================= G: «Вставляю флешку… Все фото на месте!» =================
  morphCut('#F', '#G', tG, fF, gF, 0.6, 0);
  hide(gWin); gTh.forEach(p => hide(p)); gChk.forEach(c => hide(c)); hide(gYes);
  mascotPose(gM, tG + 0.1, 'pointL'); fdFace(gF, tG + 0.2, 'scared');
  const tIn = W('r1', 1);
  tw(gF, tIn - 0.2, 0.12, { x: [0, 40] }, 'out'); tw(gF, tIn - 0.08, 0.16, { x: [40, 0] }, 'in'); sfx('thud', tIn + 0.08, 0.6); shake(tIn + 0.1, 0.2, 8); sfx('blip', tIn + 0.3, 0.4);
  popIn(gWin, tIn + 0.35, 0.35);
  for (let k = 0; k < 8; k++) sfx('tick', tIn + 0.4 + k * 0.07, 0.3);
  gTh.forEach((p, k) => { const t = W('r1', 2) + k * 0.1; popIn(p, t, 0.3); sfx('pop', t, 0.3); popIn(gChk[k], t + 0.15, 0.3); });
  slideIn(gYes, W('r1', 5) - 0.1, 'up', 0.45, 150); sfx('ding', W('r1', 5), 0.6);
  burst(gFx, 26, 330, 760, W('r1', 5), 440, 17, 'conf', 160);
  fdFace(gF, W('r1', 3), 'happy'); mascotPose(gM, W('r1', 2), 'shock'); mascotPose(gM, W('r1', 5), 'cheer');
  focus('#G > .cam', W('r1', 3), 440, 960, 1.1, 0.6);

  // ================= H: «Страшилка про извлечение — байт. Только дождись конца копирования и не включай в настройках «оптимальную производительность».
  //                     А ты жмёшь «извлечь»?» =================
  tSlideUp('#G', '#H', tH);
  hide(hQ); hide(hSt); hide(hC1); hide(hC2); hide(hQm);
  slideIn(hQ, W('v1', 0) - 0.05, 'left', 0.5, 500); sfx('whoosh', W('v1', 0), 0.35);
  mascotPose(hM, tH + 0.1, 'think'); fdFace(hF, tH + 0.2, 'rest');
  const tSt = W('v1', 3) - 0.02;
  tw(hM, tSt - 0.42, 0.22, { y: [0, -90] }, 'out'); tw(hM, tSt - 0.2, 0.18, { y: [-90, 0] }, 'in'); mascotPose(hM, tSt - 0.45, 'pointUp', 0.25); mascotPose(hM, tSt - 0.18, 'point', 0.18);
  stamp(hSt, tSt, -7, 26); burst(hFx, 24, 540, 370, tSt + 0.05, 420, 61, 'conf', 140); sfx('ding', tSt + 0.2, 0.4);
  tw(hQ, tSt + 0.05, 0.12, { o: [1, 0] }, 'lin');
  mascotPose(hM, tSt + 0.4, 'cheer'); fdFace(hF, tSt + 0.3, 'happy'); jump(hF, tSt + 0.4);
  slideIn(hC1, W('v2', 0) - 0.05, 'left', 0.5, 400); sfx('whoosh', W('v2', 0), 0.3); mascotPose(hM, W('v2', 0), 'pointUp');
  slideIn(hC2, W('v3', 1) - 0.05, 'right', 0.5, 400); sfx('whoosh', W('v3', 1), 0.3); mascotPose(hM, W('v3', 1), 'point');
  focus('#H > .cam', W('v3', 5), 500, 700, 1.06, 0.5);
  popIn(hQm, W('ask', 2), 0.4); idle(hQm, t => ({ r: 6 * Math.sin(t * 5) })); sfx('pop', W('ask', 2), 0.4);
  mascotPose(hM, W('ask', 0), 'wave'); fdFace(hF, W('ask', 1), 'wink');
  tw([hSt, hQm, hC1, hC2, hF], tLoop + 0.02, 0.3, { o: [1, 0] }, 'in');
  loopTo('#A2', tLoop); tw(hM, tLoop + 0.3, 0.001, { o: [1, 0] }); tw($$('#H .mshd'), tLoop + 0.3, 0.001, { o: [1, 0] });
  function jump(el, t, h = 70, d = 0.45) {
    tw(el, t - 0.12, 0.12, { sy: [1, 0.86], sx: [1, 1.08] }, 'out');
    tw(el, t, d / 2, { y: [0, -h], sy: [0.86, 1.08], sx: [1.08, 0.95] }, 'out');
    tw(el, t + d / 2, d / 2, { y: [-h, 0], sy: [1.08, 1], sx: [0.95, 1] }, 'in');
    tw(el, t + d, 0.08, { sy: [1, 0.88], sx: [1, 1.1] }, 'out'); tw(el, t + d + 0.08, 0.3, { sy: [0.88, 1], sx: [1.1, 1] }, 'back');
  }
}, {});
