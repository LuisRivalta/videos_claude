// [CLAUDE-CODE-AUDIT]
// ID                 : 20261222-164739-d714
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Cena do Ep 2
// Assunto            : Animacao completa do episodio 2
// Origem             : iniciativa do Claude
// Motivo             : A lamina cobria a boca da Lyra e ficava na altura do rosto no fim da luta
// Criado em          : 2026-12-22 16:43:56
// Ultima modificacao : 2026-12-22 16:47:39
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// Academia de Valen, Ep 2: Foi Sorte. Kael treina, Julian fala com ele, e a Lyra tira a prova numa luta de seis movimentos.
import * as THREE from 'three';
import { D, clamp, lerp, smooth, setFace } from '../_fonte/boneco.js';
import { espadaComum, espadaCedric, PONTA } from '../_fonte/figurino.js';
import { criarArena } from '../_fonte/arena.js';
import { ponto, distLaminas, rastro, faiscas, naMao } from '../_fonte/luta.js';
import { criarKael, criarCedric, criarJulian, criarAmigo, criarLyra, criarInstrutor, criarDiretor, prancheta } from '../_fonte/elenco.js';
import { V, trilha, lutar, gesto, andar, segura, respira, deitar, criarFilme, CRUZADOS, GUARDA, AVANCO } from '../_fonte/filme.js';
const falas = await (await fetch('./falas/bocas.json')).json(), dur = n => falas[n].dur, w = (n, ini, k = 0) => falas[n].palavras.filter(p => p.w.toLowerCase().startsWith(ini.toLowerCase()))[k].t;

// ================================================================ tempos. I[n] = inicio da fala n (0 a 13)
const I = []; I[0] = .5; const R = I[0] + dur(0) + .45; I[1] = R + 2.75; I[2] = I[1] + dur(1) + .45; I[3] = I[2] + dur(2) + .45; I[4] = I[3] + dur(3) + .4; const C2 = I[4] + dur(4) + 1.2;
I[5] = C2 + 1.2; I[6] = I[5] + dur(5) + .35; I[7] = I[6] + dur(6) + .35; I[8] = I[7] + dur(7) + .75; const S = I[8] + dur(8) + .15, A = S + 2.35;
const T = { g1: A + .55, g2: A + 1.35, passa: A + 4.25, trava: A + 4.85, solta: A + 5.7, rasteira: A + 6.42, g6: A + 7.4, mate: A + 7.85 };
I[9] = A + 1.95; I[10] = T.mate + 1.6; I[11] = I[10] + dur(10) + .5; const S2 = I[11] + dur(11) + .2; I[12] = S2 + 2.5; I[13] = I[12] + dur(12) + .75; const CLIQUE = I[13] + dur(13) + .35, FIM = CLIQUE + .55, DUR = Math.ceil((FIM + 2.6) * 30) / 30;
const P = { rec2: I[0] + w(0, 'era') - .1, rec3: I[0] + w(0, 'kael') + .5, porque: I[1] + w(1, 'por') - .15, quero: I[2] + w(2, 'quero') - .15, irma: I[2] + w(2, 'voltar') - .1, quem: I[6] + w(6, 'quem') - .15, sorte: I[10] + w(10, 'quem') - .12, amanha: I[12] + w(12, 'amanhã') - .15, vai: I[12] + w(12, 'e') - .12, mas: I[13] + w(13, 'mas') - .15 };

