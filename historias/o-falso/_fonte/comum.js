// [CLAUDE-CODE-AUDIT]
// ID                 : 20261222-114132-230d
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Ajudantes comuns de O Falso
// Assunto            : Cenas e funcoes da Parte 1 para reaproveitar nas Partes 2 a 5
// Origem             : iniciativa do Claude
// Motivo             : As duas partes novas precisam do recap e das pecas de cena da Parte 1 sem mexer nela
// Criado em          : 2026-12-22 11:41:32
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// O Falso: ajudantes e cenas da Parte 1 v4, para as Partes 2 a 5 reaproveitarem (recap, lembranças, Naoki, pinheiro).
// Copiado de p1_v4_cenas.txt sem SC, SHOTS e SONS. A Parte 1 NÃO carrega este arquivo. Não editar durante a produção das partes.
const SENTADO = { h: 112, l: 1, f: -112, b: -128, hp: 1, sh: 1 };
// fundo desfocado: desenha tudo numa tela à parte e desfoca uma vez só (filtro ligado durante o desenho custa 1 s por quadro)
const telaB = Object.assign(document.createElement('canvas'), { width: 540, height: 960 });
const borra = (px, fn) => { const m = g; g = telaB.getContext('2d'); g.setTransform(.5, 0, 0, .5, 0, 0); g.globalAlpha = 1; g.save(); fn(); g.restore(); g = m; g.drawImage(telaB, 0, 0, 1080, 1920); g.save(); g.filter = `blur(${px}px)`; g.drawImage(telaB, 0, 0, 1080, 1920); g.restore(); };
const mist = (a, b, k) => { const o = {}; for (const n in a) o[n] = typeof a[n] === 'number' ? lerp(a[n], b[n] ?? a[n], k) : a[n]; return o; };
const fila = (v, x0 = 0, ex = 0) => [[-860, 3], [-750, 2], [-640, 1]].forEach(([x, i], j) => { sombraC(x + x0, 100); bandido({ x: x + x0, h: 316 + Math.sin(v * 2 + i) * 2, l: 6, gx: 70, gy: 120, sw: -64 - j * 5, f: 60, b: -64, pega: 96, ex }, i, 1, v); });
const PARADO = { h: 326, l: 3, f: 34, b: -38 };
const SACO_OMBRO = { gx: 24, gy: -34, sw: 0, pega: 30 };
function bandSaco(x, i, dir, v, p, com = true, ex = 0) { return bandido({ x: dir * x, ...(com ? SACO_OMBRO : { gx: 60, gy: 60, sw: 0 }), l: com ? 12 : 26, ex, ...p }, i, dir, v, { armaFn: r => { if (com) { g.rotate(-r.sw * RAD); saco(-34, 20, .8, -.25); } } }); }
function maoF(x, y, s, fl, c, manga, mangad) { g.save(); g.translate(x, y); g.scale(s * fl, s); sh(P([[30, -10], [170, -90], [1000, -470, 1], [1040, 60, 1], [200, 60], [40, 56]]), manga, mangad, 5, 8, -8); sh(P([[-50, -30], [10, -46], [60, -30], [84, 14], [60, 56], [0, 62], [-46, 40]]), c.skin, c.skd, 5, 10, -9); for (let i = 0; i < 4; i++) sh(P([[-80, -30 + i * 22], [-24, -38 + i * 23], [-20, -17 + i * 23], [-76, -10 + i * 22]]), c.skin, c.skd, 4.5, 5, -5); g.restore(); }

// 1. nunca fui samurai: de costas, os quarenta do outro lado da ponte
function c1(u, D) {
  const z = 1 + .1 * eio(u / D); g.save(); g.translate(610, 900); g.scale(z, z); g.translate(-610, -900);
  g.fillStyle = grad(0, 900, [[0, '#5fb0d6'], [.6, '#b5e0e6'], [1, '#fdf0d6']]); g.fillRect(-200, -200, 1500, 2300); nuvem(560 + u * 8, 300, 1.4, .8); nuvem(40 + u * 6, 420, 1, .7);
  g.save(); g.translate(540, 760); serra(-60, 230, 1.2, '#8fc0cf', '#d9ecdf'); serra(20, 150, 4.1, '#7fb294', '#a9cf93'); g.restore();
  g.fillStyle = grad(790, 1920, [[0, '#cfeee8'], [.12, '#6fb9c4'], [.5, '#3c8b9e'], [1, '#235e75']]); g.fillRect(-200, 800, 1500, 1300); for (let i = 0; i < 70; i++) { const k = (i / 70) ** 1.5, y = 815 + k * 1100, x = ((hash(i) * 1600 + u * (30 + 150 * k)) % 1600) - 250; g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.ellipse(x, y, 20 + 90 * k, 2 + 5 * k, 0, 0, 7); g.fill(); }
  sh(P([[-300, 830, 1], [-300, 690, 1], [0, 660], [330, 668], [560, 730], [640, 830, 1]]), '#7fae68', '#4f8254', 4, 0, -22);
  for (let l = 0; l < 3; l++) for (let i = 0; i < 12; i++) homem(-14 + i * 46 + (l % 2) * 22 + hash(i + l * 9) * 9, 738 + l * 34, 1.02 + l * .14, i + l * 12, ['#5b7672', '#42595a', '#2c3f45'][l], u);
  g.save(); g.translate(120, 700); g.strokeStyle = '#3b2b26'; g.lineWidth = 9; g.beginPath(); g.moveTo(0, 60); g.lineTo(0, -250); g.stroke(); const f = []; for (let i = 0; i <= 8; i++) f.push([i * 17, -244 + Math.sin(u * 5 - i) * i * 2]); for (let i = 8; i >= 0; i--) f.push([i * 13, -150 + i * 5 + Math.sin(u * 5 - i + .8) * i * 3]); sh(P(f), '#7d2026', '#4d1016', 5, 8, -8); g.restore();
  sh(P([[232, 800, 1], [352, 800, 1], [1230, 2000, 1], [60, 2000, 1]]), '#c4c0b6', '#8d8a88', 6, 34, 0); for (let i = 0; i < 11; i++) { const k = (i / 11) ** 2, y = 806 + k * 1100; ln(P([[lerp(232, 60, (y - 800) / 1200), y], [lerp(352, 1230, (y - 800) / 1200), y]], false), 'rgba(50,46,52,.5)', 2 + 5 * k); }
  [[196, 2, 1], [262, 0, 1.12], [334, 1, 1]].forEach(([x, i, s], j) => em(x, () => { sombraC(0, 100); bandido({ h: 318 + Math.sin(u * 2 + i) * 2, l: 4, gx: 60, gy: 120, sw: -72, f: 50, b: -50, pega: 96 }, i, 1, u); }, 856 + (j === 1 ? 12 : 0), .4 * s));
  g.fillStyle = 'rgba(40,30,50,.35)'; g.beginPath(); g.ellipse(660, 1500, 330, 60, 0, 0, 7); g.fill();
  const b = Math.sin(u * 2.1) * 1.4; sh(limb([830, 1290], [1130, 1400], 21, 17), '#26222c', '#121016', 6, 6, -8); costasK(660, 1010 + b, 1.72, 2, u, false, true); g.restore();
  flocos(u + 5, 'petala', 80); g.save(); g.translate(540, 210); const p = 1.32 + .25 * Math.max(0, 1 - u / .35); g.scale(p, p); g.translate(-540, -218); faltam(40); g.restore();
}

