// 042 «Пароль, часть 2» — Как это работает (короткий, пн 07.12.2026). Стиль: проверка мифа на глазах.
// Маскот меняет пароль по графику (skibiditoilet → 1 → 2); взломщик берёт старый из утечки и пробует похожие; университет, 41%;
// штамп БАЙТ; NIST запрещает смену по графику — только после утечки. Свой мир: ночной офис (город за стеклом, шкафы, растения).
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
    const cols = ['#ffd34d', '#ff3b5c', '#5fe0ff', '#7dff8a', '#ff7ad0'];
    for (let k = 0; k < n; k++) { const s = mk(par, cls); if (cls === 'conf') s.style.background = cols[k % 5]; place(s, x - 12, y - 14);
      const a = 2 * Math.PI * (k / n + 0.13 * hash(k + seed)), d = dist * (0.6 + 0.4 * hash(k * 3 + seed));
      hide(s); tw(s, t, 0.06, { o: [0, 1] }, 'lin');
      tw(s, t, 0.8, { x: [0, Math.cos(a) * d], y: [0, Math.sin(a) * d + fall], r: [0, 360 * (hash(k + 9) - 0.5) * 2], s: [1.2, 0.5] }, 'out'); tw(s, t + 0.6, 0.25, { o: [1, 0] }, 'lin'); } };
  const ringAt = (par, x, y, t, sz = 110, col = '#fff') => { const r = mk(par, 'ring'); r.style.borderColor = col; place(r, x - sz / 2, y - sz / 2, sz, sz); hide(r);
    tw(r, t, 0.05, { o: [0, 1] }, 'lin'); tw(r, t, 0.45, { s: [0.4, 1.7] }, 'out'); tw(r, t + 0.25, 0.2, { o: [1, 0] }, 'lin'); };
  const PW = 'skibiditoilet';

  // ---------- world ----------
  $('#far').innerHTML = skylineSVG(3400, 1300, 5); $('#mid').innerHTML = officeMidSVG(3400, 1380);
  $('#mid').style.clipPath = 'polygon(0 0,960px 0,960px 100%,0 100%,0 0,2440px 0,3400px 0,3400px 100%,2440px 100%,2440px 0)';
  dof('#far', 3.5); dof('#mid', 1.4);
  for (let k = 0; k < 20; k++) { const m = mk('#motes', 'mote'); place(m, 60 + hash(k * 3.1) * 960, 200 + hash(k * 7.7) * 1100); const ph = hash(k) * 6.28, sp = 1 + (k % 3);
    idle(m, t => ({ x: 30 * Math.sin(W2 * sp * t + ph), y: -40 * Math.sin(W2 * (sp + 1) * t + ph * 2), s: 0.6 + 0.6 * hash(k + 2) })); }
  lookFX({ grain: 0.11, tint: 'transparent' });

  // ---------- props ----------
  $('.a-cal').innerHTML = calendarSVG('a', 'ПАРОЛЬ', '3\nМЕС', '#ff5fb0');
  $('.b-cal').innerHTML = calendarSVG('b', 'ПАРОЛЬ', '3\nМЕС', '#ff5fb0'); $('.b-lap').innerHTML = laptopSVG('b'); $('.b-f').innerHTML = pwFieldSVG('b', PW + '  ', 'НОВЫЙ ПАРОЛЬ', '#ff7ad0');
  $('.c-fold').innerHTML = folderSVG('c', 'УТЕЧКА'); $('.c-hk').innerHTML = hackerSVG('c');
  $('.d-bot').innerHTML = botSVG('d', '#ff8a6d'); $('.d-lk').innerHTML = padlockSVG('d', '#7dff8a');
  $('.e-uni').innerHTML = universitySVG('e');
  $('.f-sw').innerHTML = stopwatchSVG('f', '#ff5f6d');
  $('.g-f').innerHTML = pwFieldSVG('g', PW + '2', 'НОВЫЙ ПАРОЛЬ', '#ff7ad0'); $('.g-cal').innerHTML = calendarSVG('g', 'ПАРОЛЬ', '3\nМЕС', '#ff5fb0');
  $('.h-man').innerHTML = manualSVG('h', 'NIST', 'shield'); $('.h-cal').innerHTML = calendarSVG('h', 'ПАРОЛЬ', '3\nМЕС', '#ff5fb0'); $('.h-x').innerHTML = xMarkSVG();
  $('.h-sir').innerHTML = sirenSVG(); $('.h-ok').innerHTML = tickSVG();
  $('.i-lap').innerHTML = laptopSVG('i');
  $$('.mm').forEach((el, i) => el.innerHTML = mascotSVG('m' + i));
  // loop clone = A's frame-0 pose (own gradient ids)
  $('#A2').innerHTML = $('#A').innerHTML; $('#A2 .a-cal').innerHTML = calendarSVG('a2', 'ПАРОЛЬ', '3\nМЕС', '#ff5fb0'); $('#A2 .a-m').innerHTML = mascotSVG('a2m');
  mascotLife(); mascotTalk();
  // robot / hacker: blink + idle
  $$('.beye').forEach((e, i) => { const P = TOTAL / 7, ph = hash(i * 2.3) * P; idle(e, t => { if (t < 0.6 || t > TOTAL - 0.8) return {}; const u = (t + ph) % P; return { sy: u < 0.16 ? 1 - 0.9 * Math.sin(Math.PI * u / 0.16) : 1 }; }); });
  $$('.bant').forEach((e, i) => idle(e, t => ({ r: 6 * Math.sin(W2 * 14 * t + i) })));
  idle('.d-bot', t => ({ y: 5 * Math.sin(W2 * 12 * t), r: 0.8 * Math.sin(W2 * 6 * t) }));
  idle('.c-hk', t => ({ y: 4 * Math.sin(W2 * 14 * t), r: 1.2 * Math.sin(W2 * 7 * t) }));
  custom(t => $$('.pwcaret').forEach(c => { c.style.opacity = (Math.floor(t * 2.4) % 2) ? '0' : '1'; }));

  // ---------- cuts, camera, parallax, grade ----------
  const cut = k => L(k).t0 - 0.12;
  const tB = cut('c1'), tC = cut('m1'), tD = cut('m2'), tE = cut('s1'), tF = cut('r1'), tG = cut('v1'), tH = cut('t1'), tI = cut('qq'), tLoop = TOTAL - 0.55;
  const CUTS = [0, tB, tC, tD, tE, tF, tG, tH, tI], IDS = ['#A', '#B', '#C', '#D', '#E', '#F', '#G', '#H', '#I'];
  sceneCuts(IDS, CUTS);
  IDS.forEach((s, i) => { if (s === '#C' || s === '#E') return; const t0 = CUTS[i] + (i ? 0.25 : 0.5), t1 = i < IDS.length - 1 ? CUTS[i + 1] + 0.3 : TOTAL; tw(s + ' > .cam', t0, t1 - t0, { s: [1, 1.06] }, 'lin'); });
  tw('#A2 > .cam', 0, 0.001, { s: [1, 1] });
  IDS.forEach((s, i) => { if (i) handheld(s + ' > .cam', 6, i * 1.7); });
  const camX = t => { let x = 0; CUTS.forEach((c, i) => { if (i) x += 200 * easeIO((t - c + 0.35) / 0.7); }); x -= 1600 * easeIO((t - tLoop) / 0.5); return x; };
  custom(t => {
    const x = camX(t);
    $('#far').style.transform = `translate(${(-x * 0.15).toFixed(1)}px,0)`;
    $('#mid').style.transform = `translate(${(-x * 0.55).toFixed(1)}px,0)`;
    $('#tiles').style.transform = `translate(${(-(x * 0.9) % 202).toFixed(1)}px,0)`;
  });
  grade(0, 'transparent'); grade(tB, 'rgba(255,122,208,.10)'); grade(tC, 'rgba(255,59,92,.14)'); grade(tD, 'rgba(255,120,60,.14)'); grade(tE, 'rgba(255,225,140,.14)');
  grade(tF, 'rgba(120,140,255,.18)'); grade(tG, 'rgba(255,59,92,.18)'); grade(tH, 'rgba(125,255,138,.14)'); grade(tI, 'rgba(95,224,255,.12)'); grade(tLoop + 0.3, 'transparent');
  $$('.mm').forEach((m, i) => { if (!m.closest('#A') && !m.closest('#A2')) idle(m, t => ({ y: 6 * Math.sin(W2 * 16 * t + i), r: 1.4 * Math.sin(W2 * 8 * t + i) })); });

  // ================= A: hook — «Новый пароль каждые три месяца. Надёжнее?» (calendar already tearing pages at frame 0) =================
  tw('#A', 0, 0.5, { s: [1.13, 1] }, 'out5'); sfx('impact', 0.02);
  tw('#A .a-chip', 0, 0.001, { x: [0, 0] });   // the chip is on the thumbnail; it gets a nudge on the first word
  punch('#A .a-chip', 0.3, 0.1);
  punch('#A .a-t2', W('hook', 3), 0.12); sfx('ding', W('hook', 3) + 0.05, 0.35);
  // tear-off pages fly from the calendar, one per beat
  const pages = [0.05, 0.55, 1.05, 1.55, 2.05];
  pages.forEach((tp, k) => { const p = mk('#A .cam', 'page'); p.textContent = 'МЕС'; place(p, 422, 780); hide(p); const dir = k % 2 ? 1 : -1;
    tw(p, tp, 0.03, { o: [0, 1] }, 'lin'); tw(p, tp, 0.75, { x: [0, dir * (380 + 120 * hash(k))], y: [0, -260 - 160 * hash(k + 3)], r: [0, dir * (60 + 80 * hash(k + 5))], s: [1, 0.7] }, 'out');
    tw(p, tp + 0.5, 0.25, { o: [1, 0] }, 'lin'); sfx('whoosh', tp, 0.25); });
  tw('#A .a-cal', 0, 0.12, { r: [-3, 3] }, 'inOut'); idle('#A .a-cal', t => t < 2.6 ? { r: 2.5 * Math.sin(t * 12.6) } : {});
  const qA = mk('#A .cam', 'qm'); qA.textContent = '?'; place(qA, 160, 760); hide(qA); popIn(qA, W('hook', 5), 0.3); sfx('pop', W('hook', 5), 0.4);
  mascotPose('#A .a-m', 0.2, 'pointL'); mascotPose('#A .a-m', W('hook', 3), 'pointUp'); mascotPose('#A .a-m', W('hook', 5), 'think');
  jump('#A .a-m', W('hook', 3), 50, 0.42, '#A .a-shd2');

  // ================= B: medium — «Проверим на моём: был skibiditoilet. Через три месяца — skibiditoilet1. Потом — два.» =================
  morphCut('#A', '#B', tB, '#A .a-cal', '.b-cal', 0.6, 0);
  // the password field: suffix char (index 13) shows "1" then "2"
  const suf = $('.b-f .pwc13'); tw(suf, 0, 0.001, { o: [0, 0] });
  for (let k = 0; k < 13; k++) { const tk = W('c1', 4) - 0.1 + k * 0.035; tw('.b-f .pwc' + k, 0, 0.001, { o: [0, 0] }); tw('.b-f .pwc' + k, tk, 0.15, { o: [0, 1], s: [0.2, 1] }, 'back'); if (k % 3 === 0) sfx('tick', tk, 0.35); }
  tw('.b-f .pwcaret', 0, 0.001, { x: [-15 * 38.4, -15 * 38.4] }); tw('.b-f .pwcaret', W('c1', 4) - 0.1, 0.46, { x: [-15 * 38.4, -2 * 38.4] }, 'lin');
  tw('.b-f .pwcaret', W('c2', 3), 0.1, { x: [-2 * 38.4, -38.4] }, 'lin');
  custom(t => { const c = t >= W('c2', 5) - 0.05 ? '2' : '1'; if (suf.textContent !== c) suf.textContent = c; });
  tw(suf, W('c2', 3) + 0.05, 0.25, { o: [0, 1], s: [2.4, 1] }, 'back'); sfx('blip', W('c2', 3) + 0.05, 0.5);
  tw(suf, W('c2', 5) - 0.08, 0.1, { y: [0, -40], o: [1, 0] }, 'in'); tw(suf, W('c2', 5) + 0.02, 0.25, { y: [40, 0], o: [0, 1], s: [1.8, 1] }, 'back'); sfx('blip', W('c2', 5), 0.5);
  // calendar flips on «через три месяца» and «потом»
  [W('c2', 1), W('c2', 4)].forEach(tf => { tw('.b-cal .cpage', tf, 0.12, { sy: [1, 0] }, 'in'); tw('.b-cal .cpage', tf + 0.12, 0.2, { sy: [0, 1] }, 'back'); sfx('whoosh', tf, 0.25); punch('.b-cal', tf + 0.15, 0.12); });
  // typing arm
  idle('.b-m .armL', t => ((t > W('c1', 4) - 0.1 && t < W('c1', 4) + 0.4) || (t > W('c2', 3) && t < W('c2', 3) + 0.3) || (t > W('c2', 5) - 0.1 && t < W('c2', 5) + 0.25)) ? { r: 8 * Math.sin(t * 40) } : {});
  mascotPose('.b-m', W('c1', 0), 'pointL'); mascotPose('.b-m', W('c1', 4), 'hold'); mascotPose('.b-m', W('c2', 3) + 0.2, 'cheer'); mascotPose('.b-m', W('c2', 5) + 0.15, 'pointUp');
  jump('.b-m', W('c2', 3) + 0.25, 45, 0.4, '.b-shd2');
  focus('#B > .cam', W('c2', 3), 500, 560, 1.1, 0.55);

  // ================= C: wide — «Но старые пароли утекают.» (the leak: slips pour from a folder, a hacker catches ours) =================
  tZoom('#B', '#C', tC);
  hide('.c-chip');
  tw('#C > .cam', tC - 0.1, 1.2, { s: [1.6, 1], x: [0, 0], y: [520, 0] }, 'inOut'); tw('#C > .cam', tC + 1.15, tD - tC - 0.8, { s: [1, 1.05] }, 'lin');
  tw('.c-fold', W('m1', 1), 0.2, { r: [0, -8], sy: [1, 1.08] }, 'out'); tw('.c-fold', W('m1', 2) + 0.2, 0.4, { r: [-8, 0], sy: [1.08, 1] }, 'back');
  const NS = 46;
  for (let k = 0; k < NS; k++) { const fx = 90 + hash(k * 1.3) * 860, hy = 1220 - (1 - Math.abs(fx - 520) / 520) * 260 * (0.5 + 0.5 * hash(k * 5.1));
    const s = mk('#C .cam', 'slip'); place(s, fx - 75, hy - 27); hide(s); const tk = W('m1', 2) + k * 0.03, r0 = (hash(k * 3.3) - 0.5) * 80;
    tw(s, tk, 0.04, { o: [0, 1] }, 'lin'); tw(s, tk, 0.55, { x: [540 - fx, 0], y: [460 - hy, 0], r: [r0 * 3, r0] }, 'in'); if (k % 8 === 0) sfx('pop', tk + 0.5, 0.2); }
  sfx('riser', W('m1', 2), 0.4);
  const hit = mk('#C .cam', 'pwslip c-hit'); hit.innerHTML = PW + '<b>1</b>'; hide(hit); $('#C .cam').appendChild($('.c-hk'));
  tw(hit, W('m1', 3), 0.05, { o: [0, 1] }, 'lin'); tw(hit, W('m1', 3), 0.6, { x: [-60, 0], y: [-420, 0], r: [160, -5] }, 'out'); sfx('whoosh', W('m1', 3), 0.4);
  tw('.c-hk .hkarmR', W('m1', 3) + 0.3, 0.3, { r: [0, -60] }, 'back'); tw('.c-hk .hkarmL', W('m1', 3) + 0.3, 0.3, { r: [0, 40] }, 'back');
  ringAt('#C .cam', 790, 900, W('m1', 3) + 0.55, 200, '#ff7ad0'); sfx('ding', W('m1', 3) + 0.55, 0.4);
  slideIn('.c-chip', W('m1', 1), 'left', 0.6, 600); sfx('whoosh', W('m1', 1), 0.35);
  mascotPose('.c-m', W('m1', 0), 'pointUp'); mascotPose('.c-m', W('m1', 3), 'shock'); jump('.c-m', W('m1', 3) + 0.1, 60, 0.4);

  // ================= D: close — «Взломщик берёт старый и пробует похожие.» =================
  morphCut('#C', '#D', tD, hit, '.d-slip', 0.55, 0);
  hide('.d-chip'); slideIn('.d-chip', W('m2', 1), 'left', 0.6, 600); sfx('whoosh', W('m2', 4) - 0.1, 0.35);
  tw('.d-bot .barmR', tD, 0.35, { r: [0, -40] }, 'out');
  tw('.d-bot .bpup', W('m2', 1), 0.3, { x: [0, 10], y: [0, -10] }, 'out');
  const tries = [[PW + '1<b>!</b>', false], ['<b>S</b>k<b>1</b>biditoilet1', false], [PW + '<b>2</b>', true]];
  const tT = [W('m2', 2) + 0.05, W('m2', 4) - 0.05, W('m2', 5) - 0.05];
  tries.forEach(([txt, ok], k) => { const c = mk('#D .cam', 'try d-try', txt); place(c, 330, 280 + k * 150); const cw = c.getBoundingClientRect().width; hide(c);
    tw(c, tT[k], 0.05, { o: [0, 1] }, 'lin'); tw(c, tT[k], 0.4, { x: [-360, 0], y: [260 - k * 150 + 100, 0], s: [0.4, 1] }, 'back'); sfx('pop', tT[k], 0.45);
    const m = mk('#D .cam', 'mark', ok ? tickSVG() : xMarkSVG()); place(m, 330 + cw + 16, 287 + k * 150); hide(m); popIn(m, tT[k] + 0.25, 0.3); sfx(ok ? 'coin' : 'buzz', tT[k] + 0.25, ok ? 0.6 : 0.3); });
  const tOpen = tT[2] + 0.3;
  tw('.d-lk .shackle', 0, 0.001, { y: [0, 0] }); tw('.d-lk .shackle', tOpen, 0.25, { y: [0, -60] }, 'back'); sfx('clink', tOpen, 0.7); burst('#D .cam', 16, 840, 830, tOpen, 240, 3); shake(tOpen, 0.2, 10);
  tw('.d-bot .barmL', tOpen, 0.3, { r: [0, 110] }, 'back'); tw('.d-bot .bmouth', tOpen, 0.2, { sy: [0.25, 1] }, 'out');
  mascotPose('.d-m', W('m2', 0), 'pointL'); mascotPose('.d-m', W('m2', 4), 'think'); mascotPose('.d-m', tOpen, 'facepalm');
  focus('#D > .cam', tOpen, 820, 900, 1.14, 0.4);

  // ================= E: scale — «Учёные проверили это на паролях целого университета, где меняли раз в три месяца.» =================
  tCircle('#D', '#E', tE, 540, 760);
  hide('.e-chip'); hide('.e-src');
  // camera starts on one window and pulls back to the whole building
  tw('#E > .cam', tE - 0.1, 1.6, { s: [3.2, 1], x: [1400, 0], y: [120, 0] }, 'inOut'); tw('#E > .cam', tE + 1.5, tF - tE - 1.2, { s: [1, 1.05] }, 'lin');
  slideIn('.e-src', W('s1', 0), 'right', 0.7, 700); sfx('whoosh', W('s1', 0), 0.35);
  // windows light up in a wave on «целого университета»
  for (let k = 0; k < 18; k++) { const tk = W('s1', 5) + hash(k * 2.7) * 0.7; tw(`.e-uni .uwin${k}`, tk, 0.12, { o: [0, 0.9] }, 'lin'); if (k % 4 === 0) sfx('tick', tk, 0.35); }
  idle('.e-uni .uflag', t => ({ sx: 1 + 0.08 * Math.sin(t * 9) }));
  slideIn('.e-chip', W('s1', 9) - 0.1, 'left', 0.6, 600); sfx('whoosh', W('s1', 9), 0.35);
  // three tiny calendars flip over the building on «раз в три месяца»
  for (let k = 0; k < 3; k++) { const c = mk('#E .cam', '', calendarSVG('e' + k, 'ПАРОЛЬ', '3\nМЕС', '#ff5fb0')); place(c, 80 + k * 360, 1175, 130, 150); hide(c); popIn(c, W('s1', 10) + k * 0.12, 0.3); sfx('pop', W('s1', 10) + k * 0.12, 0.3); }
  mascotPose('.e-m', W('s1', 0), 'pointL'); mascotPose('.e-m', W('s1', 5), 'pointUp'); mascotPose('.e-m', W('s1', 9), 'think');

  // ================= F: «Зная старый, новый угадали у 41%: за три секунды на аккаунт.» =================
  tSlideUp('#E', '#F', tF);
  hide('.f-sw');
  // 100 locks; 41 of them open in a fast wave
  const cells = [];
  for (let k = 0; k < 100; k++) { const c = mk('#F .cam', 'cell', miniLockSVG()); place(c, 160 + (k % 10) * 78, 430 + Math.floor(k / 10) * 76); cells.push(c); hide(c); popIn(c, tF + 0.1 + (k % 10) * 0.02 + Math.floor(k / 10) * 0.02, 0.3, 0.2); }
  const order = cells.map((c, k) => [hash(k * 9.13 + 1), k]).sort((a, b) => a[0] - b[0]).slice(0, 41).map(a => a[1]).sort((a, b) => a - b);
  const tW0 = W('r1', 5) - 0.25, tW1 = W('r1', 5) + 0.8;
  order.forEach((k, j) => { const tk = tW0 + (tW1 - tW0) * j / 40, c = cells[k];
    custom(t => c.classList.toggle('open', t >= tk));
    tw(c.querySelector('.ms'), tk, 0.18, { y: [0, -12] }, 'back'); punch(c, tk, 0.25, 0.25); if (j % 4 === 0) sfx('clink', tk, 0.25); });
  const fn = $('.f-n i'); custom(t => { const p = clamp((t - tW0) / (tW1 - tW0)); const v = Math.round(41 * p); if (fn.textContent !== '' + v) fn.textContent = v; });
  punch('.f-n', tW1 + 0.02, 0.14); sfx('ding', tW1, 0.5);
  tw('.f-sw', W('r1', 6) - 0.15, 0.05, { o: [0, 1] }, 'lin'); tw('.f-sw', W('r1', 6) - 0.15, 0.45, { y: [-500, 0] }, 'back'); sfx('thud', W('r1', 6) + 0.2, 0.4);
  tw('.f-sw .swhand', W('r1', 7), 0.6, { r: [0, 54] }, 'out'); for (let k = 0; k < 3; k++) sfx('tick', W('r1', 7) + k * 0.2, 0.5);
  mascotPose('.f-m', W('r1', 0), 'pointUp'); mascotPose('.f-m', W('r1', 5), 'shock'); mascotPose('.f-m', W('r1', 8), 'facepalm');
  jump('.f-m', W('r1', 5) + 0.3, 50, 0.4);
  focus('#F > .cam', tW1, 540, 560, 1.06, 0.5);

  // ================= G: «Менять пароль по графику надёжнее? БАЙТ.» =================
  tDrop('#F', '#G', tG);
  hide('.g-st'); hide('.g-strike');
  tw('.g-cal .cpage', W('v1', 2), 0.12, { sy: [1, 0] }, 'in'); tw('.g-cal .cpage', W('v1', 2) + 0.12, 0.2, { sy: [0, 1] }, 'back'); punch('.g-cal', W('v1', 3), 0.12); sfx('whoosh', W('v1', 2), 0.3);
  tw('.g-f', W('v1', 4), 0.3, { sx: [1, 1.06] }, 'out'); tw('.g-f', W('v1', 4) + 0.35, 0.35, { sx: [1.06, 1] }, 'back'); sfx('blip', W('v1', 4), 0.4);
  mascotPose('.g-m', W('v1', 0), 'pointL'); mascotPose('.g-m', W('v1', 4), 'think');
  const tSt = W('v1', 5) - 0.02;
  mascotPose('.g-m', tSt - 0.45, 'pointUp'); tw('.g-m', tSt - 0.42, 0.22, { y: [0, -90] }, 'out'); tw('.g-m', tSt - 0.2, 0.18, { y: [-90, 0] }, 'in'); mascotPose('.g-m', tSt - 0.18, 'point', 0.18);
  stamp('.g-st', tSt, -7, 26); burst('.v-fx', 22, 540, 340, tSt + 0.05, 420, 61, 'conf', 140);
  tw('.g-strike', tSt + 0.1, 0.06, { o: [0, 1] }, 'lin'); tw('.g-strike', tSt + 0.1, 0.3, { sx: [0, 1] }, 'out'); sfx('zap', tSt + 0.12, 0.4);
  tw('.g-cal', tSt + 0.15, 0.3, { r: [0, 14], y: [0, 30] }, 'back');
  mascotPose('.g-m', tSt + 0.4, 'shrug');

  // ================= H: «Стандарт США теперь запрещает требовать смену по графику: только после утечки.» =================
  tWhip('#G', '#H', tH, 0.46, -1);
  hide('.h-src'); hide('.h-x'); hide('.h-ok'); hide('.h-no'); hide('.h-yes'); hide('.h-cal'); hide('.h-sir');
  slideIn('.h-src', W('t1', 0), 'left', 0.7, 700); sfx('whoosh', W('t1', 0), 0.35);
  for (let k = 0; k < 6; k++) tw(`.h-man .mline${k}`, W('t1', 1) + k * 0.12, 0.3, { dash: [100, 0] }, 'out');
  tw('.h-man .mmark', W('t1', 3), 0.4, { dash: [100, 0] }, 'out'); sfx('zap', W('t1', 3), 0.3);
  popIn('.h-cal', W('t1', 5) - 0.1, 0.35); sfx('pop', W('t1', 5), 0.4);
  popIn('.h-x', W('t1', 7) - 0.05, 0.3, 2); sfx('buzz', W('t1', 7), 0.4); shake(W('t1', 7) + 0.1, 0.2, 10);
  slideIn('.h-no', W('t1', 6), 'left', 0.5, 400);
  popIn('.h-sir', W('t1', 9) - 0.1, 0.35); sfx('pop', W('t1', 9), 0.4);
  idle('.h-sir .sglow', t => t > W('t1', 10) ? { } : {}); tw('.h-sir .sglow', W('t1', 10), 0.15, { o: [0, 0.8] }, 'lin'); tw('.h-sir .sglow', W('t1', 10) + 0.3, 0.3, { o: [0.8, 0.2] }, 'lin');
  tw('.h-sir .srays', W('t1', 10), 0.3, { s: [0.6, 1.15] }, 'back');
  popIn('.h-ok', W('t1', 10) + 0.15, 0.3); sfx('coin', W('t1', 10) + 0.15, 0.6);
  slideIn('.h-yes', W('t1', 8), 'right', 0.5, 400);
  mascotPose('.h-m', W('t1', 0), 'pointL'); mascotPose('.h-m', W('t1', 3), 'pointUp'); mascotPose('.h-m', W('t1', 7), 'shrug'); mascotPose('.h-m', W('t1', 9), 'pointL');
  focus('#H > .cam', W('t1', 3), 540, 520, 1.1, 0.5);

  // ================= I: «А тебя заставляют менять пароль?» =================
  morphCut('#H', '#I', tI, '.h-cal', '.i-pop', 0.5, 0);
  tw('.i-pop', tI + 0.3, 0.2, { s: [1, 1.05] }, 'out'); tw('.i-pop', tI + 0.5, 0.3, { s: [1.05, 1] }, 'back');
  idle('.i-pop', t => (t > W('qq', 2) && t < W('qq', 2) + 0.5) ? { x: 6 * Math.sin(t * 50) } : {}); sfx('buzz', W('qq', 2), 0.35);
  hide('.i-q'); popIn('.i-q', W('qq', 2), 0.3); sfx('pop', W('qq', 2), 0.4);
  mascotPose('.i-m', tI + 0.1, 'wave'); mascotPose('.i-m', W('qq', 3), 'point');
  tw('#I .i-lap, #I .i-pop, #I .qm, #I .shd', tLoop + 0.05, 0.3, { o: [1, 0] }, 'in');
  loopTo('#A2', tLoop); tw('#I .i-m', tLoop + 0.3, 0.001, { o: [1, 0] });
}, { noCaption: ['hook'] });
