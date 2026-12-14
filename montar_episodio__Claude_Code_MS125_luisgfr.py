# [CLAUDE-CODE-AUDIT]
# ID                 : 20261212-173657-e1c1
# Tipo de item       : Script Python
# Autores            : luisgfr; MS125; Claude Code
# Titulo             : Montador de episodio (Padrao de Videos 1)
# Assunto            : Gera narracao que falta, confere palavras, calcula os tempos das cenas e monta cena.html e roteiro.json de um episodio
# Origem             : iniciativa do Claude
# Motivo             : A abertura fica numa subpasta do episodio e nao achava o voz.txt da historia, entao sairia com a voz feminina padrao
# Criado em          : 2026-12-12 15:07:11
# Ultima modificacao : 2026-12-12 17:36:57
# Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
# [/CLAUDE-CODE-AUDIT]
"""Monta um episodio do PADRAO DE VIDEOS 1 (ver padroes/PADRAO-DE-VIDEOS-1.md).

Le <pasta-ep>/falas.txt (uma fala por linha), gera a narracao que faltar (falas/fN.mp3 e .json),
usa a voz do <historia>/voz.txt se existir, confere palavras x tempos, calcula o inicio de cada cena (SC), monta o cena.html a partir de um
cena.html base trocando o bloco de cenas e grava o roteiro.json.

Uso:
  python montar_episodio__Claude_Code_MS125_luisgfr.py <pasta-ep> --base <cena.html> --cenas <fragmento.txt>
         --titulo "Ep 09 \"Nome\"" --destaque "palavra,palavra" [--pecas <fragmento.txt>] [--folga "8:.4,16:4.8"]

--cenas : texto que comeca em "// ================= cenas =================" e define SC e SHOTS;
          escreva "const SC = __SC__;" que o script poe os tempos calculados.
--pecas : (opcional) funcoes novas, inseridas antes do bloco de cenas (ficam para os proximos episodios).
--folga : segundos a mais em cenas especificas (cena:segundos), por exemplo a ultima, com o cartao final.
"""
import argparse, io, json, os, re, subprocess, sys

RAIZ = os.path.dirname(os.path.abspath(__file__))
NARRA = os.path.join(RAIZ, 'narracao__Claude_Code_MS125_luisgfr.py')
INI, FIM = '// ================= cenas =================', '// ================= pos-processamento'


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('ep'); ap.add_argument('--base', required=True); ap.add_argument('--cenas', required=True)
    ap.add_argument('--titulo', required=True); ap.add_argument('--destaque', required=True)
    ap.add_argument('--pecas'); ap.add_argument('--folga', default='')
    a = ap.parse_args()
    falas = [l.strip() for l in io.open(os.path.join(a.ep, 'falas.txt'), encoding='utf-8') if l.strip()]
    os.makedirs(os.path.join(a.ep, 'falas'), exist_ok=True); os.makedirs(os.path.join(a.ep, 'videos'), exist_ok=True)

    d = os.path.abspath(a.ep.rstrip('/\\'))
    for vz in (os.path.join(os.path.dirname(d), 'voz.txt'), os.path.join(os.path.dirname(os.path.dirname(d)), 'voz.txt')):   # voz da historia (episodio ou abertura)
        if os.path.exists(vz): os.environ['NARRACAO_VOZ'] = io.open(vz, encoding='utf-8').read().strip(); break
    print('voz:', os.environ.get('NARRACAO_VOZ', 'pt-BR-FranciscaNeural'))
    fins = []
    for i, fala in enumerate(falas, 1):
        arq = os.path.join(a.ep, 'falas', f'f{i}')
        if not os.path.exists(arq + '.json'):
            subprocess.run([sys.executable, NARRA, fala, arq], check=True, capture_output=True)
        ws = json.load(open(arq + '.json', encoding='utf-8'))
        if len(ws) != len(fala.split(' ')):   # mesma conta do render: tempos x palavras separadas por espaco
            sys.exit(f'fala {i}: {len(ws)} tempos x {len(fala.split(" "))} palavras ({fala}); apague falas/f{i}.* e reescreva a fala')
        fins.append(ws[-1]['t'] + ws[-1]['d'])

    folga = {int(c): float(s) for c, s in (x.split(':') for x in a.folga.split(',') if x)}
    SC = [0.0]
    for i, fim in enumerate(fins, 1):   # fala entra .2 s depois do corte (a 1a em .4) e a cena segura .55 s depois dela
        dur = (.4 + fim + .5) if i == 1 else (.2 + fim + .55)
        SC.append(round(SC[-1] + max(dur, 1.9) + folga.get(i, 0), 2))

    s = io.open(a.base, encoding='utf-8').read()
    p, q = s.index(INI), s.index(FIM)
    frag = io.open(a.cenas, encoding='utf-8').read().replace('\r\n', '\n')
    if '__SC__' not in frag: sys.exit('o fragmento de cenas precisa de "const SC = __SC__;"')
    pre = s[:p] + (io.open(a.pecas, encoding='utf-8').read().replace('\r\n', '\n') + '\n' if a.pecas else '')
    s = pre + frag.replace('__SC__', json.dumps(SC)) + '\n' + s[q:]
    s, n = re.subn(r"% [\d.]+\); requestAnimationFrame", f"% {SC[-1]}); requestAnimationFrame", s); assert n == 1, 'laco de previa nao achado'
    s, n = re.subn(r"const DESTAQUE = new Set\(\[.*?\]\);", 'const DESTAQUE = new Set([' + ', '.join(f"'{w.strip().lower()}'" for w in a.destaque.split(',')) + ']);', s); assert n == 1
    s = re.sub(r'<!-- (.*?) / [^\n]*? em 2D', lambda m: f'<!-- {m.group(1)} / {a.titulo} em 2D', s, count=1)
    io.open(os.path.join(a.ep, 'cena.html'), 'w', encoding='utf-8', newline='\n').write(s)

    rot = [[f, .4 if i == 0 else round(SC[i] + .2, 2)] for i, f in enumerate(falas)]
    io.open(os.path.join(a.ep, 'roteiro.json'), 'w', encoding='utf-8').write(
        '{\n  "segundos": %s,\n  "falas": [\n' % SC[-1] + ',\n'.join('    ' + json.dumps(x, ensure_ascii=False) for x in rot) + '\n  ]\n}\n')
    print(f'ok: {len(falas)} falas, {SC[-1]} s')
    print('cenas (inicio de cada uma):', SC)


if __name__ == '__main__':
    main()
