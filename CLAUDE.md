# Animações para Reels

Pasta de todos os vídeos animados verticais (1080x1920) para Reels. Cada história tem a sua pasta em
`historias\`, cada episódio tem uma pasta dentro da história, e cada história segue um **padrão de vídeo**
documentado em `padroes\`.

## Padrões de vídeo (comece por aqui)
- `padroes\README.md`: índice dos padrões e como criar um novo (PADRÃO DE VIDEOS 2, 3...).
- `padroes\PADRAO-DE-VIDEOS-1.md`: 2D vetorial em canvas, narradora em primeira pessoa, legenda palavra por
  palavra, interface de jogo, abertura com recap, gancho no fim. É o contrato: formato, estilo, narração, legenda,
  enquadramento, estrutura dos episódios, anatomia do `cena.html`, passo a passo, revisão e armadilhas.
- História nova: pergunte (ou veja no pedido) qual padrão ela segue e anote na `HISTORIA.md` dela.
  Sem padrão dito, use o PADRÃO DE VIDEOS 1.

## Histórias
| Pasta | Padrão | Situação |
|---|---|---|
| `historias\nivel-1` | PADRÃO DE VIDEOS 1 | Temporada 1 completa (8 episódios), entrega em `historias\nivel-1\videos-finais\` |
| `historias\segunda-vida` | PADRÃO DE VIDEOS 1 (narrador homem, voz Antonio, 18 falas) | Arco 1 em produção: Ep 1 e 2 prontos em `historias\segunda-vida\videos-finais\`; fontes das cenas em `_fonte\` |

## Estrutura
```
padroes\                          padrões de vídeo (contratos)
_modelos\HISTORIA.md              modelo da ficha de uma história
_modelos\EPISODIO.md              modelo da ficha de um episódio
historias\<historia>\HISTORIA.md  padrão usado, ideia, arco, personagens, mundo, regras de coerência, episódios
historias\<historia>\epNN-<nome>\ falas.txt, cena.html, roteiro.json, falas\, videos\, abertura\, EPISODIO.md
historias\<historia>\videos-finais\   cópias dos vídeos publicados com nome legível
narracao__Claude_Code_MS125_luisgfr.py        narração (edge-tts pt-BR-FranciscaNeural) + tempo de cada palavra
montar_episodio__Claude_Code_MS125_luisgfr.py gera as falas que faltam, confere, calcula as cenas, monta cena.html e roteiro.json
folha_quadros__Claude_Code_MS125_luisgfr.mjs  folha de quadros para revisar antes de renderizar
render__Claude_Code_MS125_luisgfr.mjs         grava o vídeo (Chrome sem janela + ffmpeg)
node_modules\                     puppeteer-core (render e folha)
```

## Regras que valem para todo o projeto
- **Coerência acima de tudo:** as cenas têm que fazer sentido (nada de terra na calçada, personagem flutuando ou
  atravessando cerca). Revise sempre a língua, a pronúncia e se a imagem conta o que a fala diz.
- **Revisar por quadros antes de renderizar** (folha de quadros) e conferir o vídeo depois (duração, volume perto de
  -20 dB, grade de quadros).
- **Nunca apagar vídeo existente:** versão nova vai com `_v2`, `_v3`. A pasta `videos-finais` recebe cópias.
- **Voz:** `pt-BR-FranciscaNeural`, ou a voz que a história pedir em `historias\<h>\voz.txt` (a Segunda Vida usa `pt-BR-AntonioNeural`). Nunca as vozes Multilingual (trocam de idioma e erram palavras).
- **Todo episódio termina com gancho** ("CONTINUA..." com o nome do próximo) e ganha abertura com recap.
- **Ao fim de cada episódio, atualize a documentação:** `EPISODIO.md` (falas, tempos, coerência), a tabela da
  `HISTORIA.md` e, se nasceu uma regra ou peça nova que serve para outras histórias, o documento do padrão.
- Scripts novos na raiz seguem a regra de auditoria do usuário (nome `__Claude_Code_<HOST>_<USUARIO>` e registro).

## Comandos rápidos
- ffmpeg: `python -c "import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())"`.
- Montar: `python montar_episodio__Claude_Code_MS125_luisgfr.py historias\<h>\<ep> --base <cena.html anterior> --cenas <fragmento.txt> --titulo "..." --destaque "a,b" --folga "16:4.8"`.
- Revisar: `node folha_quadros__Claude_Code_MS125_luisgfr.mjs historias\<h>\<ep> saida.png "1.5,4,7"`.
- Render: `node render__Claude_Code_MS125_luisgfr.mjs <ffmpeg> historias\<h>\<ep> historias\<h>\<ep>\videos\<saida>.mp4`
  (10 a 30 min neste PC; rode em segundo plano, um ou dois por vez).
- Ver no navegador: na raiz, `python -m http.server 8765 --bind 127.0.0.1` e
  `http://127.0.0.1:8765/historias/<h>/<ep>/cena.html?t=<segundo>` (dois cliques no arquivo não funciona; a legenda
  só aparece no vídeo).
