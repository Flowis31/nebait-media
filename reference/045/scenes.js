// 045 «Мегапиксели, часть 2» — Как это работает (короткий, пн 14.12.2026). Стиль: проверка мифа на глазах.
// Маскот ночью жмёт кнопку один раз; пиксель-ведёрко ловит пару капель; один снимок — каша в точках; телефон снимает кадр за кадром,
// капли из маленьких вёдер сливаются в одно, точки гаснут; шутка — памятник с голубем; Google: до 15 кадров; штамп БАЙТ; вопрос; Миф №4.
TIMING.words.forEach(w => { w.d = w.d.replace(/\s—$/, ''); });
boot(() => {
  const mk = (par, cls, html) => { const d = document.createElement('div'); d.className = cls; if (html) d.innerHTML = html; (typeof par === 'string' ? $(par) : par).appendChild(d); return d; };
  const clamp = x => Math.max(0, Math.min(1, x));
  const place = (el, x, y, w, h) => { el.style.left = x + 'px'; el.style.top = y + 'px'; if (w) el.style.width = w + 'px'; if (h) el.style.height = h + 'px'; return el; };
  const easeIO = x => (x = clamp(x), x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  const W = (k, i) => wt(k, i);
  const jump = (el, t, h = 80, d = 0.5, shd = null) => {
    tw(el, t - 0.12, 0.12, { sy: [1, 0.86], sx: [1, 1.08] }, 'out');
    tw(el, t, d / 2, { y: [0, -h], sy: [0.86, 1.08], sx: [1.08, 0.95] }, 'out');
    tw(el, t + d / 2, d / 2, { y: [-h, 0], sy: [1.08, 1], sx: [0.95, 1] }, 'in');
    tw(el, t + d, 0.08, { sy: [1, 0.88], sx: [1, 1.1] }, 'out'); tw(el, t + d + 0.08, 0.3, { sy: [0.88, 1], sx: [1.1, 1] }, 'back');
    if (shd) { tw(shd, t, d / 2, { s: [1, 0.6], o: [1, 0.5] }, 'out'); tw(shd, t + d / 2, d / 2, { s: [0.6, 1], o: [0.5, 1] }, 'in'); }
  };
  const burst = (par, n, x, y, t, dist = 220, seed = 0, cls = 'spark', fall = 0) => {
    const cols = ['#ffd34d', '#ff3b5c', '#5fffc8', '#7dff8a', '#ff7ad0'];
    for (let k = 0; k < n; k++) { const s = mk(par, cls); if (cls === 'conf') s.style.background = cols[k % 5]; place(s, x - 12, y - 14);
      const a = 2 * Math.PI * (k / n + 0.13 * hash(k + seed)), d = dist * (0.6 + 0.4 * hash(k * 3 + seed));
      hide(s); tw(s, t, 0.06, { o: [0, 1] }, 'lin');
      tw(s, t, 0.8, { x: [0, Math.cos(a) * d], y: [0, Math.sin(a) * d + fall], r: [0, 360 * (hash(k + 9) - 0.5) * 2], s: [1.2, 0.5] }, 'out'); tw(s, t + 0.6, 0.25, { o: [1, 0] }, 'lin'); } };
  const ringAt = (par, x, y, t, sz = 110, col = '#fff') => { const r = mk(par, 'ring'); r.style.borderColor = col; place(r, x - sz / 2, y - sz / 2, sz, sz); hide(r);
    tw(r, t, 0.05, { o: [0, 1] }, 'lin'); tw(r, t, 0.45, { s: [0.4, 1.7] }, 'out'); tw(r, t + 0.25, 0.2, { o: [1, 0] }, 'lin'); };
  // a falling drop of light: from (x, y0) into (x, y1) at t
  const dropAt = (par, x, y0, y1, t, d = 0.42) => { const p = mk(par, 'drop'); place(p, x - 17, y1 - 23); hide(p);
    tw(p, t, 0.04, { o: [0, 1] }, 'lin'); tw(p, t, d, { y: [y0 - y1, 0], sy: [1.2, 1] }, 'in'); tw(p, t + d - 0.02, 0.12, { o: [1, 0], sx: [1, 1.8], sy: [1, 0.4] }, 'lin');
    sfx('blip', t + d, 0.25); return p; };
  const shutter = (sc, t) => { tw(sc + ' .shut', t, 0.08, { s: [1, 0.78] }, 'in'); tw(sc + ' .shut', t + 0.08, 0.3, { s: [0.78, 1] }, 'back');
    tw(sc + ' .flashScr', t + 0.04, 0.04, { o: [0, 0.9] }, 'lin'); tw(sc + ' .flashScr', t + 0.08, 0.3, { o: [0.9, 0] }, 'lin'); sfx('tick', t + 0.04, 0.6); };

  // ---------- world ----------
  $('#far').innerHTML = nightSkySVG(3400, 1320, 4); $('#mid').innerHTML = parkMidSVG(3400, 1360); $('#moonL').innerHTML = moonSVG('L', false);
  dof('#far', 3); dof('#mid', 1.4);
  for (let k = 0; k < 22; k++) { const m = mk('#motes', 'mote'); place(m, 60 + hash(k * 3.1) * 960, 200 + hash(k * 7.7) * 1100); const ph = hash(k) * 6.28, sp = 1 + (k % 3);
    idle(m, t => ({ x: 30 * Math.sin(W2 * sp * t + ph), y: -40 * Math.sin(W2 * (sp + 1) * t + ph * 2), s: 0.6 + 0.6 * hash(k + 2) })); }
  lookFX({ grain: 0.11, tint: 'transparent' });

  // ---------- props ----------
  $('.a-ph').innerHTML = phonePropSVG('a', viewfinderScreen());
  $('.b-px').innerHTML = pixelSVG('b', '#5fffc8'); 
  $('.c-ph').innerHTML = photoSVG('c');
  $('.d-lamp1').innerHTML = streetLampSVG('d1'); $('.d-lamp2').innerHTML = streetLampSVG('d2'); $('.d-ph').innerHTML = phonePropSVG('d', viewfinderScreen()); $('.d-stack').innerHTML = frameCard(0);
  $('.e-big').innerHTML = pixelSVG('e', '#5fffc8'); $('.e-photo').innerHTML = photoSVG('e');
  $('.f-ped').innerHTML = pedestalSVG('f', 'ЗАМРИ'); $('.f-ph').innerHTML = phonePropSVG('f', viewfinderScreen('НЕ ДВИГАЙТЕСЬ')); $('.f-pg').innerHTML = pigeonSVG('f'); $('.f-lamp').innerHTML = streetLampSVG('f');
  $('.g-ph').innerHTML = phonePropSVG('g', viewfinderScreen());
  $('.h-ph').innerHTML = photoSVG('h');
  $$('.mm').forEach((el, i) => el.innerHTML = mascotSVG('m' + i));
  // small buckets in E
  const smX = [40, 230, 420, 610, 800], sm = smX.map((x, k) => { const b = mk('#E .cam', 'e-sm', pixelSVG('s' + k, '#5fffc8')); place(b, x, 290); return b; });
  // fan of 15 frames in G (around the phone)
  const fan = []; for (let k = 0; k < 15; k++) { const c = mk('#G .g-fan', 'g-fc', frameCard(k + 1)); fan.push(c); }
  // loop clone = A's frame-0 pose (own gradient ids)
  $('#A2').innerHTML = $('#A').innerHTML; $('#A2 .a-ph').innerHTML = phonePropSVG('a2', viewfinderScreen()); $('#A2 .a-m').innerHTML = mascotSVG('a2m');
  mascotLife(); mascotTalk();

  // ---------- cuts, camera, parallax, grade ----------
  const cut = k => L(k).t0 - 0.12;
  const tB = cut('p1'), tC = cut('p3'), tD = cut('m1'), tE = cut('m2'), tF = cut('j1'), tG = cut('v1'), tH = cut('v2'), tI = cut('qq'), tLoop = TOTAL - 0.55;
  const CUTS = [0, tB, tC, tD, tE, tF, tG, tH, tI], IDS = ['#A', '#B', '#C', '#D', '#E', '#F', '#G', '#H', '#I'];
  sceneCuts(IDS, CUTS);
  IDS.forEach((s, i) => { if (s === '#D') return; const t0 = CUTS[i] + (i ? 0.25 : 0.5), t1 = i < IDS.length - 1 ? CUTS[i + 1] + 0.3 : TOTAL; tw(s + ' > .cam', t0, t1 - t0, { s: [1, 1.06] }, 'lin'); });
  tw('#A2 > .cam', 0, 0.001, { s: [1, 1] });
  IDS.forEach((s, i) => { if (i) handheld(s + ' > .cam', 6, i * 1.7); });
  const camX = t => { let x = 0; CUTS.forEach((c, i) => { if (i) x += 200 * easeIO((t - c + 0.35) / 0.7); }); x -= 1600 * easeIO((t - tLoop) / 0.5); return x; };
  custom(t => {
    const x = camX(t);
    $('#far').style.transform = `translate(${(-x * 0.12).toFixed(1)}px,0)`;
    $('#moonL').style.transform = `translate(${(-x * 0.05).toFixed(1)}px,0)`;
    $('#mid').style.transform = `translate(${(-x * 0.5).toFixed(1)}px,0)`;
    $('#tiles').style.transform = `translate(${(-(x * 0.9) % 242).toFixed(1)}px,0)`;
  });
  grade(0, 'transparent'); grade(tB, 'rgba(95,255,200,.10)'); grade(W('p2', 1), 'rgba(40,30,120,.22)'); grade(tC, 'rgba(255,59,92,.12)'); grade(tD, 'rgba(255,214,140,.12)');
  grade(tE, 'rgba(95,255,200,.14)'); grade(tF, 'rgba(160,170,200,.25)'); grade(tG, 'rgba(255,225,77,.14)'); grade(tH, 'rgba(255,59,92,.18)'); grade(tI, 'rgba(95,255,200,.12)'); grade(tLoop + 0.3, 'transparent');
  $$('.mm').forEach((m, i) => { if (!m.closest('#A') && !m.closest('#A2') && !m.closest('#F')) idle(m, t => ({ y: 6 * Math.sin(W2 * 16 * t + i), r: 1.4 * Math.sin(W2 * 8 * t + i) })); });
  $$('.slglow').forEach((g, i) => idle(g, t => ({ s: 1 + 0.06 * Math.sin(W2 * 20 * t + i) })));

  // ================= A: hook — «Нажал кнопку один раз. Сколько фото снял телефон?» (the flash already fires on frame 0) =================
  tw('#A', 0, 0.5, { s: [1.13, 1] }, 'out5'); sfx('impact', 0.02);
  tw('#A .a-flash', 0, 0.45, { o: [0.75, 0] }, 'lin'); tw('#A .flashScr', 0, 0.4, { o: [0.9, 0] }, 'lin'); tw('#A .shut', 0, 0.3, { s: [0.78, 1] }, 'back');
  tw('#A .a-chip', 0, 0.001, { x: [0, 0] }); punch('#A .a-chip', 0.3, 0.1);
  mascotPose('#A .a-m', 0, 'pointL', 0.01);
  punch('#A .a-t1', W('hook', 2), 0.14); sfx('ding', W('hook', 2) + 0.05, 0.35);
  shutter('#A', W('hook', 2) - 0.05); tw('#A .a-flash', W('hook', 2), 0.4, { o: [0.5, 0] }, 'lin');
  tw('#A .a-ph', W('hook', 2) - 0.05, 0.1, { y: [0, 10] }, 'in'); tw('#A .a-ph', W('hook', 2) + 0.05, 0.3, { y: [10, 0] }, 'back');
  const qA = mk('#A .cam', 'qm'); qA.textContent = '?'; place(qA, 110, 760); hide(qA); popIn(qA, W('hook', 5), 0.3); sfx('pop', W('hook', 5), 0.4);
  punch('#A .a-t2', W('hook', 4), 0.12);
  mascotPose('#A .a-m', W('hook', 4), 'think'); mascotPose('#A .a-m', W('hook', 7), 'shrug');
  jump('#A .a-m', W('hook', 6), 45, 0.4, '#A .a-shd2');

  // ================= B: medium — «Пиксель в камере — ведёрко для света. А ночью в него падает пара капель.» =================
  tCircle('#A', '#B', tB, 450, 760);
  hide('.b-chip'); hide('.b-chip2');
  const pxB = '.b-px .pxfill';
  tw(pxB, 0, 0.001, { sy: [0.12, 0.12] });
  popIn('.b-px', tB + 0.05, 0.4, 0.4); sfx('pop', tB + 0.1, 0.4);
  slideIn('.b-chip', W('p1', 0), 'left', 0.6, 600); sfx('whoosh', W('p1', 0), 0.3);
  [W('p1', 3), W('p1', 4), W('p1', 5)].forEach((tk, k) => { dropAt('#B .cam', 460 + k * 50, 120, 660, tk - 0.35); tw(pxB, tk + 0.05, 0.3, { sy: [0.12 + 0.12 * k, 0.24 + 0.12 * k] }, 'out'); });
  tw('.b-px .pxglow', W('p1', 3), 0.3, { o: [0, 0.9] }, 'lin'); tw('.b-px .pxglow', W('p1', 5) + 0.3, 0.3, { o: [0.9, 0] }, 'lin');
  tw('.b-px .pxsmile', W('p1', 3), 0.3, { sy: [1, 1.3] }, 'back');
  // night falls: the bucket empties, the moon rises, just two drops
  slideOut('.b-chip', W('p2', 0), 'left', 0.35, 600); slideIn('.b-chip2', W('p2', 1), 'left', 0.6, 600); sfx('whoosh', W('p2', 1), 0.3);
  tw('#moonL .mnglow', W('p2', 1) - 0.1, 0.3, { s: [1, 1.5] }, 'out'); tw('#moonL .mnglow', W('p2', 1) + 0.3, 0.6, { s: [1.5, 1] }, 'inOut'); sfx('riser2', W('p2', 0), 0.4);
  tw('.b-px', W('p2', 0), 0.25, { r: [0, -16] }, 'out'); tw('.b-px', W('p2', 1) + 0.15, 0.35, { r: [-16, 0] }, 'back');
  tw(pxB, W('p2', 0) + 0.05, 0.3, { sy: [0.48, 0.02] }, 'in');
  dropAt('#B .cam', 490, 120, 660, W('p2', 5) - 0.35); dropAt('#B .cam', 540, 120, 660, W('p2', 6) - 0.3);
  tw(pxB, W('p2', 5) + 0.1, 0.2, { sy: [0.02, 0.05] }, 'out'); tw(pxB, W('p2', 6) + 0.15, 0.2, { sy: [0.05, 0.08] }, 'out');
  tw('.b-px .pxsmile', W('p2', 4), 0.3, { sy: [1.3, -0.8] }, 'out'); tw('.b-px .pxtear', W('p2', 6), 0.3, { o: [0, 1], y: [0, 20] }, 'out');
  mascotPose('.b-m', W('p1', 0), 'pointL'); mascotPose('.b-m', W('p1', 3), 'cheer'); mascotPose('.b-m', W('p2', 1), 'pointUp'); mascotPose('.b-m', W('p2', 5), 'sad');
  focus('#B > .cam', W('p2', 5), 510, 700, 1.15, 0.6);

  // ================= C: close — «Один снимок — тёмная каша в точках.» =================
  tZoom('#B', '#C', tC);
  hide('.c-chip'); slideIn('.c-chip', W('p3', 0), 'left', 0.6, 600); sfx('whoosh', W('p3', 0), 0.3);
  tw('.c-ph .phnoise', 0, 0.001, { o: [1, 1] });
  idle('.c-ph .phnoise', t => ({ x: 4 * Math.sin(t * 61), y: 3 * Math.cos(t * 47) }));
  tw('.c-ph', tC, 0.5, { r: [-8, -3], s: [0.8, 1] }, 'back'); sfx('glitch', W('p3', 2), 0.5);
  punch('.c-ph', W('p3', 3), 0.08); punch('.c-ph', W('p3', 5), 0.08);
  mascotPose('.c-m', W('p3', 0), 'pointUp'); mascotPose('.c-m', W('p3', 3), 'facepalm'); jump('.c-m', W('p3', 5), 30, 0.36);
  focus('#C > .cam', W('p3', 3), 540, 620, 1.12, 0.6);

  // ================= D: wide — «Поэтому после нажатия телефон снимает кадр за кадром» (camera pulls back to the whole park) =================
  tCircle('#C', '#D', tD, 460, 990);
  hide('.d-chip'); hide('.d-stack');
  tw('#D > .cam', tD - 0.1, 1.3, { s: [2.4, 1], x: [160, 0], y: [-120, 0] }, 'inOut'); tw('#D > .cam', tD + 1.2, tE - tD - 0.9, { s: [1, 1.05] }, 'lin');
  slideIn('.d-chip', W('m1', 4), 'left', 0.6, 600); sfx('whoosh', W('m1', 4), 0.3);
  shutter('#D', W('m1', 2));
  const fT0 = W('m1', 3), fT1 = we('m1', 7) + 0.05, NF = 9;
  for (let k = 0; k < NF; k++) { const tk = fT0 + (fT1 - fT0) * k / (NF - 1), c = mk('#D .cam', 'fc', frameCard(k + 20)); place(c, 700, 930 - k * 6); hide(c);
    tw(c, tk, 0.04, { o: [0, 1] }, 'lin'); tw(c, tk, 0.4, { x: [-260, (hash(k) - 0.5) * 16], y: [-10, 0], s: [0.3, 1], r: [-30, (hash(k * 3) - 0.5) * 14] }, 'out');
    tw('.d-ph .flashScr', tk, 0.04, { o: [0, 0.8] }, 'lin'); tw('.d-ph .flashScr', tk + 0.05, 0.12, { o: [0.8, 0] }, 'lin'); sfx('tick', tk, 0.45); }
  tw('.d-stack', fT1 + 0.25, 0.05, { o: [0, 1] }, 'lin'); place($('.d-stack'), 700, 930 - NF * 6);
  idle('.d-ph', t => (t > fT0 && t < fT1) ? { r: 1.5 * Math.sin(t * 30) } : {});
  mascotPose('.d-m', tD + 0.1, 'hold'); mascotPose('.d-m', W('m1', 5), 'shock'); mascotPose('.d-m', W('m1', 7), 'pointUp');

  // ================= E: close — «и складывает: капли сливаются в одно ведро, а точки гаснут.» =================
  morphCut('#D', '#E', tE, '.d-stack', '.e-photo', 0.6, 0);
  hide('.e-chip'); slideIn('.e-chip', W('m2', 1), 'left', 0.6, 600); sfx('whoosh', W('m2', 1), 0.3);
  const pxE = '.e-big .pxfill'; tw(pxE, 0, 0.001, { sy: [0.04, 0.04] });
  tw('.e-photo .phnoise', 0, 0.001, { o: [1, 1] }); idle('.e-photo .phnoise', t => ({ x: 3 * Math.sin(t * 61) }));
  sm.forEach((b, k) => { const tk = W('m2', 1) + k * 0.08; tw(b, tk, 0.05, { o: [0, 1] }, 'lin'); tw(b, tk, 0.4, { y: [-320, 0] }, 'back'); tw(b.querySelector('.pxfill'), 0, 0.001, { sy: [0.1, 0.1] }); sfx('pop', tk + 0.3, 0.25); });
  hide(sm);
  const tP0 = W('m2', 2) - 0.05, tP1 = we('m2', 6);
  sm.forEach((b, k) => { const dir = smX[k] + 75 < 500 ? 1 : -1, tk = tP0 + k * 0.12;
    tw(b, tk, 0.3, { r: [0, dir * (k === 2 ? 0 : 100)], y: [0, k === 2 ? 40 : 60] }, 'out'); tw(b.querySelector('.pxfill'), tk + 0.3, 0.4, { sy: [0.1, 0] }, 'in');
    for (let j = 0; j < 2; j++) { const p = mk('#E .cam', 'drop'), x0 = smX[k] + 75, td = tk + 0.25 + j * 0.16; place(p, 483 + (j - 0.5) * 30, 600); hide(p);
      tw(p, td, 0.04, { o: [0, 1] }, 'lin'); tw(p, td, 0.5, { x: [x0 - 500, 0] }, 'lin'); tw(p, td, 0.5, { y: [-190, 0] }, 'in'); tw(p, td + 0.48, 0.1, { o: [1, 0] }, 'lin'); sfx('blip', td + 0.5, 0.2); }
    tw(b, tP1 + 0.2, 0.35, { r: [dir * (k === 2 ? 0 : 100), 0], y: [k === 2 ? 40 : 60, 0] }, 'back'); });
  tw(pxE, tP0 + 0.35, tP1 - tP0 + 0.4, { sy: [0.04, 0.9] }, 'out'); sfx('riser', tP0, 0.35);
  tw('.e-big .pxglow', tP1 - 0.2, 0.4, { o: [0, 1] }, 'lin'); tw('.e-big .pxsmile', tP1, 0.3, { sy: [1, 1.4] }, 'back'); punch('.e-big', we('m2', 6), 0.1); sfx('ding', we('m2', 6), 0.45);
  tw('.e-photo .phnoise', W('m2', 8), we('m2', 9) - W('m2', 8) + 0.2, { o: [1, 0] }, 'out'); punch('.e-photo', we('m2', 9), 0.12); sfx('coin', we('m2', 9), 0.5);
  burst('#E .cam', 12, 910, 1010, we('m2', 9), 200, 7);
  mascotPose('.e-m', W('m2', 1), 'pointUp'); mascotPose('.e-m', W('m2', 5), 'point'); mascotPose('.e-m', W('m2', 9), 'cheer');
  focus('#E > .cam', W('m2', 8), 760, 940, 1.12, 0.55);

  // ================= F: wide joke — «Вот зачем он просит замереть, как памятник.» (statue on a pedestal, a pigeon lands on his head) =================
  tDrop('#E', '#F', tF);
  $('.f-m').style.filter = 'saturate(.2) brightness(.92) sepia(.25)';
  mascotPose('.f-m', tF - 0.4, 'hold', 0.01); mascotQuiet('.f-m', tF - 0.4, tG + 0.5);
  hide('.f-pg');
  tw('.f-ph', W('j1', 2), 0.12, { s: [1, 1.1] }, 'out'); tw('.f-ph', W('j1', 2) + 0.12, 0.3, { s: [1.1, 1] }, 'back'); sfx('blip', W('j1', 2), 0.4);
  const tPg = W('j1', 3) - 0.1, tLand = W('j1', 5);
  tw('.f-pg', tPg, 0.05, { o: [0, 1] }, 'lin'); tw('.f-pg', tPg, tLand - tPg, { x: [620, 0] }, 'lin'); tw('.f-pg', tPg, tLand - tPg, { y: [-520, 0] }, 'out');
  idle('.f-pg .pgwing', t => (t > tPg && t < tLand) ? { r: 28 * Math.sin(t * 40) } : {}); sfx('whoosh', tPg, 0.4);
  tw('.f-pg', tLand, 0.08, { sy: [1, 0.86] }, 'out'); tw('.f-pg', tLand + 0.08, 0.25, { sy: [0.86, 1] }, 'back'); sfx('thud', tLand, 0.35);
  [W('j1', 6), W('j1', 6) + 0.35, W('j1', 6) + 0.7].forEach(tk => { tw('.f-pg .pghead', tk, 0.08, { r: [0, 30] }, 'in'); tw('.f-pg .pghead', tk + 0.08, 0.18, { r: [30, 0] }, 'out'); sfx('tick', tk + 0.08, 0.4); });
  tw('.f-m .pup', tLand + 0.1, 0.3, { y: [0, -9], x: [0, -3] }, 'out');
  tw('.f-ped .pdplate', W('j1', 4), 0.2, { s: [1, 1.12] }, 'out'); tw('.f-ped .pdplate', W('j1', 4) + 0.2, 0.3, { s: [1.12, 1] }, 'back');
  focus('#F > .cam', tLand, 540, 640, 1.2, 0.7);

  // ================= G: close — «У телефона Google ночью одно нажатие — до пятнадцати кадров.» =================
  tWhip('#F', '#G', tG, 0.46, 1);
  hide('.g-src'); slideIn('.g-src', W('v1', 2), 'right', 0.7, 700); sfx('whoosh', W('v1', 2), 0.35);
  shutter('#G', W('v1', 5));
  const tC0 = W('v1', 6) - 0.05, tC1 = we('v1', 7);
  fan.forEach((c, k) => { const tk = tC0 + (tC1 - tC0) * k / 14, a = -75 + k * (150 / 14); hide(c);
    tw(c, tk, 0.04, { o: [0, 1] }, 'lin'); tw(c, tk, 0.4, { r: [0, a], s: [0.4, 1] }, 'back'); if (k % 3 === 0) sfx('tick', tk, 0.4); });
  const gn = $('.g-n i'); custom(t => { const v = t < tC0 ? 1 : Math.max(1, Math.round(15 * clamp((t - tC0) / (tC1 - tC0)))); const s = '' + v; if (gn.textContent !== s) gn.textContent = s; });
  const gsub = $('.g-sub'); custom(t => { const s = t >= W('v1', 6) ? 'КАДРОВ' : 'НАЖАТИЕ'; if (gsub.textContent !== s) gsub.textContent = s; });
  punch('.g-n', W('v1', 4), 0.1); punch('.g-n', tC1 + 0.02, 0.16); punch('.g-sub', W('v1', 6), 0.12); sfx('ding', tC1, 0.5);
  mascotPose('.g-m', W('v1', 0), 'pointL'); mascotPose('.g-m', W('v1', 4), 'pointUp'); mascotPose('.g-m', W('v1', 7), 'shock'); jump('.g-m', W('v1', 7) + 0.1, 50, 0.4);
  focus('#G > .cam', tC1, 540, 560, 1.1, 0.45);

  // ================= H: «Одно фото? Байт.» =================
  morphCut('#G', '#H', tH, fan[7], '.h-ph', 0.55, 0);
  hide('.h-st'); hide('.h-strike'); hide('.h-t');
  popIn('.h-t', W('v2', 0), 0.35); sfx('pop', W('v2', 0), 0.4);
  mascotPose('.h-m', W('v2', 0), 'think');
  const tSt = W('v2', 2) - 0.02;
  mascotPose('.h-m', tSt - 0.45, 'pointUp'); tw('.h-m', tSt - 0.42, 0.22, { y: [0, -90] }, 'out'); tw('.h-m', tSt - 0.2, 0.18, { y: [-90, 0] }, 'in'); mascotPose('.h-m', tSt - 0.18, 'point', 0.18);
  stamp('.h-st', tSt, -7, 26); burst('.v-fx', 22, 540, 340, tSt + 0.05, 420, 61, 'conf', 140);
  tw('.h-strike', tSt + 0.1, 0.06, { o: [0, 1] }, 'lin'); tw('.h-strike', tSt + 0.1, 0.3, { sx: [0, 1] }, 'out'); sfx('zap', tSt + 0.12, 0.4);
  mascotPose('.h-m', tSt + 0.45, 'shrug');

  // ================= I: close — «А ты ночью замираешь? Подпишись — в четверг Миф номер четыре.» =================
  tCircle('#H', '#I', tI, 540, 860);
  hide('.i-q'); hide('.i-chip');
  popIn('.i-q', W('qq', 3), 0.3); sfx('pop', W('qq', 3), 0.4);
  slideIn('.i-chip', W('cta', 1), 'left', 0.6, 600); sfx('whoosh', W('cta', 1), 0.35);
  mascotPose('.i-m', tI + 0.1, 'wave'); mascotPose('.i-m', W('qq', 3), 'think'); mascotPose('.i-m', W('cta', 0), 'point'); mascotPose('.i-m', W('cta', 3), 'cheer');
  tw('#I .i-q, #I .i-chip, #I .shd', tLoop + 0.05, 0.3, { o: [1, 0] }, 'in');
  loopTo('#A2', tLoop); tw('#I .i-m', tLoop + 0.3, 0.001, { o: [1, 0] });
}, { noCaption: ['hook'] });
