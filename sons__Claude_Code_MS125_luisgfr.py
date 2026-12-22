# [CLAUDE-CODE-AUDIT]
# ID                 : 20261222-153935-e6d8
# Tipo de item       : Script Python
# Autores            : luisgfr; MS125; Claude Code
# Titulo             : Efeitos sonoros e trilha em codigo
# Assunto            : Gera golpe, clang, whoosh, rugido, fogo etc. com o ffmpeg e mistura no video com trilha que abaixa sob a narracao
# Origem             : solicitacao do usuario
# Motivo             : Adicionar sintese sonora de socos, impacto pesado, bastao de ferro, pedra rachando, chuva e descargas eletricas de raio/trovao
# Criado em          : 2026-12-17 08:32:15
# Ultima modificacao : 2026-12-22 15:39:35
# Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
# [/CLAUDE-CODE-AUDIT]
"""Efeitos sonoros e trilha gerados em codigo (so ffmpeg, nenhum arquivo de audio baixado).

Uso:
  python sons__Claude_Code_MS125_luisgfr.py <ffmpeg> <pasta-ep> <video-entrada.mp4> <video-saida.mp4> [--trilha tensa|nenhuma] [--sfx 1.0]

Le <pasta-ep>/sons.json: lista de [segundo, tipo] ou [segundo, tipo, ganho] (gerado pelo
checar_cenas a partir de window.SONS da cena, ou escrito a mao). Tipos: golpe, clang, whoosh,
corte, rugido, fogo, estouro, queda, passo, lamina1-3 (espada x espada), aparada1-2 (idem,
escorregando), vento1-3 (golpe no ar), corte_final, raspada (laminas travadas), clique (guarda/bainha). 'clang' soa como sino: nao usar em espada.
A trilha (drone grave e tenso) abaixa sozinha quando a narracao fala (sidechain).
A narracao do video fica no mesmo volume; o video nao e recodificado.
"""
import array
import json
import math
import os
import random
import subprocess
import sys
import wave

SR = 48000

# cada tipo: grafo do lavfi que gera o som (mono, 48 kHz). [a][b] amix = camadas.
TIPOS = {
    'golpe': "aevalsrc=exprs='0.9*sin(2*PI*(45+90*exp(-25*t))*t)*exp(-10*t)':d=0.6:s=48000[a];"
             "anoisesrc=d=0.15:c=brown:a=0.8:r=48000,lowpass=f=900,afade=t=out:st=0:d=0.15[b];[a][b]amix=inputs=2:normalize=0",
    'clang': "aevalsrc=exprs='0.45*(sin(2*PI*523*t)*exp(-3*t)+0.7*sin(2*PI*1347*t)*exp(-4*t)+0.5*sin(2*PI*2211*t)*exp(-5*t)+0.35*sin(2*PI*3187*t)*exp(-7*t))':d=1.6:s=48000[a];"
             "anoisesrc=d=0.05:c=white:a=0.9:r=48000,highpass=f=2000[b];[a][b]amix=inputs=2:normalize=0",
    'whoosh': "anoisesrc=d=0.5:c=pink:a=1:r=48000,highpass=f=300,lowpass=f=2500,afade=t=in:st=0:d=0.3:curve=exp,afade=t=out:st=0.3:d=0.2",
    'corte': "anoisesrc=d=0.25:c=white:a=0.9:r=48000,highpass=f=1800,afade=t=in:d=0.12,afade=t=out:st=0.12:d=0.13[a];"
             "aevalsrc=exprs='0.25*sin(2*PI*2600*t)*exp(-12*t)':d=0.4:s=48000[b];[a][b]amix=inputs=2:normalize=0",
    'rugido': "aevalsrc=exprs='0.5*(sin(2*PI*58*t+3*sin(2*PI*6*t))+0.6*sin(2*PI*116*t+2*sin(2*PI*7*t))+0.4*sin(2*PI*174*t))*(0.6+0.4*sin(2*PI*11*t))':d=2.2:s=48000,"
              "afade=t=in:d=0.25,afade=t=out:st=1.5:d=0.7[a];"
              "anoisesrc=d=2.2:c=brown:a=0.7:r=48000,lowpass=f=700,afade=t=in:d=0.25,afade=t=out:st=1.5:d=0.7[b];[a][b]amix=inputs=2:normalize=0",
    'fogo': "anoisesrc=d=1.4:c=pink:a=0.8:r=48000,lowpass=f=1500,highpass=f=120,afade=t=in:d=0.1,afade=t=out:st=0.6:d=0.8",
    'estouro': "aevalsrc=exprs='0.9*sin(2*PI*(38+60*exp(-8*t))*t)*exp(-3.5*t)':d=1.4:s=48000[a];"
               "anoisesrc=d=1.2:c=brown:a=1:r=48000,lowpass=f=400,afade=t=out:st=0:d=1.2[b];[a][b]amix=inputs=2:normalize=0",
    'queda': "aevalsrc=exprs='0.9*sin(2*PI*(32+50*exp(-12*t))*t)*exp(-5*t)':d=1.0:s=48000[a];"
             "anoisesrc=d=0.5:c=brown:a=0.9:r=48000,lowpass=f=500,afade=t=out:st=0:d=0.5[b];[a][b]amix=inputs=2:normalize=0",
    'passo': "aevalsrc=exprs='0.5*sin(2*PI*(70+60*exp(-40*t))*t)*exp(-25*t)':d=0.2:s=48000",
}


