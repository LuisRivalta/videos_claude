# [CLAUDE-CODE-AUDIT]
# ID                 : 20261222-164511-9850
# Tipo de item       : Script Python
# Autores            : luisgfr; MS125; Claude Code
# Titulo             : Som do duelo
# Assunto            : Mistura vozes, plateia e efeitos no video
# Origem             : solicitacao do usuario
# Motivo             : Som guiado pelos eventos da cena, com trilha e aplauso
# Criado em          : 2026-12-22 16:10:52
# Ultima modificacao : 2026-12-22 16:45:11
# Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
# [/CLAUDE-CODE-AUDIT]
"""Som da Academia de Valen: vozes nos tempos da cena, plateia (murmurio e risadas de verdade, feitos com a narracao), zumbido
da espada magica e trilha propria (musica_valen); o resto vem do sons__ do projeto. Tudo segue o window.EVENTOS da cena.
Uso: python som_valen.py <pasta-do-ep> <mudo.mp4> <saida.mp4>   (le eventos.json, gravado pelo filmar snap)"""
import importlib.util, json, math, os, pathlib, random, subprocess, sys
from concurrent.futures import ThreadPoolExecutor

AQUI = pathlib.Path(__file__).resolve().parent
RAIZ = AQUI.parents[1]
spec = importlib.util.spec_from_file_location('sons', RAIZ / 'sons__Claude_Code_MS125_luisgfr.py')
S = importlib.util.module_from_spec(spec)
spec.loader.exec_module(S)
ep, mudo, saida = map(pathlib.Path, sys.argv[1:4])
if saida.exists():
    sys.exit(f'{saida} ja existe: escolha outro nome')
E = json.load(open(ep / 'eventos.json', encoding='utf-8'))
falas = json.load(open(ep / 'falas' / 'bocas.json', encoding='utf-8'))
cache = ep / 'sons_cache'
cache.mkdir(exist_ok=True)
DUR = E['duracao']
ff = lambda *a: subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', *map(str, a)], check=True)

# ------------------------------------------------ plateia: frases e risadas sobrepostas, abafadas e com eco de patio
GENTE = [('Francisca', '+18Hz', 'Hahaha! Olha só a espada dele!'), ('Antonio', '+14Hz', 'Hahaha! Isso aí tá toda enferrujada!'), ('Antonio', '-12Hz', 'Hahaha, ele não dura cinco segundos, hahaha!'),
         ('Francisca', '-8Hz', 'De onde saiu esse garoto? Hahaha!'), ('Antonio', '+30Hz', 'Acaba logo com ele, Cedric! Hahaha!'), ('Francisca', '+32Hz', 'Hahahaha! Coitado, hahaha!')]

if 'gente' in E:   # cada episodio pode ter as frases da sua plateia
    GENTE = [(v, tom, t) for (v, tom, _), t in zip(GENTE, E['gente'])]


def pessoa(i):
    v, tom, texto = GENTE[i]
    base = cache / f'gente{i}'
    if not base.with_suffix('.mp3').exists():
        subprocess.run([sys.executable, str(RAIZ / 'narracao__Claude_Code_MS125_luisgfr.py'), texto, str(base)], check=True, stdout=subprocess.DEVNULL, env={**os.environ, 'NARRACAO_VOZ': f'pt-BR-{v}Neural +6% {tom}'})
    return base.with_suffix('.mp3')


