# Ep 01 "A Pedra"

História: Nível 1. Duração: 45 s. Estilo: 2D vetorial (`cena.html`, canvas). A versão 3D antiga ficou em `cena-3d.html`.

## Roteiro
| # | Tempo | Cena (o que aparece) | Fala | Situação |
|---|---|---|---|---|
| 1 | 0,0 | Câmera desce do céu do amanhecer até a rua; relógio "06:00" | "Seis da manhã." | pronta |
| 2 | 3,0 | Close da Malu com sono, bocejo + placa "Malu 21 anos" | "Malu, vinte e um anos." | pronta |
| 3 | 5,8 | Câmera baixa, Amora arrastando a Malu pela guia + placa "Amora 1 ano" | "E a Amora, que não obedece." | pronta |
| 4 | 8,9 | Portão do Seu Zé aberto: Amora entra no jardim da frente e cava o canteiro de flores; brilho azul | "Até que ela achou alguma coisa." | pronta |
| 5 | 11,9 | Close: Malu com a pedra na mão, luz azul no rosto | "Uma pedra. Quente." | pronta |
| 6 | 14,6 | Clarão + glitch; caixa "SISTEMA" carregando o mundo | "Aí o mundo travou." | pronta |
| 7 | 16,9 | Vizinhos com placa: Seu Zé Nv 47, Dona Rita Nv 12, Pombo Nv 3 | "Todo mundo tinha um nível." | pronta |
| 8 | 19,9 | Close da Malu + painel do jogador: Nv 1, Classe: Passeadora | "Eu? Nível um." | pronta |
| 9 | 22,3 | Amora com aura dourada: Nv 99 LENDÁRIO | "A Amora? Noventa e nove." | pronta |
| 10 | 25,8 | Caixa de missão: Proteja sua dona (0/1) | "E apareceu uma missão." | pronta |
| 11 | 28,6 | Close da Malu confusa, interrogações | "Proteger... de quê?" | pronta |
| 12 | 31,0 | Tigrão (gato do Seu Zé) no poste do portão, barra de CHEFE Nv 63 | "Aí o gato do Seu Zé apareceu." | pronta |
| 13 | 34,3 | Close da Amora tranquila; brilho dourado nos olhos | "A Amora nem piscou." | pronta |
| 14 | 36,6 | Latido: onda de choque, gato voa, -9999 CRÍTICO, chefe derrotado | "Um latido." | pronta |
| 15 | 39,6 | Missão cumprida (+500 XP pra Amora); close da Malu, Nv 1, +0 XP | "Missão cumprida. E eu? Continuo nível um." | pronta |

Os tempos das falas ficam no `roteiro.json`; os cortes de cena, na lista `SC` do `cena.html`.

## Vídeos
- `videos\ep01_cenas1-15_2d_v4.mp4`: versão atual, 2D, cenas 1 a 15, 45 s (cenas 4 a 6 no jardim da frente da casa 47; voz pt-BR-FranciscaNeural).
- `videos\ep01_cenas1-15_2d.mp4` a `_v3.mp4`: versões anteriores (voz multilíngue com erros; cavação na calçada).
- `videos\ep1_cenas1-5_v2.mp4` e `videos\ep1_cenas1-5.mp4`: versões 3D antigas (cenas 1 a 5).

## Anotações
- Ver um quadro parado no navegador: `cena.html?t=12.5` (com o servidor local ligado).
- Cenas no jardim: `drawWorld(t, { yard: 1 })` troca cerca, postes e calçada por gramado com canteiro (`yardLayer`).
- Personagens nas cenas abertas ficam na metade de cima; a legenda cai sobre a calçada.

## Publicação
- Vídeo publicado: `videos/ep01_completo_com_abertura.mp4` (parte 1 (este episódio) + parte 2 (`../ep02-o-regador`) = `videos/ep01_completo.mp4` (1:35); publicado com a abertura fria).
- Cópia de entrega: `../videos-finais/01 - Ep 1 - A Pedra (completo).mp4`.
- Abertura: abertura fria: a cena congela no confronto com o Tigrão ("Essa sou eu. Nível um."), rebobina e volta à pedra. Usar `abertura/videos/abertura_v2.mp4` (sem legenda no cartão do título).
- Falas uma por linha em `falas.txt`.
