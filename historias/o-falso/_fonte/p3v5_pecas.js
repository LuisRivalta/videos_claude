// [CLAUDE-CODE-AUDIT]
// ID                 : 20261222-171449-e7fd
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : p3v5_pecas.js
// Assunto            : Registro automatico (hook Stop); finalidade a completar no registro manual
// Origem             : solicitacao do usuario
// Motivo             : A Parte 3 precisava de pecas novas para o perdao, o desenho na terra, a armadura e as lutas
// Criado em          : 2026-12-22 16:40:36
// Ultima modificacao : 2026-12-22 17:14:49
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// O Falso: pecas novas da pasta ep03-v5

// ================= vila em flor =================
const dFLOR = ['#f5a9c0', '#ffc9d8', '#e98fae', '#ffdfe8'], dVERDE = { '#9dbdb8': '#9cc6cc', '#e6dcbc': '#dcebd6', '#c08a55': '#84b48c', '#e8cf9c': '#d4e6bc', '#b9a35c': '#93bd76', '#d9bd78': '#cfe2a4' };
function dCerejeira(x, y, s, k) { for (const [c, w] of [[INK, 34], ['#6a4434', 25]]) ln(P([[x, y + 10], [x + 8, y - 90 * s], [x - 4, y - 170 * s]], false), c, w * s); for (let i = 0; i < 26; i++) { const [a, b, c] = COPAS[(i + k * 26) % 90], an = a * 6.28, d = Math.sqrt(b) * 118 * s; g.fillStyle = dFLOR[Math.floor(c * 3.99)]; g.beginPath(); g.arc(x + Math.cos(an) * d * 1.2, y - 215 * s + Math.sin(an) * d * .72, 44 * s, 0, 7); g.fill(); } }
function dPetala(x, y, s, r, col) { g.save(); g.translate(x, y); g.rotate(r); g.fillStyle = dFLOR[Math.floor(hash(x) * 3.99)]; g.beginPath(); g.ellipse(0, 0, s * .8, s * .34, 0, 0, 7); g.fill(); g.restore(); }
function dVila(c, v, o = {}) { const b = bordoArv, f = folha, s = serra; bordoArv = dCerejeira; folha = dPetala; serra = (y, a, e, c1, c2) => s(y, a, e, dVERDE[c1] || c1, dVERDE[c2] || c2); POCA = -620; try { vila(c, v, { folhas: 60, porta: 1, ...o }); } finally { bordoArv = b; folha = f; serra = s; } }
const dSol = () => { g.save(); g.globalCompositeOperation = 'soft-light'; g.fillStyle = 'rgba(255,240,200,.25)'; g.fillRect(0, 0, 1080, 1920); g.restore(); };

