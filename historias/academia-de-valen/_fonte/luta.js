// [CLAUDE-CODE-AUDIT]
// ID                 : 20261222-164509-b07c
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Ferramentas de luta
// Assunto            : Alcance do braco, contato das laminas, poeira e faiscas
// Origem             : solicitacao do usuario
// Motivo             : Separar o alcance do braco para usar em gestos
// Criado em          : 2026-12-22 16:10:51
// Ultima modificacao : 2026-12-22 16:45:09
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// Ferramentas de luta com espada: braco que leva a mao a um ponto do mundo, rastro da lamina, faiscas, poeira e onda de choque.
import * as THREE from 'three';
import { TAU, clamp, lerp, easeOut, rng, paint, block } from './boneco.js';
import { LAMINA, PONTA } from './figurino.js';
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), L1 = .68, L2 = .62, X = V(1, 0, 0);

// leva a mao do braco `lado` ate T (ponto no espaco do tronco). `polo` = para onde o cotovelo cai. Devolve quanto faltou de alcance
export function alcancar(K, lado, T, polo = null) {
  const ombro = K['arm' + lado], cot = K['elbow' + lado], fora = lado === 'L' ? -1 : 1; T = T.clone().sub(ombro.position);
  const d0 = T.length(), d = clamp(d0, .5, L1 + L2 - .012); T.normalize();
  const b = Math.acos(clamp((d * d - L1 * L1 - L2 * L2) / (2 * L1 * L2), -1, 1)); cot.rotation.set(-b, 0, 0);
  const h = V(0, -L1 - L2 * Math.cos(b), L2 * Math.sin(b)).normalize(), q = new THREE.Quaternion().setFromUnitVectors(h, T);
  const e = V(0, -1, 0).applyQuaternion(q), po = polo ? V(...polo) : V(fora * .55, -1, -.25); e.addScaledVector(T, -e.dot(T)); po.addScaledVector(T, -po.dot(T));   // cotovelo para baixo e para fora
  if (e.length() > .02) { const a = Math.atan2(T.dot(e.clone().cross(po)), e.dot(po)); q.premultiply(new THREE.Quaternion().setFromAxisAngle(T, a)); }
  ombro.quaternion.copy(q); return Math.max(0, d0 - L1 - L2);
}
export const naMao = (K, lado, coisa) => { const cot = K['elbow' + lado]; if (coisa.parent !== cot) cot.add(coisa); coisa.position.set(0, -L2, 0); };
// leva a mao ate `mao` (mundo) com a lamina apontando para `dir`. Devolve quanto faltou de alcance (0 = chegou)
export function empunhar(K, lado, espada, mao, dir) {
  const cot = K['elbow' + lado]; naMao(K, lado, espada); K.trunk.updateWorldMatrix(true, false); const falta = alcancar(K, lado, K.trunk.worldToLocal(mao.clone())); cot.updateWorldMatrix(true, false);
  const y = dir.clone().normalize(), z = V(0, 0, 1); z.addScaledVector(y, -z.dot(y)); if (z.length() < .05) z.set(0, 1, 0).addScaledVector(y, -y.y); z.normalize(); const x = y.clone().cross(z), m = new THREE.Matrix4().makeBasis(x, y, z), pai = cot.getWorldQuaternion(new THREE.Quaternion());
  espada.quaternion.copy(pai.invert().multiply(new THREE.Quaternion().setFromRotationMatrix(m))); espada.updateWorldMatrix(false, true); return falta;
}
export const ponto = (espada, f) => espada.localToWorld(V(0, lerp(LAMINA.base, PONTA, f), 0));
// menor distancia entre as duas laminas, e onde ela acontece
export function distLaminas(a, b) { const p = ponto(a, 0), q = ponto(b, 0), u = ponto(a, 1).sub(p), v = ponto(b, 1).sub(q); let m = [1e9]; for (let i = 0; i <= 60; i++) { const A = p.clone().addScaledVector(u, i / 60), s = clamp(A.clone().sub(q).dot(v) / v.lengthSq()), B = q.clone().addScaledVector(v, s), d = A.distanceTo(B); if (d < m[0]) m = [d, i / 60, s, A.lerp(B, .5)]; } return m; }