// ================================================================ lugares: a turma em fila no fundo, de frente para a camera
const Z = -9, AM = { x: -4.7, z: Z, yaw: 8 }, JU = { x: -1.6, z: Z, yaw: 0 }, LY = { x: 1.6, z: Z, yaw: -4 }, CE = { x: 4.8, z: Z, yaw: -26 }, IN = { x: 8, z: -6.4, yaw: -32 }, SAC = { x: 0, y: 27, z: -47.7, yaw: 0 }, KX = -2.3, J1 = { x: 3.9, z: -.8 };
const manha = { sol: [-15, 8.5, 9], cor: '#ffcf8e' }, turma = { foco: [0, 0, -6] };
const planos = [
  // recap
  [0, [[0, [1.1, 4.6, 5.4, 3.62, 5.0, .1, 26]], [P.rec2, [.9, 4.4, 6.8, 2.9, 4.5, .1, 38]]]],
  [P.rec2, [[P.rec2, [1.0, 2.5, 13, 1.4, 3.0, 0, 61]], [P.rec3, [1.1, 2.9, 12.2, 1.4, 3.2, 0, 58]]]],
  [P.rec3, [[P.rec3, [-2, 5.8, -5, -14, 6.4, -18, 52]], [R, [-2.4, 5.8, -6, -11, 6.4, -20, 50]]]],
  // cena 1: antes da aula
  [R, [[R, [1.6, 1.5, 12.2, .9, 3.5, -.4, 54]], [I[1] - .1, [1.6, 2.2, 10.8, 1.2, 3.5, -.4, 52]]], manha],
  [I[1] - .1, [[I[1] - .1, [-.7, 4.8, 3.6, J1.x, 4.2, J1.z, 44]], [P.porque, [-.4, 4.8, 3.2, J1.x, 4.3, J1.z, 41]]], manha],
  [P.porque, [[P.porque, [7.0, 5.7, -3.4, -1.2, 3.9, .2, 44]], [I[2] - .15, [6.7, 5.6, -3.2, -1.2, 4.0, .2, 41]]], manha],
  [I[2] - .15, [[I[2] - .15, [2.6, 4.7, 4.0, -1.2, 4.2, 0, 44]], [P.quero, [2.3, 4.7, 3.7, -1.2, 4.3, 0, 41]]], manha],
  [P.quero, [[P.quero, [2.7, 4.6, -3.9, -1.15, 4.1, 0, 44]], [I[3] - .15, [2.2, 4.7, -3.4, -1.15, 4.25, 0, 41]]], { ...manha, sol: [3, 12, -14] }],
  [I[3] - .15, [[I[3] - .15, [1.4, 3.5, 12.6, 1.35, 3.4, -.3, 55]], [I[4] - .15, [1.4, 3.6, 12.0, 1.35, 3.4, -.3, 55]]], manha],
  [I[4] - .15, [[I[4] - .15, [.3, 4.7, 2.9, J1.x, 4.4, J1.z, 38]], [C2, [.1, 4.7, 3.1, J1.x + .2, 4.3, J1.z, 40]]], manha],
  // cena 2: a turma
  [C2, [[C2, [1.6, 7.2, 11.5, .2, 3.0, -6, 58]], [I[5] - .1, [1.8, 6.4, 9.8, .3, 3.2, -6.5, 56]]], turma],
  [I[5] - .1, [[I[5] - .1, [1.5, 4.7, -2.7, CE.x, 4.2, Z, 46]], [I[6] - .1, [1.9, 4.7, -3.5, CE.x, 4.3, Z, 43]]], turma],
  [I[6] - .1, [[I[6] - .1, [5.0, 4.8, .4, 7.2, 4.1, -6.6, 50]], [I[7] - .1, [5.2, 4.8, -.4, 7.4, 4.2, -6.6, 47]]], turma],
  [I[7] - .1, [[I[7] - .1, [.4, 4.5, -3.0, LY.x, 4.0, Z, 44]], [I[7] + .7, [.4, 4.5, -2.6, LY.x, 4.0, Z, 44]], [I[8] - .1, [.6, 4.3, 7.4, 2.3, 3.7, -.6, 46]]], turma],
  [I[8] - .1, [[I[8] - .1, [-2.6, 4.9, -1.9, -3.4, 4.2, Z, 46]], [S, [-2.7, 4.9, -2.7, -3.4, 4.3, Z, 43]]], turma],
  [S, [[S, [.2, 3.7, 12.6, .2, 3.4, 0, 57]], [A - .1, [.2, 3.4, 11.8, .2, 3.4, 0, 57]]]],
  // cena 3: a luta
  [A - .1, [[A - .1, [.1, 3.2, 11.6, .1, 3.5, .3, 57]], [T.g1, [-.4, 3.1, 11.4, -.4, 3.4, .5, 57]], [T.g2, [-1.1, 3.0, 11.4, -1.1, 3.3, .5, 57]], [I[9] - .1, [-1.0, 3.2, 12, -1.0, 3.4, .3, 57]]]],
  [I[9] - .1, [[I[9] - .1, [-2.0, 4.7, 3.9, 1.9, 4.2, .4, 44]], [A + 3.7, [-1.8, 4.6, 3.6, 2.1, 4.25, .4, 41]]]],
  [A + 3.7, [[A + 3.7, [.0, 3.0, 12.2, .0, 3.4, .3, 57]], [T.passa, [.5, 3.1, 12, .5, 3.7, .3, 57]], [T.trava - .06, [.4, 3.6, 10.0, .4, 4.1, .3, 55]]]],
  [T.trava - .06, [[T.trava - .06, [.3, 4.5, 7.0, .35, 4.6, .4, 50]], [T.solta, [.35, 4.6, 6.0, .35, 4.6, .4, 48]]]],
  [T.solta, [[T.solta, [.6, 1.6, 11.6, .5, 2.9, .3, 58]], [T.rasteira, [.4, .8, 11.6, .4, 3.0, .3, 60]], [A + 6.85, [.1, 1.4, 11.6, .1, 3.0, .3, 58]]]],
  [A + 6.85, [[A + 6.85, [.1, 3.2, 11.4, .1, 3.5, .3, 57]], [T.g6, [.0, 3.1, 10.6, .0, 3.4, .4, 56]], [T.mate, [.3, 3.4, 10.0, .3, 3.6, .3, 55]], [T.mate + .7, [.3, 3.5, 9.6, .3, 3.7, .3, 54]]]],
  [T.mate + .7, [[T.mate + .7, [-1.9, 5.0, -4.1, 1.6, 4.25, .3, 41]], [P.sorte, [-1.6, 5.0, -3.7, 1.7, 4.3, .3, 38]]], { sol: [-11, 17, -12] }],
  [P.sorte, [[P.sorte, [2.6, 4.7, -3.4, CE.x, 4.2, Z, 42]], [I[11] - .15, [2.8, 4.7, -3.9, CE.x, 4.2, Z, 40]]], turma],
  [I[11] - .15, [[I[11] - .15, [1.0, 4.5, 4.6, KX, 4.1, 0, 44]], [S2, [.5, 4.5, 4.0, KX, 4.3, 0, 40]]]],
  [S2, [[S2, [.2, 3.6, 12.6, .2, 3.4, 0, 57]], [I[12] - .4, [.2, 3.7, 11.6, .2, 3.5, 0, 56]]]],
  // cena 5: a ordem
  [I[12] - .4, [[I[12] - .4, [4.2, 23.5, -33, 0, 30.4, -47.7, 44]], [P.amanha, [3.6, 24.4, -35, 0, 30.6, -47.7, 41]]], { foco: [0, 27, -48] }],
  [P.amanha, [[P.amanha, [-1.2, 4.7, -.6, -2.2, 4.0, Z, 46]], [P.vai, [-1.2, 4.7, -1.6, -1.8, 4.1, Z, 42]]], turma],
  [P.vai, [[P.vai, [1.8, 31.7, -39.6, 0, 31.2, -47.7, 38]], [I[13] - .2, [1.5, 31.7, -40.6, 0, 31.3, -47.7, 36]]], { foco: [0, 27, -48] }],
  [I[13] - .2, [[I[13] - .2, [-.6, 4.6, -1.8, JU.x, 4.0, Z, 44]], [P.mas, [-.8, 4.8, -3.4, JU.x + .1, 4.4, Z, 40]]], turma],
  [P.mas, [[P.mas, [-.7, 5.4, 6.4, -1.9, 3.9, Z, 40]], [CLIQUE - .45, [-.8, 5.3, 5.4, -1.9, 3.9, Z, 36]]], turma],
  [CLIQUE - .45, [[CLIQUE - .45, [-.9, 5.0, -2.9, JU.x + .5, 4.7, Z, 44]], [DUR, [-1.0, 4.95, -3.7, JU.x + .45, 4.75, Z, 43]]], turma],
];

