// [CLAUDE-CODE-AUDIT]
// ID                 : 20261222-123907-636a
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Pecas de desenho de O Falso
// Assunto            : Biblioteca de desenho em canvas usada pelas cenas da serie O Falso
// Origem             : iniciativa do Claude
// Motivo             : Os pilares da ponte acabavam no meio da agua quando a camera ficava longe
// Criado em          : 2026-12-22 09:13:49
// Ultima modificacao : 2026-12-22 12:39:07
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// Peças de desenho de O Falso (canvas 2D). Cada cena.html carrega este arquivo antes do próprio script.
// Traço e utilidades vieram do teste aprovado (ep00-teste-luta).
const cv = document.getElementById('c');
let g = cv.getContext('2d');
const PI = Math.PI, RAD = PI / 180;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, k) => a + (b - a) * k;
const tl = (t, a, b) => clamp((t - a) / (b - a));
const eio = k => k * k * (3 - 2 * k), eout = k => 1 - (1 - k) ** 3, ein = k => k * k * k;
const hash = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
const INK = '#1b1420';

// ================= esqueleto =================
const SAYA = 162, BLADE = 300;
function ik(a, b, l1, l2, s) {
  let dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; const m = l1 + l2 - 1;
  if (d > m) { b = [a[0] + dx / d * m, a[1] + dy / d * m]; dx = b[0] - a[0]; dy = b[1] - a[1]; d = m; }
  const q = clamp((l1 * l1 + d * d - l2 * l2) / (2 * d * l1), -1, 1), A = Math.atan2(dy, dx) + s * Math.acos(q);
  return [[a[0] + Math.cos(A) * l1, a[1] + Math.sin(A) * l1], b];
}
// ================= traço =================
let SIL = null, LD = 1;
function P(pts, close = true) {              // curva suave por pontos; ponto com terceiro valor = canto vivo
  const q = new Path2D(), n = pts.length, mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  if (close) {
    const m0 = pts[0][2] ? pts[0] : mid(pts[n - 1], pts[0]); q.moveTo(m0[0], m0[1]);
    for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n], m = mid(a, b); if (a[2]) { q.lineTo(a[0], a[1]); q.lineTo(m[0], m[1]); } else q.quadraticCurveTo(a[0], a[1], m[0], m[1]); }
    q.closePath();
  } else { q.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < n - 1; i++) { const m = i < n - 2 ? mid(pts[i], pts[i + 1]) : pts[n - 1]; q.quadraticCurveTo(pts[i][0], pts[i][1], m[0], m[1]); } if (n === 2) q.lineTo(pts[1][0], pts[1][1]); }
  return q;
}
function sh(q, base, dark, lw = 4.5, ox = 9, oy = -9) {      // preenche em dois tons (luz vem do alto, à esquerda do mundo)
  if (SIL) { g.fillStyle = SIL; g.fill(q); return; }
  g.save(); g.clip(q); g.fillStyle = dark; g.fill(q); g.translate(-ox * LD, oy); g.fillStyle = base; g.fill(q); g.restore();
  if (lw) { g.strokeStyle = INK; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke(q); }
}
const ln = (q, col, lw) => { if (SIL) return; g.strokeStyle = col; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke(q); };
function limb(a, b, r1, r2) {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d, ny = (b[0] - a[0]) / d, A = Math.atan2(ny, nx), q = new Path2D();
  q.arc(a[0], a[1], r1, A, A + PI); q.arc(b[0], b[1], r2, A + PI, A + 2 * PI); q.closePath(); return q;
}
function grad(y0, y1, st) { const q = g.createLinearGradient(0, y0, 0, y1); st.forEach(([o, c]) => q.addColorStop(o, c)); return q; }
function serra(y, amp, seed, col, col2) {
  const p = new Path2D(); p.moveTo(-1500, 900); for (let x = -1500; x <= 1500; x += 30) p.lineTo(x, y - amp * (.55 * Math.sin(x * .0031 + seed) + .3 * Math.sin(x * .0083 + seed * 2.3) + .15 * Math.sin(x * .021 + seed * 5)) - amp * .5); p.lineTo(1500, 900); g.fillStyle = grad(y - amp * 1.4, y + 330, [[0, col], [1, col2]]); g.fill(p);
}
const BORDO = (() => { const q = new Path2D(), pts = []; for (const [a, d] of [[-205, .5], [-165, .86], [-128, .92], [-90, 1.12], [-52, .92], [-15, .86], [25, .5]]) { pts.push([a - 19, d * .4], [a - 9, d * .72], [a, d], [a + 9, d * .72]); } pts.forEach(([a, d], i) => { const x = Math.cos(a * RAD) * d, y = Math.sin(a * RAD) * d; i ? q.lineTo(x, y) : q.moveTo(x, y); }); q.lineTo(.06, .22); q.lineTo(.1, .8); q.lineTo(.03, .8); q.lineTo(-.04, .22); q.closePath(); return q; })();
function folha(x, y, s, r, col) { g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s * (.45 + .55 * Math.abs(Math.cos(r * 1.7)))); g.fillStyle = SIL || col; g.fill(BORDO); g.restore(); }

const txt = (t, x, y, s, col = INK, al = 'center', borda = 0) => { g.font = `900 ${s}px "Arial Black", Arial`; g.textAlign = al; if (borda) { g.strokeStyle = INK; g.lineWidth = borda; g.lineJoin = 'round'; g.strokeText(t, x, y); } g.fillStyle = col; g.fillText(t, x, y); };
// cabelo, faixa, pano: get(i) devolve onde a âncora estava i passos atrás
function pano(get, v, n, L, wd, col, dk, seed = 0, grav = .5, vento = .86) {
  const pts = [get(0)];
  for (let i = 1; i < n; i++) { const a = get(i), q = pts[i - 1], tx = a[0] - i * L * vento, ty = a[1] + i * L * grav + Math.sin(v * 5.2 - i * .75 + seed) * 5 * i ** .8, d = Math.hypot(tx - q[0], ty - q[1]) || 1; pts.push([q[0] + (tx - q[0]) / d * L, q[1] + (ty - q[1]) / d * L]); }
  const l = [], r = [];
  pts.forEach((q, i) => { const o = pts[Math.min(n - 1, i + 1)], z = pts[Math.max(0, i - 1)], d = Math.hypot(o[0] - z[0], o[1] - z[1]) || 1, W = wd(i / (n - 1)), nx = -(o[1] - z[1]) / d * W, ny = (o[0] - z[0]) / d * W; l.push([q[0] + nx, q[1] + ny]); r.unshift([q[0] - nx, q[1] - ny]); });
  l[n - 1][2] = 1; r[0][2] = 1; sh(P([...l, ...r]), col, dk, 4, 5, -5);
}

