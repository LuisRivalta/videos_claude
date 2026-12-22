// [CLAUDE-CODE-AUDIT]
// ID                 : 20261222-171540-3589
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Motor de lutas do O Falso
// Assunto            : Calcula o ponto de contato das armas e mede a luta
// Origem             : iniciativa do Claude
// Motivo             : O rastro quebrava a pagina quando o lutador soltava a arma no meio do golpe
// Criado em          : 2026-12-22 16:27:36
// Ultima modificacao : 2026-12-22 17:15:40
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// O Falso: motor das lutas das Partes 3 e 4. As armas se encontram por conta, não no olho, e checaLuta() mede tudo.
//
// Lutador: lut(nome, { X, dir, fase, arma, esc, corpo }) + .pose = t => pose (uma trilha). Tudo em coordenadas do mundo (y = 0 no chão).
//   arma: 'espada' | 'lanca' | 'bainha' | 'porrete' | 'bambu' | null, ou [distância do começo, distância da ponta, raio] a partir do punho; pode ser função de t.
//   o corpo é desenhado por você: em(L.X, () => kaito(L.pose(t), 2, L.dir, v)).
// Contato: P = cPt(A, poseA, d) dá o ponto do mundo a d do punho na arma de A; encaixa(B, poseB, P, d2) devolve a pose de B com a arma passando por P.
//   Use as duas poses como quadros-chave no MESMO segundo: a batida fica exata.
// Luta: luta({ nome, ini, lut: [A, B...], ev: [...] }) registra. ini = segundo do episódio em que o relógio da luta vale 0.
//   ev: { t, tipo: 'choque', a, b }            armas se encontram (a ataca, b defende)
//       { t, tipo: 'acerto', a, b, parte }     arma (ou com: 'pe' | 'cabo') de a encosta em b: 'cabeca' | 'tronco' | 'pernas' | 'mao' | 'arma' | 'escudo'
//       { t, tipo: 'esquiva', a, b }           golpe passa por onde b estava
//       { t, tipo: 'alvo', a, p: [x, y] }      golpe num objeto ou no chão
//     opcionais: forte: true (congela 0,09 s e treme), som, livre: true (golpe que não mira ninguém, por exemplo giro para intimidar)
const CRAIO = { cabeca: 46, tronco: 44, pernas: 24 }, CARMA = { espada: () => [14, BLADE, 5], bainha: () => [-60, 262, 9], lanca: () => [-230, LANCA + 78, 8], porrete: () => [20, PORRETE, 30], bambu: () => [10, 190, 7] };
const LUTAS = [];
const lut = (nome, o) => ({ nome, X: 0, dir: 1, fase: 2, arma: 'espada', esc: 1, ...o });
const cW = (L, p) => [L.X + L.dir * L.esc * p[0], L.esc * p[1]];
const cR = (L, pose) => L.corpo ? L.corpo(pose) : corpo(L.fase === 1 && L.pega !== null ? { pega: L.pega || 125, ...pose } : pose, L.fase);
const cPt = (L, pose, d) => cW(L, lamP(cR(L, pose), d));
// a mão fica entre 60 e 200 à frente do ombro e o braço nunca passa do alcance; o que faltar o corpo anda. o: { gx: [60, 200], anda: true }
function encaixa(L, pose, alvo, d, o = {}) {
  const [a, b] = o.gx || [60, 200], p = { x: 0, gx: 100, gy: 60, ...pose };
  for (let i = 0; i < 60; i++) { const q = cPt(L, p, d), ex = L.dir * (alvo[0] - q[0]) / L.esc, ey = (alvo[1] - q[1]) / L.esc; if (Math.hypot(ex, ey) < .3) break;
    p.gy += ey; const lim = Math.min(b, Math.sqrt(Math.max(0, 208 ** 2 - Math.min(207, Math.abs(p.gy)) ** 2))), g0 = o.anda === false ? p.gx + ex : p.gx, g1 = clamp(g0, Math.min(a, lim), lim); p.x += ex - (g1 - p.gx); p.gx = g1; }
  return p;
}
function cEst(L, t) {
  const pose = L.pose(t), r = cR(L, pose), tp = typeof L.arma === 'function' ? L.arma(t) : L.arma, a = !tp ? null : Array.isArray(tp) ? tp : CARMA[tp](), W = p => cW(L, p);
  return { r, arma: a && [W(lamP(r, a[0])), W(lamP(r, a[1])), a[2] * L.esc], guarda: W(lamP(r, 26)), cabeca: W(r.HD), tronco: [W([(r.H[0] + r.S[0]) / 2, (r.H[1] + r.S[1]) / 2]), W(r.S), W(r.H)], pernas: [[W(r.H), W(r.K1)], [W(r.K1), W(r.A1)], [W(r.H), W(r.K2)], [W(r.K2), W(r.A2)]], pes: [W(r.A1), W(r.A2)], mao: W(r.W1), mao2: W(r.W2), H: W(r.H), escudo: L.escudo ? L.escudo(r, W) : null };
}
// geometria
const cDp = (p, a, b) => { const x = b[0] - a[0], y = b[1] - a[1], k = clamp(((p[0] - a[0]) * x + (p[1] - a[1]) * y) / (x * x + y * y || 1)); return Math.hypot(p[0] - a[0] - x * k, p[1] - a[1] - y * k); };
const cX = (a, b, c, d) => { const s = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); return s(a, b, c) * s(a, b, d) < 0 && s(c, d, a) * s(c, d, b) < 0; };
const cDs = (a, b, c, d) => cX(a, b, c, d) ? 0 : Math.min(cDp(a, c, d), cDp(b, c, d), cDp(c, a, b), cDp(d, a, b));
const cCruz = (a, b, c, d) => { const x1 = b[0] - a[0], y1 = b[1] - a[1], x2 = d[0] - c[0], y2 = d[1] - c[1], D = x1 * y2 - y1 * x2; if (Math.abs(D) < 1e-6) return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; const k = clamp(((c[0] - a[0]) * y2 - (c[1] - a[1]) * x2) / D); return [a[0] + x1 * k, a[1] + y1 * k]; };
const cParte = (e, s, parte) => parte === 'cabeca' ? cDp(e.cabeca, s[0], s[1]) - CRAIO.cabeca : parte === 'pernas' ? Math.min(...e.pernas.map(q => cDs(...q, s[0], s[1]))) - CRAIO.pernas : parte === 'mao' ? Math.min(cDp(e.mao, s[0], s[1]), cDp(e.mao2, s[0], s[1])) - 18 : parte === 'arma' ? cDs(e.arma[0], e.arma[1], s[0], s[1]) - e.arma[2] : parte === 'escudo' ? cDs(e.escudo[0], e.escudo[1], s[0], s[1]) - (e.escudo[2] || 14) : cDs(e.tronco[1], e.tronco[2], s[0], s[1]) - CRAIO.tronco;
const cCom = (e, v) => v.com === 'pe' ? (() => { const q = e.pes[v.qual || 0]; return [q, q, 20]; })() : v.com === 'cabo' ? [e.mao, e.guarda, 14] : v.com === 'mao' ? [e.mao2, e.mao2, 18] : e.arma;
// ponto exato do contato, para faísca e som
function cPonto(l, v) {
  if (v.p) return v.p; const A = l.lut.find(q => q.nome === v.a), B = l.lut.find(q => q.nome === v.b), a = cEst(A, v.t), b = cEst(B, v.t), s = cCom(a, v);
  if (v.tipo === 'choque' || v.parte === 'arma') return cCruz(s[0], s[1], b.arma[0], b.arma[1]); if (v.parte === 'escudo') return cCruz(s[0], s[1], b.escudo[0], b.escudo[1]);
  const c = v.parte === 'cabeca' ? b.cabeca : v.parte === 'mao' ? b.mao : v.parte === 'pernas' ? b.pernas[1][0] : b.tronco[0]; let m = s[1], md = 1e9; for (let i = 0; i <= 20; i++) { const q = [lerp(s[0][0], s[1][0], i / 20), lerp(s[0][1], s[1][1], i / 20)], d = Math.hypot(q[0] - c[0], q[1] - c[1]); if (d < md) { md = d; m = q; } } return m;
}
const luta = l => { LUTAS.push(l); return l; };
// relógio com congelamento nos golpes fortes: use as poses em tl_ = relogio(l, w)
const relogio = (l, w) => { for (const v of l.ev) if (v.forte && w > v.t && w < v.t + .32) return v.t + Math.max(0, w - v.t - .09) * .32 / .23; return w; };
// tremida da câmera nos golpes fortes (some em .25 s) e zoom curto
function abalo(l, w, c, amp = 26) { const v = l.ev.filter(q => q.forte && w >= q.t && w < q.t + .25).pop(); if (!v) return c; const s = (1 - (w - v.t) / .25) ** 2, f = Math.floor(w * 24); return { ...c, z: c.z * (1 + .03 * s), sx: (c.sx || 0) + (hash(f) - .5) * amp * s, sy: (c.sy || 0) + (hash(f + 9) - .5) * amp * s }; }
// faísca no ponto do contato; chame dentro de inCam, depois dos corpos
function faiscas(l, w) {
  for (const v of l.ev) { const h = w - v.t; if (h < 0 || h > .3 || v.tipo === 'esquiva' || v.semFaisca) continue; const p = v._p || (v._p = cPonto(l, v)); estrela(p[0], p[1], h, v.forte ? .24 : .15);
    if (v.tipo === 'choque' && !v.madeira) for (let i = 0; i < (v.forte ? 12 : 6); i++) { const a = hash(i + v.t * 7) * 6.28, d = (200 + 500 * hash(i + 3)) * h; g.fillStyle = `rgba(255,${200 + 40 * hash(i)},120,${1 - h / .3})`; g.beginPath(); g.arc(p[0] + Math.cos(a) * d, p[1] + Math.sin(a) * d + 700 * h * h, 4.5 * (1 - h / .3) + 1, 0, 7); g.fill(); } }
}
// rastro da arma nos últimos .1 s; chame dentro de inCam, antes do corpo. ini/fim = trecho da arma
function rastro(L, t, ini = .45, cor = '255,255,255', forca = .5) {
  const N = 9, E = []; for (let j = 0; j <= N; j++) E.push(cEst(L, t - j * .011).arma); if (E.some(q => !q)) return; const v = Math.hypot(E[0][1][0] - E[1][1][0], E[0][1][1] - E[1][1][1]) / .011; if (v < 1300) return; const k = Math.min(1, (v - 1300) / 1500), m = q => [lerp(q[0][0], q[1][0], ini), lerp(q[0][1], q[1][1], ini)];
  for (let j = 0; j < N; j++) { const a = E[j], b = E[j + 1]; if (!a || !b) return; g.fillStyle = `rgba(${cor},${forca * k * (1 - j / N)})`; g.beginPath(); g.moveTo(...a[1]); g.lineTo(...b[1]); g.lineTo(...m(b)); g.lineTo(...m(a)); g.fill(); }
}
// sons da luta para window.SONS: [segundo do episódio, tipo, volume?]
function sonsLuta(l) { let n = 0; return l.ev.flatMap(v => { const t = +(l.ini + v.t).toFixed(3), i = n++ % 3 + 1; if (v.som) return (Array.isArray(v.som) ? v.som : [v.som]).map(s => [t, s]); if (v.tipo === 'choque') return v.madeira ? [[t, 'madeira']] : [[t, 'lamina' + i], ...(v.forte ? [[t, 'aparada' + (n % 2 + 1)]] : [])]; if (v.tipo === 'esquiva') return [[t - .05, 'vento' + i]]; return [[t, 'golpe']]; }); }

