// [CLAUDE-CODE-AUDIT]
// ID                 : 20261222-103324-3f7d
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Cena do golpe de O Falso
// Assunto            : Cena em que o bambu vira aco, extraida do teste aprovado
// Origem             : solicitacao do usuario
// Motivo             : Com o treino no lugar do golpe unico, ele precisa aparecer mais forte antes do golpe da ponte
// Criado em          : 2026-12-22 10:02:45
// Ultima modificacao : 2026-12-22 10:33:24
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// O golpe da Parte 1 (bambu na neve vira aço na ponte), aprovado no teste _teste-corte. Depende de pecas.js.
// tempos da cena 16 (roteiro)
const T_TROCA = 3.2, T_HIT = 3.8, STOP = .09, T_CLIC = 6.5, KX = 300;       // KX = onde Kaito está no mundo; olha para a esquerda
const at = v => v < T_HIT ? v : v < T_HIT + STOP ? T_HIT : v - STOP;         // pausa do impacto
// tempo das partículas: o vento para quando ele respira
const VT = [[-12, 1], [2.3, 1], [2.9, .04], [3.2, .04], [3.8, .35], [4.1, 1], [99, 1]];
const tp = v => { let s = 0; for (let i = 0; i < VT.length - 1; i++) { const [a, p] = VT[i], [b, q] = VT[i + 1]; if (v <= a) break; const e = Math.min(v, b), m = p + (q - p) * (e - a) / (b - a); s += (p + m) / 2 * (e - a); } return s; };
const POSEA = { ex: 1, x: 0, h: 262, l: 24, hp: 1, sh: 1, f: 80, b: -125, hd: -8 };
const KT = trilha([
  [0, { ex: 1, x: -6, h: 318, l: 12, gx: 62, gy: 160, sw: 60, f: 40, b: -70, hd: 14 }], [.7, { h: 314, l: 13 }], [1.25, { gx: 70, gy: 150, sw: 118, f: 60, b: -100 }],
  [1.95, { ...POSEA, x: -2, h: 270, l: 21 }], [2.5, POSEA], [3.0, { h: 254, l: 27 }], [3.12, { x: 22, h: 244, sh: .62, f: 118, fy: 26, b: -147 }],
  [3.26, { x: 48, h: 234, l: 25, hp: .25, sh: 0, gx: 30, gy: 168, sw: 132, f: 132, fy: 0, b: -173 }], [3.42, { hp: 0, x: 58, gx: 70, gy: 172, sw: 100, b: -183 }], [3.62, { x: 66, h: 236, gx: 128, gy: 128, sw: 48, b: -191, l: 20 }],
  [3.8, { x: 72, h: 246, gx: 172, gy: 64, sw: 4, l: 15, b: -197, f: 126, hd: -4 }], [3.92, { x: 74, h: 258, gx: 130, gy: -72, sw: -72, l: 8 }], [4.1, { gx: 100, gy: -110, sw: -98, l: 5 }], [5.0, { h: 262, gx: 100, gy: -104, sw: -95 }],
  [5.4, { h: 280, l: 4, gx: 122, gy: 40, sw: -20 }], [5.65, { gx: 112, gy: 105, sw: 60 }], [5.85, { hp: .8, gx: 60, gy: 150, sw: 140, sh: .1, h: 296 }], [5.98, { hp: 1, sh: .25 }], [6.3, { sh: .8 }], [6.5, { sh: 1, h: 312, l: 2 }], [7.2, { h: 330, l: -1, hd: 0, x: 60, f: 70, b: -100 }], [9, {}]]);