plateia = cache / 'plateia.wav'
if not plateia.exists():
    with ThreadPoolExecutor(6) as ex:
        arqs = list(ex.map(pessoa, range(len(GENTE))))
    rnd, ent, g = random.Random(4), [], []
    for a in arqs:
        ent += ['-stream_loop', '-1', '-t', '16', '-i', a]
    n = 0
    for i in range(len(arqs)):   # cada voz vira tres pessoas, com altura e atraso diferentes
        g.append(f'[{i}:a]aresample=48000,asplit=3' + ''.join(f'[p{i}{k}]' for k in range(3)))
        for k in range(3):
            g.append(f'[p{i}{k}]rubberband=pitch={rnd.uniform(.86, 1.22):.3f}:formant=shifted,adelay={int(rnd.uniform(0, 2600))},volume={rnd.uniform(.5, 1):.2f}[q{n}]')
            n += 1
    g.append(''.join(f'[q{i}]' for i in range(n)) + f'amix=inputs={n}:normalize=0,atrim=2.7:15,asetpts=PTS-STARTPTS,highpass=f=220,lowpass=f=2600,aecho=.8:.7:47|83|131:.4|.3|.2,loudnorm=I=-24:TP=-4,aresample=48000[o]')
    ff(*ent, '-filter_complex', ';'.join(g), '-map', '[o]', '-ac', '1', plateia)


# ------------------------------------------------ sons novos
def cristal(seed, dur, estalos, cauda):
    """Vidro/cristal rachando: estalos muito curtos e parciais agudos que somem depressa."""
    def faz(arq):
        r, n = random.Random(seed), int(dur * S.SR)
        x = [0.0] * n
        for t0, f in estalos:
            a = int(t0 * S.SR)
            for i in range(a, min(n, a + 900)):
                x[i] += f * r.uniform(-1, 1) * math.exp(-(i - a) / 120)
            for _ in range(9):
                w, q, g, fi = 6.28318 * r.uniform(3400, 11500) / S.SR, cauda * r.uniform(.6, 1.7), f * r.uniform(.1, .4), r.uniform(0, 6)
                for i in range(a, min(n, a + int(6 / q * S.SR))):
                    x[i] += g * math.exp(-q * (i - a) / S.SR) * math.sin(w * (i - a) + fi)
        S._grava(S._sala(x, .5), arq)
    return faz


def aplauso(arq):
    """Palmas: centenas de estalos curtos de ruido, cada um com o seu volume, que crescem e somem."""
    r, n = random.Random(12), int(2.6 * S.SR)
    x = [0.0] * n
    for _ in range(620):
        t = r.uniform(0, 2.5)
        a, f, q = int(t * S.SR), r.uniform(.1, .5) * min(1, t / .5, (2.5 - t) / .7 + .02), r.uniform(90, 260)
        for i in range(a, min(n, a + 900)):
            x[i] += f * r.uniform(-1, 1) * math.exp(-(i - a) / q)
    S._grava(S._sala(x, .4), arq)


