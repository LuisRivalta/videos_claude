// [CLAUDE-CODE-AUDIT]
// ID                 : 20261222-164510-0282
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Figurino e espadas
// Assunto            : Espadas, roupas e armaduras genericas e a espada especial do Cedric
// Origem             : solicitacao do usuario
// Motivo             : Espada do Julian nas costas
// Criado em          : 2026-12-22 16:10:50
// Ultima modificacao : 2026-12-22 16:45:10
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// Guarda-roupa da Academia de Valen. Genericos (99%): espadaComum, roupaSimples, uniforme, armadura.
// Especiais (1%): espadaCedric. Toda espada nasce com a mao na origem e a lamina subindo no eixo y local.
import * as THREE from 'three';
import { D, lerp, clamp, rng, once, shaded, block, ball, tube, plastic, glowing, add, group, paint, hairCap, HAIR } from './boneco.js';

export const LAMINA = { base: .38, comp: 3.0, larg: .17 }, PONTA = LAMINA.base + LAMINA.comp;
const metal = (cor, o = {}) => once('metal' + cor + JSON.stringify(o), () => new THREE.MeshStandardMaterial({ color: cor, metalness: .45, roughness: .32, envMapIntensity: 2.2, flatShading: true, ...o }));

// lamina em losango entre y0 e y1 (fracoes do comprimento). dente(u) desloca o corte; mossa(v) come o fio
function lamina(L, w, e, { y0 = 0, y1 = 1, dente = null, mossa = () => 0, linhas = 26 } = {}) {
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= linhas; i++) {
    const v = lerp(y0, y1, i / linhas), afina = v > .86 ? 1 - ((v - .86) / .14) ** 1.5 : 1 - .12 * v;
    [[-1, 0], [0, 1], [1, 0], [0, -1]].forEach(([x, z], k) => {
      const corta = dente && ((i === linhas && y1 < 1) || (i === 0 && y0 > 0)) ? dente(k) : 0;
      pos.push(x * w * Math.max(.02, afina - (x ? mossa(v, x) : 0)), v * L + corta, z * e * Math.max(.05, afina)); uv.push(x * .5 + .5, v);
    });
  }
  for (let i = 0; i < linhas; i++) for (let k = 0; k < 4; k++) { const a = i * 4 + k, b = i * 4 + (k + 1) % 4; idx.push(a, b, a + 4, b, b + 4, a + 4); }
  const n = linhas * 4; idx.push(0, 2, 1, 0, 3, 2, n, n + 1, n + 2, n, n + 2, n + 3);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); return g;
}
function cabo(g, { guarda, punho, pomo, larg = 1.15 }) {
  add(g, tube(.085, .72, { seg: 10 }), plastic(punho, { rough: .9 }), 0, -.02, 0); for (let i = 0; i < 5; i++) add(g, tube(.1, .05, { seg: 10 }), plastic(punho, { rough: .7 }), 0, -.28 + i * .13, 0, 8);
  add(g, block(larg, .15, .24, { r: .05 }), metal(guarda), 0, LAMINA.base - .05, 0); add(g, ball(.14), metal(pomo || guarda), 0, -.44, 0);
}

// ------------------------------------------------ espada comum: { gasta: true } e a de aco velha do Kael
export function espadaComum({ gasta = false } = {}) {
  const g = group(null), r = rng(5), falhas = Array.from({ length: 9 }, () => [r() * .8 + .08, r() < .5 ? -1 : 1, .12 + r() * .24]);
  const tx = once('txGasta', () => paint(64, 1024, (c, w, h) => {
    const q = rng(11); c.fillStyle = '#9b9c98'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 150; i++) { const x = q() * w, y = q() * h, s = 4 + q() * 22; c.fillStyle = `rgba(${q() < .5 ? '116,72,40' : '74,70,66'},${.10 + q() * .25})`; c.beginPath(); c.ellipse(x, y, s * .5, s, q(), 0, 7); c.fill(); }
    for (let i = 0; i < 70; i++) { c.strokeStyle = q() < .6 ? 'rgba(232,232,225,.6)' : 'rgba(45,40,38,.5)'; c.lineWidth = 1 + q() * 1.4; const x = q() * w, y = q() * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + q() * 44 - 22, y + q() * 60 - 30); c.stroke(); }
  }));
  const mat = gasta ? once('acoGasto', () => new THREE.MeshStandardMaterial({ map: tx, metalness: .3, roughness: .5, envMapIntensity: 1.6, flatShading: true })) : metal('#c3ccd4');
  add(g, lamina(LAMINA.comp, LAMINA.larg, .055, gasta ? { linhas: 90, mossa: (v, x) => falhas.reduce((a, [p, s, f]) => a + (s === x ? f * Math.max(0, 1 - Math.abs(v - p) / .017) : 0), 0) } : {}), mat, 0, LAMINA.base, 0);
  cabo(g, gasta ? { guarda: '#6b6258', punho: '#5d4430', pomo: '#5a5048' } : { guarda: '#8e979e', punho: '#4a3326' }); return g;
}

