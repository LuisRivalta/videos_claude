# PADRÃO DE VIDEOS 1: série 2D vetorial narrada (Reels vertical)

**Versão:** 1.0 (12/12/2026). Nasceu da série **Nível 1** (`historias\nivel-1`), Temporada 1 com 8 episódios, e vale para qualquer história nova feita do mesmo jeito.
**Referência pronta:** `historias\nivel-1\ep08-nivel-1\cena.html` (o arquivo mais completo, com todas as peças) e `historias\nivel-1\HISTORIA.md` (exemplo de ficha de história).

Este documento é o contrato do padrão. Uma história nova que diz "PADRÃO DE VIDEOS 1" segue tudo o que está aqui. O que é próprio de cada história (personagens, mundo, regras do jogo) fica na `HISTORIA.md` dela.

---

## 1. Em uma frase
Vídeo vertical curto, desenhado em 2D vetorial no canvas: uma narradora em primeira pessoa conta a história em frases curtas, cada frase vira uma cena e a legenda grande aparece palavra por palavra, com uma palavra-chave amarela. Cada episódio começa com uma abertura (recap) e termina com um gancho para o próximo.

## 2. Formato técnico
| Item | Valor |
|---|---|
| Resolução | 1080x1920 (vertical 9:16) |
| Quadros | 30 por segundo |
| Episódio | 16 cenas, 42 a 55 s (sem abertura) |
| Abertura | 10 a 13 s (4 falas e cartão do título) |
| Vídeo publicado | abertura + episódio, de 1:00 a 1:10 (o Ep 1 de Nível 1, com duas partes, tem 1:47) |
| Vídeo | H.264, `yuv420p`, CRF 20 (o render já faz) |
| Áudio | AAC 160 kbit/s; volume médio perto de **-20 dB** (conferir com `volumedetect`) |
| Voz | edge-tts `pt-BR-FranciscaNeural`, velocidade -5% |

## 3. Estilo visual
- **2D vetorial desenhado em código** (canvas 2D, formas com curvas de Bézier e `Path2D`). Sem 3D: o low-poly foi abandonado porque rosto e olhos quebravam. Sem imagens externas: tudo é desenhado.
- **Luz:** amanhecer como padrão (céu rosado e laranja, luz quente vindo da esquerda), com sombra puxada para o roxo (`dk(cor, k)` escurece em direção a `#2b1940`, `lt(cor, k)` clareia em direção a `#fff3dc`). Noite: céu com lua (`nightSky`) e `nightGrade()`.
- **Câmera com perspectiva em camadas:** o mundo tem coordenadas próprias (x para os lados, y=0 no chão e negativo para cima) e cada coisa tem uma profundidade d. `layer(d)` posiciona o desenho naquela camada e `proj(x, y, d)` converte um ponto do mundo para a tela. Mexer em `cam = { x, y, z, tilt }` faz panorâmica, zoom e inclinação, com paralaxe automática.
- **Personagens:** de perfil para andar e agir (corpo inteiro no mundo) e de frente para closes (busto grande sobre o fundo desfocado, `blurredWorld`). Olhos grandes e expressivos, sobrancelha e boca variam por cena.
- **Interface de jogo**, que faz parte da linguagem: placa de nome e nível presa na cabeça, barra de chefe, painel do sistema, cartão de habilidade, caixa de missão, números grandes que "pulam" (`pop`), mira e radar.
- **Efeitos:** brilho (`glow` com `lighter`), raios, faíscas, tremida de câmera (`shake`), clarão, glitch, linhas de velocidade, corações, fade final (`FX`).
- **Tratamento de cor:** `grade()` no fim de cada cena de dia, `nightGrade()` de noite, `vignette()` nos closes.

