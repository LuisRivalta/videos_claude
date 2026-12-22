// [CLAUDE-CODE-AUDIT]
// ID                 : 20261222-164506-3b0a
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Cena do Ep 1
// Assunto            : Animacao completa do episodio 1
// Origem             : solicitacao do usuario
// Motivo             : O usuario pediu o episodio 1 inteiro com a luta mais longa
// Criado em          : 2026-12-22 16:43:56
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// Academia de Valen, Ep 1: A Espada Velha. Cinco movimentos na luta: esquiva, aparada, esquiva por baixo, bloqueio e o contra-ataque que derruba a espada.
import * as THREE from 'three';
import { D, clamp, lerp, smooth, easeOut, rng, pose, setFace, block, add } from '../_fonte/boneco.js';
import { espadaComum, espadaCedric, PONTA } from '../_fonte/figurino.js';
import { criarArena } from '../_fonte/arena.js';
import { ponto, distLaminas, rastro, faiscas, naMao } from '../_fonte/luta.js';
import { criarKael, criarCedric, criarJulian, criarAmigo, criarAluno, criarLyra, criarInstrutor, criarDiretor, prancheta } from '../_fonte/elenco.js';
import { V, trilha, lutar, gesto, andar, segura, respira, cair, deitar, pegar, criarFilme, CRUZADOS, GUARDA, AVANCO } from '../_fonte/filme.js';
const falas = await (await fetch('./falas/bocas.json')).json(), dur = n => falas[n].dur, w = (n, ini, k = 0) => falas[n].palavras.filter(p => p.w.toLowerCase().startsWith(ini.toLowerCase()))[k].t;

// ================================================================ tempos. I[n] = inicio da fala n (0 a 9)
const I = []; I[0] = 1.0; I[1] = I[0] + dur(0) + .35; I[2] = I[1] + dur(1) + .25; I[3] = I[2] + dur(2) + .55; I[4] = I[3] + dur(3) + .3; const A = I[4] + dur(4) + .75;
const T = { passa: A + .58, ap1: A + 1.22, abaixa: A + 2.02, ap2: A + 2.86, solta: A + 3.22, desarma: A + 3.92, mate: A + 4.62 };
I[5] = T.mate + 2.6; const B = I[5] + dur(5) + .45, CAIP = B + 2.75; I[6] = B + 4.15; I[7] = I[6] + dur(6) + .55; I[8] = I[7] + dur(7) + 1.05; const PASSOU = I[8] + dur(8); I[9] = PASSOU + 1.7; const FIM = I[9] + dur(9) + .35, DUR = Math.ceil((FIM + 2.6) * 30) / 30;
const P = { patio: 2.35, garoto: I[0] + w(0, 'quando') - .15, espada: I[0] + w(0, 'escolheu') - .35, riso: I[0] + w(0, 'arquibancada') - .3, postura: I[2] + w(2, 'postura') - .5, nervoso: I[2] + w(2, 'ele') - .15, minha: I[3] + w(3, 'minha') - .12, origem: I[6] + w(6, 'origem') - .5, humilhou: I[7] + w(7, 'humilhou') - .4, sabia: I[9] + w(9, 'kael') - .35, todo: I[9] + w(9, 'todo') - .45, ia: I[9] + w(9, 'ia') - .3 };

// ================================================================ lugares na arquibancada
const lugar = (graus, r = 21.25, y = 2.2) => ({ x: Math.sin(graus * D) * r, y, z: Math.cos(graus * D) * r, yaw: graus - 180 }), JU = lugar(206), AM = lugar(198), AL = lugar(214), LY = lugar(150, 21.35);
const SAC = { x: 0, y: 27, z: -48.2, yaw: 0 };
const deFrente = (L, dist, alto, lado = 0, mira = 4.4, fov = 40) => { const s = Math.sin(L.yaw * D), c = Math.cos(L.yaw * D); return [L.x + s * dist + c * lado, L.y + alto, L.z + c * dist - s * lado, L.x, L.y + mira, L.z, fov]; };
const soma = (c, ...d) => c.map((v, i) => v + (d[i] ?? 0));