def _grava(x, arq, pico=.9):
    m = max(abs(v) for v in x) or 1
    with wave.open(arq, 'wb') as w:
        w.setnchannels(1), w.setsampwidth(2), w.setframerate(SR)
        w.writeframes(array.array('h', (int(v / m * pico * 32767) for v in x)).tobytes())


def _passa(x, f0, f1, q=.8):
    """Filtro passa-banda cujo centro vai de f0 a f1 (f1 pode ser uma funcao de 0..1)."""
    lo = bd = 0.0
    n, y = len(x), []
    for i, v in enumerate(x):
        fc = f1(i / n) if callable(f1) else f0 + (f1 - f0) * i / n
        a = 2 * math.sin(math.pi * min(fc, 7800) / SR)
        lo += a * bd
        bd += a * (v - lo - q * bd)
        y.append(bd * q)
    return y


def _sala(x, k):
    """Primeiras reflexoes curtas: tira a batida do 'vacuo' sem virar eco."""
    y = list(x)
    for ms, g in ((11, .30), (19, .24), (31, .19), (47, .14), (68, .10), (93, .07)):
        d = int(ms * SR / 1000)
        for i in range(d, len(x)):
            y[i] += k * g * x[i - d]
    return y


def aco(seed, dur, queda, contatos, chiado=.8, fmin=2900, fmax=9800, modos=44):
    """Aco contra aco por sintese modal. Perfil medido em gravacoes de referencia (22/12/2026): energia
    quase toda entre 3 e 9 kHz, nada de grave, -5 dB em 50 ms, -10 em 100, -18 em 200, -27 em 300.
    contatos = [(segundo, forca)]: as laminas quicam uma na outra, nao batem uma vez so."""
    def faz(arq):
        rnd = random.Random(seed)
        n = int(dur * SR)
        x = [0.0] * n
        for i in range(modos):
            u = (i + rnd.random()) / modos
            fr = fmin * (fmax / fmin) ** u
            amp = rnd.uniform(.15, 1) ** 1.6 * (1.25 - .55 * abs(u - .45))
            r = queda * (.62 + 1.5 * u) * rnd.uniform(.8, 1.25)
            for t0, forca in contatos:
                a, w0, fase = int(t0 * SR), 2 * math.pi * fr * rnd.uniform(.997, 1.003) / SR, rnd.uniform(0, 6.28)
                d, env = math.exp(-r / SR), amp * forca
                for k in range(a, n):
                    env *= d
                    if env < 1e-4:
                        break
                    x[k] += env * min(1, (k - a) / 30) * math.sin(w0 * (k - a) + fase)
        ru = [0.0] * n
        for t0, forca in contatos:
            a, d, env = int(t0 * SR), math.exp(-38 / SR), forca
            for k in range(a, n):
                env *= d
                if env < 1e-3:
                    break
                ru[k] += env * rnd.uniform(-1, 1)
        ru = _passa(ru, 5600, 4600, .9)
        ex, er = (max(map(abs, v)) or 1 for v in (x, ru))
        y = _sala([a / ex + chiado * b / er for a, b in zip(x, ru)], .8)
        fim = int(.05 * SR)
        _grava([v * min(1, (n - i) / fim) for i, v in enumerate(y)], arq)
    return faz