## 4. Narração
- **Primeira pessoa**, pela protagonista. Cada fala conta um pedaço da história em frases **ligadas** (12 a 20 palavras, com "mas", "então", "só que", "enquanto"). Frase curta só de vez em quando, para impacto: fala de 2 a 9 palavras em sequência faz a voz parar e recomeçar e soa robótica (reprovado pelo usuário em O Falso, 22/12/2026; o modelo aprovado são os Ep 9 a 14 da Segunda Vida). O texto é falado, não escrito: "pra", "tava" e "aí" são bem-vindos.
- **Uma fala = uma cena.** 16 falas por episódio. A fala entra 0,2 s depois do corte (a primeira entra em 0,4 s) e a cena segura 0,55 s depois do fim da fala.
- **Números por extenso** ("nível noventa e nove"). **Sem siglas na fala** ("XP" vira "pontos"); na tela pode.
- **Voz:** `pt-BR-FranciscaNeural` por padrão. Uma história pode pedir outra voz (narrador homem, por exemplo) num `voz.txt` na pasta dela: o montador lê esse arquivo, inclusive para as aberturas, e a narração recusa voz Multilingual. A Segunda Vida usa `pt-BR-AntonioNeural`. **Nunca** as vozes Multilingual, que trocam de idioma no meio e erram palavras. O script usa `truststore` por causa da inspeção SSL da rede da empresa.
- **Conferência obrigatória:** o número de tempos do `fN.json` tem que bater com o número de palavras separadas por espaço da fala. O render e o montador recusam se não bater. Se não bater, reescreva a fala (geralmente é hífen ou sigla).
- Leia a fala em voz alta antes de gerar: pronúncia, sentido e se combina com a imagem.

## 5. Legenda
- HTML por cima do canvas (`#sub`), em **y≈1335**: fonte Arial Black de 94 px, maiúscula, branca com contorno escuro grosso e sombra.
- Aparece **palavra por palavra** no tempo exato da voz. A palavra que acabou de entrar dá um pulinho (escala 1,08).
- Pedaços de **até 15 caracteres** (`MAXC`), numa linha só. Frase nova ou ponto final começam outro pedaço.
- **Pedaço largo não pode cortar na borda** ("QUARENTA HOMENS" tem 15 letras e não cabe em 94 px): a `subtitle` mede o pedaço e encolhe a fonte dele inteiro até 960 px. Pronto em `historias\o-falso\_fonte\base.html`; copie para as outras bases.
- **Uma palavra-chave amarela** (`#ffd23f`) por pedaço: a primeira que estiver no conjunto `DESTAQUE`. Escolha de 1 a 2 palavras importantes por fala (nomes, números, verbos de ação).
- Sobre um cartão (título, "CONTINUA..."), esconda a legenda com `window.NOSUB = true` (já tratado no `titleCard` das aberturas).
- A legenda não aparece no navegador nem na folha de quadros, só no vídeo renderizado.

## 6. Composição de tela (regras de enquadramento)
- **Corpo e tamanho das coisas:** siga `ANATOMIA-E-ESCALA.md` em toda cena com gente (corpo sem partes soltas, mão sempre com braço, porta maior que a pessoa).
- **Personagens na metade de cima** nas cenas abertas: os pés ficam por volta de y 1100 a 1250 e a legenda (y≈1335) cai sobre o chão ou a rua.
- **Nada importante entre y 1250 e 1500**, que é a faixa da legenda. Textos grandes da cena vão no alto (y 300 a 1000) ou bem embaixo (y≈1600).
- **Placas de nome** não cobrem rostos, não se sobrepõem (escalone a altura) e ficam dentro da tela (`worldPlate` já limita x entre 170 e 910 e y a partir de 330).
- **Personagem sempre no chão do mundo:** quem anda pela rua anda na calçada (d entre 0.95 e 1.22, pés em y=0). Nunca desenhar personagem em coordenadas de tela por cima do fundo desfocado: fica flutuando e passa por cima de cerca.
- Em cenário próprio (interior, por exemplo), defina um chão (como `FY`/`gcam` do galpão) e coloque todos os personagens nele.
- **Nada fora do lugar:** sujeira só em terra, objeto só onde faria sentido, personagem não atravessa cerca nem fica dentro da bolha de outro.
- Close: busto com escala de 2,2 a 3,1, com o rosto por volta de y 700 a 1100, sobre `blurredWorld` (fundo desfocado da própria rua).
- **Altura fixa por personagem (17/12/2026):** o personagem nunca muda de tamanho entre cenas; quem aproxima ou afasta é a câmera. Cada história tem uma tabela de alturas (na Segunda Vida, `ALTURA` em `_fonte/p9_padrao.txt`) e a escala sai de `esc(personagem, peça, { g })`, nunca de um número solto. A ficha `_ficha-alturas/` desenha todos lado a lado e acusa em vermelho quem sai da altura (a de 17/12 mostrou Luís de 12 anos com 77% a 95% da altura do pai, conforme o episódio).

