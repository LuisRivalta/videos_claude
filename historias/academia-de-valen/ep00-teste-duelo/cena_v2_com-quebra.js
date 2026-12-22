// [CLAUDE-CODE-AUDIT]
// ID                 : 20261222-162030-9687
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Cena anterior do duelo
// Assunto            : Copia da versao com a espada quebrando
// Origem             : iniciativa do Claude
// Motivo             : Guardar a versao anterior caso o usuario queira voltar
// Criado em          : 2026-12-22 16:10:49
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// Teste do duelo: Cedric ataca, Kael desvia, apara, quebra a espada magica e para a lamina na garganta dele.
// Uma linha do tempo so para a luta (segundos contados a partir de A, o inicio do ataque); corte de camera nunca move ninguem.
import * as THREE from 'three';
import { W, H, D, TAU, clamp, lerp, smooth, easeOut, wobble, rng, makeStage, makeKid, pose, FACES, block, add, plastic } from '../_fonte/boneco.js';
import { espadaComum, espadaCedric, CABELOS, forte, magro, roupaSimples, uniforme, capa, PONTA } from '../_fonte/figurino.js';
import { criarArena } from '../_fonte/arena.js';
import { empunhar, ponto, distLaminas, rastro, faiscas, poeira, onda } from '../_fonte/luta.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), falas = await (await fetch('./falas/bocas.json')).json();

// ================================================================ tempos
const I = [.45]; I[1] = I[0] + falas[0].dur + .3; const A = I[1] + falas[1].dur + .75;
const T = { passa: A + .58, apara: A + 1.22, clash: A + 1.92, crick: A + 4.55, crack: A + 5.2, quebra: A + 5.75 }; I[2] = A + 8.75;
const DUR = Math.ceil((I[2] + falas[2].dur + 1.3) * 30) / 30, corte2 = I[0] + falas[0].palavras.find(p => p.w.toLowerCase() === 'minha').t - .12;

// ================================================================ palco
const gl = document.createElement('canvas'), tela = document.getElementById('c').getContext('2d');
const palco = makeStage(gl, { sun: 2.5, hemi: 1.0, ground: '#d8b98a', sunFrom: [-11, 17, 12], shadow: [-13, 13, 13, -13], glow: .6, env: .3 }), { scene, camera, renderer } = palco;
palco.sun.color.set('#ffe9c4'); palco.hemi.color.set('#d5e8ff'); const contra = new THREE.DirectionalLight('#9fc8ff', .9); contra.position.set(9, 9, -12); scene.add(contra);
const AREIA = new THREE.Color('#d9c19a'); scene.fog = new THREE.FogExp2('#e8dcc4', .0012);
const arena = criarArena(scene);

