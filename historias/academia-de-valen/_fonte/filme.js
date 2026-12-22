// [CLAUDE-CODE-AUDIT]
// ID                 : 20261222-164508-9e01
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Motor dos episodios
// Assunto            : Camera, legenda, gestos e trilhas de luta
// Origem             : solicitacao do usuario
// Motivo             : Evita repetir o motor em cada episodio
// Criado em          : 2026-12-22 16:45:08
// Ultima modificacao : 2026-12-22 16:43:55
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// Motor dos episodios: palco, trilhas de pose, gestos, camera por cortes, legenda, boca de fala e cartao final.
import * as THREE from 'three';
import { W, H, D, TAU, clamp, lerp, smooth, easeOut, rng, makeStage, pose, mix, setFace } from './boneco.js';
import { empunhar, alcancar, naMao } from './luta.js';
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

// ------------------------------------------------ trilha: marcas [t, { campos }]; o que nao muda vem da marca anterior; a curva nunca passa do valor marcado
// h = mao e d = direcao da lamina, em [frente, altura, lado da camera]; x, z = lugar no chao
const CAMPOS = ['x', 'y', 'z', 'yaw', 'lean', 'twist', 'roll', 'h', 'd', 'legL', 'legR', 'solto', 'cab'];
export const NEUTRO = { x: 0, y: 0, z: 0, yaw: 0, lean: 0, twist: 0, roll: 0, h: [0, 2.6, 1.9], d: [.8, -.5, .3], legL: [12, 7, 6], legR: [-12, 7, 6], solto: [4, 10, 14], cab: [0, 0, 0] };
export const GUARDA = { legL: [20, 7, 12], legR: [-22, 7, 10] }, AVANCO = { legL: [46, 6, 50], legR: [-40, 6, 14] };
export function trilha(marcas) {
  let ant = { ...NEUTRO }; const ks = marcas.map(([t, m]) => { ant = { ...ant, ...m }; return [t, CAMPOS.flatMap(c => ant[c])]; }), n = ks.length; for (let i = 1; i < n; i++) if (ks[i][0] <= ks[i - 1][0]) throw Error(`trilha fora de ordem: marca ${i} em ${ks[i][0]}`);
  const inc = ks.map((_, i) => ks[0][1].map((_, c) => { if (!i || i === n - 1) return 0; const a = (ks[i][1][c] - ks[i - 1][1][c]) / (ks[i][0] - ks[i - 1][0]), b = (ks[i + 1][1][c] - ks[i][1][c]) / (ks[i + 1][0] - ks[i][0]); return a * b <= 0 ? 0 : 2 * a * b / (a + b); }));
  return t => { let v; if (t <= ks[0][0]) v = ks[0][1]; else if (t >= ks[n - 1][0]) v = ks[n - 1][1]; else { let i = 0; while (t > ks[i + 1][0]) i++; const h = ks[i + 1][0] - ks[i][0], s = (t - ks[i][0]) / h, s2 = s * s, s3 = s2 * s; v = ks[i][1].map((a, c) => (2 * s3 - 3 * s2 + 1) * a + (s3 - 2 * s2 + s) * h * inc[i][c] + (3 * s2 - 2 * s3) * ks[i + 1][1][c] + (s3 - s2) * h * inc[i + 1][c]); }
    const o = {}; let k = 0; for (const c of CAMPOS) { const m = Array.isArray(ant[c]) ? ant[c].length : 0; o[c] = m ? v.slice(k, k + m) : v[k]; k += m || 1; } return o; };
}
// poe o lutador na trilha. F = 1 olha para +x, -1 para -x; lado = braco da espada (L para F 1, R para F -1: fica do lado da camera)
export function lutar(K, esp, tr, F, t, medo = 0) {
  const lado = F > 0 ? 'L' : 'R', p = tr(t), a = medo * Math.sin(t * 47) * .6, b = medo * Math.sin(t * 61 + 1), c = medo * Math.sin(t * 53 + 2) * .6;
  pose(K, { x: p.x, y: p.y, z: p.z, yaw: p.yaw, lean: p.lean, twist: p.twist, roll: p.roll, legL: p.legL, legR: p.legR, [lado === 'L' ? 'armR' : 'armL']: p.solto, head: [p.cab[0], p.cab[1], p.cab[2] + a * 14], face: 'calmo' });
  K.falta = empunhar(K, lado, esp, V(p.x + F * p.h[0] + a, p.h[1] + p.y + b, p.z + p.h[2] + c), V(F * p.d[0], p.d[1], p.d[2])); return p;
}

