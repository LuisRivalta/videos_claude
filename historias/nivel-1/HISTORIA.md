# Nível 1

**Padrão:** PADRÃO DE VIDEOS 1 (`..\..\padroes\PADRAO-DE-VIDEOS-1.md`): 2D vetorial em canvas, vertical 1080x1920, narradora em primeira pessoa, legenda palavra por palavra.
**Situação:** Temporada 1 completa: 8 episódios publicáveis, de 1 a 2 minutos cada, todos em `videos-finais\`.

## Ideia
A Malu passeia com a cachorra Amora às seis da manhã. A Amora cava o canteiro do vizinho e acha uma
pedra brilhante. A Malu pega a pedra e o mundo vira um RPG: todo mundo ganha nome e nível em cima
da cabeça. A Malu é **Nível 1**. A Amora é **Nível 99, lendária**.

O humor da série está nesse contraste: a dona é fraca, a cachorra é a mais forte da rua e não obedece.
A Malu vai ganhando nível ao longo da história com coisas que só ela tem: esperteza (Ep 2),
honestidade (Ep 3) e o vínculo com a Amora (Ep 7 e 8).

## Arco da Temporada 1 (8 episódios)
| Ep | Título | O que acontece | Nível da Malu | Gancho do fim |
|---|---|---|---|---|
| 1 | A Pedra (com a parte 2, O Regador) | Ela acha a pedra, o mundo vira jogo, a Amora derrota o Tigrão (Nv 63) com um latido. Na parte 2, uma missão da Dona Rita falha, mas a Amora faz um arco-íris e cumpre a missão. | 1 | De noite, o Tigrão sobe de nível e chama o bando. |
| 2 | A Revanche | O Tigrão volta Nv 70, com um bando de gatos e resistência a latido. A Malu vence com o cordão do moletom e ganha a primeira experiência. | 1 (99/100 pontos) | A pedra brilha e alguém está procurando por ela. |
| 3 | O Dono da Pedra | Um menino encapuzado (Theo) diz que a pedra é dele. A Malu devolve, mas a pedra volta sozinha: escolheu uma nova dona. A honestidade dá o ponto que faltava. | **2** | "Agora eles vão vir atrás de você." Três vultos nos telhados. |
| 4 | Os Outros Jogadores | Três caçadores Nv 40 miram a Amora, não a pedra. Habilidade nova **Comando**: a Amora obedece pela primeira vez e as duas fogem. | 2 | Um caçador tira o capuz: um rosto conhecido. |
| 5 | O Vizinho | Era o Seu Zé, avô do Theo. Ele escondeu a pedra no próprio canteiro e se infiltrou nos caçadores. O Tigrão era o guarda-costas dele e vira aliado. A equipe se forma. | 2 | O chefe dos caçadores, Nv 100, sabe onde a Malu mora. |
| 6 | O Chefe dos Caçadores | De noite, o chefe ataca. Ele rouba o nível dos pets lendários. O Comando já tinha sido usado no dia, e ele leva a Amora numa bolha. | 2 | Malu sozinha na calçada com a guia vazia. |
| 7 | Resgate | O radar do Theo acha a Amora no galpão do fim da rua, cheio de pets presos. A bolha racha quando ela vê a Malu. Habilidade nova **Vínculo**. | **5** | A porta fecha; o chefe está lá dentro com elas. |
| 8 | Nível 1 (final) | A equipe derruba a porta e o Tigrão estoura as bolhas. Os pets recebem o nível de volta e o do chefe cai até 30. O raio bate no escudo do Vínculo: a Amora escolhe a Malu. O aparelho explode e o chefe cai para o **Nível 1** e foge. | 5 | FIM da Temporada 1. A pedra mostra um mapa com outras pedras. |

**De onde vem o título:** a Malu começa no Nível 1. No final, quem vai para o Nível 1 é o chefe,
porque todo o nível dele era roubado. Fica o fio para uma 2ª temporada: outras pedras no mapa e o
rosto do chefe, que nunca foi mostrado.

## Personagens
| Personagem | Aparência | Papel | Nível | Função no código |
|---|---|---|---|---|
| **Malu** | 21 anos, loira escura de rabo de cavalo com laço rosa, olhos castanhos, magra e baixinha, moletom lilás com cordão, calça azul-marinho, tênis brancos | Narradora (primeira pessoa) | 1 → 2 (Ep 3) → 5 (Ep 7) | `maluSide` (perfil, anda, agacha), `maluBust` (close, luz azul da pedra), `maluBack` |
| **Amora** | Border collie de 1 ano, preta e branca: listra branca no focinho, peito, patas e ponta do rabo. Coleira vermelha com pingente dourado | Cachorra lendária, não obedece | 99 | `amoraSide` (anda, corre, cava, late, senta), `amoraFront` (close) |
| **Seu Zé** | Careca, bigode e laterais grisalhos, regata, bermuda azul, chinelo, caneca de café. De caçador: moletom cinza-escuro com capuz | Vizinho da casa 47 (verde-água), avô do Theo; escondeu a pedra e se infiltrou nos caçadores | 47 | `seuZe` (Ep 1), `zeFull` (corpo inteiro: `hoodie`, `mug`, `stone`, `walk`), `zeBust` (close, `hood`) |
| **Dona Rita** | Bobes cor-de-rosa, óculos redondos, roupão florido, regador verde | Vizinha da casa rosa (missão do Ep 1, parte 2) | 12 | `donaRita` |
| **Tigrão** | Gato laranja rajado e gordo, cicatriz no olho | Chefe nos Ep 1 e 2, guarda-costas do Seu Zé, aliado a partir do Ep 5 | 63 → 70 | `cat` (paleta `CAT0`), `tigrao` (no pilar do portão) |
| **Bando** | Pipoca (branca, Nv 22), Bigode (preto, Nv 18), Sardinha (cinza, Nv 25) | Gatos do Tigrão no Ep 2 | 18 a 25 | `bando`, lista `BANDO` |
| **Theo** | Uns 13 anos, pele morena, cabelo crespo curto, moletom azul-marinho com capuz, radar de luz azul | Neto do Seu Zé, ex-dono da pedra | 15 (aparecia como "???" no Ep 3) | `theo` (corpo inteiro: `hood`, `walk`, `reach`, `face`), `theoBust`, `gadget` |
| **Caçadores** | Encapuzados de moletom cinza-escuro, rosto no escuro, radar de luz vermelha | Querem a Amora (cão lendário) | 40 | `hunter`, `gadgetR`, `HX` (posições) |
| **Chefe dos Caçadores** | Encapuzado, olhos vermelhos acesos, rosto nunca mostrado | Rouba o nível de pets lendários | 100 → 1 | `chief` (na rua), `chiefG` (no galpão, Ep 8), `chiefBar` |
| **Pets do galpão** | Neve (gata branca, Nv 88), Pombo (Nv 61), Breu (gato preto, Nv 92), Fumaça (gato cinza, Nv 75) | Presos em bolhas com Nv 0 no Ep 7; soltos no Ep 8 | 0 → nível de volta | `GPETS`, `gPet`, `petBubble` |

## Habilidades e regras do jogo
- Placas de nome e nível em cima da cabeça (`worldPlate`) aparecem para todo mundo desde que a Malu pegou a pedra.
- **Experiência:** 100 pontos por nível. No Ep 2 ela chega a 99/100; a honestidade do Ep 3 dá o ponto que faltava.
- **Comando** (Nv 2, Ep 4): a Amora obedece **uma vez por dia**. No Ep 6 não funciona porque já foi usado de manhã.
- **Vínculo** (Nv 5, Ep 7): perto da Malu, ninguém prende a Amora. É o escudo azul que vence o chefe no Ep 8.
- **Roubar nível** (o poder do chefe): ele prende pets numa bolha vermelha e drena o nível deles. Solto, o pet recebe o nível de volta e o chefe perde o mesmo tanto.
- A pedra escolhe a dona: devolvida, ela volta sozinha (Ep 3).
- Radar azul = Theo (acha a pedra e a Amora). Radar vermelho = caçadores (mira pets lendários).

## Mundo e cenário
- **A rua** (`drawWorld`): casas a cada 1500 unidades de x, em camadas de profundidade (`layer(d)`): céu e prédios ao fundo, casas d=2.2, jardim d≈1.45, cerca d=1.25, calçada e personagens d=1, meio-fio d=0.8, primeiro plano desfocado.

  | Lugar | Posição |
  |---|---|
  | Casa da Malu | casa 2 da rua (`MHOUSE` = 3000) |
  | Casa 47 do Seu Zé | x=4500, portão em x=4830 (`GX`), com o canteiro onde a pedra estava |
  | Casa da Dona Rita | x=6000 (casa rosa, telhado de duas águas) |
  | Postes | a cada 3200 |

- **Hora:** amanhecer (céu rosado, luz quente vindo da esquerda, sombra puxada para o roxo). A noite usa `drawWorld(t, { night: 1 })` + `nightGrade()` (céu com lua, filtro escuro), com os personagens num filtro mais leve que o do cenário para não sumirem.
- **Jardim:** `drawWorld(t, { yard: 1, dug: 1 })` mostra o canteiro (cavado) do Seu Zé.
- **Galpão** (Ep 7 e 8): cenário próprio em coordenadas de tela (`galpao()`, câmera `gcam`, chão em y=0 que cai em y=1150 da tela). Paredes de metal, janelas altas, porta de enrolar no meio (x 300 a 800), caixotes nos cantos. `galpaoFora()` (no `cena.html` do Ep 7) desenha o galpão por fora.

## Regras de coerência desta história (aprendidas fazendo)
1. Cavar só em terra de jardim (`yard: 1`), nunca na calçada. Entrar num jardim só pelo portão aberto.
2. Quem anda pela rua anda na calçada, no chão do mundo (profundidade d entre 0.95 e 1.22, pés em y=0). Nunca desenhar personagem por cima do fundo desfocado em coordenadas de tela.
3. Placa de nome não pode cobrir rosto, nem ficar em cima de outra placa (escalonar a altura).
4. Personagem não fica atrás de bolha de outro pet (parece preso). Gato no muro não fica atrás da cabeça de ninguém.
5. Na fala, nada de sigla: "XP" vira "pontos". Na tela pode.
6. Recap de lembrança usa `flashbackLook` (sépia + "◀◀ LEMBRANÇA"); recap do episódio anterior usa `recapLook` ("◀◀ ANTERIORMENTE").
7. O dia da história conta: o Ep 4, o Ep 5 e o Ep 6 se passam no mesmo dia (manhã, tarde e noite), por isso o Comando já estava gasto.
8. Roupa coerente com o momento: o Seu Zé está de moletom de caçador no Ep 5, porque acabou de tirar o capuz, e de regata em casa, à noite e no dia seguinte.

## Episódios (pastas)
| Pasta | Vídeo do episódio | Duração | Publicado (com abertura) |
|---|---|---|---|
| ep01-a-pedra | `videos/ep01_cenas1-15_2d_v4.mp4` (aprovado) + `ep01_completo.mp4` (parte 1 + parte 2) | 45 s / 1:35 | `ep01_completo_com_abertura.mp4` |
| ep02-o-regador | `videos/ep02_o-regador.mp4` (parte 2 do Ep 1; a pasta manteve o nome antigo) | 50,5 s | dentro do Ep 1 |
| ep02-a-revanche | `videos/ep02_a-revanche.mp4` | 42 s | `ep02_a-revanche_com_abertura.mp4` |
| ep03-o-dono-da-pedra | `videos/ep03_o-dono-da-pedra_v2.mp4` (v2: o menino vem pela calçada) | 44 s | `ep03_o-dono-da-pedra_com_abertura.mp4` |
| ep04-os-outros-jogadores | `videos/ep04_os-outros-jogadores.mp4` | 50,1 s | `..._com_abertura.mp4` (1:02) |
| ep05-o-vizinho | `videos/ep05_o-vizinho.mp4` | 49 s | `..._com_abertura.mp4` (1:01) |
| ep06-o-chefe-dos-cacadores | `videos/ep06_o-chefe-dos-cacadores.mp4` | 48,2 s | `..._com_abertura.mp4` (1:00) |
| ep07-resgate | `videos/ep07_resgate.mp4` | 51,8 s | `..._com_abertura.mp4` (1:03) |
| ep08-nivel-1 | `videos/ep08_nivel-1.mp4` | 53,2 s | `..._com_abertura.mp4` (1:06) |
| teste-estilo | testes de estilo do começo (não publicar) | | |

Cada pasta tem `EPISODIO.md` (falas, tempo de entrada, notas de coerência) e `falas.txt` (as falas, uma por linha).

## Pasta de entrega: `videos-finais\`
Cópias com nome legível, prontas para postar (os originais continuam em `epNN-*/videos/`):

```
01 - Ep 1 - A Pedra (completo).mp4      05 - Ep 5 - O Vizinho.mp4
02 - Ep 2 - A Revanche.mp4              06 - Ep 6 - O Chefe dos Caçadores.mp4
03 - Ep 3 - O Dono da Pedra.mp4         07 - Ep 7 - Resgate.mp4
04 - Ep 4 - Os Outros Jogadores.mp4     08 - Ep 8 - Nível 1 (final).mp4
```

As partes do Ep 1 separadas e sem abertura ficam nas pastas delas: `ep01-a-pedra/videos/ep01_cenas1-15_2d_v4.mp4` e `ep02-o-regador/videos/ep01_parte2_com_gancho.mp4`.

## Aberturas (gold open)
Cada episódio tem `abertura/` (10 a 13 s) antes do episódio:
- **Ep 1:** abertura fria. A cena congela no confronto com o Tigrão: "Essa sou eu. Nível um. / Encarando um chefe nível sessenta e três. / Como eu vim parar aqui?". Rebobina: "Tudo começou com uma pedra brilhante."
- **Ep 2 a 8:** premissa ("Eu achei uma pedra brilhante. / E o mundo virou um jogo.") e depois "◀◀ ANTERIORMENTE" com duas falas sobre o fim do episódio anterior.
- Sempre termina no cartão "NÍVEL 1" com o nome do episódio, sem legenda por cima (`window.NOSUB`).
- O plano de cada abertura fica em `PLAN[n]` no `abertura/cena.html` (Ep 1 a 3 usam `abertura_v2.mp4`, a versão sem legenda no cartão).

## Se houver Temporada 2
- Pontas abertas: o mapa com outras pedras (Ep 8) e a identidade do chefe, agora Nv 1, que fugiu sem tirar o capuz.
- Equipe no fim da T1: Malu Nv 5 (Comando e Vínculo), Amora Nv 99, Theo Nv 15, Seu Zé Nv 47, Tigrão Nv 70.
- Partir do `ep08-nivel-1/cena.html`, que tem todas as peças (rua, galpão, chefe, bolhas, mapa).