Object.assign(FACES, {
  calmo: { eyes: 'dot', lid: .2, brow: 7, lift: -10, mouth: 'line' }, calmoA: { eyes: 'dot', lid: .2, brow: 7, lift: -10, mouth: 'fala' }, calmoB: { eyes: 'dot', lid: .2, brow: 7, lift: -8, mouth: 'falaG' }, firme: { eyes: 'dot', lid: .16, brow: 18, lift: -15, mouth: 'line' }, forca: { eyes: 'dot', lid: .12, brow: 24, lift: -16, mouth: 'teeth' }, calmoP: { eyes: 'closed', brow: 7, lift: -10, mouth: 'line' },
  arrog: { eyes: 'dot', lid: .3, brow: 6, lift: -2, arco: 20, mouth: 'canto' }, arrogA: { eyes: 'dot', lid: .3, brow: 6, lift: -2, arco: 20, mouth: 'cantoA' }, arrogB: { eyes: 'dot', lid: .2, brow: 6, lift: 4, arco: 24, mouth: 'cantoB' }, arrogP: { eyes: 'closed', brow: 6, lift: -2, arco: 16, mouth: 'canto' },
  ataque: { eyes: 'dot', lid: .1, brow: 22, lift: -10, mouth: 'grin' }, ataque2: { eyes: 'dot', brow: 24, lift: -12, mouth: 'yell' }, pavor: { eyes: 'wide', brow: -22, lift: 24, mouth: 'wavy', suor: true }, pavor2: { eyes: 'wide', brow: -24, lift: 27, mouth: 'o', suor: true },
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
  [T.apara, { x: 2.65, lean: 16, twist: -16, h: [1.1, 2.9, 1.5], d: [.955, -.3, 0], cab: [-10, 0, 0] }], [T.apara + .15, { x: 2.7, lean: 0, h: [.8, 4.0, 1.7], d: [.35, .93, .1], ...GUARDA }],
  [A + 1.62, { x: 2.95, y: .7, lean: -14, twist: 8, h: [-.4, 4.7, 1.7], d: [-.6, .8, 0], legL: [40, 8, 80], legR: [-20, 8, 70], solto: [-40, 50, 20], cab: [4, 0, 0] }], [A + 1.76, { x: 2.95, y: .65 }],
  [T.clash, { x: 2.9, y: 0, lean: 16, twist: -18, h: [1.1, 4.4, 1.55], d: [.95, .31, 0], ...AVANCO, cab: [-14, 0, 0] }], [T.clash + .12, {}], [T.clash + .4, { x: 3.05, lean: 4, h: [1.1, 4.2, 1.65], d: [.6, .8, .05] }],
  [A + 3.1, { x: 2.9, yaw: -86, lean: -8, twist: -26, h: [.95, 3.7, 1.75], d: [.27, .95, .12], legL: [16, 9, 10], legR: [-16, 9, 6], solto: [-22, 40, 30], cab: [-9, 34, 0] }], [A + 6.15, {}], [A + 6.9, { twist: -4, h: [-.1, 2.55, 2.0], d: [.72, .02, .69], cab: [-9, 16, 0] }],
]);
const parado = { x: -2.6, y: 0, yaw: 66, lean: 0, twist: 0, roll: 0, h: [.0, 2.62, 1.85], d: [.82, -.5, .28], legL: [12, 7, 6], legR: [-12, 7, 6], solto: [4, 10, 14], cab: [2, 0, 0] };
const mK = fim => [
  [0, parado], [I[1], {}], [I[1] + 1.4, { cab: [-2, 4, 0] }], [A + .1, { ...GUARDA, yaw: 72, x: -2.5, h: [.15, 2.65, 1.85], d: [.85, -.45, .2], cab: [0, 0, 0] }], [A + .34, { x: -2.42, lean: -7 }], [A + .56, { lean: -25, roll: 0, twist: -8, legL: [34, 7, 26], legR: [-30, 7, 34], solto: [-46, 30, 20], cab: [-2, 0, 0], h: [-.55, 2.6, 1.9], d: [.88, -.4, .2] }], [A + .76, { lean: -23 }],
  [A + 1.0, { lean: -2, twist: 4, h: [.75, 3.2, 1.6], d: [.8, -.5, .1], ...GUARDA }], [T.apara, { x: -2.4, lean: 5, twist: 10, h: [1.0, 3.5, 1.35], d: [.655, -.75, .06] }], [T.apara + .15, { h: [1.12, 3.65, 1.35], d: [.86, .5, 0] }],
  [A + 1.6, { x: -2.6, lean: 14, twist: -20, h: [.1, 2.6, 2.0], d: [.75, -.4, .3], legL: [40, 7, 60], legR: [-10, 7, 40], cab: [-14, 0, 0] }], [A + 1.74, {}],
  [T.clash, { x: -2.38, lean: 14, twist: 20, h: [1.1, 3.6, 1.55], d: [.68, .733, 0], ...AVANCO, solto: [-50, 24, 20], cab: [-16, -34, 0] }], [T.clash + .12, {}], [T.clash + .4, { h: [1.15, 3.7, 1.5], d: [.8, .6, 0] }],
  [A + 3.1, { x: fim, lean: 10, twist: 24, yaw: 84, h: [1.12, 3.4, 1.05], d: DF, legL: [38, 7, 34], legR: [-34, 7, 10], solto: [-24, 16, 18], cab: [-8, -46, 0] }], [DUR, {}]];