// ------------------------------------------------ gestos: marcas [t, pose ou (t) => pose, duracao da passagem]. A pose aceita maoL/maoR = ponto no espaco do tronco e poloL/poloR
const juntas = ['armL', 'elbowL', 'armR', 'elbowR'], aplica = (K, p) => { const { maoL, maoR, poloL, poloR, ...q } = p; pose(K, { face: 'calmo', ...q }); if (maoL) alcancar(K, 'L', V(...maoL), poloL); if (maoR) alcancar(K, 'R', V(...maoR), poloR); };
export function gesto(K, marcas, t) {
  let i = 0; while (i < marcas.length - 1 && t >= marcas[i + 1][0]) i++; const val = m => typeof m[1] === 'function' ? m[1](t) : m[1], b = val(marcas[i]), k = i ? smooth(marcas[i][0], marcas[i][0] + (marcas[i][2] ?? .4), t) : 1;
  if (k >= 1) return aplica(K, b); const a = val(marcas[i - 1]); aplica(K, a); const qa = juntas.map(j => K[j].quaternion.clone()); aplica(K, b); const qb = juntas.map(j => K[j].quaternion.clone());
  const lim = ({ maoL, maoR, poloL, poloR, ...q }) => q; pose(K, { face: 'calmo', ...mix(lim(a), lim(b), k) }); juntas.forEach((j, n) => K[j].quaternion.slerpQuaternions(qa[n], qb[n], k));
}
export const CRUZADOS = { maoL: [.15, 1.2, 1.05], maoR: [-.15, .92, 1.12], poloL: [-1, -.7, .1], poloR: [1, -.7, .1] };
export const andar = (ph, m = 1) => { const s = Math.sin(ph), c = Math.cos(ph); return { legL: [25 * m * s + 2, 3, 4 + 30 * m * Math.max(0, c)], legR: [-25 * m * s + 2, 3, 4 + 30 * m * Math.max(0, -c)], armL: [-20 * m * s, 6, 12], armR: [20 * m * s, 6, 12], twist: 5 * s * m, roll: 1.5 * c * m }; };
export const segura = (K, lado, esp, rx = 124, rz = 0) => { naMao(K, lado, esp); esp.rotation.set(rx * D, 0, rz * D); };
export const respira = (t, s = 0) => ({ lean: 1.2 * Math.sin(t * 1.8 + s) });

// ------------------------------------------------ queda de objeto: sai de onde a mao largou, gira, quica e deita no chao (yy = altura do chao)
export function cair(obj, scene, { t0, de, para, giros = 1.5, vy = 1, g = 22, comp = 0, base = .1, deitado }) {
  const q = V(...para), T = (vy + Math.sqrt(vy * vy + 2 * g * Math.max(.05, de.p.y - q.y - base))) / g, eixo = V(-(q.z - de.p.z), 0, q.x - de.p.x).multiplyScalar(-1); if (eixo.length() < .1) eixo.set(0, 0, 1); eixo.normalize();
  return { chao: t0 + T, poe: t => { const a = t - t0; if (a < 0) return false; if (obj.parent !== scene) scene.add(obj); const s = clamp(a / T), b = a - T; obj.position.set(lerp(de.p.x, q.x, s), 0, lerp(de.p.z, q.z, s));
    obj.quaternion.slerpQuaternions(de.q, deitado, smooth(.1, 1, s)).premultiply(new THREE.Quaternion().setFromAxisAngle(eixo, -TAU * giros * s + (b > 0 ? .16 * Math.sin(b * 22) * Math.exp(-7 * b) : 0)));
    const cima = V(0, 1, 0).applyQuaternion(obj.quaternion).y, y = b < 0 ? de.p.y + vy * a - g / 2 * a * a : q.y + base + (b < .24 ? Math.max(0, 1.5 * b - 6.25 * b * b) : 0); obj.position.y = Math.max(y, q.y + base + Math.max(0, -cima * comp)); return true; } };
}
export const deitar = (yaw, face = 1) => { const y = V(Math.sin(yaw * D), 0, Math.cos(yaw * D)), z = V(0, face, 0); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(y.clone().cross(z), y, z)); };
export const pegar = obj => { obj.updateWorldMatrix(true, false); return { p: obj.getWorldPosition(V()), q: obj.getWorldQuaternion(new THREE.Quaternion()) }; };

