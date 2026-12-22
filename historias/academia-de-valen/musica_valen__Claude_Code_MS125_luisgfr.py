# [CLAUDE-CODE-AUDIT]
# ID                 : 20261222-164509-a1d4
# Tipo de item       : Script Python
# Autores            : luisgfr; MS125; Claude Code
# Titulo             : Trilha da Academia de Valen
# Assunto            : Sintetiza a musica dos episodios
# Origem             : solicitacao do usuario
# Motivo             : Os episodios completos precisavam de trilha
# Criado em          : 2026-12-22 16:45:09
# Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
# [/CLAUDE-CODE-AUDIT]
"""Trilha original da Academia de Valen, sintetizada em numpy (precisa do Python 3.14, que tem numpy).
Uso: py -3.14 musica_valen.py <eventos.json> <saida.wav>     eventos.musica = [[segundo, clima], ...]
Climas: abertura, calma, luta, silencio, emocao, final, treino, tensao."""
import json, sys, wave
import numpy as np

SR = 48000
E = json.load(open(sys.argv[1], encoding='utf-8'))
DUR = E['duracao']
mix = np.zeros(int((DUR + 4) * SR))
rng = np.random.default_rng(7)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)


def poe(x, t, g=1.0):
    a = int(t * SR)
    x = x[:max(0, len(mix) - a)]
    mix[a:a + len(x)] += g * x


def cordas(m, d, brilho=9, ataque=.35, solta=.5):
    """Naipe de cordas: tres vozes levemente desafinadas com harmonicos que caem depressa."""
    t = np.arange(int((d + solta) * SR)) / SR
    x = sum(np.sin(2 * np.pi * hz(m) * k * (1 + c) * t + k * 1.7 + 40 * c + .004 * k * np.sin(33 * t)) / k ** 1.5 * np.exp(-k / brilho) for k in range(1, 12) if hz(m) * k < 9000 for c in (-.0022, 0, .0025))
    return x * np.clip(t / ataque, 0, 1) * np.clip((d + solta - t) / solta, 0, 1) / 4


def harpa(m, d=2.2):
    t = np.arange(int(d * SR)) / SR
    return sum(np.sin(2 * np.pi * hz(m) * k * t) * np.exp(-(1.8 + 1.5 * k) * t) / k ** 1.3 for k in range(1, 7)) * np.clip(t / .004, 0, 1) * .5


def trompa(m, d):
    t = np.arange(int((d + .25) * SR)) / SR
    return sum(np.sin(2 * np.pi * hz(m) * k * t + .1 * np.sin(31 * t)) / k ** 1.1 * np.clip(t / (.05 + .03 * k), 0, 1) * np.exp(-k / 5) for k in range(1, 9)) * np.clip((d + .25 - t) / .25, 0, 1) * .5


def tambor(f=58, g=1.0):
    t = np.arange(int(.9 * SR)) / SR
    return g * (np.sin(2 * np.pi * (f * t + 1.6 * (1 - np.exp(-28 * t)))) * np.exp(-6 * t) + .25 * np.convolve(rng.normal(size=len(t)), np.ones(24) / 24, 'same') * np.exp(-40 * t) * 5)


ACORDES = {'Dm': (38, [62, 65, 69]), 'Bb': (34, [62, 65, 70]), 'F': (41, [60, 65, 69]), 'C': (36, [60, 64, 67]), 'Gm': (31, [62, 67, 70]), 'A': (33, [61, 64, 69]), 'Am': (33, [60, 64, 69])}
SEQ = {'abertura': ['Dm', 'Bb', 'F', 'C'], 'calma': ['F', 'C', 'Dm', 'Bb'], 'treino': ['F', 'Am', 'Bb', 'C'], 'luta': ['Dm', 'Dm', 'Bb', 'C', 'Dm', 'Gm', 'Bb', 'A'], 'emocao': ['Bb', 'F', 'C', 'Dm'], 'tensao': ['Dm', 'Gm', 'Bb', 'A'], 'final': ['Bb', 'C', 'Dm', 'F']}
secoes = E['musica'] + [[DUR + 1.5, 'silencio']]
for (a, clima), (b, _) in zip(secoes, secoes[1:]):
    if clima == 'silencio':
        continue
    seq, luta = SEQ[clima], clima == 'luta'
    batida = 60 / (150 if luta else 84)
    comp, i, t = 4 * batida, 0, a
    while t < b - .15:
        baixo, notas = ACORDES[seq[i % len(seq)]]
        d = min(comp, b - t)
        if luta:
            for k in range(8):   # ostinato em colcheias, tambor marcando 3+3+2
                u = t + k * batida / 2
                if u >= b - .05:
                    break
                poe(cordas([baixo + 12, baixo + 24][k % 2], batida * .28, 14, .012, .07), u, .34 if k in (0, 3, 6) else .2)
                poe(cordas(notas[k % 3], batida * .25, 12, .012, .07), u, .16)
                if k in (0, 3, 6):
                    poe(tambor(56 if k == 0 else 74, .55 if k == 0 else .36), u)
            poe(cordas(notas[2] + (12 if i % 4 == 3 else 0), d, 8, .15, .2), t, .12)
        else:
            for m in notas:
                poe(cordas(m, d, 7, .5 if i else 1.0, .7), t, .13)
            poe(cordas(baixo + 12, d, 5, .4, .6), t, .2)
            if clima in ('abertura', 'final', 'tensao'):
                poe(tambor(50, .42 if clima == 'tensao' else .3), t)
            if clima != 'tensao':
                for k, n in enumerate([0, 1, 2, 1, 0, 1, 2, 1] if clima != 'emocao' else [0, 2, 1, 2]):
                    u = t + k * comp / (8 if clima != 'emocao' else 4)
                    if u < b - .1:
                        poe(harpa(notas[n] + 12), u, .15 * rng.uniform(.8, 1.1))
            if clima in ('emocao', 'final'):
                poe(trompa([65, 69, 67, 69][i % 4], d * .85), t + .02, .1)
        t += comp
        i += 1
# sala: eco curto por convolucao com ruido que decai
n = int(1.6 * SR)
ir = rng.normal(size=n) * np.exp(-np.arange(n) / SR * 4.2)
ir = np.convolve(ir, np.ones(10) / 10, 'same')
ir /= np.sqrt((ir ** 2).sum())
N = 1 << int(np.ceil(np.log2(len(mix) + n)))
sala = np.fft.irfft(np.fft.rfft(mix, N) * np.fft.rfft(ir, N), N)[:len(mix)]
x = mix + .3 * sala
for t0, clima in secoes[:-1]:   # no silencio a musica corta de verdade, deixando so um fim de eco
    if clima == 'silencio':
        t1 = next(s[0] for s in secoes if s[0] > t0)
        a, b = int(t0 * SR), int(t1 * SR)
        x[a:b] *= np.exp(-np.arange(b - a) / SR * 5)
x = x[:int(DUR * SR)]
fim = int(1.2 * SR)
x[-fim:] *= np.linspace(1, 0, fim)
x *= 10 ** (-23 / 20) / np.sqrt((x[np.abs(x) > 1e-3] ** 2).mean())   # media de -23 dB; a mistura abaixa mais sob a fala
with wave.open(sys.argv[2], 'wb') as w:
    w.setnchannels(1), w.setsampwidth(2), w.setframerate(SR)
    w.writeframes((np.clip(x, -.95, .95) * 32767).astype('<i2').tobytes())
print(f'musica: {len(x) / SR:.1f} s, pico {np.abs(x).max():.2f}')
