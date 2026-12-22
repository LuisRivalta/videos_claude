// [CLAUDE-CODE-AUDIT]
// ID                 : 20261222-162029-bbf2
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Cena do teste do duelo
// Assunto            : Coreografia, cameras, legenda e efeitos do duelo
// Origem             : solicitacao do usuario
// Motivo             : O usuario pediu a luta sem a quebra da espada
// Criado em          : 2026-12-22 16:10:49
// Ultima modificacao : 2026-12-22 16:20:29
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// Teste do duelo: Cedric ataca, Kael desvia do primeiro golpe, rebate o segundo e para a lamina na garganta dele.
// Uma linha do tempo so para a luta (segundos contados a partir de A, o inicio do ataque); corte de camera nunca move ninguem.
import * as THREE from 'three';
import { W, H, D, TAU, clamp, lerp, smooth, easeOut, wobble, rng, makeStage, makeKid, pose, FACES, block, add, plastic } from '../_fonte/boneco.js';
import { espadaComum, espadaCedric, CABELOS, forte, magro, roupaSimples, uniforme, capa, PONTA } from '../_fonte/figurino.js';
import { criarArena } from '../_fonte/arena.js';
import { empunhar, ponto, distLaminas, rastro, faiscas } from '../_fonte/luta.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), falas = await (await fetch('./falas/bocas.json')).json();

// ================================================================ tempos
const I = [.45]; I[1] = I[0] + falas[0].dur + .3; const A = I[1] + falas[1].dur + .75;
const T = { passa: A + .58, apara: A + 1.22, mate: A + 1.92 }; I[2] = T.mate + 2.5;
const DUR = Math.ceil((I[2] + falas[2].dur + 1.3) * 30) / 30, corte2 = I[0] + falas[0].palavras.find(p => p.w.toLowerCase() === 'minha').t - .12;

// ================================================================ palco
const gl = document.createElement('canvas'), tela = document.getElementById('c').getContext('2d');
const palco = makeStage(gl, { sun: 2.5, hemi: 1.0, ground: '#d8b98a', sunFrom: [-11, 17, 12], shadow: [-13, 13, 13, -13], glow: .6, env: .3 }), { scene, camera, renderer } = palco;
palco.sun.color.set('#ffe9c4'); palco.hemi.color.set('#d5e8ff'); const contra = new THREE.DirectionalLight('#9fc8ff', .9); contra.position.set(9, 9, -12); scene.add(contra);
scene.fog = new THREE.FogExp2('#e8dcc4', .0012);
const arena = criarArena(scene);

Object.assign(FACES, {
  calmo: { eyes: 'dot', lid: .2, brow: 7, lift: -10, mouth: 'line' }, calmoA: { eyes: 'dot', lid: .2, brow: 7, lift: -10, mouth: 'fala' }, calmoB: { eyes: 'dot', lid: .2, brow: 7, lift: -8, mouth: 'falaG' }, firme: { eyes: 'dot', lid: .16, brow: 18, lift: -15, mouth: 'line' }, forca: { eyes: 'dot', lid: .12, brow: 24, lift: -16, mouth: 'teeth' }, calmoP: { eyes: 'closed', brow: 7, lift: -10, mouth: 'line' },
  arrog: { eyes: 'dot', lid: .3, brow: 6, lift: -2, arco: 20, mouth: 'canto' }, arrogA: { eyes: 'dot', lid: .3, brow: 6, lift: -2, arco: 20, mouth: 'cantoA' }, arrogB: { eyes: 'dot', lid: .2, brow: 6, lift: 4, arco: 24, mouth: 'cantoB' }, arrogP: { eyes: 'closed', brow: 6, lift: -2, arco: 16, mouth: 'canto' },
  ataque: { eyes: 'dot', lid: .1, brow: 22, lift: -10, mouth: 'grin' }, ataque2: { eyes: 'dot', brow: 24, lift: -12, mouth: 'yell' }, susto: { eyes: 'wide', brow: -10, lift: 20, mouth: 'o' }, pavor: { eyes: 'wide', brow: -22, lift: 24, mouth: 'wavy', suor: true }, pavor2: { eyes: 'wide', brow: -24, lift: 27, mouth: 'o', suor: true },
});
const kael = makeKid({ skin: '#eebb91', shirt: '#e6d8b8', collar: '#cbb88f', pants: '#5d4a38', shoes: '#4b3323', sole: '#2f2118', face: { iris: '#25b35a', brow: '#3b2414' } }); CABELOS.medio(kael, '#4a2d1b'); forte(kael); roupaSimples(kael);
const cedric = makeKid({ skin: '#f7d2b4', shirt: '#f3f0ea', collar: '#e8bd4a', pants: '#25356e', shoes: '#1d2036', sole: '#e8bd4a', face: { iris: '#5b7fd6', brow: '#1d1a26' } }); CABELOS.alinhado(cedric, '#211d2e'); magro(cedric); uniforme(cedric, { cor: '#f3f0ea', nobre: true }); const vento = capa(cedric);
const mestre = makeKid({ skin: '#d9a57c', shirt: '#4a2230', pants: '#2c2a33', shoes: '#26222b', sole: '#19161c', hair: ['short', '#a7a9b0'], face: { brow: '#7d8088' } }); uniforme(mestre, { cor: '#4a2230' }); add(mestre.elbowR, block(.95, 1.25, .08, { r: .03 }), '#8a5a35', -.1, -.75, .4, -70); add(mestre.elbowR, block(.8, 1.05, .03, { r: .01 }), '#fbf7ea', -.1, -.73, .46, -70);
scene.add(kael.root, cedric.root, mestre.root); const eK = espadaComum({ gasta: true }), eC = espadaCedric();

