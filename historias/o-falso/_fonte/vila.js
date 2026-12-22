// [CLAUDE-CODE-AUDIT]
// ID                 : 20261222-112235-0163
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Pecas da vila de O Falso
// Assunto            : Desenho da vila, da Mika, do menino e dos moradores usado pelas cenas
// Origem             : solicitacao do usuario
// Motivo             : O usuario pediu o antagonista Naoki, que precisa de desenho proprio, balao de fala e estrada fora da vila
// Criado em          : 2026-12-22 10:02:44
// Ultima modificacao : 2026-12-22 11:22:35
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// Peças da vila (outono): Mika, menino, moradores, celeiro, festa, rostos de frente. Depende de pecas.js.
const GENTE = {
  mika: { pano: '#d8c7a4', panod: '#a8946d', calca: '#4a5d86', calcad: '#2f3d5e', skin: '#edbf98', skd: '#c98d69', obi: '#a8433a', obd: '#742a26', cab: '#2a1d1c', cabd: '#150e0e', esc: .95 },
  menino: { pano: '#c9763a', panod: '#8f4e22', calca: '#5b5a48', calcad: '#3d3c2f', skin: '#edbd92', skd: '#c88c66', obi: '#3d4a3c', obd: '#262f26', cab: '#33231d', cabd: '#1c120f', esc: .64 },
  velho: { pano: '#7f8b78', panod: '#58624f', calca: '#5a4c40', calcad: '#3b3129', skin: '#dba983', skd: '#b07c59', obi: '#4b3b2e', obd: '#32271e', cab: '#c9c5bd', cabd: '#98948c', esc: .94 },
  homem: { pano: '#5f7f8e', panod: '#3f5763', calca: '#4d453b', calcad: '#322c25', skin: '#d9a279', skd: '#ab7450', obi: '#33302c', obd: '#1f1d1a', cab: '#241a18', cabd: '#120c0b', esc: 1 },
  chapeu: { pano: '#a5804f', panod: '#755733', calca: '#46503f', calcad: '#2d352a', skin: '#d39a70', skd: '#a56d48', obi: '#3a2f26', obd: '#241d17', cab: '#2a201c', cabd: '#150f0d', esc: .98 },
  mulher: { pano: '#a8616b', panod: '#77404a', calca: '#5d4a63', calcad: '#3f3144', skin: '#e8b68f', skd: '#bf8562', obi: '#d9b45c', obd: '#a5823a', cab: '#231917', cabd: '#120b0a', esc: .94 },
  naoki: { fase: 2, pano: '#eef1f5', panod: '#b3bed0', calca: '#2b3a63', calcad: '#1a2442', hak: '#2b3a63', hakd: '#1a2442', ferro: '#33446f', ferrod: '#1f2b4d', faixa: '#eef1f5', faixad: '#b3bed0', skin: '#efc6a2', skd: '#c78f6c', obi: '#1f2745', obd: '#12182f', cab: '#1f1d2b', cabd: '#0f0d17', esc: 1 },
};
const selo = (x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#c4262b'; g.beginPath(); g.arc(0, 0, 25, 0, 7); g.fill(); g.strokeStyle = '#f3e3bd'; g.lineWidth = 5; g.beginPath(); g.moveTo(-12, -8); g.lineTo(12, -8); g.moveTo(0, -16); g.lineTo(0, 16); g.moveTo(-10, 8); g.lineTo(10, 8); g.stroke(); g.restore(); };
const LENCO = ['#3f74b8', '#28508a'];
// ex: 0 contente, 1 susto, 2 triste ou sério
function cabecaG(r, ex, tipo) {
  const c = CK_, G_ = GENTE[tipo]; g.save(); g.translate(r.HD[0], r.HD[1]); g.rotate(r.hr - .06); if (tipo === 'menino') g.scale(1.28, 1.28);
  sh(P([[-15, 24], [12, 26], [10, 68, 1], [-24, 68, 1]]), c.skd, c.skd, 4);
  sh(P([[-46, -8], [-40, -48], [0, -62], [38, -48], [44, -16], [36, 4], [-22, 32], [-44, 18]]), G_.cab, G_.cabd, 4.5, 8, -8);
  sh(P([[-4, -38], [34, -34], [45, -12], [44, -4], [54, 11, 1], [46, 17], [47, 24, 1], [43, 29], [40, 42], [27, 49], [6, 42], [-15, 24], [-18, -8]]), c.skin, c.skd, 4.5, 8, -10); sh(P([[-20, -6], [-6, -8], [-4, 10], [-14, 18], [-22, 8]]), c.skin, c.skd, 3.5, 3, -3);
  if (!SIL) { const s = ex === 1; g.fillStyle = '#fff'; g.beginPath(); g.ellipse(31, -1, 9.5, s ? 10 : 7, 0, 0, 7); g.fill(); g.fillStyle = '#2a1712'; g.beginPath(); g.ellipse(33, 0, s ? 3.6 : 5, s ? 4 : 6.4, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillRect(33, -4, 2.5, 2.5); ln(P([[17, -4], [28, s ? -13 : -10], [43, -6]], false), INK, 4.5);
    ln(P(ex === 3 ? [[13, -19], [29, -17], [46, -11]] : ex === 2 ? [[14, -20], [28, -22], [45, -14]] : s ? [[14, -22], [30, -30], [45, -25]] : [[14, -17], [29, -24], [44, -20]], false), G_.cabd, 5.5);
    if (s) { g.fillStyle = '#4a1518'; const m = P([[31, 27], [40, 26], [43, 34], [35, 38]]); g.fill(m); ln(m, INK, 3); } else ln(P(ex === 3 ? [[30, 30], [38, 30], [46, 29]] : ex === 2 ? [[30, 33], [38, 30], [46, 32]] : [[26, 26], [35, 33], [46, 26]], false), INK, 3.4); }
  if (tipo === 'mika') { sh(P([[-52, 6], [-48, -46], [-8, -72], [34, -58], [49, -28, 1], [6, -40], [-24, -14], [-30, 22, 1], [-46, 30]]), LENCO[0], LENCO[1], 4.5, 9, -9); sh(P([[-46, 14], [-70, 22], [-82, 46, 1], [-74, 44], [-70, 56, 1], [-62, 46], [-54, 56, 1], [-38, 26]]), LENCO[0], LENCO[1], 4, 5, -5); sh(P([[10, -42], [40, -40], [48, -20, 1], [32, -28], [22, -12, 1]]), G_.cab, G_.cabd, 3.5, 4, -4); }
  else if (tipo === 'menino') { sh(P([[-44, 4], [-50, -30], [-26, -62], [10, -66], [40, -48], [48, -22, 1], [34, -30], [26, -16, 1], [10, -32], [-6, -14, 1], [-18, -10], [-24, 16, 1]]), G_.cab, G_.cabd, 4.5, 8, -8); sh(P([[-20, -60], [-30, -88, 1], [-12, -78], [0, -94, 1], [8, -62]]), G_.cab, G_.cabd, 4, 5, -5); }
  else if (tipo === 'naoki') { sh(P([[-20, -58], [-34, -98], [-74, -104], [-106, -58], [-112, 12], [-104, 66, 1], [-88, 14], [-76, -36], [-46, -54]]), G_.cab, G_.cabd, 4.5, 6, -6); sh(P([[-44, 12], [-50, -28], [-22, -64], [18, -66], [46, -36, 1], [34, -36], [26, -8, 1], [14, -36], [-4, -26], [-18, 20, 1]]), G_.cab, G_.cabd, 4.5, 8, -8); sh(P([[-40, -58, 1], [-22, -74, 1], [-12, -62, 1], [-30, -46, 1]]), '#f0f3f7', '#b3bed0', 3.5, 2, -3); }
  else if (tipo === 'chapeu') sh(P([[-84, -22, 1], [0, -86, 1], [84, -20, 1], [40, -28], [0, -32], [-44, -28]]), '#d9b56e', '#a8833f', 4.5, 10, -8);
  else if (tipo === 'velho') { sh(P([[-44, 10], [-48, -24], [-36, -44], [-14, -46], [-18, -10], [-24, 14, 1]]), G_.cab, G_.cabd, 4, 6, -6); sh(P([[14, 30], [34, 38], [44, 34], [38, 78, 1], [20, 60]]), G_.cab, G_.cabd, 3.5, 4, -4); sh(P([[-18, -62], [-26, -80], [-6, -88], [6, -64]]), G_.cab, G_.cabd, 4, 4, -4); }
  else { sh(P([[-44, 10], [-50, -28], [-20, -64], [16, -66], [46, -36, 1], [22, -34], [-8, -26], [-20, 14, 1]]), G_.cab, G_.cabd, 4.5, 8, -8); sh(P(tipo === 'mulher' ? [[-70, -22], [-66, -56], [-38, -58], [-34, -28], [-50, -10]] : [[-34, -60], [-44, -84], [-22, -92], [-8, -66]]), G_.cab, G_.cabd, 4, 6, -6); if (tipo === 'mulher') ln(P([[-74, -58], [-28, -24]], false), '#d9b45c', 5); }
  g.restore();
}
function pessoa(tipo, pose, dir = 1, v = 0, o = {}) {
  const old = { ...CK_ }, q = GENTE[tipo]; Object.assign(CK_, q); let r; g.save(); g.scale(q.esc, q.esc);
  try { r = kaito({ gx: 34, gy: 170, sw: 80, ...pose }, q.fase || 0, dir, v, { semArmadura: true, semBainha: true, arma: 'x', armaFn: () => {}, cabeca: (a, ex) => cabecaG(a, ex, tipo), bandoleira: tipo === 'naoki' ? (a, T) => { sh(P([[...T(-43, 188), 1], T(-22, 206), [...T(8, 196), 1], [...T(-2, 120), 1], [...T(2, 36), 1], [...T(-44, 36), 1], T(-48, 110)]), q.hak, q.hakd, 4.5, 7, -6); sh(P([[...T(24, 192), 1], T(40, 180), T(47, 120), [...T(38, 36), 1], [...T(24, 36), 1], T(30, 120)]), q.hak, q.hakd, 4, 4, -5); selo(...T(-24, 146), .58); } : tipo === 'mika' || tipo === 'mulher' ? (a, T) => { const m = Math.max(a.K1[0], a.K2[0]), n = Math.min(a.K1[0], a.K2[0], a.H[0] - 14), y = Math.max(a.K1[1], a.K2[1]) + 62; sh(P([[...T(-37, 20), 1], [...T(38, 20), 1], [m + 34, a.K1[1]], [Math.max(a.A1[0], a.A2[0], a.H[0]) + 30, Math.min(-22, y), 1], [Math.min(a.A1[0], a.A2[0], a.H[0]) - 34, Math.min(-22, y), 1], [n - 34, a.K2[1]]]), q.calca, q.calcad, 4.5, 11, -7); sh(P([[...T(-42, 0), 1], [...T(-42, 36), 1], [...T(41, 36), 1], [...T(41, 0), 1]]), q.obi, q.obd, 4.5, 8, -6); } : undefined, ...o }); } finally { Object.assign(CK_, old); g.restore(); } return r;
}
// Kaito na vila: espada falsa na cintura e mãos livres; naMao(r) desenha o que ele segura, sem girar
const kaitoV = (pose, dir, v, o = {}) => kaito(pose, 0, dir, v, { cintura: true, semBainha: true, arma: 'x', armaFn: r => { if (o.naMao) { g.rotate(-r.sw * RAD); o.naMao(r); } }, ...o });
const anda = (d, A = 66, h = 322) => { const p = d / (4 * A) * 2 * PI; return { f: A * Math.cos(p), b: -A * Math.cos(p), fy: Math.max(0, -Math.sin(p)) * 30, by: Math.max(0, Math.sin(p)) * 30, h: h - 7 * Math.abs(Math.cos(p)) }; };
const em = (x, fn, y = 0, s = 1) => { g.save(); g.translate(x, y); g.scale(s, s); const r = fn(); g.restore(); return r; };

// ================= objetos =================
function tigela(k = 1, vapor = 0, v = 0) {    // k = quanto arroz; origem = fundo da tigela
  if (k > .03) sh(P([[-36, -34, 1], [-26, -34 - 20 * k], [0, -36 - 28 * k], [26, -34 - 20 * k], [36, -34, 1]]), '#fffdf4', '#ddd5c2', 3.5, 5, -4);
  sh(P([[-42, -36, 1], [42, -36, 1], [30, -6], [14, 0, 1], [-14, 0, 1], [-30, -6]]), '#8c3a2c', '#5d221b', 4, 8, -5); ln(P([[-38, -28], [38, -28]], false), '#d9a75c', 3.5);
  if (vapor) for (let i = 0; i < 3; i++) { const q = []; for (let j = 0; j < 6; j++) q.push([-18 + i * 18 + Math.sin(v * 3 + j * .9 + i * 2) * (3 + j * 1.6), -66 - j * 15]); ln(P(q, false), `rgba(255,255,255,${.5 * vapor})`, 7); }
}
function saco(x, y, s = 1, rot = 0, aberto = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); if (aberto) { sh(P([[40, -4, 1], [70, -26 * aberto], [130 * aberto + 40, -12], [170 * aberto + 40, 4, 1], [30, 4, 1]]), '#fffdf4', '#ddd5c2', 3.5, 6, -4); for (let i = 0; i < 16; i++) { g.fillStyle = '#fffdf4'; g.beginPath(); g.ellipse(60 + hash(i) * 190 * aberto, 6 + hash(i + 3) * 16, 5, 3, i, 0, 7); g.fill(); } }
  sh(P([[-62, 0], [-70, -40], [-54, -84], [-20, -98, 1], [-26, -116, 1], [26, -116, 1], [20, -98, 1], [54, -84], [70, -40], [62, 0], [0, 6]]), '#dcc08a', '#a98a55', 4.5, 13, -9); ln(P([[-24, -98], [24, -98]], false), '#7d5a30', 7); for (const k of [-34, 34]) ln(P([[k, -86], [k * 1.3, -44], [k, -6]], false), 'rgba(125,90,48,.45)', 3.5);
  g.fillStyle = '#c4262b'; g.beginPath(); g.arc(0, -46, 25, 0, 7); g.fill(); g.strokeStyle = '#f3e3bd'; g.lineWidth = 5; g.beginPath(); g.moveTo(-12, -54); g.lineTo(12, -54); g.moveTo(0, -62); g.lineTo(0, -30); g.moveTo(-10, -38); g.lineTo(10, -38); g.stroke(); g.restore();
}
function espadaFalsa(L = 300) {               // bambu pintado de prata, com a tinta descascando
  sh(P([[10, -7.5, 1], [L, -6, 1], [L + 14, 0, 1], [L, 6, 1], [10, 7.5, 1]]), '#d3dae0', '#96a1ac', 3.4, 0, -5); if (!SIL) for (const [a, b] of [[34, 78], [112, 136], [170, 232], [262, 292]]) if (a < L) { g.fillStyle = CK_.bambu; g.fill(P([[a, -5, 1], [a + 12, -6], [b - 8, -4], [b, 0, 1], [b - 14, 5], [a + 8, 4]])); } for (let x = 60; x < L; x += 62) { ln(P([[x, -8], [x, 8]], false), '#59632b', 4.5); ln(P([[x + 5, -7], [x + 5, 7]], false), '#dfe6c0', 2.2); }
}

// ================= vila =================
const COPAS = Array.from({ length: 90 }, (_, i) => [hash(i + 60), hash(i + 161), hash(i + 262)]);
function bordoArv(x, y, s, k) { ln(P([[x, y + 10], [x + 8, y - 90 * s], [x - 4, y - 170 * s]], false), INK, 34 * s); ln(P([[x, y + 10], [x + 8, y - 90 * s], [x - 4, y - 170 * s]], false), '#6a4434', 25 * s); for (let i = 0; i < 26; i++) { const [a, b, c] = COPAS[(i + k * 26) % 90], an = a * 6.28, d = Math.sqrt(b) * 118 * s; g.fillStyle = ['#c4472c', '#dd6a30', '#ee9440', '#a83427'][Math.floor(c * 3.99)]; g.beginPath(); g.arc(x + Math.cos(an) * d * 1.2, y - 215 * s + Math.sin(an) * d * .72, 44 * s, 0, 7); g.fill(); } }
// ESCALA: gente em pé mede PESSOA. Porta por onde alguém passa = no mínimo 1,1 x PESSOA; poste, portão e beiral ficam acima da cabeça.
const PESSOA = 640, PORTA = Math.round(PESSOA * 1.1), PORTAL = Math.round(PESSOA * 1.42);
// casa do fundo: está mais longe, então a gente de lá teria 0,76 x PESSOA; a porta segue essa medida
function casa(x, y, s, col = '#d9c39a') {
  const h = PORTA * .76, W = 320, T = h + 90; g.save(); g.translate(x, y); g.scale(s, s); sh(P([[-W, 0, 1], [-W, -T, 1], [W, -T, 1], [W, 0, 1]]), col, '#a98f66', 5, 40, -10); for (const k of [-W, -140, 120, W]) ln(P([[k, 0], [k, -T]], false), '#6b4a34', 17); ln(P([[-W, -8], [W, -8]], false), '#6b4a34', 16);
  g.fillStyle = '#4a3428'; g.fillRect(-131, -h, 242, h); g.fillStyle = '#5f7f8e'; for (const k of [-128, -48, 32]) g.fillRect(k, -h, 74, 120); g.fillStyle = '#f3e4bd'; g.fillRect(158, -h + 60, 128, 170); for (const k of [201, 244]) ln(P([[k, -h + 60], [k, -h + 230]], false), '#6b4a34', 5); ln(P([[158, -h + 145], [286, -h + 145]], false), '#6b4a34', 5);
  sh(P([[-440, -T + 40, 1], [-250, -T - 270], [-170, -T - 320, 1], [170, -T - 320, 1], [250, -T - 270], [440, -T + 40, 1], [0, -T + 12]]), '#b08a50', '#7c5d31', 6, 40, -18); for (let i = -6; i <= 6; i++) ln(P([[i * 27, -T - 306], [i * 64, -T + 8]], false), 'rgba(90,62,28,.5)', 5); g.restore();
}
// porta 0 = aberta, 1 = fechada; tranca 0 = erguida, 1 = no lugar
function celeiro(x, porta = 0, tranca = 0) {
  const H = PORTA, D = 150, W = 320, T = H + 100; g.save(); g.translate(x, 0); sh(P([[-W, 0, 1], [-W, -T, 1], [W, -T, 1], [W, 0, 1]]), '#a8784c', '#74502f', 5.5, 34, -8); for (let i = -5; i <= 5; i++) ln(P([[i * 58, -4], [i * 58, -T + 4]], false), 'rgba(70,42,22,.5)', 4); for (const y of [-14, -T + 12]) ln(P([[-W, y], [W, y]], false), '#5b3b25', 20);
  g.fillStyle = '#33221b'; g.fillRect(-D, -H, 2 * D, H - 4); g.save(); g.beginPath(); g.rect(-D, -H, 2 * D, H - 4); g.clip(); for (const [a, b] of [[-98, -6], [4, -6], [104, -6], [-48, -112], [54, -112], [6, -218]]) saco(a, b, .86);
  g.translate(2 * D * (1 - porta), 0); g.fillStyle = '#c08a55'; g.fillRect(-D, -H, 2 * D, H - 4); for (let i = -2; i <= 2; i++) ln(P([[i * 58, -H + 2], [i * 58, -4]], false), '#7a5332', 4); for (const y of [-H + 60, -60]) ln(P([[-D + 6, y], [D - 6, y]], false), '#8c5f39', 24); g.strokeStyle = INK; g.lineWidth = 5; g.strokeRect(-D, -H, 2 * D, H - 4); g.restore(); g.strokeStyle = '#5b3b25'; g.lineWidth = 16; g.strokeRect(-D - 8, -H - 8, 2 * D + 16, H + 6);
  for (const k of [-1, 1]) sh(P([[k * (D + 18), -372, 1], [k * (D + 48), -372, 1], [k * (D + 48), -318, 1], [k * (D + 18), -318, 1]]), '#4a4752', '#2a2831', 4, 3, -3); if (tranca >= 0) { g.save(); g.translate(0, -348 - 130 * (1 - tranca)); g.rotate((1 - tranca) * -.1); if (porta > .9) sh(P([[-D - 66, -19, 1], [D + 66, -19, 1], [D + 66, 19, 1], [-D - 66, 19, 1]]), '#7a4d2c', '#4e2f1a', 5, 0, -8); g.restore(); }
  sh(P([[-420, -T + 40, 1], [-250, -T - 210], [-180, -T - 250, 1], [180, -T - 250, 1], [250, -T - 210], [420, -T + 40, 1], [0, -T + 14]]), '#b98f50', '#80602f', 5.5, 34, -14); for (let i = -7; i <= 7; i++) ln(P([[i * 25, -T - 238], [i * 54, -T + 10]], false), 'rgba(90,62,28,.5)', 5); g.restore();
}
// balão de fala: linhas de texto, centro x, topo y, k = entrada 0 a 1, (px, py) = para onde a ponta aponta
function balao(linhas, x, y, k, px, py, tam = 58) {
  if (k <= 0) return; g.save(); g.font = `900 ${tam}px "Arial Black", Arial`; const w = Math.max(...linhas.map(l => g.measureText(l).width)) / 2 + 48, h = linhas.length * tam * 1.22 + 52; g.translate(x, y + h / 2); g.scale(k, k); g.translate(-x, -y - h / 2);
  const q = new Path2D(); q.roundRect(x - w, y, 2 * w, h, 34); const t = new Path2D(), d = clamp((px - x) / w, -.7, .7) * w; t.moveTo(x + d - 34, y + h - 6); t.lineTo(px, py); t.lineTo(x + d + 34, y + h - 6); g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 14; g.stroke(q); g.stroke(t); g.fillStyle = '#fffdf6'; g.fill(t); g.fill(q); linhas.forEach((l, i) => txt(l, x, y + 26 + tam * (.95 + i * 1.22), tam, INK)); g.restore();
}
function vila(c, v, o = {}) {                 // o: festa, porta, tranca, folhas (quantas no chão), semCeleiro
  g.fillStyle = grad(0, 1300, [[0, '#7fb8cf'], [.45, '#cfe0d2'], [.8, '#fbe3b4'], [1, '#f6cf94']]); g.fillRect(0, 0, 1080, 1920); nuvem(120 + v * 4, 210, 1.2, .7); nuvem(700 + v * 3, 330, .9, .6);
  inCam(c, .16, () => serra(-150, 240, 1.2, '#9dbdb8', '#e6dcbc')); inCam(c, .3, () => serra(-60, 200, 4.1, '#c08a55', '#e8cf9c'));
  inCam(c, .5, () => { serra(-10, 90, 2.2, '#b9a35c', '#d9bd78'); for (const [x, s, k] of [[-900, 2.1, 1], [-330, 1.9, 0], [330, 2.2, 2], [900, 2, 1]]) bordoArv(x, 6, s, k); });
  if (o.estrada) inCam(c, .74, () => { for (const [x, s] of [[250, .36], [520, .42], [800, .4]]) em(x, () => casa(0, 0, 1), -6, s); bordoArv(660, -4, 1.1, 2); });   // a vila ficou longe
  else inCam(c, .74, () => { casa(-760, 2, 1); casa(110, -4, .86, '#cfb58c'); casa(1120, 2, 1); });
  inCam(c, 1, () => {
    g.fillStyle = grad(-20, 720, [[0, '#dcb179'], [.25, '#c0905a'], [1, '#86592f']]); g.beginPath(); g.moveTo(-1900, -14); for (let x = -1900; x <= 1900; x += 80) g.lineTo(x, -12 + Math.sin(x * .011) * 5); g.lineTo(1900, 1300); g.lineTo(-1900, 1300); g.fill();
    for (let i = 0; i < 46; i++) { g.fillStyle = 'rgba(110,70,36,.3)'; g.beginPath(); g.ellipse(-1100 + i * 50 + hash(i) * 40, 30 + hash(i + 5) * 420, 26 + hash(i + 8) * 30, 5, 0, 0, 7); g.fill(); }
    if (!o.semCeleiro && !o.estrada) celeiro(470, o.porta || 0, o.tranca === undefined ? -1 : o.tranca);
    if (!o.estrada) { g.fillStyle = '#7a5231'; g.beginPath(); g.ellipse(POCA, 62, 150, 19, 0, 0, 7); g.fill(); g.fillStyle = '#a9c0bd'; g.beginPath(); g.ellipse(POCA, 60, 132, 14, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(POCA - 40, 57, 44, 3.5, 0, 0, 7); g.fill(); }
    for (let i = 0; i < (o.folhas || 26); i++) folha(-900 + hash(i + 70) * 1800, 12 + hash(i + 170) * 190, 12 + hash(i) * 7, i * 1.7, ['#c4472c', '#dd6a30', '#ee9440'][i % 3]);
    if (o.festa) { for (const [x, y] of [[-520, 0], [-420, 0], [-470, -84]]) saco(x, y, .95); for (const x of [-640, -140, 330]) { ln(P([[x, 0], [x, -PORTAL]], false), INK, 20); ln(P([[x, 0], [x, -PORTAL]], false), '#8a5c3a', 13); } for (const [a, b] of [[-640, -140], [-140, 330], [330, 860]]) { const f = k => [lerp(a, b, k), -PORTAL + 10 + Math.sin(PI * k) * 62]; ln(P([0, .25, .5, .75, 1].map(f), false), '#4a3428', 5); for (const k of [.2, .5, .8]) { const [x, y] = f(k); g.save(); g.translate(x, y); g.rotate(Math.sin(v * 1.6 + x) * .07); sh(P([[-26, 10], [-36, 44], [-26, 80], [26, 80], [36, 44], [26, 10]]), k === .5 ? '#f3e4bd' : '#d8412f', k === .5 ? '#c9b283' : '#97261d', 4, 9, -6); ln(P([[-20, 10], [20, 10]], false), INK, 9); ln(P([[-20, 80], [20, 80]], false), INK, 9); for (const h of [28, 45, 62]) ln(P([[-32, h], [32, h]], false), 'rgba(60,20,16,.35)', 3); g.restore(); } } }
  });
}
let POCA = 60;
function folhasAr(v, n = 16) { for (let i = 0; i < n; i++) { const q = hash(i + 21), y = ((v * (80 + q * 60) + hash(i + 300) * 2000) % 2000) - 60, x = 1160 - ((v * (50 + q * 40) + hash(i + 500) * 1300) % 1300) + Math.sin(v * 1.8 + i) * 34; folha(x, y, 13 + q * 11, v * (1.2 + q) + i, ['#c4472c', '#dd6a30', '#ee9440', '#a83427'][i % 4]); } }

// ================= rostos de frente =================
// ex: 'sorriso' | 'susto' | 'pedido' | 'triste' | 'serio'
function rostoG(x, y, s, tipo, ex, o = {}) {
  const G_ = GENTE[tipo], c = G_, cr = tipo === 'menino'; g.save(); g.translate(x, y); g.scale(s, s);
  const br = o.bracos || {}, eb = cr ? 30 : 35, tronco = P([[-124, 1300, 1], [-108, 192], [-42, 158], [42, 158], [108, 192], [124, 1300, 1]]); for (const k of [-1, 1]) if (!br[k]) bracoF(k, [k * 136, 590], c, { S: [k * 98, 232], e: eb, dobra: -1 }); sh(tronco, c.pano, c.panod, 5, 10, -8); if (tipo === 'naoki') { for (const k of [-1, 1]) sh(P([[k * 40, 164, 1], [k * 106, 184], [k * 178, 226, 1], [k * 152, 330], [k * 118, 400], [k * 122, 1300, 1], [k * 52, 1300, 1], [k * 26, 280]]), c.hak, c.hakd, 5, 9, -8); selo(80, 290, 1.05); } sh(P([[-28, 80], [28, 80], [32, 166], [0, 210, 1], [-32, 166]]), c.skin, c.skd, 5, -4, -26); ln(P([[-36, 162], [0, 214], [36, 162]], false), c.panod, 7);
  sh(P([[-88, 0], [-84, -80], [-40, -124], [40, -124], [84, -80], [88, 0], [80, 50], [-80, 50]]), c.cab, c.cabd, 5, 8, -8); for (const k of [-1, 1]) sh(P([[k * 72, -6], [k * 90, -12], [k * 88, 26], [k * 72, 34]]), c.skin, c.skd, 4.5, 3, -4);
  sh(P(cr ? [[-76, -50], [-82, 24], [-66, 74], [-30, 104], [0, 110], [30, 104], [66, 74], [82, 24], [76, -50], [0, -96]] : [[-74, -56], [-76, 18], [-60, 68], [-28, 108], [0, 118], [28, 108], [60, 68], [76, 18], [74, -56], [0, -98]]), c.skin, c.skd, 5, 11, -7);
  const tr = ex === 'triste', pe = ex === 'pedido', su = ex === 'susto', a = su ? 1.25 : tr ? .8 : ex === 'serio' ? .74 : 1, E = cr ? 1.12 : 1;
  for (const k of [-1, 1]) { g.save(); g.translate(k * 36, 14); g.scale(k * E, E); const q = P([[-24, 6, 1], [-10, -20 * a], [12, -20 * a], [27, -4, 1], [12, 15], [-10, 16]]); g.fillStyle = '#fffaf3'; g.fill(q); g.save(); g.clip(q); const dy = o.baixo ? 7 : 0; g.fillStyle = tipo === 'mika' ? '#5a3a24' : '#4a2c1c'; g.beginPath(); g.arc(0, dy - 1, su ? 11 : 14.5, 0, 7); g.fill(); g.fillStyle = tipo === 'mika' ? '#8f5f35' : '#7a4d2c'; g.beginPath(); g.arc(0, dy + 5, 8.5, 0, 7); g.fill(); g.fillStyle = '#120c14'; g.beginPath(); g.arc(0, dy - 1, su ? 4.5 : 6.5, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(-k * 5, dy - 7, 4, 0, 7); g.fill(); if (pe || tr) { g.beginPath(); g.arc(k * 5, dy + 6, 2.6, 0, 7); g.fill(); g.fillStyle = 'rgba(190,225,245,.8)'; g.fillRect(-30, 11, 60, 8); } g.restore();
    ln(P([[-25, 6], [-10, -21 * a], [13, -21 * a], [31, -6]], false), INK, 6.5); if (tipo === 'mika' || tipo === 'mulher') ln(P([[24, -11], [36, -18]], false), INK, 5); ln(P(pe || tr ? [[-22, -44], [2, -40], [27, -28]] : su ? [[-24, -42], [2, -50], [27, -40]] : ex === 'serio' ? [[-27, -20], [2, -32], [29, -33]] : [[-24, -36], [2, -43], [27, -33]], false), c.cabd, tipo === 'mika' ? 6.5 : 8); g.restore(); }
  ln(P([[3, 34], [7, 50], [-3, 54]], false), '#a8674a', 4); g.globalAlpha = .28; g.fillStyle = '#e0584a'; for (const k of [-1, 1]) { g.beginPath(); g.ellipse(k * 50, 52, 17, 9, 0, 0, 7); g.fill(); } g.globalAlpha = 1;
  if (ex === 'sorriso') { const m = P(cr ? [[-26, 68, 1], [0, 74], [26, 68, 1], [15, 92], [-15, 92]] : [[-20, 74, 1], [0, 79], [20, 74, 1], [10, 87], [-10, 87]]); g.fillStyle = cr ? '#7a2a28' : '#fffaf3'; g.fill(m); if (cr) { g.fillStyle = '#fffaf3'; g.fillRect(-16, 71, 32, 7); } ln(m, INK, 4.5); } else if (su) { const m = P([[-9, 74], [0, 70], [9, 74], [8, 90], [-8, 90]]); g.fillStyle = '#5a1c1e'; g.fill(m); ln(m, INK, 4); } else ln(P(tr ? [[-17, 86], [0, 78], [17, 86]] : pe ? [[-13, 82], [0, 78], [13, 81]] : [[-15, 81], [0, 82], [15, 80]], false), INK, 5);
  if (o.lagrima) { const k = o.lagrima; sh(P([[42, 30 + 46 * k, 1], [49, 44 + 46 * k], [42, 52 + 46 * k], [35, 44 + 46 * k]]), '#d8f0fa', '#92c4dc', 3, 2, -2); }
  if (tipo === 'mika') { sh(P([[-58, -66], [-30, -90], [-4, -88], [-10, -62], [-40, -34], [-66, -8, 1], [-70, -40]]), c.cab, c.cabd, 4.5, 6, -6); sh(P([[4, -88], [34, -90], [60, -66], [70, -40], [66, -4, 1], [44, -36], [16, -60]]), c.cab, c.cabd, 4.5, 6, -6); sh(P([[-98, 22, 1], [-102, -50], [-70, -122], [0, -148], [70, -122], [102, -50], [98, 22, 1], [80, -44], [44, -84], [0, -94], [-44, -84], [-80, -44]]), LENCO[0], LENCO[1], 5, 11, -10); sh(P([[84, 10], [110, 26], [128, 74, 1], [114, 66], [108, 92, 1], [98, 72], [88, 84, 1], [82, 40]]), LENCO[0], LENCO[1], 4.5, 6, -6); ln(P([[-70, -92], [0, -122], [70, -92]], false), 'rgba(255,255,255,.25)', 7); }
  else if (cr) { sh(P([[-92, 30, 1], [-98, -46], [-62, -116], [-20, -128], [-26, -164, 1], [-4, -142], [12, -172, 1], [22, -130], [64, -114], [98, -46], [92, 30, 1], [78, -20], [56, -52], [46, -24, 1], [22, -58], [4, -26, 1], [-16, -60], [-38, -22, 1], [-54, -56], [-78, -16]]), c.cab, c.cabd, 5, 10, -10); }
  else if (tipo === 'velho') { for (const k of [-1, 1]) sh(P([[k * 88, 20], [k * 96, -40], [k * 70, -96], [k * 50, -80], [k * 72, -30]]), c.cab, c.cabd, 4.5, 5, -5); sh(P([[-34, 90], [0, 98], [34, 90], [24, 150], [0, 178, 1], [-24, 150]]), c.cab, c.cabd, 4.5, 6, -6); }
  else if (tipo === 'naoki') { sh(P([[-14, -118], [-34, -178], [0, -214], [54, -198], [92, -140], [118, -60], [124, 40], [112, 110, 1], [98, 30], [84, -60], [44, -124]]), c.cab, c.cabd, 5, 9, -9); sh(P([[-90, 66, 1], [-98, -46], [-62, -114], [0, -132], [62, -114], [98, -46], [90, 66, 1], [80, -10], [66, -62], [30, -88], [8, -62, 1], [-6, -90], [-36, -40], [-54, -6, 1], [-62, -44], [-78, 0]]), c.cab, c.cabd, 5, 10, -10); sh(P([[-22, -128, 1], [30, -132, 1], [34, -154, 1], [-24, -150, 1]]), '#f0f3f7', '#b3bed0', 4.5, 3, -4); }
  else if (tipo === 'chapeu') sh(P([[-170, -34, 1], [0, -196, 1], [170, -34, 1], [70, -50], [0, -54], [-70, -50]]), '#d9b56e', '#a8833f', 5.5, 16, -12);
  else { sh(P([[-92, 24, 1], [-96, -50], [-62, -114], [0, -130], [62, -114], [96, -50], [92, 24, 1], [78, -36], [40, -82], [0, -70], [-40, -82], [-78, -36]]), c.cab, c.cabd, 5, 10, -10); sh(P([[-30, -122], [-34, -164], [0, -178], [34, -164], [30, -122]]), c.cab, c.cabd, 5, 8, -8); }
  for (const k of [-1, 1]) if (br[k]) { bracoF(k, br[k].M, c, { e: eb, ...br[k] }); g.save(); g.clip(tronco); g.fillStyle = c.pano; g.beginPath(); g.arc(k * 88, 230, eb + 9, 0, 7); g.fill(); g.restore(); }   // ombro emendado no tronco, sem contorno no meio
  if (o.frente) o.frente();
  g.restore();
}
// Kaito de frente até a cintura: os três riscos raspados no peito, que a mão tenta esconder (mao 0 a 1)
function bustoK(x, y, s, ex, mao = 0, o = {}) {
  const c = CK_; g.save(); g.translate(x, y); g.scale(s, s);
  const br = (k, M, q) => bracoF(k, M, c, { S: [k * 148, 292], a: 205, b: 195, e: 38, ...q }); br(-1, [-170, 680], { dobra: -1 }); if (mao <= 0) br(1, [170, 680], { dobra: -1 });
  sh(P([[-118, 214, 1], [-60, 206], [0, 232], [60, 206], [118, 214, 1], [128, 380], [118, 1400, 1], [-118, 1400, 1], [-128, 380]]), c.arm, c.armd, 6, 20, -10); for (let i = 0; i < 13; i++) { const yy = 268 + i * 62; ln(P([[-122, yy], [0, yy + 9], [122, yy]], false), 'rgba(35,6,10,.65)', 6); if (i !== 1 && i !== 0) for (let j = -4; j <= 4; j++) ln(P([[j * 25 - 5, yy - 6], [j * 25 + 5, yy + 12]], false), c.cord, 5); }
  g.fillStyle = '#6f1f21'; g.fill(P([[-66, 262], [0, 250], [66, 262], [72, 330], [60, 382], [-60, 382], [-72, 330]])); for (const k of [-34, 0, 34]) { ln(P([[k + 6, 272], [k - 6, 320], [k + 2, 370]], false), '#e6d6ae', 15); } for (let i = 0; i < 26; i++) { const a = -64 + hash(i) * 122, b = 266 + hash(i + 40) * 104; ln(P([[a, b], [a + 26 + hash(i + 8) * 16, b - 14 - hash(i + 4) * 16]], false), i % 3 ? '#6f1f21' : '#b06a58', 4.5); }
  if (mao > 0) { const m = eio(clamp(mao)); br(1, [lerp(170, 90, m), lerp(680, 350, m)], { dobra: -1, a: lerp(205, 165, m), b: lerp(195, 150, m), mao: 'palma' }); }
  for (const k of [-1, 1]) for (let i = 3; i >= 0; i--) sh(P([[k * 104, 196 + i * 46, 1], [k * 196, 214 + i * 46, 1], [k * 206, 262 + i * 46, 1], [k * 110, 244 + i * 46, 1]]), c.arm, c.armd, 5, 8, -7);
  rostoK(0, 0, 1, 0, ex, o); g.restore();
}
function placa(nome, sub, a, y = 1010) {      // placa de nome, entra pela esquerda
  const k = eout(tl(a, 0, .35)) * (1 - eio(tl(a, 2.5, 2.85))); if (k <= 0) return; g.save(); g.translate(-720 * (1 - k), y); g.fillStyle = 'rgba(27,20,32,.88)'; g.beginPath(); g.moveTo(0, -58); g.lineTo(590, -58); g.lineTo(548, 62); g.lineTo(0, 62); g.fill(); g.fillStyle = '#c4262b'; g.fillRect(0, -58, 16, 120); txt(nome, 50, 4, 56, '#fff', 'left'); txt(sub, 52, 44, 29, '#f0d79a', 'left'); g.restore();
}
