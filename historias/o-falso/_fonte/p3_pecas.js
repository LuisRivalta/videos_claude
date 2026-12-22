// [CLAUDE-CODE-AUDIT]
// ID                 : 20261222-123643-2697
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Pecas da Parte 3
// Assunto            : Desenhos novos usados so na Parte 3
// Origem             : solicitacao do usuario
// Motivo             : A Parte 3 precisava de pecas que nao existiam: Kaito com a espada na direita e o braco ferido, Dozan, Yori, arqueiros, arco do sol
// Criado em          : 2026-12-22 11:41:33
// Ultima modificacao : 2026-12-22 12:36:43
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// O Falso: peças novas da Parte 3. Só a Parte 3 carrega este arquivo.

// ================= Kaito ferido: espada na mão DIREITA (a de longe, com ele virado para a esquerda) e o braço esquerdo, o de perto, caído =================
// Pose igual à do kaito(), mais ax, ay = onde fica a mão esquerda, a partir do ombro (números, para a trilha interpolar). Sempre fase 2.
const bCAI = { ax: -8, ay: 212 };
function corpoM(pose) {
  const p = { ...bCAI, ...pose }, r = corpo({ ...p, solta: [p.ax, p.ay] }, 2), [E2, W2] = ik(r.S2, r.G, 116, 112, 1), [E1, W1] = ik(r.S1, r.G2, 116, 112, 1);
  return { ...r, G: W2, E1, W1, E2, W2 };
}
// ombreira amassada: uma peça só, usada de lado, de frente e de costas. Origem no ombro.
function sodeA(x, y, s = 1, rot = 0, v = 0, esp = 1) {
  const c = CK_; g.save(); g.translate(x, y); g.rotate(rot); g.scale(s * esp, s);
  const cor = (a, b, w = 4.5) => ln(P([a, b], false), c.cord, w), placa_ = (px, py, r, w, h) => { g.save(); g.translate(px, py); g.rotate(r); sh(P([[-w, -h * .5, 1], [0, -h * .72], [w, -h * .5, 1], [w + 2, h * .5, 1], [0, h * .3], [-w - 2, h * .5, 1]]), c.arm, c.armd, 4, 8, -6); for (const k of [-.55, 0, .55]) cor([k * w - 5, -h * .2], [k * w + 5, h * .22]); g.restore(); };
  const b = Math.sin(v * 3.1) * .05; placa_(-31, 73, .78 + b, 40, 25);                     // a última pende por um canto só
  placa_(20, 47, -.5, 45, 27);                                                              // esta entortou para a frente, por cima do braço
  sh(P([[-50, -4, 1], [-22, 6], [-5, 25, 1], [16, 4], [47, -14, 1], [53, 14, 1], [18, 34], [-4, 54, 1], [-24, 36], [-54, 24, 1]]), c.arm, c.armd, 4, 8, -6); cor([-38, 6], [-29, 18]); cor([30, 2], [40, 12]);
  sh(P([[-47, -36, 1], [-24, -42], [-13, -27, 1], [-3, -5, 1], [9, -24, 1], [27, -48], [52, -41, 1], [56, -14, 1], [22, 0], [-2, 24, 1], [-22, 4], [-53, -5, 1]]), c.arm, c.armd, 4.5, 8, -6);
  if (!SIL) { ln(P([[-13, -27], [-3, -5], [-1, 18]], false), '#2a070b', 5.5); ln(P([[9, -24], [-3, -5], [-26, 0]], false), '#2a070b', 4); ln(P([[-9, -25], [1, -7]], false), '#e0a08c', 3.6); ln(P([[-5, 25], [-3, 50]], false), '#2a070b', 4.5); }
  cor([-40, -26], [-31, -14]); cor([32, -34], [42, -22]);
  const q = Math.sin(v * 3.4) * 5; ln(P([[50, -36], [66, -22], [60 + q, 2], [70 + q * 1.5, 24], [63 + q * 2, 44]], false), INK, 9); ln(P([[50, -36], [66, -22], [60 + q, 2], [70 + q * 1.5, 24], [63 + q * 2, 44]], false), c.cord, 5);   // cordão arrebentado
  g.restore();
}
const olhoFechado = r => { const c = CK_; g.save(); g.translate(r.HD[0], r.HD[1]); g.rotate(r.hr); g.scale(1.02, 1.02); g.fillStyle = c.skin; g.beginPath(); g.ellipse(30, -7, 17, 14.5, .12, 0, 7); g.fill(); ln(P([[17, 0], [30, 5], [43, -1]], false), INK, 5); ln(P([[14, -21], [30, -15], [45, -9]], false), c.haird, 6.5); ln(P([[20, 9], [30, 12], [38, 9]], false), 'rgba(120,70,60,.7)', 3); g.restore(); };
function kaitoM(pose, dir = -1, v = 0, o = {}) {
  const r = corpoM(pose), c = CK_, B = r.B, cs = Math.cos(r.L), sn = Math.sin(r.L), T = (x, y) => [r.H[0] + x * B.tw * cs + y * sn, r.H[1] + x * B.tw * sn - y * cs], Z = (x, y) => [r.H[0] + x * cs + y * sn, r.H[1] + x * sn - y * cs], guard = r.p.hp > .3;
  g.save(); g.scale(dir, 1); LD = dir;
  const arma = () => { g.save(); g.translate(r.G[0], r.G[1]); g.rotate(r.sw * RAD); if (r.len > 4) laminaK(r.len, 'aco'); punho(); g.restore(); };
  bracoK(r.S2, r.E2, r.W2, r, true); if (!guard) { arma(); maoK(r.W2, r); }
  peK(r.A2, r.p.by, true); pernaK([r.H[0] - 9, r.H[1]], r.K2, r.A2, r, true);
  if (guard) arma();
  sh(limb([r.M[0], r.M[1]], [r.M[0] + r.su[0] * 262, r.M[1] + r.su[1] * 262], 10.5, 8.5), '#26222c', '#121016', 4, 3, -5);
  peK(r.A1, r.p.fy, false); pernaK([r.H[0] + 7, r.H[1]], r.K1, r.A1, r, false);
  sh(P([T(-38, -16), T(-41, 60), T(-46, 130), T(-40, 182), T(0, 202), T(38, 184), T(48, 130), T(39, 60), T(40, -16)]), c.pano, c.panod, 4.5, 11, -8);
  sh(P([[...T(-4, 204), 1], T(26, 160), [...T(30, 70), 1], T(12, 122), [...T(-14, 194), 1]]), c.skin, c.skd, 3.5, 3, -3); ln(P([T(8, 202), T(33, 160), T(36, 60)], false), c.panod, 6);
  sh(P([[...T(-42, 0), 1], [...T(-42, 34), 1], T(0, 30), [...T(41, 34), 1], [...T(41, 0), 1], T(0, -4)]), c.obi, c.obd, 4.5, 8, -6);
  const w = 59, y0 = 34, y1 = 156;            // a mesma armadura justa do kaito() fase 2
  for (let i = 0; i < 3; i++) sh(P([[...Z(-w + i * 34, y0 + 4), 1], [...Z(-w + 32 + i * 34, y0 + 4), 1], [...Z(-w + 36 + i * 36, y0 - 74), 1], [...Z(-w - 6 + i * 36, y0 - 74), 1]]), c.arm, c.armd, 4, 6, -6);
  for (let i = 0; i < 3; i++) for (const yy of [-22, -46]) ln(P([Z(-w + 4 + i * 35, y0 + yy), Z(-w + 30 + i * 35, y0 + yy)], false), c.cord, 4);
  sh(P([[...Z(-w, y0), 1], Z(-w - 3, 90), [...Z(-w + 4, y1), 1], Z(0, y1 + 18), [...Z(w - 2, y1), 1], Z(w + 5, 92), [...Z(w, y0), 1], Z(0, y0 - 8)]), c.arm, c.armd, 4.5, 13, -8);
  for (let i = 1; i < 4; i++) { const y = lerp(y0, y1, i / 4.2); ln(P([Z(-w, y + 2), Z(0, y - 8), Z(w + 2, y + 2)], false), 'rgba(35,6,10,.65)', 4.5); for (const x of [-34, -12, 12, 34]) ln(P([Z(x - 4, y - 8), Z(x + 4, y + 4)], false), c.cord, 4); }
  for (const x of [16, 25, 34]) ln(P([Z(x - 5, y1 - 40), Z(x + 5, y1 - 13)], false), '#d98d74', 4.5); ln(P([Z(8, y1 - 34), Z(26, y1 - 24), Z(43, y1 - 30)], false), '#d98d74', 3); ln(P([Z(10, y1 - 20), Z(28, y1 - 28), Z(42, y1 - 18)], false), '#d98d74', 3);
  ln(P([Z(-26, y1 + 2), T(-18, 192)], false), c.arm, 11); ln(P([Z(30, y1 + 2), T(22, 190)], false), c.arm, 11);
  cabecaK(r, r.p.ex); if (o.dor) olhoFechado(r);
  if (guard) { g.save(); g.translate(r.G[0], r.G[1]); g.rotate(r.sw * RAD); punho(); g.restore(); maoK(r.W2, r); }
  if (o.meio) { g.save(); g.scale(dir, 1); LD = 1; o.meio(); LD = dir; g.restore(); }   // o que fica entre o corpo e o braço de perto (o porrete na ombreira)
  bracoK(r.S1, r.E1, r.W1, r, false); maoK(r.W1, r);
  const a = Math.atan2(r.E1[1] - r.S1[1], r.E1[0] - r.S1[0]) - PI / 2; sodeA(r.S1[0] - 5, r.S1[1] + 4, .98, a * .5 + (o.sodeRot || 0), v);
  g.restore(); LD = 1; return r;
}
// de frente, na ponte: rosto com a máscara, os três riscos raspados, ombreira esquerda (direita da tela) amassada e o braço dela caído. o.mao = [x, y] da mão direita; o.dedos 'pega' | 'palma' | 'solta'
function bustoP(x, y, s, v = 0, o = {}) {
  const c = CK_; g.save(); g.translate(x, y); g.scale(s, s); bracoF(1, [166, 690], c, { S: [148, 292], a: 205, b: 195, e: 38, dobra: -1 }); if (!o.mao) bracoF(-1, [-172, 682], c, { S: [-148, 292], a: 205, b: 195, e: 38, dobra: -1 });
  sh(P([[-118, 214, 1], [-60, 206], [0, 232], [60, 206], [118, 214, 1], [130, 380], [122, 1400, 1], [-122, 1400, 1], [-130, 380]]), c.arm, c.armd, 6, 20, -10); for (let i = 0; i < 13; i++) { const yy = 268 + i * 62; ln(P([[-122, yy], [0, yy + 9], [122, yy]], false), 'rgba(35,6,10,.65)', 6); if (i > 1) for (let j = -4; j <= 4; j++) ln(P([[j * 25 - 5, yy - 6], [j * 25 + 5, yy + 12]], false), c.cord, 5); }
  riscosPeito(); rostoK(0, 0, 1, 2, o.ex || 'foco', o);
  if (!o.mao) sodeF(-1); ln(P([[66, 176], [104, 206], [150, 214]], false), INK, 15); ln(P([[66, 176], [104, 206], [150, 214]], false), c.cord, 9); sodeA(158, 262, 1.62, -.06, v); if (!o.solto) noCordao(100, 206);
  if (o.mao) { bracoF(-1, o.mao, c, { S: [-148, 292], a: o.a || 205, b: o.b || 195, e: 38, dobra: -1, mao: o.dedos || 'pega', eixo: o.eixo || 0 }); sodeF(-1); }
  g.restore();
}
function sodeF(k) { const c = CK_; for (let i = 3; i >= 0; i--) sh(P([[k * 104, 196 + i * 46, 1], [k * 196, 214 + i * 46, 1], [k * 206, 262 + i * 46, 1], [k * 110, 244 + i * 46, 1]]), c.arm, c.armd, 5, 8, -7); for (let i = 0; i < 4; i++) for (const q of [128, 156, 184]) ln(P([[k * q - 5, 210 + i * 46 + (q - 104) * .2], [k * q + 5, 226 + i * 46 + (q - 104) * .2]], false), c.cord, 5); }
function noCordao(x, y) { const c = CK_; for (const [a, b] of [[-26, 26], [18, 34]]) { ln(P([[x, y], [x + a * .5, y + b * .4], [x + a, y + b]], false), INK, 13); ln(P([[x, y], [x + a * .5, y + b * .4], [x + a, y + b]], false), c.cord, 8); } sh(limb([x - 9, y], [x + 9, y + 2], 11, 11), c.cord, '#b3935a', 4, 3, -4); }
function riscosPeito() { g.fillStyle = '#6f1f21'; g.fill(P([[-66, 262], [0, 250], [66, 262], [72, 330], [60, 382], [-60, 382], [-72, 330]])); for (const k of [-34, 0, 34]) ln(P([[k + 6, 272], [k - 6, 320], [k + 2, 370]], false), '#e6d6ae', 15); for (let i = 0; i < 26; i++) { const a = -64 + hash(i) * 122, b = 266 + hash(i + 40) * 104; ln(P([[a, b], [a + 26 + hash(i + 8) * 16, b - 14 - hash(i + 4) * 16]], false), i % 3 ? '#6f1f21' : '#b06a58', 4.5); } }
// de costas, em pé: o furo em meia-lua no mesmo lugar do costasK; a ombreira esquerda (esquerda da tela) amassada
const bFURO = { x: 8, y: 6, s: 1.32 };        // onde fica o furo, nas medidas do costasM
function costasM(x, y, s, v = 0, o = {}) {
  const c = CK_; g.save(); g.translate(x, y); g.scale(s, s);
  if (o.pernas) { sh(limb([-70, 100], [-214, 176], 13, 10), '#26222c', '#121016', 5, 3, -5); for (const k of [-1, 1]) { sh(P([[k * 26, 448], [k * 62, 440], [k * 84, 462], [k * 66, 478, 1], [k * 24, 478, 1]]), c.skin, c.skd, 4.5, 4, -5); sh(limb([k * 52, 330], [k * 50, 440], 27, 20), c.ferro, c.ferrod, 5, 8, -6); for (const q of [362, 398]) ln(P([[k * 52 - 24, q], [k * 52 + 24, q]], false), c.cord, 5); sh(P([[k * 4, 110, 1], [k * 92, 110, 1], [k * 104, 250], [k * 94, 346], [k * 52, 368], [k * 12, 340], [k * 3, 220]]), c.hak, c.hakd, 5, 13, -8); }
    for (let i = -1; i < 2; i++) { sh(P([[i * 62 - 32, 104, 1], [i * 62 + 32, 104, 1], [i * 68 + 36, 196, 1], [i * 68 - 36, 196, 1]]), c.arm, c.armd, 5, 8, -8); for (const yy of [140, 168]) ln(P([[i * 66 - 27, yy], [i * 66 + 27, yy]], false), c.cord, 4); } }
  sh(P([[-34, -150], [34, -150], [40, -96, 1], [-40, -96, 1]]), c.skd, c.skd, 5);
  bracoF(-1, [-140, 178], c, { S: [-112, -56], a: 128, b: 122, e: 27, dobra: -1, mao: 'solta' }); bracoF(1, o.maoD || [142, 176], c, { S: [112, -56], a: 128, b: 122, e: 27, dobra: -1, mao: 'solta' });
  sh(P([[-104, -92, 1], [-40, -112], [40, -112], [104, -92, 1], [112, 0], [100, 118, 1], [0, 128], [-100, 118, 1], [-112, 0]]), c.arm, c.armd, 6, 20, -10);
  for (let i = 0; i < 5; i++) { const yy = -66 + i * 40; ln(P([[-108, yy], [0, yy + 9], [108, yy]], false), 'rgba(35,6,10,.65)', 6); for (let j = -4; j <= 4; j++) ln(P([[j * 22 - 5, yy - 5], [j * 22 + 5, yy + 12]], false), c.cord, 5); }
  g.save(); g.translate(bFURO.x, bFURO.y); g.scale(bFURO.s, bFURO.s); const m = new Path2D(MEIALUA); g.strokeStyle = '#2a070b'; g.lineWidth = 17; g.lineJoin = 'round'; g.stroke(m); g.fillStyle = '#f4ead2'; g.fill(m); g.save(); g.clip(m); g.fillStyle = '#c9b88f'; g.translate(-7, 7); g.fill(m); g.restore(); for (const [a, b] of [[[-36, -48], [-62, -62]], [[27, 48], [22, 76]], [[42, -6], [66, -12]], [[34, -34], [50, -50]]]) ln(P([a, [(a[0] + b[0]) / 2 + 4, (a[1] + b[1]) / 2 - 4], b], false), '#2a070b', 4.5); g.restore();
  g.save(); g.translate(132, -62); g.rotate(-.1); for (let i = 3; i >= 0; i--) sh(P([[-46, -32 + i * 34, 1], [0, -42 + i * 34], [46, -32 + i * 34, 1], [48, 4 + i * 34, 1], [0, 0 + i * 34], [-48, 4 + i * 34, 1]]), c.arm, c.armd, 5, 10, -7); for (let i = 0; i < 4; i++) for (const xx of [-26, 0, 26]) ln(P([[xx - 5, -18 + i * 34], [xx + 5, -5 + i * 34]], false), c.cord, 5); g.restore(); sodeA(-130, -58, 1.3, .05, v, -1);
  sh(P([[-60, -200], [-48, -262], [0, -284], [48, -262], [60, -200], [44, -146], [0, -128], [-44, -146]]), c.hair, c.haird, 6, 12, -10); sh(P([[-20, -262], [-32, -322, 1], [-8, -306], [6, -332, 1], [16, -306], [34, -316, 1], [20, -262]]), c.hair, c.haird, 5, 6, -8); sh(P([[-25, -274, 1], [25, -274, 1], [22, -254, 1], [-22, -254, 1]]), c.arm, c.armd, 4, 4, -4); ln(P([[-54, -190], [0, -176], [54, -190]], false), c.cord, 8);
  g.restore();
}