// ================================================================ coreografia
// h = mao e d = direcao da lamina, em [frente, altura, lado da camera]; x = lugar no chao. O que nao muda vem da marca anterior
const CAMPOS = ['x', 'y', 'yaw', 'lean', 'twist', 'roll', 'h', 'd', 'legL', 'legR', 'solto', 'cab'];
const trilha = marcas => { // curva suave que nunca passa do valor marcado
  let ant = {}; const ks = marcas.map(([t, m]) => { ant = { ...ant, ...m }; return [t, CAMPOS.flatMap(c => ant[c])]; }), n = ks.length;
  const inc = ks.map((_, i) => ks[0][1].map((_, c) => { if (!i || i === n - 1) return 0; const a = (ks[i][1][c] - ks[i - 1][1][c]) / (ks[i][0] - ks[i - 1][0]), b = (ks[i + 1][1][c] - ks[i][1][c]) / (ks[i + 1][0] - ks[i][0]); return a * b <= 0 ? 0 : 2 * a * b / (a + b); }));
  return t => { let v; if (t <= ks[0][0]) v = ks[0][1]; else if (t >= ks[n - 1][0]) v = ks[n - 1][1]; else { let i = 0; while (t > ks[i + 1][0]) i++; const h = ks[i + 1][0] - ks[i][0], s = (t - ks[i][0]) / h, s2 = s * s, s3 = s2 * s; v = ks[i][1].map((a, c) => (2 * s3 - 3 * s2 + 1) * a + (s3 - 2 * s2 + s) * h * inc[i][c] + (3 * s2 - 2 * s3) * ks[i + 1][1][c] + (s3 - s2) * h * inc[i + 1][c]); }
    const o = {}; let k = 0; for (const c of CAMPOS) { const m = Array.isArray(ant[c]) ? ant[c].length : 0; o[c] = m ? v.slice(k, k + m) : v[k]; k += m || 1; } return o; };
};
const GUARDA = { legL: [20, 7, 12], legR: [-22, 7, 10] }, AVANCO = { legL: [46, 6, 50], legR: [-40, 6, 14] };
const tC = trilha([
  [0, { x: 4.6, y: 0, yaw: -66, lean: -3, twist: 0, roll: 0, h: [.35, 3.0, 1.85], d: [.3, .93, .22], legL: [4, 8, 2], legR: [10, 8, 8], solto: [-16, 34, 92], cab: [-6, 0, 4] }],
  [corte2 - .3, {}], [corte2 + .5, { h: [.45, 3.2, 1.95], d: [.16, .93, .34], cab: [-8, 8, 6], twist: -6 }], [corte2 + 2.4, { h: [.5, 3.3, 1.95], d: [.3, .92, .26], cab: [-3, -4, 3] }], [I[1], { h: [.4, 3.1, 1.9], d: [.35, .92, .2], cab: [-4, 0, 3] }],
  [A - .6, {}], [A - .12, { x: 4.95, lean: 24, yaw: -74, twist: 24, h: [-.35, 3.0, 2.2], d: [-.72, .42, .3], legL: [50, 7, 84], legR: [-12, 7, 60], solto: [50, 20, 40], cab: [-20, 0, 0] }], [A, {}],
  [A + .2, { x: 2.35, lean: 24, twist: -6, h: [.2, 4.65, 1.45], d: [-.35, .94, 0], ...AVANCO, solto: [-60, 26, 20] }],
  [A + .34, { x: 1.5, twist: -32, h: [.62, 4.75, .95], d: [.52, .85, 0], cab: [-14, 0, 0] }], [A + .43, { h: [.85, 4.55, .72], d: [.84, .54, 0] }], [A + .72, { x: 1.44, lean: 24, h: [1.0, 3.95, .62], d: [.97, -.24, 0] }],
  [A + .84, { lean: 32, h: [.85, 2.95, .8], d: [.6, -.78, 0], cab: [-22, 0, 0] }], [A + 1.03, { x: 1.95, lean: 26, twist: 10, h: [.55, 2.62, 1.85], d: [.62, -.62, .2] }],
  [T.apara, { x: 2.65, lean: 16, twist: -16, h: [1.1, 2.9, 1.5], d: [.955, -.3, 0], cab: [-10, 0, 0] }], [T.apara + .05, {}], [T.apara + .15, { x: 2.8, lean: 2, h: [.75, 3.95, 1.8], d: [.45, .88, .14], cab: [-8, 10, 0] }], [T.apara + .3, { x: 3.1, yaw: -80, lean: -13, twist: 14, h: [-.45, 4.45, 2.3], d: [-.5, .8, .33], ...GUARDA, solto: [40, 56, 24], cab: [-6, 20, 0] }],
  [T.mate, { x: 3.2, yaw: -86, lean: -9, twist: 6, h: [-.5, 4.1, 2.45], d: [-.55, .72, .42], legL: [16, 9, 10], legR: [-20, 9, 8], solto: [20, 50, 26], cab: [-9, 34, 0] }], [T.mate + .5, {}], [T.mate + 2.2, { twist: 0, h: [-.3, 2.75, 2.2], d: [-.5, -.62, .6], solto: [-14, 34, 24], cab: [-9, 18, 0] }],
]);
const parado = { x: -2.6, y: 0, yaw: 66, lean: 0, twist: 0, roll: 0, h: [.0, 2.62, 1.85], d: [.82, -.5, .28], legL: [12, 7, 6], legR: [-12, 7, 6], solto: [4, 10, 14], cab: [2, 0, 0] };
const mK = fim => [
  [0, parado], [I[1], {}], [I[1] + 1.4, { cab: [-2, 4, 0] }], [A + .1, { ...GUARDA, yaw: 72, x: -2.5, h: [.15, 2.65, 1.85], d: [.85, -.45, .2], cab: [0, 0, 0] }], [A + .34, { x: -2.42, lean: -7 }], [A + .56, { lean: -25, roll: 0, twist: -8, legL: [34, 7, 26], legR: [-30, 7, 34], solto: [-46, 30, 20], cab: [-2, 0, 0], h: [-.55, 2.6, 1.9], d: [.88, -.4, .2] }], [A + .76, { lean: -23 }],
  [A + 1.0, { lean: -2, twist: 4, h: [.75, 3.2, 1.6], d: [.8, -.5, .1], ...GUARDA }], [T.apara, { x: -2.4, lean: 5, twist: 10, h: [1.0, 3.5, 1.35], d: [.655, -.75, .06] }], 
  [T.apara + .05, {}], [T.apara + .15, { x: -2.45, h: [.95, 3.75, 1.4], d: [.6, .8, 0], cab: [-6, -10, 0] }],
  [T.apara + .36, { x: -2.35, yaw: 80, lean: 2, twist: -22, h: [-.25, 3.2, 1.75], d: [.95, .3, .06], legL: [44, 7, 60], legR: [-18, 7, 24], solto: [20, 20, 40], cab: [-6, -20, 0] }],
  [T.apara + .46, {}], [T.mate, { x: fim, lean: 10, twist: 24, yaw: 84, h: [1.12, 3.4, 1.05], d: DF, legL: [38, 7, 34], legR: [-34, 7, 10], solto: [-30, 18, 18], cab: [-8, -46, 0] }], [DUR, {}]];