## 7. Estrutura narrativa
### Episódio (16 cenas)
1. **Cena 1:** situa onde e quando ("Seis da manhã.", "No dia seguinte...") ou continua direto o gancho anterior.
2. **Cenas 2 a 13:** escalada com uma virada a cada 3 ou 4 cenas, alternando plano aberto (ação no mundo), close (reação) e interface (placa, painel, número).
3. **Cenas 14 e 15:** resolução ou reviravolta.
4. **Cena 16, o GANCHO:** a última fala abre uma pergunta ("E eu conhecia aquele rosto.") e aparece o cartão **"CONTINUA..."** com "Episódio N: <título do próximo>". A cena tem 4 a 5 s a mais (`--folga 16:4.8`) e termina em fade.
- No último episódio da temporada, o cartão é **"FIM / da Temporada N"**, e dá para deixar uma ponta para a próxima temporada.

### Abertura (gold open, antes de cada episódio)
- **Ep 1:** abertura fria, com um momento forte do meio do episódio congelado ("Essa sou eu. Nível um.") e um rebobinar até o começo.
- **Ep 2 em diante:** **premissa em 2 falas** (sempre as mesmas; em Nível 1, "Eu achei uma pedra brilhante. / E o mundo virou um jogo.") e **"◀◀ ANTERIORMENTE"** com 2 falas sobre o fim do episódio anterior ("No último episódio, ... / Mas ...").
- Termina no **cartão do título** da série com o nome do episódio, sem legenda.

### Temporada
- 6 a 10 episódios. Em Nível 1 foram 8, com um vilão claro desde a metade e a protagonista crescendo por qualidades dela, não por força.
- Cada episódio fecha uma pergunta e abre outra. Regras do mundo (habilidades, limites, "uma vez por dia") são plantadas antes de serem usadas.
- **Continuidade:** hora do dia, roupa, posição de cada um e nível de cada personagem batem de um episódio para o outro. Anote na `HISTORIA.md`.

## 8. Pastas e arquivos
```
padroes\PADRAO-DE-VIDEOS-1.md                este documento
_modelos\HISTORIA.md, _modelos\EPISODIO.md   modelos para copiar
historias\<historia>\HISTORIA.md             ficha da história (personagens, mundo, arco, regras)
historias\<historia>\epNN-<nome>\
    falas.txt          as 16 falas, uma por linha (entrada do montador)
    cena.html          cenário, personagens, câmeras e as 16 cenas (window.renderAt(t))
    roteiro.json       { "segundos": N, "falas": [["texto", segundo de entrada], ...] } (o montador gera)
    falas\fN.mp3/.json narração e tempo de cada palavra
    videos\            epNN_<nome>.mp4 e epNN_<nome>_com_abertura.mp4 (versão nova: _v2, _v3...; nunca apagar as antigas)
    abertura\          mesma estrutura (cena.html, falas.txt, roteiro.json, falas\, videos\abertura.mp4)
    EPISODIO.md        falas com o tempo de entrada e notas de coerência
historias\<historia>\videos-finais\          cópia de cada vídeo publicado, com nome legível ("05 - Ep 5 - O Vizinho.mp4")
```
- **Nome das pastas:** `epNN-<titulo-sem-acento>` (`ep06-o-chefe-dos-cacadores`).
- **Nunca apagar vídeo antigo:** versão nova ganha `_v2`, `_v3`. A pasta `videos-finais` recebe cópias (`cp -n` para não sobrescrever sem querer; use `-f` só quando a intenção for trocar a versão publicada).

## 9. Anatomia do `cena.html`
Um arquivo só (HTML + JavaScript, sem dependências), em blocos marcados por comentários `// ================= <nome> =================`:

| Bloco | O que tem | É do padrão ou da história? |
|---|---|---|
| `utilidades` | `clamp lerp ease eio eout back tl pop hash`, formas (`F S circ ell seg rect rr clipDo`), `glow lgrad shadeLR dk lt` | padrão |
| `camera` | `cam`, `shake`, `layer(d)`, `proj(x,y,d)`, `vis(d)`, `screen()` | padrão |
| `cenario` | `sky`, casas, jardim, cerca, postes, meio-fio, primeiro plano, `drawWorld(t, opt)` | da história (a rua de Nível 1); troque o cenário numa história nova |
| personagens | `maluSide`, `amoraSide`, `maluBust`, `amoraFront`, `cat`, `theo`, `zeFull`... | da história; use como modelo de construção (perfil com pernas articuladas, busto de frente) |
| `interface de jogo` | `txt panel bar nameTag worldPlate bossBar bigText playerHUD questBox` | padrão (troque cores e textos) |
| `fundo desfocado` | `blurredWorld(t, cam, blur, opt)`, `vignette`, `grade` | padrão |
| efeitos e peças | `sysPanel skillCard2 rays sparks heart bubble reticle laser speedLines petBubble shards nightSky nightGrade eyesGlow flashbackLook partyPanel stoneMap`... | quase todas são padrão |
| `cenas` | `const SC = [...]` (início de cada cena, 17 números) e `const SHOTS = [ (t, u) => {...}, ... ]` (16 funções) | do episódio |
| `pos-processamento` | `compose(t)`: `FX.flash`, `FX.glitch`, `FX.fade`, `FX.gray` | padrão |
| `legenda` | `DESTAQUE`, `MAXC`, `subtitle(t)`, `window.renderAt`, `window.ready`, prévia no navegador | padrão (só `DESTAQUE` muda por episódio) |

**Contrato com o render:** a página expõe `window.renderAt(t)`, que desenha o quadro do segundo t, e `window.ready = true`. O render injeta `window.FALAS`, com as palavras e os tempos, antes de abrir. Cada cena é `SHOTS[i](t, u)`, com `t` absoluto (para animações contínuas, como andar e piscar) e `u = t - SC[i]` relativo ao começo da cena (para tudo que entra e sai: `pop(u, .3)`, `tl(u, .2, 1.0)`, `ease(...)`).

**Ferramentas de tempo:**
| Função | O que faz |
|---|---|
| `tl(u, a, b)` | vai de 0 a 1 entre a e b |
| `ease` / `eio` / `eout` | suavizam |
| `pop(u, a, dur)` | entra com "salto" (passa de 1 e volta), para textos e placas |
| `lerp(a, b, k)` | interpola |
| `hash(n)` | aleatório fixo (o mesmo em todo quadro) |

**Peças que valem para qualquer história** (no `ep08-nivel-1/cena.html`):
| Peça | Uso |
|---|---|
| `worldPlate(u, a, [x,y], nome, 'Nv 5', cor, hp)` | placa de nome e nível presa num ponto da tela |
| `nameTag(u, a, nome, extra, y)` | placa de nome fixa no alto (closes) |
| `sysPanel(u, a, titulo, linha, 'r,g,b', tamanho)` | aviso do sistema ("NOVO ALIADO", "SUBIU DE NÍVEL") |
| `skillCard2(u, a, titulo, nome, linha1, linha2, 'r,g,b', {icon, gray, shake, press})` | cartão de habilidade |
| `bossBar` / `chiefBar(u, a, 'Nv 100', hp)` | barra de chefe no alto |
| `partyPanel(u, a, [[nome, nivel, cor], ...])` | painel da equipe |
| `bigText(texto, x, y, tamanho, cor, k, giro)` | onomatopeia ou número grande ("BUM!", "Nv 100") |
| `bubble(u, a, [x,y], texto, dir)` | balão de fala |
| `blurredWorld` + busto + `vignette` | close padrão |
| `flashbackLook(u, a)` / `recapLook(t, a)` | lembrança e "anteriormente" |
| `petBubble`, `shards`, `reticle`, `laser`, `rays`, `sparks`, `eyesGlow`, `speedLines(t, k)`, `drainFx`, `heart` | efeitos |
| `galpao(t, o)` + `gl()`/`gp()` | modelo de **cenário próprio em coordenadas de tela** com chão definido |

## 10. Passo a passo
Ferramentas na raiz do projeto: `narracao__...py`, `montar_episodio__...py`, `folha_quadros__...mjs` e `render__...mjs`.
ffmpeg: `python -c "import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())"`.