// ================= Dozan, chefe do bando: 40 anos, 1,08 pessoa, manto preto, cabelo puxado para trás com um fio branco =================
const bMix = (a, b, k) => { const h = q => [1, 3, 5].map(i => parseInt(q.slice(i, i + 2), 16)), A = h(a), B = h(b); return '#' + A.map((q, i) => Math.round(lerp(q, B[i], clamp(k))).toString(16).padStart(2, '0')).join(''); };
const DOZ_COR = pal => ({ pano: '#33303c', panod: '#1d1b24', calca: '#2b2932', calcad: '#17161c', hak: '#2b2932', hakd: '#17161c', ferro: '#5a4a45', ferrod: '#352a27', faixa: '#7d2026', faixad: '#4d1016', cord: '#c9a86a', skin: bMix('#cf9a72', '#d9d3ca', pal), skd: bMix('#9d6a49', '#a39d9c', pal), obi: '#7d2026', obd: '#4d1016', cab: '#26222a', cabd: '#120f16' });
const DOZ_ESC = 1.08;
function cabecaD(r, ex) {                     // ex 0 = meio sorriso, 1 = branco de susto
  const c = CK_, K = DOZ_COR(0); g.save(); g.translate(r.HD[0], r.HD[1]); g.rotate(r.hr); g.scale(1.04, 1.04); const s = ex > .5;
  sh(P([[-22, 22], [18, 24], [18, 68, 1], [-32, 68, 1]]), c.skd, c.skd, 4);
  sh(P([[-46, -8], [-42, -48], [-6, -66], [34, -52], [44, -28, 1], [36, 0], [-20, 32], [-42, 20]]), K.cab, K.cabd, 4.5, 8, -8);
  sh(P([[2, -44], [36, -40], [46, -16], [45, -5], [59, 11, 1], [47, 18], [50, 25, 1], [45, 30], [45, 44], [34, 54], [4, 46], [-14, 24], [-18, -8]]), c.skin, c.skd, 4.5, 8, -10); sh(P([[-20, -6], [-6, -8], [-4, 10], [-14, 18], [-22, 8]]), c.skin, c.skd, 3.5, 3, -3);
  sh(P([[-44, 8], [-52, -30], [-26, -66], [12, -70], [42, -50], [46, -34, 1], [18, -44], [-2, -26], [-12, -6], [-22, 14, 1]]), K.cab, K.cabd, 4.5, 8, -8); ln(P([[-34, -38], [-8, -56], [26, -52]], false), '#cfcad2', 5.5); ln(P([[-36, -22], [-10, -36], [6, -42]], false), K.cabd, 4);
  sh(P([[-44, -12], [-62, -8], [-88, 14], [-104, 48, 1], [-78, 38], [-58, 22], [-42, 10]]), K.cab, K.cabd, 4, 5, -5); ln(P([[-52, -16], [-50, 12]], false), '#7d2026', 8);
  if (!SIL) { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(32, -3, s ? 11 : 10, s ? 9.5 : 4.8, 0, 0, 7); g.fill(); g.fillStyle = '#120c14'; g.beginPath(); g.arc(35, -3, s ? 2.8 : 4, 0, 7); g.fill(); ln(P([[19, -4], [31, s ? -13 : -9], [45, -7]], false), INK, 4.5); ln(P(s ? [[14, -20], [30, -27], [46, -23]] : [[13, -18], [30, -18], [48, -12]], false), K.cabd, 7);
    ln(P(s ? [[34, 33], [41, 31], [48, 33]] : [[27, 32], [38, 33], [49, 26]], false), INK, 4); sh(P([[24, 46], [42, 42], [46, 48], [38, 68, 1], [28, 56]]), K.cab, K.cabd, 3.5, 3, -3); ln(P([[22, 14], [27, 26]], false), c.skd, 4); }
  g.restore();
}
// lança do Dozan: a lâmina é a própria MEIALUA. Origem = centro do desenho da lâmina; o cabo sai da ponta de baixo. L = comprimento do cabo
function meiaLua(k = 1, brilho = 0) {          // só a lâmina
  g.save(); g.scale(k, k); const m = new Path2D(MEIALUA); g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 9 / Math.max(1, k * .55); g.stroke(m); g.fillStyle = '#e9f0f7'; g.fill(m); g.save(); g.clip(m); g.fillStyle = '#93a4b8'; g.translate(-7, 7); g.fill(m); g.restore();
  if (brilho > 0 && brilho < 1) { g.save(); g.clip(m); g.globalCompositeOperation = 'lighter'; const X = lerp(-70, 70, brilho), q = g.createLinearGradient(X - 26, -20, X + 26, 20); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(.5, 'rgba(255,255,255,1)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(-80, -80, 160, 160); g.restore(); } g.restore();
}
const MLK = 1.1;                               // tamanho da lâmina no mundo: o mesmo do furo
// pano: 1 = coberta, 0 = à mostra; desenhada na mão: x = ao longo do cabo (para cima da lança)
function lancaD(pano = 1, v = 0, sobe = 250, desce = 330) {
  sh(P([[-desce, -8, 1], [sobe, -8, 1], [sobe, 8, 1], [-desce, 8, 1]]), '#4b2a22', '#2a1512', 4, 0, -5); for (let i = 0; i < 4; i++) ln(P([[sobe - 60 + i * 13, -8], [sobe - 54 + i * 13, 8]], false), '#c9a86a', 4);
  g.save(); g.translate(sobe, 0); g.rotate(PI / 2); g.translate(-26 * MLK, -46 * MLK); if (pano < 1) meiaLua(MLK); g.restore();   // cabo na ponta de baixo da meia-lua, lâmina para cima
  if (pano > 0) { const q = Math.sin(v * 4) * 4; sh(P([[sobe - 34, -20, 1], [sobe - 10, -34], [sobe + 46, -44], [sobe + 104, -52 + q], [sobe + 122, -28], [sobe + 100, 4], [sobe + 50, 26], [sobe + 2, 26], [sobe - 34, 18, 1]]), '#2a2730', '#131118', 4.5, 4, -8); ln(P([[sobe - 14, -28], [sobe - 14, 24]], false), '#7d2026', 9); ln(P([[sobe + 20, -30], [sobe + 70, -24], [sobe + 100, -34]], false), 'rgba(255,255,255,.16)', 5); sh(P([[sobe - 14, 14, 1], [sobe - 46, 34 + q], [sobe - 74, 26 + q, 1], [sobe - 40, 22]]), '#7d2026', '#4d1016', 3.5, 3, -3); }
}
function dozan(pose, dir = 1, v = 0, o = {}) {
  const old = { ...CK_ }, q = { ...DOZ_COR(o.pal || 0) }; Object.assign(CK_, q); let r; g.save(); g.scale(DOZ_ESC, DOZ_ESC);
  try { r = kaito({ gx: 78, gy: 96, sw: -88, pega: 0, solta: [6, 196], ...pose }, 2, dir, v, { semArmadura: true, semBainha: true, arma: 'x', armaFn: () => lancaD(o.pano === undefined ? 1 : o.pano, v), cabeca: cabecaD, bandoleira: (a, T) => {
    const w = Math.sin(v * 2.4) * 9, h = [a.H[0] - 70 + w + (o.vento || 0), Math.min(-70, a.H[1] + 200)]; sh(P([[...T(16, 206), 1], T(36, 186), T(40, 120), [...T(30, 20), 1], [a.H[0] + 40, a.H[1] + 130], [a.H[0] + 26, h[1] + 4, 1], [a.H[0] - 20, h[1] + 14], [h[0] - 34, h[1] - 2, 1], [h[0] - 26, a.H[1] + 80], T(-62, 60), T(-58, 150), T(-34, 204)]), '#1e1b25', '#0d0b12', 5, 12, -8);
    ln(P([T(-40, 150), [a.H[0] - 58, a.H[1] + 20], [h[0] - 4, h[1] - 14]], false), 'rgba(255,255,255,.09)', 6); ln(P([[...T(16, 206)], T(36, 186), T(40, 120), T(30, 20), [a.H[0] + 40, a.H[1] + 130], [a.H[0] + 26, h[1] + 4]], false), '#7d2026', 5); sh(P([T(-40, 176), T(-30, 212), T(4, 218), T(30, 202), T(22, 182), T(-10, 190)]), '#3a3340', '#1c1822', 4, 4, -5); }, ...o.k }); } finally { Object.assign(CK_, old); g.restore(); } return r;
}
// rosto de frente do Dozan. o: pal 0..1 (cor saindo), ex 0 seguro .. 1 choque, boca 0..1 (falando), treme (px)
function rostoD(x, y, s, o = {}) {
  const c = DOZ_COR(o.pal || 0), ch = clamp(o.ex || 0), f = o.f || 0, tr = o.treme || 0; g.save(); g.translate(x + (hash(f) - .5) * tr, y + (hash(f + 5) - .5) * tr); g.scale(s, s);
  for (const k of [-1, 1]) if (!(o.semBraco === k)) bracoF(k, [k * 172, 640], { ...c, pano: '#26222d', panod: '#110f16' }, { S: [k * 132, 268], a: 200, b: 190, e: 44, dobra: -1 });
  sh(P([[-190, 1300, 1], [-176, 250], [-120, 190], [-46, 150], [46, 150], [120, 190], [176, 250], [190, 1300, 1]]), '#1e1b25', '#0d0b12', 6, 16, -10); sh(P([[-60, 158, 1], [60, 158, 1], [34, 330], [0, 420, 1], [-34, 330]]), '#3a3340', '#1c1822', 5, 8, -6); for (const k of [-1, 1]) ln(P([[k * 62, 152], [k * 40, 320], [0, 440]], false), '#7d2026', 11);
  sh(P([[-34, 80], [34, 80], [40, 170], [0, 220, 1], [-40, 170]]), c.skin, c.skd, 5, -4, -26); for (const k of [-1, 1]) sh(P([[k * 30, 134], [k * 74, 150], [k * 88, 196], [k * 40, 206], [k * 22, 176]]), '#3a3340', '#1c1822', 5, 6, -6);
  sh(P([[-88, 10], [-86, -78], [-44, -128], [44, -128], [86, -78], [88, 10], [78, 48], [-78, 48]]), c.cab, c.cabd, 5, 8, -8); for (const k of [-1, 1]) sh(P([[k * 74, -8], [k * 92, -14], [k * 90, 26], [k * 74, 36]]), c.skin, c.skd, 4.5, 3, -4);
  sh(P([[-76, -60], [-79, 14], [-68, 70], [-38, 114], [0, 128], [38, 114], [68, 70], [79, 14], [76, -60], [0, -106]]), c.skin, c.skd, 5, 11, -7);
  for (const k of [-1, 1]) { g.save(); g.translate(k * 36, 12); g.scale(k, 1); const a = lerp(.6, 1.22, ch), q = P([[-25, 5, 1], [-8, -17 * a], [14, -16 * a], [27, -5, 1], [12, 11 * a + 2], [-10, 11 * a + 2]]); g.fillStyle = '#fffaf3'; g.fill(q); g.save(); g.clip(q); const R = lerp(12, 7.6, ch); g.fillStyle = '#4c3a2e'; g.beginPath(); g.arc(1, -1, R, 0, 7); g.fill(); g.fillStyle = '#120c14'; g.beginPath(); g.arc(1, -1, lerp(5.6, 3, ch), 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(1 - k * 4, -5, 2.6, 0, 7); g.fill(); g.restore();
    ln(P([[-26, 6], [-9, -18 * a], [14, -18 * a], [30, -7]], false), INK, 6.5); ln(P([[-14, 15 + 8 * ch], [4, 20 + 8 * ch], [20, 13 + 6 * ch]], false), c.skd, 3.6); ln(P([[-28, lerp(-17, -34, ch)], [2, lerp(-28, -43, ch)], [31, lerp(-32, -32, ch)]], false), c.cabd, 10); g.restore(); }
  ln(P([[4, 26], [10, 52], [-3, 57]], false), c.skd, 4.5); for (const k of [-1, 1]) ln(P([[k * 26, 58], [k * 40, 74], [k * 42, 90]], false), c.skd, 4);
  const b = o.boca || 0; if (b > .05) { const m = P([[-17, 82], [0, 78 - 2 * b], [17, 82], [13, 84 + 15 * b], [-13, 84 + 15 * b]]); g.fillStyle = '#4a1518'; g.fill(m); ln(m, INK, 4.5); } else ln(P(ch < .5 ? [[-20, 83], [0, 87], [26, lerp(72, 82, ch * 2)]] : [[-17, 86], [0, 83], [17, 86]], false), INK, 5.5);
  sh(P([[-20, 106 + 6 * b], [0, 101 + 6 * b], [20, 106 + 6 * b], [14, 138], [0, 160, 1], [-14, 138]]), c.cab, c.cabd, 4.5, 5, -5);
  sh(P([[-93, 30, 1], [-97, -48], [-64, -118], [0, -140], [64, -118], [97, -48], [93, 30, 1], [82, -26], [64, -72], [0, -92], [-64, -72], [-82, -26]]), c.cab, c.cabd, 5, 10, -10); for (const a of [-52, -24, 24, 52]) ln(P([[a, -84 - (52 - Math.abs(a)) * .1], [a * .72, -108], [a * .4, -132]], false), c.cabd, 4); ln(P([[-38, -86], [-30, -110], [-18, -132]], false), '#d8d3dc', 9);
  sh(P([[-20, -134], [-15, -164], [0, -172], [15, -164], [20, -134]]), c.cab, c.cabd, 4.5, 5, -5); if (ch > .6) { const k = tl(ch, .6, 1); sh(P([[58, -50 + 30 * k, 1], [66, -32 + 30 * k], [58, -24 + 30 * k], [50, -32 + 30 * k]]), '#d8f0fa', '#92c4dc', 3, 2, -2); }
  g.restore();
}

// ================= Yori: 55 anos, chapéu de palha, cicatriz no queixo =================
const YORI = { pano: '#6b6a5c', panod: '#46453a', calca: '#4a4338', calcad: '#2f2a22', skin: '#c98f66', skd: '#976343', obi: '#2f2c28', obd: '#1b1916', cab: '#8d8a86', cabd: '#5f5c59', esc: 1 };
const comYori = (tipo, fn) => { const old = GENTE[tipo]; GENTE[tipo] = YORI; try { return fn(); } finally { GENTE[tipo] = old; } };
const yori = (pose, dir, v, o = {}) => comYori('chapeu', () => pessoa('chapeu', { ex: 2, ...pose }, dir, v, { cabeca: (r, ex) => { cabecaG(r, ex, 'chapeu'); g.save(); g.translate(r.HD[0], r.HD[1]); g.rotate(r.hr); ln(P([[26, 36], [36, 48]], false), '#7a3b30', 4.5); g.restore(); }, ...o }));
function rostoY(x, y, s, k, v = 0) {           // k 0 = chapéu tapando o rosto, 1 = rosto à mostra
  comYori('homem', () => rostoG(x, y, s, 'homem', 'serio', { frente: () => { ln(P([[14, 92], [26, 104], [22, 116]], false), '#7a3b30', 6); for (const q of [-1, 1]) ln(P([[q * 62, 30], [q * 52, 40]], false), YORI.skd, 4); g.save(); g.translate(0, lerp(80, 0, k)); g.scale(1, lerp(1.45, 1, k)); sh(P([[-178, -26, 1], [0, -200, 1], [178, -26, 1], [72, -44], [0, -48], [-72, -44]]), '#c9a45c', '#8f6f35', 5.5, 16, -12); for (const a of [-110, -55, 0, 55, 110]) ln(P([[a * .1, -186], [a, -56]], false), 'rgba(90,62,28,.45)', 4); g.restore(); } }));
}

// ================= arqueiros e flechas =================
function flecha(L = 190, so = 0) {             // origem no meio; ponta para +x. so 1 = metade da frente, 2 = metade de trás
  const a = so === 2 ? -L / 2 : so === 1 ? 0 : -L / 2, b = so === 2 ? 0 : L / 2; ln(P([[a, 0], [b, 0]], false), INK, 10); ln(P([[a, 0], [b, 0]], false), '#a87446', 5.5);
  if (so !== 2) sh(P([[b - 2, -9, 1], [b + 26, 0, 1], [b - 2, 9, 1]]), '#dfe6ee', '#8f9db0', 3.4, 0, -4); if (so !== 1) for (const k of [-1, 1]) sh(P([[a - 6, k * 2, 1], [a - 16, k * 13, 1], [a + 20, k * 13, 1], [a + 34, k * 2, 1]]), '#f2ead6', '#b9ad92', 3, 2, -2);
}
function arqueiro(i, puxa, solto, v, desce = 0) {   // puxa 0..1 estica a corda; solto = flecha já saiu; desce 0..1 abaixa o arco
  const p = { h: 318, l: lerp(-4, 4, desce), f: 64, b: -70, hd: 2, gx: lerp(lerp(150, 6, puxa), 60, desce), gy: lerp(-20, 150, desce), sw: 0, pega: 0, solta: [lerp(182, 120, desce), lerp(-62, 130, desce)], ex: desce > .5 ? 1 : 0 }, r = corpo(p, 1), a = lerp(-.24, 1.05, desce), [X, Y] = r.G2, K = puxa * (1 - desce);
  g.save(); g.translate(X, Y); g.rotate(a); const c = [[-34 - 16 * K, -168, 1], [-16, -150], [6, -70], [9, 0], [6, 70], [-16, 150], [-34 - 16 * K, 168, 1]]; ln(P(c, false), INK, 17); ln(P(c, false), '#7a4d2c', 10); ln(P([[6, -22], [9, 0], [6, 22]], false), '#a5342c', 12); g.restore();
  const R = (x, y) => [X + x * Math.cos(a) - y * Math.sin(a), Y + x * Math.sin(a) + y * Math.cos(a)], t1 = R(-34 - 16 * K, -168), t2 = R(-34 - 16 * K, 168), m = solto || desce > 0 ? R(-34, 0) : r.G;
  bandido({ ...p }, i, 1, v, { semLanca: true }); ln(P([[...t1], [...m, 1]], false), '#f3ecd9', 4); ln(P([[...m], [...t2]], false), '#f3ecd9', 4); if (!solto) { g.save(); g.translate((r.G[0] + X) / 2 + 24, (r.G[1] + Y) / 2); g.rotate(Math.atan2(Y - r.G[1], X - r.G[0])); flecha(225); g.restore(); }
}

// ================= interface: arco do sol (canto alto direito). k 0..1 no caminho; 1 = pôr do sol =================
function arcoSol(k, pulsa = 0, texto = 0, entra = 1) {
  if (entra <= 0) return; g.save(); g.translate(926, 262); g.globalAlpha = clamp(entra); const s = lerp(.6, 1, eout(clamp(entra))) * (1 + .1 * pulsa); g.scale(s, s); g.fillStyle = 'rgba(27,20,32,.78)'; g.beginPath(); g.roundRect(-128, -120, 256, texto > 0 ? 184 : 146, 20); g.fill();
  const R = 92, p = a => [Math.cos(PI + PI * a) * R, Math.sin(PI + PI * a) * R]; g.lineCap = 'round'; g.lineWidth = 9; g.strokeStyle = 'rgba(244,234,210,.35)'; g.beginPath(); g.arc(0, 0, R, PI, 2 * PI); g.stroke(); g.strokeStyle = '#ffd257'; g.beginPath(); g.arc(0, 0, R, PI, PI + PI * k); g.stroke(); ln(P([[-112, 6], [112, 6]], false), 'rgba(244,234,210,.6)', 5);
  g.fillStyle = '#e8503a'; g.beginPath(); g.arc(R, 0, 13 + 7 * pulsa, 0, 7); g.fill(); ln(P([[R, -26 - 6 * pulsa], [R, 20]], false), '#ff8a5c', 6); const [x, y] = p(k); g.fillStyle = 'rgba(255,190,80,.35)'; g.beginPath(); g.arc(x, y, 32, 0, 7); g.fill(); g.fillStyle = '#ffb63d'; g.strokeStyle = INK; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 20, 0, 7); g.fill(); g.stroke();
  if (texto > 0) { g.globalAlpha *= clamp(texto); txt('PÔR DO SOL', 0, 46, 31, '#ffd257'); } g.restore();
}
const quente = k => { g.fillStyle = `rgba(255,150,60,${.2 * k})`; g.fillRect(0, 0, 1080, 1920); };   // sem 'soft-light': na placa de vídeo ele falhou em um quadro solto da folha (piscaria no vídeo)

// ================= bandidos de frente (quem olha para o Kaito) e o povo de costas =================
ROUPAS.forEach((q, i) => { GENTE['bando' + i] = { ...q, obi: '#33302c', obd: '#1f1d1a', cab: '#2c2526', cabd: '#171213', esc: 1 }; });
function rostoB(x, y, s, i, ex = 'serio', o = {}) { const le = ROUPAS[i % 4].lenco; rostoG(x, y, s, 'bando' + i % 4, ex, { ...o, frente: () => { g.globalAlpha = .3; g.fillStyle = '#2c2526'; g.fill(P([[-66, 60], [-30, 72], [30, 72], [66, 60], [36, 108], [0, 118], [-36, 108]])); g.globalAlpha = 1; sh(P([[-98, 0, 1], [-98, -50], [-66, -122], [0, -142], [66, -122], [98, -50], [98, 0, 1], [78, -34], [0, -48], [-78, -34]]), le, bMix(le, '#1b1420', .35), 5, 10, -10); sh(P([[88, -20], [122, -4, 1], [116, 18, 1], [90, 8]]), le, bMix(le, '#1b1420', .35), 4, 4, -4); } }); }
function costasG(x, y, s, tipo) {              // busto de costas: cabelo, lenço ou chapéu, e os ombros até sair do quadro
  const c = GENTE[tipo], cr = tipo === 'menino'; g.save(); g.translate(x, y); g.scale(s, s); for (const k of [-1, 1]) bracoF(k, [k * 140, 590], c, { S: [k * 100, 232], e: cr ? 30 : 36, dobra: -1 });
  sh(P([[-126, 1300, 1], [-112, 200], [-52, 152], [52, 152], [112, 200], [126, 1300, 1]]), c.pano, c.panod, 5, 14, -8); ln(P([[0, 170], [-4, 700]], false), c.panod, 5); sh(P([[-32, 70], [32, 70], [38, 160], [-38, 160]]), c.skd, c.skd, 5); sh(P([[-56, 158], [0, 140], [56, 158], [40, 178], [0, 170], [-40, 178]]), c.pano, c.panod, 4.5, 5, -5);
  if (tipo === 'mika') { sh(P([[-90, 20], [-92, -60], [-50, -128], [0, -142], [50, -128], [92, -60], [90, 20], [60, 84], [0, 110, 1], [-60, 84]]), LENCO[0], LENCO[1], 5, 12, -10); ln(P([[-80, 34], [0, 66], [80, 34]], false), LENCO[1], 5); for (const k of [-1, 1]) sh(P([[0, 74], [k * 26, 96], [k * 34, 146, 1], [k * 12, 132], [0, 100]]), LENCO[0], LENCO[1], 4, 4, -4); }
  else if (tipo === 'chapeu') { sh(P([[-74, -40], [-70, 50], [-40, 92], [40, 92], [70, 50], [74, -40]]), c.cab, c.cabd, 5, 9, -9); sh(P([[-172, -16, 1], [0, -190, 1], [172, -16, 1], [80, 12], [0, 18], [-80, 12]]), '#d9b56e', '#a8833f', 5.5, 18, -12); for (const a of [-110, -55, 0, 55, 110]) ln(P([[a * .1, -176], [a, 4]], false), 'rgba(110,80,35,.45)', 4); }
  else { sh(P([[-86, 10], [-88, -60], [-50, -122], [0, -134], [50, -122], [88, -60], [86, 10], [58, 82], [0, 98], [-58, 82]]), c.cab, c.cabd, 5, 12, -10); if (tipo === 'mulher') { sh(P([[-44, 10], [-50, -34], [0, -58], [50, -34], [44, 10], [0, 30]]), c.cab, c.cabd, 5, 8, -8); ln(P([[-66, -40], [66, 6]], false), '#d9b45c', 7); } else sh(P([[-24, -120], [-30, -160], [0, -174], [30, -160], [24, -120]]), c.cab, c.cabd, 5, 7, -7); }
  g.restore();
}
// bandeira do bando, com os três riscos INTEIROS; origem no pé do mastro
function bandeira(v, alt = 700, L = 260, H = 210, abre = 1) {
  sh(P([[-7, 0, 1], [-7, -alt, 1], [7, -alt, 1], [7, 0, 1]]), '#4b2f24', '#2c1a13', 4, 3, 0); const n = 9, w = (i, q) => Math.sin(v * 5.2 - i * .8 + q) * i * 2.6, X = i => -8 - i * (L / n) * lerp(.35, 1, abre), top = [], bot = []; for (let i = 0; i <= n; i++) { top.push([X(i), -alt + 14 + w(i, 0) + (1 - abre) * i * 12]); bot.unshift([X(i) * .98, -alt + 14 + H + w(i, .5) + (1 - abre) * i * 9]); } top[0][2] = 1; top[n][2] = 1; bot[0][2] = 1; bot[n][2] = 1; sh(P([...top, ...bot]), '#8a2329', '#551318', 5, 10, -9);
  for (let k = 0; k < 3; k++) { const i = 2.4 + k * 2.1, x = X(i), y = -alt + 14 + w(i, .2) + (1 - abre) * i * 11; ln(P([[x + 7, y + H * .2], [x - 6, y + H * .5], [x + 3, y + H * .8]], false), '#e6d6ae', 15); }
}