const treme = (t, k) => [k * Math.sin(t * 47) * .6, k * Math.sin(t * 61 + 1), k * Math.sin(t * 53 + 2) * .6];
let falta = {}, DF = [1, 0, 0];
const mostra = (K, lado, esp, tr, F, t, medo = 0) => { const p = tr(t), tr3 = treme(t, medo); pose(K, { x: p.x, y: p.y, yaw: p.yaw, lean: p.lean, twist: p.twist, roll: p.roll, legL: p.legL, legR: p.legR, ['arm' + (lado === 'L' ? 'R' : 'L')]: p.solto, head: [p.cab[0], p.cab[1], p.cab[2] + tr3[0] * 14], face: 'calmo' }); falta[lado] = empunhar(K, lado, esp, V(p.x + F * p.h[0] + tr3[0], p.h[1] + p.y + tr3[1], p.h[2] + tr3[2]), V(F * p.d[0], p.d[1], p.d[2])); return p; };
const medo = t => .02 * smooth(T.mate, T.mate + .3, t), poeC = t => mostra(cedric, 'R', eC, tC, -1, t, medo(t));
// a ponta da espada do Kael para a 0,07 do queixo do Cedric: o lugar do Kael sai dessa conta
const garganta = t => { poeC(t); const n = cedric.neck.getWorldPosition(V()); return n.add(V(-.6, .0, .1)); };
const G = garganta(T.mate + .5).add(V(-.07, 0, 0)); let xF = -2.2; for (let i = 0; i < 12; i++) { const q = trilha(mK(xF)); mostra(kael, 'L', eK, q, 1, T.mate + .5); const m = eK.getWorldPosition(V()), v = G.clone().sub(m); DF = v.clone().normalize().toArray(); xF += Math.sqrt(PONTA ** 2 - v.y ** 2 - v.z ** 2) < 1e9 ? v.x - Math.sqrt(PONTA ** 2 - v.y ** 2 - v.z ** 2) : 0; }
const tK = trilha(mK(xF)), poeK = t => mostra(kael, 'L', eK, tK, 1, t);