// 2. o primeiro bandido corre; congela a um palmo do peito; a fita volta seis meses
function c2(u, D) {
  const F0 = 3.35, R0 = 4.1, tt = u < F0 ? u : u < R0 ? F0 : Math.max(0, F0 - (u - R0) * 2.1), rew = u >= R0, c = { cx: -70, z: lerp(.86, .93, eio(tl(tt, .4, 3.2))) };
  ponteP(c, tt, tt + 5); inCam(c, 1, () => {
    fila(tt); const k = eout(tl(tt, 2.95, F0)), x = lerp(-1000, BX - 74, tl(tt, .35, F0)), run = anda(x + 1200, 88, 300), alvo = { ...BT(3.0) };
    sombraC(x, 110); bandido({ ...mist({ ...BASEB, gy: BGY, l: 30, ...run }, { ...alvo }, k), x }, 0, 1, tt, { comp: COMP });
    const s = eio(tl(tt, 1.7, 2.9)); em(KX, () => { sombraC(0); kaito(mist({ ...POSE, ...SENTADO, hd: 0 }, { ...POSE, ...POSEA }, s), 2, -1, tt); });
  }); flocos(tt + 5, 'petala', 90); faltam(40);
  if (u >= F0) { const k = tl(u, F0, F0 + .15); g.fillStyle = `rgba(20,16,40,${.3 * k})`; g.fillRect(0, 0, 1080, 1920); }
  if (rew) { const f = Math.floor(u * 24); for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(255,255,255,${.12 + hash(f + i) * .2})`; g.fillRect(0, hash(f * 3 + i) * 1920, 1080, 5 + hash(i + f) * 26); } }
  if (u > R0 - .35) { const k = back2(tl(u, R0 - .35, R0)); g.save(); g.translate(540, 560); g.scale(k, k); g.fillStyle = 'rgba(27,20,32,.86)'; g.beginPath(); g.roundRect(-450, -112, 900, 176, 24); g.fill(); txt('◀◀ SEIS MESES ANTES', 0, 0, 66, '#ffd257'); g.restore(); }
}
const back2 = t => { t = clamp(t); return 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2; };

// 3. a armadura de um morto, e a primeira vila
function c3(u, D) {
  const C = 3.7; if (u < C) {
    const k = eio(u / C), c = { cx: 40, z: .62 + .05 * k }; borra(3, () => vila(c, u)); g.save(); g.translate(560 + Math.sin(u * 3.4) * 9, 800 + Math.abs(Math.sin(u * 3.4)) * 11); g.rotate(Math.sin(u * 3.4) * .025); const s = lerp(1.75, 2.0, k); g.scale(s, s);
    sh(limb([150, 92], [-250, 196], 13, 11), '#4a3427', '#2b1d15', 5, 3, -5); g.save(); g.translate(150, 92); g.rotate(Math.atan2(104, -400)); g.scale(1.25, 1.25); punho(); g.restore();   // a espada do morto na cintura
    sh(P([[-96, 110], [96, 110], [120, 330], [130, 700, 1], [-130, 700, 1], [-120, 330]]), CK_.calca, CK_.calcad, 5, 18, -10); ln(P([[0, 240], [-6, 700]], false), INK, 6); for (let i = -1; i < 2; i++) sh(P([[i * 66 - 32, 112, 1], [i * 66 + 32, 112, 1], [i * 70 + 36, 212, 1], [i * 70 - 36, 212, 1]]), CK_.arm, CK_.armd, 5, 8, -8);
    costasK(0, 0, 1, 0, u); sh(P([[-66, -196], [-76, -236, 1], [-54, -244], [-60, -286, 1], [-26, -276], [-8, -312, 1], [12, -280], [46, -292, 1], [48, -252], [76, -240, 1], [62, -200], [66, -160, 1], [40, -168], [22, -136, 1], [0, -160], [-26, -134, 1], [-40, -168], [-64, -158, 1]]), CK_.hair, CK_.haird, 6, 12, -10); g.restore(); folhasAr(u);
  } else {
    const a = u - C, x = lerp(470, 90, tl(a, 0, 2.7)), c = { cx: lerp(120, 60, eio(a / 2.7)), z: 1.02 }; vila(c, u); inCam(c, 1, () => {
      em(-330, () => { sombraC(0, 90); pessoa('velho', { ...PARADO, ex: a > .9 ? 1 : 0 }, 1, u); }); em(-440, () => { sombraC(0, 90); pessoa('mulher', { ...PARADO, h: 318, ex: a > 1.2 ? 1 : 0 }, 1, u); });
      const w = anda(470 - x, 54, 306), e = Math.sin(PI * tl(a, 1.1, 1.9)); sombraC(x, 110); em(x, () => kaitoV({ ...w, l: 15 + 5 * Math.sin(a * 5) + 8 * e, hd: 6, gx: lerp(24, 74, e), gy: lerp(180, 60, e), sw: 80, solta: [26, 178], ex: 1 }, -1, u)); });
    folhasAr(u); placa('KAITO', 'FALSO SAMURAI', a - .3);
  }
}

// 4. só uma tigela de arroz
function c4(u, D) {
  const k = eio(tl(u, .3, D)), c = { cx: lerp(110, 130, k), z: lerp(1.12, 1.42, k) }; vila(c, u, { semCeleiro: false }); inCam(c, .86, () => { for (const [x0, i, d] of [[-150, 1, 0], [-280, 2, .3], [-420, 3, .7]]) { const x = x0 - u * 16; em(x, () => bandSaco(0, i, -1, u, anda(u * 16 + d * 90, 30, 320)), -8, .8); } });
  inCam(c, 1, () => { const p = eio(tl(u, .9, 1.9)), t = Math.sin(u * 2) * 2; em(-20, () => { sombraC(0, 110); kaitoV({ h: 312 - 6 * p, l: lerp(8, 20, p), hd: lerp(0, 14, p), gx: lerp(40, 128, p), gy: lerp(170, 72, p) + t, sw: 0, pega: 16, f: 46, b: -52, ex: u > 3 ? 0 : 1 }, 1, u); });
    em(330, () => { sombraC(0, 100); pessoa('mika', { h: 322, l: 5 + 4 * tl(u, 3.8, 5), gx: lerp(84, 116, eio(tl(u, 3.8, 5))), gy: 78, sw: 0, pega: 26, f: 30, b: -34, ex: 0 }, -1, u, { armaFn: () => { g.translate(18, 22); tigela(1, 1, u); } }); }); }); folhasAr(u);
}

// 5. três bandidos olham a armadura e fogem
function c5(u, D) {
  const pan = eio(tl(u, 5.0, 6.0)), c = { cx: lerp(-190, -70, pan), z: 1.0 }; vila(c, u); const V = 2.95, corre = 4.45; inCam(c, 1, () => {
    em(-20 + 20, () => {}, 0); const vel = tl(u, .2, 2.2) * 26;
    [[-250, 1, 0], [-420, 2, .25], [-580, 3, .5]].forEach(([x0, i, d]) => { const larga = V + .55 + d * 1.6, foge = corre + d * .5, r = Math.max(0, u - foge), viu = u > V + d; let x = x0 - vel - 620 * r; const tem = u < larga; sombraC(x, 100); const tr = i === 2 && r > .25 && r < .7 ? 24 : 0;
      if (r > 0) bandSaco(x, i, -1, u, { ...anda(r * 620, 100, 300 - tr), l: 28 + tr, gx: 80 + 50 * Math.sin(r * 14), gy: 40 }, false, 1);
      else bandSaco(x, i, viu ? 1 : -1, u, { ...(viu ? { h: 312, f: 60, b: -70, l: -8 - 8 * tl(u, V + d, V + d + .3) } : anda(vel, 34, 320)), ...(tem ? {} : { gx: 92, gy: 0, sw: -30 }) }, tem, viu ? 1 : 0);
      if (!tem) { const a = u - larga, y = Math.min(0, -420 + 1500 * a * a); saco(x0 - 26 - 40, y, .8, y < 0 ? a * 1.4 : i === 1 ? -.06 : .1, i === 1 ? eout(tl(a, .55, .9)) : 0); } });
    const vira = u > V + .75, atras = u > 5.7; em(130, () => { sombraC(0, 110); kaitoV({ h: 312, l: atras ? -2 : 6, hd: atras ? -8 : 4, gx: 118 - 60 * tl(u, 4.4, 5), gy: 80 + 60 * tl(u, 4.4, 5), sw: 0, pega: 16, f: 42, b: -48, ex: 1 }, vira && !atras ? -1 : 1, u); }); em(400, () => { sombraC(0, 90); pessoa('mika', { ...PARADO, gx: 84, gy: 78, sw: 0, pega: 26, ex: u > V + .6 ? 1 : 0 }, -1, u, { armaFn: () => { g.translate(18, 22); tigela(1, 1, u); } }); }); });
  folhasAr(u); if (u > V && u < V + .5) { const k = (u - V) / .5; inCam(c, 1, () => { g.save(); g.translate(-262, -640); txt('!', 0, 0, 130 * back2(k * 2), '#ffd257', 'center', 16); g.restore(); }); }
}

// 6. me chamaram de samurai, e eu deixei
function c6(u, D) {
  const C = 3.2; if (u < C) {
    const c = { cx: 30, z: 1.08 + .04 * u / C }, b = (d) => eio(tl(u, .7 + d, 1.3 + d)) * (1 - eio(tl(u, 2.4 + d, 2.9 + d))); vila(c, u); inCam(c, 1, () => {
      for (const [x, t, dir, d] of [[-430, 'chapeu', 1, .1], [-300, 'mulher', 1, 0], [400, 'homem', -1, .15], [280, 'velho', -1, .05]]) em(x, () => { sombraC(0, 90); const q = b(d); pessoa(t, { ...PARADO, l: 3 + 42 * q, hd: 14 * q, gx: 40, gy: 176, ex: 0 }, dir, u); });
      em(0, () => { sombraC(0, 110); kaitoV({ h: 316, l: 7, hd: 2, gx: 46 + 30 * Math.sin(u * 3), gy: 150, sw: 70, solta: [40, 160], f: 38, b: -42, ex: u > 1.6 ? 0 : 1 }, u > 1.5 ? 1 : -1, u); });
      em(-140, () => { sombraC(0, 80); pessoa('menino', { h: 322 + 12 * Math.abs(Math.sin(u * 5)), l: -8, hd: -8, hp: 1, sh: 1, f: 70, b: -60, ex: 0 }, 1, u, { cintura: true, semCabo: true }); }); }); folhasAr(u);
  } else { const a = u - C, k = eio(tl(a, .1, 1.1)), c = { cx: 40, z: 1.25 }; borra(7, () => vila(c, u)); const y = lerp(560, 470, k), s = lerp(1.42, 1.6, k); bustoK(540, y, s, a > 1.35 ? 'falso' : 'vergonha', tl(a, .75, 1.5)); folhasAr(u, 8); }
}

// 7. a vila para de pagar
function c7(u, D) {
  const p = eio(tl(u, 5.45, 6.2)), c = { cx: lerp(390, -190, p), z: lerp(1.0, 1.12, p) }, po = eio(tl(u, 2.7, 3.7)), tr = u < 4.1 ? 0 : clamp(((u - 4.1) / .22) ** 2); vila(c, u, { porta: po, tranca: tr }); inCam(c, 1, () => {
    for (const [t, d, i] of [['homem', 0, 0], ['chapeu', .55, 1]]) { const x = lerp(-60 - i * 150, 470, tl(u, 0, 2.1 + d)); if (x < 455) em(x, () => { sombraC(0, 90); pessoa(t, { ...anda(x, 60, 318), ...SACO_OMBRO, l: 12 }, 1, u, { armaFn: () => saco(-34, 20, .8, -.25) }); }); }
    const ap = eio(tl(u, 4.75, 5.3)), pu = tl(u, 2.6, 2.9) * (1 - tl(u, 3.7, 3.9)), ba = tl(u, 3.9, 4.05) * (1 - tl(u, 4.4, 4.7)); em(lerp(745, 660, Math.max(pu, ba)), () => { sombraC(0, 90); pessoa('mika', { ...PARADO, l: 3 + 8 * pu, gx: 40 + 90 * pu + 100 * ba + 140 * ap, gy: 160 - 110 * pu - 150 * ba * (1 - tr) - 60 * ba * tr - 170 * ap, sw: 0, pega: ap > .1 ? 44 : 30, ex: ap > .3 ? 0 : 2 }, -1, u); });
    const q = eio(tl(u, 6.5, 7.6)); sh(P([[-330, 0, 1], [-330, -54, 1], [-70, -54, 1], [-70, 0, 1]]), '#a8784c', '#74502f', 5, 0, -14); sh(P([[-306, -54, 1], [-300, -80], [-100, -80], [-94, -54, 1]]), '#b2343a', '#7a1f26', 4.5, 6, -8); em(-200, () => kaitoV({ h: 104, l: lerp(-2, 20, q), hd: lerp(0, 14, q), f: -100, b: -116, gx: lerp(60, 34, q), gy: 130, sw: 60, solta: [44, 150], ex: 1 }, 1, u), -70);
    for (const [x, t, dir] of [[-520, 'velho', 1], [-410, 'mulher', 1], [60, 'homem', -1], [170, 'chapeu', -1]]) if (p > 0) em(x, () => { sombraC(0, 90); pessoa(t, { ...PARADO, l: 9, ex: 0 }, dir, u); }); }); folhasAr(u); placa('MIKA', 'CUIDA DO CELEIRO', u - .5);
}

// 8. o arroz dela na minha tigela
function c8(u, D) {
  const C = 3.45; if (u < C) {
    const k = eio(tl(u, 1.2, 2.9)); borra(12, () => vila({ cx: 330, z: 1.3 }, u, { folhas: 40 })); sh(P([[-60, 1130, 1], [1140, 1130, 1], [1140, 2000, 1], [-60, 2000, 1]]), '#9c6a42', '#6d4527', 8, 0, -30); for (let i = 0; i < 4; i++) ln(P([[-20, 1250 + i * 150], [1100, 1240 + i * 150]], false), 'rgba(70,40,20,.4)', 6);
    em(330, () => tigela(lerp(.25, 1.15, k), .8 * k, u), 1190, 4.3); if (k > 0 && k < 1) for (let i = 0; i < 46; i++) { const q = (hash(i) + u * 2.4) % 1; g.fillStyle = i % 3 ? '#fffdf4' : '#e6dec9'; g.beginPath(); g.ellipse(lerp(560, 370, q) + (hash(i + 4) - .5) * 90, lerp(800, 1010, q * q), 11, 6, i, 0, 7); g.fill(); }
    const r = -1.25 * eio(tl(u, .8, 1.6)) * (1 - eio(tl(u, 3.0, 3.4))); g.save(); g.translate(lerp(800, 700, -r / 1.25), lerp(1010, 800, -r / 1.25)); g.rotate(r); em(0, () => tigela(1 - k, 0, u), 60, 3.7); maoF(165, 0, 1.25, 1, GENTE.mika, GENTE.mika.pano, GENTE.mika.panod); g.restore(); maoF(110, 1080, 1.1, -1, CK_, CK_.pano, CK_.panod);
  } else { const a = u - C; borra(9, () => vila({ cx: 330, z: 1.35 }, u)); rostoG(540, 610 + Math.sin(u * 2) * 4, 2.15, 'mika', a > 1.35 ? 'pedido' : 'sorriso', { baixo: a > 1.35, bracos: { '-1': { M: [-112, 298], a: 108, b: 100, dobra: -1 }, 1: { M: [112, 298], a: 108, b: 100, dobra: -1 } }, frente: () => em(0, () => tigela(0, 0, u), 318, 1.7) }); }
}

// ================= o duelo com o Naoki: uma linha do tempo só, w = 0 no começo da cena 11 =================
ESPADA_PINHO = true;
const NX = -300, KX0 = 480, W1 = 9.45, W2 = 10.95, FESTA = { festa: true, semCeleiro: true, folhas: 40 };
const KD = trilha([[0, { h: 320, l: 3, gx: 84, gy: 40, sw: -62, f: 40, b: -48, ex: 1 }], [2.9, { gx: 80, gy: 30, sw: -70 }], [3.3, { gx: 30, gy: -92, sw: -112, l: -4, ex: 2 }], [3.5, { x: 0 }], [5.7, { x: 230, gx: 22, gy: -100, sw: -120, l: 14, h: 300 }], [6.25, { x: 236, f: 70, b: -70 }],
  [6.55, { x: 250, h: 266, l: 32, gx: 185, gy: 70, sw: 28, f: 118, b: -120 }], [6.85, { gx: 150, gy: 130, sw: 62 }], [7.25, { x: 300, h: 288, l: 18, gx: 56, gy: 130, sw: 118, f: 90, b: -100 }], [7.6, { x: 352, h: 282, l: 8, gx: 182, gy: -30, sw: -30, f: 118, b: -128 }], [7.95, { gx: 118, gy: -104, sw: -92, l: 0 }],
  [8.8, { x: 410, gx: 22, gy: -104, sw: -124, l: -6, h: 312, f: 64, b: -84 }], [9.25, { gx: 26, gy: -104, sw: -122 }], [W1, { x: 470, gx: 160, gy: -34, sw: -76, l: 18, h: 286, f: 112, b: -132 }], [9.7, { gx: 120, gy: 128, sw: 40, l: 26, ex: 1 }], [10.4, { x: 440, h: 306, l: 2, gx: 70, gy: 96, f: 60, b: -84 }], [W2, { x: 436, l: -2 }],
  [11.1, { x: 410, l: -14, h: 290, gx: 120, gy: 20 }], [11.35, { x: 350, h: 196, l: -24, gx: 120, gy: -30, f: 128, fy: 46, b: 20 }], [11.6, { x: 310, h: 58, l: -52, gx: 118, gy: -6, f: 190, fy: 62, b: 128, by: 30 }], [11.72, { h: 40, l: -60 }], [11.9, { h: 44, l: -48, fy: 0, by: 0, f: 178, b: 140, hd: 20 }], [12.6, { l: -30, gx: 92, gy: 70, hd: 18 }], [40, {}]]);
const kD = w => { const p = KD(w), a = tl(w, 3.45, 3.65) * (1 - tl(w, 5.5, 5.75)); return a > 0 ? mist(p, { ...p, ...anda(p.x, 84, 302) }, a) : p; };
const mundoK = q => [KX0 - q[0], q[1]], mundoN = q => [NX + q[0], q[1]];
const ALVO1 = mundoK(corpo(KD(W1), 0).G), ALVO2 = (() => { const r = corpo(KD(W2), 0); return mundoK([r.H[0] + 50, r.H[1] - 96]); })();
// resolve x e altura da mão para o ponto d do bambu cair exatamente no alvo
const mira = (p, alvo, d) => { p = { ...p }; for (let i = 0; i < 14; i++) { const q = mundoN(lamP(corpo(p, 2), d)); p.x += alvo[0] - q[0]; p.gy += alvo[1] - q[1]; } return p; };
const H1 = mira({ ...POSE, x: -150, h: 302, l: 12, gx: 112, gy: 0, sw: -14, f: 92, b: -92, ex: 3 }, ALVO1, 235), H2 = mira({ ...POSE, x: -90, h: 284, l: 14, gx: 158, gy: 20, sw: -4, f: 124, b: -124, ex: 3 }, ALVO2, TOCO);
const GN = { h: 340, l: -2, hd: -3, gx: 42, gy: 170, sw: 62, f: 32, b: -40, ex: 3 };
const ND = trilha([[1.5, GN], [6.1, {}], [6.42, { x: -135, l: -9, h: 316, f: 44, b: -76 }], [7.15, {}], [7.48, { x: -215, l: -10, f: 44, b: -76 }], [8.7, { l: 0, gx: 52, gy: 130, sw: 30 }], [9.2, { gx: 40, gy: -40, sw: -84 }], [W1, H1], [9.7, { gx: 120, gy: 96, sw: 34 }], [10.55, { x: H1.x + 6, gx: 14, gy: 34, sw: -12, l: -4, h: 300 }], [W2, H2], [11.35, { gx: 120, gy: 110, sw: 44, l: 6 }], [12.3, { ...GN, x: H2.x }], [40, {}]]);
const trava = w => { for (const T of [W1, W2]) if (w > T && w < T + .32) return T + Math.max(0, w - T - .09) * .32 / .23; return w; };
const soltaN = p => ({ ...p, solta: [16, 158] }), ESPADA_CHAO = [345, 22];
const RODA = [[-820, 'homem', 1], [-690, 'mulher', 1], [600, 'menino', -1], [690, 'mika', -1], [810, 'velho', -1], [920, 'chapeu', -1]];
const roda = (c, u, ex) => inCam(c, .86, () => { for (const [x, t, dir] of RODA) em(x, () => { sombraC(0, 90); pessoa(t, { ...PARADO, h: 322 + 3 * Math.sin(u * 2 + x), ex }, dir, u); }, -8, .86); });
const naoki = (p, dir, v, o = {}) => pessoa('naoki', soltaN(p), dir, v, { cintura: '#232c4a', ...o });
const vara = (w) => { if (w < W2) laminaK(300, 'bambu'); else toco(); cabo(); };
function estrela(x, y, h, dur = .22) { if (h < 0 || h > dur) return; const k = h / dur; g.save(); g.translate(x, y); for (let j = 0; j < 10; j++) { g.save(); g.rotate(j / 10 * 2 * PI + hash(j) * .5); const d = (90 + 150 * hash(j + 4)) * (.55 + .6 * eout(k)), e = d * (.2 + .7 * k), l = (7 + 7 * hash(j + 9)) * (1 - k); g.fillStyle = `rgba(255,250,225,${1 - k * .6})`; g.beginPath(); g.moveTo(e, -l); g.lineTo(d, 0); g.lineTo(e, l); g.lineTo(e * .6, 0); g.fill(); g.restore(); } g.restore(); }
function espadaVoa(w) {                       // da mão dele até o chão: sobe girando, cai, quica e para
  const a = w - W1, T = 1.2; if (a < 0) return; const k = Math.min(1, a / T), r0 = corpo(KD(W1), 0), p = mundoK(r0.G), b = a - T;
  let x = lerp(p[0], ESPADA_CHAO[0], k), y = lerp(p[1], ESPADA_CHAO[1], k) - 3700 * (T * k) * (T - T * k) * .5, rot = lerp(-(PI - 76 * RAD), -PI * 5, k); if (b > 0 && b < .34) { y -= 520 * b * (.34 - b) * 4; rot += Math.sin(b / .34 * PI) * .16; }
  g.save(); g.translate(x, y); g.rotate(rot); g.translate(-110 * Math.min(1, k * 5), 0); espadaAco(); g.restore();
}
function duelo(w, c, o = {}) {
  const t = trava(w), nd = w < 1.5 ? { ...GN, x: 0 } : ND(t), kd = kD(t), com = t < W1; vila(c, w + 9, FESTA); roda(c, w, w > W1 ? 1 : 2); inCam(c, 1, () => {
    if (w < .95) { g.save(); g.translate(-452, 8); g.rotate(-PI / 2 + .1); laminaK(300, 'bambu'); g.restore(); }
    em(NX, () => { sombraC(nd.x, 120); if (w < 1.5) { const a = eio(tl(w, .3, .8)), b = eio(tl(w, 1.0, 1.45)); naoki({ ...GN, gx: lerp(lerp(42, 140, a), 42, b), gy: lerp(lerp(170, 60, a), 170, b), sw: lerp(-84, 62, b), l: 8 * a * (1 - b) }, -1, w, { armaFn: () => { if (w >= .95) vara(0); } }); } else naoki(nd, 1, w, { armaFn: () => vara(t) }); });
    if (com && ((t > 6.25 && t < 6.75) || (t > 7.3 && t < 7.9))) { g.save(); g.translate(KX0, 0); g.scale(-1, 1); for (let j = 0; j < 14; j++) { const A = corpo(kD(t - j * .011), 0), B = corpo(kD(t - j * .011 - .011), 0); g.fillStyle = `rgba(255,255,255,${.6 * (1 - j / 14)})`; g.beginPath(); g.moveTo(...lamP(A, 306)); g.lineTo(...lamP(B, 306)); g.lineTo(...lamP(B, 150)); g.lineTo(...lamP(A, 150)); g.fill(); } g.restore(); }
    em(KX0, () => { sombraC(-kd.x, 120); kaitoV({ ...kd, solta: t < W1 ? [22, 150] : t < 11 ? [60, 120] : [-40, 130] }, -1, w, { semCabo: true, armaFn: () => { if (com) espadaAco(); } }); });
    if (!o.semEspada) espadaVoa(w); estrela(...ALVO1, w - W1); estrela(...ALVO2, w - W2, .26);
    const q = w - W2; if (q > 0 && q < .9) { g.save(); g.translate(ALVO2[0] + 60 - 260 * q, ALVO2[1] - 760 * q + 1500 * q * q); if (true) { g.rotate(q * 14); g.beginPath(); g.rect(-60, -30, 130, 60); g.clip(); g.translate(-230, 0); laminaK(300, 'bambu'); } g.restore(); for (let i = 0; i < 14; i++) { g.save(); g.translate(ALVO2[0] + (hash(i) - .6) * 700 * q, ALVO2[1] - (120 + hash(i + 5) * 420) * q + 1300 * q * q); g.rotate(i + q * 16); g.fillStyle = i % 2 ? CK_.bambu : CK_.bambud; g.fillRect(-10, -3, 20, 6); g.restore(); } }
    const l = w - 11.66; if (l > 0 && l < .6) for (let i = 0; i < 20; i++) { const X = 150 + (hash(i) - .5) * 700 * l, y = 40 - (200 + hash(i + 4) * 500) * l + 1300 * l * l; if (y < 70) { g.fillStyle = i % 3 ? '#6b4527' : '#8d6238'; g.beginPath(); g.arc(X, y, 6 + hash(i + 8) * 9, 0, 7); g.fill(); } }
    if (o.extra) o.extra();
  }); folhasAr(w + 9, 12);
}
const camD = trilha([[0, { cx: 70, z: .88 }], [3, {}], [5.7, { cx: 0, z: .92 }], [7.6, { cx: -140, z: 1.02 }], [9.2, { cx: -200, z: 1.1 }], [10.4, { cx: -120, z: 1.06 }], [11.6, { cx: -30, z: 1.0 }], [40, {}]]);
const cD = w => { const k = camD(w), h = [W1, W2, 11.66].map(T => w - T).find(x => x >= 0 && x < .3), s = h === undefined ? 0 : (1 - h / .3) ** 2, f = Math.floor(w * 24); return { cx: k.cx, z: k.z, sx: (hash(f) - .5) * 34 * s, sy: (hash(f + 9) - .5) * 34 * s }; };

// 9. a festa; chega um nobre que nunca perdeu
function n9(u, D) {
  const p = eio(tl(u, 2.0, 3.6)), q = eio(tl(u, 3.0, 5.2)), c = { cx: lerp(lerp(300, 70, p), -250, q), z: lerp(lerp(1, .88, p), 1.3, q) }, x = lerp(-1050, NX, tl(u, 1.2, 4.0)), viu = u > 2.9; vila(c, u, FESTA);
  inCam(c, .86, () => { for (const [X, t, dir] of RODA) em(X, () => { sombraC(0, 90); const h = viu ? 0 : Math.abs(Math.sin(u * 3.9 + X)); pessoa(t, { ...PARADO, h: 318 + 9 * h, ex: viu ? 1 : 0, ...(t === 'menino' ? {} : { gx: 92, gy: -6 - 30 * h + (viu ? 80 : 0), sw: 0, solta: [34, 168] }) }, dir, u, { armaFn: () => { if (t !== 'menino') { g.translate(12, 8); g.scale(.55, .55); tigela(0); } } }); }, -8, .86); });
  inCam(c, 1, () => { const b = 1 - eio(tl(u, 3.0, 3.5)); em(420, () => { sombraC(0, 110); kaitoV({ h: 318, l: -4 + 8 * (1 - b), hd: -8 * b, gx: 80, gy: lerp(60, -70 + 10 * Math.sin(u * 3.9), b), sw: 0, solta: [30, 172], f: 40, b: -44, ex: b > .5 ? 0 : 1 }, -1, u, { naMao: () => { g.translate(12, 6); g.scale(.6, .6); tigela(0); } }); });
    em(x, () => { sombraC(0, 110); naoki({ ...GN, gx: 30, gy: 176, ...(x < NX ? anda(x + 1050, 62, 334) : {}) }, 1, u); }); });
  folhasAr(u); placa('NAOKI', 'NUNCA PERDEU UMA LUTA', u - 3.45);
}

// 10. ele percebe pela espada; diga a verdade
function n10(u, D) {
  const A = 2.35, B = 5.05; if (u < A) {
    const c = { cx: lerp(40, 90, eio(u / A)), z: .95 }; vila(c, u, FESTA); roda(c, u, 0); inCam(c, 1, () => { const s = eio(tl(u, .2, .8)); em(NX, () => { sombraC(0, 110); naoki({ ...GN, gx: 30, gy: 176 }, 1, u); });
      em(420, () => { sombraC(0, 110); kaitoV({ h: 320, l: -6 * s, hd: -4, gx: lerp(20, 78, s), gy: lerp(140, -112, s), sw: lerp(-150, -76, s) + 5 * Math.sin(u * 9) * s, solta: [18, 150], f: 52, b: -56, ex: 0 }, -1, u, { semCabo: true, armaFn: () => espadaAco() }); }); }); folhasAr(u);
  } else if (u < B) { const a = u - A, z = 1 + .05 * a / (B - A); borra(8, () => vila({ cx: -240, z: 1.35 }, u, FESTA)); g.save(); g.translate(540, 900); g.scale(z, z); g.translate(-540, -900); rostoG(540, 850, 2.2, 'naoki', 'serio'); g.restore(); balao(['DIGA A VERDADE', 'E EU VOU EMBORA.'], 540, 110, back2(tl(a, .75, 1.05)), 620, 420, 66); }
  else { const a = u - B, k = eio(tl(a, 0, 1)); borra(7, () => vila({ cx: 420, z: 1.3 }, u, FESTA)); bustoK(540, lerp(560, 520, k), lerp(1.6, 1.72, k), a > .3 ? 'falso' : 'vergonha', tl(a, .15, .75)); folhasAr(u, 8); }
}
const n11 = u => duelo(u, cD(u)), W12 = 5.93, n12 = u => duelo(u + W12, cD(u + W12));

// 13. a espada era de verdade; o falso era eu
function n13(u, D) {
  const A = 1.72, B = 3.15, C = 4.72, W = 13; if (u < A) { const b = Math.max(0, 1 - u / .9); borra(6, () => duelo(W + u, { cx: 60, z: 1.75, sy: -420 }, { semEspada: true })); g.fillStyle = 'rgba(60,34,16,.25)'; g.fillRect(0, 0, 1080, 1920); g.fillStyle = 'rgba(50,28,14,.45)'; g.beginPath(); g.ellipse(540, 1022, 500, 26, -.06, 0, 7); g.fill(); g.save(); g.translate(870, 985); g.rotate(-.06 + Math.sin(u * 46) * .022 * b); g.scale(-2.35, 2.35); espadaAco(); const s = tl(u, .35, 1.2); if (s > 0 && s < 1) { g.globalCompositeOperation = 'lighter'; const X = lerp(20, 310, s), q = g.createRadialGradient(X, -8, 0, X, -8, 46); q.addColorStop(0, 'rgba(255,255,255,.95)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(X - 46, -54, 92, 92); } g.restore(); }
  else if (u < B) duelo(W + u, { cx: lerp(70, 90, tl(u, A, B)), z: lerp(1.45, 1.6, tl(u, A, B)) });
  else if (u < C) { const a = u - B, z = 1.04 + .05 * eio(a / (C - B)); borra(5, () => vila({ cx: -300, z: 1.2 }, C, FESTA)); g.save(); g.translate(540, 800); g.scale(z, z); g.translate(-540, -800); [['chapeu', 900, 700, 1.05, .7], ['velho', 180, 720, 1.1, .3], ['homem', 660, 850, 1.3, .9], ['mulher', 380, 870, 1.3, .5]].forEach(([t, x, y, s, d]) => rostoG(x, y, s, t, a > d ? 'serio' : 'susto')); g.restore(); }
  else { const a = u - C; borra(8, () => vila({ cx: 200, z: 1.5 }, 0, FESTA)); bustoK(540, 660, 1.95 + .1 * a / 2, 'vergonha'); g.fillStyle = `rgba(30,24,60,${.2 * tl(a, .2, 1.4)})`; g.fillRect(0, 0, 1080, 1920); }
}

// 14. pelo menos você sabia lutar?
function n14(u, D) {
  const A = 2.95, B = 6.05; if (u < A) { borra(9, () => vila({ cx: 330, z: 1.35 }, 0, FESTA)); rostoG(540, 610, 2.15 + .1 * u / A, 'mika', 'triste', { lagrima: tl(u, 1.2, 2.8), bracos: { '-1': { M: [-112, 298], a: 108, b: 100, dobra: -1 }, 1: { M: [112, 298], a: 108, b: 100, dobra: -1 } }, frente: () => em(0, () => tigela(0), 318, 1.7) }); }
  else if (u < B) { const a = u - A, c = { cx: 20, z: 1.12 + .05 * a / 3 }; vila(c, u, FESTA); inCam(c, .86, () => { for (const [x, t, dir] of RODA) if (t !== 'mika') em(x, () => { sombraC(0, 90); pessoa(t, { ...PARADO, ex: 2 }, dir, 0); }, -8, .86); }); inCam(c, 1, () => {
      em(150, () => { sombraC(0, 130); kaitoV({ h: 108, l: 16, hd: lerp(4, 24, eio(tl(a, 1.2, 2.4))), f: -104, b: -120, gx: 40, gy: 150, sw: 60, solta: [54, 150], ex: 1 }, -1, u, { semCabo: true }); }); em(-190, () => { sombraC(0, 100); pessoa('mika', { h: 322, l: 7, hd: 14, gx: 84, gy: 84, sw: 0, pega: 26, f: 30, b: -34, ex: 2 }, 1, u, { armaFn: () => { g.translate(18, 22); tigela(0); } }); }); espadaVoa(40); }); folhasAr(u, 12); }
  else { const a = u - B; borra(8, () => vila({ cx: 200, z: 1.5 }, 0, FESTA)); bustoK(540, 700, 2.1 + .12 * a / 2.6, 'vergonha'); g.fillStyle = `rgba(30,24,60,${.12 + .22 * tl(a, .2, 2)})`; g.fillRect(0, 0, 1080, 1920); }
}

// 13 e 14. expulso, com o pedaço de bambu; ninguém acredita
// 15. expulso, avisa, e um por um viram as costas; Naoki passa levando a espada
function n15(u, D) {
  const A = 4.85; if (u < A) c13(u, D); else { const a = u - A; c14(a * 1.5, 5.72, () => { const x = lerp(-420, 900, tl(a, 0, D - A)); em(x, () => { sombraC(0, 110); naoki({ ...GN, gx: 40, gy: 166, sw: 116, ...anda(x + 420, 66, 334) }, 1, u, { armaFn: () => espadaAco() }); }); }); }
}

// 16. cravou a espada no pinheiro: quando souber usar, vem buscar
const CRAVA = 2.3, SW16 = (PI - ESP_R) / RAD, N16 = (() => { const p = { ...POSE, ex: 3, x: 0, h: 292, l: 14, gx: 160, gy: 40, sw: SW16, f: 104, b: -112 }; let X = 0; for (let i = 0; i < 14; i++) { const r = corpo(p, 2); X = ESP_G[0] + r.G[0]; p.gy += ESP_G[1] - r.G[1]; } return { p, X }; })();
const NC = trilha([[0, { ...GN, x: -40, gx: 40, gy: 160, sw: 112 }], [.9, { x: -40 }], [1.75, { x: -34, h: 300, l: -6, gx: 10, gy: 24, sw: SW16 - 4, f: 60, b: -80 }], [2.1, { gx: 4, gy: 22 }], [CRAVA, { ...N16.p }], [2.75, {}], [3.2, { gx: 70, gy: 130, sw: 60, l: 2, h: 322, f: 60, b: -70 }], [3.6, { ...GN, x: -10, gx: 30, gy: 176 }], [40, {}]]);
const estrada = (c, u) => { vila(c, u, { estrada: true, folhas: 44 }); };
function n16(u, D) {
  const c = { cx: lerp(-80, -60, eio(tl(u, 0, 3))), z: lerp(lerp(1.06, .98, eio(tl(u, 2.8, 4))), .72, eio(tl(u, 6.2, D - .1))) }, s = u - CRAVA, f = Math.floor(u * 24); if (s > 0 && s < .3) { c.sx = (hash(f) - .5) * 30 * (1 - s / .3); c.sy = (hash(f + 9) - .5) * 30 * (1 - s / .3); }
  estrada(c, u); ESPADA_PINHO = s >= 0; inCam(c, 1, () => {
    const vai = u > 6.35, x = N16.X - (vai ? (u - 6.35) * 520 : 0), J = tl(u, 3.75, 4.25), gira = u > 3.45 && !vai; if (vai) em(x, () => { sombraC(0, 110); naoki({ ...GN, gx: 30, gy: 176, ...anda((u - 6.35) * 520, 72, 334) }, -1, u); });
    pinheiro(u, false, false, s > 0 ? Math.sin(s * 60) * .035 * Math.max(0, 1 - s / .7) : 0);
    if (!vai) em(N16.X, () => { const p = gira ? { ...GN, gx: lerp(30, 130, Math.sin(PI * tl(u, 3.6, 4.2))), gy: lerp(176, 70, Math.sin(PI * tl(u, 3.6, 4.2))) } : NC(u); sombraC(gira ? 0 : -(p.x || 0), 110); naoki(p, gira ? 1 : -1, u, { armaFn: () => { if (s < 0) espadaAco(u > 2 ? Math.min(BLADE, (N16.X - corpo(p, 2).G[0] - PINHO - 42) / Math.cos(.22)) : BLADE); } }); if (u < 3.72) { g.save(); g.translate(gira ? -60 : 56, -310); g.rotate(gira ? 2.5 : .65); g.scale(.92, .92); toco(); cabo(); g.restore(); } });
    ESPADA_PINHO = true; estrela(PINHO + 50, -240, s);
    em(330, () => { sombraC(0, 110); kaitoV({ h: 312, l: 13, hd: lerp(18, 6, tl(u, 2.2, 2.5)) + 12 * tl(u, 5, 6), f: 46, b: -50, gx: 30, gy: 178, sw: 74, solta: [36, 176], ex: 1 }, -1, u, { semCabo: true }); });
    if (J > 0) { g.save(); g.translate(lerp(N16.X + 120, 130, J), lerp(-400, 26, J * J) - 160 * Math.sin(PI * J)); g.rotate(lerp(-.6, 2 * PI + .06, J)); toco(); cabo(); g.restore(); } });
  folhasAr(u, 18); balao(['QUANDO SOUBER USAR,', 'VEM BUSCAR.'], 560, 150, back2(tl(u, 4.5, 4.8)) * (1 - tl(u, 6.3, 6.5)), 470, 520, 60);
  const k = eio(tl(u, D - .95, D - .1)); if (k > 0) { const old = g; g = cv2.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.save(); c15(0, 6); g.restore(); g = old; g.save(); g.globalAlpha = k; g.drawImage(cv2, 0, 0); g.restore(); }
}

const portal = () => { for (const x of [150, 640]) { sh(P([[x - 22, 0, 1], [x - 20, -PORTAL, 1], [x + 20, -PORTAL, 1], [x + 22, 0, 1]]), '#8a5c3a', '#5b3b25', 5, 14, 0); } sh(P([[60, -PORTAL, 1], [70, -PORTAL - 60, 1], [720, -PORTAL - 60, 1], [730, -PORTAL, 1]]), '#a8784c', '#74502f', 5, 0, -14); };
const POVO = [[-560, 'chapeu', .25], [-450, 'mulher', .75], [-350, 'velho', 1.15], [-60, 'homem', .5]];
function c13(u, D) {
  POCA = 330; const c = { cx: lerp(40, 100, eio(tl(u, 0, 1))), z: 1.04 }; vila(c, u, { semCeleiro: true, folhas: 44 }); inCam(c, 1, () => { portal(); const cai = eio(tl(u, .3, .75)), x = lerp(80, 390, eout(tl(u, .15, .8))), lev = eio(tl(u, 1.45, 2.1)), gr = eio(tl(u, 2.0, 2.35)), br = Math.sin(u * 11) * 5 * gr;
    POVO.forEach(([x, t]) => { if (t !== 'homem' && t !== 'chapeu') em(x, () => { sombraC(0, 90); pessoa(t, { ...PARADO, ex: 2 }, 1, u); }); }); em(-250, () => { sombraC(0, 90); pessoa('mika', { ...PARADO, gx: 30, gy: 150, ex: 2 }, 1, u); }); em(-165, () => { sombraC(0, 70); pessoa('menino', { ...PARADO, hd: 8, ex: 2 }, 1, u, { cintura: true, semCabo: true }); });
    const em_ = eio(tl(u, .05, .3)) * (1 - eio(tl(u, .8, 1.3))); for (const [t, dx] of [['chapeu', -40], ['homem', 0]]) em(-150 + dx * 2 + 160 * em_, () => { sombraC(0, 90); pessoa(t, { ...PARADO, l: 4 + 22 * em_, gx: 50 + 140 * em_, gy: 140 - 90 * em_, sw: 0, pega: 24, f: 34 + 40 * em_, b: -40 - 40 * em_, ex: 2 }, 1, u); });
    em(x, () => { sombraC(0, 110); const no = u > 1.35, ch = { h: 104, l: 38, f: -100, b: -118, hd: 12 }, dir = u < 1.1 ? 1 : -1, pe = { h: 312, l: 8, f: 56, b: -62, hd: -4 }, q = lev > 0 ? mist(ch, pe, lev) : mist({ h: 312, l: 24, f: 40, b: -50, hd: 8 }, ch, cai); kaitoV({ ...q, gx: lerp(lerp(110, 60, cai), 176, gr), gy: lerp(lerp(60, 168, cai), -12, gr) + br, sw: lerp(70, -8, gr), solta: [40, 150], ex: gr > .5 && Math.sin(u * 9) > -.5 ? 2 : 1 }, dir, u, { semCabo: true }); });
    const l = u - .72; if (l > 0 && l < .6) for (let i = 0; i < 20; i++) { const X = 390 + (hash(i) - .5) * 700 * l, y = 40 - (200 + hash(i + 4) * 500) * l + 1300 * l * l; if (y < 70) { g.fillStyle = i % 3 ? '#6b4527' : '#8d6238'; g.beginPath(); g.arc(X, y, 6 + hash(i + 8) * 9, 0, 7); g.fill(); } }
    if (gr > .6 && u < 5.8) { for (let i = 0; i < 3; i++) { const k = (u * 1.6 + i / 3) % 1; g.strokeStyle = `rgba(255,255,255,${.7 * (1 - k)})`; g.lineWidth = 7; g.beginPath(); g.arc(x - 60, -500, 90 + 190 * k, PI * 1.06, PI * 1.32); g.stroke(); } } }); folhasAr(u, 22);
}
function c14(u, D, o) {
  POCA = 330; const c = { cx: lerp(100, 30, eio(u / D)), z: lerp(1.04, .86, eio(u / D)) }; vila(c, u, { semCeleiro: true, folhas: 44 }); inCam(c, 1, () => { portal(); const vai = (x, t0, fn) => { const a = u - t0, w = Math.max(0, a - .15) * 62; em(x - w, () => { sombraC(0, 90); fn(a > 0 ? -1 : 1, a > .15 ? anda(w, 44, 320) : {}); }); };
    POVO.forEach(([x, t, d]) => vai(t === 'chapeu' ? -140 : x, .3 + d, (dir, w) => pessoa(t, { ...PARADO, ex: 2, ...w }, dir, u)));
    vai(-165, 2.3, (dir, w) => pessoa('menino', { ...PARADO, hd: 14, ex: 2, ...w }, dir, u, { cintura: u < 1.5, semCabo: true })); if (u > 1.5) { const a = u - 1.5, k = Math.min(1, a / .3); g.save(); g.translate(-190, lerp(-190, 20, k * k)); g.rotate(-.3 + .3 * k); sh(limb([-80, 0], [80, 0], 6, 5), '#4a3427', '#2b1d15', 4, 2, -3); g.restore(); }
    vai(-250, 3.7, (dir, w) => pessoa('mika', { ...PARADO, hd: 6, ex: 2, ...w }, dir, u)); const q = eio(tl(u, .4, 2.2)); em(390, () => { sombraC(0, 110); kaitoV({ h: 312, l: lerp(8, 13, q), hd: lerp(-4, 20, q), f: 50, b: -50, gx: lerp(176, 34, q), gy: lerp(-12, 176, q), sw: lerp(-8, 74, q), solta: [36, 176], ex: 1 }, -1, u, { semCabo: true }); }); if (o) o(); }); folhasAr(u, 26);
}

// 15. sozinho na neve
const pose15 = u => ({ ...KT(0), gx: 58 + Math.sin(u * 3) * 3, gy: 164, l: 13 + Math.sin(u * 3.4) * 1.6, h: 318 });
function c15(u, D) { const k = eio(tl(u, 0, 4.6)), c = { cx: lerp(-60, 0, k), z: lerp(.72, 1, k) }; neve(c, u); inCam(c, 1, () => { em(KX, () => { sombraC(0); kaito(pose15(u), 0, -1, u, { semArmadura: true, semBainha: true, troca: 0 }); }); const b = (u % 1.85) / 1.2; if (b < 1) for (let i = 0; i < 5; i++) { g.fillStyle = `rgba(255,255,255,${.6 * (1 - b)})`; g.beginPath(); g.arc(KX - 128 - i * 13 - 40 * b, -520 - 12 * b - i * 4, 9 + i * 3 + 13 * b, 0, 7); g.fill(); } }); flocos(u + 3, 'neve', 110); }

// 16. o treino: corte de cima, estocada, varrida baixa; o corpo muda, e o último golpe termina em aço
const D16 = 3.6, C16 = 1.3, GUARDA = { h: 300, l: 8, gx: 96, gy: 96, sw: -38, f: 62, b: -84, hd: -4, ex: 1 };
const TR16 = trilha([[0, { ...GUARDA, h: 312, l: 14 }], [.42, { h: 318, l: -4, gx: 26, gy: -74, sw: -118, f: 50 }], [.6, { gx: 20, gy: -80, sw: -126 }], [.8, { x: 26, h: 272, l: 26, gx: 176, gy: 62, sw: 26, f: 116, b: -140 }], [1.05, { h: 262, l: 32, gx: 160, gy: 100, sw: 40 }], [1.3, {}],
  [1.301, { ...GUARDA, x: 0 }], [1.62, { x: -14, h: 286, l: -2, gx: 6, gy: 66, sw: -4, f: 66, b: -96 }], [1.8, { x: 52, h: 238, l: 24, gx: 200, gy: 26, sw: -3, f: 138, b: -180 }], [2.02, { gx: 196, gy: 30 }],
  [2.42, { x: 30, h: 222, l: 20, gx: 20, gy: 150, sw: 150, f: 110, b: -150 }], [2.55, { h: 206 }], [2.75, { x: 50, h: 196, l: 32, gx: 186, gy: 96, sw: 8, f: 140, b: -190 }], [2.95, { gx: 150, gy: -40, sw: -58, l: 16, h: 226 }], [3.15, {}], [3.75, { ...KT(.15), x: KT(.15).x }], [9, {}]]);
const VENTO16 = [[.62, .9], [1.66, 1.86], [2.57, 2.95]];
function c16(u, D) {
  const v = u - D16; if (v > .15) return golpe(v); const pri = u < C16, c = pri ? { cx: 40, z: 1.1 } : cam(0), F = pri ? 0 : 1; neve(c, tp(Math.min(v, 0)) + u * 1.5);
  inCam(c, 1, () => em(KX, () => { sombraC(0); if (VENTO16.some(([a, b]) => u > a && u < b + .1)) { g.save(); g.scale(-1, 1); for (let j = 0; j < 14; j++) { const a = corpo(TR16(u - j * .011), F), b = corpo(TR16(u - j * .011 - .011), F); g.fillStyle = `rgba(255,255,255,${.55 * (1 - j / 14)})`; g.beginPath(); g.moveTo(...lamP(a, 200)); g.lineTo(...lamP(b, 200)); g.lineTo(...lamP(b, 90)); g.lineTo(...lamP(a, 90)); g.fill(); } g.restore(); }
    kaito(TR16(u), F, -1, u, { semArmadura: true, semBainha: true, troca: 0 }); })); flocos(u * 1.5 + 3, 'neve', pri ? 90 : 150);
  const w = 1 - Math.abs(u - C16) / .1; if (w > 0) { g.fillStyle = `rgba(240,247,255,${w})`; g.fillRect(0, 0, 1080, 1920); }
}

// 17. só cabe um
function ponte17(v, s) { const c = cam(8); ponteP(c, v, tp(v) + 5); inCam(c, 1, () => { [[-860, 3], [-750, 2], [-640, 1]].forEach(([x, i], j) => { const d = 28 + j * 24 + 26 * s; sombraC(x - d, 100); bandido({ x: x - d, h: 302 + Math.sin(v * 2 + i) * 2, l: -8 - 4 * s, gx: 70, gy: 120, sw: -64 - j * 5, f: 60, b: -64, pega: 96, ex: 1 }, i, 1, v); }); const b = BT(8.2); b.x -= 60 * s; b.f += 14 * Math.sin(v * 6) * (1 - s); sombraC(b.x, 120); bandido(b, 0, 1, v, { corte: CORTE });
  em(KX, () => { sombraC(-60); const p = KT(8.3); kaito(mist(p, { ...p, ...SENTADO, hd: 0 }, eio(s)), 2, -1, v); }); }); flocos(tp(v), 'petala', 90); faltam(39); }
function c17(u, D) { const C = 3.15; if (u < C) { const k = u / C; borra(6, () => ponteP({ cx: 0, z: 1.5 }, u, u + 14)); { const s = lerp(2.9, 3.2, eio(k)); g.save(); g.translate(540, 830 + Math.sin(u * 1.8) * 3); g.scale(s, s); sh(P([[-184, 230, 1], [184, 230, 1], [196, 700, 1], [-196, 700, 1]]), CK_.arm, CK_.armd, 5, 14, -8); for (let i = 0; i < 4; i++) { ln(P([[-190, 292 + i * 44], [0, 300 + i * 44], [190, 292 + i * 44]], false), 'rgba(35,6,10,.65)', 5); for (let j = -6; j <= 6; j++) ln(P([[j * 26 - 4, 286 + i * 44], [j * 26 + 4, 300 + i * 44]], false), CK_.cord, 4); } rostoK(0, 0, 1, 2, 'foco'); g.restore(); } flocos(u + 12, 'petala', 40); faltam(39); } else ponte17(u + 5.2, tl(u, C + .5, C + 1.7)); }

// 18. quatro meses antes: bate no pinheiro e quem cai é ele
const CT = trilha([[0, { ...POSEA }], [.05, { hp: 0, sh: 0, h: 290, gx: 80, gy: 110, sw: -30, l: 14 }], [.55, { x: 30, h: 296, gx: 24, gy: -70, sw: -118, l: 0, f: 110, b: -120 }], [.86, { x: 70, h: 246, gx: 160, gy: 40, sw: 4, l: 20, f: 110, b: -190 }], [.93, { gx: 118, gy: 66, sw: 34, l: 4, x: 58 }], [1.2, { gx: 90, gy: 120, sw: 66, l: 10, h: 236, ex: 1 }], [1.5, { h: 196, l: 30, gx: 80, gy: 150, sw: 70 }], [1.72, { x: 66, h: 108, l: 58, gx: 120, gy: 90, sw: 40, b: -250, f: -90 }], [1.92, { x: 74, h: 42, l: 88, gx: 150, gy: 26, sw: 8, f: -296, b: -326, hd: 10 }], [2.02, { h: 46, l: 84 }], [2.12, { h: 40, l: 89 }], [9, {}]]), PX = PINHO + 44 + lamP(corpo(CT(.86), 0), TOCO)[0];   // a ponta do bambu encosta na casca
function c18(u, D) {
  const A = 2.5, T = 3.74, F = D - 2.9; if (u < A) ponte17(u + 9, 1); else {
    const a = u - T, z = lerp(1.0, 1.32, eio(tl(u, 4.9, 6.7))), c = { cx: lerp(-30, -90, eio(tl(u, 4.9, 6.7))), z, sx: 0, sy: 0 }; if (a > 1.86 && a < 2.1) c.sy = (hash(Math.floor(u * 24)) - .5) * 30; neve(c, u); inCam(c, 1, () => em(PX, () => { sombraC(-40, 150); const p = CT(Math.max(0, a)); if (a < 0) p.x += Math.sin(u * 50) * 2; kaito(p, 0, -1, u, { semArmadura: true, semBainha: true, troca: 0 }); const h = a - .86; if (h > 0 && h < .25) { const q = lamP(corpo(CT(.86), 0), 196); g.save(); g.translate(-q[0], q[1]); for (let j = 0; j < 7; j++) { const w = j / 7 * 6.28, d = 24 + 80 * eout(h / .25); ln(P([[Math.cos(w) * d * .5, Math.sin(w) * d * .5], [Math.cos(w) * d, Math.sin(w) * d]], false), `rgba(255,255,255,${1 - h / .25})`, 7); } g.restore(); }
      const f = a - 1.9; if (f > 0 && f < .7) for (let i = 0; i < 20; i++) { const k = f / .7; g.fillStyle = `rgba(255,255,255,${(1 - k) * .95})`; g.beginPath(); g.arc(-300 + (hash(i) - .5) * 420 * eout(k), -14 - 90 * hash(i + 4) * Math.sin(PI * k), 12 + 16 * hash(i + 7), 0, 7); g.fill(); }
      const n = a - 2.35; if (n > 0) { const y = Math.min(-128, -640 + 1500 * n * n); sh(P([[-348, y], [-332, y - 26], [-296, y - 32], [-264, y - 14], [-256, y + 6], [-302, y + 12]]), '#ffffff', '#c3d6e6', 4, 5, -5); } })); flocos(u + 3, 'neve', 100);
    const n = a - 2.55; if (n > 0) { const k = back2(tl(n, 0, .3)); g.save(); g.translate(540, 250); g.scale(k, k); g.fillStyle = 'rgba(27,20,32,.82)'; g.beginPath(); g.roundRect(-400, -84, 800, 132, 20); g.fill(); txt('DIA 1 DE 120', 0, 14, 82, '#ffd257', 'center', 10); g.restore(); }
    const w = 1 - tl(u, A, A + .3); if (w > 0) { g.fillStyle = `rgba(255,255,255,${w})`; g.fillRect(0, 0, 1080, 1920); }
  }
  const e = eio(tl(u, F, F + .5)); if (e > 0) { window.NOSUB = true; g.fillStyle = `rgba(14,10,20,${.8 * e})`; g.fillRect(0, 0, 1080, 1920); const k = back2(tl(u, F + .2, F + .65)); g.save(); g.translate(540, 800); g.scale(k, k); txt('CONTINUA...', 0, 0, 122, '#fff', 'center', 18); g.restore(); const q = eout(tl(u, F + .7, F + 1.1)); g.globalAlpha = q; txt('PARTE 2', 540, 960, 58, '#f0d79a'); txt('O INVERNO', 540, 1080, 112, '#ffd257', 'center', 14); g.globalAlpha = 1; }
}
