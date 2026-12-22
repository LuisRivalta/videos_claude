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
| `historias\segunda-vida` | PADRÃO DE VIDEOS 1 (narrador homem, voz Antonio, 16–18 falas) | Arco 1 em produção: Ep 1 a 15 prontos em `historias\segunda-vida\videos-finais\`; fontes das cenas em `_fonte\` |
| `historias\o-falso` | PADRÃO DE VIDEOS 1 (narrador homem, 24 fps, desenho em `_fonte\pecas.js`, lutas em `_fonte\combate.js`) | Temporada 1 (4 partes): Parte 1 ("O Falso Samurai", v4) e Parte 2 ("O Inverno", v5) aprovadas; Parte 3 ("A Dívida", v5, pasta `ep03-v5`) e Parte 4 ("Sem Armadura", pasta `ep04`, fim da temporada) prontas, aguardando opinião do usuário; vídeos em `historias\o-falso\videos-finais\` |
| `historias\esfera-infinita` | Nenhum: 3D em three.js, ASMR em loop sem voz nem legenda (ver `HISTORIA.md`) | **Aprovado**: vídeo completo (62 s) em `historias\esfera-infinita\videos-finais\` |
| `historias\dentro-do-ovo` | Nenhum: mesma pegada da Esfera infinita (3D, ASMR em loop; usa o `filmar` dela) | Vídeo completo (52 s) em `historias\dentro-do-ovo\videos-finais\`, aguardando opinião do usuário |
| `historias\motosserra` | Nenhum: explicador 3D narrado, parte única (usa o `filmar` da Esfera infinita) | "A Motosserra Não Serra" (61 s) em `historias\motosserra\videos-finais\`, aguardando opinião do usuário |
| `historias\academia-de-valen` | Nenhum: 3D com bonecos estilo Roblox, luta de espada, uma voz por personagem (usa o `filmar` da Esfera infinita) | Ep 1 ("A Espada Velha", 77 s) e Ep 2 ("Foi Sorte", 83 s) em `historias\academia-de-valen\videos-finais\`, aguardando opinião do usuário |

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
site\                             galeria dos vídeos prontos (site na Cloudflare; textos e quadros das fotos em site\historias.json)
node_modules\                     puppeteer-core (render e folha)
```

## Roteirista (agente que aprende)
- Ideias, esboços e roteiros passam pelo agente `roteirista` (`.claude\agents\roteirista.md`).
- Memória dele: `ideias\APRENDIZADOS-ROTEIRISTA.md`. **Todo roteiro novo vira uma linha no Registro**, e quando o
  usuário opina (gostou, não gostou, por quê), a sessão principal anota o veredito e a lição na mesma linha.

## Regras que valem para todo o projeto
- **Coerência acima de tudo:** as cenas têm que fazer sentido (nada de terra na calçada, personagem flutuando ou
  atravessando cerca). Revise sempre a língua, a pronúncia e se a imagem conta o que a fala diz.
- **Corpo inteiro e escala certa:** toda cena com gente segue `padroes\ANATOMIA-E-ESCALA.md` (nada de corpo separado, mão flutuando ou casa menor que o personagem). Passe a conferência da seção 5 antes de cada render.
- **Revisar por quadros antes de renderizar** (folha de quadros) e conferir o vídeo depois (duração, volume perto de
  -20 dB, grade de quadros).
- **Nunca apagar vídeo existente:** versão nova vai com `_v2`, `_v3`. A pasta `videos-finais` recebe cópias.
- **Voz:** `pt-BR-FranciscaNeural`, ou a voz que a história pedir em `historias\<h>\voz.txt` (a Segunda Vida usa `pt-BR-AntonioNeural`). Nunca as vozes Multilingual (trocam de idioma e erram palavras).
- **Todo episódio termina com gancho** ("CONTINUA..." com o nome do próximo) e ganha abertura com recap.
- **Ao fim de cada episódio, atualize a documentação:** `EPISODIO.md` (falas, tempos, coerência), a tabela da
  `HISTORIA.md` e, se nasceu uma regra ou peça nova que serve para outras histórias, o documento do padrão.
- **Versão final pronta sobe para a galeria:** assim que o vídeo final entrar em `videos-finais` (e a capa, se houver), rode
  `node site\publicar__Claude_Code_MS125_luisgfr.mjs` em segundo plano, sem esperar o usuário pedir, e avise que subiu. Teste, prévia e corte mudo
  não entram em `videos-finais`. História nova: ponha antes a frase dela em `site\historias.json`. Se der erro, diga; não tente outra conta.
- Scripts novos na raiz seguem a regra de auditoria do usuário (nome `__Claude_Code_<HOST>_<USUARIO>` e registro).

## Comandos rápidos
- ffmpeg: `python -c "import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())"`.
- Montar: `python montar_episodio__Claude_Code_MS125_luisgfr.py historias\<h>\<ep> --base <cena.html anterior> --cenas <fragmento.txt> --titulo "..." --destaque "a,b" --folga "16:4.8"`.
- Revisar: `node folha_quadros__Claude_Code_MS125_luisgfr.mjs historias\<h>\<ep> saida.png "1.5,4,7"`.
- Checar (alturas, pulos entre cenas, golpes que não encostam; grava sons.json): `node checar_cenas__Claude_Code_MS125_luisgfr.mjs historias\<h>\<ep>`. Luta segue `padroes\COMBATE.md`.
- Luta com `combate.js` (O Falso): `node conferir_luta__Claude_Code_MS125_luisgfr.mjs historias\<h>\<ep>` lista os erros de contato; com `saida.png "ini-fim:12" 8`, monta a folha densa.
- Sons (efeitos e trilha gerados no ffmpeg, depois do render): `python sons__Claude_Code_MS125_luisgfr.py <ffmpeg> historias\<h>\<ep> <video.mp4> <video_com_som.mp4>`.
- Render: `node render__Claude_Code_MS125_luisgfr.mjs <ffmpeg> historias\<h>\<ep> historias\<h>\<ep>\videos\<saida>.mp4`
  (10 a 30 min neste PC; rode em segundo plano, um ou dois por vez).
- Site (galeria): `node site\publicar__Claude_Code_MS125_luisgfr.mjs --conferir` mostra o que há de pronto aqui (`videos-finais`) e em
  `C:\video teste horus\historias\*\videos` (só a versão `_vN` mais nova de cada um); sem `--conferir`, envia
  só o que é novo. Foto: `Capa - <título>.jpg` ou `<vídeo> - capa A.png` na pasta, ou o segundo do quadro em `site\historias.json`, ou automática.
- Endereço: https://galeria-videos.galeria-videos.workers.dev (conta Cloudflare pessoal do usuário, perfil `videos` do wrangler; nunca a da empresa).
  Mudou `site\public` ou o worker: em `site`, `node node_modules\wrangler\bin\wrangler.js deploy`.
- Quem entra na galeria: `node site\usuarios__Claude_Code_MS125_luisgfr.mjs` (`adicionar`, `remover`, `enviar`). Sem banco: só o hash vai para a Cloudflare.
- Ver no navegador: na raiz, `python -m http.server 8765 --bind 127.0.0.1` e
  `http://127.0.0.1:8765/historias/<h>/<ep>/cena.html?t=<segundo>` (dois cliques no arquivo não funciona; a legenda
  só aparece no vídeo).