// ================================================================ planos
const NAGATE = { sol: [11, 17, -12] };
let xF = -1; const XC = 3.7;
const planos = x => [
  [0, [[0, [1.5, 4.7, 4.3, -1.75, 4.45, .35, 42]], [P.patio, [1.1, 4.65, 4.0, -1.85, 4.45, .35, 40]]]],
  [P.patio, [[P.patio, [-11, 13.5, 15, 1, 5, -8, 62]], [P.garoto, [-8, 9.5, 14.5, .6, 5, -8, 58]]]],
  [P.garoto, [[P.garoto, [-.6, 2.2, 6.6, -2.65, 3.5, 0, 50]], [P.espada, [-.9, 2.6, 5.7, -2.65, 3.6, 0, 48]]]],
  [P.espada, [[P.espada, [-.3, 1.9, 4.5, -1.3, 1.75, 1.6, 40]], [P.espada + .9, [-.4, 2.3, 4.6, -1.7, 2.2, 1.4, 40]], [P.riso, [-.5, 3.9, 4.7, -2.5, 4.4, .3, 40]]]],
  [P.riso, [[P.riso, [-3, 5.7, -7.6, -16, 6.0, -16.5, 50]], [I[1] - .15, [-3.4, 5.7, -8.6, -9.6, 6.0, -20, 50]]]],
  [I[1] - .15, [[I[1] - .15, soma(deFrente(AM, 6.9, 5.2, -1.5, 4.0, 50), 0, 0, 0, -.35, 0, 0)], [I[2] - .1, soma(deFrente(AM, 6.3, 5.1, -1.3, 4.0, 49), 0, 0, 0, -.35, 0, 0)]]],
  [I[2] - .1, [[I[2] - .1, deFrente(JU, 6.4, 4.6, 1.0, 4.1, 40)], [P.postura, deFrente(JU, 5.8, 4.6, .9, 4.15, 38)]]],
  [P.postura, [[P.postura, [.4, 3.3, 6.2, -2.55, 3.9, .1, 46]], [P.nervoso, [0, 3.8, 5.3, -2.55, 4.3, .1, 42]]]],
  [P.nervoso, [[P.nervoso, deFrente(JU, 5.4, 4.7, -1.2, 4.35, 36)], [P.nervoso + 1.25, deFrente(JU, 5.2, 4.7, -1.1, 4.35, 35)]]],
  [P.nervoso + 1.25, [[P.nervoso + 1.25, deFrente(LY, 6.6, 4.3, 1.9, 3.9, 42)], [I[3] - .15, deFrente(LY, 5.9, 4.3, 1.7, 4, 40)]]],
  [I[3] - .15, [[I[3] - .15, [-5.3, 5.35, 4.7, 3.7, 4.3, .75, 50]], [P.minha, [-4.5, 5.15, 4.3, 3.9, 4.4, .8, 47]]]],
  [P.minha, [[P.minha, [.1, 3.6, 4.2, 4.3, 4.95, 1.15, 54]], [I[4] - .1, [.5, 3.7, 3.9, 4.3, 4.95, 1.15, 51]]]],
  [I[4] - .1, [[I[4] - .1, [.75, 4.05, 4.0, -2.35, 4.15, .3, 48]], [A - .42, [.35, 4.25, 3.5, -2.4, 4.4, .25, 42]]]],
  [A - .42, [[A - .42, [-6.9, 5.2, 8.6, 1.1, 3.3, 0, 56]], [A, [-6.7, 5.0, 8.6, 1.2, 3.4, 0, 56]], [A + .36, [-5.2, 4.7, 8.6, -.5, 3.7, 0, 56]]]],
  [A + .36, [[A + .36, [-1.6, 4.5, 7.6, -1.75, 4.4, 0, 50]], [A + .78, [-1.7, 4.4, 7.0, -1.9, 4.3, 0, 48]], [A + .98, [-.8, 3.9, 8.8, -.5, 3.6, .3, 52]]]],
  [A + .98, [[A + .98, [-.6, 3.7, 9.4, -.3, 3.5, .5, 52]], [T.ap1, [-.2, 3.4, 9.2, .1, 3.4, .6, 54]], [A + 1.7, [-.1, 3.0, 10.4, .1, 3.5, .4, 57]], [T.abaixa, [-.5, 2.7, 9.6, -.3, 3.4, .4, 55]], [A + 2.5, [.1, 2.8, 10.6, .1, 3.8, .4, 57]], [T.ap2, [.1, 2.9, 9.8, .15, 4.2, .6, 55]]]],
  [T.ap2 + .04, [[T.ap2 + .04, [.1, 4.3, 7.6, .1, 4.5, .6, 48]], [T.solta, [.1, 4.4, 6.9, .1, 4.5, .6, 46]]]],
  [T.solta, [[T.solta, [.3, 3.2, 10.6, .7, 3.9, .4, 58]], [T.desarma, [.8, 3.0, 10.2, 1.0, 3.6, .5, 57]], [T.mate, [1.2, 3.1, 11.2, 1.35, 3.5, .3, 58]], [T.mate + .75, [1.25, 3.2, 10.3, 1.35, 3.6, .3, 56]]]],
  [T.mate + .75, [[T.mate + .75, [XC - 2.6, 4.6, 5.4, XC - .08, 5.12, .1, 24]], [T.mate + 1.35, [XC - 2.6, 4.55, 5.4, XC - .12, 5.05, .1, 25]], [I[5] - .1, [XC - 2.8, 4.3, 6.6, XC - 1, 4.05, .2, 43]]]],
  [I[5] - .1, [[I[5] - .1, [1.0, 2.5, 13, 1.4, 3.0, 0, 61]], [B, [1.1, 3.0, 12.2, 1.4, 3.2, 0, 58]]]],
  [B, [[B, [4.4, 4.5, 8.6, .4, 3.7, 0, 54]], [B + 2.15, [4.0, 4.4, 8.2, .1, 3.7, 0, 54]]]],
  [B + 2.15, [[B + 2.15, [.4, 3.2, -4.4, -1.1, 3.3, -11, 46]], [I[6] - .15, [.2, 3.0, -4.9, -1.1, 3.0, -11, 46]]]],
  [I[6] - .15, [[I[6] - .15, soma(deFrente(JU, 9, 4.7, 2.2, 3.9, 46), 0, 0, 0, .3)], [P.origem, soma(deFrente(JU, 8.2, 4.7, 2.0, 4, 45), 0, 0, 0, .3)]]],
  [P.origem, [[P.origem, deFrente(JU, 5.6, 4.6, .8, 4.3, 36)], [I[7] - .2, deFrente(JU, 5.0, 4.6, .7, 4.4, 35)]]],
  [I[7] - .2, [[I[7] - .2, deFrente(LY, 5.6, 4.3, 1.4, 4.0, 40)], [P.humilhou, deFrente(LY, 5.2, 4.3, 1.2, 4.05, 39)], [I[8] - .75, deFrente(LY, 4.6, 4.3, .9, 4.15, 36)]]],
  [I[8] - .75, [[I[8] - .75, [-.6, 4.4, -5.8, x - .9, 4.4, 0, 40], ], [PASSOU + .25, [-.7, 4.4, -5.2, x - .9, 4.45, 0, 38]]], { sol: [6, 17, -14] }],
  [PASSOU + .25, [[PASSOU + .25, [.6, 4.4, -5.6, -1.1, 4.3, -11, 38]], [I[9] - .15, [.5, 4.4, -6.0, -1.1, 4.35, -11, 37]]]],
  [I[9] - .15, [[I[9] - .15, [2.6, 31.2, -38.6, 0, 31.3, -48.2, 42]], [P.sabia, [1.9, 31.4, -40.2, 0, 31.4, -48.2, 40]]], { foco: [0, 27, -48] }],
  [P.sabia, [[P.sabia, [1.55, 33.9, -49.9, -4.6, 1, -8, 54]], [P.todo, [1.5, 33.8, -49.85, -4.2, 1, -9, 51]]], { foco: [0, 0, -4] }],
  [P.todo, [[P.todo, [LY.x + 3.0, 8.9, LY.z - 2.2, 1.6, 3.0, -9.6, 46]], [P.ia, [LY.x + 3.0, 8.7, LY.z - 2.2, 1.5, 3.0, -11, 44]]], { foco: [3, 0, -12] }],
  [P.ia, [[P.ia, [.6, 3.7, -18.4, 0, 4.0, -10.6, 44]], [FIM, [.5, 3.9, -18.6, 0, 4.2, -12.6, 40]], [DUR, [.5, 3.95, -18.6, 0, 4.25, -13, 39]]], { sol: [8, 17, -14], foco: [0, 0, -11] }],
];

