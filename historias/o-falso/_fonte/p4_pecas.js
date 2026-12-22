// [CLAUDE-CODE-AUDIT]
// ID                 : 20261222-173621-16e0
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Pecas da parte p4
// Assunto            : Desenhos novos da parte
// Origem             : solicitacao do usuario
// Motivo             : Corrigir roupa e bainha do Kaito, o rosto da confissao e trocar o recap pelos desenhos da Parte 3 nova
// Criado em          : 2026-12-22 16:40:36
// Ultima modificacao : 2026-12-22 17:36:21
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// O Falso: pecas novas da pasta ep04

// ================= a pedra rachada: sempre em x 190 =================
// k 1 = rachada pela porretada; 2 = a borda esfarelou debaixo do escudo; 3 = meia consertada (cenas 17 e 18)
const eRX = 190;
function eRacha(k = 1) {
  if (k <= 0) return; const t = q => q.map(([x, y]) => [eRX + x, y]), risc = q => { ln(P(t(q), false), '#2b282f', 6); ln(P(t(q.map(([x, y]) => [x + 2, y + 3])), false), 'rgba(245,240,230,.35)', 2); };
  if (k >= 2) {                                // falta um pedaço da beirada
    sh(P([[-74, -7, 1], [-58, 14, 1], [-40, 22, 1], [-30, 40, 1], [-8, 46, 1], [4, 58, 1], [30, 50, 1], [44, 30, 1], [62, 24, 1], [78, -7, 1]].map(([x, y, c]) => [eRX + x, y, c])), '#4d4a51', '#2e2b32', 5, 0, 12); g.fillStyle = '#3c393f'; g.fill(P(t([[-46, -5], [0, 6], [50, -5], [34, 14], [0, 24], [-30, 12]])));
    for (const [x, y, s] of [[-82, -9, 9], [84, -8, 11], [98, -6, 6], [-98, -6, 6]]) { g.fillStyle = '#a5a19a'; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(eRX + x - s, y + 5); g.lineTo(eRX + x - s * .4, y - s); g.lineTo(eRX + x + s, y - s * .3); g.lineTo(eRX + x + s * .7, y + 5); g.closePath(); g.fill(); g.stroke(); }
  } else { g.fillStyle = '#4b484d'; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.ellipse(eRX, 0, 52, 9, 0, 0, 7); g.fill(); g.stroke(); risc([[-6, 4], [-16, 22], [4, 34], [-6, 52]]); risc([[26, 4], [40, 20], [34, 34], [48, 52]]); }
  risc([[-52, 0], [-84, 12], [-108, 6], [-134, 22]]); risc([[54, 0], [90, 10], [112, 24], [140, 18]]);
  if (k === 3) { sh(P([[eRX - 66, -7, 1], [eRX - 6, -9, 1], [eRX - 8, 40, 1], [eRX - 52, 38, 1]]), '#cfcabf', '#97928b', 4, 6, -6); }
}

// ================= o gigante da Parte 4: porrete com talho, porrete partido, escudo que muda de lado =================
const ETAL = 128;                              // distância do talho até a mão, na madeira nua antes dos anéis
const eGC = p => gigCorpo({ ...p, esc: [p.esx, p.esy] });
const eEsc = p => { const r = eGC(p); return [(r.G2[0] + 26) * GIG, (r.G2[1] + 14) * GIG]; };          // centro do escudo no mundo
const eTalho = f => { sh(P([[ETAL - 11, -17, 1], [ETAL, -17 + 22 * f, 1], [ETAL + 11, -18, 1]]), '#d9a36c', '#8a5c34', 3.5, 0, 4); };
const eQuebra = [[ETAL + 4, -22, 1], [ETAL - 10, -10, 1], [ETAL + 12, -4, 1], [ETAL - 6, 4, 1], [ETAL + 10, 12, 1], [ETAL - 8, 24, 1]];
function ePorrete(o = {}) {                    // o.talho 0..1; o.parte 'cabo' | 'ponta'
  if (!o.parte) { porrete(); if (o.talho) eTalho(o.talho); return; }
  const c = o.parte === 'cabo', q = P([...eQuebra, ...(c ? [[-200, 60, 1], [-200, -60, 1]] : [[600, 90, 1], [600, -90, 1]])]); g.save(); g.clip(q); porrete(); g.restore();
  ln(P(eQuebra, false), INK, 6); sh(P([...eQuebra, ...[...eQuebra].reverse().map(([x, y]) => [x + (c ? -9 : 9), y * .8, 1])]), '#e0b07a', '#a8743f', 0);
}
// o.L = encurtamento do porrete (1 = de lado, perto de 0 = apontando para a câmera); o.porr = opções do porrete; o.fundo = desenha só o porrete, atrás de tudo
function eGig(p, v, o = {}) {
  const L = p.L ?? 1, frente = p.esx > 104, rot = p.er || 0, fn = () => { g.save(); g.scale(L, 1 + .35 * (1 - L)); ePorrete(o.porr); g.restore(); if (L < .5) { const X = PORRETE * L; sh(P([[X + 30, 0], [X + 9, 29], [X - 21, 29], [X - 36, 0], [X - 21, -29], [X + 9, -29]]), '#a8743f', '#7a5230', 5, 4, -5); } };
  if (!frente && !o.semEscudo) { const r = eGC(p); g.save(); g.scale(GIG, GIG); escudoGig(r.G2[0] + 26, r.G2[1] + 14, rot * RAD); g.restore(); }
  return gigante({ ...p, esc: [p.esx, p.esy] }, 1, v, { escudo: frente && !o.semEscudo ? 'mao' : 'fora', escRot: rot, semPorrete: o.semPorrete, k: { armaFn: () => { if (!o.semPorrete) fn(); }, ...(o.k || {}) } });
}
// água: coluna que sobe e cai (a = tempo desde a batida), e a chuva dela em cima da ponte
function eColuna(x, y, a, A = 1) {
  if (a <= 0 || a > 1.5) return; const k = a / 1.5; if (a < 1) { const s = 1 - tl(a, .55, 1), J = [[-1.5, .5, 60], [1.5, .55, 62], [-.85, .78, 76], [.9, .74, 74], [-.3, .92, 84], [.4, 1, 90]]; g.globalAlpha = clamp(s * 1.8); for (const cont of [1, 0]) for (const [d, al, w] of J) { const h = 1000 * A * al * eout(clamp(a / .45)) * (1 - .4 * ein(tl(a, .55, 1))), X = d * 260 * eout(clamp(a / .7)), W = w * (.4 + .6 * s); const q = P([[x - W + d * 40, y + 20, 1], [x - W * .7 + X * .35, y - h * .45], [x - W * .5 + X * .7, y - h * .8], [x + X * 1.05, y - h], [x + W * .3 + X * .9, y - h * .82], [x + W * .8 + X * .4, y - h * .42], [x + W + d * 40, y + 20, 1]]); if (cont) ln(q, INK, 12); else { g.fillStyle = d > 0 ? '#c9e9f1' : '#eaf8fc'; g.fill(q); } } g.globalAlpha = 1; } for (let i = 0; i < 74; i++) { const h1 = hash(i + 3), h2 = hash(i + 41), vx = (h1 - .5) * 620 * A, vy = -(700 + 1250 * h2) * A, X = x + (h1 - .5) * 150 + vx * a, Y = y + vy * a + 1500 * a * a; if (Y > y + 20) continue; const s = (13 + 34 * hash(i + 9)) * (1 - .55 * k); g.fillStyle = i % 4 ? `rgba(232,248,252,${.95 - .5 * k})` : `rgba(120,190,208,${.8 - .5 * k})`; g.beginPath(); g.ellipse(X, Y, s * .8, s * 1.25, vx * .0006, 0, 7); g.fill(); }
  for (let i = 0; i < 3; i++) { const q = tl(a, i * .12, .7 + i * .2); if (q > 0 && q < 1) { g.strokeStyle = `rgba(240,252,255,${.9 * (1 - q)})`; g.lineWidth = 14 * (1 - q) + 3; g.beginPath(); g.ellipse(x, y, 90 + 420 * eout(q), 16 + 50 * eout(q), 0, 0, 7); g.stroke(); } }
}
function eChuva(a, dur = 1.5) {                // na tela inteira
  if (a <= 0 || a > dur) return; const k = Math.sin(PI * clamp(a / dur)); for (let i = 0; i < 90; i++) { const q = (hash(i + 5) + a * (1.5 + hash(i + 8))) % 1, x = hash(i + 77) * 1140 - 30 + q * 20, y = -60 + q * 1330; g.fillStyle = `rgba(226,246,252,${.8 * k})`; g.beginPath(); g.ellipse(x, y, 4, 17, 0, 0, 7); g.fill(); }
  for (let i = 0; i < 26; i++) { const q = (a * 3 + hash(i)) % 1; g.strokeStyle = `rgba(240,252,255,${.8 * k * (1 - q)})`; g.lineWidth = 3; g.beginPath(); g.ellipse(hash(i + Math.floor(a * 3 + hash(i)) * 31) * 1080, 1186, 4 + 20 * q, 2 + 4 * q, 0, 0, 7); g.stroke(); }
}
// o gigante vivo dentro do rio, abraçado na ponta do porrete; dois homens o puxam por uma corda, de cima da ponte
function eBoia(x, y, v, b) {
  const pu = Math.sin(v * 5), m = [[-560, 0], [-690, 1]].map(([X, i]) => [X, i, { ...POSE, h: 288, l: -14 - 6 * pu, gx: 96 - 14 * pu, gy: 96, sw: 60, f: 78, b: -92, pega: -34, ex: 1 }]); for (const [X, i, p] of m) em(X, () => { sombraC(0); bandido(p, i, 1, v, { semLanca: true, armaFn: () => {} }); });
  const M = m.map(([X, , p]) => { const r = corpo(p, 1); return [X + r.G[0], r.G[1]]; }), c = P([M[1], M[0], [-420, -26], [lerp(-420, x, .5), lerp(-20, y, .56)], [x + 96, y - 34]], false); ln(c, INK, 12); ln(c, '#c9ab74', 7);
  const s = Math.sin(v * 2.2) * 6; g.save(); g.translate(x, y + s); g.save(); g.beginPath(); g.rect(-900, -900, 1800, 906); g.clip();
  g.save(); g.translate(120, -14); g.rotate(-.12); g.scale(GIG, GIG); g.translate(-220, 0); ePorrete({ parte: 'ponta' }); g.restore();
  comGig(() => { g.save(); g.scale(GIG, GIG); const r = { HD: [0, -78], hr: -.22, fase: 1 }; sh(P([[-120, 60, 1], [-112, -10], [-64, -44], [10, -46], [58, -16], [66, 60, 1]]), CK_.pano, CK_.panod, 5, 9, -8); cabecaGig(r, 1); sh(limb([44, -4], [120, -22], 25, 21), CK_.skin, CK_.skd, 4.5, 5, -5); sh(limb([112, -34], [128, -4], 19, 19), CK_.faixa, CK_.faixad, 4, 4, -4); g.restore(); });
  g.restore(); for (let i = 0; i < 4; i++) { g.strokeStyle = `rgba(240,252,255,${.85 - i * .18})`; g.lineWidth = 7 - i; g.beginPath(); g.ellipse(20, 6 + i * 9, 220 + i * 46 + 10 * Math.sin(v * 5 + i), 13 + i * 5, 0, .1, PI - .1); g.stroke(); }
  g.restore();
}
// trilha das lutas da Parte 4: espada sempre pelo caminho mais curto, pé plantado quando o corpo anda e a linha não fala do pé, e passo de verdade (o pé levanta) quando ele muda de lugar.
// linha com desl: 1 = chega ali escorregando de pé no chão
const eTr = rows => {
  let a = null, x = 0, f = 40, b = -45, prim = true; const P_ = [], R = rows.map(([t, d]) => { const q = { ...d }; delete q.desl; if (d.sw !== undefined) { let s = d.sw; if (a !== null) { while (s - a > 180) s -= 360; while (a - s > 180) s += 360; } a = q.sw = s; }
    const X = d.x ?? x, dx = X - x; let F = d.f, B = d.b; if (F === undefined) { F = f - dx; if (Math.abs(F) > 175 || prim || d.desl) F = f; } if (B === undefined) { B = b - dx; if (Math.abs(B) > 185 || prim || d.desl) B = b; } if (t > 90) F = f, B = b; P_.push([t, X + F, X + B, d.desl]); x = X; f = q.f = F; b = q.b = B; prim = false; return [t, q]; });
  const base = trilha(R); return t => { const p = base(t); let i = P_.findIndex(q => q[0] > t); if (i <= 0 || P_[i][3]) return p; const u = P_[i - 1], v = P_[i], k = Math.sin(PI * clamp((t - u[0]) / (v[0] - u[0]))), l = (m, y) => { const d = Math.abs(v[m] - u[m]); return d < 28 ? 0 : Math.max(0, Math.min(38, 8 + d * .16) * k - Math.max(0, y || 0)); }; return { ...p, fy: (p.fy || 0) + l(1, p.fy), by: (p.by || 0) + l(2, p.by) }; };
};