S.TIPOS.update({
    'aplauso': aplauso,
    'zumbido': "aevalsrc=exprs='0.3*(sin(2*PI*220*t+1.5*sin(2*PI*6*t))+0.6*sin(2*PI*441*t)+0.35*sin(2*PI*1320*t+2*sin(2*PI*9*t))+0.2*sin(2*PI*2640*t))*(0.75+0.25*sin(2*PI*13*t))':d=9.6:s=48000,afade=t=in:d=0.5,afade=t=out:st=8.9:d=0.7",
    'zumbido2': "aevalsrc=exprs='0.3*(sin(2*PI*(220-9*t)*t+1.5*sin(2*PI*6*t))+0.5*sin(2*PI*441*t)+0.35*sin(2*PI*1320*t+2*sin(2*PI*9*t)))*(0.6+0.4*sin(2*PI*17*t))':d=2.7:s=48000,afade=t=in:d=0.6,afade=t=out:st=2.55:d=0.15",
    'crick': cristal(7, .35, [(0, .7), (.05, .4), (.11, .6), (.16, .3)], 38),
    'crack': cristal(8, .8, [(0, 1), (.03, .7), (.07, .8), (.12, .5), (.2, .6), (.27, .4)], 22),
    'parte': cristal(9, 1.7, [(0, 1.3), (.012, 1), (.04, .8), (.09, .6), (.15, .4)], 6),
    'tilinta': S.aco(77, 1.5, 3.4, [(0, 1), (.34, .5), (.52, .28), (.6, .16), (.66, .1)], chiado=.35, fmin=2300, fmax=9000, modos=22),
    'apaga': "aevalsrc=exprs='0.5*sin(2*PI*(420*exp(-2.6*t))*t)*exp(-3*t)':d=0.9:s=48000",
    'vento_patio': f"anoisesrc=d=9:c=pink:a=0.7:r=48000:seed=40,bandpass=f=480:width_type=h:w=420,tremolo=f=0.3:d=0.5,afade=t=in:d=1.6,afade=t=out:st=7.4:d=1.6",
})
S.GANHO.update({'aplauso': .5, 'zumbido': .1, 'zumbido2': .22, 'crick': .6, 'crack': .75, 'parte': .85, 'tilinta': .5, 'apaga': .35, 'vento_patio': .16})
ev = E['sons']   # [segundo, tipo, volume opcional]; quem manda nos tempos e a cena
json.dump(ev, open(ep / 'sons.json', 'w'))
json.dump({'segundos': DUR}, open(ep / 'roteiro.json', 'w'))
for tipo in {e[1] for e in ev}:   # os da casa sao gerados aqui para nao faltar nenhum
    if not (cache / f'{tipo}.wav').exists():
        S.gerar('ffmpeg', S.TIPOS[tipo], str(cache / f'{tipo}.wav'))
if '--so-sons' in sys.argv:
    sys.exit()

# ------------------------------------------------ vozes + plateia (abaixa na fala e cala no choque)
ent, g, mix = ['-i', mudo], [], []
for i, f in enumerate(falas):
    ent += ['-i', ep / 'falas' / f'f{i + 1}.wav']
    eco = '' if f['quem'] == 'narrador' else ',aecho=.9:.6:38|71:.10|.06,volume=1.7'   # quem esta na arena ganha um pouco de patio; o narrador fica seco
    g.append(f'[{i + 1}:a]aresample=48000{eco},adelay={int(E["falas"][i] * 1000)}:all=1[v{i}]')
    mix.append(f'[v{i}]')
k = len(falas) + 1
ent += ['-stream_loop', '-1', '-i', plateia]
fala = '+'.join(f'between(t,{E["falas"][i]:.2f},{E["falas"][i] + f["dur"]:.2f})' for i, f in enumerate(falas))
nivel = E['plateia'] + [[DUR + 9, E['plateia'][-1][1]]]   # [segundo, volume]: passa de um para o outro em 0,4 s
curva = str(nivel[0][1]) + ''.join(f'+({b[1] - a[1]:.3f})*clip((t-{b[0]:.2f})/.4,0,1)' for a, b in zip(nivel, nivel[1:]))
g.append(f"[{k}:a]volume='({curva})*if({fala},.55,1)':eval=frame[pl]")
musica = cache / 'musica.wav'
subprocess.run(['py', '-3.14', str(AQUI / 'musica_valen__Claude_Code_MS125_luisgfr.py'), str(ep / 'eventos.json'), str(musica)], check=True, stdin=subprocess.DEVNULL)
ent += ['-i', musica]
g.append(f"[{k + 1}:a]aresample=48000,volume='if({fala},.42,.8)':eval=frame[mu]")
g.append(''.join(mix) + f'[pl][mu]amix=inputs={len(mix) + 2}:normalize=0:duration=longest,apad=whole_dur={DUR},atrim=0:{DUR},alimiter=limit=.95:level=disabled[o]')
tmp = cache / 'com_voz.mp4'
ff(*ent, '-filter_complex', ';'.join(g), '-map', '0:v', '-map', '[o]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-ac', '1', '-t', DUR, tmp)
sys.argv = ['sons', 'ffmpeg', str(ep), str(tmp), str(saida), '--trilha', 'nenhuma']
S.main()