// ================= trilha da montanha no degelo, e o vale com a fila do bando =================
function dTrilha(c, v, m, mais) {
  g.fillStyle = grad(0, 1300, [[0, '#6fb4d4'], [.55, '#c3e2e4'], [1, '#fbf0d8']]); g.fillRect(0, 0, 1080, 1920); nuvem(80 + v * 5, 250, 1.2, .7); nuvem(640 + v * 4, 160, 1.1, .6); inCam(c, .16, () => serra(-120, 260, 1.2, '#8fbccb', '#d9ecdf')); inCam(c, .3, () => serra(-10, 210, 4.1, '#7fb294', '#cfe4bd'));
  inCam(c, .4, () => { serra(60, 90, 2.2, '#8dba6d', '#b9d69a'); for (const [x, s] of [[215, .1], [300, .12], [390, .1]]) em(x, () => casa(0, 0, 1), 90, s); });
  inCam(c, .8, () => { for (const [x, s] of [[-860, 1.1], [-520, .95], [820, 1.1], [1130, 1]]) em(x, () => { sh(P([[-30, 16, 1], [-20, -200, 1], [20, -200, 1], [30, 16, 1]]), '#6b4a3a', '#432b22', 5, 9, 0); [[-190, 200, 150, 3], [-310, 165, 140, 8], [-430, 120, 130, 12], [-540, 74, 110, 21]].forEach(([dy, w, h, k]) => galhoPinho(0, dy, w, h, k, false)); }, m * x - 30, s); });
  inCam(c, 1, () => { const Y = x => m * x - 14 + Math.sin(x * .009) * 7, faixa_ = (a, b, cor) => { g.fillStyle = cor; g.beginPath(); for (let x = -1700; x <= 1700; x += 50) g.lineTo(x, a(x)); for (let x = 1700; x >= -1700; x -= 50) g.lineTo(x, b(x)); g.fill(); }; faixa_(Y, () => 1900, grad(-240, 760, [[0, '#8fbd68'], [.4, '#6ea257'], [1, '#3f7146']])); faixa_(x => m * x + 4, x => m * x + 82 + 14 * Math.sin(x * .013), '#c49a68');
    for (let i = 0; i < 9; i++) { const x = -1100 + i * 280 + 60 * hash(i), y = m * x + 150 + 160 * hash(i + 4); g.fillStyle = 'rgba(250,253,255,.9)'; g.beginPath(); g.ellipse(x, y, 60 + 50 * hash(i + 2), 13, m, 0, 7); g.fill(); } if (mais) mais(); });
}
// fila do bando no alto do vale: k = tamanho (1 = longe), anda sozinha com v
function dFila(v, k = 1, n = 40) { for (let i = 0; i < n; i++) { const X = 760 - i * 25 * k + v * 26 * k, y = 640 - 26 * Math.sin(X * .0052 + .6) - 4 * Math.abs(Math.sin(v * 6 + i)); if (X < -60 || X > 1140) continue; homem(X, y, .4 * k, i, '#2f3f46', v * 3 + i); if (i === 3) { g.strokeStyle = '#3b2b26'; g.lineWidth = 5 * k; g.beginPath(); g.moveTo(X, y); g.lineTo(X, y - 150 * k); g.stroke(); const f = []; for (let j = 0; j <= 6; j++) f.push([X - j * 13 * k, y - 148 * k + Math.sin(v * 5 - j) * j * 1.2 * k]); for (let j = 6; j >= 0; j--) f.push([X - j * 12 * k, y - 96 * k + Math.sin(v * 5 - j + .7) * j * 1.2 * k]); sh(P(f), '#7d2026', '#4d1016', 3, 4, -4); } } }
function dVale(v, k = 1) {
  g.fillStyle = grad(0, 1300, [[0, '#5fb0d6'], [.5, '#b5e0e6'], [1, '#fdf0d6']]); g.fillRect(0, 0, 1080, 1920); nuvem(620 + v * 6, 260, 1.3, .8); nuvem(60 + v * 5, 380, 1, .7); g.save(); g.translate(540, 700); serra(-150, 260, 1.2, '#8fc0cf', '#d9ecdf'); g.restore();
  const Y = X => 640 - 26 * Math.sin(X * .0052 + .6), q = new Path2D(); q.moveTo(-20, 1930); for (let X = -20; X <= 1100; X += 40) q.lineTo(X, Y(X) - 4); q.lineTo(1100, 1930); g.fillStyle = grad(600, 1500, [[0, '#7fae68'], [.5, '#4f8a55'], [1, '#2f6244']]); g.fill(q); ln((() => { const w = new Path2D(); for (let X = -20; X <= 1100; X += 40) X < 0 ? w.moveTo(X, Y(X)) : w.lineTo(X, Y(X)); return w; })(), '#d8c08c', 13 * k); dFila(v, k);
  for (let i = 0; i < 26; i++) { const x = hash(i) * 1120 - 20, y = 760 + 420 * hash(i + 30), s = .1 + (y - 700) / 2400; em(x, () => { for (const [dy, w, h, e] of [[-190, 200, 150, 3], [-310, 165, 140, 8], [-430, 120, 130, 12]]) galhoPinho(0, dy, w, h, e + i, false); }, y, s); }
}

