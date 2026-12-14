# [CLAUDE-CODE-AUDIT]
# ID                 : 20261212-174554-76c0
# Tipo de item       : Script Python
# Autores            : luisgfr; MS125; Claude Code
# Titulo             : Base do cena.html da Segunda Vida
# Assunto            : Junta o motor do Nivel 1 com as pecas novas (pessoas, efeitos, cenarios) para montar os episodios
# Origem             : iniciativa do Claude
# Motivo             : Guardar no projeto o gerador que estava so no scratchpad, que pode ser apagado, para os proximos episodios
# Criado em          : 2026-12-12 17:45:54
# Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
# [/CLAUDE-CODE-AUDIT]
# monta o cena.html base de Segunda Vida: motor do Nivel 1 (utilidades, camera, interface, pos, legenda) + pecas novas
import io, re, sys, glob, os
S = os.path.dirname(os.path.abspath(__file__))
src = io.open(r'C:/Users/luisgfr/serie-nivel1/historias/nivel-1/ep08-nivel-1/cena.html', encoding='utf-8').read().split('\n')
L = lambda a, b: '\n'.join(src[a - 1:b])
def fn(name):   # funcao de uma linha so ou ate fechar chaves
    i = next(k for k, l in enumerate(src) if l.startswith('function ' + name + '('))
    out, depth = [], 0
    for l in src[i:]:
        out.append(l); depth += l.count('{') - l.count('}')
        if depth <= 0: break
    return '\n'.join(out)
head = L(1, 62).replace('<!-- Nivel 1 / Ep 08 "Nível 1" em 2D', '<!-- Segunda Vida / Ep 00 "base" em 2D')
head = head.replace("mix(c, '#2b1940', k);    // sombra puxada pro roxo (luz da manha)", "mix(c, '#161a2c', k);    // sombra puxada pro azul-escuro")
ui = '\n'.join(fn(n) for n in ['txt', 'panel', 'nameTag', 'bar', 'worldPlate', 'star', 'bigText', 'vignette', 'sparks', 'sysPanel', 'rays', 'flashbackLook', 'speedLines'])
pecas = []
for f in sorted(glob.glob(os.path.join(S, 'p*_*.txt'))):
    t = io.open(f, encoding='utf-8').read()
    t = re.sub(r'^// \[CLAUDE-CODE-AUDIT\].*?// \[/CLAUDE-CODE-AUDIT\]\n', '', t, flags=re.S)   # cabecalho do hook fica fora do html
    pecas.append(t)
cenas = io.open(sys.argv[1], encoding='utf-8').read() if len(sys.argv) > 1 else '// ================= cenas =================\nconst SC = [0, 1];\nlet FX;\nconst SHOTS = [(t) => {}];\n'
i0 = next(k for k, l in enumerate(src) if l.startswith('// ================= pos-processamento'))
tail = '\n'.join(src[i0:])
tail = tail.replace("ctx.globalCompositeOperation = 'source-over'; ctx.filter = 'none';\n  let i = SC", "ctx.globalCompositeOperation = 'source-over'; ctx.filter = 'none'; window.NOSUB = false;\n  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);   // limpa o quadro anterior\n  let i = SC")
tail = tail.replace("function subtitle(t) {\n", "function subtitle(t) {\n  if (window.NOSUB) { subEl.innerHTML = ''; return; }\n")
assert 'limpa o quadro' in tail and 'NOSUB) { subEl' in tail
out = head + '\n\n// ================= interface de jogo =================\n' + ui + '\n\n' + '\n'.join(pecas) + '\n' + cenas + '\n' + tail
dst = sys.argv[2] if len(sys.argv) > 2 else os.path.join(S, 'base.html')
io.open(dst, 'w', encoding='utf-8', newline='\n').write(out)
print('ok', dst, len(out.split('\n')), 'linhas')