// ================================================================ palco e elenco
const F = criarFilme({ falas, I, planos, DUR, tremores: [[T.g1, .06, 9], [T.g2, .1, 8], [T.trava, .12, 7], [T.g6, .06, 9], [A + 6.76, .04, 10]] }), { scene } = F;
const arena = criarArena(scene), kael = criarKael(), cedric = criarCedric(), julian = criarJulian(), amigo = criarAmigo(), lyra = criarLyra(), mestre = criarInstrutor(), diretor = criarDiretor(), ficha = prancheta(), eK = espadaComum({ gasta: true }), eC = espadaCedric(), eL = espadaComum();
for (const K of [kael, cedric, julian, amigo, lyra, mestre, diretor]) scene.add(K.root); naMao(mestre, 'R', ficha); ficha.position.set(-.35, -.75, .5); ficha.rotation.set(-60 * D, 0, 0);
const cabo = julian.espada.children.slice(4), caboY = cabo.map(m => m.position.y);

// recap: a pose do xeque-mate do episodio 1
const rC1 = trilha([[0, { x: 3.7, yaw: -86, lean: -9, h: [.45, 3.55, 2.15], legL: [16, 9, 10], legR: [-20, 9, 8], solto: [40, 34, 60], cab: [-9, 30, 0] }]]), nada = new THREE.Group(); let DF = [1, 0, 0], xF = -1;
const rK1 = () => trilha([[0, { x: xF, lean: 10, twist: 24, yaw: 84, h: [1.12, 3.4, 1.05], d: DF, legL: [38, 7, 34], legR: [-34, 7, 10], solto: [-30, 18, 18], cab: [-8, -46, 0] }]]);
lutar(cedric, nada, rC1, -1, 0); const G = cedric.neck.getWorldPosition(V()).add(V(-.67, 0, .1)); for (let i = 0; i < 12; i++) { lutar(kael, eK, rK1(), 1, 0); const v = G.clone().sub(eK.getWorldPosition(V())); DF = v.clone().normalize().toArray(); xF += v.x - Math.sqrt(PONTA ** 2 - v.y ** 2 - v.z ** 2); }
const recK = rK1();