### História nova
1. Criar `historias\<historia>\`, copiar `_modelos\HISTORIA.md` e preencher personagens (aparência fixa), mundo, regras do jogo, o arco da temporada e a premissa da abertura.
2. Partir do `cena.html` de referência (`historias\nivel-1\ep08-nivel-1\cena.html`). Manter os blocos do padrão (seção 9) e trocar cenário e personagens. Antes de qualquer episódio, desenhar e aprovar o visual dos personagens numa folha de quadros (como a pasta `teste-estilo` de Nível 1).

### Episódio novo
1. `epNN-<nome>\falas.txt` com as 16 falas (uma por linha).
2. Escrever o fragmento de cenas (um `.txt` na pasta temporária, por exemplo): começa com `// ================= cenas =================`, tem `const SC = __SC__;`, `let FX;`, as funções do episódio e `const SHOTS = [ ... 16 cenas ... ];`. Peças novas que vão servir para os próximos episódios entram num segundo fragmento (`--pecas`).
3. Montar:
   ```
   python montar_episodio__Claude_Code_MS125_luisgfr.py historias\<h>\epNN-<nome> --base historias\<h>\<ep anterior>\cena.html --cenas <fragmento.txt> --titulo "Ep NN \"Nome\"" --destaque "palavra,palavra,..." --folga "16:4.8"
   ```
   O montador gera a narração que faltar, confere palavras x tempos, calcula `SC`, grava `cena.html` e `roteiro.json` e imprime o início de cada cena (use para escolher os segundos da revisão).
4. **Revisar** (seção 11) e corrigir direto no `cena.html`.
5. Renderizar (10 a 30 min neste PC; rode em segundo plano):
   ```
   node render__Claude_Code_MS125_luisgfr.mjs <ffmpeg> historias\<h>\epNN-<nome> historias\<h>\epNN-<nome>\videos\epNN_<nome>.mp4
   ```
