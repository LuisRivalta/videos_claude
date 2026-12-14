# [CLAUDE-CODE-AUDIT]
# ID                 : 20261212-170632-962b
# Tipo de item       : Script Python
# Autores            : luisgfr; MS125; Claude Code
# Titulo             : Narracao edge-tts com tempos
# Assunto            : Gera mp3 da narracao e json com o tempo de cada palavra para a legenda
# Origem             : iniciativa do Claude
# Motivo             : A historia nova tem narrador homem; a voz passa a vir da variavel NARRACAO_VOZ (padrao continua FranciscaNeural) e recusa vozes Multilingual
# Criado em          : 2026-12-11 16:00:29
# Ultima modificacao : 2026-12-12 17:06:32
# Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
# [/CLAUDE-CODE-AUDIT]
"""Gera a narracao (mp3) e o tempo de cada palavra (json) para a legenda.
Uso: python narracao.py "texto" saida_sem_extensao"""
import asyncio, json, os, sys
import truststore

truststore.inject_into_ssl()  # usa os certificados do Windows (inspecao de rede da empresa)
import edge_tts

# voz por historia: o montador passa NARRACAO_VOZ (lida do voz.txt da historia); nunca as vozes Multilingual
VOZ, RATE, PITCH = os.environ.get("NARRACAO_VOZ", "pt-BR-FranciscaNeural"), "-5%", "+0Hz"
assert "Multilingual" not in VOZ, "vozes Multilingual trocam de idioma: use uma voz so pt-BR"


async def main(texto, saida):
    com = edge_tts.Communicate(texto, VOZ, rate=RATE, pitch=PITCH, boundary="WordBoundary")
    palavras = []
    with open(saida + ".mp3", "wb") as f:
        async for c in com.stream():
            if c["type"] == "audio":
                f.write(c["data"])
            elif c["type"] == "WordBoundary":
                palavras.append({"t": c["offset"] / 1e7, "d": c["duration"] / 1e7, "w": c["text"]})
    json.dump(palavras, open(saida + ".json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(palavras)


asyncio.run(main(sys.argv[1], sys.argv[2]))