// ================= Dozan da Parte 4: lança com anéis de ferro e um palmo de madeira nua; manto que sai; faca =================
const ENUA = [186, 246], EANEL = [-300, -232, -164, -96, -28, 40, 108, 166];   // onde fica a madeira nua e os anéis, a partir da mão de perto
// o.pano 0..1 cobre a lâmina; o.vira -1 = curva para baixo; o.parte 'cabo' | 'ponta'; o.extra(): desenho preso na lâmina
function eLanca(v = 0, o = {}) {
  const q = P([[216, -30, 1], [206, -8, 1], [222, -2, 1], [210, 6, 1], [220, 30, 1]]), corta = o.parte; g.save();
  if (corta) { const c = P([[216, -30, 1], [206, -8, 1], [222, -2, 1], [210, 6, 1], [220, 30, 1], ...(corta === 'cabo' ? [[-500, 60, 1], [-500, -60, 1]] : [[600, 200, 1], [600, -200, 1]])]); g.save(); g.clip(c); }
  sh(P([[-330, -8, 1], [250, -8, 1], [250, 8, 1], [-330, 8, 1]]), '#4b2a22', '#2a1512', 4, 0, -5);
  sh(P([[ENUA[0], -8.5, 1], [ENUA[1], -8.5, 1], [ENUA[1], 8.5, 1], [ENUA[0], 8.5, 1]]), '#d9a870', '#a5743f', 4, 0, -5); ln(P([[ENUA[0] + 8, -1], [ENUA[1] - 8, 1]], false), 'rgba(110,70,35,.6)', 2.5);
  for (const x of EANEL) sh(P([[x - 8, -11.5, 1], [x + 8, -11.5, 1], [x + 8, 11.5, 1], [x - 8, 11.5, 1]]), '#7c7988', '#45424f', 3.5, 0, -5);
  if (corta !== 'cabo') { g.save(); g.scale(1, o.vira || 1); g.translate(250, 0); g.rotate(PI / 2); g.translate(-26 * MLK, -46 * MLK); if (o.antes) o.antes(); meiaLua(MLK); g.restore(); }
  if (corta) { g.restore(); ln(P([[216, -10], [206, -8], [222, -2], [210, 6], [218, 10]], false), INK, 4); }
  if ((o.pano || 0) > 0) { const s = 250, w = Math.sin(v * 4) * 4; sh(P([[s - 34, -20, 1], [s - 10, -34], [s + 46, -44], [s + 104, -52 + w], [s + 122, -28], [s + 100, 4], [s + 50, 26], [s + 2, 26], [s - 34, 18, 1]]), '#2a2730', '#131118', 4.5, 4, -8); ln(P([[s - 14, -28], [s - 14, 24]], false), '#7d2026', 9); sh(P([[s - 14, 14, 1], [s - 46, 34 + w], [s - 74, 26 + w, 1], [s - 40, 22]]), '#7d2026', '#4d1016', 3.5, 3, -3); }
  g.restore();
}
const DPAR = { gx: 78, gy: 96, sw: -88, pega: 0, solta: [6, 196] };                    // parado, uma mão na lança
const eDoz = (p, dir, v, o = {}) => dozan(p, dir, v, { pal: o.pal, vento: o.vento, k: { armaFn: () => { if (!o.semLanca) eLanca(v, o.lanca); else if (o.faca) eFaca(); }, ...(o.semManto ? { bandoleira: (r, T) => sh(P([T(-34, 176), T(-26, 206), T(4, 212), T(28, 198), T(20, 180), T(-10, 188)]), '#3a3340', '#1c1822', 4, 4, -5) } : {}), ...(o.k || {}) } });
const eFaca = () => { sh(P([[14, -7, 1], [96, -5], [122, 4, 1], [90, 9], [14, 7, 1]]), '#e9f0f7', '#93a4b8', 3.5, 0, -4); sh(P([[-20, -8, 1], [14, -8, 1], [14, 8, 1], [-20, 8, 1]]), '#4b2a22', '#2a1512', 3.5, 0, -4); };
// desenhos da Parte 3 que usavam a ombreira amassada, agora com a armadura inteira
const eInteira = (novo, fn) => { const a = sodeA, n = noCordao; sodeA = novo; noCordao = () => {}; try { fn(); } finally { sodeA = a; noCordao = n; } };
const eSodeC = (x, y) => { g.save(); g.translate(-132, -62); g.rotate(.1); for (let i = 3; i >= 0; i--) sh(P([[-46, -32 + i * 34, 1], [0, -42 + i * 34], [46, -32 + i * 34, 1], [48, 4 + i * 34, 1], [0, 0 + i * 34], [-48, 4 + i * 34, 1]]), CK_.arm, CK_.armd, 5, 10, -7); for (let i = 0; i < 4; i++) for (const X of [-26, 0, 26]) ln(P([[X - 5, -18 + i * 34], [X + 5, -5 + i * 34]], false), CK_.cord, 5); g.restore(); };
const eCostas = (x, y, s, v, o) => eInteira(eSodeC, () => aFaixas(() => costasM(x, y, s, v, o))), eBusto = (x, y, s, v, o) => eInteira(() => sodeF(1), () => bustoP(x, y, s, v, o));
// placa do peito da armadura no chão, com os três riscos sendo raspados. k 0..1
function ePeito(k) {
  const c = CK_; sh(P([[-250, 40, 1], [250, 40, 1], [280, 130, 1], [-280, 130, 1]]), '#2c1417', '#1a0a0c', 5); sh(P([[-250, -330, 1], [-120, -360], [-70, -290], [0, -262], [70, -290], [120, -360], [250, -330, 1], [272, -60], [256, 250, 1], [0, 276], [-256, 250, 1], [-272, -60]]), c.arm, c.armd, 8, 34, -14);
  for (let i = 0; i < 9; i++) { const y = -240 + i * 60; if (y > -230 && y < 60) for (const s of [-1, 1]) ln(P([[s * 262, y], [s * 160, y + 6]], false), 'rgba(35,6,10,.65)', 8); else ln(P([[-262, y], [0, y + 14], [262, y]], false), 'rgba(35,6,10,.65)', 8); for (let j = -5; j <= 5; j++) if (Math.abs(j) > 3 || y > 60) ln(P([[j * 44 - 8, y - 8], [j * 44 + 8, y + 18]], false), c.cord, 7); }
  g.fillStyle = '#6f1f21'; g.fill(P([[-150, -200], [0, -222], [150, -200], [160, -40], [140, 60], [-140, 60], [-160, -40]])); for (const q of [-78, 0, 78]) ln(P([[q + 12, -168], [q - 12, -66], [q + 6, 34]], false), '#e6d6ae', 32);
  const n = Math.floor(80 * k); for (let i = 0; i < n; i++) { const a = -118 + 236 * ((i % 80) / 80) + (hash(i) - .5) * 60, b = -176 + hash(i + 40) * 210; ln(P([[a - 26, b + 24], [a + 26 + hash(i + 8) * 24, b - 18 - hash(i + 4) * 20]], false), i % 3 ? '#6f1f21' : '#b06a58', 11); }
}

// ================= armadura saindo aos pedaços (luta B) =================
const semSode = fn => { const a = sode; sode = () => {}; try { return fn(); } finally { sode = a; } };
// couraça de lado, sozinha; origem no quadril, eixo para cima (as mesmas medidas do kaito() fase 2)
function eCouracaL() {
  const c = CK_, w = 59, y0 = 34, y1 = 156, Z = (x, y) => [x, -y]; for (let i = 0; i < 3; i++) sh(P([[...Z(-w + i * 34, y0 + 4), 1], [...Z(-w + 32 + i * 34, y0 + 4), 1], [...Z(-w + 36 + i * 36, y0 - 74), 1], [...Z(-w - 6 + i * 36, y0 - 74), 1]]), c.arm, c.armd, 4, 6, -6); for (let i = 0; i < 3; i++) for (const yy of [-22, -46]) ln(P([Z(-w + 4 + i * 35, y0 + yy), Z(-w + 30 + i * 35, y0 + yy)], false), c.cord, 4);
  sh(P([[...Z(-w, y0), 1], Z(-w - 3, 90), [...Z(-w + 4, y1), 1], Z(0, y1 + 18), [...Z(w - 2, y1), 1], Z(w + 5, 92), [...Z(w, y0), 1], Z(0, y0 - 8)]), c.arm, c.armd, 4.5, 13, -8); for (let i = 1; i < 4; i++) { const y = lerp(y0, y1, i / 4.2); ln(P([Z(-w, y + 2), Z(0, y - 8), Z(w + 2, y + 2)], false), 'rgba(35,6,10,.65)', 4.5); for (const x of [-34, -12, 12, 34]) ln(P([Z(x - 4, y - 8), Z(x + 4, y + 4)], false), c.cord, 4); }
  for (const x of [16, 25, 34]) ln(P([Z(x - 5, y1 - 40), Z(x + 5, y1 - 13)], false), '#d98d74', 4.5); ln(P([Z(-26, y1 + 2), Z(-18, 196)], false), c.arm, 11); ln(P([Z(30, y1 + 2), Z(22, 194)], false), c.arm, 11);
}
// Kaito na luta B. o.sode, o.mascara, o.solta (0..1: a couraça escorrega para os cotovelos), o.nada = sem couraça
function eKB(p, v, o = {}) {
  const k = { ...(o.mascara === false ? { cabeca: (r, ex) => { cabecaK({ ...r, fase: 1 }, ex); if (o.rosto) aRosto(r, o.rosto); } } : {}), ...(o.semArma ? { arma: 'x', armaFn: () => {} } : {}) };
  if (o.solta === undefined && !o.nada) return o.sode === false ? semSode(() => kaito(p, 2, -1, v, k)) : kaito(p, 2, -1, v, k);
  return kaito(p, 2, -1, v, { ...k, semArmadura: true, bandoleira: (r, T) => { if (o.nada) return; const q = o.solta, [x, y] = T(4 + 8 * q, 34 * q); g.save(); g.translate(x, y); g.rotate(r.L + .1 * q); eCouracaL(); g.restore(); } });
}
// couraça vista de costas presa na meia-lua pelo furo: a lâmina e o furo têm a mesma forma. Chamada antes da lâmina, no lugar dela
const eNaLamina = (sx = 1, v = 0) => { const s = MLK / 1.32; g.save(); g.scale(sx, 1); eVazia(-8 * s, -6 * s, s, v); g.restore(); };
function eMascara(x, y, r, s = .5) { g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s); g.translate(0, -78); aMeiaMascara(); g.restore(); }