// ================================================================ coreografia da luta (e do treino)
const pronto = { x: KX, yaw: 72, lean: 0, twist: 0, ...GUARDA, h: [.15, 2.65, 1.85], d: [.85, -.45, .2], solto: [4, 10, 14], cab: [0, 0, 0] }, prontaL = { x: 2.7, yaw: -72, lean: 0, twist: 0, ...GUARDA, h: [.45, 2.95, 1.75], d: [.82, .5, .2], solto: [10, 24, 30], cab: [0, 0, 0] };
const baixo = { h: [.0, 2.6, 1.75], d: [.62, -.72, .3], legL: [6, 6, 6], legR: [-6, 6, 6] }, saudar = { h: [.98, 3.25, .55], d: [.05, 1, 0], legL: [2, 6, 3], legR: [-2, 6, 3] };
const treino = trilha([
  [R - .1, { x: -1.2, yaw: 68, lean: -4, ...GUARDA, h: [.0, 4.75, 1.6], d: [-.4, .92, 0], solto: [20, 24, 30] }], [R + .22, {}], [R + .42, { lean: 14, twist: 18, h: [1.05, 3.6, 1.5], d: [.97, -.1, 0], ...AVANCO, solto: [-30, 24, 20] }], [R + .56, { h: [.95, 2.8, 1.5], d: [.8, -.6, 0] }], [R + .7, {}],
  [R + 1.05, { lean: 0, twist: -16, h: [.1, 3.7, 2.2], d: [.0, .2, .98], ...GUARDA, solto: [30, 30, 40] }], [R + 1.13, {}], [R + 1.32, { lean: 8, twist: 14, h: [1.0, 3.7, 1.4], d: [.97, .05, .2] }], [R + 1.48, { h: [.75, 3.6, .7], d: [.4, 0, -.92] }], [R + 1.6, {}],
  [R + 1.95, { lean: -2, twist: -14, h: [-.1, 3.2, 1.7], d: [.99, .1, 0], solto: [20, 20, 40] }], [R + 2.02, {}], [R + 2.18, { lean: 16, twist: 22, h: [1.2, 3.5, 1.3], d: [.99, .1, 0], ...AVANCO, solto: [-40, 24, 20] }], [R + 2.7, {}],
]);
const tL = trilha([
  [S, { x: 2.7, yaw: -78, ...baixo, solto: [2, 8, 12], cab: [0, 6, 0] }], [S + .15, {}], [S + .6, saudar], [S + 1.25, {}], [A - .45, prontaL], [A - .15, {}],
  // 1: tres passos e estocada no peito
  [A + .1, { x: 2.75, lean: 6, twist: 14, h: [-.1, 3.2, 1.75], d: [.97, .1, .1], legL: [40, 7, 60], legR: [-20, 7, 40] }], [T.g1, { x: 2.0, lean: 18, twist: -20, h: [1.12, 3.3, 1.35], d: [.995, .02, 0], ...AVANCO, solto: [-50, 24, 20], cab: [-14, 0, 0] }], [T.g1 + .04, {}], [T.g1 + .2, { x: 1.7, lean: 20, h: [1.0, 2.7, 1.5], d: [.82, -.56, 0] }],
  // 2: reves na cintura, vindo do lado da camera
  [A + 1.08, { x: 1.5, lean: 6, twist: 22, h: [-.1, 2.85, 2.3], d: [.05, .12, .99], ...GUARDA, solto: [30, 30, 40], cab: [-6, 10, 0] }], [A + 1.14, {}], [T.g2, { x: 1.05, lean: 12, twist: -14, h: [1.0, 2.8, 1.72], d: [.998, -.02, .04], ...AVANCO, solto: [-40, 24, 20], cab: [-10, 0, 0] }], [T.g2 + .05, {}], [T.g2 + .3, { x: 1.45, lean: 2, twist: 0, h: [.55, 3.0, 1.9], d: [.7, .45, .55], ...GUARDA }],
  // os dois se medem
  [A + 2.05, { ...prontaL, x: 1.9, h: [.3, 2.5, 1.9], d: [.72, -.5, .35] }], [A + 2.7, { x: 2.15, legL: [8, 7, 6], legR: [-10, 7, 14], cab: [0, 6, 3] }], [A + 3.3, { x: 2.3, ...GUARDA, cab: [0, 2, 0] }], [A + 3.6, {}], [A + 3.95, { h: prontaL.h, d: prontaL.d }],
  // 3: inclina o corpo e deixa a lamina passar; 4: segura o golpe acima da cabeca
  [T.passa, { x: 2.85, lean: -24, twist: 6, h: [-.35, 2.9, 1.9], d: [.4, .8, .3], solto: [40, 40, 20], legL: [34, 7, 26], legR: [-30, 7, 34], cab: [6, 0, 0] }], [T.passa + .16, {}], [T.trava - .1, { x: 2.2, lean: 4, h: [.25, 4.62, 1.5], d: [.42, .3, -.86], ...GUARDA, solto: [40, 30, 50], cab: [-6, 0, 0] }], [T.trava, { h: [.25, 4.64, 1.5] }], [T.trava + .1, { lean: 1, legL: [34, 7, 44], legR: [-26, 7, 34] }], [T.solta, { x: 2.3, lean: 2 }],
  // 5: rasteira
  [A + 6.08, { x: 2.75, lean: 26, twist: 22, h: [-.25, 1.85, 2.2], d: [.05, -.08, .99], legL: [80, 8, 134], legR: [-24, 8, 112], solto: [30, 30, 40], cab: [-20, 0, 0] }], [A + 6.2, {}], [T.rasteira, { x: 2.35, lean: 34, twist: -10, h: [.8, 1.62, 1.55], d: [.97, -.22, .06] }], [A + 6.56, { h: [.6, 1.65, .9], d: [.5, -.16, -.85] }], [A + 6.66, {}],
  // 6: a mesma estocada, mais rapida
  [A + 7.02, { x: 2.75, lean: 6, twist: 14, h: [-.1, 3.1, 1.75], d: [.98, .1, .08], legL: [40, 7, 60], legR: [-20, 7, 40], cab: [-6, 0, 0] }], [A + 7.12, {}], [T.g6, { x: 2.0, lean: 18, twist: -20, h: [1.12, 3.3, 1.35], d: [.995, .02, 0], ...AVANCO, solto: [-50, 24, 20], cab: [-14, 0, 0] }], [T.g6 + .16, { x: 1.95, h: [1.05, 2.8, 1.7], d: [.94, -.3, .14] }], [T.mate, { x: 2.0, lean: 8, twist: -14, h: [1.0, 2.55, 1.85], d: [.93, -.3, .2], cab: [-6, 0, 0] }], [T.mate + .55, {}], [T.mate + .85, { cab: [5, 14, 0] }], [T.mate + 1.3, {}], [T.mate + 1.7, { lean: 2, h: [.6, 2.45, 1.9], d: [.7, -.6, .3], ...GUARDA, cab: [-4, -2, -4] }],
  [S2, { x: 2.7, yaw: -78, lean: 0, twist: 0, ...baixo, solto: [2, 8, 12], cab: [0, 4, 0] }], [S2 + .1, {}], [S2 + .55, saudar], [S2 + 2.6, {}],
]);
// na trava, a direcao da espada do Kael sai do ponto onde a lamina da Lyra esta (a dele por cima)
let DT = [.79, .53, -.3], DS = DT; const criaK = () => trilha([
  [S, { x: KX, yaw: 76, ...baixo, solto: [2, 8, 12] }], [S + .55, {}], [S + .95, { h: [.5, 2.9, 1.5], d: [.7, .2, 0], cab: [20, 6, 0] }], [S + 1.35, {}], [S + 1.6, { cab: [12, 0, 0] }], [S + 1.78, { cab: [-3, 0, 0] }], [A - .3, pronto], [A + .12, {}],
  [A + .34, { x: -2.4, lean: -4, twist: -8, h: [.3, 4.35, 1.6], d: [.45, .89, 0] }], [T.g1, { x: -2.55, lean: 6, twist: 12, h: [1.05, 3.72, 1.35], d: [.96, -.27, 0], cab: [-6, 0, 0] }], [T.g1 + .04, {}], [T.g1 + .2, { h: [.95, 3.05, 1.5], d: [.88, -.47, 0] }], [A + .98, { x: -3.2, lean: 0, twist: 0, h: [.3, 3.0, 1.85], d: [.85, -.2, .2] }],
  [T.g2 - .04, { x: -3.3, lean: 4, twist: 6, h: [.86, 3.7, 1.72], d: [.06, -1, .03], cab: [0, -10, 0] }], [T.g2 + .05, {}], [T.g2 + .26, { x: -3.75, lean: -6, legL: [34, 7, 24], legR: [-28, 7, 30], h: [.7, 3.6, 1.7], d: [.15, -.98, .1] }], [A + 1.95, { ...pronto, x: -3.3 }], [A + 2.6, { x: -3.0, legL: [8, 7, 6], legR: [-12, 7, 14], h: [.2, 2.75, 1.85] }], [A + 3.2, { x: -2.75, ...GUARDA }], [A + 3.6, {}],
  // 3: de baixo para cima
  [A + 3.95, { x: -2.6, lean: 12, twist: -20, h: [-.3, 2.5, 1.95], d: [.45, -.6, .5], legL: [44, 7, 56], legR: [-14, 7, 40], cab: [-10, 0, 0] }], [A + 4.03, {}], [T.passa - .05, { x: -2.0, lean: 10, twist: 14, h: [.98, 3.05, 1.6], d: [.98, -.12, .05], ...AVANCO, solto: [-40, 24, 20] }], [T.passa + .07, { h: [.95, 4.1, 1.5], d: [.76, .65, 0] }], [T.passa + .22, { x: -1.9, lean: -2, h: [.35, 4.75, 1.55], d: [-.05, 1, 0], ...GUARDA, cab: [-4, 0, 0] }],
  // 4: desce reto e trava
  [T.trava - .17, {}], [T.trava, { x: -1.5, lean: 14, twist: 18, h: [1.02, 3.98, 1.3], d: DT, ...AVANCO, solto: [-40, 24, 30], cab: [-14, 0, 0] }], [T.trava + .05, {}], [T.solta, { x: -1.4, lean: 17, d: DS }],
  // 5: pulo
  [A + 5.95, { x: -1.6, lean: 10, h: [.5, 3.4, 1.7], d: [.8, .5, .1], legL: [40, 7, 60], legR: [-14, 7, 50] }], [A + 6.08, { y: 0, lean: 16, legL: [50, 7, 84], legR: [-12, 7, 70], solto: [40, 30, 30] }], [T.rasteira, { y: 2.15, lean: 4, h: [.3, 3.1, 1.8], d: [.6, .75, .2], legL: [70, 10, 100], legR: [30, 10, 100], solto: [60, 60, 30], cab: [10, 0, 0] }], [A + 6.76, { y: 0, x: -1.9, lean: 16, legL: [50, 7, 84], legR: [-12, 7, 70], solto: [20, 40, 30], cab: [-10, 0, 0] }], [A + 7.0, { x: -2.4, lean: 2, ...GUARDA, h: [.25, 4.1, 1.65], d: [.5, .86, 0], solto: [10, 20, 30], cab: [0, 0, 0] }], [T.g6 - .16, {}],
  // 6: desta vez ele avanca por cima da lamina dela
  [T.g6, { x: -2.35, lean: 10, twist: 14, h: [1.05, 3.72, 1.35], d: [.96, -.27, 0], ...AVANCO, solto: [-30, 24, 20], cab: [-8, 0, 0] }], [T.g6 + .16, { x: -2.1, h: [1.02, 3.35, 1.6], d: [.95, -.3, .02] }], [T.mate, { x: -1.72, lean: 10, twist: 22, yaw: 80, h: [1.1, 3.72, 1.2], d: [.998, .02, -.01], cab: [-8, -8, 0] }], [T.mate + 1.7, {}],
  [S2, { x: KX, yaw: 76, lean: 0, twist: 0, ...baixo, solto: [2, 8, 12], cab: [0, 0, 0] }], [S2 + .55, { cab: [0, 0, 5] }], [S2 + 1.05, { h: [.9, 3.1, .75], d: [.2, .97, .16], legL: [2, 6, 3], legR: [-2, 6, 3], cab: [2, 0, 3] }], [S2 + 1.3, saudar], [S2 + 1.32, { cab: [0, 0, 0] }], [S2 + 2.6, {}],
]);

