// [CLAUDE-CODE-AUDIT]
// ID                 : 20261222-162737-951b
// Tipo de item       : Modulo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Conferidor de lutas
// Assunto            : Lista erros de contato e monta folha densa de quadros
// Origem             : iniciativa do Claude
// Motivo             : O verificador antigo nao funciona nesta serie e a exigencia de coreografia pede conferencia automatica
// Criado em          : 2026-12-22 16:27:37
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// Confere as lutas de um episodio que usa _fonte/combate.js e, se pedir, monta uma folha densa de quadros.
// Uso: node conferir_luta__Claude_Code_MS125_luisgfr.mjs <pasta-do-episodio> [<saida.png> "ini-fim:quadros_por_segundo" [colunas=8]]
// Sem folha: lista os problemas (choque sem encostar, esquiva a toa, arma dentro do corpo, trecho parado...) com o segundo do episodio.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import puppeteer from 'puppeteer-core';
import { fileURLToPath } from 'node:url';
const [EPARG, OUT, FAIXA, COLS] = process.argv.slice(2);
if (!EPARG) { console.error('uso: node conferir_luta.mjs <pasta-do-episodio> [saida.png "ini-fim:fps" colunas]'); process.exit(1); }
const DIR = path.dirname(fileURLToPath(import.meta.url)), EP = path.resolve(EPARG);
const server = http.createServer((req, res) => { const f = path.join(DIR, decodeURIComponent(req.url.split('?')[0])); if (!f.startsWith(DIR) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': f.endsWith('.html') ? 'text/html' : f.endsWith('.js') ? 'text/javascript' : 'application/octet-stream' }); fs.createReadStream(f).pipe(res); });
await new Promise(r => server.listen(0, '127.0.0.1', r));
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=d3d11', '--window-size=1080,1920'] });
const p = await b.newPage(); await p.setViewport({ width: 1080, height: 1920 }); const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.evaluateOnNewDocument(() => { window.FALAS = []; });
await p.goto(`http://127.0.0.1:${server.address().port}/${path.relative(DIR, EP).replaceAll('\\', '/')}/cena.html?${Date.now()}`);
try { await p.waitForFunction('window.ready === true', { timeout: 20000 }); } catch { console.error('a cena nao carregou: ' + [...new Set(errs)].join(' | ')); await b.close(); server.close(); process.exit(3); }
if (!OUT) {
  const r = await p.evaluate(() => window.checaLutas ? window.checaLutas() : null); if (!r) console.log('esta cena nao usa combate.js'); let n = 0;
  for (const l of r || []) { console.log(`\n== ${l.nome}: comeca em ${l.ini} s, dura ${l.dur} s, ${l.eventos} golpes (${l.porOito} a cada 8 s); maior intervalo ${l.maiorVao[0]} s em ${l.maiorVao[1]} s`); for (const [e, t, m] of l.problemas) { console.log(`  ${e} s (luta ${t}): ${m}`); n++; } if (!l.problemas.length) console.log('  nenhum problema'); }
  console.log(`\ntotal: ${n} problema(s)`);
} else {
  const [, a, z, q] = FAIXA.match(/^([\d.]+)-([\d.]+):([\d.]+)$/), T = []; for (let i = 0; a * 1 + i / q <= z * 1 + 1e-6; i++) T.push(+(a * 1 + i / q).toFixed(3));
  await p.evaluate((T, C) => { const w = 300, h = 300, o = document.createElement('canvas'); o.id = 'folha'; o.width = C * w; o.height = Math.ceil(T.length / C) * h; const x = o.getContext('2d'), cv = document.querySelector('canvas'); T.forEach((t, i) => { window.renderAt(t); const X = i % C * w, Y = Math.floor(i / C) * h; x.drawImage(cv, 0, 270, 1080, 1080, X, Y, w, h); x.fillStyle = '#000'; x.fillRect(X, Y, 62, 20); x.fillStyle = '#ff0'; x.font = 'bold 15px Arial'; x.fillText(t.toFixed(2), X + 4, Y + 15); }); document.body.innerHTML = ''; document.body.style.cssText = 'margin:0;transform:none'; o.style.cssText = 'position:static;display:block'; document.body.append(o); }, T, +(COLS || 8));
  const d = await p.evaluate(() => document.getElementById('folha').toDataURL('image/png')); fs.writeFileSync(OUT, Buffer.from(d.split(',')[1], 'base64')); console.log('folha', OUT, T.length, 'quadros');
}
if (errs.length) console.log('ERROS: ' + [...new Set(errs)].join(' | ')); await b.close(); server.close();