def vento(seed, dur, f0, f1, metal=0.0):
    """Lamina cortando o ar: ruido numa faixa estreita que sobe e desce. metal > 0 deixa um fio de aco no fim."""
    def faz(arq):
        rnd = random.Random(seed)
        n = int(dur * SR)
        cur = lambda k: f0 + (f1 - f0) * math.sin(math.pi * min(1, k * 1.15)) ** 2
        env = [math.sin(math.pi * (i / n) ** .8) ** 2.2 for i in range(n)]
        r = [rnd.uniform(-1, 1) for _ in range(n)]
        a, b = _passa(r, 0, cur, .35), _passa(r, 0, lambda k: cur(k) * 2.6, .5)
        y = [e * (p + .45 * q) for e, p, q in zip(env, a, b)]
        if metal:
            m = max(map(abs, y))
            ms = [(rnd.uniform(4200, 9500), rnd.uniform(.3, 1), rnd.uniform(5, 11)) for _ in range(16)]
            for i in range(int(.12 * SR), n):
                t = i / SR - .12
                y[i] += m * metal * min(1, t / .02) * sum(g * math.exp(-q * t) * math.sin(6.28318 * fr * t) for fr, g, q in ms) / 5
        _grava(_sala(y, .5), arq)
    return faz


# lamina1-3: batida; aparada1-2: a lamina escorrega na outra e canta mais; vento1-3: golpe no ar; corte_final: o golpe unico
TIPOS.update({
    'lamina1': aco(3, .75, 7.5, [(0, 1), (.017, .55), (.041, .25)]),
    'lamina2': aco(14, .75, 8.0, [(0, 1), (.026, .6)], fmin=3200),
    'lamina3': aco(27, .75, 7.0, [(0, .8), (.012, 1), (.052, .3)], fmin=2700, fmax=9200),
    'aparada1': aco(41, 1.3, 3.6, [(0, 1), (.02, .7), (.045, .6), (.075, .45), (.11, .3)], chiado=1.1),
    'aparada2': aco(52, 1.3, 3.9, [(0, .9), (.015, 1), (.05, .5), (.09, .4)], chiado=1.1, fmin=3100),
    'vento1': vento(1, .26, 420, 1500), 'vento2': vento(2, .22, 520, 1900), 'vento3': vento(3, .34, 320, 1150),
    'corte_final': vento(9, .95, 500, 3000, metal=.55),
})
TIPOS['raspada'] = ("anoisesrc=d=0.55:c=white:a=0.9:r=48000:seed=5,bandpass=f=5200:width_type=h:w=3800,tremolo=f=38:d=0.6,afade=t=in:d=0.05,afade=t=out:st=0.15:d=0.4")
TIPOS['clique'] = ("anoisesrc=d=0.06:c=white:a=0.9:r=48000:seed=8,highpass=f=1800,volume='exp(-130*t)':eval=frame[a];"
                   "aevalsrc=exprs='0.5*sin(2*PI*900*t)*exp(-110*t)+0.25*sin(2*PI*3900*t)*exp(-70*t)':d=0.12:s=48000[b];[a][b]amix=inputs=2:normalize=0")
# madeira: cabo de lanca partindo (estalos curtos, sem canto); agua: objeto caindo no rio; rio e neve: ambiente (5 s)
TIPOS['madeira'] = aco(61, .4, 34, [(0, 1), (.007, .8), (.019, .6), (.034, .35), (.055, .2)], chiado=.55, fmin=260, fmax=3400, modos=30)
TIPOS['agua'] = ("anoisesrc=d=0.7:c=pink:a=1:r=48000:seed=12,highpass=f=350,lowpass=f=3200,afade=t=in:d=0.02,afade=t=out:st=0.08:d=0.6:curve=exp[a];"
                 "aevalsrc=exprs='0.5*sin(2*PI*(180+700*t)*t)*exp(-14*t)':d=0.7:s=48000[b];[a][b]amix=inputs=2:normalize=0")