// ------------------------------------------------ o filme
const COR = { cedric: '#62c4ff', kael: '#6dff94', narrador: '#ffd23f', julian: '#ffb35c', amigo: '#ff9d9d', lyra: '#c9a2ff', instrutor: '#f0a88a', diretor: '#e6c8ff' }, FONTE = "'Arial Black', Arial, sans-serif";
export function criarFilme({ falas, I, planos, DUR, tremores = [] }) {
  const gl = document.createElement('canvas'), tela = document.getElementById('c').getContext('2d'), palco = makeStage(gl, { sun: 2.5, hemi: 1.0, ground: '#d8b98a', sunFrom: [-11, 17, 12], shadow: [-13, 13, 13, -13], glow: .6, env: .3 }), { scene, camera, sun, hemi } = palco;
  sun.color.set('#ffe9c4'); hemi.color.set('#d5e8ff'); const contra = new THREE.DirectionalLight('#9fc8ff', .9); scene.add(contra, contra.target); scene.fog = new THREE.FogExp2('#e8dcc4', .0012);
  const blocos = []; falas.forEach((f, n) => { const tx = f.texto.split(/\s+/); let b = null; f.palavras.forEach((w, i) => { const p = tx[i]; if (!b || (b.map(x => x.p).join(' ') + ' ' + p).length > 16 || /[.,:?!]$/.test(b.at(-1).p)) blocos.push(b = Object.assign([], { cor: COR[f.quem] })); b.push({ p, t: I[n] + w.t }); b.fim = I[n] + w.t + w.d; }); }); blocos.forEach((b, i) => { b.ate = Math.min(b.fim + .4, blocos[i + 1]?.[0].t ?? 1e9); });
  const legenda = t => { const b = blocos.find(b => t >= b[0].t && t < b.ate); if (!b) return; const g = tela, pl = b.map(w => w.p.replace(/[.,:;]$/, '').toUpperCase()); let tam = 84; const med = () => { g.font = `900 ${tam}px ${FONTE}`; const e = g.measureText(' ').width; return [e, pl.reduce((a, p) => a + g.measureText(p).width, 0) + e * (pl.length - 1)]; }; let [e, L] = med(); if (L > 940) { tam *= 940 / L; [e, L] = med(); } let x = 540 - L / 2; g.textAlign = 'left'; g.textBaseline = 'middle'; g.lineJoin = 'round'; const s = 1 + .08 * (1 - easeOut((t - b[0].t) / .12)); g.save(); g.translate(540, 1440); g.scale(s, s); g.translate(-540, -1440); pl.forEach((p, i) => { const on = t >= b[i].t && (i === pl.length - 1 || t < b[i + 1].t); g.strokeStyle = '#16131c'; g.lineWidth = tam * .24; g.strokeText(p, x, 1440); g.fillStyle = on ? b.cor : '#fff'; g.fillText(p, x, 1440); x += g.measureText(p).width + e; }); g.restore(); };
  const texto = (tx, y, tam, cor, k = 1, esp = 0) => { if (k <= .01) return; const g = tela; g.save(); g.globalAlpha = clamp(k); g.font = `900 ${tam}px ${FONTE}`; g.letterSpacing = esp + 'px'; let L = g.measureText(tx).width; if (L > 960) { tam *= 960 / L; g.font = `900 ${tam}px ${FONTE}`; } g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.strokeStyle = '#16131c'; g.lineWidth = tam * .22; g.strokeText(tx, 540, y); g.fillStyle = cor; g.fillText(tx, 540, y); g.restore(); };
  const velocidade = (k, seed, cor = '255,255,255') => { if (k <= .01) return; const g = tela, r = rng(seed); for (let i = 0; i < 46; i++) { const a = r() * TAU, d = 560 + r() * 420, w = .006 + r() * .012, cx = 540, cy = 800; g.fillStyle = `rgba(${cor},${.75 * k})`; g.beginPath(); g.moveTo(cx + Math.cos(a) * d, cy + Math.sin(a) * d * 1.35); g.lineTo(cx + Math.cos(a - w) * 1900, cy + Math.sin(a - w) * 1900); g.lineTo(cx + Math.cos(a + w) * 1900, cy + Math.sin(a + w) * 1900); g.fill(); } };
  // planos: [t0, [[t, [px, py, pz, ax, ay, az, abertura]], ...], { sol: [x, y, z] }]
  for (let i = 1; i < planos.length; i++) if (planos[i][0] <= planos[i - 1][0]) throw Error(`plano ${i} fora de ordem (${planos[i][0]})`);
  const planoEm = t => planos.filter(c => t >= c[0] - 1e-6).at(-1);
  const filmar = t => { const [, ks, op = {}] = planoEm(t); let i = 0; while (i < ks.length - 2 && t > ks[i + 1][0]) i++; const a = ks[i], b = ks[i + 1] ?? a, s = a === b ? 0 : smooth(a[0], b[0], t), [px, py, pz, ax, ay, az, fov] = a[1].map((v, j) => lerp(v, b[1][j], s)), tr = tremores.reduce((m, [q, f, d]) => m + (t >= q ? f * Math.exp(-(t - q) * d) : 0), 0);
    camera.position.set(px + tr * Math.sin(t * 71), py + tr * Math.sin(t * 83 + 1), pz); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(ax + tr * .6 * Math.sin(t * 77), ay + tr * .6 * Math.sin(t * 67), az); camera.updateMatrixWorld();
    sun.color.set(op.cor ?? '#ffe9c4'); const foco = op.foco ?? [0, 0, 0], sol = op.sol ?? [-11, 17, 12]; sun.target.position.set(...foco); sun.position.set(...sol).multiplyScalar(1.4).add(sun.target.position); contra.target.position.set(...foco); contra.position.set(-sol[0] * .8, 9, -sol[2]).add(contra.target.position);
    scene.updateMatrixWorld(); palco.render(); tela.setTransform(1, 0, 0, 1, 0, 0); tela.globalAlpha = 1; tela.drawImage(gl, 0, 0); };
  const boca = (n, t, base) => { const v = falas[n].boca[Math.floor((t - I[n]) * 30)] ?? 0; return v < .2 ? base : v < .62 ? base + 'A' : base + 'B'; }, falando = (n, t) => t > I[n] && t < I[n] + falas[n].dur;
  // rosto parado, com piscada automatica a cada 3 s mais ou menos, ou falando quando a fala e dele
  const rosto = (K, t, quem, base, s = 0) => { const n = falas.findIndex((f, i) => f.quem === quem && falando(i, t)); setFace(K, n >= 0 ? boca(n, t, base) : (t + s) % 3.1 < .12 ? base + 'P' : base); };
  // cartao do fim: escurece o fundo e escreve CONTINUA... com o nome do proximo
  const cartao = (t, t0, titulo, ep) => { const k = smooth(t0, t0 + .35, t); if (k <= 0) return; tela.fillStyle = `rgba(16,14,24,${.62 * k})`; tela.fillRect(0, 0, W, H); texto('CONTINUA...', 760, 118, '#ffd23f', smooth(t0 + .1, t0 + .35, t)); texto(ep, 930, 54, '#ffffff', smooth(t0 + .5, t0 + .8, t), 4); texto(titulo, 1030, 86, '#ffffff', smooth(t0 + .6, t0 + .95, t)); };
  return { scene, camera, palco, tela, legenda, texto, velocidade, filmar, rosto, falando, cartao, pal: (n, ini, k = 0) => { const p = falas[n].palavras.filter(w => w.w.toLowerCase().startsWith(ini.toLowerCase()))[k]; if (!p) throw Error(`fala ${n + 1}: ${ini}`); return I[n] + p.t; } };
}
