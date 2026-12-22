// [CLAUDE-CODE-AUDIT]
// ID                 : 20261222-164508-472f
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Elenco da Academia de Valen
// Assunto            : Personagens usados nos episodios
// Origem             : solicitacao do usuario
// Motivo             : Os dois episodios precisam dos mesmos personagens
// Criado em          : 2026-12-22 16:45:08
// Ultima modificacao : 2026-12-22 16:43:55
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// Elenco da Academia de Valen. Cada funcao devolve o boneco pronto; a aparencia e fixa em todos os episodios.
import * as THREE from 'three';
import { FACES, makeKid, block, ball, add, plastic, hairCap, lerp, clamp } from './boneco.js';
import { CABELOS, forte, magro, roupaSimples, uniforme, armadura, capacete, capa, espadaJulian } from './figurino.js';

// familias de rosto: <nome> parado, <nome>A e <nome>B falando, <nome>P piscando
const familia = (n, f, boca, A = 'fala', B = 'falaG') => Object.assign(FACES, { [n]: { ...f, mouth: boca }, [n + 'A']: { ...f, mouth: A }, [n + 'B']: { ...f, mouth: B, lift: f.lift + 3 }, [n + 'P']: { ...f, eyes: 'closed', lid: 0, mouth: boca } });
familia('calmo', { eyes: 'dot', lid: .2, brow: 7, lift: -10 }, 'line'); familia('arrog', { eyes: 'dot', lid: .3, brow: 6, lift: -2, arco: 20 }, 'canto', 'cantoA', 'cantoB');
familia('sereno', { eyes: 'dot', lid: .12, brow: -4, lift: 0 }, 'smile'); familia('atento', { eyes: 'dot', lid: .14, brow: 12, lift: -8 }, 'line'); familia('zomba', { eyes: 'happy', brow: -4, lift: 8 }, 'smile', 'cantoA', 'laugh'); familia('impressionada', { eyes: 'dot', brow: -6, lift: 12, arco: 8 }, 'canto', 'cantoA', 'falaG'); familia('bravo', { eyes: 'dot', lid: .18, brow: 22, lift: -14 }, 'line', 'fala', 'yell'); familia('sabio', { eyes: 'dot', lid: .28, brow: -6, lift: 2 }, 'smile'); familia('serio', { eyes: 'dot', lid: .2, brow: 14, lift: -10 }, 'line');
Object.assign(FACES, {
  firme: { eyes: 'dot', lid: .16, brow: 18, lift: -15, mouth: 'line' }, forca: { eyes: 'dot', lid: .12, brow: 24, lift: -16, mouth: 'teeth' }, ataque: { eyes: 'dot', lid: .1, brow: 22, lift: -10, mouth: 'grin' }, ataque2: { eyes: 'dot', brow: 24, lift: -12, mouth: 'yell' }, susto: { eyes: 'wide', brow: -10, lift: 20, mouth: 'o' },
  pavor: { eyes: 'wide', brow: -22, lift: 24, mouth: 'wavy', suor: true }, pavor2: { eyes: 'wide', brow: -24, lift: 27, mouth: 'o', suor: true }, vergonha: { eyes: 'dot', lid: .3, brow: -16, lift: 2, mouth: 'wavy', look: [-14, 16], suor: true }, queixo: { eyes: 'wide', brow: -20, lift: 26, mouth: 'YELL' }, surpresa: { eyes: 'wide', brow: -10, lift: 22, mouth: 'line' },
});

