// [CLAUDE-CODE-AUDIT]
// ID                 : 20261222-164509-f136
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Arena da academia
// Assunto            : Patio, arquibancada, plateia e torres
// Origem             : solicitacao do usuario
// Motivo             : Sacada do diretor e arquibancada que pode ficar vazia
// Criado em          : 2026-12-22 16:10:51
// Ultima modificacao : 2026-12-22 16:45:09
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// Patio de exame da Academia Real de Valen: chao de pedra, arquibancada cheia, muralha, torres e bandeiras douradas.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { TAU, D, clamp, lerp, rng, block, ball, tube, plastic, add, group, paint, faceTexture, FACES, makeKid, pose, HEAD, once } from './boneco.js';
import { uniforme, armadura, capacete, espadaComum } from './figurino.js';

const pedra = (cores, junta, nx, ny, seed, W = 512, H = 512) => { const t = paint(W, H, (g) => { const r = rng(seed); g.fillStyle = junta; g.fillRect(0, 0, W, H); const w = W / nx, h = H / ny; for (let y = 0; y < ny; y++) for (let x = -1; x < nx; x++) { const dx = y % 2 ? w / 2 : 0; g.fillStyle = cores[Math.floor(r() * cores.length)]; g.beginPath(); g.roundRect(x * w + dx + 2, y * h + 2, w - 4, h - 4, 7); g.fill(); if (x === -1 && dx) { g.beginPath(); g.roundRect(W - w + dx + 2, y * h + 2, w - 4, h - 4, 7); g.fill(); } g.fillStyle = 'rgba(255,255,255,.13)'; g.fillRect(x * w + dx + 8, y * h + 5, w - 18, 4); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const mat = (map, rx, ry, o = {}) => { map = map.clone(); map.repeat.set(rx, ry); map.needsUpdate = true; return new THREE.MeshStandardMaterial({ map, roughness: .9, ...o }); };

// gente da plateia: o boneco em pose vira uma malha so (com as cores nos vertices) e um rosto separado, que muda com o clima
function assar(K, pernas) {
  K.root.updateMatrixWorld(true); const gs = [];
  K.root.traverse(o => { if (!o.isMesh || o.isSkinnedMesh || o.material === K.faceMat) return; for (let p = o; p; p = p.parent) if (p === K.legL || p === K.legR) return;
    let g = o.geometry.clone(); g.deleteAttribute('uv'); if (!g.index) g.setIndex([...Array(g.attributes.position.count).keys()]); if (!g.attributes.normal) g.computeVertexNormals(); g.applyMatrix4(o.matrixWorld);
    const n = g.attributes.position.count, c = new Float32Array(n * 3), v = g.attributes.color, m = o.material.color; for (let i = 0; i < n; i++) { const k = v ? v.getX(i) : 1; c.set([m.r * k, m.g * k, m.b * k], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); gs.push(g); });
  const cor = new THREE.Color(pernas); for (const [w, h, d, x, y, z] of [[.95, .8, 1.9, -.5, 1.9, .8], [.95, .8, 1.9, .5, 1.9, .8], [.95, 1.7, .9, -.5, 1.0, 1.4], [.95, 1.7, .9, .5, 1.0, 1.4]]) { const g = block(w, h, d).clone().translate(x, y, z); g.deleteAttribute('uv'); const c = g.attributes.color; for (let i = 0; i < c.count; i++) { const k = c.getX(i); c.setXYZ(i, cor.r * k, cor.g * k, cor.b * k); } gs.push(g); }
  const rosto = K.root.getObjectByProperty('material', K.faceMat); return { corpo: mergeGeometries(gs), rosto: rosto.geometry.clone().applyMatrix4(rosto.matrixWorld) };
}

// vagas: [angulo em graus, meia largura em graus]: trechos da arquibancada sem plateia, para os personagens
export function criarArena(scene, { vagas = [] } = {}) {
  const PISO = pedra(['#d8c8a8', '#cfbd9b', '#dfd0b3', '#c8b592'], '#a38f70', 4, 4, 3), MURO = pedra(['#e6dcc8', '#dbcfb8', '#eee5d4', '#d2c5ac'], '#a89a82', 5, 8, 9);
  const vivos = [], R = 20;
  const chao = new THREE.Mesh(new THREE.CircleGeometry(60, 80).rotateX(-Math.PI / 2), mat(PISO, 15, 15)); chao.receiveShadow = true; scene.add(chao);
  for (const [a, b, c] of [[6.1, 6.5, '#b98d3c'], [9.6, 9.8, '#a9967a'], [16.6, 17.4, '#b7a586']]) { const m = new THREE.Mesh(new THREE.RingGeometry(a, b, 96).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: c, roughness: .8 })); m.position.y = .015; m.receiveShadow = true; scene.add(m); }

  // arquibancada: tres degraus em volta de tudo
  const PORTAO = 12 * D, cil = (r, y0, y1, rx, ry, dentro = true) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, y1 - y0, 96, 1, true), mat(MURO, rx, ry, { side: dentro ? THREE.BackSide : THREE.FrontSide })); m.position.y = (y0 + y1) / 2; m.receiveShadow = true; scene.add(m); }, anel = (a, b, y, cor) => { const m = new THREE.Mesh(new THREE.RingGeometry(a, b, 96).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: cor, roughness: .9 })); m.position.y = y; m.receiveShadow = true; scene.add(m); };
  cil(R, 0, 3.1, 26, .8); anel(R, R + .55, 3.1, '#f3ead8'); cil(R + .55, 2.2, 3.1, 26, .3, false);
  const RAIO = [21.9, 24.9, 27.9], ALT = [2.2, 4.1, 6.0]; RAIO.forEach((r, i) => { anel(r - 1.5, r + 1.5, ALT[i], '#c9b999'); if (i) cil(r - 1.5, ALT[i - 1], ALT[i], 30, .5); }); cil(29.4, 6, 15, 34, 2.4); anel(29.4, 31, 15, '#f3ead8');
  for (let i = 0; i < 60; i++) { const a = i / 60 * TAU; add(scene, block(1.7, 1.3, 1.2, { r: .06 }), '#e6dcc8', Math.sin(a) * 30, 15.6, Math.cos(a) * 30, 0, a / D).castShadow = false; }

  // plateia
  const r = rng(77), peles = ['#f5c79f', '#e0a878', '#a86f48', '#7c4d31', '#f7d3b3'], cab = [['short', '#3a2a20'], ['swoop', '#8a4b22'], ['bob', '#2b2230'], ['pony', '#c98b3a'], ['curly', '#4a2d1e'], ['short', '#d9b15e'], ['long', '#6b2f22'], ['buns', '#33262b']], cores = ['#25356e', '#25356e', '#7a2436', '#25356e', '#2f5d49', '#5b3a78'];
  const RINDO = [{ armL: [30, 14, 60], armR: [88, 6, 20], lean: 6, roll: 4 }, { armL: [64, -14, 96], armR: [64, -14, 96], lean: 14, head: [10, 0, 6] }, { armL: [38, 6, 40], armR: [38, 6, 40], lean: 2, roll: -5 }, { armL: [150, 22, 20], armR: [36, 8, 50], lean: -4 }];
  const moldes = Array.from({ length: 16 }, (_, i) => { const K = makeKid({ skin: peles[i % 5], shirt: cores[i % 6], pants: '#2b2f45', hair: cab[(i * 3) % 8] }); uniforme(K, { cor: cores[i % 6] }); pose(K, { ...RINDO[i % 4], air: true }); K.root.updateMatrixWorld(true); return assar(K, '#2b2f45'); });
  const mCorpo = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .6 }), rostos = {}; for (const n of ['riso', 'gargalha', 'smile', 'shock', 'espanto']) rostos[n] = new THREE.MeshStandardMaterial({ map: faceTexture(n), transparent: true, depthWrite: false, roughness: .6, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const plateia = []; RAIO.forEach((raio, k) => { const n = Math.floor(TAU * raio / 2.75); for (let i = 0; i < n; i++) { const a = (i + .5 * (k % 2)) / n * TAU + (r() - .5) * .02, frente = Math.abs(a - Math.PI) < PORTAO; if (frente || vagas.some(([c, l]) => Math.abs(((a / D - c + 540) % 360) - 180) < l) || r() < .06) { r(); continue; } const m = moldes[Math.floor(r() * 16)], g = group(scene, Math.sin(a) * raio, ALT[k] - 1.05, Math.cos(a) * raio); g.rotation.y = a + Math.PI; const c = new THREE.Mesh(m.corpo, mCorpo), f = new THREE.Mesh(m.rosto, rostos.riso); c.receiveShadow = true; g.add(c, f); plateia.push({ g, f, y: g.position.y, ry: g.rotation.y, s: r() * TAU, v: r() }); } });
  // portao com dois guardas (armadura generica)
  add(scene, block(9.4, 11, 4, { r: .15 }), mat(MURO, 2, 2), 0, 5.5, -22.2); add(scene, block(4.6, 6.6, .4, { r: .1 }), '#4a3020', 0, 3.3, -20.1); add(scene, tube(2.3, .4, { seg: 32 }), '#4a3020', 0, 6.6, -20.1, 90); for (let i = -2; i <= 2; i++) add(scene, block(.12, 8, .1, { r: .03 }), '#2f2018', i * .86, 4, -19.85); for (let i = 0; i < 5; i++) add(scene, block(1.2, 1.3, 4.2, { r: .06 }), '#e6dcc8', -4 + i * 2, 11.6, -22.2);
  for (const s of [-1, 1]) { const K = makeKid({ skin: peles[s > 0 ? 2 : 0], shirt: '#5a2230', pants: '#3b3f4a', shoes: '#6d747c', sole: '#4a4f55' }); armadura(K); capacete(K); scene.add(K.root); pose(K, { x: s * 3.8, z: -18.2, armL: [10, 8, 20], armR: [10, 8, 20], face: 'focus' }); const e = espadaComum(); K.elbowR.add(e); e.position.y = -.62; e.rotation.x = 170 * D; }

  // muralha de tras: torres da academia
  const torre = (x, z, w, h, teto = '#2f4f9e') => { const g = group(scene, x, 0, z); const m = new THREE.Mesh(new THREE.CylinderGeometry(w, w * 1.08, h, 18), mat(MURO, Math.round(w * 1.6), h / 6)); m.position.y = h / 2; g.add(m); const t = new THREE.Mesh(new THREE.ConeGeometry(w * 1.35, w * 2.9, 18), new THREE.MeshStandardMaterial({ color: teto, roughness: .6, flatShading: true })); t.position.y = h + w * 1.4; g.add(t); add(g, tube(w * 1.2, .9, { seg: 18 }), '#efe6d3', 0, h, 0); add(g, ball(.4), '#ffd45a', 0, h + w * 2.95, 0); const a = Math.atan2(-x, -z); for (const y of [h * .82, h * .6]) add(g, block(w * .42, w * .8, .3, { r: .12 }), '#3d3a55', Math.sin(a) * w * 1.02, y, Math.cos(a) * w * 1.02, 0, a / D); };
  for (const [x, z, w, h] of [[0, -58, 7, 46], [-15, -50, 4.6, 34], [15, -52, 4.6, 37], [-29, -42, 3.6, 26], [30, -40, 3.6, 27], [-46, -14, 4.4, 31], [47, -10, 4.4, 33], [-44, 22, 4, 28], [44, 24, 4, 27], [0, 56, 5, 34], [-22, 48, 4, 27], [24, 47, 4, 29]]) torre(x, z, w, h);
  // sacada do diretor, na torre principal: piso em y 27, z de -51 a -46,6
  add(scene, block(7.4, .7, 4.6, { r: .1 }), '#efe6d3', 0, 26.65, -48.9); add(scene, block(7.4, 1.5, .4, { r: .1 }), '#e6dcc8', 0, 27.7, -46.8); add(scene, block(7.7, .22, .7, { r: .06 }), '#f3ead8', 0, 28.5, -46.8); for (const s of [-1, 1]) { add(scene, block(.4, 1.5, 4.4, { r: .1 }), '#e6dcc8', s * 3.5, 27.7, -48.9); add(scene, block(.7, .22, 4.6, { r: .06 }), '#f3ead8', s * 3.5, 28.5, -48.9); add(scene, block(.7, 2.4, .9, { r: .1 }), '#d8ccb2', s * 2.4, 25.3, -50.2); }
  add(scene, block(3.2, 6, .5, { r: .1 }), '#3a2a35', 0, 30, -50.8); add(scene, tube(1.6, .5, { seg: 24 }), '#3a2a35', 0, 33, -50.8, 90); for (const s of [-1, 1]) add(scene, block(.5, 6.4, .8, { r: .08 }), '#efe6d3', s * 1.85, 30, -50.7);
  // bandeiras douradas
  const tx = paint(128, 256, (g, w, h) => { const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, '#ffcf45'); d.addColorStop(1, '#e79c1c'); g.fillStyle = d; g.fillRect(0, 0, w, h); g.fillStyle = '#25356e'; g.fillRect(0, 0, w, 16); g.fillRect(0, h - 16, w, 16); g.beginPath(); g.moveTo(64, 70); g.lineTo(100, 86); g.quadraticCurveTo(100, 150, 64, 178); g.quadraticCurveTo(28, 150, 28, 86); g.fill(); g.fillStyle = '#ffe9a6'; g.fillRect(60, 84, 8, 78); g.fillRect(46, 102, 36, 8); }), mB = new THREE.MeshStandardMaterial({ map: tx, side: THREE.DoubleSide, roughness: .7 });
  for (let i = 0; i < 14; i++) { const a = (i + .5) / 14 * TAU, g = group(scene, Math.sin(a) * 28.9, 14.4, Math.cos(a) * 28.9); g.rotation.y = a + Math.PI; add(g, tube(.09, 3.4, { seg: 8 }), '#8a6a34', 0, 0, .3, 0, 0, 90); const geo = new THREE.PlaneGeometry(2.8, 6, 5, 9), base = geo.attributes.position.array.slice(), m = new THREE.Mesh(geo, mB); m.position.set(0, -3, .3); g.add(m); vivos.push(t => { const p = geo.attributes.position; for (let j = 0; j < p.count; j++) { const v = .5 - base[j * 3 + 1] / 6; p.setZ(j, .5 * v * (1 + Math.sin(t * 2.6 + i * 1.7 - v * 5 + base[j * 3] * .7))); } p.needsUpdate = true; geo.computeVertexNormals(); }); }
  // ceu e nuvens
  const ceu = new THREE.Mesh(new THREE.SphereGeometry(200, 24, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, map: paint(8, 512, (g, w, h) => { const d = g.createLinearGradient(0, 0, 0, h); d.addColorStop(0, '#2c7fe0'); d.addColorStop(.32, '#58a9f2'); d.addColorStop(.47, '#bfe4fb'); d.addColorStop(.52, '#fdeccb'); d.addColorStop(1, '#fdeccb'); g.fillStyle = d; g.fillRect(0, 0, w, h); }) })); scene.add(ceu);
  const mN = new THREE.MeshBasicMaterial({ color: '#ffffff' }); for (const [x, y, z, s] of [[-52, 62, -110, 5], [40, 78, -120, 6.5], [90, 58, -70, 5], [-105, 66, -30, 6], [100, 70, 40, 6], [-80, 60, 80, 6]]) { const g = group(scene, x, y, z); g.lookAt(0, 20, 0); g.scale.set(s, s * .6, s); for (const [a, b, q] of [[0, .3, 2], [-2.1, -.2, 1.4], [2.2, -.1, 1.6], [3.8, -.5, 1]]) { const m = new THREE.Mesh(ball(q), mN); m.position.set(a, b, 0); g.add(m); } }

  // clima: 1 = rindo e pulando, 0 = parada; choque = todo mundo de boca aberta
  return (t, { riso = 1, choque = false, cheia = true } = {}) => { vivos.forEach(f => f(t)); for (const p of plateia) { p.g.visible = cheia; if (!cheia) continue; const b = Math.sin(t * (7 + 3 * p.v) + p.s); p.g.position.y = p.y + .13 * Math.max(0, b) * riso; p.g.rotation.set(0, p.ry, .05 * b * riso); p.f.material = choque ? rostos[p.v < .5 ? 'shock' : 'espanto'] : riso < .3 ? rostos.smile : rostos[p.v < .55 ? 'riso' : 'gargalha']; } };
}
Object.assign(FACES, { riso: { eyes: 'happy', brow: -4, lift: 8, mouth: 'laugh' }, gargalha: { eyes: 'shut', brow: 4, lift: 6, mouth: 'YELL' }, espanto: { eyes: 'wide', brow: -22, lift: 26, mouth: 'YELL' } });