const treme = (t, k) => [k * Math.sin(t * 47) * .6, k * Math.sin(t * 61 + 1), k * Math.sin(t * 53 + 2) * .6];
let falta = {}, DF = [1, 0, 0];
const mostra = (K, lado, esp, tr, F, t, medo = 0) => { const p = tr(t), tr3 = treme(t, medo); pose(K, { x: p.x, y: p.y, yaw: p.yaw, lean: p.lean, twist: p.twist, roll: p.roll, legL: p.legL, legR: p.legR, ['arm' + (lado === 'L' ? 'R' : 'L')]: p.solto, head: [p.cab[0], p.cab[1], p.cab[2] + tr3[0] * 14], face: 'calmo' }); falta[lado] = empunhar(K, lado, esp, V(p.x + F * p.h[0] + tr3[0], p.h[1] + p.y + tr3[1], p.h[2] + tr3[2]), V(F * p.d[0], p.d[1], p.d[2])); return p; };
const medo = t => .022 * smooth(A + 3.4, A + 5.8, t), poeC = t => mostra(cedric, 'R', eC, tC, -1, t, medo(t));
// a ponta da espada do Kael para a 0,07 do queixo do Cedric: o lugar do Kael sai dessa conta
const garganta = t => { poeC(t); const n = cedric.neck.getWorldPosition(V()); return n.add(V(-.6, .0, .1)); };
const G = garganta(A + 6.5).add(V(-.07, 0, 0)); let xF = -2.2; for (let i = 0; i < 12; i++) { const q = trilha(mK(xF)); mostra(kael, 'L', eK, q, 1, A + 7); const m = eK.getWorldPosition(V()), v = G.clone().sub(m); DF = v.clone().normalize().toArray(); xF += Math.sqrt(PONTA ** 2 - v.y ** 2 - v.z ** 2) < 1e9 ? v.x - Math.sqrt(PONTA ** 2 - v.y ** 2 - v.z ** 2) : 0; }
const tK = trilha(mK(xF)), poeK = t => mostra(kael, 'L', eK, tK, 1, t);

// ================================================================ efeitos
const rC = rastro(scene, [.07, .3, .85]), rK = rastro(scene, [.5, .47, .4]); poeK(T.apara); poeC(T.apara); const cA = distLaminas(eK, eC)[3]; poeK(T.clash); poeC(T.clash); const cB = distLaminas(eK, eC)[3]; poeC(A + .85); const cS = ponto(eC, 1);
const fAzul = [.7, 1.7, 3.2], fOuro = [3, 1.9, .7], chispa = faiscas(scene, [[cS.x, .1, cS.z, A + .85, 16, .6, fAzul], [...cA.toArray(), T.apara, 26, .8, fOuro], [...cA.toArray(), T.apara, 14, .8, fAzul], [...cB.toArray(), T.clash, 60, 1.35, fAzul], [...cB.toArray(), T.clash, 46, 1.2, fOuro]]);
const anel = onda(scene, camera, cB.toArray(), T.clash), po = poeira(scene, camera, { t0: T.clash + .02 }), dens = t => smooth(T.clash + .05, T.clash + .75, t), assenta = t => smooth(A + 2.9, A + 8.2, t);
// raios em volta da lamina do Cedric
const raios = Array.from({ length: 16 }, () => { const m = new THREE.Mesh(new THREE.BoxGeometry(.03, 1, .03), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.2, 2.3, 3.6), fog: false })); scene.add(m); return m; });
const riscos = Array.from({ length: 9 }, (_, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(1, .035 + .02 * (i % 3), .035), new THREE.MeshBasicMaterial({ color: new THREE.Color(.5, 1.3, 2.8), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); scene.add(m); return m; });
// o pedaco que cai: sai de onde a lamina estava, gira, quica e deita na pedra
poeC(T.quebra); const cima = eC.userData.cima, P0 = V(), Q0 = new THREE.Quaternion(), pai0 = cima.position.clone(); cima.getWorldPosition(P0); cima.getWorldQuaternion(Q0); const QF = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(.35, 0, .94), V(.94, 0, -.35), V(0, 1, 0)).transpose().invert());
{ const y = V(.9, 0, .42).normalize(), z = V(0, 1, 0), x = y.clone().cross(z); QF.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); }
const GR = 12, VY = 1.4, CAI = (VY + Math.sqrt(VY * VY + 2 * GR * (P0.y - .1))) / GR, XZ = [-.75, .75]; T.chao = T.quebra + CAI;
const pedaco = t => { const a = t - T.quebra; if (a < 0) { if (cima.parent !== eC) { eC.add(cima); } cima.position.copy(pai0); cima.quaternion.identity(); return; } if (cima.parent !== scene) scene.add(cima); const b = a - CAI, k = Math.min(a, CAI) + (b > 0 ? .4 * (1 - Math.exp(-4 * b)) : 0), q = b < 0 ? 0 : b < .34 ? 2.0 * b - 5.88 * b * b : b < .52 ? 1.05 * (b - .34) - 5.83 * (b - .34) ** 2 : 0; cima.position.set(P0.x + XZ[0] * k, b < 0 ? P0.y + VY * a - GR / 2 * a * a : .1 + Math.max(0, q), P0.z + XZ[1] * k); const s = clamp(a / CAI), g = V(0, 0, 1); cima.quaternion.slerpQuaternions(Q0, QF, smooth(.1, 1, s)).premultiply(new THREE.Quaternion().setFromAxisAngle(g, TAU * 2 * s + (b > 0 ? .22 * Math.sin(b * 18) * Math.exp(-6 * b) : 0))); };

