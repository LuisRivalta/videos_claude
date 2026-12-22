# [CLAUDE-CODE-AUDIT]
# ID                 : 20261222-164510-92e5
# Tipo de item       : Script Python
# Autores            : luisgfr; MS125; Claude Code
# Titulo             : Vozes por personagem
# Assunto            : Gera cada fala com tom e timbre proprios
# Origem             : solicitacao do usuario
# Motivo             : Vozes do instrutor e do diretor e geracao em paralelo
# Criado em          : 2026-12-22 15:58:19
# Ultima modificacao : 2026-12-22 16:45:10
# Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
# [/CLAUDE-CODE-AUDIT]
"""Vozes por personagem: gera cada fala, muda tom e timbre e mede a abertura da boca.
Uso: python voz_personagens.py <pasta-do-ep>
falas.txt tem uma fala por linha: personagem|texto. Saida: falas/fN.wav, falas/fN.json (palavras) e
falas/bocas.json (personagem, duracao e volume a cada 1/30 s, que abre a boca do boneco)."""
import json, os, pathlib, subprocess, sys, wave, array
from concurrent.futures import ThreadPoolExecutor

AQUI = pathlib.Path(__file__).resolve().parent
NARRACAO = AQUI.parents[1] / 'narracao__Claude_Code_MS125_luisgfr.py'
# voz (nome, ritmo, tom) e timbre: fator do rubberband que move tom e formantes juntos (1 = sem mexer; <1 = corpo maior)
VOZES = {
    'narrador': ('pt-BR-AntonioNeural -3% -4Hz', 1.0),
    'kael': ('pt-BR-AntonioNeural -10% -6Hz', .915),
    'cedric': ('pt-BR-AntonioNeural -4% +16Hz', 1.085),
    'julian': ('pt-BR-AntonioNeural -6% +4Hz', 1.04),
    'amigo': ('pt-BR-AntonioNeural +8% +22Hz', 1.15),
    'lyra': ('pt-BR-FranciscaNeural -6% -4Hz', .97),
    'instrutor': ('pt-BR-AntonioNeural -8% -16Hz', .87),
    'diretor': ('pt-BR-AntonioNeural -16% -10Hz', .94),
}


def fala(ep, n, linha):
    quem, texto = linha.split('|', 1)
    voz, timbre = VOZES[quem]
    base = ep / 'falas' / f'f{n}'
    marca = base.with_suffix('.txt')   # so gera de novo quando o texto ou a voz muda
    if not marca.exists() or marca.read_text('utf-8') != f'{voz} {timbre}|{texto}':
        subprocess.run([sys.executable, str(NARRACAO), texto, str(base)], check=True, stdout=subprocess.DEVNULL, stdin=subprocess.DEVNULL, env={**os.environ, 'NARRACAO_VOZ': voz})
        filtro = (f'rubberband=pitch={timbre}:formant=shifted,' if timbre != 1 else '') + 'loudnorm=I=-18:TP=-2:LRA=7,aresample=48000'
        subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', f'{base}.mp3', '-af', filtro, '-ac', '1', f'{base}.wav'], check=True)
        marca.write_text(f'{voz} {timbre}|{texto}', 'utf-8')
    with wave.open(f'{base}.wav') as w:
        x = array.array('h', w.readframes(w.getnframes()))
    rms = [(sum(v * v for v in x[i:i + 1600:4]) / 400) ** .5 for i in range(0, len(x) - 1600, 1600)]
    topo = sorted(rms)[int(len(rms) * .95)]
    pal = json.load(open(f'{base}.json', encoding='utf-8'))
    return {'quem': quem, 'texto': texto, 'dur': round(pal[-1]['t'] + pal[-1]['d'], 3), 'palavras': pal, 'boca': [round(min(1, v / topo), 2) for v in rms]}


def main(ep):
    ep = pathlib.Path(ep)
    linhas = (ep / 'falas.txt').read_text('utf-8').strip().splitlines()
    with ThreadPoolExecutor(4) as ex:
        bocas = list(ex.map(lambda a: fala(ep, *a), enumerate(linhas, 1)))
    for n, b in enumerate(bocas, 1):
        assert len(b['palavras']) == len(b['texto'].split()), f'fala {n}: a voz devolveu outra quantidade de palavras'
        print(n, b['quem'], b['dur'], 's')
    (ep / 'falas' / 'bocas.json').write_text(json.dumps(bocas, ensure_ascii=False), 'utf-8')


main(sys.argv[1])
