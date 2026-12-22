# O Falso

**Padrão:** PADRÃO DE VIDEOS 1 (`..\..\padroes\PADRAO-DE-VIDEOS-1.md`), a 24 quadros por segundo.
**Situação:** Temporada 1 com 4 partes. Partes 1 (v4) e 2 (v5) aprovadas; Partes 3 e 4 em produção. Estrutura em `ideias\O-FALSO-ESTRUTURA.md`.
**Estrutura completa (arco, personagens, pistas, furos conferidos):** `..\..\ideias\O-FALSO-ESTRUTURA.md`. Não repetir aqui.

## Ideia
Kaito fingia ser samurai para ter o que comer, até que Naoki, um nobre que nunca perdeu, o venceu com uma vara de bambu. Expulso, treinou o inverno inteiro até ficar forte de verdade. Quando quarenta bandidos vieram, só tinha ele na ponte.

## Partes
| Parte | Título | Faltam | Situação |
|---|---|---|---|
| 1 | O Falso Samurai | 40 para 39 | v4 (147,2 s), em `ep01-o-falso-samurai\`; v1 a v3 ("A Espada de Bambu") ficam guardadas em `ep01-a-espada-de-bambu\` |
| 2 | O Inverno | sem contador | v5 (150 s, só o treino), em `ep02-o-inverno-v4\`; aprovada ("boa"); a v3 (empurrão no pinheiro e ponte) foi recusada e fica guardada em `ep02-o-inverno\` |
| 3 | A Dívida | 40 para 33 | pronta (v5), aguardando opinião do usuário; pasta `ep03-v5\`. A antiga "A Ponte" (v4, em `ep03-a-ponte\`) foi aposentada: empurrava o gigante e o motivo da ponte não ficava claro |
| 4 | Sem Armadura | 33 para 0 | pronta, aguardando opinião do usuário; pasta `ep04\`; conclui a ponte e a temporada |

## Desenho: `_fonte\pecas.js`
Cada `cena.html` carrega este arquivo antes do próprio script.
| Peça | O que faz |
|---|---|
| `kaito(pose, fase, dir, v, o)` | corpo de lado; fase 0 antes, 1 treino, 2 depois |
| `rostoK`, `costasK` | rosto de frente; costas com o furo em meia-lua (ou só a armadura pendurada) |
| `bandido(pose, i, dir, v, o)` | quatro roupas; lança inteira ou partida |
| `trilha(linhas)` | poses por tempo, com os pés presos no chão |
| `armaTroca` | bambu virando aço |
| `espadaAco`, `cabo` | espada de aço com o cabo; cabo da vara de bambu |
| `pinheiro(v, nevado, armadura, treme)` | pinheiro da trilha, com ou sem neve; `ESPADA_PINHO = true` crava a espada nele |
| `neve`, `ponteP`, `flocos`, `faltam` | cenários, neve ou pétala, contador |

## Outras fontes em `_fonte\`
| Arquivo | O que tem |
|---|---|
| `vila.js` | vila no outono, celeiro, festa, Mika, menino, moradores e Naoki (`pessoa('naoki')`, `rostoG`, `bustoK`, `kaitoV`), `balao` de fala, estrada fora da vila (`vila(c, v, { estrada: true })`) |
| `golpe.js` | a cena em que o bambu vira aço: `golpe(v)` |
| `base.html` | página que carrega as peças e a legenda |
| `p1_v4_cenas.txt` | as 20 cenas da Parte 1 atual, o duelo e a lista de sons (`p1_cenas.txt` é a v3) |
| `comum.js`, `gigante.js`, `emenda.js` | ajudantes comuns; o gigante do escudo; o quadro que termina a Parte 2 e abre a Parte 3 |
| `p2_pecas.js`, `p2_cenas.txt` | velho, pinheiro que cai, tora, tigela, neve; cenas da Parte 2 (nomes com prefixo `a`) |
| `p3_pecas.js`, `p3_cenas.txt` | Kaito ferido, Dozan, Yori, arqueiros; cenas da Parte 3 (prefixo `b`) |
| `combate.js` | lutas das Partes 3 e 4: contato calculado, efeitos, sons e verificador (exemplo em `_teste-luta\`) |
| `p3v5_*`, `p4_*` | cenas e peças das Partes 3 (prefixo `d`) e 4 (prefixo `e`) |
| `GUIA-ANIMADOR.md` | contrato de quem anima uma parte |
| `remontar.txt`, `remontar_p2.txt`, `remontar_p3.txt` | comando de montagem de cada parte |

Fundo desfocado: use `borra` de `p1_cenas.txt`, que desenha tudo e desfoca uma vez só. Com o filtro ligado durante o desenho, seis cenas levaram 15 dos 18 minutos do render da v1.

Ficha visual aprovada: `_ficha-kaito\kaito_ficha_v2.png`.

## Voz
**Decisão final do usuário (22/12/2026): Antonio.** Ouviu Kokoro e Piper e não quis nenhuma. `voz.txt`: Antonio natural, sem mexer no tom. O tom mais grave (`-12Hz`) foi reprovado pelo usuário ("bem esquisita, nem parece pt-BR"): nunca alterar o tom da voz. Falas de 12 a 20 palavras, em frases ligadas: as curtas soaram falsas, e a versão reescrita foi aprovada.

## Regras de coerência
0. Corpo e tamanho das coisas: `..\..\padroes\ANATOMIA-E-ESCALA.md`. Nada de "golpe único": ele treina, fica mais forte e usa golpes variados.
1. Bando sempre à esquerda; Kaito, a vila e o pinheiro da trilha à direita. No treino, o pinheiro fica à esquerda, no lugar da tela onde aparece o bandido.
2. Sem sangue: o golpe parte a arma, não o corpo.
3. O corte da cena 18 e o congelamento da cena 2 usam a mesma pose (`POSEA`), a mesma câmera e o mesmo lugar na tela.
4. A posição do bandido é calculada a partir da lâmina do Kaito no instante do golpe, para o contato ser exato. No duelo é o contrário: `mira` ajusta o Naoki até o bambu cair na mão e no peito do Kaito.
5. Naoki é honrado e frio: não ri, não humilha, e a espada dele fica na cintura. Selo vermelho no peito, igual ao dos sacos de arroz.
6. Kaito segura a espada com uma mão só até o duelo; do treino em diante, sempre com as duas.