// rastro: fita entre o meio e a ponta da lamina nos ultimos instantes
export function rastro(scene, cor, n = 18) {
  const g = new THREE.BufferGeometry(), p = new Float32Array(n * 6), c = new Float32Array(n * 6), idx = []; for (let i = 0; i < n - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.setIndex(idx); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false, fog: false })); m.frustumCulled = false; scene.add(m); const C = new THREE.Color(...cor);
  return (forca, amostra) => { m.visible = forca > .01; if (!m.visible) return; for (let i = 0; i < n; i++) { const [a, b] = amostra(i), k = forca * (1 - i / (n - 1)) ** 1.6; a.toArray(p, i * 6); b.toArray(p, i * 6 + 3); c.set([C.r * k * .12, C.g * k * .12, C.b * k * .12, C.r * k, C.g * k, C.b * k], i * 6); } g.attributes.position.needsUpdate = g.attributes.color.needsUpdate = true; };
}
// faiscas: [x, y, z, t0, quantas, forca, [r, g, b]]
export function faiscas(scene, eventos) {
  const r = rng(41), B = []; for (const [x, y, z, t0, n, f, cor] of eventos) for (let i = 0; i < n; i++) { const a = r() * TAU, e = r() * 2 - .75, v = (4 + r() * 11) * f; B.push({ x, y, z, t0, vx: Math.cos(a) * v, vy: e * v * .8 + 2, vz: Math.sin(a) * v * .8 + 1, T: .22 + r() * .4, s: .03 + r() * .04, cor }); }
  const im = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ fog: false }), B.length); im.frustumCulled = false; B.forEach((b, i) => im.setColorAt(i, new THREE.Color(...b.cor))); scene.add(im);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = V(), S = V(), d = V();
  return t => { B.forEach((b, i) => { const a = t - b.t0, on = a >= 0 && a < b.T, k = 1 - a / b.T; d.set(b.vx, b.vy - 22 * a, b.vz); P.set(b.x + b.vx * a, on ? Math.max(.05, b.y + b.vy * a - 11 * a * a) : -50, b.z + b.vz * a); Q.setFromUnitVectors(X, d.clone().normalize()); S.set(d.length() * .045 * k + .02, b.s * k, b.s * k).multiplyScalar(on ? 1 : 1e-4); im.setMatrixAt(i, M.compose(P, Q, S)); }); im.instanceMatrix.needsUpdate = true; };
}
// poeira: nuvem que cobre a arena. dens(t) 0..1; baixa(t) 0..1 = quanto ja assentou (some de cima para baixo)
export function poeira(scene, camera, { n = 170, cor = '#d9c19a', t0 }) {
  const tx = paint(128, 128, g => { const r = rng(8); for (let i = 0; i < 26; i++) { const a = r() * TAU, d = r() * 30, s = 16 + r() * 18, q = g.createRadialGradient(64 + Math.cos(a) * d, 64 + Math.sin(a) * d, 0, 64 + Math.cos(a) * d, 64 + Math.sin(a) * d, s); q.addColorStop(0, 'rgba(255,255,255,.34)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); } });
  const r = rng(19), S = Array.from({ length: n }, () => { const m = new THREE.SpriteMaterial({ map: tx, color: new THREE.Color(cor).multiplyScalar(.86 + r() * .2), transparent: true, depthWrite: false, fog: false }), s = new THREE.Sprite(m), a = r() * TAU, d = Math.sqrt(r()) * 13; scene.add(s); return { s, m, a, d, y: r() ** 1.3 * 9, e: 3.5 + r() * 4, g: r() * TAU, w: r() - .5, v: r() }; });
  return (t, dens, baixa) => { for (const p of S) { const a = t - t0, k = easeOut(a / .8), y = p.y * (1 - .8 * baixa) + .4, op = dens * clamp((1.15 - baixa * (1 + p.y / 9)) * 1.3) * (.55 + .4 * p.v); p.s.visible = a > 0 && op > .01; if (!p.s.visible) continue; const d = p.d * (.12 + .88 * k) + a * .12, x = Math.sin(p.a + a * .03) * d, z = Math.cos(p.a + a * .03) * d; p.s.position.set(x, y * (.25 + .75 * k), z); p.s.scale.setScalar(p.e * (.35 + .65 * k)); p.m.rotation = p.g + a * p.w * .5; p.m.opacity = op * clamp((p.s.position.distanceTo(camera.position) - 1) / 2.2); } };
}
// anel de choque (de frente para a camera) e onda no chao
export function onda(scene, camera, [x, y, z], t0) {
  const mk = (a, b, cor) => { const m = new THREE.Mesh(new THREE.RingGeometry(a, b, 72), new THREE.MeshBasicMaterial({ color: new THREE.Color(...cor), transparent: true, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false, fog: false })); m.frustumCulled = false; scene.add(m); return m; }, ar = mk(.86, 1, [.8, 1.5, 2.4]), solo = mk(.8, 1, [1.1, 1.0, .8]); solo.rotation.x = -Math.PI / 2; ar.position.set(x, y, z); solo.position.set(x, .08, 0);
  return t => { const a = t - t0; ar.visible = a > 0 && a < .4; solo.visible = a > 0 && a < .75; ar.quaternion.copy(camera.quaternion); ar.scale.setScalar(.3 + 9 * easeOut(a / .4)); ar.material.opacity = .85 * (1 - a / .4) ** 1.5; solo.scale.setScalar(.5 + 17 * easeOut(a / .75)); solo.material.opacity = .7 * (1 - a / .75); };
}
