# Ep 02 "O Regador"

História: Nível 1. Duração: 43 s. Estilo: 2D vetorial (`cena.html`, canvas), a partir do motor do ep01.

Malu quer subir de nível. O sistema dá a missão "Ajude um vizinho". Ela vai ajudar a Dona Rita a regar o jardim, a Amora pula no jato e o regador cai na cabeça da Dona Rita. A missão falha. A Amora se sacode, o borrifo contra o sol da manhã faz um arco-íris e a Dona Rita adora. A missão é cumprida, mas os pontos vão para a Amora.

## Roteiro
| # | Tempo | Cena (o que aparece) | Fala | Situação |
|---|---|---|---|---|
| 1 | 0,0 | Câmera desce do céu até a rua; relógio "06:00"; Malu e Amora passeando | "No outro dia, seis da manhã." | pronta |
| 2 | 3,0 | Close da Malu decidida + painel do jogador (Nv 1, XP 0/100) | "Eu queria subir de nível." | pronta |
| 3 | 5,4 | Andando na calçada; caixa "Nova missão: Ajude um vizinho (+50 XP)" | "E o sistema me deu uma missão." | pronta |
| 4 | 8,0 | Dona Rita rega o jardim da casa 12 (atrás da cerca), placa Nv 12; Malu e Amora chegam | "A Dona Rita regava o jardim." | pronta |
| 5 | 10,8 | No portão aberto: Malu acena ("Posso ajudar?"), Rita responde ("Que gentil!") | "Eu ofereci ajuda." | pronta |
| 6 | 12,9 | Dentro do jardim: Rita entrega o regador; "Item obtido: Regador" | "Ela me deu o regador." | pronta |
| 7 | 15,0 | Malu rega o canteiro; o jato passa por cima da Amora, que fica atenta ("!") | "A Amora achou que era brincadeira." | pronta |
| 8 | 17,8 | Amora pula e morde o jato ("NHAC!"); o regador voa da mão da Malu | "Ela pulou na água." | pronta |
| 9 | 20,2 | O regador cai de cabeça pra baixo na cabeça da Dona Rita ("SPLASH!"); ela fica molhada | "E molhou a Dona Rita inteira." | pronta |
| 10 | 23,0 | Close da Malu sem graça; caixa vermelha "Missão falhou" | "Missão falhou." | pronta |
| 11 | 25,0 | Close de frente: Amora se sacode, gotas pra todo lado | "Aí a Amora se sacudiu." | pronta |
| 12 | 27,6 | Plano aberto do jardim: o borrifo contra o sol forma um arco-íris | "E fez um arco-íris no jardim." | pronta |
| 13 | 30,6 | Dona Rita molhada, com o regador de chapéu, apaixonada; corações | "A Dona Rita amou." | pronta |
| 14 | 32,8 | Malu (molhada) e Amora; caixa "Missão cumprida (+50 XP → Amora)" | "Missão cumprida. Cinquenta pontos pra Amora." | pronta |
| 15 | 37,0 | Close da Malu molhada, painel Nv 1, "+0 XP"; escurece | "E eu? Molhada. E nível um." | pronta |

Os tempos das falas ficam no `roteiro.json`; os cortes de cena, na lista `SC` do `cena.html`.

## Coerência (conferido)
- Tudo acontece na mesma rua do ep01: casa 12 da Dona Rita (x=6000, portão em x=5670). Jardim da frente com canteiro de flores em `bedX = RITA + 700`.
- A Malu só entra no jardim depois que a Dona Rita deixa (cena 5 no portão, cena 6 já dentro).
- O arco-íris vem do borrifo da Amora contra o sol baixo da manhã. A Malu fica molhada porque estava do lado da Amora quando ela se sacudiu.
- Na fala, "XP" vira "pontos" (a voz poderia ler "XP" errado); na tela continua "+50 XP".

## Vídeos
- `videos\ep02_o-regador.mp4`: versão atual, 43 s.

## Anotações
- Peças novas deste episódio no `cena.html`: `wcan` (regador), `stream` (jato), `splash`, `drips`, `rainbow`, `heart`, `bubble` (balão de fala), `itemPopup`, `questBox(t, a, estado, título, recompensa)`, `donaRita({ face, arms, wet, hat })`, `maluBust({ wet })`, `maluSide` devolve `farHand` (mão da guia).
- Quadro parado: `cena.html?t=20.8` com o servidor local ligado.

## Gancho (41–50,5 s) e junção com o Ep 1
Este vídeo agora é a parte 2 do Ep 1. No fim, à noite: "Mas o Tigrão não esqueceu." (Tigrão no muro, olhos acesos,
ALERTA Nv 63 → Nv 70) e "E ele não vinha sozinho." (olhos do bando acendendo, CONTINUA... Episódio 2: A Revanche).
Render: `videos/ep01_parte2_com_gancho.mp4`; vídeo publicado: `../ep01-a-pedra/videos/ep01_completo.mp4`.
A pasta não pôde ser renomeada (Windows negou acesso, provavelmente aberta em outro programa).

## Publicação
- Vídeo publicado: `../ep01-a-pedra/videos/ep01_completo_com_abertura.mp4` (vai publicado dentro do Ep 1 (parte 2)).
- Cópia de entrega: `../videos-finais/01 - Ep 1 - A Pedra (completo).mp4`.
- Abertura: não tem abertura própria (usa a do Ep 1).
- Falas uma por linha em `falas.txt`.