TIPOS['rio'] = "anoisesrc=d=5:c=pink:a=0.8:r=48000:seed=21,highpass=f=180,lowpass=f=1800,tremolo=f=0.7:d=0.25,afade=t=in:d=0.35,afade=t=out:st=4.3:d=0.7"
TIPOS['neve'] = "anoisesrc=d=3.1:c=pink:a=0.8:r=48000:seed=33,bandpass=f=520:width_type=h:w=420,tremolo=f=0.45:d=0.5,afade=t=in:d=0.4,afade=t=out:st=2.3:d=0.75"


def festa(arq):
    """Tambor e flauta de festa de vila (escala pentatonica), 6 s: a cena corta a musica no meio."""
    rnd = random.Random(7)
    n = int(6 * SR)
    x = [0.0] * n
    for k in range(15):
        a, f = int(k * .4 * SR), 1.0 if k % 4 == 0 else .55
        for i in range(a, min(n, a + int(.3 * SR))):
            t = (i - a) / SR
            x[i] += f * .9 * math.sin(6.28318 * (72 + 60 * math.exp(-30 * t)) * t) * math.exp(-11 * t)
    t0 = .4
    for f, d in [(880, .4), (988, .4), (1175, .8), (988, .4), (880, .4), (740, .8), (659, .4), (740, .4), (880, 1.2)]:
        a = int(t0 * SR)
        for i in range(a, min(n, a + int(d * SR))):
            t = (i - a) / SR
            e = min(1, t / .04) * min(1, (d - t) / .06)
            x[i] += .2 * e * (math.sin(6.28318 * f * t + .25 * math.sin(6.28318 * 5.5 * t)) + .25 * math.sin(6.28318 * 2 * f * t) + .12 * rnd.uniform(-1, 1))
        t0 += d
    _grava(x, arq, .8)


# tranca: barra de madeira pesada; tambor: batida grave de abertura; rebobina: fita voltando; festa: musica da vila
TIPOS['tranca'] = aco(71, .5, 20, [(0, 1), (.03, .6), (.08, .3)], chiado=.35, fmin=110, fmax=1300, modos=26)
TIPOS['tambor'] = "aevalsrc=exprs='0.95*sin(2*PI*(52+70*exp(-22*t))*t)*exp(-4*t)':d=1.3:s=48000"
TIPOS['rebobina'] = ("aevalsrc=exprs='0.25*sin(2*PI*(500+1500*t+350*sin(2*PI*13*t))*t)':d=1.2:s=48000[a];anoisesrc=d=1.2:c=pink:a=0.6:r=48000:seed=4,highpass=f=900,tremolo=f=17:d=0.8[b];"
                     "[a][b]amix=inputs=2:normalize=0,afade=t=in:d=0.08,afade=t=out:st=0.95:d=0.25")
TIPOS['festa'] = festa

# --- Sons de luta corpo-a-corpo de anime, bastao de ferro, concreto rachando e relampagos (Killua vs Kashimo) ---
TIPOS['soco1'] = ("aevalsrc=exprs='0.95*sin(2*PI*(62+130*exp(-38*t))*t)*exp(-16*t)':d=0.35:s=48000[a];"
                  "anoisesrc=d=0.09:c=white:a=0.95:r=48000:seed=81,bandpass=f=1900:width_type=h:w=2200,afade=t=out:st=0:d=0.09:curve=exp[b];[a][b]amix=inputs=2:normalize=0")
TIPOS['soco2'] = ("aevalsrc=exprs='0.95*sin(2*PI*(54+150*exp(-42*t))*t)*exp(-15*t)':d=0.38:s=48000[a];"
                  "anoisesrc=d=0.10:c=pink:a=1.0:r=48000:seed=82,bandpass=f=1450:width_type=h:w=1800,afade=t=out:st=0:d=0.10:curve=exp[b];[a][b]amix=inputs=2:normalize=0")
TIPOS['soco3'] = ("aevalsrc=exprs='0.98*sin(2*PI*(48+175*exp(-34*t))*t)*exp(-13*t)':d=0.45:s=48000[a];"
                  "anoisesrc=d=0.12:c=white:a=0.95:r=48000:seed=83,bandpass=f=2400:width_type=h:w=2600,afade=t=out:st=0:d=0.12:curve=exp[b];[a][b]amix=inputs=2:normalize=0")