// ================================================================ cameras: [px, py, pz, alvo x, y, z, abertura]
const CAM = [
  [0, [[0, [-5.3, 5.35, 4.7, 3.7, 4.3, .75, 50]], [corte2, [-4.5, 5.15, 4.3, 3.9, 4.4, .8, 47]]]],
  [corte2, [[corte2, [.1, 3.6, 4.2, 4.3, 4.95, 1.15, 54]], [I[1] - .1, [.5, 3.7, 3.9, 4.3, 4.95, 1.15, 51]]]],
  [I[1] - .1, [[I[1] - .1, [.75, 4.05, 4.0, -2.35, 4.15, .3, 48]], [A - .42, [.35, 4.25, 3.5, -2.4, 4.4, .25, 42]]]],
  [A - .42, [[A - .42, [-6.9, 5.2, 8.6, 1.1, 3.3, 0, 56]], [A, [-6.7, 5.0, 8.6, 1.2, 3.4, 0, 56]], [A + .36, [-5.2, 4.7, 8.6, -.5, 3.7, 0, 56]]]],
  [A + .36, [[A + .36, [-1.6, 4.5, 7.6, -1.75, 4.4, 0, 50]], [A + .78, [-1.7, 4.4, 7.0, -1.9, 4.3, 0, 48]], [A + .98, [-.8, 3.9, 8.8, -.5, 3.6, .3, 52]]]],
  [A + .98, [[A + .98, [-.8, 3.7, 8.8, -.45, 3.5, .5, 50]], [T.apara, [-.5, 3.4, 8.6, -.3, 3.4, .6, 50]], [A + 1.62, [.3, 2.5, 12.0, .3, 4.0, .3, 60]], [T.clash, [.15, 2.7, 10.2, .2, 4.4, .6, 56]], [T.clash + .4, [0, 3.0, 10.6, .1, 4.3, .3, 54]], [A + 3.3, [0, 3.4, 11.4, .1, 4.1, 0, 54]]]],
  [A + 3.3, [[A + 3.3, [2.0, 5.3, 7.6, 1.15, 5.85, 2.2, 42]], [T.crick, [2.0, 5.4, 7.2, 1.15, 6.0, 2.2, 37]], [T.quebra, [2.0, 5.45, 6.9, 1.15, 6.05, 2.2, 35]], [T.quebra + .4, [1.8, 5.2, 7.2, 1.0, 5.4, 2.3, 40]], [T.chao, [.9, 2.7, 8.0, .5, .8, 2.9, 44]], [T.chao + .5, [.9, 2.4, 7.8, .5, .6, 3.0, 42]]]],
  [T.chao + .5, [[T.chao + .5, [.3, 4.6, 5.4, 2.62, 5.12, .1, 22]], [T.chao + 1.05, [.3, 4.55, 5.4, 2.6, 5.05, .1, 23]], [A + 9.1, [.1, 4.3, 6.6, 1.75, 4.05, .2, 41]]]],
  [A + 9.1, [[A + 9.1, [.35, 2.5, 12.6, .6, 3.0, 0, 60]], [DUR, [.45, 3.0, 11.8, .6, 3.2, 0, 56]]]],
];
const camEm = t => { const ks = CAM.filter(c => t >= c[0] - 1e-6).at(-1)[1]; let i = 0; while (i < ks.length - 2 && t > ks[i + 1][0]) i++; const a = ks[i], b = ks[i + 1], s = smooth(a[0], b[0], t); return a[1].map((v, j) => lerp(v, b[1][j], s)); };

