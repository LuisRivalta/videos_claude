// [CLAUDE-CODE-AUDIT]
// ID                 : 20261222-114133-3208
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Gigante do escudo de ferro
// Assunto            : Desenho do personagem gigante
// Origem             : solicitacao do usuario
// Motivo             : O gigante aparece no fim da Parte 2 e no comeco da 3 e precisa ser identico nas duas
// Criado em          : 2026-12-22 11:41:33
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// O Falso: o gigante do escudo de ferro (fim da Parte 2 e começo da Parte 3). Mesmo desenho nas duas partes.
// gigante(pose, dir, v, o): pose igual à do bandido. Mão de perto (gx, gy, sw) = porrete; mão de longe = escudo, em esc: [x, y] a partir do ombro.
// Tamanho: GIG = 1,35 da pessoa. Para calcular contato use gigCorpo(pose) e multiplique as medidas por GIG.
// o.escudo: 'mao' (padrão), 'fora' (não desenha); o.semPorrete: true tira o porrete da mão.
const GIG = 1.35, GIG_CORPO = { tw: 1.72, lr: 1.6, om: 4, ll: 1 }, PORRETE = 330;
const GIG_COR = { pano: '#6b5a4a', panod: '#453829', calca: '#3b3a40', calcad: '#25242a', skin: '#cf9a74', skd: '#9b6a49', faixa: '#8d7f69', faixad: '#61563f', obi: '#5a1f1f', obd: '#3a1113' };
const GIG_POSE = { h: 300, l: 6, gx: 40, gy: 120, sw: 64, f: 66, b: -74, pega: 44, esc: [150, 78] };
const comGig = fn => { const old = { ...CK_ }, c1 = CORPO[1]; Object.assign(CK_, GIG_COR); CORPO[1] = GIG_CORPO; try { return fn(); } finally { Object.assign(CK_, old); CORPO[1] = c1; } };
const gigP = p => { const q = { ...GIG_POSE, ...p }; return { ...q, solta: q.esc }; };
const gigCorpo = p => comGig(() => corpo(gigP(p), 1));
function porrete() { sh(P([[-70, -10, 1], [90, -13], [PORRETE - 70, -34], [PORRETE - 8, -36], [PORRETE + 14, 0], [PORRETE - 8, 36], [PORRETE - 70, 34], [90, 13], [-70, 10, 1]]), '#7a5230', '#4b301a', 5, 0, -10); for (const x of [180, 232, 284]) { sh(P([[x - 9, -36, 1], [x + 9, -38, 1], [x + 9, 38, 1], [x - 9, 36, 1]]), CK_.ferro, CK_.ferrod, 4, 0, -8); for (const y of [-22, 0, 22]) sh(P([[x - 7, y - 7], [x + 7, y - 7], [x + 7, y + 7], [x - 7, y + 7]]), '#8b8794', '#4a4752', 2.6, 2, -2); } }
function escudoGig(x, y, r = 0) {            // escudo redondo de ferro visto quase de lado: 1,5 pessoa de altura não, metade dela
  g.save(); g.translate(x, y); g.rotate(r); const e = (a, b) => { const q = new Path2D(); q.ellipse(0, 0, a, b, 0, 0, 7); return q; };
  g.save(); g.translate(-13, 0); sh(e(66, 172), '#2f2c36', '#1d1b22', 5, 0, 0); g.restore(); sh(e(66, 172), '#5b5866', '#383541', 5.5, 12, -10); ln(e(49, 142), '#24212b', 6); ln(e(46, 138), '#8b8794', 3);
  for (let i = 0; i < 10; i++) { const a = i / 10 * 2 * PI; sh(P([[Math.cos(a) * 57 - 5, Math.sin(a) * 157 - 6], [Math.cos(a) * 57 + 5, Math.sin(a) * 157 - 6], [Math.cos(a) * 57 + 5, Math.sin(a) * 157 + 6], [Math.cos(a) * 57 - 5, Math.sin(a) * 157 + 6]]), '#a9a5b3', '#5b5866', 2.4, 1, -2); }
  sh(e(23, 46), '#76727f', '#403d49', 5, 6, -8); if (!SIL) ln(P([[-9, -26], [-12, 0], [-8, 22]], false), 'rgba(255,255,255,.55)', 5); g.restore();
}
function cabecaGig(r, ex = 0) {               // ex 0 = bravo, 1 = surpreso
  const c = CK_; g.save(); g.translate(r.HD[0], r.HD[1] + 4); g.rotate(r.hr); g.scale(1.16, 1.16);
  sh(P([[-44, 4], [26, 14], [40, 78, 1], [-66, 78, 1]]), c.skin, c.skd, 4.5, 8, -4);
  sh(P([[2, -58], [32, -48], [42, -22], [50, -16], [46, -6], [62, 14, 1], [49, 21], [51, 30, 1], [48, 48], [32, 62], [0, 56], [-26, 34], [-40, 4], [-34, -36]]), c.skin, c.skd, 5, 10, -10);
  sh(P([[-24, 6, 1], [-8, 26], [14, 30], [48, 24, 1], [54, 44], [42, 78, 1], [30, 68, 1], [18, 90, 1], [4, 70, 1], [-10, 76, 1], [-24, 46]]), '#241d1c', '#120e0e', 4.5, 7, -8);
  sh(P([[-26, -8], [-10, -10], [-8, 12], [-20, 20], [-30, 8]]), c.skin, c.skd, 4, 3, -3); sh(P([[-40, -40], [-50, -74], [-30, -92], [-12, -72], [-14, -52]]), '#241d1c', '#120e0e', 4.5, 5, -6); ln(P([[-42, -48], [-26, -58], [-12, -54]], false), '#a5342c', 8);
  if (!SIL) { const s = ex > .5; g.fillStyle = '#fff'; g.beginPath(); g.ellipse(33, -5, s ? 10 : 9, s ? 9 : 4.6, 0, 0, 7); g.fill(); g.fillStyle = '#120c14'; g.beginPath(); g.arc(36, -5, 3.4, 0, 7); g.fill(); ln(P(s ? [[18, -22], [32, -28], [48, -24]] : [[14, -20], [32, -14], [50, -8]], false), '#120e0e', 9);
    const m = P(s ? [[30, 36], [42, 32], [47, 40], [38, 48]] : [[26, 40, 1], [48, 33, 1], [46, 45], [32, 48]]); g.fillStyle = '#4a1518'; g.fill(m); if (!s) { g.fillStyle = '#efe6d2'; g.fillRect(30, 37, 15, 4); } ln(P([[8, -44], [16, -24], [14, -10]], false), '#a8694c', 4); }
  g.restore();
}
function gigante(pose, dir = 1, v = 0, o = {}) {
  return comGig(() => { g.save(); g.scale(GIG, GIG); const r = kaito(gigP(pose), 1, dir, v, { semArmadura: true, semBainha: true, arma: 'x', armaFn: () => { if (!o.semPorrete) porrete(); }, cabeca: cabecaGig,
    bandoleira: (a, T) => { sh(P([[...T(-44, 38), 1], [...T(-24, 38), 1], [...T(44, 176), 1], [...T(30, 192), 1]]), '#4a3020', '#2c1b11', 4.5, 5, -4); const p = [[...T(-48, 150), 1]]; for (let i = 0; i <= 7; i++) p.push([...T(-52 + i * 15, 128 + (i % 2) * 24 + hash(i) * 8), 1]); p.push([...T(50, 168), 1], T(34, 204), T(0, 214), T(-38, 200)); sh(P(p), '#57483c', '#33281f', 5, 9, -9); }, ...o.k });
    if (o.escudo !== 'fora') { g.save(); g.scale(dir, 1); LD = dir; escudoGig(r.G2[0] + 26, r.G2[1] + 14, (o.escRot || 0) * RAD); g.restore(); LD = 1; } g.restore(); return r; });
}
