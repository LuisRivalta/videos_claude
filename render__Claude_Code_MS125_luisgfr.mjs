// [CLAUDE-CODE-AUDIT]
// ID                 : 20261222-173640-de6b
// Tipo de item       : Modulo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Render da cena 3D
// Assunto            : Grava a cena Three.js quadro a quadro no Chrome headless e junta com a narracao
// Origem             : iniciativa do Claude
// Motivo             : A ultima palavra da legenda ficava parada na tela durante toda a luta
// Criado em          : 2026-12-11 16:02:48
// Ultima modificacao : 2026-12-22 17:36:40
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// Grava cena.html quadro a quadro no Chrome (headless) e junta com a narracao.
// Uso: node render.mjs <ffmpeg.exe> <pasta-do-episodio> <saida.mp4>
// A pasta do episodio traz cena.html, roteiro.json ({ segundos, falas: [[texto, segundo], ...] }) e falas\fN.
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import puppeteer from 'puppeteer-core';
import { fileURLToPath } from 'node:url';

const [ffmpeg, EPARG, OUT] = process.argv.slice(2);
const DIR = path.dirname(fileURLToPath(import.meta.url));   // raiz: serve node_modules e historias
const EP = path.resolve(EPARG);
const CFG = JSON.parse(fs.readFileSync(path.join(EP, 'roteiro.json'), 'utf8'));
const FPS = Number(process.env.FPS) || 30, SECS = CFG.segundos;

// roteiro: cada fala (gerada pela narracao.py em falas/fN) entra no segundo indicado
const ROTEIRO = CFG.falas.map(([txt, ini], i) => ({ txt, ini, arq: path.join(EP, 'falas', `f${i + 1}`) }));
const FALAS = ROTEIRO.flatMap((r, i) => {
  const ws = JSON.parse(fs.readFileSync(r.arq + '.json', 'utf8')), tokens = r.txt.split(' ');
  if (ws.length !== tokens.length) throw new Error(`fala ${i + 1}: ${ws.length} tempos x ${tokens.length} palavras`);
  const ult = ws[ws.length - 1], fim = Math.min(i + 1 < ROTEIRO.length ? ROTEIRO[i + 1].ini - 0.1 : SECS, r.ini + ult.t + ult.d + 1.5);   // a ultima palavra nao fica na tela durante a folga
  return ws.map((w, j) => ({ w: tokens[j], frase: i, t: r.ini + w.t, fim }));
});

const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript' };
const server = http.createServer((req, res) => {
  const f = path.join(DIR, decodeURIComponent(req.url.split('?')[0]));
  if (!f.startsWith(DIR) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

// ABAS=3: tres navegadores dividem os quadros (render mais rapido); o padrao continua 1
const ABAS = Number(process.env.ABAS) || 1;
const abrir = async () => {
const browser = await puppeteer.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--window-size=1080,1920'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1080, height: 1920 });
page.on('console', m => console.log('CONSOLE:', m.text()));
page.on('requestfailed', r => console.log('FALHOU:', r.url()));
page.on('response', r => r.status() >= 400 && console.log('HTTP', r.status(), r.url()));
page.on('pageerror', e => console.error('ERRO NA PAGINA:', e.message));
await page.evaluateOnNewDocument(f => { window.FALAS = f; }, FALAS);
await page.goto(`http://127.0.0.1:${port}/${path.relative(DIR, EP).replaceAll('\\', '/')}/cena.html`);
await page.waitForFunction('window.ready === true', { timeout: 60000 });
await page.evaluate(() => document.fonts.ready);
return { browser, page };
};
const abas = await Promise.all(Array.from({ length: ABAS }, abrir));

// quadros e video mudo sao temporarios (o pipe direto perdia o final do video)
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'render-')), mudo = path.join(TMP, 'mudo.mp4');
const QD = path.join(TMP, 'quadros'); fs.mkdirSync(QD);
await Promise.all(abas.map(async ({ page }, n) => { for (let f = n; f < FPS * SECS; f += ABAS) {
  await page.evaluate(t => window.renderAt(t), f / FPS);
  await page.screenshot({ type: 'jpeg', quality: 92, path: path.join(QD, `q${String(f).padStart(4, '0')}.jpg`) });
  if (f % FPS === 0) console.log('quadro', f);
} }));
// confere: o Chrome as vezes grava um quadro preto ou sem uma camada; quadro que destoa dos dois vizinhos e gravado de novo
const N = 27 * 48 * 3; let antes = '';
for (let volta = 1; volta <= 6; volta++) {
  const d = spawnSync(ffmpeg, ['-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(QD, 'q%04d.jpg'), '-vf', 'scale=27:48:flags=area', '-pix_fmt', 'rgb24', '-f', 'rawvideo', '-'], { maxBuffer: 1 << 28 }).stdout;
  const F = i => d.subarray(i * N, (i + 1) * N), dif = (i, j) => { const a = F(i), b = F(j); let s = 0; for (let k = 0; k < N; k++) s += Math.abs(a[k] - b[k]); return s / N; }, med = i => F(i).reduce((s, v) => s + v, 0) / N;
  const n = d.length / N, ruins = new Set();
  for (let i = 0; i < n; i++) { const v = i && i < n - 1 ? Math.min(dif(i, i - 1), dif(i, i + 1)) : 0; if (med(i) < 12 || (v > 3 && dif(i - 1, i + 1) < .75 * v)) for (let q = Math.max(0, i - 1); q <= Math.min(n - 1, i + 1); q++) ruins.add(q); }
  console.log('conferencia', volta, n, 'quadros; refazer:', ruins.size ? [...ruins].join(',') : 'nenhum'); const lista = [...ruins].join(); if (!ruins.size || lista === antes) break; antes = lista;   // mesma lista duas vezes: e movimento rapido, nao defeito
  for (const f of ruins) { await abas[0].page.evaluate(t => window.renderAt(t), f / FPS); await new Promise(q => setTimeout(q, 60)); await abas[0].page.screenshot({ type: 'jpeg', quality: 92, path: path.join(QD, `q${String(f).padStart(4, '0')}.jpg`) }); }
}
const ff = spawn(ffmpeg, ['-loglevel', 'error', '-y', '-framerate', String(FPS), '-i', path.join(QD, 'q%04d.jpg'),
  '-vf', 'scale=in_range=pc:out_range=tv,format=yuv420p', '-color_range', 'tv',   // faixa de cor padrao: abre em qualquer player
  '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', mudo], { stdio: 'inherit' });
await new Promise(r => ff.on('close', r));
await Promise.all(abas.map(a => a.browser.close())); server.close();

// audio: cada fala posicionada no seu segundo
const ms = s => Math.round(s * 1000);
const filtro = ROTEIRO.map((r, i) => `[${i + 1}]adelay=${ms(r.ini)}:all=1[a${i}]`).join(';') + ';' +
  ROTEIRO.map((_, i) => `[a${i}]`).join('') + `amix=inputs=${ROTEIRO.length}:normalize=0,apad=whole_dur=${SECS}[o]`;
const mix = spawn(ffmpeg, ['-loglevel', 'error', '-y', '-i', mudo, ...ROTEIRO.flatMap(r => ['-i', r.arq + '.mp3']),
  '-filter_complex', filtro, '-map', '0:v', '-map', '[o]', '-c:v', 'copy', '-c:a', 'aac', '-t', String(SECS), OUT], { stdio: 'inherit' });
await new Promise(r => mix.on('close', r));
fs.rmSync(TMP, { recursive: true, force: true });
console.log('ok', OUT);