TIPOS['impacto_pesado'] = ("aevalsrc=exprs='1.0*sin(2*PI*(34+110*exp(-16*t))*t)*exp(-4.2*t)':d=1.25:s=48000[a];"
                           "anoisesrc=d=0.55:c=brown:a=1.0:r=48000:seed=84,lowpass=f=650,afade=t=out:st=0.04:d=0.51[b];"
                           "anoisesrc=d=0.14:c=white:a=0.9:r=48000:seed=85,highpass=f=1600,afade=t=out:st=0:d=0.14:curve=exp[c];[a][b][c]amix=inputs=3:normalize=0")
TIPOS['bastao'] = aco(86, .55, 13.0, [(0, 1), (.014, .65), (.038, .35)], chiado=.65, fmin=420, fmax=3800, modos=34)
TIPOS['pedra'] = aco(87, .75, 22.0, [(0, 1), (.022, .85), (.055, .7), (.095, .5), (.15, .35), (.22, .2)], chiado=.9, fmin=140, fmax=2400, modos=32)
TIPOS['chuva'] = "anoisesrc=d=5.2:c=pink:a=0.65:r=48000:seed=88,bandpass=f=1650:width_type=h:w=2400,afade=t=in:d=0.35,afade=t=out:st=4.5:d=0.7"


def raio_sint(seed, dur, grave=False):
    """Descarga eletrica de alta voltagem: estalos agudos de arco voltaico + zumbido de plasma (+ trovao grave opcional)."""
    def faz(arq):
        rnd = random.Random(seed)
        n = int(dur * SR)
        x = [0.0] * n
        n_snaps = int(dur * 26)
        for _ in range(n_snaps):
            t0 = int(rnd.uniform(0, dur * 0.82) * SR)
            amp = rnd.uniform(0.35, 1.0)
            dec = math.exp(-rnd.uniform(180, 420) / SR)
            fr = rnd.uniform(2200, 7600)
            w0 = 2 * math.pi * fr / SR
            env = amp
            for k in range(t0, min(n, t0 + int(0.045 * SR))):
                env *= dec
                x[k] += env * (0.65 * rnd.uniform(-1, 1) + 0.55 * math.sin(w0 * (k - t0)))
        for i in range(n):
            t = i / SR
            e = min(1.0, t / 0.015) * math.exp(-t * (2.2 if grave else 4.8))
            hum = 0.35 * math.sin(2 * math.pi * 120 * t + 1.8 * math.sin(2 * math.pi * 60 * t))
            if grave:
                hum += 0.75 * math.sin(2 * math.pi * (42 + 58 * math.exp(-9 * t)) * t) * math.exp(-2.8 * t)
            x[i] += e * hum
        _grava(_sala(x, .55), arq, .92)
    return faz


TIPOS['raio_curto'] = raio_sint(91, 0.42, grave=False)
TIPOS['trovao'] = raio_sint(92, 1.35, grave=True)

# ganho padrao de cada tipo (relativo; a narracao fica em 1.0)
GANHO = {'golpe': .55, 'clang': .45, 'whoosh': .35, 'corte': .4, 'rugido': .6, 'fogo': .3, 'estouro': .6, 'queda': .6, 'passo': .3, 'raspada': .25, 'clique': .5,
         'aparada1': .6, 'aparada2': .6, 'corte_final': .7, 'madeira': .8, 'agua': .5, 'rio': .25, 'neve': .35, 'tranca': .8, 'tambor': .7, 'rebobina': .35, 'festa': .3,
         'soco1': .72, 'soco2': .75, 'soco3': .80, 'impacto_pesado': .92, 'bastao': .75, 'pedra': .70, 'chuva': .26, 'raio_curto': .68, 'trovao': .88,
         **{f'lamina{i}': .65 for i in (1, 2, 3)}, **{f'vento{i}': .4 for i in (1, 2, 3)}}