const mira = q => { lutar(lyra, eL, tL, -1, q); const Q = ponto(eL, .42).add(V(0, .06, 0)); lutar(kael, eK, criaK(), 1, q); return Q.sub(eK.getWorldPosition(V())).normalize().toArray(); }; for (let i = 0; i < 4; i++) { DT = mira(T.trava); DS = mira(T.solta); } const tK = criaK();

// ================================================================ gestos
const pes = { legL: [0, 5, 0], legR: [0, 5, 0] }, solto = { armL: [6, 8, 10], armR: [6, 8, 10] }, tempo = (t, a, b) => clamp((t - a) / (b - a));
const vai = (t, a, b, de, para, yawFim) => { const k = tempo(t, a, b), s = k * k * (3 - 2 * k), dx = para.x - de.x, dz = para.z - de.z, d = Math.hypot(dx, dz), rumo = Math.atan2(dx, dz) / D, vira = smooth(.8, 1, k); return { x: lerp(de.x, para.x, s), z: lerp(de.z, para.z, s), yaw: lerp(rumo, yawFim, vira), ...andar(s * d * 1.93, Math.min(1, 4 * k, 5 * (1 - k))) }; };
const k1 = { x: -1.2, yaw: 66, legL: [4, 6, 4], legR: [-4, 6, 4], armL: [10, 10, 12] }, k2 = { x: KX, yaw: 164, legL: [4, 6, 4], legR: [-4, 6, 4], armL: [8, 9, 12], armR: [4, 9, 12] };
const gK = [[R, t => ({ ...k1, armR: [4, 9, 12], ...respira(t), head: [0, 8 * smooth(I[1], I[1] + .5, t), 0] })], [P.quero, t => ({ ...k1, yaw: 92, armR: [4, 9, 12], ...respira(t), head: [-3, lerp(26, 44, smooth(P.irma, P.irma + .5, t)), 0] }), .01], [I[3] - .5, { ...k1, armR: [4, 9, 12], head: [0, 6, 0] }, .4], [I[3] + .1, { ...k1, armR: [82, 2, 8], lean: 4, head: [-2, 6, 0] }, .35], [I[4] - .15, { ...k1, armR: [10, 9, 12], head: [0, 6, 0] }, .4],
  [C2, t => ({ ...k2, ...respira(t) }), .01], [P.sorte, t => ({ ...k1, x: KX, armR: [4, 9, 12], ...respira(t), head: [t > I[11] + w(11, 'irmã') ? 4 : 0, 6, 0] }), .01], [I[12] - .4, t => ({ ...k2, yaw: 170, ...respira(t), head: [-10, 0, 0] }), .01]];