// ================================================================ palco e elenco
const lista = planos(xF), F = criarFilme({ falas, I, planos: lista, DUR, tremores: [[T.ap1, .07, 9], [T.ap2, .13, 7], [T.desarma, .11, 7], [T.mate, .03, 10], [CAIP + .4, .02, 9]] }), { scene, tela } = F;
const arena = criarArena(scene, { vagas: [[206, 13.5], [150, 9]] });
const kael = criarKael(), cedric = criarCedric(), julian = criarJulian(), amigo = criarAmigo(), aluno = criarAluno({ hair: ['bob', '#8a2f2a'], skin: '#f5c79f' }), lyra = criarLyra(), mestre = criarInstrutor(), diretor = criarDiretor(), ficha = prancheta(), eK = espadaComum({ gasta: true }), eC = espadaCedric(), eL = espadaComum(), nada = new THREE.Group();
for (const K of [kael, cedric, julian, amigo, aluno, lyra, mestre, diretor]) scene.add(K.root);
lyra.trunk.add(eL); eL.position.set(1.15, .5, -.1); eL.rotation.set(-150 * D, 0, 8 * D);
{ const s = Math.cos(LY.yaw * D), z = -Math.sin(LY.yaw * D), g = new THREE.Group(); g.position.set(Math.sin(150 * D) * 20.25, 2.2, Math.cos(150 * D) * 20.25); g.rotation.y = LY.yaw * D; scene.add(g); add(g, block(8, .3, .4, { r: .1 }), '#8a5a35', 0, 2.55, 0); for (const x of [-3.7, 0, 3.7]) add(g, block(.32, 2.6, .32, { r: .06 }), '#6b4428', x, 1.25, 0); }