// ================================================================ legenda, na cor de quem fala
const COR = { cedric: '#62c4ff', kael: '#6dff94', narrador: '#ffd23f' }, FONTE = "'Arial Black', Arial, sans-serif", blocos = [];
falas.forEach((f, n) => { const tx = f.texto.split(/\s+/); let b = null; f.palavras.forEach((w, i) => { const p = tx[i]; if (!b || (b.map(x => x.p).join(' ') + ' ' + p).length > 16 || /[.,:?!]$/.test(b.at(-1).p)) blocos.push(b = Object.assign([], { cor: COR[f.quem] })); b.push({ p, t: I[n] + w.t }); b.fim = I[n] + w.t + w.d; }); }); blocos.forEach((b, i) => { b.ate = Math.min(b.fim + .4, blocos[i + 1]?.[0].t ?? 1e9); });
const legenda = t => { const b = blocos.find(b => t >= b[0].t && t < b.ate); if (!b) return; const g = tela, pl = b.map(w => w.p.replace(/[.,:;]$/, '').toUpperCase()); let tam = 84; const med = () => { g.font = `900 ${tam}px ${FONTE}`; const e = g.measureText(' ').width; return [e, pl.reduce((a, p) => a + g.measureText(p).width, 0) + e * (pl.length - 1)]; }; let [e, L] = med(); if (L > 940) { tam *= 940 / L; [e, L] = med(); } let x = 540 - L / 2; g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineJoin = 'round'; const s = 1 + .08 * (1 - easeOut((t - b[0].t) / .12)); g.save(); g.translate(540, 1440); g.scale(s, s); g.translate(-540, -1440); pl.forEach((p, i) => { const on = t >= b[i].t && (i === pl.length - 1 || t < b[i + 1].t); g.strokeStyle = '#16131c'; g.lineWidth = tam * .24; g.strokeText(p, x, 1440); g.fillStyle = on ? b.cor : '#fff'; g.fillText(p, x, 1440); x += g.measureText(p).width + e; }); g.restore(); };
const velocidade = (k, cx, cy, seed, cor = '255,255,255') => { if (k <= .01) return; const g = tela, r = rng(seed); for (let i = 0; i < 46; i++) { const a = r() * TAU, d = 560 + r() * 420, w = .006 + r() * .012; g.fillStyle = `rgba(${cor},${.75 * k})`; g.beginPath(); g.moveTo(cx + Math.cos(a) * d, cy + Math.sin(a) * d * 1.35); g.lineTo(cx + Math.cos(a - w) * 1900, cy + Math.sin(a - w) * 1900); g.lineTo(cx + Math.cos(a + w) * 1900, cy + Math.sin(a + w) * 1900); g.fill(); } };

// ================================================================ rosto por tempo
const boca = (n, t, base) => { const v = falas[n].boca[Math.floor((t - I[n]) * 30)] ?? 0; return v < .2 ? base : v < .62 ? base + 'A' : base + 'B'; }, pisca = (t, ...ts) => ts.some(x => t > x && t < x + .12);
const rostoC = t => t < A - .5 ? (t > I[0] && t < I[0] + falas[0].dur ? boca(0, t, 'arrog') : pisca(t, I[1] + .5) ? 'arrogP' : 'arrog') : t < A + 1.0 ? 'ataque' : t < T.apara + .3 ? 'focus' : t < A + 3 ? 'ataque2' : t < T.quebra ? 'pavor' : (t % .5 < .1 && t < T.chao + .5) || t < T.quebra + .5 ? 'pavor2' : 'pavor';
const rostoK = t => t < A - .5 ? (t > I[1] && t < I[1] + falas[1].dur ? boca(1, t, 'calmo') : pisca(t, 1.9, 4.6) ? 'calmoP' : 'calmo') : t < A + 1.5 ? 'firme' : t < A + 2.6 ? 'forca' : t > A + 9 && pisca(t, A + 10.4) ? 'calmoP' : 'firme';