// ================= Kaito de frente, sem máscara, que fala e chora =================
const dPele = pts => { g.fillStyle = CK_.skin; g.fill(P(pts)); };
const dLagrima = (x, y, k, s = 1) => { if (k > 0 && k < 1) { g.save(); g.translate(x, y + 78 * k * k); g.scale(s, s); sh(P([[0, -14, 1], [8, 2], [0, 11], [-8, 2]]), '#d8f0fa', '#92c4dc', 3, 2, -2); g.restore(); } };
const dRio = (x, y, k, a = .8) => { if (k > 0) ln(P([[x, y], [x + 3, y + 26 * k], [x - 2, y + 62 * k]], false), `rgba(205,234,248,${a})`, 7); };   // rastro molhado na bochecha
// o: olho 0 a 1.3, olhar [x, y], triste 0 a 1, agua 0 a 1, lag segundos ou null, boca 'foco' | 'fala' | 'triste' | 'chora', ab abertura da boca, bracos, frente, treme
function dBustoK(x, y, s, o = {}) {
  const c = CK_, ab = o.olho ?? 1, tr = o.triste ?? .5, [ox, oy] = o.olhar || [0, 0], br = o.bracos || {}; g.save(); g.translate(x, y); g.scale(s, s);
  const S = k => [k * 134, 232]; for (const k of [-1, 1]) if (!br[k]) bracoF(k, [k * 158, 620], MAO_F(), { S: S(k), e: 40, dobra: -1 });
  const T = P([[-150, 1300, 1], [-152, 260], [-126, 198], [-54, 152], [54, 152], [126, 198], [152, 260], [150, 1300, 1]]); sh(T, c.pano, c.panod, 5, 14, -8); ln(P([[-46, 160], [0, 232], [46, 160]], false), c.panod, 9); ln(P([[0, 232], [18, 430], [6, 900]], false), c.panod, 7);
  g.save(); g.translate(0, o.baixo ? 14 * o.baixo : 0); g.rotate((o.inclina || 0) * RAD); g.save(); const cl = new Path2D(); cl.rect(-300, -300, 600, 448); cl.rect(-46, 90, 92, 132); g.clip(cl); rostoK(0, 0, 1, 1, 'foco'); g.restore();
  for (const k of [-1, 1]) { g.save(); g.scale(k, 1); dPele([[7, -44], [40, -52], [72, -36], [74, 8], [62, 32], [34, 34], [10, 26]]); if (k > 0) { g.fillStyle = c.skd; g.globalAlpha = .55; g.fill(P([[66, -40], [76, -34], [76, 20], [68, 30], [67, 0]])); g.globalAlpha = 1; } g.translate(36, 12);
    if (ab > .12) { const a = .92 * ab, q = P([[-25, 5, 1], [-8, -17 * a], [14, -16 * a], [27, -4, 1], [12, 12 * Math.min(1.1, a) + 2], [-10, 12 * Math.min(1.1, a) + 2]]), X = 1 + k * ox * 9, Y = -1 + oy * 8; g.fillStyle = '#fffaf3'; g.fill(q); g.save(); g.clip(q); for (const [C, dy, r] of [['#7a4a22', 0, 14], ['#a5692f', 5, 9], ['#120c14', 0, 5.8]]) { g.fillStyle = C; g.beginPath(); g.arc(X, Y + dy, r, 0, 7); g.fill(); } g.fillStyle = '#fff'; g.beginPath(); g.arc(X - k * 5, Y - 6, 3.6, 0, 7); g.arc(X + k * 5, Y + 6, 2 + 1.5 * (o.agua || 0), 0, 7); g.fill(); if (o.agua) { g.fillStyle = `rgba(190,226,246,${.85 * o.agua})`; g.fillRect(-30, 12 - 9 * o.agua, 62, 14); } g.restore(); ln(P([[-26, 6], [-9, -18 * a], [14, -18 * a], [30, -7]], false), INK, 6.5); ln(P([[-10, 13 * a + 5], [12, 13 * a + 4]], false), 'rgba(110,55,45,.7)', 3); if (o.agua > .4) ln(P([[-20, 13], [2, 18], [22, 12]], false), `rgba(214,240,252,${o.agua})`, 5); }
    else { ln(P([[-26, 2], [-6, 10], [12, 9], [29, -3]], false), INK, 7.5); if (tr > .7) { ln(P([[24, -9], [37, -13]], false), 'rgba(120,70,50,.7)', 4); ln(P([[24, 7], [38, 11]], false), 'rgba(120,70,50,.7)', 4); } ln(P([[-16, 17], [2, 21], [18, 16]], false), 'rgba(214,240,252,.9)', 4.5); }
    ln(P([[-26, lerp(-24, -38, tr)], [2, lerp(-34, -33, tr)], [30, lerp(-28, -17, tr)]], false), c.haird, 9); g.restore(); }
  if (tr > .6) { ln(P([[-9, -30], [-6, -42]], false), 'rgba(120,70,50,.6)', 4); ln(P([[9, -30], [6, -42]], false), 'rgba(120,70,50,.6)', 4); }
  if (o.boca && o.boca !== 'foco') { g.fillStyle = c.skin; g.fill(P([[-32, 68], [32, 68], [34, 98], [0, 108], [-34, 98]])); const a = o.ab ?? .5, tm = o.treme ? Math.sin(o.treme * 34) * 1.6 : 0; g.fillStyle = '#4a1518';
    if (o.boca === 'fala') { const m = P([[-17, 80 - 4 * a], [0, 77 - 5 * a], [17, 80 - 4 * a], [12, 84 + 15 * a], [-12, 84 + 15 * a]]); if (a > .15) { g.fill(m); g.fillStyle = '#fffaf3'; g.fillRect(-10, 77 - 3 * a, 20, 5 * a); ln(m, INK, 4.5); } else ln(P([[-18, 82], [0, 80], [18, 82]], false), INK, 5); }
    else if (o.boca === 'triste') { ln(P([[-20, 89 + tm], [-6, 80 - tm], [8, 81 + tm], [20, 89 - tm]], false), INK, 5); ln(P([[-9, 99], [9, 99]], false), 'rgba(130,75,65,.6)', 4); }
    else { const m = P([[-32, 92 + tm, 1], [-20, 73 - 3 * a], [0, 69 - 3 * a], [20, 73 - 3 * a], [32, 92 - tm, 1], [17, 91 + 13 * a], [-17, 91 + 13 * a]]); g.fill(m); g.save(); g.clip(m); g.fillStyle = '#fffaf3'; g.fill(P([[-24, 68], [24, 68], [22, 81], [0, 78], [-22, 81]])); g.fillStyle = '#b8514c'; g.beginPath(); g.ellipse(0, 104 + 8 * a, 15, 10, 0, 0, 7); g.fill(); g.restore(); ln(m, INK, 5); ln(P([[-42, 70], [-46, 88]], false), '#a8674a', 4); ln(P([[42, 70], [46, 88]], false), '#a8674a', 4); } }
  if (o.rio) for (const k of [-1, 1]) dRio(k * 46, 32, o.rio); if (o.lag != null) for (const k of [-1, 1]) dLagrima(k * 46, 34, (o.lag + (k > 0 ? .45 : 0)) % 1);
  sh(P([[-92, 26, 1], [-94, -52], [-64, -112], [0, -128], [64, -112], [94, -52], [92, 26, 1], [80, -30], [54, -72], [40, -8, 1], [14, -76], [-20, -78], [-46, -14, 1], [-54, -66], [-80, -28]]), c.hair, c.haird, 5, 10, -10); ln(P([[-52, -98], [0, -112], [46, -102]], false), 'rgba(190,150,120,.4)', 6); g.restore();
  for (const k of [-1, 1]) if (br[k]) { bracoF(k, br[k].M, MAO_F(), { S: S(k), e: 40, ...br[k] }); g.save(); g.clip(T); g.fillStyle = c.pano; g.beginPath(); g.arc(k * 118, 230, 47, 0, 7); g.fill(); g.restore(); }
  if (o.frente) o.frente(); g.restore();
}
// Mika de frente, por cima do rostoG: o: olho (0 fechado), olhar, agua, lag, rio, boca 'aperta' | 'treme' | 'riso' | 'fala', treme = segundo, bracos, frente
function dBustoM(x, y, s, o = {}) {
  const c = GENTE.mika, ab = o.olho ?? .8, [ox, oy] = o.olhar || [0, 0]; rostoG(x, y, s, 'mika', 'triste', { bracos: o.bracos, frente: () => {
    const C1 = { skin: CK_.skin }; CK_.skin = c.skin; for (const k of [-1, 1]) { g.save(); g.scale(k, 1); dPele([[7, -40], [36, -46], [66, -30], [68, 8], [60, 34], [34, 38], [9, 30]]); g.translate(36, 14);
      if (ab > .12) { const a = ab, q = P([[-24, 6, 1], [-10, -20 * a], [12, -20 * a], [27, -4, 1], [12, 15], [-10, 16]]), X = k * ox * 9, Y = -1 + oy * 8; g.fillStyle = '#fffaf3'; g.fill(q); g.save(); g.clip(q); for (const [C, dy, r] of [['#5a3a24', 0, 14.5], ['#8f5f35', 6, 8.5], ['#120c14', 0, 6.5]]) { g.fillStyle = C; g.beginPath(); g.arc(X, Y + dy, r, 0, 7); g.fill(); } g.fillStyle = '#fff'; g.beginPath(); g.arc(X - k * 5, Y - 6, 4, 0, 7); g.arc(X + k * 5, Y + 7, 2.8, 0, 7); g.fill(); if (o.agua) { g.fillStyle = `rgba(190,226,246,${.85 * o.agua})`; g.fillRect(-30, 14 - 8 * o.agua, 62, 14); } g.restore(); ln(P([[-25, 6], [-10, -21 * a], [13, -21 * a], [31, -6]], false), INK, 6.5); ln(P([[24, -11], [36, -18]], false), INK, 5); }
      else { ln(P([[-25, 2], [-8, 11], [12, 10], [30, -2]], false), INK, 7); for (const [a, b] of [[14, 10], [23, 5], [30, -2]]) ln(P([[a, b], [a + 7, b + 6]], false), INK, 4); ln(P([[-14, 18], [4, 22], [18, 17]], false), 'rgba(214,240,252,.95)', 4.5); }
      ln(P([[-22, -45], [2, -40], [27, -27]], false), c.cabd, 6.5); g.restore(); }
    const t = o.treme != null ? Math.sin(o.treme * 36) * 2 : 0; g.fillStyle = c.skin; g.fill(P([[-26, 68], [26, 68], [27, 96], [0, 106], [-27, 96]]));
    if (o.boca === 'aperta') { ln(P([[-15, 83], [0, 81], [15, 83]], false), INK, 6.5); ln(P([[-22, 80], [-17, 87]], false), '#a8674a', 4); ln(P([[22, 80], [17, 87]], false), '#a8674a', 4); }
    else if (o.boca === 'riso') ln(P([[-19, 79], [-8, 87], [8, 87], [19, 78]], false), INK, 5);
    else if (o.boca === 'fala') { const m = P([[-13, 80], [0, 75], [13, 80], [9, 80 + 14 * (o.ab ?? .5)], [-9, 80 + 14 * (o.ab ?? .5)]]); g.fillStyle = '#5a1c1e'; g.fill(m); ln(m, INK, 4.5); }
    else { ln(P([[-17, 88 + t], [-6, 80 - t], [6, 80 + t], [17, 88 - t]], false), INK, 5); for (const [a, b] of [[-7, 101], [4, 103]]) ln(P([[a, b + t], [a + 6, b + 2 - t]], false), 'rgba(170,100,75,.75)', 3.5); }
    CK_.skin = C1.skin; if (o.rio) for (const k of [-1, 1]) dRio(k * 44, 34, o.rio); if (o.lag != null) for (const k of [-1, 1]) dLagrima(k * 44, 36, (o.lag + (k > 0 ? .5 : 0)) % 1);
    sh(P([[-58, -66], [-30, -90], [-4, -88], [-10, -62], [-40, -34], [-66, -8, 1], [-70, -40]]), c.cab, c.cabd, 4.5, 6, -6); sh(P([[4, -88], [34, -90], [60, -66], [70, -40], [66, -4, 1], [44, -36], [16, -60]]), c.cab, c.cabd, 4.5, 6, -6); sh(P([[-98, 22, 1], [-102, -50], [-70, -122], [0, -148], [70, -122], [102, -50], [98, 22, 1], [80, -44], [44, -84], [0, -94], [-44, -84], [-80, -44]]), LENCO[0], LENCO[1], 5, 11, -10); ln(P([[-70, -92], [0, -122], [70, -92]], false), 'rgba(255,255,255,.25)', 7); if (o.frente) o.frente(); } });
}
// costas de perto: Kaito (camisa e rabo de cavalo) e Mika (lenço)
function dCostasK(x, y, s, r = 0, o = {}) { const c = CK_; g.save(); g.translate(x, y); g.scale(s, s); sh(P([[-34, -150], [34, -150], [40, -96, 1], [-40, -96, 1]]), c.skd, c.skd, 5); if (o.bracos !== false) for (const k of [-1, 1]) { const b = (o.bracos || {})[k]; bracoF(k, b ? b.M : [k * 150, 236], MAO_F(), { S: [k * 112, -46], a: 150, b: 140, e: 33, dobra: -1, ...b }); } sh(P([[-130, -52], [-94, -98], [-38, -114], [38, -114], [94, -98], [130, -52], [134, 60], [120, 1000, 1], [-120, 1000, 1], [-134, 60]]), c.pano, c.panod, 5, 18, -10); ln(P([[-52, -104], [0, -90], [52, -104]], false), c.panod, 9); ln(P([[-6, -40], [4, 120], [-4, 420]], false), 'rgba(120,105,80,.5)', 6); g.translate(0, -130); g.rotate(r * RAD); g.translate(0, 130); dNuca(); g.restore(); }
const dNuca = () => { const c = CK_; sh(P([[-60, -200], [-48, -262], [0, -284], [48, -262], [60, -200], [44, -146], [0, -128], [-44, -146]]), c.hair, c.haird, 6, 12, -10); sh(P([[-20, -262], [-32, -322, 1], [-8, -306], [6, -332, 1], [16, -306], [34, -316, 1], [20, -262]]), c.hair, c.haird, 5, 6, -8); sh(P([[-25, -274, 1], [25, -274, 1], [22, -254, 1], [-22, -254, 1]]), c.faixa, c.faixad, 4, 4, -4); };
function dCostasM(x, y, s, r = 0) { const c = GENTE.mika; g.save(); g.translate(x, y); g.scale(s, s); sh(P([[-104, -46], [-78, -88], [-32, -104], [32, -104], [78, -88], [104, -46], [108, 60], [98, 1000, 1], [-98, 1000, 1], [-108, 60]]), c.pano, c.panod, 5, 16, -10); ln(P([[-4, -50], [3, 120], [-3, 420]], false), 'rgba(150,120,80,.5)', 6); g.translate(0, -120); g.rotate(r * RAD); g.translate(0, 120); sh(P([[-60, -190], [-54, -256], [0, -290], [54, -256], [60, -190], [46, -120], [0, -96, 1], [-46, -120]]), LENCO[0], LENCO[1], 6, 12, -11); sh(P([[-20, -128], [-34, -84], [-46, -40, 1], [-26, -50], [-14, -24, 1], [-2, -66], [16, -30, 1], [24, -56], [42, -50, 1], [24, -96], [14, -128]]), LENCO[0], LENCO[1], 4.5, 6, -6); sh(P([[-16, -140], [16, -140], [20, -116], [-20, -116]]), LENCO[1], '#1d3c69', 4, 3, -3); ln(P([[-40, -230], [0, -262], [40, -230]], false), 'rgba(255,255,255,.25)', 7); g.restore(); }
const dDedos = (x, y, a, s, c, k = 1) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s * k); sh(limb([-6, -18], [30, -40], 12, 10), c.skin, c.skd, 4.5, 4, -4); for (let i = 0; i < 4; i++) sh(limb([30, -21 + i * 15], [84 - 6 * Math.abs(i - 1.3), -26 + i * 17], 10.5, 9), c.skin, c.skd, 4.5, 4, -4); sh(P([[-34, -26], [10, -32], [38, -24], [42, 8], [30, 32], [-8, 34], [-36, 26]]), c.skin, c.skd, 4.5, 7, -6); if (c.faixa) for (const X of [-22, -4, 14]) ln(P([[X, -27], [X + 8, 28]], false), 'rgba(120,100,75,.7)', 4); g.restore(); };   // mão espalmada vista de fora