const gJ = [[R, t => ({ ...vai(t, R + .1, R + 2.6, { x: 5.6, z: -9.5 }, J1, -72) })], [R + 2.6, t => ({ ...J1, yaw: -72, ...CRUZADOS, legL: [0, 4, 0], legR: [0, 4, 0], ...respira(t), head: [2, 0, 3] }), .4], [I[4] - .1, { ...J1, yaw: -72, armL: [6, 8, 10], maoR: [.35, 1.35, .98], poloR: [1, -.7, 0], legL: [0, 4, 0], legR: [0, 4, 0], head: [10, 0, 0] }, .4], [I[4] + dur(4) + .25, t => { const k = smooth(I[4] + dur(4) + .25, I[4] + dur(4) + .75, t), q = Math.max(0, t - I[4] - dur(4) - .5); return { x: J1.x + .3 * q, z: J1.z - 2.4 * q, yaw: -72 - 100 * k, ...andar(q * 5, Math.min(1, q * 3)), head: [6, 0, 0] }; }, .15],
  [C2, t => ({ ...JU, ...CRUZADOS, ...pes, ...respira(t), head: [2, 4, 0] }), .01], [I[8], t => ({ ...JU, ...CRUZADOS, ...pes, ...respira(t), head: [2, 2, 0] }), .3], [I[12] + .1, { ...JU, ...solto, ...pes, head: [-14, 4, 0] }, .4], [I[13] - .1, { ...JU, armL: [6, 8, 10], ...pes, head: [4, -4, 0], armR: [6, 8, 10] }, .3], [I[13] + .5, t => ({ ...JU, armL: [6, 8, 10], ...pes, head: [8, -6, 0], maoR: [1.02 + .05 * puxa(t), 2.3 + .11 * puxa(t), -.62], poloR: [1, .5, -.1] }), .7]];
const puxa = t => smooth(CLIQUE - .4, CLIQUE - .12, t) * (1 - smooth(CLIQUE - .05, CLIQUE, t));
const gA = [[0, t => ({ ...AM, ...solto, ...pes, ...respira(t, 1) })], [I[8] - .2, t => ({ ...AM, x: AM.x + .25, yaw: 34, lean: 6, roll: -5, maoR: [.35, 1.85, 1.05], armL: [6, 8, 10], ...pes, head: [2, 16 + 3 * Math.sin(t * 6), -6] }), .35], [S, t => ({ ...AM, ...solto, ...pes, ...respira(t, 1), head: [0, 8, 0] }), .3], [T.mate, { ...AM, armL: [10, 12, 10], armR: [10, 12, 10], ...pes, lean: 6, head: [-4, 8, 0] }, .3], [S2, t => ({ ...AM, armL: [70, 0, 60 + 12 * Math.sin(t * 20)], armR: [70, 0, 60 + 12 * Math.sin(t * 20)], ...pes }), .2], [P.amanha + .35, t => ({ ...AM, x: AM.x - 1.7 * smooth(P.amanha + .35, P.amanha + 1.3, t), ...solto, ...andar(9 * smooth(P.amanha + .35, P.amanha + 1.3, t), t < P.amanha + 1.3 ? .4 : 0), head: [0, 26, 0] }), .3]];
const gC = [[C2, t => ({ ...CE, ...solto, ...pes, ...respira(t, 2) })], [I[5] - .15, t => ({ ...CE, armL: [84 + 2 * Math.sin(t * 5), 2, 6], armR: [6, 10, 14], ...pes, lean: 5, head: [0, -6, 0] }), .35], [I[6] + .2, t => ({ ...CE, yaw: 0, armL: [8, 12, 40], armR: [6, 10, 14], ...pes, ...respira(t, 2), head: [4, 34, 0] }), .5], [I[7] + .5, t => ({ ...CE, ...solto, ...pes, ...respira(t, 2) }), .5], [P.sorte + .35, { ...CE, ...solto, ...pes, lean: 5, head: [22, 12, 0] }, .8], [I[12] + 3, { ...CE, ...solto, ...pes, head: [4, 10, 0] }, .5]];
const gL = [[C2, t => ({ ...LY, ...solto, ...pes, ...respira(t, 3), head: [0, -10, 0] })], [I[7] - .1, { ...LY, armL: [6, 8, 10], armR: [30, 8, 30], ...pes, head: [-3, -4, 0] }, .3], [I[7] + .75, t => vai(t, I[7] + .75, I[8] + .1, LY, { x: 2.7, z: 0 }, -78), .25], [P.sorte, t => ({ x: 2.7, yaw: -70, ...solto, legL: [4, 6, 4], legR: [-4, 6, 4], ...respira(t, 3), head: [0, 4, 0] }), .01], [I[12] - .4, { x: 2.7, yaw: 178, ...solto, legL: [4, 6, 4], legR: [-4, 6, 4], head: [-8, 0, 0] }, .01]];
const mb = { armR: [34, 0, 66] }, gM = [[0, t => ({ ...IN, ...mb, armL: [10, 8, 10], ...pes, ...respira(t) })], [I[6] - .1, { ...IN, ...mb, armL: [38, 62, 10], ...pes, head: [0, -44, 0] }, .35], [P.quem, t => ({ ...IN, ...mb, armL: [10, 8, 10], ...pes, head: [0, -24 - 14 * Math.sin((t - P.quem) * 2), 0] }), .4], [S + .4, { ...IN, ...mb, armL: [170, 8, 8], ...pes }, .4], [A - .35, { ...IN, ...mb, armL: [20, 8, 8], ...pes, lean: 5 }, .22], [T.mate + .15, { ...IN, ...mb, armL: [170, 8, 8], ...pes }, .25], [I[11], { ...IN, ...mb, armL: [10, 8, 10], ...pes }, .5]];
const gD = [[0, t => ({ ...SAC, maoL: [-.85, .95, 1.2], maoR: [.85, .95, 1.2], ...pes, lean: 4, head: [12, -3 + 2 * Math.sin(t * .8), 0] })]];

// ================================================================ efeitos
const poeK = t => lutar(kael, eK, tK, 1, t), poeL = t => lutar(lyra, eL, tL, -1, t), rK = rastro(scene, [.5, .47, .4]), rL = rastro(scene, [.4, .5, .55]), meio = t => { poeK(t); poeL(t); return distLaminas(eK, eL)[3].toArray(); }, ouro = [3, 1.9, .7], c = ['g1', 'g2', 'trava', 'g6'].map(k => meio(T[k]));
const chispa = faiscas(scene, [[...c[0], T.g1, 24, .7, ouro], [...c[1], T.g2, 34, .9, ouro], [...c[2], T.trava, 40, 1, ouro], [...c[2], T.trava + .3, 12, .5, ouro], [...c[2], T.trava + .6, 12, .5, ouro], [...c[3], T.g6, 20, .7, ouro], ...[.08, .16, .24, .32].map(q => [c[3][0] + q * 2, c[3][1] - q, c[3][2] + q, T.g6 + q, 8, .4, ouro])]);
const entre = (t, a, b, d = .07) => smooth(a - d, a, t) * (1 - smooth(b, b + d * 1.5, t)), julianSerio = t => t > I[4] - .15 && t < C2 || t > I[12];