// ================= verificador =================
function checaLuta(l) {
  const DT = 1 / 48, T0 = l.t0 ?? 0, T1 = l.t1, R = [], ev = l.ev, L = l.lut, por = n => L.find(q => q.nome === n), diz = (t, m) => R.push([+(l.ini + t).toFixed(2), +t.toFixed(2), m]), vivo = (q, t) => (q.de ?? -1e9) <= t && t <= (q.ate ?? 1e9);
  const perto = (t, A, B, tipos, m) => ev.some(v => tipos.includes(v.tipo) && Math.abs(v.t - t) <= m && (!v.a || [v.a, v.b].includes(A)) && (!B || [v.a, v.b].includes(B)));
  for (const v of ev) { if (v.livre) continue; const A = por(v.a), B = por(v.b); if (!A || (!B && v.tipo !== 'alvo')) { diz(v.t, `evento com lutador desconhecido: ${v.a} / ${v.b}`); continue; } const a = cEst(A, v.t), s = cCom(a, v); if (!s) { diz(v.t, `${v.a} ataca sem arma`); continue; }
    if (v.tipo === 'alvo') { const d = cDp(v.p, s[0], s[1]) - s[2]; if (d > 14) diz(v.t, `ALVO: ${v.a} passa a ${d.toFixed(0)} do alvo`); continue; } const b = cEst(B, v.t);
    if (v.tipo === 'choque') { if (!b.arma) { diz(v.t, `${v.b} bloqueia sem arma`); continue; } const d = cDs(s[0], s[1], b.arma[0], b.arma[1]) - s[2] - b.arma[2], an = Math.abs(Math.atan2((s[1][0] - s[0][0]) * (b.arma[1][1] - b.arma[0][1]) - (s[1][1] - s[0][1]) * (b.arma[1][0] - b.arma[0][0]), (s[1][0] - s[0][0]) * (b.arma[1][0] - b.arma[0][0]) + (s[1][1] - s[0][1]) * (b.arma[1][1] - b.arma[0][1]))) / RAD, ang = Math.min(an, 180 - an);
      if (d > 6) diz(v.t, `CHOQUE sem encostar: ${v.a} x ${v.b}, faltam ${d.toFixed(0)}`); if (ang < 22) diz(v.t, `CHOQUE com armas quase paralelas (${ang.toFixed(0)} graus): ${v.a} x ${v.b}`);
      for (const k of [.13, .17, .21]) { if (perto(v.t - k, v.a, v.b, ['choque'], .1)) continue; const x = cEst(A, v.t - k), y = cEst(B, v.t - k); if (x.arma && y.arma && cX(x.arma[0], x.arma[1], y.arma[0], y.arma[1])) { diz(v.t, `CHOQUE: as armas de ${v.a} e ${v.b} já se cruzavam ${k} s antes da batida`); break; } }
      const x = cEst(A, v.t - .1), P = cCruz(s[0], s[1], b.arma[0], b.arma[1]); const y = cEst(B, v.t - .1); if (!v.trava && x.arma && y.arma && cDp(P, x.arma[0], x.arma[1]) < 45 && cDp(P, y.arma[0], y.arma[1]) < 45) diz(v.t, `CHOQUE sem golpe: 0,1 s antes as duas armas já estavam a menos de 45 do ponto`); }
    if (v.tipo === 'acerto') { const d = cParte(b, s, v.parte || 'tronco') - s[2]; if (d > 8) diz(v.t, `ACERTO sem encostar: ${v.a} em ${v.b} (${v.parte || 'tronco'}), faltam ${d.toFixed(0)}`); const y = cEst(B, v.t + .3), m = Math.max(...[['cabeca'], ['H']].map(([k]) => Math.hypot(y[k][0] - b[k][0], y[k][1] - b[k][1]))); if (!v.semReacao && !['arma', 'escudo'].includes(v.parte) && m < 14) diz(v.t, `ACERTO sem reação: ${v.b} quase não se mexe em 0,3 s`); }
    if (v.tipo === 'esquiva') { let era = 1e9, eh = 1e9; const fant = cEst(B, v.t - (v.antes || .4)); for (let k = -.12; k <= .12; k += 1 / 96) { const q = cCom(cEst(A, v.t + k), v), n = cEst(B, v.t + k); if (!q) continue; era = Math.min(era, ...['cabeca', 'tronco', 'pernas'].map(z => cParte(fant, q, z) - q[2])); if (!v.fundo) eh = Math.min(eh, ...['cabeca', 'tronco'].map(z => cParte(n, q, z) - q[2])); }
      if (era > 10) diz(v.t, `ESQUIVA à toa: o golpe de ${v.a} passaria a ${era.toFixed(0)} de ${v.b} mesmo se ele ficasse parado`); if (eh < -6) diz(v.t, `ESQUIVA que encosta: a arma de ${v.a} entra ${(-eh).toFixed(0)} no corpo de ${v.b}`); } }
  const aber = {}, marca = (k, t, m) => { if (aber[k] && t - aber[k].u < .1) aber[k].u = t; else aber[k] = { i: t, u: t, m }, aber[k + '#' + t] = aber[k]; }; let par = null, ant = null; const vel = {};
  for (let t = T0; t <= T1; t += DT) { const at = L.filter(q => vivo(q, t)), E = at.map(q => cEst(q, t)); let mx = 0;
    at.forEach((A, i) => { const e = E[i]; if (ant && ant[A.nome]) { const o = ant[A.nome]; mx = Math.max(mx, ...['cabeca', 'mao', 'H'].map(k => Math.hypot(e[k][0] - o[k][0], e[k][1] - o[k][1]) / DT)); if (Math.hypot(e.H[0] - o.H[0], e.H[1] - o.H[1]) / DT > 2600) marca('salto' + A.nome, t, `SALTO: ${A.nome} muda de lugar de repente`); }
      if (e.arma) { const V = (vel[A.nome] ||= []); const o = ant && ant[A.nome]; const vx = o && o.arma ? e.arma[1][0] - o.arma[1][0] : 0, vy = o && o.arma ? e.arma[1][1] - o.arma[1][1] : 0; V.push([t, vx * A.dir > 0 || vy > Math.abs(vx) ? Math.hypot(vx, vy) / DT : 0]); if (!A.rostoLivre && !Array.isArray(A.arma) && cDp(e.cabeca, e.guarda, e.arma[1]) < 26 * A.esc) marca('rosto' + A.nome, t, `ROSTO: a arma de ${A.nome} cruza o próprio rosto`); if (e.arma[1][1] > 26 || e.arma[0][1] > 26) marca('chao' + A.nome, t, `CHÃO: a arma de ${A.nome} entra no chão`); }
      at.forEach((B, j) => { if (i === j) return; const f = E[j]; if (e.arma && !(l.fundo || []).some(q => q.includes(A.nome) && q.includes(B.nome))) { for (const z of ['cabeca', 'tronco']) if (cParte(f, e.arma, z) - e.arma[2] < -16 && !perto(t, A.nome, B.nome, ['acerto'], .2)) marca('atrav' + A.nome + B.nome + z, t, `ATRAVESSA: a arma de ${A.nome} passa por dentro de ${B.nome} (${z})`); if (j > i && f.arma && cX(e.arma[0], e.arma[1], f.arma[0], f.arma[1]) && !perto(t, A.nome, B.nome, ['choque'], .22) && !(l.presas || []).some(q => q[0] <= t && t <= q[1])) marca('cruz' + A.nome + B.nome, t, `CRUZAM sem choque: armas de ${A.nome} e ${B.nome}`); }
        if (j > i && Math.abs(e.H[0] - f.H[0]) < 70 && Math.abs(e.H[1] - f.H[1]) < 160 && !(l.fundo || []).some(q => q.includes(A.nome) && q.includes(B.nome)) && !(l.agarra || []).some(q => q[0] <= t && t <= q[1])) marca('corpo' + A.nome + B.nome, t, `CORPOS um dentro do outro: ${A.nome} e ${B.nome}`); }); });
    if (ant && mx < 80) { if (par === null) par = t; } else { if (par !== null && t - par > .45) diz(par, `PARADO por ${(t - par).toFixed(2)} s`); par = null; } ant = {}; at.forEach((A, i) => ant[A.nome] = E[i]); }
  if (par !== null && T1 - par > .45) diz(par, `PARADO por ${(T1 - par).toFixed(2)} s`);
  for (const k in aber) if (k.includes('#')) { const q = aber[k]; if (q.u - q.i >= DT * 1.5 || k.startsWith('salto')) diz(q.i, `${q.m} (${(q.u - q.i + DT).toFixed(2)} s)`); }
  for (const n in vel) { const V = vel[n]; for (let i = 3; i < V.length - 3; i++) if (V[i][1] > 2600 && V[i][1] >= Math.max(...V.slice(i - 3, i + 4).map(q => q[1])) && !ev.some(v => (v.a === n || v.b === n) && Math.abs(v.t - V[i][0]) < .28)) { diz(V[i][0], `GOLPE NO AR sem motivo: a arma de ${n} passa rápido e não há choque, acerto nem esquiva perto`); i += 12; } }
  const T = ev.filter(v => !v.livre).map(v => v.t).sort((a, b) => a - b); let vao = 0, em_ = T0; [T0, ...T, T1].forEach((t, i, a) => { if (i && t - a[i - 1] > vao) { vao = t - a[i - 1]; em_ = a[i - 1]; } });
  return { nome: l.nome, ini: l.ini, dur: +(T1 - T0).toFixed(1), eventos: T.length, porOito: +(T.length / (T1 - T0) * 8).toFixed(1), maiorVao: [+vao.toFixed(2), +(l.ini + em_).toFixed(2)], problemas: R.sort((a, b) => a[0] - b[0]) };
}
window.checaLutas = () => LUTAS.map(checaLuta);