const kP = (v, tr) => { const p = KT(v), k = tr ? tl(v, 1.3, 1.9) * (1 - tl(v, 2.5, 2.8)) : 0; p.x += Math.sin(v * 52) * 2.4 * k; p.l += Math.sin(v * 61 + 1) * .9 * k; p.gx += Math.sin(v * 47) * 3 * k; return p; };
// bandido: a lança é encaixada por conta no meio da lâmina do Kaito no instante do golpe
const world = p => [KX - p[0], p[1]], CORTE = 168, MEIO = 140, COMP = 190;
const C0 = world(lamP(corpo(KT(T_HIT), 2), MEIO));
const BASEB = { h: 268, l: 24, gx: 92, gy: 74, sw: -2, f: 118, b: -140, pega: 125, ex: 0 };
const [BX, BGY] = (() => { let x = -400, gy = 74; for (let i = 0; i < 12; i++) { const p = lamP(corpo({ ...BASEB, x, gy }, 1), CORTE); x += C0[0] - p[0]; gy += C0[1] - p[1]; } return [x, gy]; })();
const BT = trilha([
  [3.0, { ...BASEB, gy: BGY, x: BX - 74, f: 134, b: -110, h: 276, by: 22 }], [3.5, { x: BX - 26, f: 120, b: -158, by: 6 }], [3.8, { x: BX, h: 268, f: 118, b: -170, by: 0 }],
  [3.98, { x: BX + 26, h: 262, l: 30, sw: -34, gy: BGY - 60, ex: 1, f: 92, b: -190 }], [4.2, { x: BX - 14, h: 196, l: -22, gx: 100, gy: -30, sw: -46, f: 128, fy: 46, b: 20 }], [4.42, { x: BX - 40, h: 58, l: -52, gx: 118, gy: -6, sw: -30, f: 190, fy: 62, b: 128, by: 30 }], [4.55, { h: 40, l: -60 }], [4.7, { h: 44, l: -48, fy: 0, by: 0, f: 178, b: 140, hd: 20 }],
  [5.1, { l: -30, gx: 92, gy: 70, sw: -14, hd: 16 }], [5.7, { hd: 30 }], [6.2, { x: BX - 70, f: 130, b: 168 }], [6.7, { x: BX - 100, f: 186, b: 128 }], [7.2, { x: BX - 135, f: 140, b: 176 }], [7.7, { x: BX - 165, f: 180, b: 130 }], [9, {}]]);
