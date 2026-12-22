# O Falso, Parte 1: O Falso Samurai

**Duração:** 147.2 s, 24 quadros por segundo. **Voz:** Antonio, sem alterar o tom.
**Fontes:** `..\_fonte\p1_v4_cenas.txt` (cenas), `pecas.js`, `vila.js`, `golpe.js`, `base.html`. Comando: linha 4 de `..\_fonte\remontar.txt`.
**Versões 1 a 3 (sem o Naoki):** `..\ep01-a-espada-de-bambu\`.

## Falas e cenas
| # | Início da fala | Fala | O que se vê |
|---|---|---|---|
| 1 | 0.4 | Eu nunca fui samurai, mas os quarenta homens na minha frente ainda não sabem disso. | ponte, de costas: furo em meia-lua, os quarenta ao fundo |
| 2 | 6.2 | E pra você entender como eu vim parar nessa ponte, a gente tem que voltar seis meses. | primeiro bandido corre; congela; fita volta |
| 3 | 12.6 | Eu estava morrendo de fome, então tirei a armadura e a espada de um morto e entrei na primeira vila. | costas do Kaito com a armadura e a espada do morto; entra na vila arrastando os pés |
| 4 | 19.0 | Eu só queria uma tigela de arroz. Ia comer, agradecer e sumir dali. | Mika oferece a tigela; bandidos levam sacos ao fundo |
| 5 | 25.3 | Só que três bandidos estavam roubando a vila, bateram o olho na armadura e saíram correndo com medo de mim. | bandidos reconhecem a armadura, largam os sacos e fogem |
| 6 | 32.7 | Todo mundo começou a me chamar de samurai, e eu, de barriga vazia, deixei. | vila se curva; ele sorri falso |
| 7 | 38.6 | A Mika, que cuidava do celeiro, convenceu a vila inteira a parar de pagar os bandidos, porque agora eles tinham a mim. | Mika tranca o celeiro; todos olham para o Kaito |
| 8 | 46.6 | E toda noite ela ainda passava o arroz dela pra minha tigela, dizendo que já tinha comido. | Mika passa o arroz dela para a tigela dele |
| 9 | 52.5 | Até que, na festa da colheita, chegou o Naoki, um nobre que nunca tinha perdido uma luta. | festa; Naoki chega andando, placa com o nome, todos param |
| 10 | 59.5 | Ele viu como eu segurava a espada, percebeu tudo e me mandou contar a verdade, mas eu menti de novo. | Kaito ergue a espada com uma mão só; Naoki: "Diga a verdade e eu vou embora."; sorriso falso |
| 11 | 66.9 | Ele só pegou uma vara de bambu da festa, e eu fui pra cima com a espada de aço. | Naoki pega a vara de bambu e deixa a própria espada na cintura; Kaito corre com a de aço |
| 12 | 72.8 | Cortei o vento duas vezes, e na terceira o bambu arrancou a espada da minha mão. | Naoki recua duas vezes; bate na mão, a espada voa; o bambu racha no peito e Kaito cai |
| 13 | 79.4 | A espada era de verdade e a armadura também, então todo mundo entendeu que o falso era eu. | a espada de aço brilha no chão; rostos da vila fecham; Kaito cabisbaixo |
| 14 | 86.1 | A Mika tinha passado fome por mim. Ela perguntou se pelo menos eu sabia lutar, e eu não consegui responder. | Mika chora com a tigela; pergunta e recolhe a tigela dele; ele não responde |
| 15 | 94.8 | Me jogaram pra fora, e eu gritei que os bandidos iam voltar na primavera, mas ninguém acredita num mentiroso. | expulso, aponta para a estrada; a vila vira as costas e Naoki passa levando a espada |
| 16 | 102.6 | Na saída da vila, o Naoki cravou a minha espada num pinheiro e falou: quando souber usar, vem buscar. | Naoki crava a espada no pinheiro, joga o bambu e vai embora: "Quando souber usar, vem buscar." |
| 17 | 110.5 | Eu fiquei sozinho na neve, com o bambu dele na mão e vergonha demais pra ir embora. | o mesmo pinheiro com neve e a espada cravada; Kaito com o bambu |
| 18 | 116.5 | Eu não sabia lutar, então treinei o inverno inteiro, todo santo dia, até ficar forte de verdade. | treinos variados, o corpo muda, e o bambu vira aço na ponte; 40 para 39 |
| 19 | 128.9 | Um já foi. Faltam trinta e nove, e nessa ponte só cabe um. | close da máscara; ele volta a se sentar |
| 20 | 135.6 | Mas não foi fácil. Quatro meses antes, eu batia no pinheiro e quem caía era eu, de cara na neve. | dia 1: bate no pinheiro e quem cai é ele; cartão CONTINUA, Parte 2, O Inverno |

## Coerência conferida
- A espada do Kaito é de aço desde o começo: veio do morto junto com a armadura.
- Kaito segura com uma mão só (vaidade); no treino e na ponte usa as duas.
- Duelo: Naoki à esquerda, Kaito à direita. Os dois golpes são calculados (`mira`) para o bambu cair na mão e no peito.
- A vara rachada no peito é a que o Naoki joga na 16 e a arma do treino nas 17, 18 e 20.
- A espada fica cravada no pinheiro, na altura da cintura, da 16 em diante. Na ponte ela já está com ele (a Parte 2 mostra como).
- O selo no peito do Naoki é o mesmo dos sacos de arroz: é a pista da temporada, ninguém comenta.
- O meio passo para trás do Naoki volta na Parte 3.

## Render
`FPS=24 ABAS=3 node render__Claude_Code_MS125_luisgfr.mjs <ffmpeg> <episódio> <saida.mp4>`; depois `sons__...py` com o `sons.json` (sai do `window.SONS`).

## Versões
- **v4 (22/12/2026):** primeira com o Naoki. Cenas 9 a 17 novas; 18 a 20 são as antigas 16 a 18, agora com a espada no pinheiro. O arquivo entregue é o `v4b`: igual ao `v4`, com a legenda que cortava na borda ("QUARENTA HOMENS") corrigida. **Aprovado pelo usuário ("gostei, segue").**