// ------------------------------------------------ ESPECIAL: a espada magica do Cedric. quebra(estado) controla brilho, rachadura e as duas partes
export function espadaCedric() {
  const g = group(null), L = LAMINA.comp, CORTE = .47, dentes = [.1, -.12, .16, .02];
  const mat = new THREE.MeshStandardMaterial({ color: '#a9dcff', emissive: '#1f7bff', emissiveIntensity: 1, metalness: .2, roughness: .18, envMapIntensity: 1.6, flatShading: true });
  const halo = new THREE.MeshBasicMaterial({ color: new THREE.Color(.12, .5, 1.6), transparent: true, opacity: .2, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const runa = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.1, 2.2, 3.2) }), racha = new THREE.MeshBasicMaterial({ color: '#0b1524' });
  const baixo = group(g, 0, LAMINA.base, 0), cima = group(g, 0, LAMINA.base, 0), miolo = group(cima, 0, -L * .73, 0); cima.position.y += L * .73;   // a parte de cima gira no proprio centro
  add(baixo, lamina(L, .22, .07, { y1: CORTE, dente: k => dentes[k] }), mat); add(miolo, lamina(L, .22, .07, { y0: CORTE, dente: k => dentes[k] }), mat);
  const h1 = add(baixo, lamina(L, .31, .13, { y1: CORTE }), halo), h2 = add(miolo, lamina(L * 1.02, .31, .13, { y0: CORTE }), halo); h1.castShadow = h2.castShadow = false;
  for (let i = 0; i < 7; i++) { const y = .22 + i * .37, p = y / L < CORTE - .05 ? baixo : y / L > CORTE + .06 ? miolo : null; if (p) for (const s of [-1, 1]) add(p, block(.05, .2, .02, { r: .008 }), runa, 0, y, s * .066, 0, 0, i % 2 ? 38 : -38).castShadow = false; }
  // rachadura: segmentos escuros em zigue-zague, com fio de luz, do meio ate a ponta
  const seg = [], q = rng(23); let x = -.1, y = CORTE * L - .05; while (y < L * .95) { const nx = clamp((q() - .5) * .3, -.15, .15) * (y > L * .8 ? .5 : 1), ny = y + .12 + q() * .08; seg.push([x, y, nx, ny]); x = nx; y = ny; }
  const linhas = seg.flatMap(([a, b, c, d], i) => [-1, 1].map(s => { const m = add(miolo, once('racha' + i, () => new THREE.BoxGeometry(.045, Math.hypot(c - a, d - b) + .03, .02)), racha, (a + c) / 2, (b + d) / 2, s * .074, 0, 0, Math.atan2(-(c - a), d - b) / D); m.castShadow = false; m.userData.i = i; return m; }));
  const base = add(baixo, new THREE.BoxGeometry(.42, .045, .17), racha, 0, CORTE * L + .02, 0, 0, 0, 14); base.castShadow = false;
  cabo(g, { guarda: '#f0b93a', punho: '#1d2a5c', larg: .5 });
  for (const s of [-1, 1]) { add(g, block(.62, .17, .26, { r: .06 }), metal('#f0b93a'), s * .46, LAMINA.base + .06, 0, 0, 0, s * 24); add(g, ball(.1), metal('#f0b93a'), s * .74, LAMINA.base + .2, 0); }
  const gema = add(g, ball(.13), new THREE.MeshBasicMaterial({ color: '#fff' }), 0, LAMINA.base - .03, .1);
  const luz = new THREE.PointLight('#4aa8ff', 0, 11, 1.6); luz.position.set(0, LAMINA.base + 1.5, .3); g.add(luz);
  g.userData = { cima, miolo, baixo, corte: CORTE * L };
  g.userData.estado = ({ brilho = 1, racha: rk = 0 }) => { mat.emissiveIntensity = .85 * brilho; mat.color.set('#66717d').lerp(new THREE.Color('#a9dcff'), clamp(brilho)); halo.opacity = .17 * brilho; runa.color.setRGB(.25 + .6 * brilho, .3 + 1.3 * brilho, .36 + 1.9 * brilho); gema.material.color.setRGB(.15 + .5 * brilho, .25 + 1.2 * brilho, .4 + 2.6 * brilho); luz.intensity = 15 * brilho; linhas.forEach(m => { m.visible = m.userData.i / seg.length < rk; }); base.visible = rk > 0; };
  return g;
}