// ================= de lado: Kaito e Mika por partes, para os braços se cruzarem no abraço =================
// partes: 'l' braço de longe, 'c' corpo, 'p' braço de perto. palma = ângulo dos dedos abertos (graus, no lado dele)
function dCorpo(quem, p) { return quem === 'mika' ? corpo(p, 0) : corpo(p, 1); }
function dGente(quem, pose, dir, partes, o = {}) {
  const M = quem === 'mika', old = { ...CK_ }, e = M ? .95 : 1; if (M) Object.assign(CK_, GENTE.mika); g.save(); g.scale(dir * e, e); LD = dir;
  try { const c = CK_, r = dCorpo(quem, pose), B = r.B, cs = Math.cos(r.L), sn = Math.sin(r.L), T = (x, y) => [r.H[0] + x * B.tw * cs + y * sn, r.H[1] + x * B.tw * sn - y * cs], mao = (w, a) => { maoK(w, r); if (a !== undefined) for (let i = 0; i < 4; i++) { const f = (a + (i - 1.5) * 15) * RAD, q = r.B.lr * .5 + .5; sh(limb([w[0] + Math.cos(f) * 9, w[1] + Math.sin(f) * 9], [w[0] + Math.cos(f) * 31 * q, w[1] + Math.sin(f) * 31 * q], 6.4 * q, 5.6 * q), M ? c.skin : i < 9 ? c.skin : c.faixa, c.skd, 3.2, 2, -2); } if (a !== undefined) maoK(w, r); };
    if (partes.includes('l')) { bracoK(r.S2, r.E2, r.W2, r, true); mao(r.W2, o.palma2); }
    if (partes.includes('c')) {
      peK(r.A2, r.p.by, true); pernaK([r.H[0] - 9, r.H[1]], r.K2, r.A2, r, true); if (o.bainha) sh(limb([r.M[0], r.M[1]], [r.M[0] + r.su[0] * 262, r.M[1] + r.su[1] * 262], 10.5, 8.5), '#26222c', '#121016', 4, 3, -5); peK(r.A1, r.p.fy, false); pernaK([r.H[0] + 7, r.H[1]], r.K1, r.A1, r, false);
      sh(P([T(-38, -16), T(-41, 60), T(-46, 130), T(-40, 182), T(0, 202), T(38, 184), T(48, 130), T(39, 60), T(40, -16)]), c.pano, c.panod, 4.5, 11, -8); sh(P([[...T(-4, 204), 1], T(26, 160), [...T(30, 70), 1], T(12, 122), [...T(-14, 194), 1]]), c.skin, c.skd, 3.5, 3, -3); ln(P([T(8, 202), T(33, 160), T(36, 60)], false), c.panod, 6);
      sh(P([[...T(-42, 0), 1], [...T(-42, 34), 1], T(0, 30), [...T(41, 34), 1], [...T(41, 0), 1], T(0, -4)]), c.obi, c.obd, 4.5, 8, -6);
      if (M) { const m = Math.max(r.K1[0], r.K2[0]), n = Math.min(r.K1[0], r.K2[0], r.H[0] - 14), y = Math.max(r.K1[1], r.K2[1]) + 62, ch = Math.min(-6, y); sh(P([[...T(-37, 20), 1], [...T(38, 20), 1], [m + 34, r.K1[1]], [Math.max(r.A1[0], r.A2[0], r.H[0]) + 30, ch, 1], [Math.min(r.A1[0], r.A2[0], r.H[0]) - 34, ch, 1], [n - 34, r.K2[1]]]), c.calca, c.calcad, 4.5, 11, -7); sh(P([[...T(-42, 0), 1], [...T(-42, 36), 1], [...T(41, 36), 1], [...T(41, 0), 1]]), c.obi, c.obd, 4.5, 8, -6); }
      dCabeca(quem, r, o.rosto, o);
    }
    if (partes.includes('p')) { bracoK(r.S1, r.E1, r.W1, r, false); if (o.tigela) { g.save(); g.translate(...r.W1); g.scale(1, 1); o.tigela(); g.restore(); } mao(r.W1, o.palma); }
    return r;
  } finally { Object.assign(CK_, old); g.restore(); LD = 1; }
}
// perfil com expressão: 'fecha' olhos fechados, 'chora' olhos fechados e boca aberta, 'fala' boca aberta, 'baixa' olha para baixo, 'triste' sobrancelha triste; lag = lágrima correndo
function dCabeca(quem, r, t, o = {}) {
  const M = quem === 'mika', c = CK_; if (M) cabecaG(r, o.ex ?? 2, 'mika'); else cabecaK(r, 0); if (!t) return; const s = M ? 1 : 1.02;
  g.save(); g.translate(r.HD[0], r.HD[1]); g.rotate(r.hr); g.scale(s, s); g.fillStyle = c.skin; g.fill(P([[12, -25], [30, -27], [46, -18], [45, 7], [32, 11], [18, 9]]));
  if (t === 'fecha' || t === 'chora') { ln(P([[17, -1], [29, 6], [43, 0]], false), INK, 4.5); ln(P([[22, 11], [31, 13], [40, 9]], false), 'rgba(214,240,252,.9)', 3); } else { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(31, -1, 10, 6.5, 0, 0, 7); g.fill(); g.fillStyle = M ? '#2a1712' : '#5a3418'; g.beginPath(); g.ellipse(33, t === 'baixa' ? 2.5 : -.5, 5, 6, 0, 0, 7); g.fill(); g.fillStyle = '#120c14'; g.beginPath(); g.arc(34, t === 'baixa' ? 3 : 0, 2.4, 0, 7); g.fill(); g.fillStyle = c.skin; if (t === 'baixa') g.fill(P([[16, -14], [44, -14], [45, -3], [30, -4], [17, -1]])); ln(P(t === 'baixa' ? [[17, -1], [30, -4], [44, -3]] : [[17, -3], [29, -9], [43, -5]], false), INK, 4.5); }
  ln(P([[14, -19], [28, -24], [44, -14]], false), M ? c.cabd : c.haird, 6);
  if (t === 'fala' || t === 'chora') { g.fillStyle = c.skin; g.fill(P([[24, 22], [44, 20], [46, 42], [28, 44]])); const m = P(t === 'chora' ? [[27, 28], [38, 24], [46, 32], [43, 43], [31, 43]] : [[30, 28], [39, 26], [45, 31], [41, 39], [32, 38]]); g.fillStyle = '#6a2422'; g.fill(m); ln(m, INK, 3.2); }
  if (o.lag != null) dLagrima(31, 14, o.lag % 1, .75); g.restore();
}
// mãos levadas a pontos do mundo
function dMaos(quem, p, X, dir, m1, m2) { const e = quem === 'mika' ? .95 : 1, S = dCorpo(quem, p).S, L = m => [dir * (m[0] - X) / e - S[0], m[1] / e - S[1]], q = { ...p }; if (m1) [q.gx, q.gy] = L(m1); if (m2) q.solta = L(m2); return q; }