// ================= Kaito =================
// fase 0 = antes (magro, armadura sobrando) | 1 = treino (sem armadura, mãos enfaixadas) | 2 = depois (armadura justa, meia máscara)
const CK_ = { skin: '#e9b98f', skd: '#c48660', hair: '#3a2620', haird: '#20130f', arm: '#8e2a2b', armd: '#561519', cord: '#e2c58d', ferro: '#4a4752', ferrod: '#2a2831', pano: '#cfc4ae', panod: '#9d907a', calca: '#5b5348', calcad: '#393329', hak: '#34313d', hakd: '#1e1c25', faixa: '#f0e8d8', faixad: '#c2b69f', obi: '#2b2a33', obd: '#17161c', bambu: '#a9b465', bambud: '#6f7a3a' };
const CORPO = [{ tw: .68, lr: .74, om: -9, ll: 1 }, { tw: 1.12, lr: 1.12, om: 3, ll: 1 }, { tw: 1.2, lr: 1.2, om: 7, ll: 1 }];
const POSE = { x: 0, h: 325, l: 0, gx: 40, gy: 170, sw: 60, f: 40, b: -45, fy: 0, by: 0, hd: 0, hp: 0, sh: 0, ex: 0, solta: 0, pega: 44 };
function corpo(pose, fase) {
  const p = { ...POSE, ...pose }, B = CORPO[fase], L = p.l * RAD, sn = Math.sin(L), cs = Math.cos(L), H = [p.x, -p.h], up = d => [H[0] + sn * d, H[1] - cs * d];
  const S = up(176 + B.om), N = up(198 + B.om * .5), hr = L * .45 + p.hd * RAD, HD = [N[0] + Math.sin(hr) * 56 + 6 + (fase ? 0 : 9), N[1] - Math.cos(hr) * 56 + (fase ? 0 : 5)];
  const su = [Math.cos(SAYA * RAD), Math.sin(SAYA * RAD)], M = [H[0] + 30, H[1] - 26], sw = lerp(p.sw, SAYA, p.hp);
  let G = [S[0] + p.gx, S[1] + p.gy]; const e = BLADE * (1 - p.sh) + 14; G = [lerp(G[0], M[0] - su[0] * e, p.hp), lerp(G[1], M[1] - su[1] * e, p.hp)];
  const dx = G[0] - S[0], dy = G[1] - S[1], d = Math.hypot(dx, dy); if (d > 212) G = [S[0] + dx / d * 212, S[1] + dy / d * 212];
  const u = [Math.cos(sw * RAD), Math.sin(sw * RAD)], G2 = p.solta ? [S[0] + p.solta[0], S[1] + p.solta[1]] : p.hp > .5 ? [M[0] - 6, M[1] + 6] : [G[0] - u[0] * p.pega, G[1] - u[1] * p.pega];
  const S1 = [S[0] - 8 * B.tw * cs, S[1] + 6], S2 = [S[0] + 15 * B.tw * cs, S[1] + 4], [E1, W1] = ik(S1, G, 116, 112, 1), [E2, W2] = ik(S2, G2, 116, 112, 1);
  const [K1, A1] = ik([H[0] + 11, H[1]], [p.x + p.f, -p.fy - 16], 168, 168, -1), [K2, A2] = ik([H[0] - 11, H[1]], [p.x + p.b, -p.by - 16], 168, 168, -1);
  K1[1] = Math.min(K1[1], -16); K2[1] = Math.min(K2[1], -16);
  return { p, B, fase, H, S, N, HD, hr, L, G, G2, sw, u, S1, S2, E1, E2, W1, W2, K1, K2, A1, A2, M, su, len: BLADE * (p.hp > .5 ? 1 - p.sh : 1) };
}
function peK(a, lift, far) {
  g.save(); g.translate(a[0], a[1]); g.rotate(clamp(lift / 160, 0, .8));
  sh(P([[-20, -14], [2, -20], [22, -8], [44, 2], [48, 12, 1], [-22, 12, 1]]), far ? '#c9a27c' : CK_.skin, CK_.skd, 4, 4, -5); ln(P([[6, -16], [16, 0], [26, 10]], false), '#7a5a33', 6);
  sh(P([[-26, 9, 1], [50, 9, 1], [50, 16, 1], [-26, 16, 1]]), '#a9824e', '#7a5a33', 3, 0, 0); g.restore();
}
function pernaK(h, kn, a, r, far) {
  const c = CK_, f = r.fase, q = r.B.lr, deitado = r.p.h < 90 && r.p.hp < .5, coxa = deitado ? limb([h[0] + 14, h[1]], kn, 30 * q + 4, 28 * q + 4) : null;   // deitado: a grossura segue a perna, não a vertical
  if (f === 2) {                               // hakama presa na canela, com caneleira de ferro
    sh(coxa || P([[h[0] + 32, h[1] - 14], [kn[0] + 46, kn[1] - 20], [kn[0] + 40, kn[1] + 38], [kn[0] + 4, kn[1] + 62, 1], [kn[0] - 40, kn[1] + 40], [kn[0] - 44, kn[1] - 6], [h[0] - 44, h[1] + 22], [h[0] - 36, h[1] - 14]]), far ? c.hakd : c.hak, far ? '#121017' : c.hakd, 4.5, 12, -6);
    const m = [lerp(kn[0], a[0], .22), lerp(kn[1], a[1], .22)]; sh(limb(m, [a[0], a[1] - 10], 25, 18), far ? '#393641' : c.ferro, c.ferrod, 4.5, 8, -6); for (const k of [.4, .65]) ln(P([[lerp(m[0], a[0], k) - 20, lerp(m[1], a[1], k)], [lerp(m[0], a[0], k) + 21, lerp(m[1], a[1], k) + 3]], false), c.cord, 4.5);
  } else {                                     // calça gasta, canela enfaixada
    const m = [lerp(kn[0], a[0], .28), lerp(kn[1], a[1], .28)]; sh(limb(m, [a[0], a[1] - 8], 19 * q + 2, 14 * q + 2), far ? c.panod : c.pano, c.panod, 4, 6, -5); for (const k of [.2, .45, .7]) ln(P([[lerp(m[0], a[0], k) - 16 * q, lerp(m[1], a[1], k) + 5], [lerp(m[0], a[0], k) + 17 * q, lerp(m[1], a[1], k) - 5]], false), 'rgba(90,75,55,.7)', 3);
    const w = 33 * q + 5; sh(coxa || P([[h[0] + 26 * q + 4, h[1] - 14], [kn[0] + w, kn[1] - 12], [kn[0] + w * .95, kn[1] + 30], [kn[0] + 4, kn[1] + 46, 1], [kn[0] - w, kn[1] + 30], [kn[0] - w, kn[1] - 4], [h[0] - 30 * q - 4, h[1] + 20], [h[0] - 26 * q - 4, h[1] - 14]]), far ? c.calcad : c.calca, far ? '#262118' : c.calcad, 4.5, 10, -6);
    if (f === 0 && !far) { sh(P([[kn[0] - 6, kn[1] - 24, 1], [kn[0] + 22, kn[1] - 20, 1], [kn[0] + 20, kn[1] + 8, 1], [kn[0] - 8, kn[1] + 4, 1]]), '#7d7463', '#5d5546', 3, 3, -3); }
  }
}
function bracoK(s, e, m, r, far) {
  const c = CK_, q = r.B.lr, f = r.fase, L = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
  sh(limb(e, m, 18 * q, 14 * q), far ? c.skd : c.skin, c.skd, 4, 5, -5);
  if (f) { sh(limb(L(e, m, .38), L(e, m, .98), 17.5 * q, 15 * q), far ? c.faixad : c.faixa, c.faixad, 3.6, 5, -5); for (const k of [.5, .66, .82]) { const a = L(e, m, k), dx = m[0] - e[0], dy = m[1] - e[1], d = Math.hypot(dx, dy) || 1; ln(P([[a[0] - dy / d * 14 - dx / d * 4, a[1] + dx / d * 14 - dy / d * 4], [a[0] + dy / d * 14 + dx / d * 4, a[1] - dx / d * 14 + dy / d * 4]], false), 'rgba(120,100,75,.75)', 3); } }
  if (f === 2) sh(limb(L(e, m, .02), L(e, m, .42), 22 * q, 20 * q), far ? '#393641' : c.ferro, c.ferrod, 4, 6, -5);
  const dx = e[0] - s[0], dy = e[1] - s[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d, t = [e[0] + dx / d * 12, e[1] + dy / d * 12], w = 25 * q + 3;
  sh(P([[s[0] - nx * w, s[1] - ny * w], [e[0] - nx * w, e[1] - ny * w], [t[0] - nx * w, t[1] - ny * w, 1], [t[0] + nx * w * 1.25, t[1] + ny * w * 1.25 + 7, 1], [e[0] + nx * w, e[1] + ny * w], [s[0] + nx * w, s[1] + ny * w], [s[0] - dx / d * 20, s[1] - dy / d * 20]]), far ? c.panod : c.pano, far ? '#75694f' : c.panod, 4.5, 8, -8);
}
const maoK = (m, r) => { const q = r.B.lr * .5 + .5; sh(limb([m[0] - 4, m[1] - 3], [m[0] + 5, m[1] + 4], 15 * q, 14 * q), r.fase ? CK_.faixa : CK_.skin, r.fase ? CK_.faixad : CK_.skd, 4, 4, -5); if (r.fase) ln(P([[m[0] - 9, m[1] + 6], [m[0] + 10, m[1] - 5]], false), 'rgba(120,100,75,.75)', 3); };
function sode(s, q, ang, folga) {              // ombreira de placas; folgada nele antes, justa depois
  g.save(); g.translate(s[0], s[1]); g.rotate(ang); const w = 40 + folga * 9, h = 23 + folga * 3;
  for (let i = 3; i >= 0; i--) sh(P([[-w - i * 2, -30 + i * h, 1], [0, -38 + i * h], [w + i * 2, -28 + i * h, 1], [w + 1 + i * 2, 2 + i * h, 1], [0, -2 + i * h], [-w - 1 - i * 2, 2 + i * h, 1]]), CK_.arm, CK_.armd, 4, 8, -6);
  for (let i = 0; i < 4; i++) for (const x of [-w * .55, 0, w * .55]) ln(P([[x - 5, -18 + i * h], [x + 5, -8 + i * h]], false), CK_.cord, 4.5); g.restore();
}
function laminaK(L, tipo) {
  if (tipo === 'bambu') { sh(P([[10, -7, 1], [L, -6, 1], [L + 12, 0, 1], [L, 6, 1], [10, 7, 1]]), CK_.bambu, CK_.bambud, 3.4, 0, -5); for (let x = 60; x < L; x += 62) { ln(P([[x, -8], [x, 8]], false), '#59632b', 5); ln(P([[x + 5, -7], [x + 5, 7]], false), '#d3dc93', 2.5); } return; }
  const q = new Path2D(); q.moveTo(18, -6.5); q.quadraticCurveTo(L * .55, -19, L + 4, -8); q.lineTo(L + 18, -2); q.quadraticCurveTo(L * .55, 2, 18, 6.5); q.closePath(); if (SIL) { g.fillStyle = SIL; g.fill(q); return; }
  g.fillStyle = '#eef4fa'; g.fill(q); g.save(); g.clip(q); g.fillStyle = '#9fb0c4'; g.fillRect(0, -30, 400, 25); g.restore(); g.strokeStyle = INK; g.lineWidth = 3.2; g.lineJoin = 'round'; g.stroke(q);
}
function punho() { sh(P([[-62, -8, 1], [14, -8, 1], [14, 8, 1], [-62, 8, 1]]), '#3a2a26', '#1c1412', 3.5, 0, -4); for (let i = 0; i < 5; i++) ln(P([[-54 + i * 13, -6], [-46 + i * 13, 6]], false), '#d9c194', 2.6); sh(P([[12, -19], [20, -19], [20, 19], [12, 19]]), '#75706c', '#474340', 3.5, 0, -4); }
// cabo da vara de bambu: o próprio bambu com um pano enrolado, sem guarda
function cabo() { sh(P([[-64, -7.5, 1], [16, -7, 1], [16, 7, 1], [-64, 7.5, 1]]), CK_.bambu, CK_.bambud, 3.4, 0, -5); sh(P([[-50, -9, 1], [4, -9, 1], [4, 9, 1], [-50, 9, 1]]), '#cfc4ae', '#9d907a', 3.2, 0, -4); for (let i = 0; i < 4; i++) ln(P([[-44 + i * 13, -8], [-38 + i * 13, 8]], false), 'rgba(90,75,55,.7)', 2.6); }
function cabecaK(r, ex = 0) {
  const c = CK_, f = r.fase; g.save(); g.translate(r.HD[0], r.HD[1]); g.rotate(r.hr); const s = f ? 1.02 : .97; g.scale(s, s);
  sh(P(f ? [[-24, 22], [18, 24], [18, 68, 1], [-32, 68, 1]] : [[-15, 24], [12, 26], [8, 68, 1], [-24, 68, 1]]), c.skd, c.skd, 4);
  sh(P([[-46, -8], [-40, -50], [0, -66], [38, -48], [44, -16], [36, 4], [-22, 32], [-44, 18]]), c.hair, c.haird, 4.5, 8, -8);
  sh(P([[-4, -38], [34, -34], [45, -12], [44, -4], [56, 11, 1], [46, 17], [48, 24, 1], [44, 29], [42, 44], [f ? 31 : 27, 51], [f ? 4 : 10, f ? 46 : 41], [-15, 24], [-18, -8]]), c.skin, c.skd, 4.5, 8, -10);
  sh(P([[-20, -6], [-6, -8], [-4, 10], [-14, 18], [-22, 8]]), c.skin, c.skd, 3.5, 3, -3);
  if (!SIL) {
    const ab = f ? 0 : 3; g.fillStyle = '#fff'; g.beginPath(); g.moveTo(19, -3); g.quadraticCurveTo(30, -9 - ab, 42, -5); g.quadraticCurveTo(34, 7 + ab * .5, 23, 5); g.fill();
    g.fillStyle = '#7a4a22'; g.beginPath(); g.ellipse(33, -1.5, 5, 6.2, 0, 0, 7); g.fill(); g.fillStyle = '#120c14'; g.beginPath(); g.ellipse(34, -1.5, 2.4, 3.6, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillRect(34, -5, 2.5, 2.5);
    ln(P([[16, -2], [28, -9 - ab], [44, -5]], false), INK, 5); ln(P(f ? [[13, -18], [30, -16], [46, -9]] : [[14, -14], [28, -21], [45, -20]], false), c.haird, 6.5);
    if (!f) { ln(P([[20, 9], [30, 12], [38, 9]], false), 'rgba(120,70,60,.6)', 3); g.globalAlpha = .4; g.fillStyle = c.skd; g.fill(P([[2, 18], [22, 20], [26, 36], [12, 38]])); g.globalAlpha = 1; if (ex > 1.5) { const m = P([[27, 26], [42, 24], [46, 34], [41, 43], [31, 42]]); g.fillStyle = '#4a1518'; g.fill(m); ln(m, INK, 3.4); } else ln(P(ex > .5 ? [[30, 33], [38, 30], [47, 32]] : [[27, 27], [36, 34], [47, 27]], false), INK, 3.4); }
    if (f === 1) { ln(P([[33, 32], [47, 30]], false), INK, 3.6); g.globalAlpha = .25; g.fillStyle = '#3a2620'; g.fill(P([[-8, 20], [16, 32], [44, 35], [42, 46], [28, 51], [4, 45]])); g.globalAlpha = 1; }
  }
  if (f === 2) { sh(P([[-14, 8, 1], [18, 6], [46, 0, 1], [61, 13, 1], [51, 20], [55, 33], [47, 50], [31, 58], [2, 50], [-16, 28]]), c.ferro, c.ferrod, 4.5, 8, -7); ln(P([[26, 40], [38, 33], [54, 33]], false), '#15131a', 6); ln(P([[10, 14], [26, 20], [34, 15]], false), '#77727f', 4); ln(P([[-14, 18], [-34, 8]], false), c.cord, 5); }
  if (f === 0) sh(P([[-42, -34, 1], [-44, -66, 1], [-16, -62], [2, -80, 1], [16, -60], [44, -62, 1], [46, -38], [62, -14, 1], [44, -20], [44, 6, 1], [28, -18], [20, 8, 1], [8, -20], [-2, 16, 1], [-12, -14], [-20, 28, 1], [-32, 10], [-40, 40, 1], [-54, 18], [-64, 24, 1], [-54, -10]]), c.hair, c.haird, 4.5, 8, -9);
  else {
    pano(i => [-34 - i * .5, -50], 1 + f, 5, 15, u => 12 * Math.sin(PI * (u * .75 + .25)) + 2, c.hair, c.haird, f, .1); sh(P([[-44, -58], [-30, -64], [-26, -44], [-40, -38]]), f === 2 ? c.arm : c.faixa, f === 2 ? c.armd : c.faixad, 3.5, 3, -3);
    sh(P([[-42, -34], [-22, -64], [8, -70], [38, -54], [47, -32, 1], [40, -34], [f === 1 ? 52 : 46, -8, 1], [32, -32], [8, -36], [-8, -14], [-14, 18, 1], [-28, 8], [-40, 26, 1], [-50, 0]]), c.hair, c.haird, 4.5, 8, -9); ln(P([[-24, -56], [2, -62], [26, -52]], false), 'rgba(190,150,120,.4)', 5);
  }
  g.restore();
}
// desenha o Kaito inteiro. dir 1 = olhando para a direita. o.arma: 'aco' | 'bambu' | null
function kaito(pose, fase, dir = 1, v = 0, o = {}) {
  const r = corpo(pose, fase), c = CK_, B = r.B, cs = Math.cos(r.L), sn = Math.sin(r.L), arma = o.arma === undefined ? (fase === 2 ? 'aco' : 'bambu') : o.arma;
  g.save(); g.scale(dir, 1); LD = dir; const T = (x, y) => [r.H[0] + x * B.tw * cs + y * sn, r.H[1] + x * B.tw * sn - y * cs], A = fase !== 1 && !o.semArmadura; if (o.semBainha) r.len = BLADE;
  const Z = (x, y) => [r.H[0] + x * cs + y * sn, r.H[1] + x * sn - y * cs];   // armadura: largura dela, não a do corpo
  bracoK(r.S2, r.E2, r.W2, r, true); maoK(r.W2, r);
  peK(r.A2, r.p.by, true); pernaK([r.H[0] - 9, r.H[1]], r.K2, r.A2, r, true);
  if (arma && !o.semBainha) sh(limb([r.M[0], r.M[1]], [r.M[0] + r.su[0] * 262, r.M[1] + r.su[1] * 262], 10.5, 8.5), fase === 2 ? '#26222c' : '#4a3427', fase === 2 ? '#121016' : '#2b1d15', 4, 3, -5);
  const bn = typeof o.cintura === 'string' ? [o.cintura, '#10152a'] : ['#4a3427', '#2b1d15']; if (o.cintura) sh(limb([r.M[0], r.M[1]], [r.M[0] + r.su[0] * 262, r.M[1] + r.su[1] * 262], 10.5, 8.5), bn[0], bn[1], 4, 3, -5);
  peK(r.A1, r.p.fy, false); pernaK([r.H[0] + 7, r.H[1]], r.K1, r.A1, r, false);
  sh(P([T(-38, -16), T(-41, 60), T(-46, 130), T(-40, 182), T(0, 202), T(38, 184), T(48, 130), T(39, 60), T(40, -16)]), c.pano, c.panod, 4.5, 11, -8);
  sh(P([[...T(-4, 204), 1], T(26, 160), [...T(30, 70), 1], T(12, 122), [...T(-14, 194), 1]]), c.skin, c.skd, 3.5, 3, -3); ln(P([T(8, 202), T(33, 160), T(36, 60)], false), c.panod, 6);
  sh(P([[...T(-42, 0), 1], [...T(-42, 34), 1], T(0, 30), [...T(41, 34), 1], [...T(41, 0), 1], T(0, -4)]), c.obi, c.obd, 4.5, 8, -6);
  if (A) {
    const lg = fase ? 1 : 0, w = lg ? 59 : 49, y0 = lg ? 34 : 18, y1 = lg ? 156 : 146;
    for (let i = 0; i < 3; i++) sh(P([[...Z(-w + i * 34, y0 + 4), 1], [...Z(-w + 32 + i * 34, y0 + 4), 1], [...Z(-w + 36 + i * 36, y0 - 74), 1], [...Z(-w - 6 + i * 36, y0 - 74), 1]]), c.arm, c.armd, 4, 6, -6);
    for (let i = 0; i < 3; i++) for (const yy of [-22, -46]) ln(P([Z(-w + 4 + i * 35, y0 + yy), Z(-w + 30 + i * 35, y0 + yy)], false), c.cord, 4);
    sh(P([[...Z(-w, y0), 1], Z(-w - 3, 90), [...Z(-w + 4, y1), 1], Z(0, y1 + (lg ? 18 : 8)), [...Z(w - 2, y1), 1], Z(w + 5, 92), [...Z(w, y0), 1], Z(0, y0 - 8)]), c.arm, c.armd, 4.5, 13, -8);
    for (let i = 1; i < 4; i++) { const y = lerp(y0, y1, i / 4.2); ln(P([Z(-w, y + 2), Z(0, y - 8), Z(w + 2, y + 2)], false), 'rgba(35,6,10,.65)', 4.5); for (const x of [-34, -12, 12, 34]) ln(P([Z(x - 4, y - 8), Z(x + 4, y + 4)], false), c.cord, 4); }
    for (const x of [16, 25, 34]) ln(P([Z(x - 5, y1 - 40), Z(x + 5, y1 - 13)], false), '#d98d74', 4.5); ln(P([Z(8, y1 - 34), Z(26, y1 - 24), Z(43, y1 - 30)], false), '#d98d74', 3); ln(P([Z(10, y1 - 20), Z(28, y1 - 28), Z(42, y1 - 18)], false), '#d98d74', 3);
    ln(P([Z(-26, y1 + 2), T(-18, 192)], false), c.arm, 11); ln(P([Z(30, y1 + 2), T(22, 190)], false), c.arm, 11);
  }
  if (o.cintura && !o.semCabo) { g.save(); g.translate(r.M[0] - r.su[0] * 14, r.M[1] - r.su[1] * 14); g.rotate(SAYA * RAD); punho(); g.restore(); }
  (o.cabeca || cabecaK)(r, r.p.ex);
  if (o.bandoleira) o.bandoleira(r, T);
  if (arma) { g.save(); g.translate(r.G[0], r.G[1]); g.rotate(r.sw * RAD); if (o.armaFn) o.armaFn(r); else { if (o.troca !== undefined) armaTroca(r.len, o.troca); else if (r.len > 4) laminaK(r.len, arma); if (o.troca !== undefined && o.troca < .1) cabo(); else punho(); } g.restore(); }
  bracoK(r.S1, r.E1, r.W1, r, false); maoK(r.W1, r);
  if (A) { const a = Math.atan2(r.E1[1] - r.S1[1], r.E1[0] - r.S1[0]) - PI / 2; sode([r.S1[0], r.S1[1] + (fase ? 0 : 7)], 1, a * .55 + (fase ? 0 : .1), fase ? 0 : 1); }
  g.restore(); LD = 1; return r;
}

// rosto de frente. ex: 'falso' (sorriso forçado) | 'vergonha' | 'foco'
function rostoK(x, y, s, fase, ex = 'foco', o = {}) {
  const c = CK_, f = fase; g.save(); g.translate(x, y); g.scale(s, s);
  const mg = f ? 0 : 1;                        // magreza
  sh(P(f ? [[-150, 260, 1], [-128, 176], [-58, 150], [58, 150], [128, 176], [150, 260, 1]] : [[-108, 260, 1], [-92, 190], [-40, 158], [40, 158], [92, 190], [108, 260, 1]]), c.pano, c.panod, 5, 8, -8);
  sh(P([[-38 + mg * 8, 70], [38 - mg * 8, 70], [42 - mg * 9, 168], [0, 214, 1], [-42 + mg * 9, 168]]), c.skin, c.skd, 5, -4, -26);
  if (f !== 1) for (const k of [-1, 1]) sh(P([[k * (f ? 62 : 58), 182, 1], [k * (f ? 176 : 186), 168 + mg * 26, 1], [k * (f ? 186 : 200), 262, 1], [k * 56, 262, 1]]), c.arm, c.armd, 5, 8, -8);
  sh(P([[-90, 0], [-84, -80], [-40, -126], [40, -126], [84, -80], [90, 0], [80, 40], [-80, 40]]), c.hair, c.haird, 5, 8, -8);
  for (const k of [-1, 1]) sh(P([[k * 74, -8], [k * 92, -14], [k * 90, 24], [k * 74, 34]]), c.skin, c.skd, 4.5, 3, -4);
  sh(P([[-78, -60], [-79, 14], [-66 + mg * 7, 66], [-34, 108], [0, 122], [34, 108], [66 - mg * 7, 66], [79, 14], [78, -60], [0, -100]]), c.skin, c.skd, 5, 11, -7);
  if (mg) { g.globalAlpha = .5; g.fillStyle = c.skd; for (const k of [-1, 1]) g.fill(P([[k * 70, 34], [k * 44, 48], [k * 38, 86], [k * 56, 76]])); g.globalAlpha = 1; }
  const oy = 12, sorr = ex === 'falso', verg = ex === 'vergonha';
  for (const k of [-1, 1]) {
    g.save(); g.translate(k * 36, oy); g.scale(k, 1); const a = sorr ? .55 : verg ? .5 : f ? .72 : .9, q = P([[-25, 5, 1], [-8, -17 * a], [14, -16 * a], [27, -5, 1], [12, 12 * a + 2], [-10, 12 * a + 2]]);
    g.fillStyle = '#fffaf3'; g.fill(q); g.save(); g.clip(q); const ox = verg ? k * -9 : 0, dy = verg ? 8 : 0; g.fillStyle = '#7a4a22'; g.beginPath(); g.arc(ox + 1, dy - 1, 12.5, 0, 7); g.fill(); g.fillStyle = '#a5692f'; g.beginPath(); g.arc(ox + 1, dy + 4, 8, 0, 7); g.fill(); g.fillStyle = '#120c14'; g.beginPath(); g.arc(ox + 1, dy - 1, f === 2 ? 4.6 : 5.6, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(ox + 1 - k * 4, dy - 6, 3, 0, 7); g.fill(); g.fillStyle = 'rgba(50,20,30,.3)'; g.fillRect(-40, -26, 80, 15); g.restore();
    ln(P([[-26, 6], [-9, -18 * a], [14, -18 * a], [30, -7]], false), INK, 6.5); ln(P([[-10, 13 * a + 5], [12, 13 * a + 4]], false), 'rgba(110,55,45,.7)', 3); if (mg) ln(P([[-16, 20], [2, 25], [18, 20]], false), 'rgba(130,75,65,.65)', 3.5);
    ln(P(sorr ? [[-24, -26], [0, -38], [26, -32]] : verg ? [[-26, -31], [0, -26], [28, -10]] : [[-27, -15], [2, -27], [30, -29]], false), c.haird, 9); g.restore();
  }
  ln(P([[4, 26], [9, 50], [-3, 55]], false), '#a8674a', 4.5);
  if (f < 2) {
    if (sorr) { const m = P([[-30, 72, 1], [0, 80], [30, 70, 1], [16, 93], [-14, 94]]); g.fillStyle = '#fffaf3'; g.fill(m); ln(P([[-28, 81], [0, 87], [28, 79]], false), '#c9b9ab', 2.5); ln(m, INK, 4.5); ln(P([[-38, 68], [-33, 74]], false), '#a8674a', 4); ln(P([[38, 66], [33, 72]], false), '#a8674a', 4); }
    else if (verg) { ln(P([[-19, 87], [0, 78], [19, 85]], false), INK, 5); ln(P([[-9, 98], [9, 98]], false), 'rgba(130,75,65,.6)', 4); } else ln(P([[-19, 80], [0, 82], [19, 79]], false), INK, 5);
    if (f === 1) { g.globalAlpha = .2; g.fillStyle = '#3a2620'; g.fill(P([[-66, 56], [-30, 68], [30, 68], [66, 56], [36, 107], [0, 120], [-36, 107]])); g.globalAlpha = 1; }
  } else {
    sh(P([[-80, 26, 1], [-40, 42], [-12, 24], [0, 20, 1], [12, 24], [40, 42], [80, 26, 1], [72, 74], [38, 120], [0, 136], [-38, 120], [-72, 74]]), c.ferro, c.ferrod, 5.5, 10, -8); sh(P([[-13, 26], [0, 18], [13, 26], [19, 58, 1], [0, 66], [-19, 58, 1]]), '#5c5865', c.ferrod, 4, 4, -5);
    g.fillStyle = '#15131a'; g.fill(P([[-40, 96, 1], [-20, 80], [0, 77], [20, 80], [40, 96, 1], [18, 89], [0, 87], [-18, 89]])); ln(P([[-20, 106], [0, 101], [20, 106]], false), '#77727f', 4); for (const k of [-1, 1]) { ln(P([[k * 26, 56], [k * 48, 66], [k * 56, 92]], false), '#77727f', 5); ln(P([[k * 78, 34], [k * 90, 26]], false), c.cord, 6); }
  }
  if (sorr) sh(P([[62, -34, 1], [71, -14], [62, -6], [54, -14]]), '#cfe8f2', '#8fbfd4', 3, 2, -2);
  if (f === 0) sh(P([[-94, 30, 1], [-112, 6, 1], [-97, -34], [-116, -62, 1], [-88, -92], [-84, -128, 1], [-58, -122], [-46, -152, 1], [-18, -136], [6, -164, 1], [26, -138], [58, -150, 1], [66, -118], [100, -112, 1], [92, -72], [118, -44, 1], [98, -20], [110, 14, 1], [92, 34, 1], [82, -12], [74, 4, 1], [58, -40], [44, -6, 1], [24, -46], [6, 4, 1], [-12, -44], [-34, -2, 1], [-44, -40], [-70, 14, 1], [-78, -18]]), c.hair, c.haird, 5, 10, -10), [[[-14, -140], [-40, -96], [-46, -52]], [[-4, -142], [-10, -92], [2, -46]], [[12, -140], [34, -96], [34, -48]], [[-34, -128], [-70, -80], [-76, -30]], [[34, -126], [68, -84], [74, -34]]].forEach(m => ln(P(m, false), c.haird, 5)), ln(P([[-60, -86], [-20, -104], [30, -100]], false), 'rgba(190,150,120,.35)', 6);
  else { sh(P([[-26, -120], [-34, -172, 1], [-12, -160], [2, -184, 1], [16, -160], [36, -170, 1], [26, -120]]), c.hair, c.haird, 5, 6, -8); sh(P([[-28, -132, 1], [28, -132, 1], [25, -114, 1], [-25, -114, 1]]), f === 2 ? c.arm : c.faixa, f === 2 ? c.armd : c.faixad, 4, 4, -4);
    sh(P([[-92, 26, 1], [-94, -52], [-64, -112], [0, -128], [64, -112], [94, -52], [92, 26, 1], [80, -30], [54, -72], [f === 1 ? 40 : 30, -8 - (f === 1 ? 0 : 14), 1], [14, -76], [-20, -78], [-46, -14, 1], [-54, -66], [-80, -28]]), c.hair, c.haird, 5, 10, -10); ln(P([[-52, -98], [0, -112], [46, -102]], false), 'rgba(190,150,120,.4)', 6); }
  g.restore();
}
const MEIALUA = 'M-34,-46 C20,-50 52,-8 26,46 C24,8 4,-22 -34,-46 Z';
// costas da armadura, com o furo em meia-lua (a primeira imagem da série)
// Braço visto de frente ou de costas: SEMPRE ombro > cotovelo > punho > mão, numa peça só. k = lado na tela (-1 ou 1), M = onde fica o punho.
// o: S ombro, a/b comprimentos, e grossura, dobra lado do cotovelo, mao 'solta' | 'palma' | 'pega' | null, eixo ângulo do cabo, obj desenha o que a mão segura
function bracoF(k, M, c, o = {}) {
  const S = o.S || [k * 94, 236], [E, W] = ik(S, M, o.a || 185, o.b || 175, (o.dobra || 1) * k), e = o.e || 36, q = new Path2D(); q.addPath(limb(S, E, e, e * .9)); q.addPath(limb(E, W, e * .9, e * .74));
  const mao = o.mao === undefined ? 'solta' : o.mao, A = Math.atan2(W[1] - E[1], W[0] - E[0]);
  if (mao) { g.save(); g.translate(...W); g.rotate(A); if (mao === 'palma') { sh(limb([14, -k * 24], [58, -k * 50], 13, 11), c.skin, c.skd, 4.5, 4, -4); for (let i = 0; i < 4; i++) sh(limb([62, -27 + i * 18], [118 - 7 * Math.abs(i - 1.4), -31 + i * 20], 11, 10), c.skin, c.skd, 4.5, 4, -4); } sh(P([[-16, -28], [28, -36], [68, -28], [78, 6], [64, 34], [14, 36], [-16, 28]]), c.skin, c.skd, 4.5, 8, -7); g.restore(); }
  g.strokeStyle = INK; g.lineWidth = 10; g.lineJoin = 'round'; g.stroke(q); sh(q, c.pano, c.panod, 0, 9, -8);
  if (mao === 'pega') { g.save(); g.translate(W[0] + Math.cos(A) * 34, W[1] + Math.sin(A) * 34); if (o.obj) o.obj(); g.rotate(o.eixo || 0); for (let i = 0; i < 4; i++) sh(limb([-33 + i * 21, -20], [-33 + i * 21, 20], 11.5, 11), c.skin, c.skd, 4.5, 4, -4); g.restore(); }
  return W;
}
// vazia = só a armadura pendurada; sentado = desenha junto a saia da armadura e as pernas dobradas (o corpo nunca fica separado)
function costasK(x, y, s, fase = 2, v = 0, vazia = false, sentado = false) {   // vazia = só a armadura, pendurada
  const c = CK_; g.save(); g.translate(x, y); g.scale(s, s); const f0 = fase === 2;
  if (sentado) {
    sh(P([[-104, 84], [-138, 176], [-166, 258], [-130, 304], [0, 313], [130, 304], [166, 258], [138, 176], [104, 84]]), c.hak, c.hakd, 5, 16, -8); ln(P([[0, 200], [-3, 306]], false), 'rgba(0,0,0,.45)', 5);
    for (const k of [-1, 1]) sh(P([[k * 41, 276], [k * 88, 264], [k * 114, 288], [k * 94, 312], [k * 43, 309]]), c.skin, c.skd, 4, 5, -5);
    for (let i = -1; i < 2; i++) { sh(P([[i * 66 - 34, 104, 1], [i * 66 + 34, 104, 1], [i * 74 + 39, 192, 1], [i * 74 - 39, 192, 1]]), c.arm, c.armd, 5, 8, -8); for (const yy of [140, 168]) ln(P([[i * 70 - 28, yy], [i * 70 + 28, yy]], false), c.cord, 4); }
  }
  if (!vazia) sh(P([[-34, -150], [34, -150], [40, -96, 1], [-40, -96, 1]]), c.skd, c.skd, 5);
  if (!vazia) for (const k of [-1, 1]) bracoF(k, sentado ? [k * 66, 96] : [k * 142, 176], c, { S: [k * 112, -56], a: 128, b: 122, e: 27, dobra: -1, mao: sentado ? null : 'solta' });
  sh(P([[-104, -92, 1], [-40, -112], [40, -112], [104, -92, 1], [112, 0], [100, 118, 1], [0, 128], [-100, 118, 1], [-112, 0]]), c.arm, c.armd, 6, 20, -10);
  for (let i = 0; i < 5; i++) { const yy = -66 + i * 40; ln(P([[-108, yy], [0, yy + 9], [108, yy]], false), 'rgba(35,6,10,.65)', 6); for (let j = -4; j <= 4; j++) ln(P([[j * 22 - 5, yy - 5], [j * 22 + 5, yy + 12]], false), c.cord, 5); }
  g.save(); g.translate(8, 6); g.scale(1.32, 1.32); const m = new Path2D(MEIALUA); g.strokeStyle = '#2a070b'; g.lineWidth = 17; g.lineJoin = 'round'; g.stroke(m); g.fillStyle = '#f4ead2'; g.fill(m); g.save(); g.clip(m); g.fillStyle = '#c9b88f'; g.translate(-7, 7); g.fill(m); g.restore(); for (const [a, b] of [[[-36, -48], [-62, -62]], [[27, 48], [22, 76]], [[42, -6], [66, -12]], [[34, -34], [50, -50]]]) ln(P([a, [(a[0] + b[0]) / 2 + 4, (a[1] + b[1]) / 2 - 4], b], false), '#2a070b', 4.5); g.restore();
  for (const k of [-1, 1]) { g.save(); g.translate(k * 132, -62); g.rotate(k * -.1); for (let i = 3; i >= 0; i--) sh(P([[-46, -32 + i * 34, 1], [0, -42 + i * 34], [46, -32 + i * 34, 1], [48, 4 + i * 34, 1], [0, 0 + i * 34], [-48, 4 + i * 34, 1]]), c.arm, c.armd, 5, 10, -7); for (let i = 0; i < 4; i++) for (const xx of [-26, 0, 26]) ln(P([[xx - 5, -18 + i * 34], [xx + 5, -5 + i * 34]], false), c.cord, 5); g.restore(); }
  if (vazia) { g.restore(); return; }
  sh(P([[-60, -200], [-48, -262], [0, -284], [48, -262], [60, -200], [44, -146], [0, -128], [-44, -146]]), c.hair, c.haird, 6, 12, -10);
  if (f0) { sh(P([[-20, -262], [-32, -322, 1], [-8, -306], [6, -332, 1], [16, -306], [34, -316, 1], [20, -262]]), c.hair, c.haird, 5, 6, -8); sh(P([[-25, -274, 1], [25, -274, 1], [22, -254, 1], [-22, -254, 1]]), c.arm, c.armd, 4, 4, -4); ln(P([[-54, -190], [0, -176], [54, -190]], false), c.cord, 8); }
  g.restore();
}

// ================= poses por tempo =================
// linhas [t, {campos}]; passa liso por todos os pontos (cúbica monótona, sem passar do valor). Pés ficam presos no chão do mundo.
function trilha(rows) {
  let p = { ...POSE }; const K = rows.map(([t, d]) => { p = { ...p, ...d }; const q = { ...p, F: p.x + p.f, B: p.x + p.b }; return [t, q]; }), N = Object.keys(K[0][1]).filter(k => k !== 'solta');
  const D = (i, k) => (K[i + 1][1][k] - K[i][1][k]) / (K[i + 1][0] - K[i][0]), M = (i, k) => { if (i === 0 || i === K.length - 1) return 0; const a = D(i - 1, k), b = D(i, k); return a * b <= 0 ? 0 : 2 * a * b / (a + b); };
  return t => { if (t <= K[0][0]) t = K[0][0]; let i = 0; while (i < K.length - 2 && K[i + 1][0] <= t) i++; const h = K[i + 1][0] - K[i][0], u = clamp((t - K[i][0]) / h), o = {}; for (const k of N) { const a = K[i][1][k], b = K[i + 1][1][k]; o[k] = a === b ? a : (2 * u ** 3 - 3 * u * u + 1) * a + (u ** 3 - 2 * u * u + u) * h * M(i, k) + (3 * u * u - 2 * u ** 3) * b + (u ** 3 - u * u) * h * M(i + 1, k); } o.f = o.F - o.x; o.b = o.B - o.x; return o; };
}
const lamP = (r, d) => [r.G[0] + r.u[0] * d, r.G[1] + r.u[1] * d];

// ================= bambu partido virando aço =================
const TOCO = 190;
function toco(L = TOCO) { sh(P([[10, -7, 1], [L - 16, -7, 1], [L - 4, -3, 1], [L - 20, -1, 1], [L + 8, 2, 1], [L - 12, 7, 1], [10, 7, 1]]), CK_.bambu, CK_.bambud, 3.4, 0, -5); for (let x = 60; x < L - 20; x += 62) { ln(P([[x, -8], [x, 8]], false), '#59632b', 5); ln(P([[x + 5, -7], [x + 5, 7]], false), '#d3dc93', 2.5); } }
function armaTroca(len, k) {                  // k 0 = toco de bambu, 1 = aço; o brilho corre do cabo à ponta
  const c = k * (BLADE + 20); if (k < 1) { g.save(); g.beginPath(); g.rect(c, -60, 500, 120); g.clip(); toco(); g.restore(); }
  if (k > 0) { g.save(); g.beginPath(); g.rect(-10, -60, c + 10, 120); g.clip(); if (len > 4) laminaK(len, 'aco'); g.restore(); }
  if (k > 0 && k < 1) { const q = g.createRadialGradient(c, 0, 0, c, 0, 80); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(.25, 'rgba(255,250,215,.75)'); q.addColorStop(1, 'rgba(255,240,190,0)'); g.fillStyle = q; g.fillRect(c - 80, -80, 160, 160); }
}

// ================= bandidos =================
const ROUPAS = [{ pano: '#6d7a52', panod: '#454f33', calca: '#4c4038', calcad: '#2f2721', skin: '#d9a179', skd: '#ad7350', faixa: '#b8a688', faixad: '#8b7a5e', lenco: '#c9a13c' }, { pano: '#8b6a4a', panod: '#5f452e', calca: '#3f4450', calcad: '#282c36', skin: '#e2ad86', skd: '#b87f5b', faixa: '#a99a82', faixad: '#7c6f5a', lenco: '#55708a' }, { pano: '#5d6470', panod: '#3e434d', calca: '#54463a', calcad: '#352b23', skin: '#c98f68', skd: '#9a6543', faixa: '#b8a688', faixad: '#8b7a5e', lenco: '#a4552f' }, { pano: '#7d5a5e', panod: '#543a3e', calca: '#45403c', calcad: '#2b2725', skin: '#dba57f', skd: '#af7756', faixa: '#a99a82', faixad: '#7c6f5a', lenco: '#7a7f55' }];
function cabecaB(r, ex, i) {                  // ex 0 = gritando, 1 = assustado
  const c = CK_, le = ROUPAS[i % 4].lenco; g.save(); g.translate(r.HD[0], r.HD[1]); g.rotate(r.hr); g.scale(1.03, 1.03);
  sh(P([[-24, 22], [18, 24], [18, 68, 1], [-32, 68, 1]]), c.skd, c.skd, 4); sh(P([[-46, -8], [-40, -46], [0, -60], [38, -46], [44, -16], [36, 4], [-22, 36, 1], [-34, 22], [-52, 30, 1]]), '#2c2526', '#171213', 4.5, 8, -8);
  sh(P([[-4, -38], [34, -34], [45, -12], [44, -4], [60, 12, 1], [47, 19], [49, 26, 1], [44, 31], [44, 48], [32, 57], [2, 48], [-15, 24], [-18, -8]]), c.skin, c.skd, 4.5, 8, -10); sh(P([[-20, -6], [-6, -8], [-4, 10], [-14, 18], [-22, 8]]), c.skin, c.skd, 3.5, 3, -3);
  if (!SIL) { g.globalAlpha = .4; g.fillStyle = '#2c2526'; g.fill(P([[-8, 22], [16, 34], [44, 34], [43, 50], [30, 57], [2, 48]])); g.globalAlpha = 1; const s = ex > .5;
    g.fillStyle = '#fff'; g.beginPath(); g.ellipse(32, -2, s ? 11 : 10, s ? 10 : 5.5, 0, 0, 7); g.fill(); g.fillStyle = '#120c14'; g.beginPath(); g.arc(35, -2, s ? 3 : 4, 0, 7); g.fill(); ln(P([[20, -3], [30, s ? -13 : -9], [44, -6]], false), INK, 4.5); ln(P(s ? [[16, -18], [30, -25], [46, -22]] : [[12, -20], [30, -14], [46, -7]], false), '#171213', 7.5);
    const m = P(s ? [[30, 34], [40, 30], [47, 34], [44, 43], [33, 43]] : [[25, 32, 1], [48, 28, 1], [46, 43], [30, 45]]); g.fillStyle = '#4a1518'; g.fill(m); if (!s) { g.fillStyle = '#fff'; g.fillRect(29, 31, 17, 4); } ln(m, INK, 3.4); }
  sh(P([[-48, -20], [-42, -54], [0, -70], [40, -54], [48, -26, 1], [2, -30], [-44, -14, 1]]), le, 'rgba(0,0,0,.28)', 4.5, 8, -8); sh(P([[-44, -30], [-72, -16, 1], [-66, -2, 1], [-46, -14]]), le, 'rgba(0,0,0,.28)', 4, 4, -4); g.restore();
}
// lança: cabo de madeira; corte = distância do punho onde ela quebrou (0 = inteira)
const LANCA = 330;
function pontaLanca(x) { sh(P([[x - 4, -10, 1], [x + 16, -15, 1], [x + 78, 0, 1], [x + 16, 15, 1], [x - 4, 10, 1]]), '#dfe6ee', '#8f9db0', 4, 0, -7); sh(P([[x - 16, -9, 1], [x + 2, -9, 1], [x + 2, 9, 1], [x - 16, 9, 1]]), '#a5342c', '#6b1d1a', 3.5, 0, -4); }
function lanca(corte = 0, comp = LANCA) { const L = corte || comp; sh(P(corte ? [[-230, -7, 1], [L - 8, -7, 1], [L + 10, -4, 1], [L - 4, 0, 1], [L + 14, 5, 1], [L - 6, 7, 1], [-230, 7, 1]] : [[-230, -7, 1], [L, -7, 1], [L, 7, 1], [-230, 7, 1]]), '#a87446', '#6f4826', 3.8, 0, -5); if (!corte) pontaLanca(L); }
function bandido(pose, i = 0, dir = 1, v = 0, o = {}) {
  const old = { ...CK_ }; Object.assign(CK_, ROUPAS[i % 4]); let r; try { r = kaito({ pega: 125, ...pose }, 1, dir, v, { semBainha: true, cabeca: (q, ex) => cabecaB(q, ex, i), armaFn: o.semLanca ? () => {} : () => lanca(o.corte || 0, o.comp), bandoleira: (q, T) => sh(P([[...T(-40, 170), 1], [...T(-22, 190), 1], [...T(42, 60), 1], [...T(40, 34), 1]]), '#5a3d28', '#38251a', 4, 4, -4), ...o }); } finally { Object.assign(CK_, old); } return r;
}

// ================= câmera e partículas =================
// chão do mundo (y = 0) fica em CHAO na tela; d = profundidade (1 = plano dos personagens)
const CHAO = 1190;
const inCam = (c, d, fn) => { g.save(); g.translate(540 + (c.sx || 0) * d, CHAO + (c.sy || 0) * d); const z = lerp(1, c.z, d); g.rotate(c.r || 0); g.scale(z, z); g.translate(-c.cx * d, 0); fn(); g.restore(); };
const nuvem = (x, y, s, a) => { g.fillStyle = `rgba(255,255,255,${a})`; for (let j = 0; j < 4; j++) { g.beginPath(); g.ellipse(x + j * 70 * s, y - (j % 2) * 18 * s, (95 - j * 9) * s, 19 * s, 0, 0, 7); g.fill(); } };
function flocos(t, tipo, n = 70) {            // a mesma partícula é neve num mundo e pétala no outro
  for (let i = 0; i < n; i++) { const q = hash(i + 11), y = ((t * (90 + q * 90) + hash(i + 200) * 2100) % 2100) - 90, x = ((hash(i + 400) * 1300 + t * 34 + Math.sin(t * 1.3 + i) * 34) % 1300) - 110, s = 5 + q * 8; if (tipo === 'neve') { g.fillStyle = `rgba(255,255,255,${.6 + q * .4})`; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); } else if (i % 2) { g.save(); g.translate(x, y); g.rotate(t * (1 + q) + i); g.scale(s * 1.5, s * (.5 + .4 * Math.sin(t * 3 + i))); g.fillStyle = i % 3 ? '#ffc2d4' : '#fff0f4'; g.beginPath(); g.moveTo(-1, 0); g.quadraticCurveTo(0, -1.1, 1, -.2); g.lineTo(.75, 0); g.lineTo(1, .2); g.quadraticCurveTo(0, 1.1, -1, 0); g.fill(); g.restore(); } }
}

// ================= neve com o pinheiro =================
const PINHO = -400;
function galhoPinho(x, y, w, h, s, nev = true) { const p = [[x - w, y + h * .35, 1]]; for (let i = 0; i <= 8; i++) p.push([x - w + w * 2 * i / 8, y + h * (.55 + .4 * hash(i + s)) , 1], [x - w + w * 2 * (i + .5) / 8.5, y + h * .3, 1]); p.push([x + w, y + h * .35, 1], [x + w * .35, y - h * .45], [x, y - h * .62], [x - w * .35, y - h * .45]); sh(P(p), '#3f6b5a', '#234539', 5, 16, -14); if (nev) sh(P([[x - w * .92, y + h * .22, 1], [x - w * .4, y - h * .42], [x, y - h * .66], [x + w * .4, y - h * .42], [x + w * .92, y + h * .22, 1], [x + w * .5, y - h * .02], [x + w * .22, y + h * .12], [x - w * .1, y - h * .06], [x - w * .45, y + h * .1]]), '#ffffff', '#c3d6e6', 4, 8, -8); }
// espada de aço cravada no tronco: cabo virado para quem vem da vila. ESP_G = onde fica a guarda, ESP_R = direção da lâmina
let ESPADA_PINHO = false; const ESP_G = [-196, -262], ESP_R = PI - .22;
function espadaAco(L = BLADE) { laminaK(L, 'aco'); punho(); }
function espadaCravada(treme = 0) { g.save(); g.beginPath(); g.rect(PINHO + 40, -900, 900, 1000); g.clip(); g.translate(...ESP_G); g.rotate(ESP_R + treme); espadaAco(); g.restore(); ln(P([[PINHO + 42, -250], [PINHO + 36, -222], [PINHO + 44, -196]], false), '#24140e', 7); }
function pinheiro(v, nevado, armadura, treme = 0) {
  const x = PINHO; sh(P([[x - 84, 16, 1], [x - 50, -70], [x - 44, -600, 1], [x + 42, -600, 1], [x + 46, -70], [x + 88, 16, 1]]), '#6b4a3a', '#432b22', 5.5, 20, -8); for (let i = 0; i < 9; i++) ln(P([[x - 26 + hash(i) * 48, -80 - i * 58], [x - 30 + hash(i + 5) * 56, -120 - i * 58]], false), '#38231b', 5);
  if (ESPADA_PINHO) espadaCravada(treme); if (nevado) sh(P([[x - 110, 18, 1], [x - 60, -18], [x, -6], [x + 66, -20], [x + 116, 18, 1]]), '#ffffff', '#c3d6e6', 4, 6, -6);
  ln(P([[x + 20, -640], [x + 170, -690], [x + 330, -676]], false), INK, 34); ln(P([[x + 20, -640], [x + 170, -690], [x + 330, -676]], false), '#6b4a3a', 25); if (nevado) ln(P([[x + 40, -662], [x + 170, -704], [x + 322, -690]], false), '#fff', 11);
  for (const [dy, w, h, s] of [[-590, 215, 150, 1], [-720, 185, 150, 5], [-850, 150, 140, 9], [-970, 110, 130, 13], [-1075, 70, 110, 17]]) galhoPinho(x - (dy < -600 && dy > -760 ? 40 : 0), dy, w, h, s, nevado);
  if (armadura) { const bx = x + 285, sw = Math.sin(v * 1.1) * .03; g.save(); g.translate(bx, -676); g.rotate(sw); ln(P([[-28, 0], [-26, 46]], false), '#cdb383', 6); ln(P([[28, 0], [26, 46]], false), '#cdb383', 6); costasK(0, 98, .5, 0, v, true); g.restore(); }
}
function neve(c, v) {
  g.fillStyle = grad(0, 1300, [[0, '#9dbdd4'], [.55, '#d5e4ec'], [1, '#f3f1ea']]); g.fillRect(0, 0, 1080, 1920); nuvem(80, 250, 1.2, .5); nuvem(640, 160, 1.1, .45);
  inCam(c, .16, () => { serra(-150, 260, 1.2, '#b9cfdf', '#e9f0f3'); }); inCam(c, .3, () => serra(-60, 210, 4.1, '#9bb8cc', '#e1ebf0'));
  inCam(c, .48, () => { serra(0, 120, 2.2, '#dfe9ef', '#eef3f5'); for (let i = 0; i < 40; i++) { const x = -1000 + i * 52 + hash(i) * 30, h = 90 + hash(i + 40) * 90, y = 10 - hash(i + 9) * 40; g.fillStyle = '#6f93a0'; g.beginPath(); g.moveTo(x - h * .26, y); g.lineTo(x, y - h); g.lineTo(x + h * .26, y); g.fill(); g.fillStyle = '#eef5f8'; g.beginPath(); g.moveTo(x - h * .13, y - h * .55); g.lineTo(x, y - h); g.lineTo(x + h * .15, y - h * .5); g.lineTo(x, y - h * .62); g.fill(); } });
  inCam(c, 1, () => {
    g.fillStyle = grad(-40, 700, [[0, '#ffffff'], [.3, '#e3edf3'], [1, '#b4cad9']]); g.beginPath(); g.moveTo(-1500, -26); for (let x = -1500; x <= 1500; x += 60) g.lineTo(x, -16 + Math.sin(x * .009) * 9); g.lineTo(1500, 1200); g.lineTo(-1500, 1200); g.fill();
    for (let i = 0; i < 26; i++) { const x = -150 + hash(i) * 520, y = 8 + hash(i + 50) * 70; g.fillStyle = 'rgba(120,150,175,.38)'; g.beginPath(); g.ellipse(x, y, 24 + hash(i + 9) * 12, 7, .1, 0, 7); g.fill(); }   // chão pisado de tanto treinar
    pinheiro(v, true, true);
  });
}

// ================= ponte de pedra na primavera =================
const homem = (x, y, s, i, col, v) => { g.save(); g.translate(x, y); g.scale(s, s); const b = Math.sin(v * 2 + i) * 1.5; g.fillStyle = col; g.beginPath(); g.moveTo(-15, 0); g.lineTo(-17, -46); g.lineTo(-20, -92 + b); g.quadraticCurveTo(0, -108 + b, 20, -92 + b); g.lineTo(17, -46); g.lineTo(15, 0); g.lineTo(4, 0); g.lineTo(0, -38); g.lineTo(-4, 0); g.fill(); g.beginPath(); g.arc(2, -118 + b, 14, 0, 7); g.fill(); if (i % 3 === 0) { g.beginPath(); g.moveTo(-28, -118 + b); g.lineTo(2, -142 + b); g.lineTo(32, -118 + b); g.fill(); } g.strokeStyle = col; g.lineWidth = 5; g.beginPath(); g.moveTo(20, -10); g.lineTo(26 + hash(i) * 8, -190 - hash(i + 3) * 26); g.stroke(); g.restore(); };
function ponteP(c, v, t = v) {                // t = tempo das partículas e da água
  g.fillStyle = grad(0, 1300, [[0, '#5fb0d6'], [.5, '#b5e0e6'], [1, '#fdf0d6']]); g.fillRect(0, 0, 1080, 1920); nuvem(60 + v * 6, 330, 1.3, .8); nuvem(660 + v * 5, 220, 1, .7); nuvem(360 + v * 7, 480, .8, .6);
  inCam(c, .16, () => { serra(-140, 260, 1.2, '#8fc0cf', '#d9ecdf'); }); inCam(c, .3, () => serra(-40, 200, 4.1, '#7fb294', '#cfe4bd'));
  inCam(c, .55, () => {                       // encosta do bando, à esquerda, com os homens em silhueta
    const q = P([[-1500, 400, 1], [-1500, -330, 1], [-620, -250], [-330, -120], [-150, -10], [-60, 400, 1]]); g.fillStyle = grad(-330, 260, [[0, '#7fae68'], [1, '#47794f']]); g.fill(q); const T = x => x < -620 ? lerp(-300, -262, (x + 1100) / 480) : x < -330 ? lerp(-250, -122, (x + 620) / 290) : lerp(-122, -14, (x + 330) / 180);
    for (let l = 0; l < 3; l++) for (let i = 0; i < 12; i++) { const x = -560 + i * 35 + l * 17 + hash(i + l * 9) * 9; homem(x, T(x) + 14 + l * 40, .78 + l * .08, i + l * 12, ['#55706a', '#42595a', '#2f4348'][l], v); }
    const bx = -372, by = T(bx) - 40; g.strokeStyle = '#3b2b26'; g.lineWidth = 9; g.beginPath(); g.moveTo(bx, by + 70); g.lineTo(bx, by - 330); g.stroke(); const f = []; for (let i = 0; i <= 8; i++) f.push([bx - i * 19, by - 322 + Math.sin(v * 5 - i * .9) * i * 1.8]); for (let i = 8; i >= 0; i--) f.push([bx - i * 19 * (.86 + .1 * Math.sin(v * 3)), by - 196 + Math.sin(v * 5 - i * .9 + .7) * i * 2]); sh(P(f), '#7d2026', '#4d1016', 5, 8, -8);
    for (let i = 0; i < 3; i++) { const a = bx - 44 - i * 26, w = Math.sin(v * 5 - 3 - i) * 6; ln(P([[a, by - 292 + w], [a - 10 * Math.sin(v * 3), by - 260 + w], [a - 4, by - 232 + w]], false), '#e6d6ae', 7); }
  });
  inCam(c, .62, () => { const q = P([[260, 400, 1], [330, 40], [430, -60], [700, -110], [1500, -130, 1], [1500, 400, 1]]); g.fillStyle = grad(-130, 260, [[0, '#8dba6d'], [1, '#4d8055']]); g.fill(q); for (const [x, y, s] of [[470, -70, 1], [640, -110, 1.25]]) { ln(P([[x, y + 12], [x + 8, y - 70 * s], [x - 6, y - 130 * s]], false), '#5b3a36', 16 * s); for (let i = 0; i < 16; i++) { const a = hash(i + x) * 6.28, d = Math.sqrt(hash(i + 7 + x)) * 82 * s; g.fillStyle = ['#f5a9c0', '#ffc9d8', '#e98fae', '#ffdfe8'][i % 4]; g.beginPath(); g.arc(x + Math.cos(a) * d * 1.2, y - 160 * s + Math.sin(a) * d * .75, 32 * s, 0, 7); g.fill(); } } });
  inCam(c, .8, () => {                        // rio cheio do degelo
    g.fillStyle = grad(40, 900, [[0, '#d8f0ea'], [.1, '#76bcc4'], [.45, '#3c8b9e'], [1, '#235e75']]); g.fillRect(-1800, 40, 3600, 1500);
    for (let i = 0; i < 100; i++) { const y = 56 + (i / 100) ** 1.4 * 850, x = ((hash(i) * 2800 + t * (120 + i * 2)) % 2800) - 1400, L = 40 + hash(i + 3) * 130; g.fillStyle = i % 3 ? 'rgba(255,255,255,.5)' : 'rgba(20,70,96,.35)'; g.beginPath(); g.ellipse(x, y, L * (.5 + y / 1000), 3 + y / 200, 0, 0, 7); g.fill(); }
  });
  inCam(c, 1, () => {
    for (const x of [-1000, -330, 340, 1010]) { sh(P([[x - 62, 60, 1], [x + 62, 60, 1], [x + 84, 1540, 1], [x - 84, 1540, 1]]), '#8d8a86', '#5d5b5c', 5, 22, -4); for (let y = 130; y < 1540; y += 74) ln(P([[x - 66, y], [x + 66, y]], false), 'rgba(40,36,42,.45)', 4); }
    for (const x of [-665, 5, 675]) sh(P([[x - 335, 40, 1], [x + 335, 40, 1], [x + 274, 230, 1], [x + 190, 130], [x, 92], [x - 190, 130], [x - 274, 230, 1]]), '#9b9893', '#69676a', 5, 10, -14);
    sh(P([[-1700, -6, 1], [1700, -6, 1], [1700, 52, 1], [-1700, 52, 1]]), '#b9b5ac', '#7d7a7b', 5, 0, -26); for (let x = -1680; x < 1700; x += 118) { const k = hash(x) * 20; ln(P([[x + k, -4], [x + k - 5, 50]], false), 'rgba(40,36,42,.55)', 4); } g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(-1700, -4, 3400, 7); for (let i = 0; i < 24; i++) { const x = -1500 + i * 126 + hash(i) * 60; g.fillStyle = i % 2 ? '#6f9a57' : '#83ad63'; g.beginPath(); g.ellipse(x, 50, 26 + hash(i + 4) * 24, 8, 0, 0, 7); g.fill(); }
  });
}
const sombraC = (x, w = 130) => { g.fillStyle = 'rgba(40,30,50,.28)'; g.beginPath(); g.ellipse(x, 3, w, 10, 0, 0, 7); g.fill(); };
function faltam(n, k = 0) {                   // contador da ponte; k = batida ao trocar de número
  g.save(); g.translate(540, 218); g.save(); g.scale(1, 1); g.fillStyle = 'rgba(27,20,32,.78)'; g.beginPath(); g.roundRect(-232, -76, 464, 122, 20); g.fill(); g.restore(); txt('FALTAM', -198, 12, 50, '#f4ead2', 'left'); g.translate(132, 0); g.scale(1 + .5 * k, 1 + .5 * k); txt(String(n), 0, 28, 98, k > .02 ? '#ffd257' : '#fff', 'center', 12); g.restore();
}