window.renderAt = t => {
  t = Math.min(t, DUR); const recap = t < R, c1 = t >= R && t < C2, luta = (t >= S && t < P.sorte) || (t >= S2 && t < I[12] - .4);
  for (const K of [amigo, lyra, mestre]) K.root.visible = !c1 && !recap; mestre.root.visible = !c1; cedric.root.visible = eC.visible = !c1; julian.root.visible = !recap;
  const tr = c1 && t < I[1] - .1 ? x => lutar(kael, eK, treino, 1, x) : poeK, fK = c1 ? .5 * Math.max(entre(t, R + .34, R + .54), entre(t, R + 1.22, R + 1.46), entre(t, R + 2.1, R + 2.2)) : t > A && t < T.mate + .2 ? .6 * Math.max(entre(t, T.g1 - .1, T.g1 + .1), entre(t, T.passa - .1, T.passa + .2), entre(t, T.trava - .12, T.trava), entre(t, T.g6 - .08, T.g6 + .1)) : 0;
  const fL = t > A && t < T.mate ? .7 * Math.max(entre(t, T.g1 - .22, T.g1), entre(t, T.g2 - .16, T.g2), entre(t, T.rasteira - .16, T.rasteira + .14), entre(t, T.g6 - .2, T.g6)) : 0;
  rK(fK, i => { tr(t - i / 100); return [ponto(eK, .45), ponto(eK, 1)]; }); rL(fL, i => { poeL(t - i / 100); return [ponto(eL, .4), ponto(eL, 1)]; });
  if (recap) { lutar(kael, eK, recK, 1, 0); lutar(cedric, nada, rC1, -1, t, .02); if (eC.parent !== scene) scene.add(eC); eC.position.set(1.5, .14, 3.4); eC.quaternion.copy(deitar(70)); }
  else { if (c1 && t < I[1] - .1) tr(t); else if (luta) poeK(t); else { gesto(kael, gK, t); segura(kael, 'L', eK, 128); }
    if (luta) poeL(t); else { gesto(lyra, gL, Math.max(t, C2)); segura(lyra, 'R', eL, 122); } gesto(cedric, gC, Math.max(t, C2)); segura(cedric, 'R', eC, 124); gesto(julian, gJ, t); }
  gesto(amigo, gA, t); gesto(mestre, recap ? [[0, { x: -1.1, z: -11, yaw: 6, ...mb, armL: [24, 8, 8], ...pes }]] : gM, t); gesto(diretor, gD, t); cabo.forEach((m, i) => { m.position.y = caboY[i] + .15 * puxa(t); });
  eC.userData.estado({ brilho: recap ? .15 : 0 });
  // rostos
  if (recap) setFace(kael, 'firme'); else if (c1 && t < I[1] - .1) setFace(kael, 'firme'); else if (t > S + .5 && t < A - .4) setFace(kael, 'atento'); else if (t > A - .4 && t < P.sorte) setFace(kael, entre(t, T.g1 - .05, T.g1 + .2) + entre(t, T.g2 - .05, T.g2 + .25) + entre(t, T.trava - .1, T.solta) > .5 ? 'forca' : 'firme'); else F.rosto(kael, t, 'kael', t > I[11] + w(11, 'irmã') - .2 && t < S2 + 2.3 ? 'sereno' : t > I[12] ? 'atento' : 'calmo', 1.1);
  if (recap) setFace(cedric, 'pavor'); else F.rosto(cedric, t, 'cedric', t < I[6] ? 'arrog' : t < A ? 'bravo' : 'serio', .3); if (t > P.sorte + .4 && t < I[12]) setFace(cedric, 'vergonha');
  F.rosto(julian, t, 'julian', julianSerio(t) ? 'serio' : c1 ? 'sereno' : 'atento', .7); if (t > T.mate && t < S2) setFace(amigo, 'queixo'); else F.rosto(amigo, t, 'amigo', t < S ? 'zomba' : t < I[12] ? 'sereno' : 'impressionada');
  if (t > A - .3 && t < T.mate && !F.falando(9, t)) setFace(lyra, entre(t, T.g1 - .2, T.g1) + entre(t, T.g2 - .2, T.g2) + entre(t, T.trava - .05, T.solta) + entre(t, T.rasteira - .2, T.rasteira + .1) + entre(t, T.g6 - .25, T.g6) > .5 ? 'forca' : 'firme'); else if (t >= T.mate && t < T.mate + 1.3) setFace(lyra, 'surpresa'); else F.rosto(lyra, t, 'lyra', t < A + 4 ? 'atento' : 'impressionada', 2);
  F.rosto(mestre, t, 'instrutor', 'serio', 1.5); F.rosto(diretor, t, 'diretor', 'sabio', 1);
  cedric.vento(t, .12 + .05 * Math.sin(t * 1.3)); diretor.vento(t, .16 + .05 * Math.sin(t * 1.1));
  arena(t, { cheia: !c1, choque: recap || (t > T.mate + .12 && t < P.sorte), riso: t > S2 && t < I[12] - .4 ? .9 : t >= C2 && t < I[7] ? .32 : 0 }); chispa(t); F.filmar(t);
  F.velocidade(.4 * Math.max(entre(t, A + .22, T.g1 - .08, .05), entre(t, T.g6 - .2, T.g6 - .05, .05)), Math.floor(t * 24));
  const k0 = entre(t, .1, R - .35, .2); F.texto('NO EPISÓDIO ANTERIOR', 300, 52, '#ffffff', k0, 3); const kt = entre(t, R + .3, I[1] - .5, .3); F.texto('ACADEMIA DE VALEN', 300, 92, '#ffd23f', kt); F.texto('EPISÓDIO 2: FOI SORTE', 400, 50, '#ffffff', kt, 2);
  F.legenda(t); F.cartao(t, FIM, 'A ESPADA NAS COSTAS', 'EPISÓDIO 3');
};

