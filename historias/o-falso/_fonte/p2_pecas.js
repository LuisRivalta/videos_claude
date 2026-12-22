// [CLAUDE-CODE-AUDIT]
// ID                 : 20261222-153002-9909
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Pecas da Parte 2
// Assunto            : Desenhos novos usados so na Parte 2
// Origem             : solicitacao do usuario
// Motivo             : A v4 so de treino precisa de pecas novas (tora na frente, troncos cortados, espada saindo do pinheiro, alvos dos golpes)
// Criado em          : 2026-12-22 11:41:33
// Ultima modificacao : 2026-12-22 15:30:02
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// O Falso: peças novas da Parte 2. Só a Parte 2 carrega este arquivo.
// Convenção: tudo desta parte começa com "a" ou "A". k de força = largura do corpo do Kaito no inverno (.86 dia 10, .93 dia 50, 1.0 dia 80, 1.08 dia 110, 1.12 dia 120).
const aForca = (k, fn) => { const c1 = CORPO[1]; CORPO[1] = { tw: k, lr: k, om: lerp(-6, 3, clamp((k - .8) / .32)), ll: 1 }; try { return fn(); } finally { CORPO[1] = c1; } };
const aCorpo = (p, k = 1.12) => k ? aForca(k, () => corpo(p, 1)) : corpo(p, 0);
const NADA = { semBainha: true, arma: 'x', armaFn: () => {} };
// Kaito do inverno, sem armadura. k 0 = dia 1 (magro). o.rosto: 'dentes' | 'fechado' | 'riso' | 'susto'
const aK = (p, k, dir, v, o = {}) => { const q = { semArmadura: true, ...NADA, cabeca: (r, ex) => { if (o.antesCabeca) o.antesCabeca(r); aCabeca(r, ex, o.rosto, o.gorro); }, ...o }; return k ? aForca(k, () => kaito(p, 1, dir, v, q)) : kaito(p, 0, dir, v, q); };
// leva as mãos a pontos do mundo: X = onde o corpo está, dir, m1 = mão de perto, m2 = mão de longe
function aMaos(p, C, X, dir, m1, m2) { const S = C(p).S, L = m => [dir * (m[0] - X) - S[0], m[1] - S[1]], q = { ...p }; if (m1) [q.gx, q.gy] = L(m1); if (m2) q.solta = L(m2); return q; }
const aMundo = (q, X, dir) => [X + dir * q[0], q[1]];
// pé com a sola na parede: ang = giro do pé de perto (e do de longe, se vier)
function aPe(ang, fn, longe) { const o = peK; peK = (a, l, far) => { const G_ = far ? longe : ang; if (G_ === undefined) return o(a, l, far); g.save(); g.translate(a[0], a[1]); g.rotate(G_); g.translate(-a[0], -a[1]); o(a, 0, far); g.restore(); }; try { return fn(); } finally { peK = o; } }
// coxa que segue a perna (perna erguida ou corpo no ar): quais = 'perto' | 'as duas'
function aCoxa(quais, fn) { if (!quais) return fn(); const o = pernaK; pernaK = (h, kn, a, r, far) => { if (quais === 'perto' && far) return o(h, kn, a, r, far); const q = r.B.lr, c = CK_; sh(limb(kn, [lerp(kn[0], a[0], .34), lerp(kn[1], a[1], .34)], 27 * q + 3, 20 * q + 3), r.fase === 2 ? (far ? c.hakd : c.hak) : far ? c.calcad : c.calca, r.fase === 2 ? '#121017' : '#262118', 4.5, 8, -6); o(h, kn, a, { ...r, p: { ...r.p, h: 50, hp: 0 } }, far); }; try { return fn(); } finally { pernaK = o; } }
function aRosto(r, tipo) {                    // por cima do perfil do Kaito
  if (!tipo || SIL) return; const c = CK_, s = r.fase ? 1.02 : .97; g.save(); g.translate(r.HD[0], r.HD[1]); g.rotate(r.hr); g.scale(s, s);
  if (tipo === 'fechado' || tipo === 'dentes') { g.fillStyle = c.skin; g.fill(P([[15, -8], [30, -14], [43, -9], [43, 5], [32, 9], [20, 7]])); ln(P([[18, 0], [30, 5], [43, 1]], false), INK, 4); if (tipo === 'dentes') { g.fillStyle = c.skin; g.fill(P([[10, -24], [30, -24], [48, -16], [47, -4], [30, -6], [12, -8]])); ln(P([[13, -20], [30, -16], [46, -8]], false), c.haird, 6); ln(P([[20, 11], [30, 13], [40, 9]], false), c.skd, 3); } }
  if (tipo === 'dentes') { const m = P([[25, 27, 1], [47, 24, 1], [47, 38, 1], [28, 41, 1]]); g.fillStyle = '#fffaf3'; g.fill(m); ln(P([[27, 34], [47, 31]], false), INK, 2.5); for (const x of [33, 40]) ln(P([[x, 27], [x + 1, 39]], false), INK, 2); ln(m, INK, 3.6); }
  if (tipo === 'riso') { const m = P([[24, 25, 1], [36, 31], [48, 23, 1], [44, 40], [31, 41]]); g.fillStyle = '#4a1518'; g.fill(m); g.fillStyle = '#fffaf3'; g.fill(P([[26, 26, 1], [36, 31], [47, 24, 1], [45, 32], [30, 34]])); ln(m, INK, 3.4); }
  if (tipo === 'susto') { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(32, -2, 11, 10.5, 0, 0, 7); g.fill(); ln(P([[18, -2], [26, -13], [38, -13], [45, -4]], false), INK, 4.5); g.fillStyle = '#120c14'; g.beginPath(); g.arc(36, -2, 3.4, 0, 7); g.fill(); g.fillStyle = c.skin; g.fill(P([[22, 22], [46, 20], [46, 44], [28, 46]])); const m = P([[30, 28], [40, 25], [46, 33], [41, 43], [32, 41]]); g.fillStyle = '#8c3434'; g.fill(m); ln(m, INK, 2.8); }
  g.restore();
}
const GORRO = ['#5d7f86', '#3d575e'];
function aCabeca(r, ex, rosto, gorro) {
  cabecaK(r, ex); aRosto(r, rosto);
  if (gorro) { g.save(); g.translate(r.HD[0], r.HD[1]); g.rotate(r.hr); sh(P([[-54, -14, 1], [-58, -52], [-26, -88], [16, -88], [48, -56], [50, -28, 1], [0, -36]]), GORRO[0], GORRO[1], 4.5, 8, -9); sh(P([[-58, -8, 1], [-60, -28, 1], [0, -48], [54, -38, 1], [54, -18, 1], [0, -28]]), GORRO[1], '#2c4046', 4, 4, -4); g.restore(); }
}
function aTrouxa(x, y, s = 1) { g.save(); g.translate(x, y); g.scale(s, s); sh(P([[-58, 6], [-66, -44], [-38, -84], [4, -90], [48, -70], [62, -26], [48, 14], [0, 22]]), '#8a6f52', '#5e4934', 4.5, 10, -9); sh(P([[-16, -84], [-34, -112, 1], [-8, -104], [6, -122, 1], [16, -100], [36, -106, 1], [16, -80]]), '#8a6f52', '#5e4934', 4, 5, -5); ln(P([[-50, -46], [0, -28], [56, -40]], false), 'rgba(60,42,26,.55)', 4); g.restore(); }
// carregador: roupa simples, gorro e trouxa nas costas
const aCarreg = (p, dir, v, o = {}) => aK(p, 0, dir, v, { gorro: true, bandoleira: (r, T) => { if (o.semTrouxa) return; const q = T(-74, 96); g.save(); g.translate(...q); g.rotate(r.L); aTrouxa(0, 30, .92); g.restore(); sh(P([[...T(-34, 178), 1], [...T(-16, 190), 1], [...T(44, 74), 1], [...T(42, 50), 1]]), '#6f573d', '#4b3a27', 3.6, 4, -4); }, ...o });