export const criarKael = () => { const K = makeKid({ skin: '#eebb91', shirt: '#e6d8b8', collar: '#cbb88f', pants: '#5d4a38', shoes: '#4b3323', sole: '#2f2118', face: { iris: '#25b35a', brow: '#3b2414' } }); CABELOS.medio(K, '#4a2d1b'); forte(K); roupaSimples(K); return K; };
export const criarCedric = () => { const K = makeKid({ skin: '#f7d2b4', shirt: '#f3f0ea', collar: '#e8bd4a', pants: '#25356e', shoes: '#1d2036', sole: '#e8bd4a', face: { iris: '#5b7fd6', brow: '#1d1a26' } }); CABELOS.alinhado(K, '#211d2e'); magro(K); uniforme(K, { cor: '#f3f0ea', nobre: true }); K.vento = capa(K); return K; };
export const criarJulian = () => { const K = makeKid({ skin: '#f6cfab', shirt: '#25356e', collar: '#e8bd4a', pants: '#2b2f45', shoes: '#1d2036', sole: '#c9a24a', face: { iris: '#d08a2a', brow: '#a8803a' } }); CABELOS.cortado(K, '#ecce82'); uniforme(K, { cor: '#25356e' }); K.espada = espadaJulian(K); return K; };
export const criarAmigo = () => { const K = makeKid({ skin: '#e3ad80', shirt: '#25356e', collar: '#e8bd4a', pants: '#2b2f45', shoes: '#1d2036', hair: ['curly', '#6a3d22'], face: { iris: '#7a5230', brow: '#4a2a18', freckles: true } }); uniforme(K); return K; };
export const criarLyra = () => { const K = makeKid({ skin: '#f2c49c', shirt: '#2f7d78', collar: '#e9dcc0', pants: '#4a3a34', shoes: '#5a3b28', sole: '#33231a', face: { iris: '#8a5fd6', brow: '#5e231f' } }); CABELOS.preso(K, '#8a322b'); magro(K); roupaSimples(K, { colete: '#3f4a5e', cinto: '#7a5230', faixa: '#5a6b7a' }); K.root.scale.setScalar(.95); return K; };
export const criarInstrutor = () => { const K = makeKid({ skin: '#d9a57c', shirt: '#4a2230', pants: '#2c2a33', shoes: '#26222b', sole: '#19161c', hair: ['short', '#a7a9b0'], face: { brow: '#7d8088', iris: '#6b7480' } }); uniforme(K, { cor: '#4a2230' }); return K; };
export const criarDiretor = () => { const K = makeKid({ skin: '#eec29c', shirt: '#4b2a78', collar: '#e8bd4a', pants: '#3a2260', shoes: '#2a1a40', sole: '#e8bd4a', hair: ['long', '#e9e9ee'], skirt: '#4b2a78', face: { brow: '#d8d8de', iris: '#4a86c9' } }); K.legL.children[0].material = K.legR.children[0].material = plastic('#3a2260'); uniforme(K, { cor: '#4b2a78' }); K.vento = capa(K, { cor: '#2f1a52', comp: 3.4 });
  const b = plastic('#f1f1f5', { rough: .8 }); add(K.head, block(1.02, .62, .3, { r: .14, prof: [[0, -.5], [1, 0]] }), b, 0, -.86, .72, -6); for (const s of [-1, 1]) { add(K.head, block(.4, .16, .16, { r: .07 }), b, s * .2, -.24, .8, 0, s * 14, s * -16); add(K.head, block(.2, .7, .4, { r: .08 }), b, s * .7, -.34, .36); } return K; };
// aluno generico: varia a cor do uniforme e o cabelo
export const criarAluno = ({ cor = '#25356e', skin = '#e0a878', hair = ['short', '#3a2a20'], iris = '#5a4634' } = {}) => { const K = makeKid({ skin, shirt: cor, collar: '#e8bd4a', pants: '#2b2f45', shoes: '#1d2036', hair, face: { iris } }); uniforme(K, { cor }); return K; };
export const criarGuarda = () => { const K = makeKid({ skin: '#e0a878', shirt: '#5a2230', pants: '#3b3f4a', shoes: '#6d747c', sole: '#4a4f55' }); armadura(K); capacete(K); return K; };

export function prancheta() { const g = new THREE.Group(); add(g, block(.95, 1.25, .08, { r: .03 }), '#8a5a35'); add(g, block(.8, 1.05, .03, { r: .01 }), '#fbf7ea', 0, -.03, .05); for (let i = 0; i < 5; i++) add(g, block(.56 - (i % 2) * .14, .04, .01, { r: .004 }), '#8a8f99', -.04, .3 - i * .16, .075); add(g, block(.34, .14, .12, { r: .03 }), '#b9b1a4', 0, .56, .03); return g; }

// cabelos do elenco
Object.assign(CABELOS, {
  // claro, bem cortado, repartido de lado (Julian)
  cortado: (K, cor) => { const m = plastic(cor, { rough: .5 }); add(K.head, hairCap('cortado', (a, s) => a < 56 ? .34 + .1 * Math.sin(s * .05 + .9) : lerp(.28, -.3, clamp((a - 56) / 50)), { out: .09, dome: .44, lump: (th, s) => .03 * Math.sin(th * 5 + 1) * (1 - s) }), m); for (const [x, r] of [[-.42, 26], [-.06, 16], [.3, 6]]) add(K.head, block(.44, .24, .3, { r: .11 }), m, x, .5, .68, -20, 0, r); },
  // preso atras, pratico, com franja (Lyra)
  preso: (K, cor) => { const m = plastic(cor, { rough: .55 }); add(K.head, hairCap('preso', a => a < 50 ? .36 + .05 * Math.sin(a * .3) : lerp(.3, -.34, clamp((a - 50) / 46)), { out: .09, dome: .38 }), m); add(K.head, block(.4, 1.35, .36, { r: .17, prof: [[0, -.2], [.6, .14], [1, 0]] }), m, 0, -.02, -1.06, -16); add(K.head, block(.34, .16, .34, { r: .07 }), '#e8bd4a', 0, .56, -.88, -16); for (const s of [-1, 1]) add(K.head, block(.17, .82, .2, { r: .08, prof: [[0, -.08], [1, 0]] }), m, s * .76, .02, .38, 0, 0, s * 4); add(K.head, block(.5, .3, .2, { r: .09 }), m, -.22, .42, .77, -14, -14, 14); },
});
