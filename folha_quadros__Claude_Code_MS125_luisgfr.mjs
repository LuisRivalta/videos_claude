// [CLAUDE-CODE-AUDIT]
// ID                 : 20261212-150847-070b
// Tipo de item       : Modulo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Folha de quadros para revisao
// Assunto            : Desenha segundos escolhidos de um cena.html numa grade PNG e lista erros de JavaScript
// Origem             : iniciativa do Claude
// Motivo             : A revisao por quadros faz parte do Padrao de Videos 1 que o usuario pediu documentado; a folha so existia na pasta temporaria e dependia de servidor manual
// Criado em          : 2026-12-12 15:07:30
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// Folha de quadros para revisar um episodio do PADRAO DE VIDEOS 1 antes de renderizar.
// Uso: node folha_quadros__Claude_Code_MS125_luisgfr.mjs <pasta-do-episodio> <saida.png> "1.5,4,7.2,..."
// Abre o cena.html no Chrome (servidor proprio na raiz do projeto), desenha cada segundo pedido numa
// grade de 2 colunas (540x960 cada) e diz "sem erros" ou os erros de JavaScript de cada quadro.
// A legenda nao aparece na folha (so no video): confira texto e placas de interface.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';
import { fileURLToPath } from 'node:url';

const [EPARG, OUT, TS] = process.argv.slice(2);
if (!TS) { console.error('uso: node folha_quadros.mjs <pasta-do-episodio> <saida.png> "t1,t2,..."'); process.exit(1); }
const DIR = path.dirname(fileURLToPath(import.meta.url));
const EP = path.resolve(EPARG);
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript' };
const server = http.createServer((req, res) => {
  const f = path.join(DIR, decodeURIComponent(req.url.split('?')[0]));
  if (!f.startsWith(DIR) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));

const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=d3d11', '--window-size=1080,1920'] });
const p = await b.newPage(); await p.setViewport({ width: 1080, height: 1920 });
const errs = [];
p.on('pageerror', e => errs.push(e.message));
p.on('console', m => m.type() === 'error' && !m.text().includes('404') && errs.push(m.text()));
await p.evaluateOnNewDocument(() => { window.FALAS = []; });
await p.goto(`http://127.0.0.1:${server.address().port}/${path.relative(DIR, EP).replaceAll('\\', '/')}/cena.html?${Date.now()}`);
await p.waitForFunction('window.ready === true');
await p.evaluate((list) => {
  const cols = 2, w = 540, h = 960, rows = Math.ceil(list.length / cols);
  const sh = document.createElement('canvas'); sh.width = cols * w; sh.height = rows * h; const g = sh.getContext('2d');
  const src = document.getElementById('c');
  list.forEach((t, i) => {
    try { window.renderAt(t); } catch (e) { console.error('t=' + t + ' ' + e.message + ' ' + e.stack.split('\n')[1]); }
    g.drawImage(src, (i % cols) * w, Math.floor(i / cols) * h, w, h);
    g.fillStyle = '#ff0'; g.font = 'bold 22px Arial'; g.fillText('t=' + t, (i % cols) * w + 6, Math.floor(i / cols) * h + 24);
  });
  document.body.innerHTML = ''; document.body.style.transform = 'none'; document.body.appendChild(sh);
  sh.style.position = 'absolute'; sh.style.left = '0'; sh.style.top = '0'; sh.id = 'sheet';
}, TS.split(',').map(Number));
await (await p.$('#sheet')).screenshot({ path: OUT });
console.log(errs.join('\n') || 'sem erros');
await b.close(); server.close();