// ================= o velho da armadura =================
GENTE.genzo = { fase: 2, pano: '#c3baa6', panod: '#8d846f', calca: '#4a4540', calcad: '#2f2b28', hak: '#3f3d49', hakd: '#26242d', faixa: '#efe6d3', faixad: '#bfb294', skin: '#dba880', skd: '#a9744f', hair: '#b1aca4', haird: '#76716b', cab: '#b1aca4', cabd: '#76716b', obi: '#2b2a33', obd: '#17161c', esc: 1 };
const MANTA = ['#6f7f8c', '#4a5763'];
const aGenzo = fn => { const old = { ...CK_ }; Object.assign(CK_, GENTE.genzo); try { return fn(); } finally { Object.assign(CK_, old); } };
function aCabecaV(r, olho, fala) {            // perfil: olho 0 fechado, 1 aberto
  const c = CK_; g.save(); g.translate(r.HD[0], r.HD[1]); g.rotate(r.hr); g.scale(1.02, 1.02);
  sh(P([[-22, 22], [16, 24], [16, 68, 1], [-30, 68, 1]]), c.skd, c.skd, 4); sh(P([[-46, -8], [-40, -50], [0, -64], [38, -48], [44, -16], [36, 4], [-22, 32], [-46, 34]]), c.hair, c.haird, 4.5, 8, -8);
  sh(P([[-4, -38], [34, -34], [45, -12], [44, -4], [58, 13, 1], [47, 19], [49, 26, 1], [44, 31], [42, 44], [31, 51], [4, 46], [-15, 24], [-18, -8]]), c.skin, c.skd, 4.5, 8, -10); sh(P([[-20, -6], [-6, -8], [-4, 10], [-14, 18], [-22, 8]]), c.skin, c.skd, 3.5, 3, -3);
  if (!SIL) { if (olho > .3) { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(32, -1, 10, 7 * olho, 0, 0, 7); g.fill(); g.fillStyle = '#33251f'; g.beginPath(); g.ellipse(34, 0, 4.6, 5.6 * olho, 0, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillRect(34, -4, 2.5, 2.5); ln(P([[17, -3], [29, -10], [44, -5]], false), INK, 4.8); } else ln(P([[17, -1], [30, 5], [43, 1]], false), INK, 4.8); ln(P([[13, -18], [29, -21], [46, -13]], false), c.haird, 7.5); ln(P([[16, 10], [27, 14], [38, 11]], false), 'rgba(120,75,50,.6)', 3); ln(P([[6, -6], [0, 0]], false), 'rgba(120,75,50,.6)', 3); }
  sh(P([[-20, 16, 1], [-6, 26], [14, 24], [30, 27], [50, 26, 1], [54, 40], [46, 62], [34, 92, 1], [26, 80], [14, 88, 1], [6, 72], [-10, 52]]), c.hair, c.haird, 4.5, 7, -8); if (!SIL) { if (fala) { const m = P([[32, 36], [46, 34], [48, 42], [36, 47]]); g.fillStyle = '#4a1518'; g.fill(m); ln(m, INK, 3); } else ln(P([[34, 39], [48, 37]], false), INK, 3.2); }
  pano(i => [-38 - i * .5, -44], 1, 5, 15, u => 12 * Math.sin(PI * (u * .75 + .25)) + 2, c.hair, c.haird, 1, .7, .4); sh(P([[-44, 4], [-50, -30], [-24, -64], [14, -68], [44, -44], [47, -26, 1], [26, -40], [4, -36], [-10, -16], [-18, 12, 1], [-34, 18]]), c.hair, c.haird, 4.5, 8, -9); sh(P([[-50, -22, 1], [-47, -40, 1], [2, -56], [44, -46, 1], [47, -30, 1], [4, -40]]), c.faixa, c.faixad, 3.6, 4, -4); g.restore();
}
// velho sentado contra a pedra. o: olho, fala, manta (padrão sim), arma, mais
const V_SENTA = { h: 46, l: -20, hd: 14, f: 236, b: 196, gx: 70, gy: 128, sw: 20 };
const aVelho = (p, dir, v, o = {}) => aGenzo(() => kaito({ ...V_SENTA, ...p }, 2, dir, v, { ...NADA, cabeca: r => aCabecaV(r, o.olho === undefined ? 1 : o.olho, o.fala), bandoleira: (r, T) => { if (o.semManta) return; const m = [lerp(r.H[0], r.K1[0], .62), lerp(r.H[1], r.K1[1], .62)];
  sh(P([[...T(-30, 172), 1], T(10, 164), [...T(48, 170), 1], T(56, 110), T(50, 50), [m[0] + 26, m[1] - 44], [m[0] + 60, m[1] - 8, 1], [m[0] + 34, m[1] + 44, 1], [r.H[0] + 30, r.H[1] + 30], [r.H[0] - 6, r.H[1] + 34, 1], T(4, 44), T(-22, 100)]), ...MANTA, 4.5, 12, -9); ln(P([T(20, 150), T(16, 90), T(26, 30)], false), 'rgba(35,45,55,.45)', 4); ln(P([T(38, 150), T(40, 90)], false), 'rgba(35,45,55,.45)', 4); }, ...o.k }));
// velho de frente. olho 0 a 1
function aRostoV(x, y, s, olho, fala = 0) {
  // usa o tipo 'velho' do rostoG porque o padrão desenha um coque no topo; o do Genzo fica atrás, como no perfil
  const antes = GENTE.velho, BARBA = ['#d3cec4', '#948e85']; GENTE.velho = { ...GENTE.genzo, hair: '#918b82', haird: '#5c5750', cab: '#918b82', cabd: '#5c5750', faixa: '#fffaf0', faixad: '#cfc6b2' };
  try { const c = GENTE.velho; rostoG(x, y, s, 'velho', 'sorriso', { frente: () => {
    g.fillStyle = c.skin; g.fill(P([[-30, 112], [30, 112], [31, 164], [0, 206, 1], [-31, 164]])); g.fillStyle = c.skd; g.fill(P([[-30, 112], [30, 112], [31, 140], [0, 152], [-31, 138]])); for (const k of [-1, 1]) ln(P([[k * 29, 100], [k * 32, 164]], false), INK, 5); ln(P([[-36, 162], [0, 214], [36, 162]], false), c.panod, 7);
    sh(P([[-84, -84], [-112, -92], [-134, -66], [-130, -34], [-140, -2, 1], [-118, -14], [-108, 6, 1], [-96, -30]]), c.hair, c.haird, 5, 6, -7);   // o cabelo preso atrás aparece de um lado
    sh(P([[-97, -40, 1], [-94, -84], [-70, -114], [-52, -120], [-46, -136, 1], [-28, -128], [-8, -134], [6, -148, 1], [18, -132], [44, -126], [62, -130, 1], [66, -112], [90, -86], [97, -40, 1], [0, -58]]), c.hair, c.haird, 5, 10, -10); for (const [a, b, d] of [[-10, -46, -76], [-4, -20, -34], [6, 14, 12], [12, 44, 56], [18, 50, 72]]) { ln(P([[a, -132], [b, -104], [d, -66]], false), c.haird, 5); ln(P([[a + 9, -124], [b + 11, -100], [d + 11, -68]], false), '#e0dbd1', 5); } if (olho < .95) for (const k of [-1, 1]) { g.save(); g.translate(k * 36, 14); g.scale(k, 1); const d = lerp(17, -20, olho); g.save(); g.beginPath(); g.rect(-40, -34, 80, 34 + d + 1); g.clip(); g.fillStyle = c.skin; g.fill(P([[-27, 8], [-12, -23], [14, -23], [33, -4], [14, 19], [-10, 20]])); g.restore(); ln(P(olho < .5 ? [[-24, 6], [2, 14], [26, 3]] : [[-24, 4], [2, d], [28, -4]], false), INK, 6.5); g.restore(); }
    for (const k of [-1, 1]) { ln(P([[k * 58, 14], [k * 70, 8]], false), 'rgba(120,75,50,.55)', 3.5); ln(P([[k * 58, 22], [k * 70, 26]], false), 'rgba(120,75,50,.55)', 3.5); ln(P([[k * 20, 36], [k * 34, 42], [k * 50, 38]], false), 'rgba(120,75,50,.5)', 3.5); }
    sh(P([[-75, 26, 1], [-58, 54], [-30, 63], [-8, 61], [0, 67], [8, 61], [30, 63], [58, 54], [75, 26, 1], [70, 74], [50, 108], [26, 124], [10, 126], [0, 144, 1], [-10, 126], [-26, 124], [-50, 108], [-70, 74]]), ...BARBA, 5, 9, -9); for (const [a, b] of [[-46, -34], [-24, -18], [24, 18], [46, 34]]) ln(P([[a, 84], [b, 112]], false), BARBA[1], 3.5); if (fala) { const m = P([[-15, 82], [0, 79], [15, 82], [11, 95 + 5 * fala], [-11, 95 + 5 * fala]]); g.fillStyle = '#4a1518'; g.fill(m); ln(m, INK, 4); } else ln(P([[-16, 85], [0, 83], [16, 85]], false), INK, 5);
    sh(P([[-98, -34, 1], [-94, -66, 1], [0, -86], [94, -66, 1], [98, -34, 1], [0, -52]]), c.faixa, c.faixad, 5, 6, -6); ln(P([[-90, -46], [-10, -62], [60, -64]], false), 'rgba(120,100,75,.6)', 3.5);
    for (const k of [-1, 1]) { sh(P([[k * 70, -36, 1], [k * 98, -34, 1], [k * 108, 20], [k * 102, 74, 1], [k * 95, 54], [k * 88, 92, 1], [k * 80, 40], [k * 74, 4]]), c.hair, c.haird, 4.5, 5, -5); ln(P([[k * 88, -24], [k * 94, 14], [k * 92, 54]], false), '#e0dbd1', 4); }
    for (const k of [-1, 1]) for (let i = 3; i >= 0; i--) sh(P([[k * 96, 200 + i * 46, 1], [k * 192, 216 + i * 46, 1], [k * 204, 264 + i * 46, 1], [k * 102, 248 + i * 46, 1]]), '#8e2a2b', '#561519', 5, 8, -7);
    sh(P([[-112, 206, 1], [-50, 226], [0, 214], [54, 228], [112, 204, 1], [142, 420], [150, 1300, 1], [-150, 1300, 1], [-142, 420]]), ...MANTA, 5.5, 16, -10); for (const [a, b] of [[-60, -70], [10, 0], [66, 84]]) ln(P([[a, 236], [a + 6, 360], [b, 620]], false), 'rgba(35,45,55,.45)', 5);
  } }); } finally { GENTE.velho = antes; }
}
// Kaito carregador de frente; ex 'foco' | 'susto' | 'fome'
function aRostoC(x, y, s, ex, o = {}) {
  const old = { ...CK_ }; CK_.arm = CK_.pano; CK_.armd = CK_.panod; g.save(); g.translate(x, y); g.scale(s, s); try {
    for (const k of [-1, 1]) bracoF(k, [k * 134, 610], CK_, { S: [k * 112, 226], e: 33, dobra: -1 }); sh(P([[-132, 1300, 1], [-128, 250], [-104, 200], [-40, 158], [40, 158], [104, 200], [128, 250], [132, 1300, 1]]), CK_.pano, CK_.panod, 5, 10, -8); ln(P([[-34, 166], [0, 226], [34, 166]], false), CK_.panod, 8); ln(P([[0, 226], [16, 420], [6, 900]], false), CK_.panod, 6); g.save(); const cl = new Path2D(); cl.rect(-300, -300, 600, 456); cl.rect(-36, 100, 72, 120); g.clip(cl); rostoK(0, 0, 1, 0, 'foco'); g.restore();
    if (ex === 'susto') { for (const k of [-1, 1]) { g.fillStyle = CK_.skin; g.fill(P([[k * 6, -10], [k * 34, -34], [k * 68, -14], [k * 66, 34], [k * 36, 40], [k * 10, 32]])); const q = new Path2D(); q.ellipse(k * 37, 11, 26, 20, 0, 0, 7); g.fillStyle = '#fffaf3'; g.fill(q); ln(q, 'rgba(110,55,45,.7)', 3); ln(P([[k * 10, 14], [k * 20, -8], [k * 40, -12], [k * 58, -4], [k * 66, 8]], false), INK, 7); g.fillStyle = '#7a4a22'; g.beginPath(); g.arc(k * 37, 10, 10, 0, 7); g.fill(); g.fillStyle = '#120c14'; g.beginPath(); g.arc(k * 37, 10, 5, 0, 7); g.fill(); ln(P([[k * 12, -30], [k * 38, -44], [k * 66, -34]], false), CK_.haird, 9); } g.fillStyle = CK_.skin; g.fillRect(-26, 70, 52, 22); const m = P([[-13, 76], [0, 71], [13, 76], [11, 98], [-11, 98]]); g.fillStyle = '#5a1c1e'; g.fill(m); ln(m, INK, 4.5); }
    if (o.lenco !== false) { sh(P([[-104, -18, 1], [-110, -84], [-64, -158], [0, -178], [64, -158], [110, -84], [104, -18, 1], [60, -52], [0, -62], [-60, -52]]), GORRO[0], GORRO[1], 5.5, 14, -12); sh(P([[-112, -10, 1], [-114, -52, 1], [0, -88], [114, -52, 1], [112, -10, 1], [0, -44]]), GORRO[1], '#2c4046', 5, 6, -6); }
  } finally { Object.assign(CK_, old); g.restore(); }
}
function aEspadaB(cor = ['#4a3427', '#2b1d15']) { sh(limb([14, 0], [300, 0], 11.5, 9), cor[0], cor[1], 4, 3, -5); ln(P([[60, -9], [60, 9]], false), '#a5342c', 7); punho(); }   // espada na bainha: origem = guarda
function aMascara(x, y, s = 1, r = 0) { g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s); sh(P([[-40, -26, 1], [-10, -34], [24, -44, 1], [44, -26, 1], [34, -18], [38, -4], [28, 14], [8, 22], [-24, 14], [-42, -6]]), CK_.ferro, CK_.ferrod, 4.5, 7, -7); ln(P([[4, 4], [18, -6], [36, -6]], false), '#15131a', 5); ln(P([[-16, -22], [2, -16], [14, -22]], false), '#77727f', 4); ln(P([[-40, -18], [-62, -4], [-58, 12]], false), CK_.cord, 5); g.restore(); }