// ================================================================ efeitos
const rC = rastro(scene, [.07, .3, .85]), rK = rastro(scene, [.5, .47, .4]); poeK(T.apara); poeC(T.apara); const cA = distLaminas(eK, eC)[3]; poeC(A + .85); const cS = ponto(eC, 1);
const fAzul = [.7, 1.7, 3.2], fOuro = [3, 1.9, .7], chispa = faiscas(scene, [[cS.x, .1, cS.z, A + .85, 16, .6, fAzul], [...cA.toArray(), T.apara, 40, 1.05, fOuro], [...cA.toArray(), T.apara, 26, 1.05, fAzul]]);
// raios em volta da lamina do Cedric
const raios = Array.from({ length: 16 }, () => { const m = new THREE.Mesh(new THREE.BoxGeometry(.03, 1, .03), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.2, 2.3, 3.6), fog: false })); scene.add(m); return m; });
const riscos = Array.from({ length: 9 }, (_, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(1, .035 + .02 * (i % 3), .035), new THREE.MeshBasicMaterial({ color: new THREE.Color(.5, 1.3, 2.8), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); scene.add(m); return m; });
// ================================================================ cameras: [px, py, pz, alvo x, y, z, abertura]
const CAM = [
  [0, [[0, [-5.3, 5.35, 4.7, 3.7, 4.3, .75, 50]], [corte2, [-4.5, 5.15, 4.3, 3.9, 4.4, .8, 47]]]],
  [corte2, [[corte2, [.1, 3.6, 4.2, 4.3, 4.95, 1.15, 54]], [I[1] - .1, [.5, 3.7, 3.9, 4.3, 4.95, 1.15, 51]]]],
  [I[1] - .1, [[I[1] - .1, [.75, 4.05, 4.0, -2.35, 4.15, .3, 48]], [A - .42, [.35, 4.25, 3.5, -2.4, 4.4, .25, 42]]]],
  [A - .42, [[A - .42, [-6.9, 5.2, 8.6, 1.1, 3.3, 0, 56]], [A, [-6.7, 5.0, 8.6, 1.2, 3.4, 0, 56]], [A + .36, [-5.2, 4.7, 8.6, -.5, 3.7, 0, 56]]]],
  [A + .36, [[A + .36, [-1.6, 4.5, 7.6, -1.75, 4.4, 0, 50]], [A + .78, [-1.7, 4.4, 7.0, -1.9, 4.3, 0, 48]], [A + .98, [-.8, 3.9, 8.8, -.5, 3.6, .3, 52]]]],
  [A + .98, [[A + .98, [-.6, 3.7, 9.4, -.3, 3.5, .5, 52]], [T.apara, [0, 3.4, 9.6, .25, 3.4, .6, 55]], [T.apara + .36, [.6, 3.2, 11.8, 1.0, 3.6, .3, 61]], [T.mate, [.7, 3.2, 11.6, 1.05, 3.6, .3, 60]], [T.mate + .8, [.75, 3.3, 10.6, 1.0, 3.7, .3, 58]]]],
  [T.mate + .8, [[T.mate + .8, [.6, 4.6, 5.4, 3.12, 5.12, .1, 24]], [T.mate + 1.35, [.6, 4.55, 5.4, 3.08, 5.05, .1, 25]], [T.mate + 2.45, [.4, 4.3, 6.6, 2.2, 4.05, .2, 43]]]],
  [T.mate + 2.45, [[T.mate + 2.45, [.8, 2.5, 13, 1.1, 3.0, 0, 61]], [DUR, [.85, 3.0, 12.2, 1.1, 3.2, 0, 58]]]],
];
const camEm = t => { const ks = CAM.filter(c => t >= c[0] - 1e-6).at(-1)[1]; let i = 0; while (i < ks.length - 2 && t > ks[i + 1][0]) i++; const a = ks[i], b = ks[i + 1], s = smooth(a[0], b[0], t); return a[1].map((v, j) => lerp(v, b[1][j], s)); };

// ================================================================ legenda, na cor de quem fala
const COR = { cedric: '#62c4ff', kael: '#6dff94', narrador: '#ffd23f' }, FONTE = "'Arial Black', Arial, sans-serif", blocos = [];
falas.forEach((f, n) => { const tx = f.texto.split(/\s+/); let b = null; f.palavras.forEach((w, i) => { const p = tx[i]; if (!b || (b.map(x => x.p).join(' ') + ' ' + p).length > 16 || /[.,:?!]$/.test(b.at(-1).p)) blocos.push(b = Object.assign([], { cor: COR[f.quem] })); b.push({ p, t: I[n] + w.t }); b.fim = I[n] + w.t + w.d; }); }); blocos.forEach((b, i) => { b.ate = Math.min(b.fim + .4, blocos[i + 1]?.[0].t ?? 1e9); });
const legenda = t => { const b = blocos.find(b => t >= b[0].t && t < b.ate); if (!b) return; const g = tela, pl = b.map(w => w.p.replace(/[.,:;]$/, '').toUpperCase()); let tam = 84; const med = () => { g.font = `900 ${tam}px ${FONTE}`; const e = g.measureText(' ').width; return [e, pl.reduce((a, p) => a + g.measureText(p).width, 0) + e * (pl.length - 1)]; }; let [e, L] = med(); if (L > 940) { tam *= 940 / L; [e, L] = med(); } let x = 540 - L / 2; g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineJoin = 'round'; const s = 1 + .08 * (1 - easeOut((t - b[0].t) / .12)); g.save(); g.translate(540, 1440); g.scale(s, s); g.translate(-540, -1440); pl.forEach((p, i) => { const on = t >= b[i].t && (i === pl.length - 1 || t < b[i + 1].t); g.strokeStyle = '#16131c'; g.lineWidth = tam * .24; g.strokeText(p, x, 1440); g.fillStyle = on ? b.cor : '#fff'; g.fillText(p, x, 1440); x += g.measureText(p).width + e; }); g.restore(); };
const velocidade = (k, cx, cy, seed, cor = '255,255,255') => { if (k <= .01) return; const g = tela, r = rng(seed); for (let i = 0; i < 46; i++) { const a = r() * TAU, d = 560 + r() * 420, w = .006 + r() * .012; g.fillStyle = `rgba(${cor},${.75 * k})`; g.beginPath(); g.moveTo(cx + Math.cos(a) * d, cy + Math.sin(a) * d * 1.35); g.lineTo(cx + Math.cos(a - w) * 1900, cy + Math.sin(a - w) * 1900); g.lineTo(cx + Math.cos(a + w) * 1900, cy + Math.sin(a + w) * 1900); g.fill(); } };

// ================================================================ rosto por tempo
const boca = (n, t, base) => { const v = falas[n].boca[Math.floor((t - I[n]) * 30)] ?? 0; return v < .2 ? base : v < .62 ? base + 'A' : base + 'B'; }, pisca = (t, ...ts) => ts.some(x => t > x && t < x + .12);
const rostoC = t => t < A - .5 ? (t > I[0] && t < I[0] + falas[0].dur ? boca(0, t, 'arrog') : pisca(t, I[1] + .5) ? 'arrogP' : 'arrog') : t < T.apara ? 'ataque' : t < T.mate - .06 ? 'susto' : t < T.mate + .5 ? 'pavor2' : 'pavor';
const rostoK = t => t < A - .5 ? (t > I[1] && t < I[1] + falas[1].dur ? boca(1, t, 'calmo') : pisca(t, 1.9, 4.6) ? 'calmoP' : 'calmo') : t > T.apara - .1 && t < T.apara + .25 ? 'forca' : pisca(t, T.mate + 3.6) ? 'calmoP' : 'firme';

window.renderAt = t => {
  t = Math.min(t, DUR);
  // rastros: a pose de instantes atras, antes da pose de agora
  const fC = Math.max(smooth(A - .05, A + .05, t) * (1 - smooth(A + .9, A + 1.0, t)), smooth(A + 1.05, A + 1.12, t) * (1 - smooth(A + 1.3, A + 1.4, t)), smooth(T.apara, T.apara + .08, t) * (1 - smooth(T.apara + .3, T.apara + .42, t))), fK = smooth(T.apara - .05, T.apara, t) * (1 - smooth(T.mate, T.mate + .08, t)) * .6;
  const lento = t > A + .43 && t < A + .82 ? 1 / 45 : 1 / 100;
  rC(fC, i => { poeC(t - i * lento); return [ponto(eC, .3), ponto(eC, 1)]; }); rK(fK, i => { poeK(t - i / 100); return [ponto(eK, .45), ponto(eK, 1)]; });
  poeK(t); const p = poeC(t); kael.faceMat.map = null; pose2(t);
  const brilho = (1 + .12 * Math.sin(t * 31) * Math.sin(t * 17)) * (1 + .7 * Math.exp(-Math.abs(t - T.apara) * 9)); eC.userData.estado({ brilho }); eC.updateWorldMatrix(true, true);
  // raios (mudam 15 vezes por segundo)
  const qd = Math.floor(t * 15), r = rng(qd * 97 + 5), ativo = clamp(brilho * .8); raios.forEach((m, i) => { m.visible = r() < ativo * (t > A - .6 && t < T.apara + .3 ? 1 : .5); const f = r(), a = ponto(eC, f).add(V((r() - .5) * .5, (r() - .5) * .3, (r() - .5) * .5)), b = ponto(eC, clamp(f + (r() - .4) * .22)).add(V((r() - .5) * .9, (r() - .5) * .5, (r() - .5) * .7)); m.position.copy(a).lerp(b, .5); m.scale.set(1, a.distanceTo(b), 1); m.quaternion.setFromUnitVectors(V(0, 1, 0), b.sub(a).normalize()); });
  riscos.forEach((m, i) => { const k = t - A - .02, x0 = lerp(4.9, tC(Math.min(t, A + .3)).x, 1), v = k > 0 ? Math.max(0, 1 - Math.max(0, k - .2) / .35) : 0; m.visible = v > .01; const L = Math.max(.1, 5.1 - x0) * (1 - .35 * (i % 4) / 4); m.scale.x = L; m.position.set(x0 + L / 2 + .3, 1.0 + i * .5, -.7 + (i * 37 % 10) / 5); m.material.opacity = v * .8; });
  vento(t, clamp(.1 + .05 * Math.sin(t * 1.3) + .85 * smooth(A, A + .15, t) * (1 - smooth(A + .5, A + 1.0, t)) + .55 * smooth(T.apara, T.apara + .15, t) * (1 - smooth(T.mate, T.mate + 1, t))));
  arena(t, { riso: 1 - smooth(T.apara, T.mate, t), choque: t > T.mate + .12 }); chispa(t);
  const [px, py, pz, ax, ay, az, fov] = camEm(t), tr = .09 * Math.exp(-Math.max(0, t - T.apara) * 8) * (t >= T.apara) + .03 * Math.exp(-Math.max(0, t - T.mate) * 10) * (t >= T.mate); camera.position.set(px + tr * Math.sin(t * 71), py + tr * Math.sin(t * 83 + 1), pz); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(ax + tr * .6 * Math.sin(t * 77), ay + tr * .6 * Math.sin(t * 67), az); camera.updateMatrixWorld();
  scene.updateMatrixWorld(); palco.render();
  tela.setTransform(1, 0, 0, 1, 0, 0); tela.globalAlpha = 1; tela.drawImage(gl, 0, 0);
  velocidade(.55 * smooth(A, A + .06, t) * (1 - smooth(A + .24, A + .34, t)), 540, 800, Math.floor(t * 24), '200,230,255');
  legenda(t);
};
import { setFace } from '../_fonte/boneco.js';
function pose2(t) { setFace(kael, rostoK(t)); setFace(cedric, rostoC(t)); const s = 1 - smooth(A - .42, A - .2, t); pose(mestre, { x: -1.2, z: -11, yaw: 6, armL: [lerp(18, 172, s), 8, 8], armR: [34, 0, 66], head: [4, 0, 0], legL: [0, 5, 0], legR: [0, 5, 0], face: t > T.mate + .3 ? 'shock' : 'focus' }); }

// conferencia: alcance da mao, contato das laminas, folga da esquiva e da garganta
window.CHECAR = () => { const o = { DUR, A, T, I, xF }, alc = []; for (let t = 0; t < DUR; t += 1 / 30) { poeK(t); const p = tK(t), q = tC(t); poeC(t); if (falta.L > .06) alc.push(['K', +(t - A).toFixed(2), +falta.L.toFixed(2)]); if (falta.R > .06) alc.push(['C', +(t - A).toFixed(2), +falta.R.toFixed(2)]); const lo = Math.min(ponto(eK, 1).y, ponto(eC, 1).y); if (lo < -.02) alc.push(['chao', +(t - A).toFixed(2), +lo.toFixed(2)]); } o.alcance = Object.values(alc.reduce((m, [q, t, v]) => { const k = q + ' ' + Math.floor(t); (m[k] ||= [k, 0]); if (Math.abs(v) > Math.abs(m[k][1])) m[k][1] = v; return m; }, {})).map(a => a.join(': ')).join(' | '); for (const k of ['apara']) { poeK(T[k]); poeC(T[k]); const [d, a, b, c] = distLaminas(eK, eC); o[k] = [d, a, b, ...c.toArray()].map(v => +v.toFixed(2)); }
  let m = [9]; for (let t = A + .36; t < A + .86; t += 1 / 120) { poeK(t); poeC(t); const c = kael.head.getWorldPosition(V()), inv = kael.head.matrixWorld.clone().invert(); for (let i = 0; i <= 40; i++) { const l = ponto(eC, i / 40).applyMatrix4(inv), d = Math.max(Math.hypot(l.x, l.z) - .76, Math.abs(l.y) - .63); if (d < m[0]) m = [+d.toFixed(3), +(t - A).toFixed(2), i / 40, +l.y.toFixed(2)]; } } o.esquiva = m; let g = [9]; for (let t = T.apara; t < DUR; t += 1 / 60) { poeC(t); cedric.head.updateWorldMatrix(true, false); const inv = cedric.head.matrixWorld.clone().invert(); poeK(t); for (let i = 0; i <= 40; i++) { const l = ponto(eK, i / 40).applyMatrix4(inv), d = Math.max(Math.hypot(l.x, l.z) - .76, Math.abs(l.y) - .63); if (d < g[0]) g = [+d.toFixed(3), +(t - T.mate).toFixed(2)]; } } o.espadaKxCabeca = g; const gg = garganta(T.mate + 1); poeK(T.mate + 1); o.garganta = +gg.distanceTo(ponto(eK, 1)).toFixed(3); return o; };
window.EVENTOS = { duracao: DUR, A, falas: I, ...T };
window.renderAt(0); window.ready = true;