// ================= Kaito sem armadura, na ponte (cenas 10 a 18) =================
const eEspada = p => () => { if ((p.hp || 0) < .5) return espadaAco(); const L = BLADE * (1 - (p.sh || 0)); if (L > 24) laminaK(L, 'aco'); punho(); };
const eCabo = (r, dir) => { g.save(); g.scale(dir, 1); g.translate(r.M[0] - r.su[0] * 14, r.M[1] - r.su[1] * 14); g.rotate(SAYA * RAD); punho(); g.restore(); };   // cabo da espada guardada, com as mãos livres
// o.espada = na mão (ou saindo da bainha); o.guardada = na bainha, mãos livres
// Das cenas 9 a 16 ele continua com a calça escura, a perneira e a bainha preta de quando estava de armadura; o.treino (17 e 18) = roupa de treino, com a mesma bainha
const eRoupa = (treino, fn) => { const s = sh, q = pernaK; sh = (c, a, b, ...r) => a === '#4a3427' ? s(c, '#26222c', '#121016', ...r) : s(c, a, b, ...r); if (!treino) pernaK = (h, kn, a, r, far) => q(h, kn, a, { ...r, fase: 2 }, far); try { return fn(); } finally { sh = s; pernaK = q; } };
const eKn = (p, dir, v, o = {}) => { const q = { pega: 44, ...p }; eRoupa(o.treino, () => (o.espada ? aKe : aKb)(q, 1.12, dir, v, { rosto: o.rosto, ...(o.espada ? { armaFn: eEspada(q) } : {}), ...(o.k || {}) })); if (o.guardada) eCabo(aCorpo(q, 1.12), dir); };
const eKC = p => aCorpo({ pega: 44, ...p }, 1.12);
// couraça vazia de costas, sem a ombreira esquerda (arrancada na luta B). o.ceu(): desenha o que se vê pelo furo
function eVazia(x, y, s, v = 0, o = {}) {
  g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.scale(s, s); g.save(); g.beginPath(); g.rect(-119, -400, 700, 900); g.clip(); costasK(0, 0, 1, 2, v, true); g.restore(); ln(P([[-108, -88], [-126, -70], [-122, -48]], false), INK, 9); ln(P([[-108, -88], [-126, -70], [-122, -48]], false), CK_.cord, 5);
  if (o.ceu) { g.save(); g.translate(8, 6); g.scale(1.32, 1.32); const m = new Path2D(MEIALUA); g.save(); g.clip(m); g.scale(1 / 1.32, 1 / 1.32); g.translate(-8, -6); g.scale(1 / s, 1 / s); g.rotate(-(o.rot || 0)); g.translate(-x, -y); o.ceu(); g.restore(); g.strokeStyle = '#2a070b'; g.lineWidth = 6; g.stroke(m); g.restore(); }
  g.restore();
}
// rosto do Kaito sem máscara. ex: foco | calmo (olhar firme, sobrancelha solta) | vergonha | sorriso (o de verdade: olhos apertados e bochecha alta); suor 0..1; fala 0..1
function eRosto(x, y, s, ex, o = {}) {
  g.save(); g.translate(x, y); g.rotate(o.rot || 0); g.translate(-x, -y); aRostoT(x, y, s, ex === 'sorriso' || ex === 'calmo' ? 'foco' : ex, o); g.translate(x, y); g.scale(s, s); const c = CK_, w = o.sorri === undefined ? 1 : o.sorri;
  if (ex === 'calmo') for (const k of [-1, 1]) { g.save(); g.translate(k * 36, 12); g.scale(k, 1); g.fillStyle = c.skin; g.fill(P([[-36, -3, 1], [-22, -9.5, 1], [-12, -16, 1], [16, -17, 1], [34, -13, 1], [36, -36, 1], [0, -38], [-36, -36, 1]])); ln(P([[-26, -34], [0, -34], [29, -20]], false), c.haird, 8); g.restore(); }
  if (ex === 'sorriso' && w > 0) {             // olhos que fecham de alegria, sobrancelha solta, bochecha alta
    g.fillStyle = c.skin; g.fill(P([[-46, 66], [0, 60], [46, 66], [40, 98], [0, 106], [-40, 98]])); g.fill(P([[-14, -22], [14, -22], [12, 10], [-12, 10]])); g.globalAlpha = .2; g.fillStyle = '#3a2620'; g.fill(P([[-46, 66], [0, 61], [46, 66], [40, 98], [0, 106], [-40, 98]])); g.globalAlpha = 1;
    for (const k of [-1, 1]) { g.save(); g.translate(k * 36, 12); g.scale(k, 1); g.fillStyle = c.skin; g.fill(P([[-31, lerp(40, -30, w)], [36, lerp(40, -30, w)], [36, 32], [-31, 32]])); g.fill(P([[-33, -10], [0, -16], [33, -14], [36, -46], [0, -52], [-33, -40]])); if (w > .75) ln(P([[-23, 8], [-10, -6], [6, -7], [25, 7]], false), INK, 7); if (w > .5) ln(P([[-14, 20], [4, 23], [22, 17]], false), c.skd, 3.5); ln(P([[-24, -30 - 4 * w], [2, -39 - 4 * w], [29, -27 - 2 * w]], false), c.haird, 8); g.globalAlpha = .3 * w; g.fillStyle = '#e0584a'; g.beginPath(); g.ellipse(18, 32, 17, 9, 0, 0, 7); g.fill(); g.globalAlpha = 1; g.restore(); }
    const h = 4 + 9 * w, W = 8 + 21 * w, m = P([[-W, 74 - 3 * w, 1], [0, 79], [W, 74 - 3 * w, 1], [W * .6, 80 + h * .7], [0, 81 + h], [-W * .6, 80 + h * .7]]); g.fillStyle = '#fffaf3'; g.fill(m); ln(P([[-W * .8, 78], [0, 81 + h * .25], [W * .8, 78]], false), '#d8cabb', 2); ln(m, INK, 4.5); for (const k of [-1, 1]) ln(P([[k * (W + 5), 67], [k * (W + 8), 76]], false), '#a8674a', 4);
  }
  if (o.fala) { g.fillStyle = c.skin; g.fill(P([[-28, 72], [28, 72], [24, 94], [-24, 94]])); g.globalAlpha = .18; g.fillStyle = '#3a2620'; g.fill(P([[-28, 72], [28, 72], [24, 94], [-24, 94]])); g.globalAlpha = 1; const m = P([[-17, 80], [0, 76], [17, 80], [12, 82 + 15 * o.fala], [-12, 82 + 15 * o.fala]]); g.fillStyle = '#4a1518'; g.fill(m); ln(m, INK, 4.5); }
  if (o.suor) for (const [a, b] of [[-58, -30], [64, -8], [50, 60]]) sh(P([[a, b + 22 * o.suor, 1], [a + 7, b + 14 + 22 * o.suor], [a, b + 22 + 22 * o.suor], [a - 7, b + 14 + 22 * o.suor]]), '#d8f0fa', '#92c4dc', 3, 2, -2);
  if (o.terra) for (const [a, b, r] of [[-46, 44, .5], [38, -30, -.4]]) { g.save(); g.translate(a, b); g.rotate(r); g.fillStyle = 'rgba(90,70,60,.35)'; g.beginPath(); g.ellipse(0, 0, 17, 7, 0, 0, 7); g.fill(); g.restore(); }
  g.restore();
}

// ================= dia 90 (Parte 2): a espada saindo do pinheiro. Meio segundo de lembrança na luta C =================
const eK15 = aTri([[4.2, { x: 110, h: 222, l: -27, F: 130, B: 44 }], [5.0, { x: 104, h: 212, l: -31 }], [5.9, { x: 74, h: 222, l: -34 }], [6.36, { x: 44, h: 234, l: -34 }], [6.5, { x: 14, h: 244, l: -32 }], [12, {}]]);
function eDia90(u) {                           // u no relógio da cena 15 da Parte 2 (5,2 a 6,36)
  const X = 60, PT = [PINHO + 62, -128], c = { cx: -240, z: 1.04, sx: 0, sy: 0 }, e = lerp(8, 84, ein(tl(u, 5.36, 6.36)) * .5 + .5 * tl(u, 5.36, 6.36)), v = Math.sin(u * 90) * .012, ant = ESPADA_PINHO; ESPADA_PINHO = false;
  aNeve(c, u); inCam(c, 1, () => { ln(P([[PINHO + 42, -250], [PINHO + 36, -222], [PINHO + 44, -196]], false), '#24140e', 7); aEspadaSai(e, v);
    em(X, () => { const p = eK15(u); sombraC(-p.x, 130); let q = { ...p, pega: 44, hd: 0, l: p.l + Math.sin(u * 40) * .5, f: X - PT[0] - p.x, fy: -PT[1] - 16 }; const O = aEsp(e), H = d => [O[0] - Math.cos(ESP_R) * d, O[1] - Math.sin(ESP_R) * d]; q = aMaos(q, z => aCorpo(z, 1.08), X, -1, H(2), H(44));
      aNaCoxa(true, X, () => aEspadaSai(e, v), () => aPe(-PI / 2 + .1, () => aCoxa('perto', () => aKb(q, 1.08, -1, u, { armaFn: () => {}, rosto: 'dentes' })))); }); }); flocos(u + 9, 'neve', 70); ESPADA_PINHO = ant;
}
// manto do Dozan solto no ar e caído no chão. k 0 no ombro .. 1 no chão
function eManto(x, y, k, v) {
  g.save(); g.translate(x, y); const w = Math.sin(v * 9) * 12 * (1 - k); sh(P(k < 1 ? [[-40, -30], [30, -46, 1], [74, -10 + w], [96, 60], [70, 150 - 90 * k, 1], [10, 128 - 80 * k + w], [-60, 160 - 100 * k, 1], [-104, 70 - w]] : [[-120, 2, 1], [-86, -22], [-30, -30], [10, -18], [58, -34], [104, -14], [138, 2, 1]]), '#1e1b25', '#0d0b12', 5, 10, -8); ln(P(k < 1 ? [[-40, -30], [30, -46], [74, -10 + w], [96, 60]] : [[-60, -10], [0, -12], [70, -14]], false), '#7d2026', 5); g.restore();
}