window.renderAt = t => {
  t = Math.min(t, DUR);
  // rastros: a pose de instantes atras, antes da pose de agora
  const fC = Math.max(smooth(A - .05, A + .05, t) * (1 - smooth(A + .9, A + 1.0, t)), smooth(A + 1.05, A + 1.12, t) * (1 - smooth(A + 1.3, A + 1.4, t)), smooth(A + 1.74, A + 1.8, t) * (1 - smooth(T.clash + .08, T.clash + .25, t))), fK = Math.max(smooth(T.apara - .05, T.apara, t) * (1 - smooth(T.apara + .15, T.apara + .3, t)), smooth(A + 1.74, A + 1.8, t) * (1 - smooth(T.clash + .08, T.clash + .25, t))) * .55;
  const lento = t > A + .43 && t < A + .82 ? 1 / 45 : 1 / 100;
  rC(fC, i => { poeC(t - i * lento); return [ponto(eC, .3), ponto(eC, 1)]; }); rK(fK, i => { poeK(t - i / 100); return [ponto(eK, .45), ponto(eK, 1)]; });
  poeK(t); const p = poeC(t); kael.faceMat.map = null; pose2(t);
  const brilho = t < T.quebra ? (1 + .12 * Math.sin(t * 31) * Math.sin(t * 17)) * (1 + 1.1 * Math.exp(-Math.abs(t - T.clash) * 6)) * (1 - .35 * smooth(T.crick, T.quebra, t) * (Math.sin(t * 90) > 0 ? 1 : .2)) : Math.max(0, 1 - (t - T.quebra) / .6) * (Math.sin(t * 70) > -.2 ? 1 : .15);
  eC.userData.estado({ brilho, racha: t < T.crick ? 0 : t < T.crack ? .42 * easeOut((t - T.crick) / .22) : .42 + .6 * easeOut((t - T.crack) / .3) }); pedaco(t); eC.updateWorldMatrix(true, true);
  // raios (mudam 15 vezes por segundo)
  const qd = Math.floor(t * 15), r = rng(qd * 97 + 5), ativo = t < T.quebra ? clamp(brilho * .8) : 0; raios.forEach((m, i) => { m.visible = r() < ativo * (t > A - .6 && t < T.clash + .2 ? 1 : .6); const f = r(), a = ponto(eC, f).add(V((r() - .5) * .5, (r() - .5) * .3, (r() - .5) * .5)), b = ponto(eC, clamp(f + (r() - .4) * .22)).add(V((r() - .5) * .9, (r() - .5) * .5, (r() - .5) * .7)); m.position.copy(a).lerp(b, .5); m.scale.set(1, a.distanceTo(b), 1); m.quaternion.setFromUnitVectors(V(0, 1, 0), b.sub(a).normalize()); });
  riscos.forEach((m, i) => { const k = t - A - .02, x0 = lerp(4.9, tC(Math.min(t, A + .3)).x, 1), v = k > 0 ? Math.max(0, 1 - Math.max(0, k - .2) / .35) : 0; m.visible = v > .01; const L = Math.max(.1, 5.1 - x0) * (1 - .35 * (i % 4) / 4); m.scale.x = L; m.position.set(x0 + L / 2 + .3, 1.0 + i * .5, -.7 + (i * 37 % 10) / 5); m.material.opacity = v * .8; });
  vento(t, clamp(.1 + .05 * Math.sin(t * 1.3) + .85 * smooth(A, A + .15, t) * (1 - smooth(A + .5, A + 1.0, t)) + .8 * smooth(T.clash, T.clash + .1, t) * (1 - smooth(T.clash + .8, A + 3.6, t))));
  const calou = smooth(T.clash, T.clash + .4, t); arena(t, { riso: 1 - calou, choque: t > T.clash + .1 }); chispa(t);
  const [px, py, pz, ax, ay, az, fov] = camEm(t), tr = .16 * Math.exp(-Math.max(0, t - T.clash) * 4.5) * (t >= T.clash) + .05 * Math.exp(-Math.max(0, t - T.apara) * 9) * (t >= T.apara) + .035 * Math.exp(-Math.max(0, t - T.chao) * 9) * (t >= T.chao); camera.position.set(px + tr * Math.sin(t * 71), py + tr * Math.sin(t * 83 + 1), pz); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(ax + tr * .6 * Math.sin(t * 77), ay + tr * .6 * Math.sin(t * 67), az); camera.updateMatrixWorld();
  const de = dens(t), as = assenta(t), nevoa = de * (1 - as) ** 1.3; scene.fog.density = .0012 + .2 * nevoa; scene.fog.color.set('#e8dcc4').lerp(AREIA, clamp(nevoa * 2)); po(t, de, as); anel(t); scene.updateMatrixWorld(); palco.render();
  tela.setTransform(1, 0, 0, 1, 0, 0); tela.globalAlpha = 1; tela.drawImage(gl, 0, 0);
  velocidade(.55 * smooth(A, A + .06, t) * (1 - smooth(A + .24, A + .34, t)), 540, 800, Math.floor(t * 24), '200,230,255'); velocidade(t >= T.clash ? 1 - (t - T.clash) / .26 : 0, 540, 760, Math.floor(t * 24) + 9);
  if (t >= T.clash && t < T.clash + .1) { tela.fillStyle = `rgba(225,242,255,${.28 * (1 - (t - T.clash) / .1)})`; tela.fillRect(0, 0, W, H); }
  legenda(t);
};
import { setFace } from '../_fonte/boneco.js';
function pose2(t) { setFace(kael, rostoK(t)); setFace(cedric, rostoC(t)); const s = 1 - smooth(A - .42, A - .2, t); pose(mestre, { x: -1.2, z: -11, yaw: 6, armL: [lerp(18, 172, s), 8, 8], armR: [34, 0, 66], head: [4, 0, 0], legL: [0, 5, 0], legR: [0, 5, 0], face: t > T.quebra ? 'shock' : 'focus' }); }