// ------------------------------------------------ ESPECIAL: a espada do Julian, na bainha, atravessada nas costas (o cabo sai atras do ombro)
export function espadaJulian(K) {
  const g = group(K.trunk, .1, 1.0, -.82); g.rotation.z = -34 * D; const b = plastic('#1b2447', { rough: .5 }), p = metal('#cfd8e6');
  add(g, block(.5, 2.7, .24, { r: .1 }), b, 0, -.2, 0); for (const y of [-1.5, -.2, 1.08]) add(g, block(.56, .2, .3, { r: .06 }), p, 0, y, 0); add(g, block(1.2, .17, .28, { r: .06 }), p, 0, 1.36, 0); add(g, tube(.1, .8, { seg: 10 }), plastic('#5a1f2e', { rough: .8 }), 0, 1.8, 0); add(g, ball(.17), new THREE.MeshStandardMaterial({ color: '#4fd6c0', emissive: '#1c8f80', emissiveIntensity: .8, roughness: .2 }), 0, 2.28, 0);
  add(K.trunk, block(.26, 2.9, .08, { r: .03 }), plastic('#5a3a28', { rough: .8 }), 0, 1.05, .56, 0, 0, -36); return g;
}

// ------------------------------------------------ cabelos
export const CABELOS = {
  // medio e bagunçado (Kael): cobre a orelha e a nuca, com mechas
  medio: (K, cor) => { const m = plastic(cor, { rough: .7 }); add(K.head, hairCap('medio', a => a < 54 ? .33 + .07 * Math.sin(a * .22) : a < 72 ? lerp(.3, -.16, clamp((a - 54) / 10)) : lerp(-.16, -.52, clamp((a - 72) / 34)), { out: .12, dome: .4, lump: (th, s) => .03 * Math.sin(th * 7) * (.4 + s) }), m);
    const mecha = once('mecha', () => { const g = new THREE.ConeGeometry(.2, .62, 5); g.scale(1, 1, .6); return shaded(g, .1); });
    for (const [x, y, z, rx, rz] of [[-.44, .42, .7, 158, 20], [-.12, .43, .82, 160, -14], [.22, .43, .8, 160, 16], [.5, .4, .66, 158, -20], [-.82, .02, .24, 176, 10], [.82, .02, .24, 176, -10], [-.6, -.34, -.62, 200, 14], [0, -.4, -.86, 204, 0], [.6, -.34, -.62, 200, -14], [-.34, .86, .1, 62, 30], [.1, .92, .16, 66, -10], [.42, .82, -.1, 40, -46], [-.1, .84, -.5, -58, 10]]) add(K.head, mecha, m, x, y, z, rx, 0, rz); },
  // penteado para tras, alinhado (Cedric)
  alinhado: (K, cor) => { const m = plastic(cor, { rough: .3 }); add(K.head, hairCap('alinhado', a => a < 50 ? .42 : lerp(.3, -.42, clamp((a - 50) / 60)), { out: .07, dome: .46, lump: (th, s) => .022 * Math.sin(th * 16) * (1 - s) }), m); add(K.head, block(.86, .2, .34, { r: .1 }), m, .04, .58, .56, -24, 0, 4); },
};