// ================================================================ coreografia
const tC0 = trilha([[0, { x: 3.9, yaw: -78, lean: 5, twist: -16, h: [1.15, 3.95, 1.35], d: [.985, .12, -.12], legL: [22, 7, 14], legR: [-18, 7, 8], solto: [-16, 34, 92], cab: [-6, 10, 4] }], [P.patio, { h: [1.17, 4.0, 1.35] }]]);
const tC = trilha([
  [P.patio, { x: 4.6, yaw: -66, lean: -3, h: [.35, 3.0, 1.85], d: [.3, .93, .22], legL: [4, 8, 2], legR: [10, 8, 8], solto: [-16, 34, 92], cab: [-6, 0, 4] }],
  [P.minha - .3, {}], [P.minha + .5, { h: [.45, 3.2, 1.95], d: [.16, .93, .34], cab: [-8, 8, 6], twist: -6 }], [P.minha + 2.4, { h: [.5, 3.3, 1.95], d: [.3, .92, .26], cab: [-3, -4, 3] }], [I[4], { h: [.4, 3.1, 1.9], d: [.35, .92, .2], cab: [-4, 0, 3] }],
  [A - .6, {}], [A - .12, { x: 4.95, lean: 24, yaw: -74, twist: 24, h: [-.35, 3.0, 2.2], d: [-.72, .42, .3], legL: [50, 7, 84], legR: [-12, 7, 60], solto: [50, 20, 40], cab: [-20, 0, 0] }], [A, {}],
  // 1: corte de cima
  [A + .2, { x: 2.35, lean: 24, twist: -6, h: [.2, 4.65, 1.45], d: [-.35, .94, 0], ...AVANCO, solto: [-60, 26, 20] }], [A + .34, { x: 1.5, twist: -32, h: [.62, 4.75, .95], d: [.52, .85, 0], cab: [-14, 0, 0] }], [A + .43, { h: [.85, 4.55, .72], d: [.84, .54, 0] }], [A + .72, { x: 1.44, h: [1.0, 3.95, .62], d: [.97, -.24, 0] }], [A + .84, { lean: 32, h: [.85, 2.95, .8], d: [.6, -.78, 0], cab: [-22, 0, 0] }],
  // 2: corte de baixo para cima
  [A + 1.03, { x: 1.95, lean: 26, twist: 10, h: [.55, 2.62, 1.85], d: [.62, -.62, .2] }], [T.ap1, { x: 2.65, lean: 16, twist: -16, h: [1.1, 2.9, 1.5], d: [.955, -.3, 0], cab: [-10, 0, 0] }], [T.ap1 + .05, {}], [T.ap1 + .15, { x: 2.8, lean: 2, h: [.75, 3.95, 1.8], d: [.45, .88, .14], cab: [-8, 10, 0] }],
  // 3: corte de lado, na altura da cabeca
  [A + 1.62, { x: 2.75, lean: 2, twist: 26, h: [-.35, 4.3, 2.4], d: [-.4, .3, .87], ...GUARDA, solto: [40, 30, 40], cab: [-8, 14, 0] }], [A + 1.74, {}], [A + 1.92, { x: 1.95, lean: 10, twist: -4, h: [.55, 4.72, 2.05], d: [.55, .05, .83], ...AVANCO, solto: [-40, 30, 20] }], [T.abaixa, { h: [.95, 4.74, 1.25], d: [.98, .03, .18], twist: -24 }], [A + 2.12, { h: [.9, 4.7, .6], d: [.72, .02, -.69] }], [A + 2.26, { x: 1.95, twist: -38, h: [.5, 4.4, .45], d: [.1, -.08, -.99], cab: [-6, 20, 0] }],
  // 4: golpe pesado de cima; as laminas travam
  [A + 2.52, { x: 2.8, y: .3, lean: -12, twist: 10, h: [-.35, 4.7, 1.7], d: [-.6, .8, 0], legL: [40, 8, 80], legR: [-20, 8, 70], solto: [-40, 50, 20], cab: [4, 0, 0] }], [A + 2.64, { y: .45 }], [T.ap2, { x: 2.9, y: 0, lean: 16, twist: -18, h: [1.1, 4.4, 1.55], d: [.95, .31, 0], ...AVANCO, cab: [-14, 16, 0] }], [T.ap2 + .05, {}], [T.solta, { x: 2.72, lean: 20 }],
  // empurrado, tenta fechar a guarda; a espada e arrancada da mao
  [T.solta + .16, { x: 3.25, lean: -12, twist: 8, h: [.0, 4.6, 2.05], d: [-.25, .94, .22], ...GUARDA, solto: [40, 50, 24], cab: [-4, 16, 0] }], [T.solta + .42, { x: 3.4, lean: -2, twist: -12, h: [.85, 3.35, 1.65], d: [.72, .69, 0], solto: [20, 30, 30] }], [T.desarma, {}], [T.desarma + .08, { h: [.9, 2.75, 1.75], d: [.75, -.6, .1], lean: 8 }], [T.desarma + .3, { x: 3.5, h: [.35, 2.75, 2.0], lean: 2, cab: [10, 10, 0] }],
  [T.mate, { x: XC, yaw: -86, lean: -9, twist: 0, h: [.45, 3.55, 2.15], legL: [16, 9, 10], legR: [-20, 9, 8], solto: [40, 34, 60], cab: [-9, 30, 0] }], [T.mate + .5, {}], [T.mate + 2.2, { h: [.1, 2.9, 2.2], solto: [6, 24, 30], cab: [-9, 18, 0] }],
]);
const parado = { x: -2.6, yaw: 66, h: [0, 2.62, 1.85], d: [.82, -.5, .28], legL: [12, 7, 6], legR: [-12, 7, 6], solto: [4, 10, 14], cab: [2, 0, 0] }; let DF = [1, 0, 0];
const mK = fim => [
  [0, parado], [I[4], {}], [I[4] + 1.4, { cab: [-2, 4, 0] }], [A + .1, { ...GUARDA, yaw: 72, x: -2.5, h: [.15, 2.65, 1.85], d: [.85, -.45, .2], cab: [0, 0, 0] }], [A + .34, { x: -2.42, lean: -7 }], [A + .56, { lean: -25, twist: -8, legL: [34, 7, 26], legR: [-30, 7, 34], solto: [-46, 30, 20], cab: [-2, 0, 0], h: [-.55, 2.6, 1.9], d: [.88, -.4, .2] }], [A + .76, { lean: -23 }],
  [A + 1.0, { lean: -2, twist: 4, h: [.75, 3.2, 1.6], d: [.8, -.5, .1], ...GUARDA }], [T.ap1, { x: -2.4, lean: 5, twist: 10, h: [1.0, 3.5, 1.35], d: [.655, -.75, .06] }], [T.ap1 + .05, {}], [T.ap1 + .15, { x: -2.45, h: [.95, 3.75, 1.4], d: [.6, .8, 0], cab: [-6, -10, 0] }],
  [A + 1.66, { x: -2.5, lean: 6, h: [.3, 3.0, 1.8], d: [.88, .1, .25], cab: [-8, -12, 0] }], [A + 1.76, {}], [A + 1.92, { x: -2.5, lean: 40, twist: -8, h: [-.05, 1.95, 2.1], d: [.93, .06, .3], legL: [80, 8, 134], legR: [-24, 8, 112], solto: [30, 30, 40], cab: [-22, -14, 0] }], [A + 2.14, {}],
  [A + 2.5, { x: -2.5, lean: 14, twist: -18, h: [.1, 2.6, 2.0], d: [.8, -.2, .3], legL: [44, 7, 64], legR: [-14, 7, 44], cab: [-14, -10, 0] }], [T.ap2, { x: -2.38, lean: 14, twist: 20, h: [1.1, 3.6, 1.55], d: [.68, .733, 0], ...AVANCO, solto: [-50, 24, 20], cab: [-16, -34, 0] }], [T.ap2 + .05, {}], [T.solta, { x: -2.56, lean: 18 }],
  [T.solta + .14, { x: -2.0, lean: 14, h: [1.15, 4.15, 1.5], d: [.5, .86, 0] }], [T.solta + .42, { x: -1.85, lean: -4, twist: -10, h: [.3, 4.7, 1.65], d: [-.3, .95, 0], ...GUARDA, solto: [30, 26, 40], cab: [-6, -10, 0] }], [T.solta + .5, {}], [T.desarma, { x: -1.57, lean: 16, twist: 22, h: [1.1, 3.53, 1.6], d: [.93, .36, 0], ...AVANCO, solto: [-40, 24, 20], cab: [-14, -30, 0] }], [T.desarma + .1, { h: [1.0, 2.8, 1.6], d: [.82, -.56, 0], lean: 20 }],
  [T.desarma + .3, { x: -1.6, yaw: 80, lean: 6, twist: -18, h: [-.1, 2.85, 1.75], d: [.97, .1, .06], legL: [44, 7, 60], legR: [-18, 7, 24], solto: [20, 20, 40], cab: [-8, -20, 0] }], [T.desarma + .4, {}], [T.mate, { x: fim, lean: 10, twist: 24, yaw: 84, h: [1.12, 3.4, 1.05], d: DF, legL: [38, 7, 34], legR: [-34, 7, 10], solto: [-30, 18, 18], cab: [-8, -46, 0] }], [DUR + 9, {}]];