// conferencia: alcance da mao, contato das laminas, folga da esquiva e da garganta
window.CHECAR = () => { const o = { DUR, A, T, I, xF }, alc = []; for (let t = 0; t < DUR; t += 1 / 30) { poeK(t); const p = tK(t), q = tC(t); poeC(t); if (falta.L > .06) alc.push(['K', +(t - A).toFixed(2), +falta.L.toFixed(2)]); if (falta.R > .06) alc.push(['C', +(t - A).toFixed(2), +falta.R.toFixed(2)]); const lo = Math.min(ponto(eK, 1).y, ponto(eC, 1).y); if (lo < -.02) alc.push(['chao', +(t - A).toFixed(2), +lo.toFixed(2)]); } o.alcance = Object.values(alc.reduce((m, [q, t, v]) => { const k = q + ' ' + Math.floor(t); (m[k] ||= [k, 0]); if (Math.abs(v) > Math.abs(m[k][1])) m[k][1] = v; return m; }, {})).map(a => a.join(': ')).join(' | '); for (const k of ['apara', 'clash']) { poeK(T[k]); poeC(T[k]); const [d, a, b, c] = distLaminas(eK, eC); o[k] = [d, a, b, ...c.toArray()].map(v => +v.toFixed(2)); }
  let m = [9]; for (let t = A + .36; t < A + .86; t += 1 / 120) { poeK(t); poeC(t); const c = kael.head.getWorldPosition(V()), inv = kael.head.matrixWorld.clone().invert(); for (let i = 0; i <= 40; i++) { const l = ponto(eC, i / 40).applyMatrix4(inv), d = Math.max(Math.hypot(l.x, l.z) - .76, Math.abs(l.y) - .63); if (d < m[0]) m = [+d.toFixed(3), +(t - A).toFixed(2), i / 40, +l.y.toFixed(2)]; } } o.esquiva = m; poeK(A + 7); poeC(A + 7); o.garganta = +(garganta(A + 7).x - ponto(eK, 1).x).toFixed(3); return o; };
window.EVENTOS = { duracao: DUR, A, falas: I, ...T };
window.renderAt(0); window.ready = true;