6. Abertura: copiar a `abertura\` do episódio anterior, acrescentar `PLAN[NN]` (cenas do recap) e `TITLES[NN]`, trocar `EPN`, gerar as falas 3 e 4 (as 1 e 2 se copiam) e o `roteiro.json`, revisar e renderizar.
7. Publicar (abertura + episódio) e copiar para a entrega:
   ```
   ffmpeg -i abertura\videos\abertura.mp4 -i videos\epNN_<nome>.mp4 -filter_complex "[0:v][0:a][1:v][1:a]concat=n=2:v=1:a=1[v][a]" -map "[v]" -map "[a]" -c:v libx264 -pix_fmt yuv420p -crf 20 -c:a aac -b:a 160k videos\epNN_<nome>_com_abertura.mp4
   cp -n videos\epNN_<nome>_com_abertura.mp4 "..\videos-finais\NN - Ep N - <Título>.mp4"
   ```
8. Escrever `EPISODIO.md` (falas, tempos, notas de coerência) e atualizar a tabela da `HISTORIA.md`.

## 11. Revisão (obrigatória antes de renderizar e antes de entregar)
- **Primeiro, a conferência da seção 5 de `ANATOMIA-E-ESCALA.md`**, com um quadro de cada enquadramento.
1. **Folha de quadros** de todas as cenas (um ou dois segundos por cena, no meio da ação):
   ```
   node folha_quadros__Claude_Code_MS125_luisgfr.mjs historias\<h>\epNN-<nome> <saida.png> "1.5,4.2,7.0,..."
   ```
   Tem que dizer "sem erros". Olhe a imagem inteira.
2. **Checklist de cada quadro:**
   - [ ] Faz sentido? Cada coisa está onde estaria na vida real (nada de terra na calçada, objeto voando, personagem atravessando cerca).
   - [ ] Personagens no chão, inteiros na tela, sem ninguém cortado pela borda sem querer.
   - [ ] Placas e textos legíveis, sem cobrir rosto nem uns aos outros, fora da faixa da legenda.
   - [ ] A imagem conta o que a fala diz, no mesmo momento.
   - [ ] Continuidade com o episódio anterior (roupa, hora, lugar, níveis).
3. **Depois do render:** duração e volume (`ffmpeg -i v.mp4 -af volumedetect -f null -`: média perto de -20 dB) e uma grade do vídeo inteiro (`-vf "fps=1/2,scale=200:-1,tile=11x3" -frames:v 1 grade.png`) para ver a legenda e a sequência.
4. **Língua:** releia as 16 falas. Nada de frase que soe traduzida, sem siglas, números por extenso e pronúncia da voz conferida no áudio quando houver nome próprio.

## 12. Desempenho do render
- Cada quadro é desenhado no Chrome sem janela, capturado e passado ao ffmpeg. O tempo depende do PC e do peso da cena.
- **Pesam mais:** filtros de canvas (`ctx.filter` com blur, brightness e hue-rotate), `blurredWorld` (desfoca a tela inteira por quadro) e as cenas de noite (filtro no cenário inteiro).
- Neste PC (i5-8400, gráfico integrado), cada episódio leva de 10 a 30 min. Vários renders ao mesmo tempo dividem a máquina e cada um fica mais lento: prefira um ou dois por vez.
- Fundo desfocado: desenhe tudo numa tela à parte e aplique o blur uma vez, na cópia (`borra` em `historias\o-falso\_fonte\p1_cenas.txt`). Com `ctx.filter` ligado durante o desenho, cada forma é desfocada sozinha e o quadro fica muito mais lento.
- `ABAS=3` antes do `node render__...` divide os quadros entre três navegadores.
- Para aliviar uma cena pesada, desenhe o fundo desfocado uma vez e reaproveite, reduza o blur ou evite filtro por personagem.

## 13. Armadilhas conhecidas
- Abrir o `cena.html` com dois cliques não mostra nada direito. Use a folha de quadros ou `python -m http.server 8765 --bind 127.0.0.1` na raiz e `http://127.0.0.1:8765/historias/<h>/<ep>/cena.html?t=12.5` (sem legenda).
- No mesmo arquivo, a última declaração de uma função vale para todas as chamadas (por exemplo, `speedLines` foi redeclarada no Ep 6 com outra assinatura). Ao reaproveitar peças antigas, confira a assinatura em vigor.
- `worldPlate` e `bubble` recebem ponto de **tela**: converta com `proj(...)` (rua) ou `gp(...)` (cenário próprio).
- `ctx.filter` aplicado num bloco fica ligado até alguém desligar: sempre volte ao valor anterior (como em `crew6` do Ep 6).
- Fala com hífen ou sigla pode dar contagem de palavras diferente da voz. O montador avisa; reescreva a fala.
- Texto de painel (cartão, dica, qualquer quadro com texto) não pode escapar da borda. Na Segunda Vida, `cartao` e `dica` (p2_efeitos) já encolhem a fonte com `caber(s, size, weight, maxW)`; painel novo deve usar `caber` ou medir com `measureText`. Na folha de quadros, olhe sempre os quadros com painel.
- Renomear pasta de episódio pode falhar no Windows com "acesso negado" (pasta aberta em outro programa): mantenha o nome e anote na `HISTORIA.md`.

## 14. Histórico do padrão
- **1.0 (12/12/2026):** consolidado ao fim da Temporada 1 de Nível 1 (8 episódios + aberturas). Ferramentas: narração, montador, folha de quadros e render.
- **1.1 (12/12/2026):** Segunda Vida (Ep 1 a 3). Novidades:
  - voz por história em `voz.txt`;
  - ritmo detalhado: 18 falas e 60 a 75 s por episódio;
  - câmera de cenário `svSet`/`sl`, com regras de escala (homem com cerca de 570 de altura em s 1);
  - fontes da cena em `_fonte\` da história (peças `p*.txt` e `epNN_cenas.txt`), montados por `base__Claude_Code_MS125_luisgfr.py`;
  - aberturas que tocam cenas dos episódios por `play(EPn, cena, u)`.
  Correções no motor:
  - o quadro é limpo a cada render;
  - `window.NOSUB` volta a `false` em cada quadro;
  - o cartão de título só desenha a partir da hora dele e zera o escurecimento por baixo;
  - um escurecimento por cima do "CONTINUA..." tem que sair quando o cartão entra.
  - corrida de verdade no `homem` (opção `run: 1`, com `ph` andando cerca de 12 por segundo): joelho alto na frente, calcanhar subindo atrás, braços dobrados opostos às pernas e o corpo subindo na troca de passada. Não use `walk` alto para correr: fica esquisito;
  - remontar episódios a partir de cenas já prontas (`play(EPn, cena, u, d)`, falas copiadas) permite encurtar uma história sem desenhar nem narrar de novo (a Segunda Vida passou de 3 para 2 episódios assim).