// ================= barranco: tarde (0), noite clara (1), amanhecer (2) =================
const A_CEU = [['#86b6cf', '#e3dcc2', '#f7c98a'], ['#2c5c9e', '#5c93c9', '#a4c6da'], ['#93bcd6', '#f5dccb', '#fdeac4']];
function aBarranco(c, v, luz, fogo = 1, o = {}) {
  g.fillStyle = grad(0, 1250, A_CEU[luz].map((q, i) => [[0, .55, 1][i], q])); g.fillRect(0, 0, 1080, 1920);
  if (luz === 1) { for (let i = 0; i < 46; i++) { g.fillStyle = `rgba(255,255,255,${.35 + .5 * hash(i + 3) * (.7 + .3 * Math.sin(v * 3 + i))})`; g.beginPath(); g.arc(hash(i) * 1080, hash(i + 60) * 760, 2 + 3 * hash(i + 9), 0, 7); g.fill(); } g.fillStyle = 'rgba(255,250,225,.18)'; g.beginPath(); g.arc(840, 330, 130, 0, 7); g.fill(); g.fillStyle = '#fff8e0'; g.beginPath(); g.arc(840, 330, 78, 0, 7); g.fill(); g.fillStyle = '#eadfbd'; for (const [x, y, r] of [[820, 310, 14], [862, 350, 19], [858, 300, 9]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } } else { nuvem(120 + v * 4, 260, 1.2, .6); nuvem(680 + v * 3, 380, .9, .5); }
  const N = luz === 1; inCam(c, .16, () => serra(-160, 250, 1.2, N ? '#6d92b8' : '#a3bcb8', N ? '#8fb0c4' : '#e8dcbc')); inCam(c, .3, () => serra(-70, 200, 4.1, N ? '#4f7596' : '#bd8d5c', N ? '#7393a0' : '#e6cc9a'));
  inCam(c, .5, () => { serra(-10, 90, 2.2, '#a9935a', '#cdb274'); for (const [x, s, k] of [[-120, 1.9, 1], [330, 2.3, 2], [760, 2, 0]]) bordoArv(x, 6, s, k); });
  inCam(c, 1, () => {
    g.fillStyle = grad(-20, 720, [[0, '#cfa471'], [.25, '#b3855a'], [1, '#7c5533']]); g.beginPath(); g.moveTo(-1900, -14); for (let x = -1900; x <= 1900; x += 80) g.lineTo(x, -12 + Math.sin(x * .011) * 5); g.lineTo(1900, 1300); g.lineTo(-1900, 1300); g.fill();
    sh(P([[-1500, 30, 1], [-1500, -1300, 1], [-820, -1180], [-700, -960], [-640, -900], [-600, -640], [-520, -560], [-496, -300], [-420, -210], [-396, -60], [-330, 26, 1]]), '#a49c92', '#6d6764', 6, 46, -16); for (const q of [[[-760, -940], [-700, -760], [-720, -620]], [[-640, -620], [-590, -480], [-610, -330]], [[-820, -520], [-760, -360], [-780, -180]], [[-560, -280], [-520, -170], [-530, -60]]]) ln(P(q, false), 'rgba(50,44,48,.45)', 6); for (const [x, y, w] of [[-640, -905, 90], [-520, -566, 60], [-446, -238, 50]]) { g.fillStyle = '#7f8f55'; g.beginPath(); g.ellipse(x, y, w, 15, .3, 0, 7); g.fill(); }
    for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(100,64,34,.28)'; g.beginPath(); g.ellipse(-1000 + i * 52 + hash(i) * 40, 30 + hash(i + 5) * 420, 26 + hash(i + 8) * 30, 5, 0, 0, 7); g.fill(); } for (let i = 0; i < 26; i++) folha(-700 + hash(i + 70) * 1500, 12 + hash(i + 170) * 190, 12 + hash(i) * 7, i * 1.7, ['#c4472c', '#dd6a30', '#ee9440'][i % 3]);
    if (!o.semFogo) aFogueira(30, fogo, v, luz);
  });
}
function aFogueira(x, k, v, luz = 1) {        // k 0 = apagada (só fumaça reta), 1 = grande
  g.save(); g.translate(x, 0); for (const a of [-92, -58, 62, 96]) sh(P([[a - 26, 12], [a - 22, -12], [a, -22], [a + 22, -12], [a + 26, 12], [a, 16]]), '#8f8a86', '#5e5a5a', 4, 6, -5);
  for (const [a, b, r] of [[-64, 56, -.14], [-56, 66, .16]]) { g.save(); g.rotate(r); sh(limb([a, -10], [b, -10], 13, 11), k > .05 ? '#4c3226' : '#3a322e', '#241813', 4, 4, -5); g.restore(); }
  if (k > .03) { if (luz === 1) { const q = g.createRadialGradient(0, -90, 10, 0, -90, 520 * k); q.addColorStop(0, 'rgba(255,190,90,.55)'); q.addColorStop(1, 'rgba(255,150,60,0)'); g.fillStyle = q; g.beginPath(); g.arc(0, -90, 520 * k, 0, 7); g.fill(); } for (const [w, h, col, s] of [[74, 230, '#e8602a', 0], [52, 170, '#f79a34', 2], [30, 104, '#ffe08a', 4]]) for (const j of [-1, 0, 1]) { const H = h * k * (j ? .66 : 1) * (.86 + .16 * Math.sin(v * 11 + s + j * 2)), X = j * w * .62, W = w * (j ? .5 : .74), t = Math.sin(v * 8 + j * 2 + s) * 14; g.fillStyle = col; g.fill(P([[X - W, -4], [X - W * .8, -H * .42], [X + t * .5 - 6, -H * .72], [X + t, -H, 1], [X + W * .5, -H * .55], [X + W, -H * .3], [X + W * .9, -4], [X, 4]])); } for (let i = 0; i < 8; i++) { const q = (hash(i) + v * (.4 + .3 * hash(i + 4))) % 1; g.fillStyle = `rgba(255,${170 + 60 * hash(i)},80,${1 - q})`; g.beginPath(); g.arc((hash(i + 8) - .5) * 130 + Math.sin(v * 3 + i) * 16, -120 * k - q * 420, 4.5, 0, 7); g.fill(); } }
  else for (let i = 0; i < 12; i++) { const q = (i / 12 + v * .09) % 1; g.fillStyle = `rgba(235,232,228,${.42 * (1 - q)})`; g.beginPath(); g.arc(Math.sin(q * 5 + v * .6) * 7, -20 - q * 900, 12 + 26 * q, 0, 7); g.fill(); }
  g.restore();
}
function aPanela(x, v, vap = 1) { for (const [a, b] of [[-104, 6], [104, -6]]) { ln(P([[x + a, 0], [x + b, -300]], false), INK, 15); ln(P([[x + a, 0], [x + b, -300]], false), '#6b4a34', 9); } ln(P([[x, -292], [x, -232]], false), '#3b3a40', 6); sh(P([[x - 56, -232, 1], [x + 56, -232, 1], [x + 50, -176], [x + 22, -158], [x - 22, -158], [x - 50, -176]]), '#4a4752', '#25232b', 4.5, 8, -6); ln(P([[x - 60, -232], [x + 60, -232]], false), '#77727f', 7); if (vap) for (let i = 0; i < 3; i++) { const q = []; for (let j = 0; j < 6; j++) q.push([x - 24 + i * 24 + Math.sin(v * 3 + j * .9 + i * 2) * (4 + j * 2), -246 - j * 20]); ln(P(q, false), 'rgba(255,255,255,.55)', 8); } }
// tom da hora por cima de tudo (inclusive das pessoas); fx = x da fogueira na tela
function aTom(luz, fogo = 0, fx = 540, fy = 1090) {
  g.save(); if (luz === 1) { g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgba(96,120,200,.55)'; g.fillRect(0, 0, 1080, 1920); if (fogo > 0) { g.globalCompositeOperation = 'soft-light'; const q = g.createRadialGradient(fx, fy, 20, fx, fy, 760); q.addColorStop(0, `rgba(255,200,110,${.95 * fogo})`); q.addColorStop(1, 'rgba(255,170,80,0)'); g.fillStyle = q; g.fillRect(0, 0, 1080, 1920); } }
  else { g.globalCompositeOperation = 'soft-light'; g.fillStyle = luz ? 'rgba(255,214,190,.35)' : 'rgba(255,196,120,.3)'; g.fillRect(0, 0, 1080, 1920); } g.restore();
}
function aTumulo(x, o = {}) {                 // monte, pedras e estaca; o.armadura pendura a couraça na estaca; o.neve
  g.save(); g.translate(x, 0); sh(P([[-9, 0, 1], [-10, -430, 1], [0, -446, 1], [10, -430, 1], [9, 0, 1]]), '#8a5c3a', '#5b3b25', 4.5, 5, 0); if (o.armadura) sh(P([[-120, -392, 1], [120, -392, 1], [120, -374, 1], [-120, -374, 1]]), '#8a5c3a', '#5b3b25', 4, 0, -5); if (o.armadura) { g.save(); g.translate(0, -290); costasK(0, 0, .78, 0, 0, true); g.restore(); }
  sh(P([[-190, 14, 1], [-150, -34], [-70, -74], [10, -84], [90, -66], [160, -28], [196, 14, 1]]), o.neve ? '#ffffff' : '#9a6c46', o.neve ? '#c3d6e6' : '#6b4729', 5, 16, -10); for (let i = 0; i < 9; i++) { const a = -190 + i * 48, s = .8 + hash(i + 2) * .5; sh(P([[a - 30 * s, 24], [a - 26 * s, -6 * s], [a, -26 * s], [a + 26 * s, -8 * s], [a + 30 * s, 24], [a, 30]]), '#a39d97', '#6d6766', 4, 6, -6); } g.restore();
}

// ================= o inverno =================
function aNeve(c, v, o = {}) {                // igual à neve(), com opções: pinho, armadura, degelo 0 a 1, mais (atrás do pinheiro)
  const d = o.degelo || 0; g.fillStyle = grad(0, 1300, d ? [[0, '#7fbfe0'], [.55, '#d3ecee'], [1, '#fdf3d6']] : [[0, '#9dbdd4'], [.55, '#d5e4ec'], [1, '#f3f1ea']]); g.fillRect(0, 0, 1080, 1920); if (d) { g.fillStyle = 'rgba(255,248,214,.55)'; g.beginPath(); g.arc(850, 260, 150, 0, 7); g.fill(); g.fillStyle = '#fffbe6'; g.beginPath(); g.arc(850, 260, 84, 0, 7); g.fill(); } nuvem(80, 250, 1.2, .5); nuvem(640, 160, 1.1, .45);
  inCam(c, .16, () => serra(-150, 260, 1.2, d ? '#a9cbd6' : '#b9cfdf', '#e9f0f3')); inCam(c, .3, () => serra(-60, 210, 4.1, d ? '#8fb9b4' : '#9bb8cc', '#e1ebf0'));
  inCam(c, .48, () => { serra(0, 120, 2.2, '#dfe9ef', '#eef3f5'); for (let i = 0; i < 40; i++) { const x = -1000 + i * 52 + hash(i) * 30, h = 90 + hash(i + 40) * 90, y = 10 - hash(i + 9) * 40; g.fillStyle = d ? '#5f9080' : '#6f93a0'; g.beginPath(); g.moveTo(x - h * .26, y); g.lineTo(x, y - h); g.lineTo(x + h * .26, y); g.fill(); if (!d || i % 3 === 0) { g.fillStyle = '#eef5f8'; g.beginPath(); g.moveTo(x - h * .13, y - h * .55); g.lineTo(x, y - h); g.lineTo(x + h * .15, y - h * .5); g.lineTo(x, y - h * .62); g.fill(); } } });
  if (o.fundo) o.fundo();
  inCam(c, 1, () => { g.fillStyle = grad(-40, 700, [[0, '#ffffff'], [.3, '#e3edf3'], [1, '#b4cad9']]); g.beginPath(); g.moveTo(-1500, -26); for (let x = -1500; x <= 1500; x += 60) g.lineTo(x, -16 + Math.sin(x * .009) * 9); g.lineTo(1500, 1200); g.lineTo(-1500, 1200); g.fill();
    if (!o.liso) for (let i = 0; i < 26; i++) { const x = -150 + hash(i) * 520, y = 8 + hash(i + 50) * 70; g.fillStyle = 'rgba(120,150,175,.38)'; g.beginPath(); g.ellipse(x, y, 24 + hash(i + 9) * 12, 7, .1, 0, 7); g.fill(); }
    if (d) { for (let i = 0; i < 15; i++) { const x = -760 + i * 108 + hash(i) * 60, y = 30 + hash(i + 20) * 330, w = 90 + hash(i + 7) * 120; g.fillStyle = '#8a6240'; g.beginPath(); g.ellipse(x, y, w, 13 + y * .07, 0, 0, 7); g.fill(); g.fillStyle = '#a57a50'; g.beginPath(); g.ellipse(x - 10, y - 3, w * .8, 9 + y * .05, 0, 0, 7); g.fill(); if (i % 3 === 0) { g.fillStyle = '#9ccbd8'; g.beginPath(); g.ellipse(x + 20, y + 2, w * .5, 7 + y * .02, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.ellipse(x + 8, y, w * .2, 2.5, 0, 0, 7); g.fill(); } } g.fillStyle = '#7d5738'; g.beginPath(); g.ellipse(-30, 16, 330, 24, 0, 0, 7); g.fill(); g.fillStyle = '#96683f'; g.beginPath(); g.ellipse(-34, 11, 300, 16, 0, 0, 7); g.fill(); }
    if (o.pinho !== false) pinheiro(v, !d, o.armadura !== false, o.treme || 0); });
}
function aGota(v, x, n = 7) { for (let i = 0; i < n; i++) { const q = (hash(i + 3) + v * .8) % 1; g.fillStyle = '#e7f7ff'; g.beginPath(); g.ellipse(x + (hash(i) - .5) * 420, -640 + 640 * q * q, 4, 9, 0, 0, 7); g.fill(); } }
function aGalho() { sh(P([[-74, -12, 1], [-70, -15], [40, -15], [150, -19], [290, -21], [306, -8, 1], [298, 4], [308, 18, 1], [180, 18], [30, 14], [-74, 13, 1]]), '#7b5a41', '#4d3425', 4.5, 0, -8); sh(P([[120, -18, 1], [134, -46], [148, -52, 1], [152, -40], [148, -18, 1]]), '#7b5a41', '#4d3425', 4, 3, -3); for (const [a, b] of [[60, 112], [170, 236], [250, 288]]) ln(P([[a, -2], [(a + b) / 2, 4], [b, -1]], false), '#4d3425', 4); sh(P([[-52, -16, 1], [4, -16, 1], [4, 15, 1], [-52, 14, 1]]), '#cfc4ae', '#9d907a', 3.4, 0, -4); }
const aBambu = () => { toco(); cabo(); };
const aEspetado = (x, fn, r = PI / 2 - .12, y = 26, comp = 190) => { g.save(); g.translate(x, y); g.rotate(r); g.save(); g.beginPath(); g.rect(-900, -200, 890, 400); g.clip(); g.translate(-comp + 40, 0); fn(); g.restore(); g.restore(); g.fillStyle = '#eef4f8'; g.beginPath(); g.ellipse(x, y - 8, 34, 11, 0, 0, 7); g.fill(); };
// tora na corda: pivô no galho, a = ângulo (0 = parada, positivo vai para a direita)
const TORA = { x: -150, y: -1130, L: 700, m: 150 };
const aToraP = (a, dx = 0) => [TORA.x + Math.sin(a) * TORA.L + dx * Math.cos(a), TORA.y + Math.cos(a) * TORA.L - dx * Math.sin(a)];
function aTora(a, neve = 1) {
  ln(P([[-900, -1210], [-420, -1160], [TORA.x + 120, TORA.y - 26]], false), INK, 74); ln(P([[-900, -1210], [-420, -1160], [TORA.x + 120, TORA.y - 26]], false), '#6b4a3a', 62); if (neve) ln(P([[-900, -1244], [-420, -1194], [TORA.x + 110, TORA.y - 58]], false), '#fff', 20);
  sh(P([[TORA.x - 20, TORA.y - 62, 1], [TORA.x + 20, TORA.y - 60, 1], [TORA.x + 20, TORA.y + 12, 1], [TORA.x - 20, TORA.y + 10, 1]]), '#cdb383', '#93794c', 4, 5, 0);
  g.save(); g.translate(TORA.x, TORA.y); g.rotate(-a); for (const k of [-96, 96]) { ln(P([[0, 0], [k, TORA.L - 30]], false), INK, 12); ln(P([[0, 0], [k, TORA.L - 30]], false), '#cdb383', 7); }
  g.translate(0, TORA.L); sh(P([[-TORA.m, -44, 1], [TORA.m, -44, 1], [TORA.m, 44, 1], [-TORA.m, 44, 1]]), '#7a5644', '#4b3126', 5.5, 0, -16); for (const y of [-20, 4, 24]) ln(P([[-120, y], [-30, y + 4], [90, y - 2]], false), 'rgba(50,30,22,.6)', 4.5); for (const [x, w] of [[TORA.m, 16], [-TORA.m, 16]]) { const q = new Path2D(); q.ellipse(x, 0, w, 44, 0, 0, 7); sh(q, '#d9b27c', '#a87f4e', 5, 3, -5); const p = new Path2D(); p.ellipse(x, 0, w * .5, 22, 0, 0, 7); ln(p, '#a87f4e', 3.5); }
  for (const k of [-96, 96]) { ln(P([[k, -50], [k, 50]], false), INK, 20); ln(P([[k, -48], [k, 48]], false), '#cdb383', 13); } if (neve) sh(P([[-140, -42, 1], [-120, -56], [-40, -60], [50, -56], [130, -58], [142, -42, 1]]), '#fff', '#c3d6e6', 3.6, 3, -3); g.restore();
}
const aLonge = (c, v, x = -470, arm = true) => () => inCam(c, .62, () => em(x, () => { g.translate(-PINHO * 1, 0); pinheiro(v, true, arm); }, -8, .5));   // o pinheiro com a espada, atrás
function aVentania(t, n = 120) { for (let i = 0; i < n; i++) { const q = hash(i + 11), x = 1200 - ((t * (900 + q * 700) + hash(i + 400) * 1400) % 1400), y = ((hash(i + 200) * 2100 + t * (180 + q * 120)) % 2100) - 90, L = 26 + q * 60; g.strokeStyle = `rgba(255,255,255,${.45 + q * .5})`; g.lineWidth = 5 + q * 7; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + L, y - L * .16); g.stroke(); } g.fillStyle = 'rgba(240,247,252,.2)'; g.fillRect(0, 0, 1080, 1920); }

// ================= trilha e ladeira: o chão desce m por pixel para a direita =================
const aInc = (p, m, dir) => ({ ...p, fy: (p.fy || 0) - m * p.f * dir, by: (p.by || 0) - m * p.b * dir });
const aNo = (x, m, fn) => em(x, fn, m * x);
function aPinhoL(x, y, s) { em(x, () => { sh(P([[-30, 16, 1], [-20, -200, 1], [20, -200, 1], [30, 16, 1]]), '#6b4a3a', '#432b22', 5, 9, 0); [[-190, 200, 150, 3], [-310, 165, 140, 8], [-430, 120, 130, 12], [-540, 74, 110, 21]].forEach(([dy, w, h, k]) => galhoPinho(0, dy, w, h, k, true)); }, y, s); }
function aTrilha(c, v, m, o = {}) {           // o.vila mostra os telhados e a fumaça embaixo, à direita; o.pegadas = até onde vão as pegadas (x)
  g.fillStyle = grad(0, 1300, [[0, '#9dbdd4'], [.55, '#d5e4ec'], [1, '#f3f1ea']]); g.fillRect(0, 0, 1080, 1920); nuvem(80, 250, 1.2, .5); nuvem(640, 160, 1.1, .45); inCam(c, .16, () => serra(-120, 260, 1.2, '#b9cfdf', '#e9f0f3')); inCam(c, .3, () => serra(-10, 210, 4.1, '#9bb8cc', '#e1ebf0'));
  inCam(c, .4, () => { serra(60, 90, 2.2, '#dfe9ef', '#eef3f5'); if (o.vila) for (const [x, s] of [[215, .1], [300, .12], [390, .1]]) { em(x, () => casa(0, 0, 1), 90, s); for (let i = 0; i < 9; i++) { const q = (i / 9 + v * .07 + x * .01) % 1; g.fillStyle = `rgba(250,250,252,${.75 * (1 - q)})`; g.beginPath(); g.arc(x + 10 + q * 50 + Math.sin(q * 6 + v) * 6, 90 - 1000 * s - q * 260, 6 + 20 * q, 0, 7); g.fill(); } } });
  inCam(c, .8, () => { for (const [x, s] of o.arv || [[-820, 1.15], [-560, .95], [-230, 1.05], [900, 1.1], [1150, 1]]) aPinhoL(x, m * x - 30, s); });
  inCam(c, 1, () => { const Y = x => m * x - 14 + Math.sin(x * .009) * 7; g.fillStyle = grad(-240, 760, [[0, '#ffffff'], [.35, '#e6eff4'], [1, '#b4cad9']]); g.beginPath(); g.moveTo(-1700, 1900); for (let x = -1700; x <= 1700; x += 50) g.lineTo(x, Y(x)); g.lineTo(1700, 1900); g.fill();
    g.fillStyle = 'rgba(165,192,212,.5)'; g.beginPath(); for (let x = -1700; x <= 1700; x += 50) g.lineTo(x, m * x + 4); for (let x = 1700; x >= -1700; x -= 50) g.lineTo(x, m * x + 78 + 14 * Math.sin(x * .013)); g.fill();
    if (o.pegadas !== undefined) for (let i = 0; i < 40; i++) { const x = -1500 + i * 66; if (x > o.pegadas) break; aPegada(x, m * x + 22 + (i % 2) * 22, 1, m); } if (o.mais) o.mais(); });
}
function aPegada(x, y, s = 1, m = 0) { g.save(); g.translate(x, y); g.rotate(Math.atan(m)); g.fillStyle = 'rgba(84,118,150,.62)'; g.beginPath(); g.ellipse(0, 0, 25 * s, 7 * s, 0, 0, 7); g.fill(); g.restore(); }
function aPedra(x, y, w = 150, h = 112) { sh(P([[x - w, y + 26, 1], [x - w * .98, y - h * .55], [x - w * .7, y - h, 1], [x + w * .72, y - h * 1.02, 1], [x + w, y - h * .5], [x + w * 1.02, y + 26, 1]]), '#a5a3a6', '#6e6c74', 5.5, 18, -12); ln(P([[x - w * .5, y - h * .7], [x - w * .3, y - h * .3], [x - w * .42, y + 6]], false), 'rgba(50,48,58,.45)', 5); ln(P([[x + w * .4, y - h * .8], [x + w * .56, y - h * .4]], false), 'rgba(50,48,58,.45)', 5); sh(P([[x - w * 1.14, y + 34, 1], [x - w * .8, y + 6], [x, y + 16], [x + w * .8, y + 4], [x + w * 1.16, y + 34, 1]]), '#fff', '#c3d6e6', 4, 4, -5); }
function aTigela(k = 1, vapor = 0, v = 0) { tigela(k, vapor, v); ln(P([[-36, -20], [0, -15], [36, -20]], false), LENCO[1], 9); ln(P([[-36, -20], [0, -15], [36, -20]], false), LENCO[0], 5.5); for (const s of [[[10, -16], [2, -30], [20, -32], [12, -16]], [[12, -16], [26, -28], [36, -18], [14, -14]]]) ln(P(s, false), LENCO[0], 5); ln(P([[11, -15], [6, 0], [10, 8]], false), LENCO[0], 5); ln(P([[13, -15], [20, -2], [18, 6]], false), LENCO[0], 5); }

// ================= o pinheiro que tomba =================
// q = ângulo em rad (0 em pé, 1.5 no chão, para a esquerda); a espada fica no mundo, o tronco vai embora dela
const PIV = [PINHO - 56, 6];
const aNoTronco = (q, fn) => { g.save(); g.translate(...PIV); g.rotate(-q); g.translate(-PIV[0], -PIV[1]); fn(); g.restore(); };
function aPinhoCai(v, q, espada = true, neve_ = false) {
  if (q > .01) { g.fillStyle = '#4e3322'; g.beginPath(); g.ellipse(PINHO + 6, 10, 118 * Math.min(1, q * 6 + .3), 16, 0, 0, 7); g.fill(); }
  g.save(); g.beginPath(); g.rect(-4000, -4000, 8000, 4014); g.clip(); aNoTronco(q, () => {   // torrão com as raízes: só aparece o que saiu do chão
    const x = PINHO; sh(P([[x - 96, 4, 1], [x - 110, 60], [x - 60, 128], [x, 150], [x + 74, 124], [x + 122, 56], [x + 108, 2, 1], [x, -14]]), '#7c5638', '#4c3222', 5, 14, -9); for (const [a, b, d] of [[60, 60, 150], [100, 40, 176], [20, 110, 40], [-50, 100, -70], [84, 90, 128]]) { const l = P([[x + a, b], [x + (a + d) / 2, b + 40], [x + d, b + 62]], false); ln(l, INK, 21); ln(l, '#6b4a3a', 13); } }); g.restore();
  if (espada) { g.save(); const p = new Path2D(), T = new DOMMatrix().translate(...PIV).rotate(-q / RAD).translate(-PIV[0], -PIV[1]), R = new Path2D(); R.rect(PINHO + 38, -3000, 5000, 6000); p.addPath(R, T); g.clip(p); espadaSo(); g.restore(); }
  const e = ESPADA_PINHO; ESPADA_PINHO = false; aNoTronco(q, () => { pinheiro(v, neve_, false); const w = clamp(q * 2.4) * 58 + 7; g.fillStyle = '#24140e'; const f = P([[PINHO + 48, -262 - w * .5, 1], [PINHO + 48, -214 + w * .5, 1], [PINHO - 4 - w * .5, -232, 1]]); if (q < .02) ln(P([[PINHO + 42, -250], [PINHO + 36, -222], [PINHO + 44, -196]], false), '#24140e', 7); else { g.fill(f); ln(f, INK, 4.5); ln(P([[PINHO + 44, -246], [PINHO + 14, -236]], false), '#d9a36c', 6); ln(P([[PINHO - 6 - w * .5, -232], [PINHO - 24, -300], [PINHO - 14, -352]], false), '#24140e', 6); } }); ESPADA_PINHO = e;
}
function espadaSo() { g.save(); g.translate(...ESP_G); g.rotate(ESP_R); espadaAco(); g.restore(); }
// lembrança: tira cor e clareia as bordas
function aLembra(a = 1) { g.save(); g.globalAlpha = a; g.globalCompositeOperation = 'saturation'; g.fillStyle = 'rgba(128,128,128,.62)'; g.fillRect(0, 0, 1080, 1920); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(255,226,170,.55)'; g.fillRect(0, 0, 1080, 1920); g.globalCompositeOperation = 'source-over'; const q = g.createRadialGradient(540, 900, 520, 540, 900, 1180); q.addColorStop(0, 'rgba(255,246,224,0)'); q.addColorStop(1, 'rgba(255,246,224,.6)'); g.fillStyle = q; g.fillRect(0, 0, 1080, 1920); g.restore(); }
function aDia(n, k = 1, y = 250) { if (k <= 0) return; g.save(); g.translate(540, y); g.scale(k, k); g.fillStyle = 'rgba(27,20,32,.82)'; g.beginPath(); g.roundRect(-430, -84, 860, 132, 20); g.fill(); txt(`DIA ${n} DE 120`, 0, 14, 78, '#ffd257', 'center', 10); g.restore(); }
const aBafo = (x, y, u, dir = -1) => { const b = (u % 1.2) / .9; if (b < 1) for (let i = 0; i < 5; i++) { g.fillStyle = `rgba(255,255,255,${.65 * (1 - b)})`; g.beginPath(); g.arc(x + dir * (i * 13 + 44 * b), y - 12 * b - i * 4, 9 + i * 3 + 13 * b, 0, 7); g.fill(); } };
const aPoeira = (x, y, a, dur, cor = '255,255,255', n = 16, W = 300) => { if (a <= 0 || a >= dur) return; const k = a / dur; for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${cor},${(1 - k) * .9})`; g.beginPath(); g.arc(x + (hash(i) - .5) * 2 * W * eout(k), y - 14 - 90 * hash(i + 4) * Math.sin(PI * k), (11 + 16 * hash(i + 7)) * Math.min(1, .15 + k * 7), 0, 7); g.fill(); } };
const aTreme = (c, a, dur, f) => { if (a >= 0 && a < dur) { const s = f * (1 - a / dur) ** 2, q = Math.floor(a * 24); c.sx = (c.sx || 0) + (hash(q + 3) - .5) * s; c.sy = (c.sy || 0) + (hash(q + 12) - .5) * s; } return c; };

// busto do Kaito do inverno (sem armadura), de frente. o.lagrima 0 a 1
function aRostoT(x, y, s, ex, o = {}) {
  g.save(); g.translate(x, y); g.scale(s, s); for (const k of [-1, 1]) bracoF(k, [k * 158, 620], CK_, { S: [k * 134, 232], e: 40, dobra: -1 }); sh(P([[-150, 1300, 1], [-152, 260], [-126, 198], [-54, 152], [54, 152], [126, 198], [152, 260], [150, 1300, 1]]), CK_.pano, CK_.panod, 5, 14, -8); ln(P([[-46, 160], [0, 232], [46, 160]], false), CK_.panod, 9); ln(P([[0, 232], [18, 430], [6, 900]], false), CK_.panod, 7);
  g.save(); const cl = new Path2D(); cl.rect(-300, -300, 600, 448); cl.rect(-46, 90, 92, 132); g.clip(cl); rostoK(0, 0, 1, 1, ex); g.restore();
  if (o.lagrima > 0) for (const k of [-1, 1]) { const a = clamp(o.lagrima * 1.3 - (k > 0 ? .3 : 0)); g.fillStyle = `rgba(200,232,248,${.85 * Math.min(1, o.lagrima * 2)})`; g.beginPath(); g.ellipse(k * 36, 22, 20, 5, 0, 0, 7); g.fill(); if (a > .25) sh(P([[k * 44, 26 + 64 * a, 1], [k * 44 + 8, 42 + 64 * a], [k * 44, 51 + 64 * a], [k * 44 - 8, 42 + 64 * a]]), '#d8f0fa', '#92c4dc', 3, 2, -2); }
  g.restore();
}
const MAO_F = () => ({ ...CK_, skin: CK_.faixa, skd: CK_.faixad });   // mão enfaixada para maoF
function aMeiaMascara() { const c = CK_; sh(P([[-80, 26, 1], [-40, 42], [-12, 24], [0, 20, 1], [12, 24], [40, 42], [80, 26, 1], [72, 74], [38, 120], [0, 136], [-38, 120], [-72, 74]]), c.ferro, c.ferrod, 5.5, 10, -8); sh(P([[-13, 26], [0, 18], [13, 26], [19, 58, 1], [0, 66], [-19, 58, 1]]), '#5c5865', c.ferrod, 4, 4, -5); g.fillStyle = '#15131a'; g.fill(P([[-40, 96, 1], [-20, 80], [0, 77], [20, 80], [40, 96, 1], [18, 89], [0, 87], [-18, 89]])); ln(P([[-20, 106], [0, 101], [20, 106]], false), '#77727f', 4); for (const k of [-1, 1]) { ln(P([[k * 26, 56], [k * 48, 66], [k * 56, 92]], false), '#77727f', 5); ln(P([[k * 78, 34], [k * 96, 24]], false), c.cord, 6); } }
function aPeitoral() { sh(P([[-184, 230, 1], [184, 230, 1], [196, 1400, 1], [-196, 1400, 1]]), CK_.arm, CK_.armd, 5, 14, -8); for (let i = 0; i < 9; i++) { ln(P([[-190, 292 + i * 62], [0, 300 + i * 62], [190, 292 + i * 62]], false), 'rgba(35,6,10,.65)', 5); for (let j = -6; j <= 6; j++) ln(P([[j * 26 - 4, 286 + i * 62], [j * 26 + 4, 300 + i * 62]], false), CK_.cord, 4); } }
const BAINHA2 = ['#26222c', '#121016'];
// lança solta no mundo: ponto da mão de perto (d = 0), ângulo em graus
const aLanca = (x, y, a) => { g.save(); g.translate(x, y); g.rotate(a * RAD); lanca(); g.restore(); };
const aNaLanca = (L, d) => [L.x + Math.cos(L.sw * RAD) * d, L.gy + Math.sin(L.sw * RAD) * d];
// mãos enfaixadas nas peças que desenham o braço de frente com a pele (costasK)
function aFaixas(fn) { const o = bracoF; bracoF = (k, M, c, q) => o(k, M, c === CK_ ? MAO_F() : c, q); try { fn(); } finally { bracoF = o; } }

// ================= Parte 2 v4: só o treino =================
// Kaito com a bainha na cintura: vazia (aKb) ou com a espada de aço na mão (aKe)
const aKb = (p, k, dir, v, o = {}) => aK(p, k, dir, v, { cintura: true, semCabo: true, ...o });
const aKe = (p, k, dir, v, o = {}) => aKb(p, k, dir, v, { arma: 'aco', armaFn: () => espadaAco(), ...o });
const aLam = (p, k, X, dir, d) => aMundo(lamP(aCorpo(p, k), d), X, dir);           // ponto da lâmina no mundo
// ajusta as mãos (e o corpo, se o braço não chega) até o ponto d da lâmina cair no alvo; os pés não saem do lugar
function aMira(p, k, X, dir, alvo, d) {
  const q = { ...POSE, ...p }; let m; for (let i = 0; i < 24; i++) { m = aLam(q, k, X, dir, d); q.gx += dir * (alvo[0] - m[0]); q.gy += alvo[1] - m[1]; const h = Math.hypot(q.gx, q.gy); if (h > 200) { const e = q.gx * (1 - 200 / h); q.gx -= e; q.gy *= 200 / h; q.x += e; q.f -= e; q.b -= e; } }
  m = aLam(q, k, X, dir, d); const r = Math.hypot(m[0] - alvo[0], m[1] - alvo[1]); if (r > 8) console.error('aMira longe ' + r.toFixed(0) + ' alvo ' + alvo); return q;
}
// trilha com os pés dados em F e B (posição no chão, não relativa ao corpo)
const aTri = rows => { let x = 0, F = 40, B = -45; return trilha(rows.map(([t, d]) => { const q = { ...d }; if ('x' in d) x = d.x; if ('f' in d && !('F' in d)) F = x + d.f; else if ('F' in d) F = d.F; if ('b' in d && !('B' in d)) B = x + d.b; else if ('B' in d) B = d.B; delete q.F; delete q.B; q.f = F - x; q.b = B - x; return [t, q]; })); };
// rastro branco da lâmina entre t0 e t1; some em .1 s
function aRastro(K, k, X, dir, u, t0, t1, d0 = 150, d1 = 306, a = .75) {
  if (u <= t0 || u > t1 + .1) return; const n = 16, dt = .0085, e = Math.min(u, t1), s = 1 - tl(u, t1, t1 + .1); for (let j = 0; j < n; j++) { const A = e - j * dt, B = A - dt; if (B < t0) break; const p = K(A), q = K(B); g.fillStyle = `rgba(255,255,255,${a * s * (1 - j / n)})`; g.beginPath(); g.moveTo(...aLam(p, k, X, dir, d1)); g.lineTo(...aLam(q, k, X, dir, d1)); g.lineTo(...aLam(q, k, X, dir, d0)); g.lineTo(...aLam(p, k, X, dir, d0)); g.fill(); }
}
// corte vazio da lâmina no tronco do pinheiro
function aCorteP() { sh(P([[PINHO + 45, -262, 1], [PINHO + 24, -228], [PINHO + 45, -192, 1], [PINHO + 53, -226]]), '#24140e', '#140a07', 3.5); ln(P([[PINHO + 40, -246], [PINHO + 31, -228], [PINHO + 39, -208]], false), '#c99561', 4); }
// a espada saindo do pinheiro: e = quanto já veio na direção do cabo
const E_FORA = 172, aEsp = e => [ESP_G[0] - Math.cos(ESP_R) * e, ESP_G[1] - Math.sin(ESP_R) * e];
function aEspadaSai(e, treme = 0) { g.save(); g.beginPath(); g.rect(PINHO + 42, -1200, 3000, 1300); g.clip(); g.translate(...aEsp(e)); g.rotate(ESP_R + treme); espadaAco(); g.restore(); }
// tora deitada, sem corda. Origem no centro
function aLogH(m = TORA.m, neve = 1) {
  sh(P([[-m, -44, 1], [m, -44, 1], [m, 44, 1], [-m, 44, 1]]), '#7a5644', '#4b3126', 5.5, 0, -16); for (const y of [-20, 4, 24]) ln(P([[-m * .8, y], [-m * .2, y + 4], [m * .6, y - 2]], false), 'rgba(50,30,22,.6)', 4.5);
  for (const s of [1, -1]) { const q = new Path2D(); q.ellipse(s * m, 0, 16, 44, 0, 0, 7); sh(q, '#d9b27c', '#a87f4e', 5, 3, -5); const p = new Path2D(); p.ellipse(s * m, 0, 8, 22, 0, 0, 7); ln(p, '#a87f4e', 3.5); } if (neve) sh(P([[-m + 10, -42, 1], [-m * .8, -56], [-m * .27, -60], [m * .33, -56], [m * .87, -58], [m - 8, -42, 1]]), '#fff', '#c3d6e6', 3.6, 3, -3);
}
function aPilha(x, y = -16, s = .78, degelo = 0) { em(x, () => { sombraC(0, 230); for (const [X, Y, m] of [[-14, -34, 190], [16, -116, 172], [-4, -196, 150]]) { g.save(); g.translate(X, Y); aLogH(m, degelo ? 0 : 1); g.restore(); } for (const X of [-150, 160]) sh(P([[X - 9, 8, 1], [X - 9, -150, 1], [X + 9, -150, 1], [X + 9, 8, 1]]), '#6b4a3a', '#432b22', 4, 4, 0); }, y, s); }
// tora na corda aberta ao meio: cada metade gira na própria corda. k = -1 | 1, f = ângulo da corda (parada inteira: k * .1423)
const F0 = Math.atan2(96, 670), L0R = Math.hypot(96, 670);
function aGalhoTora(neve = 1) { ln(P([[-900, -1210], [-420, -1160], [TORA.x + 120, TORA.y - 26]], false), INK, 74); ln(P([[-900, -1210], [-420, -1160], [TORA.x + 120, TORA.y - 26]], false), '#6b4a3a', 62); if (neve) ln(P([[-900, -1244], [-420, -1194], [TORA.x + 110, TORA.y - 58]], false), '#fff', 20); sh(P([[TORA.x - 20, TORA.y - 62, 1], [TORA.x + 20, TORA.y - 60, 1], [TORA.x + 20, TORA.y + 12, 1], [TORA.x - 20, TORA.y + 10, 1]]), '#cdb383', '#93794c', 4, 5, 0); }
function aToraMeia(k, f) {
  const A = [TORA.x + Math.sin(f) * L0R, TORA.y + Math.cos(f) * L0R]; ln(P([[TORA.x, TORA.y], A], false), INK, 12); ln(P([[TORA.x, TORA.y], A], false), '#cdb383', 7); g.save(); g.translate(...A); g.rotate(-(f - k * F0) * .8); g.translate(-k * 96, 30);
  const p = [[0, -44, 1], [k * 150, -44, 1], [k * 150, 44, 1], [k * 14, 44, 1]]; sh(P(p), '#7a5644', '#4b3126', 5.5, 0, -16); for (const y of [-18, 8, 26]) ln(P([[k * 34, y], [k * 80, y + 4], [k * 132, y - 1]], false), 'rgba(50,30,22,.6)', 4.5); const q = new Path2D(); q.ellipse(k * 150, 0, 16, 44, 0, 0, 7); sh(q, '#d9b27c', '#a87f4e', 5, 3, -5); const c = new Path2D(); c.ellipse(k * 7, 0, 15, 45, -k * .16, 0, 7); sh(c, '#f0cf9a', '#c99a62', 5, 3, -5); ln(P([[k * 4, -22], [k * 8, 0], [k * 6, 20]], false), '#c99a62', 3.5); ln(P([[k * 96, -50], [k * 96, 50]], false), INK, 20); ln(P([[k * 96, -48], [k * 96, 48]], false), '#cdb383', 13); g.restore();
}
// tronco de treino em pé. corte: [altura no eixo, inclinação]; parte 'baixo' | 'cima' | tudo; talho: risco fundo até prof (0 a 1) vindo da direita
const TR = { w: 44, h: 420 };
function aTroncoC(neve = 1) { sh(P([[-44, 14, 1], [-44, -TR.h, 1], [44, -TR.h, 1], [44, 14, 1]]), '#7a5644', '#4b3126', 5.5, 16, 0); for (const [x, a, b] of [[-22, -380, -250], [4, -300, -130], [22, -400, -310], [-12, -200, -60], [20, -110, -30]]) ln(P([[x, a], [x + 4, (a + b) / 2], [x, b]], false), 'rgba(50,30,22,.6)', 4.5); const q = new Path2D(); q.ellipse(0, -TR.h, 44, 13, 0, 0, 7); sh(q, '#d9b27c', '#a87f4e', 5, 3, -3); if (neve) sh(P([[-46, -TR.h + 2, 1], [-40, -TR.h - 22], [-6, -TR.h - 32], [34, -TR.h - 24], [47, -TR.h + 2, 1], [16, -TR.h + 12], [-16, -TR.h + 9]]), '#fff', '#c3d6e6', 4, 4, -4); }
const aMeioPlano = (c, cima) => { const [y, a] = c, t = Math.tan(a), q = new Path2D(); q.moveTo(-300, y - 300 * t); q.lineTo(300, y + 300 * t); q.lineTo(300, cima ? -900 : 400); q.lineTo(-300, cima ? -900 : 400); q.closePath(); return q; };
function aTalho(y, a, prof) { g.save(); g.translate(44, y + 44 * Math.tan(a)); g.rotate(a); const L = 88 / Math.cos(a) * prof; sh(P([[6, -11, 1], [-L, 0, 1], [6, 9, 1]]), '#d9a36c', '#8a5c34', 4, 0, -5); g.restore(); }
function aTroncoBase(corte, talho) { g.save(); g.save(); g.clip(aMeioPlano(corte, false)); aTroncoC(); if (talho) aTalho(...talho); g.restore(); const e = new Path2D(); e.ellipse(0, corte[0], 44 / Math.cos(corte[1]), 12, corte[1], 0, 7); sh(e, '#f0cf9a', '#cf9f66', 5, 3, -3); const m = new Path2D(); m.ellipse(0, corte[0], 22, 5.5, corte[1], 0, 7); ln(m, '#c08c54', 3); g.restore(); }
function aTroncoTopo(corte) { g.save(); g.save(); g.clip(aMeioPlano(corte, true)); aTroncoC(); g.restore(); const t = Math.tan(corte[1]); ln(P([[-44, corte[0] - 44 * t], [44, corte[0] + 44 * t]], false), INK, 5); g.restore(); }
// a ponta cortada: t < 0 ainda no lugar; escorrega pelo corte, tomba para o lado baixo e bate no chão em T_TOPO
const T_TOPO = .52, topoFim = c => { const d = c[1] < 0 ? -1 : 1; return [d * 104, 34, d * 1.62]; };
function aTopo(corte, t) {
  const [yc, a] = corte, d = a < 0 ? -1 : 1, cy = (yc - TR.h) / 2, s = 46 * ein(tl(t, 0, .22)), q = tl(t, .2, T_TOPO), F = topoFim(corte), k = t - T_TOPO, b = k > 0 && k < .2 ? Math.sin(PI * k / .2) : 0; const x = lerp(d * Math.cos(a) * s, F[0], q), y = lerp(cy + Math.abs(Math.sin(a)) * s, F[1] - 44, q * q) - 12 * b, r = lerp(0, F[2], q ** 1.4) - d * .05 * b; g.save(); g.translate(x, y); g.rotate(r); g.translate(0, -cy); aTroncoTopo(corte); if (q >= 1) { const e = new Path2D(); e.ellipse(0, yc, 44 / Math.cos(a), 12, a, 0, 7); sh(e, '#f0cf9a', '#cf9f66', 5, 3, -3); } g.restore();
}
// lascas de madeira saindo de um ponto
function aLascas(x, y, h, n = 14, dir = -1, F = 1) { if (h <= 0 || h > .7) return; for (let i = 0; i < n; i++) { const X = x + (dir * (.2 + hash(i + 3)) + (hash(i + 21) - .5) * .7) * 620 * F * h, Y = y - (140 + hash(i + 6) * 520) * F * h + 1500 * h * h; if (Y > 40) continue; g.save(); g.translate(X, Y); g.rotate(i + h * 20 * (hash(i + 2) - .5)); g.fillStyle = i % 2 ? '#e2b57e' : '#8a5c34'; g.beginPath(); g.moveTo(-15 - hash(i) * 12, -4); g.lineTo(14, -4); g.lineTo(4, 6); g.fill(); g.restore(); } }
// neve jogada: n bolas a partir de (x, y), v = [vx, vy] com espalhamento
function aNeveJ(x, y, h, dur, n, vx, vy, esp = 300, seed = 0, gr = 1400) { if (h <= 0 || h > dur) return; for (let i = 0; i < n; i++) { const X = x + (vx + (hash(i + seed) - .5) * 2 * esp) * h, Y = y + (vy + (hash(i * 2.63 + seed + 40) - .5) * 1.6 * esp) * h + gr * h * h / 2; if (Y > 30) continue; g.fillStyle = `rgba(255,255,255,${.97 * (1 - (h / dur) ** 3)})`; g.beginPath(); g.arc(X, Y, 6 + 13 * hash(i + seed + 80), 0, 7); g.fill(); } }
// alvos da cena dos quatro golpes
function aToco(x) { em(x, () => { sh(P([[-58, 12, 1], [-50, -120, 1], [50, -120, 1], [60, 12, 1]]), '#7a5644', '#4b3126', 5, 14, 0); const q = new Path2D(); q.ellipse(0, -120, 50, 14, 0, 0, 7); sh(q, '#d9b27c', '#a87f4e', 5, 3, -3); }); }
function aBloco(x, s = 0) { em(x, () => { for (const d of s > 0 ? [-1, 1] : [0]) { g.save(); g.translate(d * (26 + 74 * eout(s)), -124 + (s > 0 ? 122 * ein(tl(s, .15, 1)) : 0)); g.rotate(d * 1.0 * s); const w = d ? 31 : 62; g.translate(0, 0); sh(P([[-w, 0, 1], [-w - 1, -112, 1], [-w * .3, -120], [w + 1, -114, 1], [w, 0, 1]]), '#ffffff', '#b9d0e2', 5, w * .5, -12); g.restore(); } }); }
function aFino(x, corte = 0, t = 0) { em(x, () => { const c = (a, b) => { sh(limb([lerp(0, 6, a), -430 * a], [lerp(0, 6, b), -430 * b], 11 - 3 * a, 11 - 3 * b), '#8a6448', '#5b3d2a', 4.5, 5, 0); }; const r = () => { ln(P([[5, -380], [38, -430]], false), INK, 11); ln(P([[5, -380], [38, -430]], false), '#8a6448', 6); ln(P([[5, -330], [-30, -372]], false), INK, 10); ln(P([[5, -330], [-30, -372]], false), '#8a6448', 5); }; if (!corte) { r(); c(0, 1); } else { c(0, corte); const y = -430 * corte; g.save(); const q = Math.min(1, t / .5); g.translate(-150 * q, y - 90 * Math.sin(PI * Math.min(1, q * 1.0)) * (1 - q) + (-y + 10) * q * q); g.rotate(-1.62 * q); g.translate(0, -y); r(); c(corte, 1); g.restore(); const e = new Path2D(); e.ellipse(3, y, 10, 5, -.2, 0, 7); sh(e, '#f0cf9a', '#cf9f66', 3.5, 1, -1); } }); g.fillStyle = '#eef4f8'; g.beginPath(); g.ellipse(x, 6, 40, 12, 0, 0, 7); g.fill(); }
function aMonte(x, s = 0) { em(x, () => { if (s <= 0) sh(P([[-150, 16, 1], [-112, -70], [-52, -150], [10, -176], [66, -134], [118, -58], [150, 16, 1]]), '#ffffff', '#b9d0e2', 5, 18, -14); else { const a = 60 * eout(s); sh(P([[-150 - a, 16, 1], [-124 - a, -66], [-74 - a, -128 + 40 * s], [-34 - a, -120 + 60 * s, 1], [-22 - a * .4, 16, 1]]), '#ffffff', '#b9d0e2', 5, 14, -12); sh(P([[150 + a, 16, 1], [120 + a, -62], [66 + a, -126 + 40 * s], [26 + a, -128 + 60 * s, 1], [14 + a * .4, 16, 1]]), '#ffffff', '#b9d0e2', 5, 14, -12); } }); }
function aPinha(s = 1) { g.save(); g.scale(s, s); sh(P([[-8, -44], [-34, -22], [-38, 12], [-20, 44], [0, 54], [20, 44], [38, 12], [34, -22], [8, -44]]), '#8d5f3a', '#5a3820', 4.5, 7, -7); for (let j = 0; j < 4; j++) for (let i = -1; i < 2; i++) { const y = -24 + j * 19, x = i * (20 - Math.abs(j - 1.2) * 3) + (j % 2 ? 8 : -2); ln(P([[x - 9, y], [x, y + 11], [x + 9, y]], false), '#3f2614', 4); } g.restore(); }
function aFio(x, y, topo = -1500) { ln(P([[x, topo], [x, y]], false), INK, 7); ln(P([[x, topo], [x, y]], false), '#cdb383', 3.5); }
// folhinha nova saindo da neve (a mesma forma da folha que pousa na cena 4). k = quanto já abriu
function aFolhinha(k, r = 0) { for (const [m, R, s] of [[1, -.55, 1], [-1, .5, .8]]) { g.save(); g.scale(m * s * k, s * k); g.rotate(R + r); g.translate(110, -10); sh(P([[-104, 26, 1], [-62, -30], [10, -52], [104, -20, 1], [50, 30], [-30, 42]]), '#9ed05a', '#6aa23c', 6, 10, -9); ln(P([[-104, 26], [-50, 10], [84, -16]], false), '#4f7f2c', 6); g.restore(); } }
// Kaito do treino de frente. o.olho 0 fechado a 1 aberto (1.4 = arregalado), o.tenso 0 a 1, o.neve 0 a 1, o.tora 0 a 1 (reflexo no olho), o.sopro
function aRostoM(x, y, s, o = {}) {
  aRostoT(x, y, s, 'foco'); const c = CK_, ab = o.olho === undefined ? 1 : o.olho, t = o.tenso || 0, n = o.neve || 0; g.save(); g.translate(x, y); g.scale(s, s);
  for (const k of [-1, 1]) {
    g.save(); g.scale(k, 1); g.fillStyle = c.skin; g.fill(P([[7, -44], [40, -52], [72, -36], [74, 8], [62, 32], [34, 34], [10, 26]])); if (k > 0) { g.fillStyle = c.skd; g.globalAlpha = .55; g.fill(P([[66, -40], [76, -34], [76, 20], [68, 30], [67, 0]])); g.globalAlpha = 1; }
    g.translate(36, 12); if (ab > .1) { const a = .92 * ab, q = P([[-25, 5, 1], [-8, -17 * a], [14, -16 * a], [27, -4, 1], [12, 12 * Math.min(1.1, a) + 2], [-10, 12 * Math.min(1.1, a) + 2]]); g.fillStyle = '#fffaf3'; g.fill(q); g.save(); g.clip(q); g.fillStyle = '#7a4a22'; g.beginPath(); g.arc(1, -1, 14, 0, 7); g.fill(); g.fillStyle = '#a5692f'; g.beginPath(); g.arc(1, 4, 9, 0, 7); g.fill(); g.fillStyle = '#120c14'; g.beginPath(); g.arc(1, -1, 5.6, 0, 7); g.fill(); if (o.tora) { g.save(); g.scale(k, 1); const w = 2 + 8 * o.tora; for (const [c_, r_] of [['#2e1b13', 1.25], ['#d9b27c', 1], ['#a87f4e', .6], ['#d9b27c', .42]]) { g.fillStyle = c_; g.beginPath(); g.arc(0, -1, w * r_, 0, 7); g.fill(); } g.restore(); } g.fillStyle = '#fff'; g.beginPath(); g.arc(1 - k * 5, -7, 3.2, 0, 7); g.fill(); g.restore(); ln(P([[-26, 6], [-9, -18 * a], [14, -18 * a], [30, -7]], false), INK, 6.5); ln(P([[-10, 13 * a + 5], [12, 13 * a + 4]], false), 'rgba(110,55,45,.7)', 3); }
    else { ln(P([[-26, 1], [-6, 11 - 7 * t], [12, 11 - 7 * t], [29, -1]], false), INK, 7); if (t > .3) { ln(P([[22, -12], [36, -16]], false), 'rgba(120,70,50,.7)', 4); ln(P([[24, 10], [38, 14]], false), 'rgba(120,70,50,.7)', 4); ln(P([[-14, 18], [4, 22], [20, 17]], false), 'rgba(120,70,50,.6)', 3.5); } else ln(P([[-16, 14], [2, 18], [18, 13]], false), 'rgba(120,70,50,.35)', 3); }
    const up = ab > 1 ? -8 * (ab - 1) * 3 : 0; ln(P([[-27, lerp(-24, -9, t) + up], [2, lerp(-34, -19, t) + up], [30, lerp(-28, -27, t) + up]], false), c.haird, 9); g.restore();
  }
  if (t > .5) { ln(P([[-7, -14], [-5, -28]], false), 'rgba(120,70,50,.7)', 4); ln(P([[7, -14], [5, -28]], false), 'rgba(120,70,50,.7)', 4); g.fillStyle = c.skin; g.fillRect(-24, 70, 48, 22); const m = P([[-24, 74, 1], [24, 74, 1], [22, 92, 1], [-22, 92, 1]]); g.fillStyle = '#fffaf3'; g.fill(m); ln(P([[-23, 83], [23, 83]], false), INK, 2.5); for (const X of [-12, 0, 12]) ln(P([[X, 75], [X, 91]], false), INK, 2); ln(m, INK, 4.5); }
  sh(P([[-92, 26, 1], [-94, -52], [-64, -112], [0, -128], [64, -112], [94, -52], [92, 26, 1], [80, -30], [54, -72], [40, -8, 1], [14, -76], [-20, -78], [-46, -14, 1], [-54, -66], [-80, -28]]), c.hair, c.haird, 5, 10, -10); ln(P([[-52, -98], [0, -112], [46, -102]], false), 'rgba(190,150,120,.4)', 6);
  if (n > 0) { const N = 30 * n; sh(P([[-84, -76, 1], [-66, -112 - N * .5], [-30, -128 - N], [6, -130 - N * 1.05], [46, -118 - N * .8], [84, -78, 1], [60, -92], [24, -104], [-20, -106], [-60, -94]]), '#fff', '#c3d6e6', 4.5, 6, -6); for (const k of [-1, 1]) sh(P([[k * 56, 158, 1], [k * 80, 160 - N * .8], [k * 118, 182 - N], [k * 150, 224 - N * .5], [k * 156, 256, 1], [k * 132, 222], [k * 98, 194]]), '#fff', '#c3d6e6', 4.5, 5, -6); }
  g.restore();
}
// close das duas mãos enfaixadas no cabo; dedos = quantos já soltaram (0 a 8), esc = quanto escorregaram para o fim do cabo
function aMaosCabo(x, y, s, dedos, esc, treme) {
  g.save(); g.translate(x, y + treme); g.rotate(ESP_R - PI); g.scale(-s, s); laminaK(BLADE, 'aco'); const c = CK_, M = [-2 - esc * .8, -34 - esc];
  for (const j of [1, 0]) { const m = M[j]; sh(limb([m - 8, 8], [m - 120, 40 + 14 * j], 14, 21), c.faixa, c.faixad, 1.1, 2, -2); for (let i = 0; i < 7; i++) { const X = m - 22 - i * 14, Y = 11 + i * 4.4 + (j ? i * 1.6 : 0); ln(P([[X - 3, Y - 15 - i * .8], [X + 4, Y + 15 + i * .8]], false), 'rgba(120,100,75,.7)', .9); } }
  punho(); for (const j of [1, 0]) { const m = M[j]; sh(P([[m - 19, -4], [m - 16, 15], [m + 8, 16], [m + 13, 2], [m + 8, -9], [m - 14, -9]]), c.faixa, c.faixad, 1.1, 2, -2); for (let i = 0; i < 4; i++) { const o = clamp(dedos - (j ? 4 : 0) - (3 - i)), X = m - 13 + i * 7.6; sh(limb([X, 9 + 2 * o], [X + 5 * o, lerp(-9, 24, o)], 4.1, 3.7), c.faixa, c.faixad, 1.1, 1, -1); if (o < .4) ln(P([[X - 3, 0], [X + 3, -2]], false), 'rgba(120,100,75,.7)', .8); } }
  g.restore();
}
// rosto refletido na lâmina (o mesmo desenho do fim da cena 13 antiga). a = segundo do plano
function aReflexo(a, fundo) {
  const z = 1 + .05 * a; borra(9, fundo); g.save(); g.translate(540, 760); g.scale(z, z); g.rotate(-.14); const q = new Path2D(); q.moveTo(-900, -120); q.lineTo(470, -132); q.quadraticCurveTo(640, -110, 790, 118); q.lineTo(-900, 150); q.closePath(); g.fillStyle = '#dfe9f2'; g.fill(q); g.save(); g.clip(q); g.save(); g.rotate(.14); g.globalAlpha = .82; rostoK(20, -30, 1.75, 1, 'foco'); g.restore(); g.globalAlpha = 1; g.fillStyle = 'rgba(205,224,240,.36)'; g.fillRect(-900, -300, 1900, 600); g.fillStyle = 'rgba(120,140,166,.55)'; g.fillRect(-900, -300, 1900, 214); g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(-900, 104, 1900, 12);
  const X = lerp(-800, 900, tl(a, .05, .8)), l = g.createLinearGradient(X - 170, 0, X + 170, 60); l.addColorStop(0, 'rgba(255,255,255,0)'); l.addColorStop(.5, 'rgba(255,255,255,.85)'); l.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = l; g.fillRect(-900, -300, 1900, 600); g.restore(); g.strokeStyle = INK; g.lineWidth = 9; g.lineJoin = 'round'; g.stroke(q); g.restore();
}
// a espada presa na madeira passa na frente da coxa erguida: desenho() roda no mundo logo depois da perna de perto (X = onde está o em do Kaito, virado para a esquerda)
function aNaCoxa(sim, X, desenho, fn) { if (!sim) return fn(); const o = pernaK; pernaK = (h, kn, a, r, far) => { o(h, kn, a, r, far); if (!far) { g.save(); g.scale(-1, 1); g.translate(-X, 0); desenho(); g.restore(); } }; try { return fn(); } finally { pernaK = o; } }
const aFeet = q => ({ x: q.x, h: q.h, l: q.l, gx: q.gx, gy: q.gy, sw: q.sw, F: q.x + q.f, B: q.x + q.b });          // pose de aMira para uma linha de aTri