// ================= a encosta sem o bando (cenas 15 a 18): a mesma ponte, com os homens largando as lanças e indo embora =================
const EB = { larga: -1, vai: -1, semBandeira: 0 };          // larga, vai = segundos desde o começo de cada coisa (-1 = ainda não); vai > 9 = encosta vazia
const eLargaT = i => (2 - Math.floor(i / 12)) * .5 + hash(i + 2) * .42;                      // a onda vem da frente (fileira 2) para o fundo
function eHomem(x, y, s, i, col, v) {
  const a = EB.larga < 0 ? -1 : EB.larga - eLargaT(i), w = EB.vai < 0 ? 0 : Math.max(0, EB.vai - hash(i + 5) * .8), X = x - 95 * w; if (EB.vai > 9 || X < -760) return; const alt = Math.sin(w * 9 + i) * (w ? 2.5 : 0);
  g.save(); g.translate(X, y - w * 6 + alt); g.scale(w ? -s : s, s); const b = Math.sin(v * 2 + i) * 1.5; g.fillStyle = col; g.beginPath(); g.moveTo(-15, 0); g.lineTo(-17, -46); g.lineTo(-20, -92 + b); g.quadraticCurveTo(0, -108 + b, 20, -92 + b); g.lineTo(17, -46); g.lineTo(15, 0); g.lineTo(4, 0); g.lineTo(0, -38); g.lineTo(-4, 0); g.fill(); g.beginPath(); g.arc(2, -118 + b, 14, 0, 7); g.fill(); if (i % 3 === 0) { g.beginPath(); g.moveTo(-28, -118 + b); g.lineTo(2, -142 + b); g.lineTo(32, -118 + b); g.fill(); } g.restore();
  g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = col; g.lineWidth = 5; const k = a < 0 ? 0 : ein(clamp(a / .36)); g.translate(lerp(20, 30, k), lerp(-10, -3, k)); g.rotate((k * (74 + 12 * hash(i + 8)) - 1.4 * Math.sin(clamp((a - .36) / .2) * PI)) * RAD); g.beginPath(); g.moveTo(0, 0); g.lineTo(6 + hash(i) * 8, -180 - hash(i + 3) * 26); g.stroke(); g.restore();
}
// a mesma ponteP, trocando só quem desenha os homens (e tirando a bandeira quando o bando foi embora)
const ePonte = eval('(' + ponteP.toString().replace('function ponteP', 'function ').replace(/\bhomem\(/g, 'eHomem(').replace('const bx = -372', 'if (EB.semBandeira) return; const bx = -372') + ')');
const vazia = fn => { EB.vai = 99; EB.larga = 99; EB.semBandeira = 1; try { return fn(); } finally { EB.vai = EB.larga = -1; EB.semBandeira = 0; } };

// flor num gomo de bambu, ao pé do túmulo
function eFlor(x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s); sh(P([[-13, 0, 1], [-13, -56, 1], [13, -56, 1], [13, 0, 1]]), CK_.bambu, CK_.bambud, 4, 6, 0); ln(P([[-12, -30], [12, -30]], false), '#59632b', 4);
  for (const [dx, dy, r] of [[-26, -118, 15], [6, -140, 17], [34, -106, 14]]) { ln(P([[0, -56], [dx * .5, (dy - 56) / 2], [dx, dy]], false), '#5b3a36', 5); for (let i = 0; i < 5; i++) { const a = i / 5 * 6.28 + dx; sh(limb([dx + Math.cos(a) * r * .3, dy + Math.sin(a) * r * .3], [dx + Math.cos(a) * r, dy + Math.sin(a) * r], r * .42, r * .5), '#ffc2d4', '#f08fb0', 2.5, 2, -2); } g.fillStyle = '#ffd257'; g.beginPath(); g.arc(dx, dy, r * .28, 0, 7); g.fill(); } g.restore();
}
// panela de arroz no fogo, para a vila comer junto
function ePanela(x, y, v) {
  g.save(); g.translate(x, y); for (let i = 0; i < 5; i++) { const h = 34 + 16 * Math.sin(v * 11 + i * 2); sh(P([[-44 + i * 20, 0, 1], [-52 + i * 21, -h * .5], [-40 + i * 20, -h, 1], [-26 + i * 20, -h * .5], [-30 + i * 20, 0, 1]]), i % 2 ? '#ff9b3d' : '#ffcf5a', '#e5602a', 3, 4, 0); }
  for (const [a, b] of [[-64, 40], [64, -40]]) sh(limb([a, 2], [b, -10], 9, 8), '#6b4527', '#432b18', 4, 3, -3); g.translate(0, -40); sh(P([[-92, -86, 1], [92, -86, 1], [80, -20], [40, 6], [-40, 6], [-80, -20]]), '#3c3a44', '#22202a', 5, 14, -8); sh(P([[-84, -86, 1], [-50, -112], [0, -122], [50, -112], [84, -86, 1]]), '#fffdf4', '#ddd5c2', 4, 6, -5); ln(P([[-96, -86], [96, -86]], false), '#5c5865', 9);
  for (let i = 0; i < 4; i++) { const q = []; for (let j = 0; j < 7; j++) q.push([-48 + i * 32 + Math.sin(v * 3 + j * .9 + i * 2) * (5 + j * 2.4), -132 - j * 26]); ln(P(q, false), 'rgba(255,255,255,.5)', 12); } g.restore();
}
// pilha de pedras do conserto, com a metade do bambu da Parte 1 encostada
function ePilha(x, bambu = 1) {
  if (bambu) { g.save(); g.translate(x + 40, -152); g.rotate(PI / 2 - .4); aBambu(); g.restore(); } for (const [dx, dy, w, h] of [[-62, 0, 62, 44], [8, 0, 70, 40], [70, 0, 48, 36], [-30, -42, 58, 38], [36, -38, 50, 36], [4, -78, 52, 32]]) sh(P([[x + dx - w * .5, dy, 1], [x + dx - w * .56, dy - h * .7], [x + dx - w * .3, dy - h], [x + dx + w * .34, dy - h * .96], [x + dx + w * .54, dy - h * .5], [x + dx + w * .46, dy, 1]]), dx % 4 ? '#cfcabf' : '#bdb8ae', '#8f8a83', 4, 6, -6);
}