def trilha_grafo(dur):
    return ("aevalsrc=exprs='0.18*(sin(2*PI*55*t)+0.7*sin(2*PI*82.41*t)+0.4*sin(2*PI*110*t+0.5*sin(2*PI*0.2*t)))*(0.75+0.25*sin(2*PI*0.13*t))':"
            f"d={dur:.2f}:s=48000[a];anoisesrc=d={dur:.2f}:c=brown:a=0.25:r=48000,lowpass=f=300[b];"
            f"[a][b]amix=inputs=2:normalize=0,afade=t=in:d=3,afade=t=out:st={max(0, dur - 3):.2f}:d=3")


def gerar(ff, grafo, saida):
    if callable(grafo):
        return grafo(saida)
    subprocess.run([ff, '-v', 'error', '-y', '-filter_complex', grafo + '[o]', '-map', '[o]', '-ac', '1', '-ar', str(SR), saida], check=True)


def main():
    args = sys.argv[1:]
    if len(args) < 4:
        sys.exit(__doc__)
    ff, ep, vin, vout = args[:4]
    trilha = 'tensa'
    gsfx = 1.0
    if '--trilha' in args:
        trilha = args[args.index('--trilha') + 1]
    if '--sfx' in args:
        gsfx = float(args[args.index('--sfx') + 1])
    if os.path.exists(vout):
        sys.exit(f'{vout} ja existe: escolha outro nome (nunca sobrescrever video)')
    sons = json.load(open(os.path.join(ep, 'sons.json'), encoding='utf-8')) if os.path.exists(os.path.join(ep, 'sons.json')) else []
    dur = json.load(open(os.path.join(ep, 'roteiro.json'), encoding='utf-8'))['segundos']
    cache = os.path.join(ep, 'sons_cache')
    os.makedirs(cache, exist_ok=True)
    for tipo in {s[1] for s in sons}:
        if tipo not in TIPOS:
            sys.exit(f'tipo de som desconhecido: {tipo} (conhecidos: {", ".join(TIPOS)})')
        arq = os.path.join(cache, tipo + '.wav')
        if not os.path.exists(arq):
            gerar(ff, TIPOS[tipo], arq)
    entradas = ['-i', vin]
    # tudo em mono: a narracao do render e mono, e converter pra estereo baixa 3 dB (lei de pan do ffmpeg)
    partes = ['[0:a]aformat=sample_rates=48000:channel_layouts=mono,asplit=2[nar][key]']
    mix = ['[nar]']
    n = 1
    if trilha != 'nenhuma':
        arq = os.path.join(cache, f'trilha_{dur:.2f}.wav')
        if not os.path.exists(arq):
            gerar(ff, trilha_grafo(dur), arq)
        entradas += ['-i', arq]
        partes.append(f'[{n}:a]aformat=sample_rates=48000:channel_layouts=mono,volume=0.55[tr0];'
                      '[tr0][key]sidechaincompress=threshold=0.02:ratio=10:attack=15:release=600[tr]')
        mix.append('[tr]')
        n += 1
    else:
        partes.append('[key]anullsink')
    # uma entrada por tipo de som, repetida com asplit: uma entrada por efeito estourava o limite do comando do Windows (WinError 206) com 200 efeitos
    for tipo in sorted({s[1] for s in sons}):
        usos = [i for i, s in enumerate(sons) if s[1] == tipo]
        entradas += ['-i', os.path.join(cache, tipo + '.wav')]
        partes.append(f'[{n}:a]aformat=sample_rates=48000:channel_layouts=mono,asplit={len(usos)}' + ''.join(f'[e{i}]' for i in usos))
        n += 1
    for i, s in enumerate(sons):
        g = (s[2] if len(s) > 2 else GANHO[s[1]]) * gsfx
        partes.append(f'[e{i}]adelay={int(float(s[0]) * 1000)}:all=1,volume={g:.3f}[s{i}]')
        mix.append(f'[s{i}]')
    partes.append(''.join(mix) + f'amix=inputs={len(mix)}:normalize=0:duration=first,alimiter=limit=0.95:level=disabled[out]')   # level=disabled: sem nivelamento automatico (a narracao fica no volume original)
    subprocess.run([ff, '-v', 'error', *entradas, '-filter_complex', ';'.join(partes), '-map', '0:v', '-map', '[out]',
                    '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', vout], check=True)
    print(f'ok {vout}: {len(sons)} efeitos, trilha {trilha}')


if __name__ == '__main__':
    main()