function cam(v) { const a = eio(tl(v, 3.95, 4.75)), h = v - T_HIT, s = h >= 0 && h < .4 ? (1 - h / .4) ** 2 : 0, f = Math.floor(v * 24); return { cx: lerp(0, -150, a), z: lerp(1.0, .9, a) * (1 + .02 * tl(v, 0, 3)), sx: (hash(f) - .5) * 52 * s, sy: (hash(f + 9) - .5) * 52 * s, r: (hash(f + 4) - .5) * .02 * s }; }
const kSw = v => tl(v, T_TROCA + .05, T_HIT - .12);
function mundoNeve(v, c) {
  neve(c, tp(v)); inCam(c, 1, () => { g.translate(KX, 0); sombraC(0); kaito(kP(v, true), 1, -1, v, { semArmadura: true, semBainha: true, troca: kSw(v) }); });
  if (v > 2.48 && v < 3.2) { const k = tl(v, 2.48, 3.15); inCam(c, 1, () => { for (let i = 0; i < 6; i++) { g.fillStyle = `rgba(255,255,255,${.75 * (1 - k)})`; g.beginPath(); g.arc(KX - 150 - i * 16 - 60 * eout(k), -470 - i * 5 - 14 * k, 11 + i * 3 + 16 * k, 0, 7); g.fill(); } }); }
  jorro(v, c, 'rgba(255,255,255,'); flocos(tp(v), 'neve', 90);
}
function jorro(v, c, col) { const a = v - 3.2; if (a > 0 && a < .7) inCam(c, 1, () => { for (let i = 0; i < 16; i++) { const k = a / .7; g.fillStyle = col + (1 - k) * .9 + ')'; g.beginPath(); g.arc(KX - 200 + (hash(i) - .65) * 260 * eout(k), -8 - hash(i + 5) * 110 * Math.sin(PI * Math.min(1, k * 1.1)), 9 + hash(i + 8) * 13, 0, 7); g.fill(); } }); }
function mundoPonte(v, c) {
  const a = at(v), b = BT(a), cortada = a > T_HIT + .001;
  ponteP(c, v, tp(v) + 5);
  inCam(c, 1, () => {
    const rec = eio(tl(v, 6.75, 7.3));        // a primeira fila recua
    [[-860, 3], [-750, 2], [-640, 1]].forEach(([x, i], j) => { const d = rec * (28 + j * 24); sombraC(x - d, 100); bandido({ x: x - d, h: 316 - rec * 14 + Math.sin(v * 2 + i) * 2, l: 6 - rec * 14, gx: 70, gy: 120, sw: -64 - j * 5, f: 60 + d * (1 - rec), b: -64, fy: 30 * Math.sin(PI * rec), pega: 96, ex: rec }, i, 1, v); });
    sombraC(b.x, 120); bandido(b, 0, 1, v, { corte: cortada ? CORTE : 0, comp: COMP });
    g.save(); g.translate(KX, 0); sombraC(-60); rastroK(v); kaito(kP(a, false), 2, -1, v, { troca: kSw(v) }); g.restore();
    if (cortada) { const u = a - T_HIT, x = C0[0] + 40 - 70 * u, y = C0[1] - 980 * u + 1050 * u * u; if (y < 330) { g.save(); g.translate(x, y); g.rotate(-.1 - u * 13); g.translate(-30, 0); sh(P([[-34, -5, 1], [-20, -1, 1], [-40, 4, 1], [-24, 7, 1], [24, 7, 1], [24, -7, 1], [-24, -7, 1]]), '#a87446', '#6f4826', 3.8, 0, -5); pontaLanca(24); g.restore(); }
      for (let i = 0; i < 20; i++) { const l = .35 + hash(i) * .4; if (u > l) continue; const X = C0[0] + (hash(i + 3) - .62) * 1000 * u, Y = C0[1] - (150 + hash(i + 6) * 700) * u + 1500 * u * u; g.save(); g.translate(X, Y); g.rotate(i + u * 20 * (hash(i + 2) - .5)); g.fillStyle = i % 2 ? '#d7a56c' : '#8a5c34'; g.beginPath(); g.moveTo(-15 - hash(i) * 14, -3); g.lineTo(14, -4); g.lineTo(4, 5); g.fill(); g.restore(); } }
    const h = v - T_HIT; if (h >= 0 && h < .2) { const k = h / .2; g.save(); g.translate(...C0); for (let j = 0; j < 11; j++) { g.save(); g.rotate(j / 11 * 2 * PI + hash(j) * .5); const d = (110 + 260 * hash(j + 4) ** 1.5) * (.55 + .6 * eout(k)), e = d * (.15 + .75 * k), w = (9 + 9 * hash(j + 9)) * (1 - k); g.fillStyle = `rgba(255,250,225,${1 - k * .6})`; g.beginPath(); g.moveTo(e, -w); g.lineTo(d, 0); g.lineTo(e, w); g.lineTo(e * .6, 0); g.fill(); g.restore(); } g.restore(); }
    const p = a - 4.44; if (p > 0 && p < .7) for (let i = 0; i < 14; i++) { const k = p / .7; g.fillStyle = `rgba(226,216,196,${(1 - k) * .85})`; g.beginPath(); g.arc(b.x - 60 + (i - 7) * 28 * (1 + eout(k)), -10 - 34 * k * hash(i), 14 + 22 * k * hash(i + 4), 0, 7); g.fill(); }
    const s = a - 5.2; if (s > 0 && s < .8) { const k = s / .8; g.save(); g.translate(C0[0] - 58, 330); for (let i = 0; i < 14; i++) { const X = (hash(i) - .5) * 260 * s * 1.6, Y = -(200 + hash(i + 2) * 420) * s + 700 * s * s; g.fillStyle = `rgba(255,255,255,${1 - k})`; g.beginPath(); g.arc(X, Y, 9 * (1 - k) + 3, 0, 7); g.fill(); } g.strokeStyle = `rgba(255,255,255,${.9 * (1 - k)})`; g.lineWidth = 6; g.beginPath(); g.ellipse(0, 0, 30 + 120 * k, 9 + 26 * k, 0, 0, 7); g.stroke(); g.restore(); }
  });
  jorro(v, c, 'rgba(226,216,196,'); flocos(tp(v), 'petala', 90);
  const cl = v - T_CLIC; faltam(cl >= 0 ? 39 : 40, cl >= 0 ? Math.max(0, 1 - cl / .45) ** 2 : 0);
  if (cl >= 0 && cl < .3) inCam(c, 1, () => { const r = corpo(KT(at(v)), 2), [x, y] = world(r.M); g.save(); g.translate(x - 0 + 0, y); g.fillStyle = `rgba(255,255,255,${1 - cl / .3})`; const R = 130 * eout(cl / .3) + 20; for (let j = 0; j < 4; j++) { g.rotate(PI / 2); g.beginPath(); g.moveTo(-6, 0); g.lineTo(0, -R); g.lineTo(6, 0); g.fill(); } g.restore(); });
}
function rastroK(v) { const a = at(v); if (a < 3.3 || a > 4.12) return; g.save(); g.scale(-1, 1); const n = 30, dt = a < 3.8 ? .006 : .0045, R = []; for (let i = 0; i <= n; i++) { const r = corpo(KT(Math.max(3.28, a - i * dt)), 2); R.push([lamP(r, 306), lamP(r, 170)]); } for (let i = 0; i < n; i++) { const k = (1 - i / n) * .8 * (1 - tl(a, 3.98, 4.12)); g.fillStyle = `rgba(255,255,255,${k})`; g.beginPath(); g.moveTo(...R[i][0]); g.lineTo(...R[i + 1][0]); g.lineTo(...R[i + 1][1].map((q, j) => lerp(q, R[i + 1][0][j], (i + 1) / n))); g.lineTo(...R[i][1].map((q, j) => lerp(q, R[i][0][j], i / n))); g.fill(); } g.restore(); }
function golpe(v) {
  const c = cam(v);
  if (v < T_HIT) mundoNeve(v, c);
  if (v >= T_HIT) mundoPonte(v, c);
  else if (v > T_TROCA) {                     // a arma abre o outro mundo: uma borda presa nela, a outra dá a volta por trás e fecha no golpe
    const r = corpo(KT(v), 2), s0 = corpo(KT(T_TROCA), 2).sw, a1 = r.sw, a2 = lerp(s0, 4 + 360, eio(tl(v, T_TROCA, T_HIT))), o = r.G;
    const cam1 = fn => inCam(c, 1, () => { g.translate(KX, 0); g.scale(-1, 1); fn(); }), q = new Path2D(); q.moveTo(...o); q.arc(o[0], o[1], 3200, a1 * RAD, a2 * RAD); q.closePath();
    const M = cv2.getContext('2d'); M.setTransform(1, 0, 0, 1, 0, 0); const old = g; g = M; mundoPonte(v, c); g.globalCompositeOperation = 'destination-in'; g.fillStyle = '#000'; cam1(() => g.fill(q)); g.globalCompositeOperation = 'source-over'; g = old; g.drawImage(cv2, 0, 0);
    cam1(() => { for (const [a, w] of [[a1, 9], [a2, 6]]) { const u = [Math.cos(a * RAD), Math.sin(a * RAD)], d0 = a === a1 ? 310 : 0; for (const [W, col] of [[w * 3.4, 'rgba(255,240,190,.35)'], [w, '#fff']]) ln(P([[o[0] + u[0] * d0, o[1] + u[1] * d0], [o[0] + u[0] * 2600, o[1] + u[1] * 2600]], false), col, W); } });
  }
}
const cv2 = Object.assign(document.createElement('canvas'), { width: 1080, height: 1920 });