// ------------------------------------------------ corpo e roupa. Tudo pendurado no tronco/braco, entao acompanha a pose
export function forte(K) { // peito largo, cintura fina, bracos grossos
  K.trunk.children[0].geometry = block(2, 2, 1, { r: .13, y0: 1, seg: 6, prof: [[0, -.16], [.35, -.02], [.72, .3], [1, .22]] });
  for (const s of ['L', 'R']) { K['arm' + s].position.x *= 1.09; K['arm' + s].children[0].scale.set(1.16, 1, 1.16); K['elbow' + s].children[0].scale.set(1.14, 1, 1.12); }
}
export const magro = K => { for (const s of ['L', 'R']) { K['arm' + s].children[0].scale.set(.88, 1, .88); K['elbow' + s].children[0].scale.set(.86, 1, .86); } };
export function roupaSimples(K, { colete = '#6b4a2f', cinto = '#3d2a1c', faixa = '#cdb892' } = {}) {
  const c = plastic(colete, { rough: .85 }); for (const s of [-1, 1]) { add(K.trunk, block(.74, 1.62, .14, { r: .05 }), c, s * .74, 1.16, .6, -3); add(K.trunk, block(.14, 1.62, 1.12, { r: .05 }), c, s * 1.07, 1.16, 0); } add(K.trunk, block(2.1, 1.62, .14, { r: .05 }), c, 0, 1.16, -.6);
  add(K.trunk, block(2.06, .3, 1.1, { r: .06 }), plastic(cinto, { rough: .8 }), 0, .2, 0); add(K.trunk, block(.36, .34, .1, { r: .04 }), metal('#a08a5c'), 0, .2, .57);
  for (const s of ['L', 'R']) for (let i = 0; i < 3; i++) add(K['elbow' + s], block(.99, .13, .99, { r: .05 }), plastic(faixa, { rough: .95 }), 0, -.16 - i * .15, 0, i % 2 ? 4 : -4);
}
export function uniforme(K, { cor = '#25356e', borda = '#e8bd4a', nobre = false } = {}) { // casaco da academia; nobre = dragonas, galoes e capa
  const c = plastic(cor), b = metal(borda); for (const s of [-1, 1]) { add(K.trunk, block(.2, 1.9, .05, { r: .02 }), b, s * .16, 1.02, .53); add(K.trunk, block(.98, .9, .2, { r: .06, prof: [[0, .16], [1, 0]] }), c, s * .53, -.3, .47, -7); }
  add(K.trunk, block(2.12, .95, .2, { r: .06, prof: [[0, .16], [1, 0]] }), c, 0, -.32, -.5, 7); add(K.trunk, block(2.1, .24, 1.12, { r: .05 }), '#f4f0e6', 0, .22, 0); add(K.trunk, block(.34, .3, .1, { r: .04 }), b, 0, .22, .58);
  if (!nobre) return;
  for (let i = 0; i < 3; i++) for (const s of [-1, 1]) add(K.trunk, ball(.075), b, s * .42, .7 + i * .4, .54);
  for (const [n, s] of [['L', -1], ['R', 1]]) { const m = K['arm' + n]; add(m, block(1.06, .2, 1.1, { r: .07 }), b, s * .04, .32, 0); for (let i = -2; i <= 2; i++) add(m, block(.1, .26, .1, { r: .04 }), b, s * .54, .16, i * .2); add(m, block(.9, .14, .95, { r: .04 }), b, 0, -.72, 0); }
}
export function armadura(K, { cor = '#aeb8c2', detalhe = '#c9a24a' } = {}) {
  const a = metal(cor), d = metal(detalhe); add(K.trunk, block(2.16, 1.5, 1.2, { r: .2, prof: [[0, -.1], [.6, .1], [1, 0]] }), a, 0, 1.2, 0); add(K.trunk, block(.16, 1.3, .1, { r: .04 }), d, 0, 1.2, .66); add(K.trunk, block(2.1, .5, 1.14, { r: .06, prof: [[0, .2], [1, 0]] }), a, 0, .1, 0);
  for (const s of ['L', 'R']) { add(K['arm' + s], ball(.66), a, 0, .12, 0).scale.set(1, .74, 1); add(K['arm' + s], block(1.0, .12, 1.04, { r: .05 }), d, 0, -.28, 0); add(K['elbow' + s], block(.96, .5, .98, { r: .08 }), a, 0, -.22, 0); }
}
export const capacete = K => { add(K.head, hairCap('elmo', a => a < 40 ? .3 : a < 60 ? lerp(.3, -.5, (a - 40) / 20) : -.52, { out: .13, dome: .5 }), metal('#aeb8c2')); add(K.head, block(.1, .3, 1.5, { r: .04 }), '#b3263a', 0, 1.0, -.05); };

// capa com vento: poe(t, solta) com solta 0 (caida) a 1 (esticada para tras)
export function capa(K, { cor = '#4b1f6e', forro = '#e8bd4a', larg = 2.1, comp = 3.1 } = {}) {
  const NX = 8, NY = 10, geo = new THREE.PlaneGeometry(1, 1, NX, NY), p = geo.attributes.position, m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .75, map: paint(128, 256, (g, w, h) => { g.fillStyle = cor; g.fillRect(0, 0, w, h); g.fillStyle = forro; g.fillRect(0, 0, 7, h); g.fillRect(w - 7, 0, 7, h); g.fillRect(0, h - 12, w, 12); }) }));
  m.position.set(0, 1.94, -.56); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; K.trunk.add(m);
  return (t, solta) => { for (let i = 0; i <= NX; i++) { const u = i / NX * 2 - 1; let y = 0, z = 0; for (let j = 0; j <= NY; j++) { const v = j / NY; if (j) { const a = (7 + 74 * solta * (.5 + .5 * v)) * D + (.05 + .24 * solta) * v * Math.sin(t * (5 + 7 * solta) - v * 4 + u * 1.3); y -= Math.cos(a) * comp / NY; z -= Math.sin(a) * comp / NY; } p.setXYZ(j * (NX + 1) + i, u * larg / 2 * (1 + .22 * v), y, z - .07 * Math.cos(u * 7) * v); } } p.needsUpdate = true; geo.computeVertexNormals(); };
}