const FICA = B;   // ate aqui vale a luta; depois, gestos
const medo = t => .02 * smooth(T.mate, T.mate + .3, t), poeC = t => t < P.patio ? lutar(cedric, eC, tC0, -1, t) : lutar(cedric, t < T.desarma + .05 ? eC : nada, tC, -1, t, medo(t));
const garganta = t => { poeC(t); return cedric.neck.getWorldPosition(V()).add(V(-.6, 0, .1)); }, G = garganta(T.mate + .5).add(V(-.07, 0, 0));
for (let i = 0; i < 12; i++) { lutar(kael, eK, trilha(mK(xF)), 1, T.mate + .5); const m = eK.getWorldPosition(V()), v = G.clone().sub(m); DF = v.clone().normalize().toArray(); xF += v.x - Math.sqrt(PONTA ** 2 - v.y ** 2 - v.z ** 2); }
const tK = trilha(mK(xF)), poeK = t => lutar(kael, eK, tK, 1, t); lista.splice(0, lista.length, ...planos(xF));

// a espada do Cedric sai da mao e vai para o chao, entre os dois e a camera
poeC(T.desarma + .049); const largou = pegar(eC), queda = cair(eC, scene, { t0: T.desarma + .05, de: largou, para: [1.5, 0, 3.4], giros: 1, vy: 1.5, g: 26, comp: PONTA, base: .14, deitado: deitar(70) }); T.chao = queda.chao;
// a prancheta cai da mao do instrutor
const MESTRE = { x: -1.1, z: -11, yaw: 6 }; pose(mestre, MESTRE); naMao(mestre, 'R', ficha); ficha.position.set(-.35, -.75, .5); ficha.rotation.set(-60 * D, 0, 0);
const segFicha = () => { if (ficha.parent !== mestre.elbowR) mestre.elbowR.add(ficha); ficha.position.set(-.35, -.75, .5); ficha.rotation.set(-60 * D, 0, 0); };
const gM = [[0, t => ({ ...MESTRE, armL: [18, 8, 8], armR: [34, 0, 66], legL: [0, 5, 0], legR: [0, 5, 0], ...respira(t) })], [I[3] - .5, { ...MESTRE, armL: [172, 8, 8], armR: [34, 0, 66], legL: [0, 5, 0], legR: [0, 5, 0], head: [-4, 0, 0] }, .4], [A - .42, { ...MESTRE, armL: [24, 8, 8], armR: [34, 0, 66], legL: [0, 5, 0], legR: [0, 5, 0], lean: 5 }, .22], [B + 2.2, { ...MESTRE, armL: [10, 8, 10], armR: [34, 0, 66], legL: [0, 5, 0], legR: [0, 5, 0], head: [-3, 8, 0] }, .3], [CAIP, { ...MESTRE, armL: [10, 14, 12], armR: [16, 10, 20], legL: [0, 5, 0], legR: [0, 5, 0], lean: -4, head: [-4, 8, 0] }, .3], [PASSOU + .55, t => ({ ...MESTRE, armL: [6, 8, 10], armR: [6, 8, 10], legL: [0, 5, 0], legR: [0, 5, 0], head: [9 * Math.max(0, Math.sin((t - PASSOU - .55) * 7)) * (t < PASSOU + 1.5), 0, 0] }), .25], [P.sabia, t => ({ x: -4.6, z: -9.5, yaw: t < P.ia ? 60 : 85, armL: [6, 8, 10], armR: [6, 8, 10], legL: [0, 5, 0], legR: [0, 5, 0], head: [2, 0, 0] }), .01]];
gesto(mestre, gM, CAIP - .01); segFicha(); const quedaF = cair(ficha, scene, { t0: CAIP, de: pegar(ficha), para: [-.6, 0, -9.7], giros: .75, vy: .4, base: .08, deitado: deitar(24) }); T.prancheta = quedaF.chao;

// ================================================================ depois da luta
const Kx = xF, ANDA = 2.7, passo = 5.2;
const gK = [[B, { x: Kx, yaw: 80, legL: [38, 7, 34], legR: [-34, 7, 10], armL: [88, 10, 6], armR: [-20, 14, 12], head: [-4, -30, 0], lean: 8 }],
  [B + .35, { x: Kx - .15, yaw: 74, legL: [20, 7, 14], legR: [-16, 7, 8], armL: [22, 12, 14], armR: [4, 10, 12], head: [0, -16, 0] }, .75], [B + 1.2, t => ({ x: lerp(Kx - .15, Kx - .9, smooth(B + 1.2, B + 1.75, t)), yaw: 72, legL: [-14 + 16 * smooth(B + 1.2, B + 1.75, t), 6, 8], legR: [12 - 14 * smooth(B + 1.2, B + 1.75, t), 6, 8], armL: [10, 10, 12], armR: [2, 9, 12], head: [0, -10, 0] }), .35],
  [I[8] - .8, t => ({ x: Kx - .9, yaw: lerp(72, 172, smooth(I[8] - .75, I[8] - .1, t)), legL: [4, 6, 4], legR: [-4, 6, 4], armL: [8, 9, 12], armR: [4, 9, 12], head: [-2, lerp(28, 0, smooth(I[8] - .55, I[8] + .1, t)), 5 * smooth(PASSOU + .05, PASSOU + .3, t)], ...respira(t) }), .1],
  [P.sabia - .3, t => { const k = t - P.sabia; return { x: lerp(-1.2, 0, clamp(k / 4)), z: 3 - ANDA * k, yaw: 176, ...andar(k * passo), head: [0, 0, 0] }; }, .01]];