// ================================================================ sons, musica e conferencia
const anda = (a, b, n, g = .3) => Array.from({ length: n }, (_, i) => [a + (b - a) * (i + .5) / n, 'passo', g]);
const sons = [[.06, 'tilinta', .7], [.3, 'vento_patio', .14], [R + .34, 'vento3', .7], [R + .4, 'passo', .4], [R + 1.24, 'vento2', .7], [R + 2.08, 'vento1', .7], [R + 2.12, 'passo', .4], ...anda(R + .2, R + 2.5, 6, .2), [I[2] - .3, 'vento_patio', .1], ...anda(I[4] + dur(4) + .5, C2, 2, .22), ...anda(I[7] + .85, I[8], 6, .34),
  [S + .1, 'tambor', .5], [S + .35, 'vento1', .25], [S + 1.1, 'tambor', .5], [A + .1, 'passo', .5], [A + .24, 'passo', .5], [A + .38, 'passo', .5], [A + .36, 'vento1', .6], [T.g1, 'aparada1', .7], [T.g1 + .3, 'passo', .4], [T.g2 - .16, 'vento2', .7], [T.g2, 'aparada2', .7], [T.g2, 'soco3', .5], [T.g2 + .1, 'raspada', .25], [T.passa - .08, 'vento3', .95], [T.passa - .15, 'passo', .5], [T.trava - .14, 'vento2', .7], [T.trava, 'lamina3', .7], [T.trava, 'soco3', .55], [T.trava + .1, 'raspada', .5], [T.trava + .5, 'raspada', .4], [T.solta + .05, 'vento1', .4], [T.rasteira - .1, 'vento3', .85], [A + 6.76, 'passo', .6], [A + 6.78, 'soco1', .3], [A + 7.1, 'passo', .5], [T.g6 - .14, 'vento1', .7], [T.g6, 'lamina1', .6], [T.g6 + .05, 'raspada', .75], [T.g6 + .2, 'passo', .5], [T.mate, 'corte_final', .25], [T.mate + .4, 'vento_patio', .14],
  [S2 + .3, 'vento1', .22], [S2 + 1.0, 'vento1', .22], [S2 + .15, 'aplauso', .5], [I[12] - .3, 'tambor', .5], [I[12] + .4, 'vento_patio', .12], [CLIQUE - .35, 'raspada', .12], [CLIQUE, 'clique', .9], [CLIQUE, 'tranca', .5], [FIM + .05, 'tambor', .7]];
window.EVENTOS = { duracao: DUR, A, falas: I, ...T, P, R, C2, S, S2, FIM, CLIQUE, sons, plateia: [[0, 0], [C2 - .2, .4], [I[7] + .4, .06], [A - .3, .2], [T.mate - .1, 0], [S2 + .1, .4], [I[12] - .5, 0]], gente: ['Eu acho que foi sorte.', 'Ele ganhou do Cedric, você viu?', 'Quero ver ele fazer isso de novo.', 'Quem é esse garoto?', 'Será que ele vence outra vez?', 'Vai começar, olha lá!'], musica: [[0, 'abertura'], [R, 'treino'], [C2, 'tensao'], [A - .3, 'luta'], [T.mate, 'silencio'], [I[10] - .2, 'emocao'], [I[12] - .4, 'tensao'], [FIM - .1, 'final']] };
window.CHECAR = () => { const o = { DUR, A, T, I, P, S, S2, C2, FIM, xF }, alc = {}; let gK = [9], gL = [9], pe = 9, lona = 9; const cab = (K, e, t, m) => { K.head.updateWorldMatrix(true, false); const inv = K.head.matrixWorld.clone().invert(); for (let i = 0; i <= 40; i++) { const l = ponto(e, i / 40).applyMatrix4(inv), d = Math.max(Math.hypot(l.x, l.z) - .76, Math.abs(l.y) - .63); if (d < m[0]) m.splice(0, 9, +d.toFixed(3), +(t - A).toFixed(2)); } }; let baixo = 0;
  for (let t = S; t < T.mate + 1.5; t += 1 / 90) { poeL(t); poeK(t); for (const [n, K] of [['L', lyra], ['K', kael]]) { const k = n + Math.floor((t - A) * 2) / 2; if (K.falta > (alc[k] ?? .15)) alc[k] = +K.falta.toFixed(2); } cab(lyra, eK, t, gL); cab(kael, eL, t, gK); { const y = Math.min(ponto(eK, 1).y, ponto(eL, 1).y); if (y < lona) { lona = y; baixo = t - A; } } if (Math.abs(t - T.rasteira) < .1) pe = Math.min(pe, tK(t).y - Math.max(ponto(eL, 1).y, ponto(eL, .5).y)); }
  for (const k of ['g1', 'g2', 'trava', 'solta', 'g6']) { poeK(T[k]); poeL(T[k]); const [d, a, b, c] = distLaminas(eK, eL); o['contato ' + k] = [d, a, b, ...c.toArray()].map(v => +v.toFixed(2)); } o.alcance = alc; o.laminaLnaCabecaK = gK; o.laminaKnaCabecaL = gL; o.folgaPulo = +pe.toFixed(2); o.chao = [+lona.toFixed(2), +baixo.toFixed(2)];
  poeL(T.mate + .3); poeK(T.mate + .3); lyra.root.updateWorldMatrix(true, true); const om = lyra.armR.getWorldPosition(V()); o.ombro = om.toArray().map(v => +v.toFixed(2)); o.laminaOmbro = [0, .5, .8, .9, 1].map(q => ponto(eK, q).toArray().map(v => +v.toFixed(2)).join(' ')); { let m = 9; for (let i = 0; i <= 60; i++) { const p = ponto(eL, i / 60), x = tK(T.mate + .3).x; if (Math.abs(p.x - x) < .6) m = Math.min(m, p.z); } o.laminaLquadrilK = +m.toFixed(2); } return o; };
window.renderAt(0); window.ready = true;