// ================= recap: a cena dos três e a chegada do gigante, copiadas de p3v5_cenas.txt (cenas 16 e 18) =================
// Tudo fechado aqui dentro, com os tempos da Parte 3, sem o contador e fora do verificador. Se a Parte 3 mudar, copie de novo.
const eParte3 = (() => { let c; return () => c || (c = eMonta3()); })();
function eMonta3() {
const SC = [0.0, 5.65, 11.92, 18.85, 27.22, 34.75, 42.38, 52.67, 59.44, 64.98, 72.26, 80.84, 87.54, 93.6, 101.49, 111.4, 123.67, 130.21, 140.69], luta = l => l, faltam = () => {}, dCartao = () => {};
const C_ = (cx, z, sy = 0) => ({ cx, z, sx: 0, sy });
const X15 = 240, EM_PE = { h: 330, l: -1, hd: 0, f: 70, b: -100, hp: 1, sh: 1 };
function aFilaG(v, d, ex, o = {}) { [[-860, 3], [-750, 2], [-640, 1]].forEach(([x, i], j) => { if (o.sem === i) return; const X = x - d * (1 + j * .12); sombraC(X, 100); bandido({ x: X, h: 316 - 12 * ex + Math.sin(v * 2 + i) * 2, l: 6 - 14 * ex, gx: 70, gy: 120, sw: -64 - j * 5, f: 60, b: -64, pega: 96, ex }, i, 1, v); }); }
const dFIM_CAM = { cx: -40, z: .85 }, dFIM_KX = 240, dFIM_K = { ...EM_PE, hd: -8 }, dFIM_GX = -310, dFIM_G = { h: 306, l: -2, gx: -34, gy: 6, sw: -122, f: 74, b: -84, esc: [150, 92], ex: 0 };
const G_ANDA = { ...dFIM_G, sw: -136, gx: -44, gy: 18, l: 3 };
const passoG = [.42, .98, 1.54, 2.1];
function dNoRio(u, t0, t1, P0, ang, des = () => lanca(), vx = -120) {
  if (u >= t0 && u < t1) { const t = u - t0, T = t1 - t0, ay = (330 - P0[1] + 330 * T) / T / T; g.save(); g.translate(P0[0] + vx * t, P0[1] - 330 * t + ay * t * t); g.rotate((ang - 130 * t) * RAD); des(); g.restore(); }
  const s = u - t1; if (s > 0 && s < .8) { const w = s / .8; g.save(); g.translate(P0[0] + vx * (t1 - t0), 330); for (let i = 0; i < 16; i++) { g.fillStyle = `rgba(255,255,255,${1 - w})`; g.beginPath(); g.arc((hash(i) - .5) * 420 * s * 1.6, -(200 + hash(i + 2) * 420) * s + 700 * s * s, 9 * (1 - w) + 3, 0, 7); g.fill(); } g.strokeStyle = `rgba(255,255,255,${.9 * (1 - w)})`; g.lineWidth = 6; g.beginPath(); g.ellipse(0, 0, 60 + 220 * w, 10 + 28 * w, 0, 0, 7); g.stroke(); g.restore(); }
}
function dHaste(a, b, ponta = true) { sh(P(ponta ? [[-a, -7, 1], [b - 78, -7, 1], [b - 78, 7, 1], [-a, 7, 1]] : [[-a, -7, 1], [b - 10, -7, 1], [b + 8, -4, 1], [b - 6, 0, 1], [b + 12, 5, 1], [b - 8, 7, 1], [-a, 7, 1]]), '#a87446', '#6f4826', 3.8, 0, -5); if (ponta) pontaLanca(b - 78); }
const dRastro = (L, t) => { const a = L.arma; if (typeof a !== 'function' || (a(t) && a(t - .1))) rastro(L, t); };     // rastro() quebra se a arma acabou de aparecer
const dSm = (t, a, b) => eio(tl(t, a, b));
const T15 = { alto: 4.6, baixo: 5.35, pisa: 5.6, corta: 6.45, cai: 6.72, sobe: 7.0, punho: 7.5, toco: 8.2, pisao: 8.8, embola: 9.25 };
const dLK3 = { X: X15, dir: -1, fase: 2, esc: 1 }, dLH = { X: 0, dir: 1, fase: 1, esc: 1 };
const dH4a = { ...POSE, pega: 125, x: -300, h: 300, l: 22, gx: 163, gy: -122, sw: 4, f: 96, b: -130, ex: 0 };
const dG3 = [-35, -190], dSW3 = 35, dNa3 = d => [dG3[0] + Math.cos(dSW3 * RAD) * d, dG3[1] + Math.sin(dSW3 * RAD) * d], dCORTE3 = 103;
const dPux = (x, h, l) => { return dPega3(x, h, l, dG3, dSW3); };
function dPega3(x, h, l, G, sw) { const r = corpo({ ...POSE, pega: 110, x, h, l }, 1); return { x, h, l, gx: G[0] - r.S[0], gy: G[1] - r.S[1], sw }; }
const dK4 = encaixa(dLK3, { ...POSE, h: 238, l: 30, gx: 90, gy: 100, sw: 80 }, dNa3(dCORTE3), 215, { gx: [70, 150] });
const dH46 = { ...POSE, pega: 125, x: -372, h: 278, l: 30, gx: 100, gy: 32, sw: -3 }, dP6 = cPt(dLH, dH46, 236), dK6 = encaixa(dLK3, { ...POSE, h: 268, l: 6, gx: 130, gy: 30, sw: -42 }, dP6, 175, { gx: [90, 180] });
const dH47 = { ...POSE, pega: 125, x: -352, h: 268, l: 34, gx: 118, gy: -30, sw: -34 }, dK7 = encaixa(dLK3, { ...POSE, h: 272, l: 20, gx: 160, gy: 10, sw: -6 }, cW(dLH, corpo(dH47, 1).W1), 190, { gx: [110, 190] });
const dH46b = { ...POSE, pega: 125, x: -362, h: 274, l: 32, gx: 112, gy: 6, sw: -20 }, dK6b = encaixa(dLK3, { ...POSE, h: 276, l: 8, gx: 140, gy: -10, sw: -34 }, cPt(dLH, dH46b, 190), 180, { gx: [100, 185] });
const dH46c = { ...POSE, pega: 125, x: -356, h: 270, l: 33, gx: 116, gy: -14, sw: -30 }, dK6c = encaixa(dLK3, { ...POSE, h: 274, l: 14, gx: 155, gy: -10, sw: -18 }, cPt(dLH, dH46c, 110), 190, { gx: [110, 190] });
const dP8 = [-20, -520], dK8 = encaixa(dLK3, { ...POSE, h: 292, l: 6, gx: 130, gy: 40, sw: -72 }, dP8, 175, { gx: [90, 180] });
const dGK = { h: 284, l: 8, gx: 126, gy: 110, sw: -22 };
const dTK3 = aTri([[2.5, { ...SENTADO, x: 0, F: -112, B: -128, hd: 0 }], [2.95, { h: 200, l: 20, F: 74, B: -96 }], [3.4, { h: 262, l: 8, hd: -4 }], [4.3, { h: 268, l: 5 }], [T15.alto - .04, { h: 166, l: 26, F: 84, B: -116, hd: -10 }], [T15.alto + .22, { h: 162, l: 28 }], [T15.baixo - .22, { h: 226, l: 8, F: 84, fy: 0 }], [T15.baixo - .02, { h: 246, l: -8, F: 54, fy: 146 }], [T15.baixo + .08, { fy: 150, F: 60 }], [T15.pisa, { h: 236, l: 6, F: 90, fy: 54, hd: 4 }],
  [5.72, { hp: 1, sh: 1, gx: 40, gy: 96, sw: 128 }], [5.82, { hp: .25, sh: 0, h: 262, l: 6, gx: 60, gy: 40 }], [5.94, { hp: 0, h: 276, l: 2, gx: 84, gy: -20, sw: 60 }], [6.08, { gx: 120, gy: -70, sw: -40, h: 288 }], [6.24, { gx: 78, gy: -112, sw: -112, h: 292, l: -4 }], [T15.corta, { ...dNum(dK4) }], [6.56, { gx: dK4.gx + 6, gy: dK4.gy + 8, sw: 92 }], [6.72, { x: dK4.x - 6, h: 252, l: 16, gx: 120, gy: 120, sw: 44 }], [T15.sobe, { ...dNum(dK6), F: 90 }], [T15.sobe + .16, { ...dNum(dK6b), F: 90, fy: 0 }],
  [7.3, { ...dNum(dK6c), F: 120, fy: 40 }], [T15.punho, { ...dNum(dK7), F: dK7.x + 96, fy: 0 }], [7.6, { gy: dK7.gy - 40, sw: -34 }], [7.72, { B: dK7.x - 120, by: 20, sw: -62 }], [7.86, { x: dK8.x - 6, h: 286, l: 2, gx: 104, gy: 20, sw: -84, B: dK8.x - 92, by: 0 }], [T15.toco - .13, { gx: 104, gy: 24, sw: -112 }], [T15.toco, { ...dNum(dK8) }], [T15.toco + .1, { gx: dK8.gx + 10, sw: -38, l: 9 }], [8.5, { ...dGK, sw: -64, gy: 40, gx: 110, x: dK8.x - 10, F: dK8.x + 86, fy: 0 }],
  [8.68, { fy: 96, h: 292, l: -4, gx: 96, gy: -60, sw: -96 }], [T15.pisao, { x: 78, F: 178, fy: 0, h: 258, l: 18, gx: 128, gy: -20, sw: -58 }], [9.05, { x: 74, B: -44, by: 14, h: 268 }], [9.3, { ...dGK, x: 70, F: 146, B: -26, by: 0 }], [9.7, { h: 276, l: 11, gy: 118 }], [10.05, { h: 288, l: 6, gy: 104 }], [10.4, { h: 280, l: 9, gy: 114 }], [14, {}]]);
function dNum(p) { return { x: p.x, h: p.h, l: p.l, gx: p.gx, gy: p.gy, sw: p.sw }; }
const dRUN = (t, x0, x1, t0, t1, amp, h, o) => { const q = tl(t, t0, t1), x = lerp(x0, x1, o.arranca ? q * (o.arranca + (1 - o.arranca) * q) : q); return { ...POSE, ...o, ...anda(x - x0, amp, h), x }; };
const d3b = aTri([[4.2, { ...POSE, pega: 110, x: -300, h: 250, l: 22, gx: 70, gy: 100, sw: 4, F: -220, B: -390 }], [T15.alto, { x: -296, h: 214, l: 14, gx: 40, gy: 110, sw: 8 }], [5.1, { x: -306, h: 206, l: 10, gx: 20, gy: 118, sw: 10, F: -210 }], [T15.baixo, { ...dPega3(-190, 190, 32, [-28, -170], 16), F: -84, B: -360 }], [T15.baixo + .1, dPega3(-180, 188, 32, [-22, -168], 16)], [T15.pisa, { ...dPux(-168, 196, 22), F: -84, B: -330 }], [5.74, dPux(-158, 194, 4)], [5.9, dPux(-150, 180, -9)], [6.04, dPux(-160, 192, 8)], [6.2, dPux(-150, 176, -10)], [6.32, dPux(-158, 188, 4)], [T15.corta, { ...dPux(-152, 172, -10), F: -84, B: -300, ex: 1 }],
  [6.56, { x: -196, h: 150, l: -34, gx: 96, gy: 20, sw: -20, F: -30, fy: 34, B: -140, by: 8 }], [T15.cai, { x: -246, h: 46, l: -46, gx: 104, gy: 26, sw: -34, F: -58, fy: 66, B: -108, by: 34 }], [6.84, { h: 54, l: -38 }], [7.0, { h: 44, l: -40, F: -70, fy: 0, B: -108, by: 0, hd: 18 }], [7.5, { l: -30, gx: 88, gy: 40, sw: -40, hd: 14 }], [7.72, { l: -40, gx: 30, gy: -110, sw: -120, ex: 0 }], [7.9, { l: -8, gx: 150, gy: -90, sw: -30 }], [8.02, { l: -2, gx: 170, gy: -20 }], [8.4, { l: -20, gx: 90, gy: 60, ex: 1 }], [8.62, { x: -262, h: 60, l: -8, F: -120, B: -206 }], [T15.pisao, { x: -290, h: 180, l: 26, F: -170, B: -330, gx: 70, gy: 90 }], [8.98, { x: -350, h: 268, l: -4, F: -270, fy: 26, B: -420 }], [9.1, { x: -400, h: 288, l: -12, F: -360, fy: 0, B: -450, by: 10, gx: 90, gy: -60 }], [T15.embola, { x: -442, h: 272, l: -22, F: -350, fy: 24, B: -470, by: 0, gx: 110, gy: -80 }], [9.44, { x: -480, h: 130, l: -40, F: -330, fy: 60, B: -400, by: 20 }], [9.58, { x: -500, h: 44, l: -44, F: -320, fy: 40, B: -362, by: 10 }], [9.74, { h: 52, l: -36, F: -326, fy: 0, by: 0 }], [14, {}]]);
const dSLIDE = t => dSm(t, 4.76, 5.14);
const d4b = aTri([[4.2, { ...POSE, pega: 125, x: -480, h: 306, l: 8, gx: 70, gy: -92, sw: 3, F: -400, B: -560 }], [4.42, { x: -500, h: 296, l: -6, gx: 50, gy: -112, sw: 4 }], [T15.alto, { x: -300, h: 300, l: 22, gx: 163, gy: -122, sw: 4, F: -204, B: -430 }], [T15.alto + .2, { x: -296 }], [4.98, { x: -356, h: 306, l: 2, gx: 84, gy: -90, sw: 2, F: -260, B: -440 }], [5.14, { x: -390, h: 304, l: 0, gx: 76, gy: -20, sw: -2, F: -310, B: -450 }], [5.7, { x: -396, h: 296, l: 4, gx: 84, gy: 40, sw: -2, F: -310, B: -480 }], [6.2, { x: -392, h: 290, l: 8, gx: 80, gy: 44 }], [6.6, { x: -412, h: 288, l: 2, gx: 60, gy: 48, sw: -1 }], [T15.cai, { x: -400, l: 16 }], [T15.sobe, { ...dNum(dH46), F: -300, B: -480, ex: 1 }], [T15.sobe + .16, { ...dNum(dH46b), B: -470, by: 24 }],
  [7.3, { ...dNum(dH46c), B: -440, by: 0 }], [T15.punho, { ...dNum(dH47) }], [7.62, { gy: 70, gx: 100, l: 38, h: 258, sw: 10 }], [7.8, { x: -372, l: 22, h: 276, gx: 70, gy: 60, F: -330, B: -480 }], [8.3, { x: -400, l: 14, h: 290, gx: 62, gy: 50, F: -350, B: -470 }], [8.8, { x: -420, l: 10, h: 298, F: -370, B: -490 }], [T15.embola, { x: -462, h: 292, l: 0, F: -390, B: -520 }], [9.42, { x: -540, h: 190, l: -40, F: -420, fy: 50, B: -470, by: 20, gx: 120, gy: -60 }], [9.58, { x: -592, h: 46, l: -48, F: -410, fy: 56, B: -452, by: 30 }], [9.76, { h: 54, l: -38, F: -416, fy: 0, by: 0, gx: 90, gy: 60 }], [14, {}]]);
const dFoge = (p, a) => ({ ...p, x: p.x - 170 * a, f: p.f + 24 * Math.sin(a * 10) * tl(a, 0, .3), b: p.b - 24 * Math.sin(a * 10) * tl(a, 0, .3) });   // sentado, recuando de costas
const dH3 = lut('H3', { X: 0, dir: 1, fase: 1, arma: t => t < T15.corta + .001 ? [-120, 330, 8] : t < 7.94 ? [-120, dCORTE3, 8] : null, pose: t => t > 9.8 ? dFoge(d3b(t), t - 9.8) : t < 4.2 ? dRUN(t, -1250, -300, .25, 4.2, 79.2, 262, { arranca: 1.35, l: 24, gx: 90, gy: 92 + 5 * Math.sin(t * 16), sw: 5, pega: 110 }) : d3b(t) });
const dH4 = lut('H4', { X: 0, dir: 1, fase: 1, arma: t => t < T15.punho + .02 ? [lerp(-230, -360, dSLIDE(t)), lerp(498, 368, dSLIDE(t)), 8] : null, pose: t => t > 9.8 ? dFoge(d4b(t), t - 9.8) : t < 4.2 ? dRUN(t, -1430, -480, .25, 4.2, 79.2, 300, { arranca: 1.35, l: 14, gx: 74, gy: -88 + 5 * Math.sin(t * 16 + 1), sw: 3, pega: 125 }) : d4b(t) });
const dK3 = lut('Kaito', { X: X15, dir: -1, arma: t => t < 5.84 ? null : 'espada', pose: dTK3 });
const dVoo = (t, t0, P0, t1, P1, g0) => { const T = t1 - t0, a = t - t0, vy = (P1[1] - P0[1]) / T - g0 * T / 2; return [lerp(P0[0], P1[0], a / T), P0[1] + vy * a + g0 * a * a / 2]; };
const dSolta = (p, r, fn) => { g.save(); g.translate(p[0], p[1]); g.rotate(r * RAD); fn(); g.restore(); };
const dBand = (L, t, i, v, arma, o = {}) => { const p = L.pose(t); sombraC(p.x, 110); aCoxa(p.fy > 45 || p.h < 90 ? 'as duas' : 0, () => bandido(p, i, 1, v, { semLanca: true, armaFn: () => { if (L.arma && (typeof L.arma !== 'function' || L.arma(t))) arma(); }, ...o })); };
const T4 = { choca: 1.05, pedra: 1.66, sobe: 2.2, haste: 2.9, baixo: 3.55, lado: 4.02, abaixa: 4.5, cabo: 4.95, costas: 5.9, macha: 6.35, prende: 7.0, puxa: 7.6, ponta: 8.2, senta: 8.66, ombro: 9.6, solta: 10.1, vai: 10.6 };
const dR5 = { pano: '#33466b', panod: '#1f2b45', calca: '#2c2a33', calcad: '#1a181f', skin: '#e2ad86', skd: '#b87f5b', faixa: '#c9bfae', faixad: '#978c78', lenco: '#b3262e' }, dR6 = { pano: '#a38a43', panod: '#6f5c28', calca: '#4c4038', calcad: '#2f2721', skin: '#c98f68', skd: '#9a6543', faixa: '#b8a688', faixad: '#8b7a5e', lenco: '#3e6b5c' }, dR7 = { pano: '#7a4a30', panod: '#4f2d1c', calca: '#3a3f35', calcad: '#24281f', skin: '#c58761', skd: '#93593b', faixa: '#5e5348', faixad: '#40382f', lenco: '#1f1c22' };
const dL5 = { X: 0, dir: 1, fase: 1, esc: 1, pega: 44 }, dL6 = { X: 0, dir: 1, fase: 1, esc: 1 }, dL7 = { X: 0, dir: 1, fase: 1, esc: 1.1, pega: 80 }, dLK = dLK3;
const dP5 = o => ({ ...POSE, pega: 44, ...o }), dP6_ = o => ({ ...POSE, pega: 125, ...o }), dP7 = o => ({ ...POSE, pega: 80, ...o }), dPK = o => ({ ...POSE, ...o });
// 1) no alto, as duas lâminas; 2) a rampa
const A1P = [-40, -645], k1 = encaixa(dLK, dPK({ x: 70, h: 268, l: 2, gx: 95, gy: -140, sw: -16 }), A1P, 120, { gx: [70, 140] }), h1 = encaixa(dL5, dP5({ x: -270, h: 330, l: 16, gx: 110, gy: -80, sw: -32 }), A1P, 150, { gx: [60, 160] });
const k1b = dPK({ ...dNum(k1), h: 250, l: 4, gy: -128, sw: -12 }), h1b = encaixa(dL5, dP5({ x: -262, h: 300, l: 24, gx: 110, gy: -60, sw: -34 }), cPt(dLK, k1b, 126), 156, { gx: [60, 160] });
const k2a = dPK({ ...dNum(k1), h: 256, l: 2, gx: 116, gy: -122, sw: 12 }), h2a = encaixa(dL5, dP5({ x: -262, h: 290, l: 26, gx: 120, gy: -40, sw: -14 }), cPt(dLK, k2a, 180), 190, { gx: [60, 180] });
const k2b = dPK({ ...dNum(k1), h: 258, l: 4, gx: 124, gy: -96, sw: 36 }), h2b = encaixa(dL5, dP5({ x: -262, h: 268, l: 32, gx: 130, gy: 30, sw: 12 }), cPt(dLK, k2b, 250), 226, { gx: [60, 180] });
const h2c = encaixa(dL5, dP5({ x: -262, h: 226, l: 40, gx: 110, gy: 110, sw: 46 }), [6, -3], 316, { gx: [60, 180] });
// 4) a estocada do 6, por baixo do braço do 5; corte de cima
const h4 = dP6_({ x: -566, h: 280, l: 24, gx: 84, gy: 50, sw: 1 }), dCORTE4 = 384, P4 = cPt(dL6, h4, dCORTE4), k4 = encaixa(dLK, dPK({ x: 70, h: 262, l: 24, gx: 120, gy: 60, sw: 44 }), P4, 195, { gx: [80, 170] });
// 5) embaixo, 6) de lado
const P5 = [0, -130], k5 = encaixa(dLK, dPK({ x: 70, h: 256, l: 10, gx: 110, gy: 60, sw: 84 }), P5, 215, { gx: [90, 160] }), h5 = encaixa(dL5, dP5({ x: -250, h: 242, l: 36, gx: 130, gy: 110, sw: 20 }), P5, 205, { gx: [90, 180] });
const P6 = [6, -525], k6 = encaixa(dLK, dPK({ x: 70, h: 278, l: 4, gx: 120, gy: 60, sw: -76 }), P6, 160, { gx: [90, 160] }), h6 = encaixa(dL5, dP5({ x: -250, h: 300, l: 18, gx: 130, gy: -80, sw: 14 }), P6, 195, { gx: [90, 180] });
// 9) o machado na pedra; H7 puxando com o pé na pedra (como o Kaito no tronco)
const dMAx = [60, -4], dMac = (x, h, l, dx = 0, dy = 0, sw = 40) => { const p = dP7({ x: x / 1.1, h, l, sw }), r = corpo(p, 1), c = [Math.cos(sw * RAD), Math.sin(sw * RAD)]; return { x: x / 1.1, h, l, sw, gx: (dMAx[0] + dx) / 1.1 - 250 * c[0] - r.S[0], gy: (dMAx[1] + dy) / 1.1 - 250 * c[1] - r.S[1] }; };
// 10) o pau do 6 de lado; a lâmina entra na madeira; 11) puxão para baixo
const P10 = [64, -560], dPAU = 330, k10 = encaixa(dLK, dPK({ x: 20, h: 286, l: 2, gx: 120, gy: 40, sw: -80 }), P10, 150, { gx: [90, 160] }), h10 = encaixa(dL6, dP6_({ x: -440, h: 314, l: 14, gx: 140, gy: -90, sw: -4 }), P10, dPAU, { gx: [90, 180] });
const dPar = (P, k, h) => [encaixa(dLK, dPK({ ...dNum(k10), ...k }), P, 150, { gx: [70, 180] }), encaixa(dL6, dP6_({ ...dNum(h10), ...h }), P, dPAU, { gx: [80, 190] })];
const [k10b, h10b] = dPar([40, -566], { l: 6, sw: -76 }, { x: h10.x - 24, l: 0, sw: -5 }), [k10c, h10c] = dPar([70, -548], { l: -4, h: 276, sw: -72 }, { x: h10.x + 6, l: 14, sw: -1 }), [k11, h11] = dPar([96, -400], { l: -6, h: 232, gy: 90, sw: -48 }, { x: -330, l: 34, h: 296, gy: -60, sw: 30 });
// 13) a lâmina no ombro
const dM13 = dMac(-206, 216, 10), dOmb = (() => { const r = corpo(dP7(dM13), 1); return [r.S[0] * 1.1 + 6, r.S[1] * 1.1 - 2]; })(), k13 = encaixa(dLK, dPK({ x: 60, h: 300, l: 8, gx: 150, gy: 40, sw: 2 }), dOmb, 236, { gx: [110, 180] });
const D15 = SC[15] - SC[14], dK0 = aFeet(dTK3(D15));
const dTK4 = aTri([[0, { ...POSE, ...dK0 }], [.45, { h: 268, l: 10, gy: 96, sw: -36 }], [.8, { gx: 100, gy: -20, sw: -44, h: 276, l: 4 }], [T4.choca, { ...dNum(k1), F: 150, B: -40 }], [T4.choca + .16, dNum(k1b)], [1.36, dNum(k2a)], [1.54, dNum(k2b)], [T4.pedra, { gx: 128, gy: -40, sw: 60, h: 256, l: 10 }], [1.92, { x: k1.x + 14, h: 250, l: 16, gx: 112, gy: 40, sw: 82 }], [2.08, { x: k1.x + 24, h: 262, l: 14, gx: 140, gy: 60, sw: 42, F: 170, fy: 20 }], [T4.sobe, { x: k1.x + 30, h: 282, l: 8, gx: 146, gy: 10, sw: -8, F: 176, fy: 0 }], [2.32, { h: 292, l: 2, gx: 112, gy: -90, sw: -76 }], [2.6, { gx: 84, gy: -118, sw: -106, h: 288, l: -2 }], [2.74, { gx: 92, gy: -120, sw: -100 }],
  [T4.haste, dNum(k4)], [3.02, { gx: k4.gx - 6, gy: k4.gy + 50, sw: 78 }], [3.3, { ...dNum(k5), gx: 96, gy: 40, sw: 104, l: 6 }], [T4.baixo, { ...dNum(k5), F: 168, B: -30 }], [3.66, { gx: k5.gx - 8, sw: 92 }], [3.86, { gx: 92, gy: 70, sw: -20, h: 268 }], [T4.lado, dNum(k6)], [4.12, { gx: k6.gx - 16, sw: -90 }], [4.38, { h: 176, l: 26, gx: 70, gy: 60, sw: -146 }], [T4.abaixa, { h: 158, l: 30, gx: 60, gy: 66, sw: -160, F: 172 }], [4.62, { h: 166, l: 32, x: k6.x + 10, B: -20, by: 0 }],
  [4.78, { x: 150, h: 196, l: 32, gx: 40, gy: 60, sw: -184, F: 300, fy: 26, B: 0 }], [T4.cabo, { x: 226, h: 216, l: 30, gx: 104, gy: 26, sw: -188, F: 322, fy: 0, B: 60, by: 16 }], [5.06, { x: 222, gx: 108, B: 80, by: 0 }], [5.2, { x: 196, h: 240, l: 14, gx: 70, gy: 30, sw: -178 }], [5.4, { x: 180, h: 268, l: 0, gx: 100, gy: -70, sw: -140 }], [5.62, { x: 176, h: 284, l: -2, gx: 90, gy: -40, sw: -98, F: 262, B: 76 }], [5.85, { gx: 96, gy: 10, sw: -84, h: 272, l: 4 }], [6.02, { x: 150, h: 256, l: 2, F: 220, fy: 30, sw: -86 }], [6.2, { x: 44, h: 270, l: -12, F: 110, fy: 12, B: -60, by: 0, gx: 90, gy: 20, sw: -84 }], [T4.macha, { x: 8, h: 262, l: -8, F: 96, fy: 0, B: -84 }], [6.6, { x: 14, sw: -70, h: 268, l: 0, gx: 100, gy: 60 }], [6.84, { gx: 84, gy: 20, sw: -104, h: 280, l: -2 }],
  [T4.prende, { ...dNum(k10), F: 112, B: -76 }], [7.2, dNum(k10b)], [7.38, dNum(k10c)], [T4.puxa, dNum(k11)], [7.76, { h: 256, l: -4, gx: 110, gy: -10, sw: -62 }], [7.98, { x: k11.x - 8, h: 280, l: -4, gx: 60, gy: -70, sw: -26, F: 112 }], [T4.ponta - .06, { x: 34, h: 294, l: 10, gx: 168, gy: -84, sw: -3, F: 136 }], [T4.ponta, { gx: 172, gy: -84, sw: -2 }], [8.46, { gx: 168, gy: -88 }], [8.7, { h: 296, l: 2, gx: 104, gy: -60, sw: -58, x: 24 }], [9.12, { h: 300, l: 2, gx: 100, gy: 0, sw: -70, hd: 10 }], [9.42, { ...dNum(k13), x: k13.x - 92, gx: k13.gx - 46, gy: k13.gy - 6, sw: -4 }], [T4.ombro, { ...dNum(k13), F: 140, B: -70 }], [T4.solta - .16, { l: k13.l + 1 }], [T4.solta - .02, { x: k13.x - 70, gx: k13.gx - 74, l: 2, sw: 0 }], [T4.solta + .16, { gy: k13.gy - 10, gx: k13.gx - 60, sw: -34 }], [10.5, { gx: 110, gy: 10, sw: -48, x: k13.x - 20 }], [11.0, { h: 306, l: 4, gx: 118, gy: 90, sw: -8, hd: 0 }], [11.9, { h: 296, l: 8, gy: 104, sw: 4 }], [12.7, { h: 304, l: 5 }], [20, {}]]);
const d5b = aTri([[.52, dP5({ x: -700, h: 306, l: 18, gx: 80, gy: -40, sw: -70, f: 70, b: -70 })], [.62, { x: -640, h: 280, l: 24, F: -600, B: -760, gx: 70, gy: -80, sw: -96 }], [.8, { x: -480, h: 452, l: 10, F: -420, fy: 170, B: -560, by: 150, gx: 70, gy: -120, sw: -122 }], [.93, { x: -370, h: 420, l: 8, F: -290, fy: 110, B: -440, by: 90, sw: -112 }], [T4.choca, { ...dNum(h1), F: -190, fy: 10, B: -350, by: 14 }], [T4.choca + .16, { ...dNum(h1b), fy: 0, by: 0 }], [1.36, dNum(h2a)], [1.54, dNum(h2b)], [T4.pedra, dNum(h2c)], [1.84, { h: 232, l: 36, gy: h2c.gy - 16, sw: 40, ex: 1 }],
  [1.96, { x: h2c.x - 20, h: 246, l: 12, gx: 90, gy: 60, sw: 20, F: -230, B: -400 }], [2.08, { x: -370, h: 318, l: -8, F: -300, fy: 46, B: -460, by: 40, gx: 60, gy: 30, sw: -20 }], [T4.sobe, { x: -440, h: 306, l: -16, F: -370, fy: 34, B: -530, by: 10, gx: 70, gy: 0, sw: -50 }], [2.34, { x: -466, h: 262, l: -4, F: -400, fy: 0, B: -560, by: 0 }], [2.6, { x: -462, h: 270, l: 8, gx: 76, gy: -10, sw: -72 }], [2.9, { x: -452, h: 278, l: 10, gx: 70, gy: -60, sw: -100, ex: 0 }], [3.1, { x: -420, h: 280, l: 20, gx: 74, gy: -100, sw: -112, F: -330, fy: 30, B: -540 }], [3.34, { x: h5.x - 50, h: 266, l: 24, gx: 100, gy: -70, sw: -78, F: h5.x + 90, fy: 0, B: h5.x - 150 }],
  [T4.baixo, dNum(h5)], [3.66, { gx: h5.gx - 20, gy: h5.gy - 20, sw: 6 }], [3.84, { x: h6.x - 14, h: 296, l: 4, gx: 72, gy: -110, sw: -92 }], [T4.lado, { ...dNum(h6) }], [4.12, { gx: 104, gy: -96, sw: -26 }], [4.28, { x: h6.x - 26, h: 304, l: -12, gx: 56, gy: -108, sw: -146 }], [4.42, { x: h6.x + 10, l: 8, gx: 120, gy: -100, sw: -64, B: h6.x - 90 }], [T4.abaixa, { x: h6.x + 28, h: 304, l: 16, gx: 164, gy: -92, sw: -4 }], [4.6, { x: h6.x + 34, l: 18, gx: 160, gy: -104, sw: -14 }], [4.76, { x: h6.x + 30, l: 6, gx: 110, gy: -140, sw: -76, hd: -8 }], [T4.cabo, { x: -238, h: 304, l: 2, gx: 80, gy: -120, sw: -108, ex: 1 }],
  [5.06, { x: -300, h: 276, l: 34, gx: 60, gy: 40, sw: -20, hd: 16 }], [5.24, { x: -342, h: 220, l: 46, gx: 40, gy: 96, F: -260, B: -430 }], [5.48, { x: -345, h: 112, l: 60, gx: 20, gy: 90, F: -457, B: -473, hd: 20 }], [T4.costas - .05, { l: 58 }], [T4.costas + .1, { h: 98, l: 70 }], [6.4, { h: 110, l: 60 }], [6.9, { x: -350, l: 54 }], [T4.ponta, { x: -478, h: 104, l: 58, F: -590, B: -606 }], [8.42, { x: -486 }], [8.6, { h: 90, l: 70 }], [9.0, { x: -500, h: 110, l: 50, F: -612, B: -628 }], [11, { x: -700, F: -812, B: -828 }], [20, {}]]);
const d6b = aTri([[2.3, dP6_({ x: -770, h: 300, l: 14, gx: 60, gy: 40, sw: 2, f: 80, b: -80 })], [2.6, { x: -800, h: 288, l: -2, gx: 36, gy: 48, F: -700, B: -870 }], [2.72, { x: -770, l: 8, F: -640, fy: 30 }], [T4.haste, { ...dNum(h4), F: -470, fy: 0, B: -730 }], [3.0, { l: 28, gy: 20, sw: -14, ex: 1 }], [3.2, { x: -600, h: 300, l: -4, gx: 80, gy: 0, sw: -34 }], [3.7, { x: -640, h: 306, l: 0, F: -560, B: -720, gx: 70, gy: 30, sw: -48 }], [4.6, { x: -620, l: 6, h: 300, F: -540, ex: 0 }], [5.6, { x: -590, l: 4, gy: 10, sw: -58, F: -510, B: -670 }], [6.3, { x: -500, h: 300, l: 10, F: -420, B: -590, gx: 70, gy: -30, sw: -76 }], [6.72, { x: -500, h: 312, l: -4, gx: 60, gy: -120, sw: -112, F: -400, B: -590 }], [T4.prende, { ...dNum(h10), F: h10.x + 96, B: h10.x - 110 }],
  [7.2, dNum(h10b)], [7.38, dNum(h10c)], [T4.puxa, { ...dNum(h11), ex: 1, F: h11.x + 100, B: h11.x - 110 }], [7.8, { x: h11.x + 10, h: 300, l: 24, gx: 130, gy: 10 }], [7.96, { x: h11.x - 6, h: 316, l: 6, gx: 80, gy: -40 }], [T4.ponta, { x: -384, h: 310, l: -22, hd: -14, gx: 70, gy: -70, F: -300, fy: 20, B: -470 }], [8.36, { x: -430, h: 290, l: -26, F: -330, fy: 60, B: -470, hd: 0 }], [8.52, { x: -500, h: 170, l: -44, F: -340, fy: 90, B: -410, by: 40, gx: 100, gy: -40 }], [T4.senta, { x: -556, h: 46, l: -48, F: -370, fy: 60, B: -420, by: 30 }], [8.82, { h: 56, l: -36, F: -376, fy: 0, by: 0, gx: 90, gy: 60 }], [20, {}]]);
const d7b = aTri([[5.6, dP7({ x: -480 / 1.1, h: 306, l: 16, gx: 60, gy: -90, sw: -116, f: 70, b: -80 })], [5.76, { x: -390 / 1.1, h: 340, l: 14, F: -270 / 1.1, fy: 150, B: -480 / 1.1, by: 0 }], [T4.costas, { x: -290 / 1.1, h: 452, l: 12, F: -232 / 1.1, fy: 172, B: -400 / 1.1, by: 190, gx: 60, gy: -130, sw: -128 }], [6.08, { x: -236 / 1.1, h: 560, l: 4, F: -200 / 1.1, fy: 290, B: -330 / 1.1, by: 260, gx: 56, gy: -130, sw: -134 }], [6.2, { x: -216 / 1.1, h: 470, l: 16, F: -120 / 1.1, fy: 170, B: -330 / 1.1, by: 130, gx: 80, gy: -120, sw: -88 }], [T4.macha, { ...dMac(-212, 214, 34), F: -84 / 1.1, fy: 0, B: -340 / 1.1, by: 0 }], [6.5, dMac(-206, 206, 36)], [6.7, { ...dMac(-222, 216, 24), F: -20 / 1.1, fy: 0 }],
  [6.95, dMac(-262, 194, 2)], [7.15, dMac(-206, 218, 32)], [7.45, dMac(-268, 188, -2)], [7.65, dMac(-206, 218, 32)], [8.0, dMac(-268, 188, -2)], [8.25, dMac(-206, 218, 33)], [8.6, dMac(-272, 184, -4)], [8.85, dMac(-204, 218, 34)], [9.25, dMac(-272, 184, -4)], [T4.ombro - .05, dMac(-210, 214, 9)], [T4.ombro, { ...dM13, ex: 1 }], [9.74, { ...dMac(-208, 210, 8), hd: 7 }], [9.9, { hd: 5 }], [T4.solta, { ...dMac(-210, 210, 6) }], [T4.solta + .3, { x: -214 / 1.1, h: 262, l: 6, gx: 90, gy: -100, sw: -80, hd: -16 }], [T4.vai, { x: -236 / 1.1, h: 290, l: -4, gx: 76, gy: -150, hd: -6, F: -150 / 1.1, B: -330 / 1.1 }]]);
const dMAOS7 = [70, -160];
const dH5 = lut('H5', { X: 0, dir: 1, fase: 1, pega: 44, arma: t => t < T4.cabo + .07 ? 'espada' : null, pose: t => t < .52 ? dRUN(t, -1180, -700, 0, .52, 100, 306, { l: 18, gx: 80, gy: -40 + 6 * Math.sin(t * 20), sw: -70, pega: 44 }) : d5b(t) });
const dH6 = lut('H6', { X: 0, dir: 1, fase: 1, arma: t => t < T4.haste + .001 ? [-230, 498, 8] : t < T4.puxa ? [-230, dCORTE4, 8] : null, pose: t => t > 9.2 ? dFoge(d6b(9.2), t - 9.2) : t < 2.3 ? dRUN(t, -1240, -770, .5, 2.3, 74, 300, { l: 14, gx: 60, gy: 40, sw: 2, pega: 125 }) : d6b(t) });
const dH7 = lut('H7', { X: 0, dir: 1, fase: 1, esc: 1.1, pega: 80, rostoLivre: true, arma: t => t < T4.solta + .02 ? [-80, 262, 12] : null, pose: t => { if (t < 5.6) return dRUN(t, -1300 / 1.1, -480 / 1.1, 3.6, 5.6, 86, 306, { l: 16, gx: 60, gy: -90 + 5 * Math.sin(t * 17), sw: -116, pega: 80 }); if (t < T4.vai) return d7b(t); const p = d7b(T4.vai), a = t - T4.vai, w = anda(300 * a, 60, 300); return { ...p, x: p.x - 270 * a * tl(a, 0, .3), f: lerp(p.f, w.f, tl(a, 0, .25)), b: lerp(p.b, w.b, tl(a, 0, .25)), fy: w.fy, by: w.by }; } });
const dK4_ = lut('Kaito', { X: X15, dir: -1, arma: 'espada', pose: dTK4 });
const dN = (t, som, a) => ({ t, tipo: 'alvo', livre: true, som, semFaisca: true, ...(a ? { a } : {}) });
const LT16 = luta({ nome: '16: os três', ini: SC[15], t0: 0, t1: SC[16] - SC[15], lut: [dH6, dH5, dH7, dK4_], fundo: [['H5', 'H6'], ['H6', 'H7'], ['H5', 'H7']], presas: [[T4.choca, 1.96], [T4.prende, T4.puxa]], ev: [dN(.6, 'vento2', 'H5'), { t: T4.choca, tipo: 'choque', a: 'H5', b: 'Kaito', forte: true, som: ['aparada1', 'lamina1'] }, dN(1.4, 'raspada'), { t: T4.pedra, tipo: 'alvo', a: 'H5', p: [6, -3], som: 'pedra' }, { t: T4.sobe, tipo: 'esquiva', a: 'Kaito', b: 'H5', som: 'vento2' }, { t: T4.haste, tipo: 'choque', a: 'H6', b: 'Kaito', madeira: true, forte: true }, { t: T4.baixo, tipo: 'choque', a: 'H5', b: 'Kaito', som: 'lamina2' }, { t: T4.lado, tipo: 'choque', a: 'H5', b: 'Kaito', som: 'lamina3' }, { t: T4.abaixa, tipo: 'esquiva', a: 'H5', b: 'Kaito', som: 'vento1' }, { t: T4.cabo, tipo: 'acerto', a: 'Kaito', b: 'H5', com: 'cabo', forte: true, som: 'golpe' }, dN(5.48, 'queda'), { t: T4.costas, tipo: 'acerto', a: 'H7', b: 'H5', com: 'pe', som: 'soco2', semReacao: true, semFaisca: true },
  { t: T4.macha, tipo: 'esquiva', a: 'H7', b: 'Kaito', som: ['estouro', 'tranca'], forte: true }, { t: T4.prende, tipo: 'choque', a: 'H6', b: 'Kaito', madeira: true }, dN(7.5, 'raspada'), { t: T4.ponta, tipo: 'esquiva', a: 'Kaito', b: 'H6', som: 'vento3' }, dN(T4.senta, 'queda'), { t: T4.ombro, tipo: 'acerto', a: 'Kaito', b: 'H7', som: 'clique', semReacao: true, semFaisca: true }] });
function dMachado() { sh(P([[-80, -9, 1], [240, -9, 1], [240, 9, 1], [-80, 9, 1]]), '#7a5230', '#4b301a', 4.5, 0, -5); for (const x of [-60, -40, -20]) ln(P([[x, -9], [x + 9, 9]], false), '#c9b48a', 4); sh(P([[196, -26, 1], [252, -26, 1], [256, 14, 1], [276, 74], [262, 96, 1], [222, 104], [184, 88, 1], [198, 14, 1]]), '#5b5866', '#383541', 5, 8, -7); ln(P([[186, 86], [222, 100], [262, 93]], false), '#dfe6ee', 7); ln(P([[206, -12], [246, -12]], false), '#8b8794', 4); }
const dComRoupa = (R, fn) => { const o = ROUPAS[0]; ROUPAS[0] = R; try { return fn(); } finally { ROUPAS[0] = o; } };
const dB4 = (L, t, R, v, arma, o) => dComRoupa(R, () => em(0, () => dBand(L, t, 0, v, arma, o), 0, L.esc || 1));
const dFaixaH5 = (q, T) => sh(P([[...T(-40, 170), 1], [...T(-18, 190), 1], [...T(44, 60), 1], [...T(40, 30), 1]]), '#b3262e', '#701419', 4, 4, -4);
const dMACHFIX = () => { const p = cR(dH7, d7b(T4.solta)); return [[p.G[0] * 1.1, p.G[1] * 1.1], Math.atan2(p.u[1], p.u[0]) / RAD]; };
const dMachPedra = (dy = 0, r = 0, dx = 0) => { const [G, a] = dMACHFIX(); g.save(); g.translate(G[0] + dx, G[1] + dy); g.rotate((a + r) * RAD); g.scale(1.1, 1.1); dMachado(); g.restore(); };
const dRacha = () => { for (const [x, y, X, Y] of [[60, 0, 24, 20], [60, 0, 98, 24], [60, 0, 64, 34]]) ln(P([[x, y], [(x + X) / 2 + 6, (y + Y) / 2], [X, Y]], false), 'rgba(40,36,42,.8)', 5); };
function dCai16(t) {
  const e = cEst({ ...dH6, arma: [-230, dCORTE4, 8] }, T4.haste).arma; dNoRio(t, T4.haste, T4.haste + .85, e[1], 0, () => dHaste(-4, 114, true), 40);
  const w = T4.cabo + .07, S = cEst(dH5, w - .01).guarda; dNoRio(t, w, w + 1, S, -130, () => espadaAco(), -330);
  if (t >= T4.sobe && t < 3.1) { const a = t - T4.sobe, q = cW(dL5, corpo(d5b(T4.sobe), 1).S); dSolta([q[0] + 50 + 40 * a, q[1] + 60 - 90 * a + 620 * a * a], -50 + 260 * a, () => sh(P([[-64, -8, 1], [0, -14 + 8 * Math.sin(a * 14)], [66, -8, 1], [66, 10, 1], [0, 8 + 8 * Math.sin(a * 14)], [-64, 10, 1]]), '#b3262e', '#701419', 4, 3, -3)); }
  if (t >= T4.puxa) { const B = tt => { const P_ = cPt(dLK, dTK4(tt), 150); return P_; }, sa = d6b(T4.puxa).sw, fim = 7.76, ang = sa + (dTK4(T4.puxa).sw - dTK4(Math.min(t, fim)).sw); if (t < fim) { const q = B(t); g.save(); g.translate(...q); g.rotate(ang * RAD); g.translate(-dPAU, 0); dHaste(230, dCORTE4, false); g.restore(); } else { const q = B(fim), c = Math.cos(ang * RAD), s = Math.sin(ang * RAD); dNoRio(t, fim, fim + .75, [q[0] - 230 * c, q[1] - 230 * s], ang, () => dHaste(330, 284, false), 60); } }
}
const dCAM16 = t => { const a = eio(tl(t, 4.75, 4.98)) * (1 - dSm(t, 5.3, 5.8)), b = dSm(t, 8.9, 9.7) * (1 - dSm(t, 10.4, 11.5)); return C_(lerp(lerp(-80, -70, dSm(t, 0, 1)), lerp(-60, -40, b), Math.max(a, b)), lerp(.92, .92 + .1 * a + .22 * b, Math.max(a, b)), 60 * b); };
function d16(u, D) {
  const t = relogio(LT16, u), c = abalo(LT16, u, dCAM16(u)); ponteP(c, u, u + 5); inCam(c, 1, () => {
    aFilaG(u, 100 + 40 * dSm(u, 6.4, 7.2) + 60 * dSm(u, 8.6, 9.6), u > 6.4 ? 1 : 0); const tt = D15 + u; if (u < 3.4) { dBand(dH4, tt, 3, u, () => {}); dBand(dH3, tt, 2, u, () => {}); }
    for (const L of [dH6, dH5, dH7, dK4_]) dRastro(L, t); if (t >= T4.macha) dRacha();
    dB4(dH6, t, dR6, u, () => { const a = dH6.arma(t); dHaste(-a[0], a[1], t < T4.haste + .001); }); dB4(dH5, t, dR5, u, () => espadaAco(), { bandoleira: t < T4.sobe ? dFaixaH5 : undefined }); if (t < T4.puxa) dCai16(t);
    const maos = t > T4.solta + .02 ? dSm(t, T4.solta, T4.vai) : 0; if (t > 3.6) dB4({ ...dH7, pose: maos ? w => { const p = dH7.pose(w); return { ...p, solta: [lerp(p.gx - 60, 40, maos), lerp(p.gy + 20, -165, maos)] }; } : dH7.pose }, t, dR7, u, dMachado); if (t > T4.solta + .02) dMachPedra();
    em(X15, () => { const p = dK4_.pose(t); sombraC(-p.x, 115); kaito(p, 2, -1, u); }); if (t >= T4.puxa) dCai16(t);
    aPoeira(20, 0, u - T4.pedra, .5, '226,216,196', 10, 140); aPoeira(-330, 0, u - 5.48, .6, '226,216,196', 14, 200); aPoeira(60, 0, u - T4.macha, .7, '226,216,196', 22, 280); aPoeira(-556, 0, u - T4.senta, .6, '226,216,196', 14, 200); faiscas(LT16, u);
  }); flocos(u + 32, 'petala', 90); const q = [[T4.cabo + .5, 35], [T4.senta, 34], [T4.vai, 33]].filter(([a]) => u >= a).pop(); faltam(q ? q[1] : 36, q ? Math.max(0, 1 - (u - q[0]) / .45) ** 2 : 0);
}


// ================= 17. sete caídos =================
const DUR16 = SC[16] - SC[15], dK16f = aFeet(dTK4(DUR16)), dRESP = (t, k) => Math.sin(t * 8.4) * k;
const dTK5 = aTri([[0, { ...POSE, ...dK16f }], [.5, { h: 286, l: 14, gx: 104, gy: 112, sw: 9 }], [2.3, { h: 290, l: 12, gy: 110, sw: 7 }], [3.95, {}], [4.1, { h: 300, l: 4, gx: 96, gy: 100, sw: 14 }], [4.5, { x: 6, F: 120, B: -110, by: 26 }], [4.62, { B: -130, by: 0, fy: 26, gx: 90, gy: 60, sw: 90 }], [4.82, { x: 0, F: 74, fy: 0, hp: 0, sh: 0, gx: 74, gy: 100, sw: 130, h: 306, l: 2 }], [5.0, { hp: .8, gx: 60, gy: 90, sw: 142, sh: .1 }], [5.12, { hp: 1, sh: .25 }], [5.36, { sh: .8 }], [5.48, { sh: 1 }], [5.6, { F: 70, B: -100, h: 312 }], [6.4, { ...SENTADO, x: 0, F: -112, B: -128, hd: 0 }], [12, {}]]);
const dVapor = (x, y, t, s = 1) => { for (let i = 0; i < 4; i++) { const k = ((t * .9 + i / 4) % 1.0); if (Math.sin(t * 8.4 - k * 2) < -.2) continue; g.fillStyle = `rgba(255,255,255,${.55 * (1 - k)})`; g.beginPath(); g.arc(x - (30 + 90 * k) * s, y + (6 - 34 * k + i * 4) * s, (8 + 22 * k) * s, 0, 7); g.fill(); } };
const dSLA = 3.58, dFIMC = 2.7;
function d18(u, D) {
  const Z = D - dFIMC, A = 1.95, B = 3.08, C = 4.12, x = u < 2.2 ? lerp(-1560, dFIM_GX, tl(u, 0, 2.2)) : dFIM_GX, and = x < dFIM_GX, w = anda(x + 1560, 86, 306), tr = passoG.map(T => u - T).find(h => h >= 0 && h < .3);
  const camb = u < A ? C_(lerp(-60, -90, u / A), lerp(.9, .86, u / A)) : u < B ? C_(-250, 1.5, lerp(-10, 700, eio(tl(u, A + .12, B - .12)))) : u < C ? C_(-110, 1.17, 120) : C_(lerp(-60, dFIM_CAM.cx, dSm(u, C, 6.6)), lerp(.93, dFIM_CAM.z, dSm(u, C, 6.6))), c = aTreme({ ...camb }, tr === undefined ? 9 : tr, .3, 24); aTreme(c, u - dSLA, .4, 54);
  ponteP(c, u, u + 5); inCam(c, 1, () => {
    const ab = dSm(u, .75, 1.35); [[-860, 3, -1], [-750, 2, 1], [-640, 1, -1]].forEach(([X, i, d], j) => em(lerp(X - 40, X - 120, ab), () => { sombraC(0, 100); bandido({ h: 306 - 6 * ab, l: -6 - 12 * ab, hd: -18 * ab, gx: 60, gy: 116, sw: -72 - j * 5, f: 60 - 20 * ab, b: -64 + 20 * ab, pega: 96, ex: 1 }, i, ab > .5 && u < 1.9 ? -1 : 1, u); }, d > 0 ? 0 : -16 * ab * (u < 1.9 ? 1 : 1 - tl(u, 1.9, 2.4)), 1));
    // o porrete sobe para o ombro só no fim: a sombra dele cobre o Kaito
    const er = dSm(u, 5.3, 6.5), ag = u < 3.38 ? 0 : ein(tl(u, 3.38, dSLA)) * (1 - dSm(u, 4.25, 5.0)), g0 = u < 5.3 ? G_ANDA : mist(G_ANDA, dFIM_G, er), esc = u < B ? dFIM_G.esc : [dFIM_G.esc[0], lerp(lerp(92, 20, dSm(u, 3.12, 3.38)), 190, ein(tl(u, 3.38, dSLA))) + (92 - 190) * dSm(u, 4.3, 5.0)];
    const p = { ...g0, ...(and ? w : {}), esc, h: lerp(and ? w.h : 306, 214, ag), l: lerp(g0.l, 14, ag), f: and ? w.f : 74, b: and ? w.b : -84 }, resp = u > 5 ? 1.6 * Math.sin(u * 2.2) * (1 - dSm(u, Z - .8, Z - .2)) : 0; p.h += resp;
    em(x, () => { sombraC(0, 190); aCoxa(0, () => gigante(p, 1, u)); });
    if (u > dSLA) { const r = gigCorpo(p), X = dFIM_GX + 236, h = u - dSLA; aPoeira(X, 0, h, .7, '226,216,196', 22, 300); if (h < .22) { g.save(); g.translate(X, -6); for (let j = 0; j < 12; j++) { const a = PI + j / 11 * PI, d = 60 + 420 * h; ln(P([[Math.cos(a) * d * .6, Math.sin(a) * d * .4], [Math.cos(a) * d, Math.sin(a) * d * .7]], false), `rgba(255,240,190,${1 - h / .22})`, 7); } g.restore(); } }
    const so = dSm(u, .9, 2.2), so2 = dSm(u, 5.3, 6.5); g.fillStyle = `rgba(30,24,50,${.2 * so + .16 * so2})`; g.beginPath(); g.ellipse(X15 - 60 + 40 * so2, 4, (300 + 60 * so2) * so, 18 + 4 * so2, 0, 0, 7); g.fill();
    // machado: treme a cada passo, a batida do escudo o solta e ele cai no rio
    const pulo = tr === undefined ? 0 : Math.sin(PI * tr / .3); if (u < dSLA) dMachPedra(-3 * pulo, 2.4 * pulo * Math.sin(u * 60)); else { const h = u - dSLA, [G_, an] = dMACHFIX(); if (h < .62) { const q = [G_[0] + 60 * h, G_[1] - 950 * h + 2700 * h * h]; if (q[1] < 420) dSolta(q, an + 150 * h, () => { g.scale(1.1, 1.1); dMachado(); }); } const sp = h - .62; if (sp > 0 && sp < .8) dNoRio(u, dSLA - .5, dSLA + .62, [G_[0] + 80, -100], 0, () => {}, 0); }
    const s = dSm(u, 4.2, 4.95); em(X15, () => { sombraC(0); kaito(mist({ ...POSE, ...SENTADO, hd: -14 * dSm(u, 1.0, 1.6) }, { ...POSE, ...dFIM_K }, s), 2, -1, u); if (so2 > 0) { dSombraK(so2, u); } });
  }); flocos(u + 24, 'petala', 90); const some = u < B ? tl(u, A - .2, A) : 1 - dSm(u, B + .1, B + .4); if (some < 1) { g.globalAlpha = 1 - some; faltam(33); g.globalAlpha = 1; }
  if (u > Z) dCartao(u - Z);
}
// a sombra do porrete cobre o Kaito inteiro: o corpo dele redesenhado escuro, numa camada à parte
const dCV = Object.assign(document.createElement('canvas'), { width: 1080, height: 1920 });
function dSombraK(k, u) { const M = dCV.getContext('2d'), T = g.getTransform(), old = g, os = SIL; M.setTransform(1, 0, 0, 1, 0, 0); M.clearRect(0, 0, 1080, 1920); M.setTransform(T); g = M; SIL = '#181230'; try { kaito({ ...POSE, ...dFIM_K }, 2, -1, u); } finally { g = old; SIL = os; } g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = .34 * k; g.drawImage(dCV, 0, 0); g.restore(); }
return { d16, d18 };
}