gK.push([P.todo, t => ({ x: .1, z: -7.4 - ANDA * (t - P.todo), yaw: 176, ...andar((t - P.sabia) * passo), head: [0, 0, 0] }), .01], [P.ia, t => { const p = Math.min(t, DUR), k = p - P.ia; return { x: 0, z: -8.9 - k, yaw: 180, ...andar(k * 2.4, .7), head: [-2, 0, 0] }; }, .01]);
const gC = [[B, { x: XC, yaw: -84, lean: -6, legL: [16, 9, 10], legR: [-20, 9, 8], armL: [40, 34, 60], armR: [30, 24, 50], head: [-6, 16, 0] }], [B + .9, t => { const k = smooth(B + .9, B + 2.1, t); return { x: XC + 1.5 * k, yaw: -76, lean: 10, ...{ legL: andar(k * 9).legL, legR: andar(k * 9).legR }, armR: [24, 4, 70], maoL: [.55, 1.0, 1.0], poloL: [-1, -.6, 0], head: [22, 6, 0] }; }, .5]];
const debruca = { ...LY, lean: 12, legL: [6, 5, 4], legR: [-6, 5, 4], armL: [52, 2, 44], armR: [52, 2, 44], head: [-6, 10, 0] };
const gL = [[0, t => ({ ...debruca, head: [-6 + Math.sin(t * .9), 12, 0] })], [I[7] - .2, t => ({ ...debruca, lean: 6, head: [-6, 6, 0] }), .5], [P.humilhou, t => ({ ...debruca, lean: 9, head: [-3, 2, -7] }), .6], [P.sabia, t => { const K = V(.1, 3, -7.4 - ANDA * (t - P.todo)), a = Math.atan2(K.x - LY.x, K.z - LY.z) / D; return { ...debruca, head: [10, clamp(a - LY.yaw, -75, 75), 0] }; }, .01]];
const gJ = [[0, t => ({ ...JU, ...CRUZADOS, legL: [0, 4, 0], legR: [0, 4, 0], ...respira(t), head: [4, 6, 0] })], [I[2] - .1, t => ({ ...JU, ...CRUZADOS, legL: [0, 4, 0], legR: [0, 4, 0], ...respira(t), head: [2, lerp(-24, 8, smooth(I[2] + 1.3, I[2] + 1.8, t)), 2] }), .3], [I[6] - .2, t => ({ ...JU, ...CRUZADOS, legL: [0, 4, 0], legR: [0, 4, 0], ...respira(t), head: [2, lerp(-26, 6, smooth(P.origem, P.origem + .6, t)), 3] }), .3]];
const gA = [[0, t => ({ ...AM, armR: [30, 10, 40], armL: [92 + 4 * Math.sin(t * 9), 8, 4], lean: 6, roll: 2 * Math.sin(t * 9), head: [-4 + 3 * Math.sin(t * 9), t > I[1] - .3 && t < I[2] + 1.6 ? 14 : 0, 0], legL: [0, 4, 0], legR: [0, 4, 0] })], [T.mate, { ...AM, armL: [10, 12, 10], armR: [10, 12, 10], legL: [0, 4, 0], legR: [0, 4, 0], lean: 10, head: [-6, 6, 0] }, .3]];
const gU = [[0, t => ({ ...AL, maoL: [-.5, 1.6, 1.1], armR: [20, 8, 20], lean: 6 + 3 * Math.sin(t * 10), legL: [0, 4, 0], legR: [0, 4, 0], head: [6, -10, 4] })], [T.mate, { ...AL, maoL: [-.35, 1.9, 1.15], maoR: [.35, 1.9, 1.15], legL: [0, 4, 0], legR: [0, 4, 0], lean: 4 }, .3]];
const gD = [[0, t => ({ ...SAC, maoL: [-.7, 1.05, 1.15], maoR: [.7, 1.05, 1.15], legL: [0, 5, 0], legR: [0, 5, 0], ...respira(t), head: [10, 0, 0] })], [P.sabia, { ...SAC, z: -47.6, maoL: [-.7, 1.05, 1.15], maoR: [.7, 1.05, 1.15], legL: [0, 5, 0], legR: [0, 5, 0], head: [22, 0, 0] }, .01]];

// ================================================================ efeitos da luta
const rC = rastro(scene, [.07, .3, .85]), rK = rastro(scene, [.5, .47, .4]), meio = t => { poeK(t); poeC(t); return distLaminas(eK, eC)[3].toArray(); }, c1 = meio(T.ap1), c2 = meio(T.ap2), c3 = meio(T.desarma); poeC(A + .85); const cS = ponto(eC, 1), fAzul = [.7, 1.7, 3.2], fOuro = [3, 1.9, .7];
const chispa = faiscas(scene, [[cS.x, .1, cS.z, A + .85, 16, .6, fAzul], [...c1, T.ap1, 34, .95, fOuro], [...c1, T.ap1, 20, .95, fAzul], [...c2, T.ap2, 44, 1.1, fOuro], [...c2, T.ap2, 26, 1.1, fAzul], [...c2, T.ap2 + .16, 14, .6, fOuro], [...c2, T.ap2 + .28, 14, .6, fOuro], [...c3, T.desarma, 44, 1.1, fOuro], [...c3, T.desarma, 26, 1.1, fAzul], [1.5, .15, 3.4, T.chao, 14, .5, fAzul]]);
const raios = Array.from({ length: 16 }, () => { const m = new THREE.Mesh(new THREE.BoxGeometry(.03, 1, .03), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.2, 2.3, 3.6), fog: false })); scene.add(m); return m; });
const riscos = Array.from({ length: 9 }, (_, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(1, .035 + .02 * (i % 3), .035), new THREE.MeshBasicMaterial({ color: new THREE.Color(.5, 1.3, 2.8), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); scene.add(m); return m; });
const ACENDE = .38, entre = (t, a, b, d = .07) => smooth(a - d, a, t) * (1 - smooth(b, b + d * 1.5, t));

window.renderAt = t => {
  t = Math.min(t, DUR); const luta = t < FICA;
  const naTela = t > A - .5 && t < T.mate + .3, fC = naTela ? Math.max(entre(t, A, A + .9), entre(t, A + 1.1, A + 1.32), entre(t, A + 1.8, A + 2.24), entre(t, A + 2.7, T.ap2 + .05), entre(t, T.solta, T.solta + .14)) : 0, fK = naTela ? .6 * Math.max(entre(t, T.ap1, T.ap1 + .2), entre(t, T.ap2 - .14, T.ap2), entre(t, T.solta + .55, T.desarma + .12), entre(t, T.mate - .26, T.mate)) : 0;
  const lento = t > A + .43 && t < A + .82 ? 1 / 45 : 1 / 100; rC(fC, i => { poeC(t - i * lento); return [ponto(eC, .3), ponto(eC, 1)]; }); rK(fK, i => { poeK(t - i / 100); return [ponto(eK, .45), ponto(eK, 1)]; });
  if (luta) { poeK(t); poeC(t); } else { gesto(kael, gK, t); segura(kael, 'L', eK, lerp(176, 128, smooth(B + .35, B + 1.1, t))); gesto(cedric, gC, t); }
  gesto(mestre, gM, t); if (!quedaF.poe(t)) segFicha(); gesto(julian, gJ, t); gesto(amigo, gA, t); gesto(aluno, gU, t); gesto(lyra, gL, t); gesto(diretor, gD, t);
  queda.poe(t);
  // rostos
  if (t < A - .5) F.rosto(kael, t, 'kael', 'calmo', 1.2); else if (t < B) setFace(kael, entre(t, T.ap1 - .05, T.ap1 + .25) + entre(t, T.ap2 - .1, T.solta + .1) + entre(t, T.desarma - .15, T.desarma + .12) > .5 ? 'forca' : 'firme'); else F.rosto(kael, t, 'kael', 'calmo', .4);
  if (t < P.patio) setFace(cedric, 'arrog'); else if (t < A - .5) F.rosto(cedric, t, 'cedric', 'arrog'); else setFace(cedric, t < T.ap1 ? 'ataque' : t < A + 1.6 ? 'bravo' : t < T.solta ? 'ataque2' : t < T.mate + .5 ? 'susto' : t < B + .9 ? 'pavor' : 'vergonha');
  F.rosto(julian, t, 'julian', t > T.mate ? 'sereno' : 'atento', .7); if (t > T.mate) setFace(amigo, t < I[6] + 3 ? 'queixo' : 'surpresa'); else F.rosto(amigo, t, 'amigo', 'zomba'); setFace(aluno, t > T.mate ? 'susto' : 'riso');
  if (F.falando(7, t) || t < T.mate) F.rosto(lyra, t, 'lyra', t < P.humilhou ? 'atento' : 'impressionada', 2); else setFace(lyra, t < I[7] ? 'surpresa' : t % 3.3 < .12 ? 'impressionadaP' : 'impressionada');
  F.rosto(diretor, t, 'diretor', 'sabio', 1); setFace(mestre, t > CAIP - .12 && t < PASSOU + .5 ? 'surpresa' : (t % 3.7) < .12 ? 'serioP' : 'serio');
  // espada do Cedric: acende no comeco, apaga no chao
  const brilho = smooth(ACENDE, ACENDE + .12, t) * (t < ACENDE + .4 ? .5 + .5 * (Math.sin(t * 95) > -.3) : 1) * (1 + .12 * Math.sin(t * 31) * Math.sin(t * 17)) * (1 + .7 * Math.exp(-Math.min(...[ACENDE + .1, T.ap1, T.ap2, T.desarma].map(q => Math.abs(t - q))) * 9)) * (1 - .85 * smooth(T.chao, T.chao + 1.2, t)); eC.userData.estado({ brilho }); eC.updateWorldMatrix(true, true);
  const qd = Math.floor(t * 15), r = rng(qd * 97 + 5), ativo = clamp(brilho * .8), forte = t < P.patio || (t > A - .6 && t < T.desarma) ? 1 : .5; raios.forEach(m => { m.visible = r() < ativo * forte; const f = r(), a = ponto(eC, f).add(V((r() - .5) * .5, (r() - .5) * .3, (r() - .5) * .5)), b = ponto(eC, clamp(f + (r() - .4) * .22)).add(V((r() - .5) * .9, (r() - .5) * .5, (r() - .5) * .7)); m.position.copy(a).lerp(b, .5); m.scale.set(1, a.distanceTo(b), 1); m.quaternion.setFromUnitVectors(V(0, 1, 0), b.sub(a).normalize()); });
  riscos.forEach((m, i) => { const k = t - A - .02, x0 = tC(Math.min(t, A + .3)).x, v = k > 0 ? Math.max(0, 1 - Math.max(0, k - .2) / .35) : 0; m.visible = v > .01; const L = Math.max(.1, 5.1 - x0) * (1 - .35 * (i % 4) / 4); m.scale.x = L; m.position.set(x0 + L / 2 + .3, 1.0 + i * .5, -.7 + (i * 37 % 10) / 5); m.material.opacity = v * .8; });
  cedric.vento(t, clamp(.1 + .05 * Math.sin(t * 1.3) + .85 * entre(t, A + .1, A + .5, .12) + .5 * entre(t, A + 1.9, A + 2.2, .15) + .5 * entre(t, T.solta + .1, T.solta + .4, .15))); diretor.vento(t, .16 + .05 * Math.sin(t * 1.1));
  arena(t, { riso: t > B ? 0 : 1 - smooth(T.ap2, T.desarma, t), choque: t > T.mate + .12 && t < I[9] }); chispa(t);
  F.filmar(t);
  F.velocidade(.55 * entre(t, A + .06, A + .24, .06), Math.floor(t * 24), '200,230,255'); F.velocidade(.4 * entre(t, T.mate - .16, T.mate, .05), Math.floor(t * 24));
  // titulo sobre o patio
  const kt = entre(t, P.patio + .5, P.garoto - .35, .3); F.texto('ACADEMIA DE VALEN', 300, 92, '#ffd23f', kt); F.texto('EPISÓDIO 1: A ESPADA VELHA', 400, 50, '#ffffff', kt, 2);
  F.legenda(t); F.cartao(t, FIM, 'FOI SORTE', 'EPISÓDIO 2');
};

// ================================================================ sons, musica e conferencia
const sons = [[ACENDE, 'raio_curto', .22], [ACENDE + .1, 'raio_curto', .5], [.2, 'passo', .3], [P.espada + .1, 'raspada', .25], [I[3] - .1, 'zumbido'], [P.minha + .2, 'raio_curto', .14], [A - .45, 'raio_curto', .4],
  [A - .02, 'corte_final', .55], [A + .02, 'passo', .5], [A + .1, 'passo', .5], [A + .3, 'vento3', .85], [A + .84, 'lamina2', .28], [A + 1.08, 'vento1', .5], [T.ap1, 'aparada1', .85], [T.ap1, 'soco1', .35], [T.ap1 + .1, 'vento2', .4], [A + 1.85, 'vento3', .95], [A + 1.9, 'passo', .4], [A + 2.6, 'passo', .5], [T.ap2 - .18, 'vento3', .7], [T.ap2, 'lamina3', .75], [T.ap2, 'aparada2', .6], [T.ap2, 'soco3', .6], [T.ap2 + .08, 'raspada', .5], [T.solta, 'raspada', .35], [T.solta + .1, 'vento1', .5], [T.solta + .16, 'passo', .5], [T.desarma - .16, 'vento3', .8], [T.desarma, 'lamina1', .85], [T.desarma, 'aparada1', .7], [T.desarma, 'soco3', .6], [T.desarma + .15, 'vento2', .5], [T.chao, 'tilinta', .8], [T.chao + .05, 'apaga', .4], [T.mate - .22, 'vento2', .8], [T.mate - .06, 'passo', .7], [T.mate - .03, 'corte_final', .28],
  [T.mate + .5, 'vento_patio'], [B + 1.25, 'passo', .4], [B + 1.7, 'passo', .4], [T.prancheta, 'madeira', .55], [P.sabia, 'vento_patio', .1], ...Array.from({ length: 12 }, (_, i) => [P.todo + .2 + i * .62, 'passo', .28]).filter(s => s[0] < FIM + .6), [FIM + .05, 'tambor', .7]];
window.EVENTOS = { duracao: DUR, A, falas: I, ...T, P, B, FIM, sons, plateia: [[0, .5], [P.patio, .62], [I[1] - .3, .5], [I[2], .3], [I[3], .35], [A - .5, .6], [T.ap2, .5], [T.desarma, 0]], musica: [[0, 'abertura'], [I[1] - .2, 'calma'], [A - .5, 'luta'], [T.mate, 'silencio'], [I[5] - .3, 'emocao'], [I[9] - .5, 'final']] };
window.CHECAR = () => { const o = { DUR, A, T, I, P, B, FIM, xF }, alc = {}; let g = [9], g2 = [9], chao = 9; const cab = (K, e, t, m) => { K.head.updateWorldMatrix(true, false); const inv = K.head.matrixWorld.clone().invert(); for (let i = 0; i <= 40; i++) { const l = ponto(e, i / 40).applyMatrix4(inv), d = Math.max(Math.hypot(l.x, l.z) - .76, Math.abs(l.y) - .63); if (d < m[0]) m.splice(0, 9, +d.toFixed(3), +(t - A).toFixed(2)); } };
  for (let t = A - .1; t < T.mate + 1; t += 1 / 90) { poeC(t); poeK(t); for (const [n, K] of [['C', cedric], ['K', kael]]) { const k = n + Math.floor((t - A) * 2) / 2; if (K.falta > (alc[k] ?? .15)) alc[k] = +K.falta.toFixed(2); } chao = Math.min(chao, ponto(eK, 1).y, t < T.desarma ? ponto(eC, 1).y : 9); cab(cedric, eK, t, g2); if (t < T.desarma) cab(kael, eC, t, g); }
  for (const k of ['ap1', 'ap2', 'desarma']) { poeK(T[k]); poeC(T[k]); const [d, a, b, c] = distLaminas(eK, eC); o['contato ' + k] = [d, a, b, ...c.toArray()].map(v => +v.toFixed(2)); } o.alcance = alc; o.laminaCnaCabecaK = g; o.laminaKnaCabecaC = g2; o.chao = +chao.toFixed(2); { const G2 = garganta(T.mate + 1); poeK(T.mate + 1); o.garganta = +G2.distanceTo(ponto(eK, 1)).toFixed(3); } return o; };
window.renderAt(0); window.ready = true;
