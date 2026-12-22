# O Falso, Parte 3: A Dívida (v5)

Título proposto: **A Dívida** (os bandidos vêm cobrar a vila, e ele vem pagar o que deve a ela). Título de trabalho: "O Aviso".
PADRÃO DE VIDEOS 1, 24 quadros por segundo, voz do Antonio sem mexer no tom. 1 fala de recap + 17 falas.
**Duração estimada:** cerca de 2:32, pelo ritmo da voz na Parte 2. Luta: cerca de 1:06 (cenas 13 a 18).
**Falas:** `falas.txt`, uma por linha, na ordem da tabela.
**Folgas sugeridas:** `3:.3,4:.4,5:.5,6:.8,7:2.5,10:.4,11:2.4,12:.4,13:2,14:4.4,15:7,16:11,17:1,18:5`
**Se passar de 2:35:** cortar das folgas 11, 14 e 18. Nunca do abraço (7) nem da luta contra três (16).

## 1. Regras que valem para a parte inteira

- **Lados:** bando à esquerda, Kaito e vila à direita. Ninguém passa para o outro lado do Kaito.
- **Por que dois e três cabem numa ponte de um homem:** nunca lado a lado. Um vem na frente, o outro ataca por cima dele, o terceiro pula. A largura da ponte continua valendo.
- **Medidas:** adulto = 640. Chão em y 0. Alcance do Kaito parado: cerca de 420 até a ponta da espada, 270 até o meio da lâmina. Lança comum: cerca de 500.
- **Alturas:** ALTO = cabeça (acima de 520). MEIO = tronco (260 a 520). BAIXO = pernas (abaixo de 260).
- **Bloqueio:** a arma do Kaito vai até a altura do golpe, e o encontro está escrito em cada linha. As coordenadas são o ponto de partida; a posição final sai de `mira`/`miraB`, com o contato marcado.
- **Golpe no ar:** só quando o texto diz para onde o outro saiu.
- **Sempre com as duas mãos** na espada quando ela está fora da bainha.
- **Roupa:** cenas 2 a 10 sem armadura e sem máscara (camisa de treino, mãos enfaixadas, espada na bainha). Da 11 em diante, armadura inteira e meia máscara, como na Parte 1.
- **Estação:** primavera. A vila é a mesma da Parte 1, com flor no lugar das folhas vermelhas.
- **Sem sangue.** Quem cai volta desarmado para o lado do bando.
- **Contador FALTAM:** começa em 40, na cena 12, e termina em 33. Some nos closes de rosto.
- **Faixa da legenda (y 1250 a 1500) livre.**

## 2. O que é reaproveitado e o que é novo

**Atenção aos arquivos:** as funções `a14` a `a18` da ponte (vestir a armadura, "próximo", segundo homem, gigante, golpe no escudo) estão em `_fonte\p2_cenas.txt`. O `_fonte\p2_v4_cenas.txt` tem funções com os mesmos nomes e outro conteúdo (o treino). Cenas `b` estão em `_fonte\p3_cenas.txt`, e cenas `c` são da Parte 1.

| Cena | Situação | De onde vem |
|---|---|---|
| 1 | pronta, remontada | Parte 1 (vila, expulsão) e treino da Parte 2 v5 (`a15` e `a18` do `p2_v4_cenas.txt`) |
| 2 | nova com cenário pronto | trilha (`aTrilha`, `aPedra`, `aTigela`), `vila`, `celeiro(x, porta, tranca)` |
| 3 | nova, com 1 s da Parte 1 (`c14`, a pergunta da Mika) | Mika de lado e de rosto prontas |
| 4, 5, 7 | **novas** (ajoelhar, tigela, abraço) | `bustoK`/`rostoK` fase 1, `rostoG` da Mika |
| 6 | meia nova | `mikaLenco` de `b14` (ponta desfiada) e `aTigela` |
| 8 | nova, curta | `c5` e `c7` da Parte 1 como lembrança |
| 9, 10 | nova: o desenho na terra | peças de `a4` (Parte 2); a ponte riscada, que tinha saído de lá, entra aqui |
| 11 | três quartos prontos | `a14`, trechos da couraça, caneleira e máscara; Mika amarrando o cordão é novo |
| 12 | pronta | `c1` da Parte 1 e o plano de `a14` com o bando chegando |
| 13 | pronta | corrida de `c2` + `mundoPonte` de `golpe.js`, sem o trecho da neve |
| 14 | pronta | fim de `a15` ("PRÓXIMO.") + `a16` inteira |
| 15, 16 | **novas** | poses prontas que servem: pisada (`b9`), bloqueio alto (`b10`), abaixar e meio passo (Parte 2), corte de tronco (Parte 2) |
| 17 | nova, curta | busto com máscara e `SENTADO` |
| 18 | pronta, com um acréscimo | `a17`; novo é o chute no machado |

**Não usar:** o golpe no escudo (`a18`), `emenda`, braço ferido e ombreira amassada (`kaitoM`, `sodeA`).

## 3. Tabela de cenas

Palavras em **negrito** na coluna da imagem são as da fala em que a ação acontece.

| # | Fala exata | O que se vê | Na tela |
|---|---|---|---|
| 1 (recap) | Eu fingi ser samurai, fui expulso, e treinei o inverno inteiro sozinho. | **samurai:** o sorriso falso na vila. **expulso:** de joelhos na estrada. **inverno inteiro:** dois cortes rápidos: a espada saindo do pinheiro, os troncos caindo. | "◀◀ ANTERIORMENTE" e "O FALSO · PARTE 3" |
| 2 | Aí eu desci pra avisar que os bandidos estavam chegando, e a vila bateu a porta na minha cara. | **eu desci:** ele na trilha, sem armadura, pega a tigela vazia de cima da pedra. **os bandidos estavam chegando:** lá do outro lado do vale, pequena, uma fila escura com a bandeira. Ele corre. **bateu a porta:** a vila na frente do celeiro; o homem que o expulsou empurra a porta, que fecha a um palmo do nariz dele; a tranca cai. | balão de dentro: "VAI EMBORA, MENTIROSO!" |
| 3 | Só a Mika ficou, a mesma que me perguntou se eu sabia lutar, e que eu deixei sem resposta. | **a Mika ficou:** a porta fechada; a câmera anda para o lado, e ela está do lado de fora, parada, a mão no lenço. **me perguntou:** 1 s da Parte 1: ela com a tigela, chorando. **sem resposta:** volta aos dois, a três passos um do outro. Ele abre a boca, fecha, abaixa os olhos. | nada |
| 4 | Então eu ajoelhei e falei: Mika, me perdoa. Eu menti, e você passou fome por causa disso. | **ajoelhei:** os dois joelhos na terra, a espada tirada da cintura e deitada no chão ao lado. Ele fala olhando para ela, sem esconder o rosto. **me perdoa:** close dele. **passou fome:** close da Mika: ela aperta os lábios e desvia o olhar. | balão "ME PERDOA." |
| 5 | Não tem desculpa pro que eu fiz, e eu não quero nada em troca. Só vim devolver a tigela. | **Não tem desculpa:** ele abaixa a cabeça. **devolver a tigela:** tira a tigela de dentro da camisa e a estende com as duas mãos enfaixadas, limpa e vazia. O fio azul está virado para ela. | nada |
| 6 | Ela olhou o fio azul, o mesmo do lenço dela, e eu entendi quem tinha me dado comida no inverno. | **fio azul:** close da tigela. **lenço dela:** a câmera sobe até a ponta do lenço, desfiada, com um fio faltando. **eu entendi:** close dele: olha o fio, olha o lenço, e os olhos enchem. Ele passou o inverno sendo alimentado por quem ele deixou com fome. | nada |
| 7 | Ela demorou pra responder. Aí me abraçou forte e falou que me perdoava, e eu chorei que nem criança. | **O centro do episódio.** Ver a seção 4. | balão "EU TE PERDOO." |
| 8 | A vila só parou de pagar os bandidos porque acreditou em mim, então eles vinham se vingar por minha culpa. | **parou de pagar:** lembrança: Mika tranca o celeiro, os três bandidos fogem. **se vingar:** volta: um sino toca, os dois olham para o alto do vale; a fila de lanças está mais perto. **minha culpa:** ele enxuga o rosto e pega a espada do chão. | nada |
| 9 | O único caminho até a vila era a ponte, então era lá que eu ia esperar os quarenta. | Plano de cima, como o desenho do velho na Parte 2. O dedo do Kaito risca a terra para a Mika ver. **único caminho:** o rio, um risco grosso de lado a lado, com a casinha à direita. **a ponte:** dois traços cruzam o rio, o único lugar. **eu ia esperar:** ele põe uma pedrinha vermelha em cima da ponte. | "A PONTE" escrito ao lado do risco |
| 10 | Em campo aberto eles iam me cercar, mas a ponte é estreita, e ali só passa um de cada vez. | **campo aberto:** no mesmo desenho, a pedrinha aparece fora da ponte, e quarenta pontinhos a fecham num círculo. **cercar:** o círculo aperta. **a ponte é estreita:** a pedrinha volta para a ponte, e os pontinhos se espremem numa fila. **um de cada vez:** só o primeiro ponto entra na ponte. | os pontos se mexem sozinhos, uma vez só |
| 11 | Vesti a armadura do morto, porque três bandidos já tinham fugido só de olhar pra ela. | **Vesti a armadura:** couraça, caneleira. **já tinham fugido:** 0,8 s da Parte 1: os três correndo dela. **olhar pra ela:** as mãos da **Mika** dão o nó no cordão do ombro. **Folga:** ela segura o nó um instante e pergunta. Ele responde, e só então põe a máscara. | balões "E AGORA, SABE LUTAR?" e, depois, "SEI." |
| 12 | Foi assim que eu fui parar naquela ponte, na frente de quarenta homens que achavam que eu era samurai. | O primeiro quadro da Parte 1: ele de costas, sentado, o furo em meia-lua, os quarenta na frente. **achavam que eu era samurai:** contracampo: na fila, os três cobradores do outono reconhecem a armadura e dão um passo para trás. | "FALTAM 40" |
| 13 | O primeiro você já conhece: veio correndo sozinho e voltou com a lança quebrada. | Luta 1. **correndo sozinho:** a corrida da Parte 1. **lança quebrada:** o corte. A espada volta para a bainha. | 40 vira 39 |
| 14 | Eu me sentei de novo e chamei o próximo, e contra ele eu nem precisei da lâmina. | Luta 2. **chamei o próximo:** close, o dedo chamando. Depois `a16` inteira. | balão "PRÓXIMO."; 39 vira 38 |
| 15 | Aí eles pararam de vir sozinhos: dois atacaram juntos, um na minha cabeça e o outro nas pernas. | Luta 3. Os dois entram correndo no mesmo passo, o de trás com a lança apoiada por cima do ombro do da frente. | 38 vira 36 |
| 16 | Depois atacaram três, e eu não tinha tempo de pensar, só de fazer o que eu treinei. | Luta 4, a principal. Começa sem pausa: o terceiro grupo já vem pulando por cima dos dois caídos. | 36, 35, 34, 33 |
| 17 | Sete já tinham caído, e pela primeira vez na vida eu não estava fingindo nada. | **Sete já tinham caído:** ele ofega, vapor saindo da máscara, a fila inteira três passos mais para trás. **não estava fingindo:** close das mãos no cabo: tremem de cansaço, não de medo. Ele anda até x 240, guarda a espada e se senta, no mesmo lugar do começo. | "FALTAM 33" |
| 18 (gancho) | Aí a fila abriu no meio, e veio um homem que ocupava a ponte inteira sozinho. | `a17`: **a fila abriu:** os homens se espremem, a ponte treme. **ocupava a ponte inteira:** dos pés à cabeça do gigante. **Folga:** o machado, que o outro não conseguiu tirar da pedra, está no caminho: ele o arranca com um chute, sem parar de andar. Bate o escudo no chão. Kaito se levanta, e a sombra do porrete subindo cobre ele inteiro. Cartão. | "FALTAM 33", depois o cartão |

## 4. O perdão (cenas 3 a 7)

A Mika tem que reagir antes de abraçar. A cena 7 é lenta de propósito, mas nunca parada.

1. **Ela demorou pra responder:** plano médio, os dois de lado. Ela pega a tigela com as duas mãos. O polegar passa pelo fio. O queixo treme.
2. Ela dá um passo, ergue a mão fechada e bate no peito dele, sem força. Uma vez. Ele não se defende. A mão fica ali, fechada na camisa dele.
3. **me abraçou forte:** ela se ajoelha e puxa ele. A tigela fica na mão dela, encostada nas costas dele. As mãos dele ficam no ar meio segundo, sem saber se podem, e então fecham nas costas dela.
4. **me perdoava:** close por trás do ombro dele: o rosto dela de frente, olhos fechados, uma lágrima, balão pequeno.
5. **chorei que nem criança:** a câmera dá a volta com um corte: agora o rosto dele por cima do ombro dela, sem máscara, chorando sem segurar.
6. **Folga (2,5 s):** plano aberto, os dois pequenos na frente do celeiro, pétalas passando. A porta atrás deles se abre uma fresta: o menino espia.

**Som:** só vento e um passarinho. Sem tambor. O sino da cena 8 é que quebra o silêncio.
**Sem romance:** é perdão de quem dividiu fome.

## 5. Coreografias golpe a golpe (`padroes\COMBATE.md`)

Uma linha do tempo só da cena 13 à 18. Tempos em segundos dentro da cena, para encaixar nas palavras depois de gravar a voz.

### Luta 1: o apressado (cena 13, pronta)
Homem 1, lança, sozinho. **Ideia que o vence:** cortar a haste.
1. Ele corre da esquerda e estoca no MEIO, no peito do Kaito.
2. Kaito, já de pé em x 300, avança um passo e saca de BAIXO para ALTO. A lâmina sobe até o caminho da lança e corta a haste na metade. A ponta voa para o rio.
3. O homem, com meia haste na mão, cai sentado e recua. **39.** A espada volta para a bainha: clique.

### Luta 2: o cuidadoso (cena 14, pronta)
Homem 2, lança. **Ideia que o vence:** tomar a arma, com a espada na bainha.
1. Ele estoca no MEIO. Kaito se levanta, meio passo à frente, a bainha em pé no caminho: bainha contra haste, em (x 96, 520). A ponta passa por cima do ombro.
2. O homem puxa de volta. Kaito fecha a mão na haste e a prende contra a bainha.
3. Ele gira o quadril: a haste vira alavanca, as mãos do homem abrem uma depois da outra.
4. Batida seca com a ponta de trás da própria lança no peito dele. Ele cai sentado. **38.**
5. Kaito solta a lança para o rio, sem olhar, e se senta.

### Luta 3: os dois juntos (cena 15, cerca de 13,5 s)
Homem 3, na frente, agachado, lança curta: ataca as pernas. Homem 4, em pé logo atrás dele, lança comprida por cima do ombro do 3: ataca a cabeça. **Ideia que os vence:** usar o puxão de um para atrapalhar o outro.
Posições no primeiro golpe: Kaito x 240, espada na bainha. Homem 3 x -110. Homem 4 x -300.

| # | Tempo | Ataque | Resposta | Encontro | Como termina |
|---|---|---|---|---|---|
| 1 | "cabeça" | H4 estoca ALTO (570), da esquerda para a direita, na máscara | Kaito dobra os joelhos: a cabeça desce para 400, como fez com o tronco | nenhum: ele **abaixou** | a lança do H4 fica esticada por cima dele |
| 2 | "pernas" | H3 estoca BAIXO (110), na canela da frente | Kaito ergue o pé, deixa a ponta passar e **pisa** na haste | sola na haste, (x 150, 10) | a haste do H3 fica presa na pedra |
| 3 | +0,4 | H4 recolhe para estocar de novo; H3 puxa a dele com o corpo todo para trás | Kaito saca | | espada no ALTO, com as duas mãos |
| 4 | +0,4 | Kaito corta de CIMA para baixo, na haste presa | H3 só consegue puxar | lâmina na madeira, (x 60, 70) | a haste se parte rente às mãos do H3 |
| 5 | +0,2 | (consequência) | H3 fazia força para trás: voa e cai sentado nas canelas do H4 | costas no pé do H4, x -230 | H4 tropeça para a frente |
| 6 | ao mesmo tempo | a segunda estocada do H4 já vinha, MEIO (430), torta pelo tropeço | a espada do Kaito está embaixo: ele a **sobe** e pega a haste por baixo, com o meio da lâmina | (x 40, 400) | a ponta desvia para cima do ombro dele; a espada para no ALTO |
| 7 | +0,4 | Kaito avança (x 240 para 170) e desce as **costas da lâmina** no punho da frente do H4 | H4 está dobrado por cima do H3, sem recuo | (x -160, 440) | a lança cai da mão do H4 |
| 8 | +0,6 | H3, sentado, atira o toco da haste no rosto do Kaito, ALTO | Kaito sobe a espada de LADO e rebate o toco no ar | (x -20, 520) | o toco vai para o rio |
| 9 | +0,5 | Kaito pisa forte para a frente | H3 se levanta de costas, correndo, bate no H4, e os dois embolam | x -420 | **38 vira 36** |

Kaito termina em x 170, espada à frente, na altura da cintura.
**Som:** `vento1` (1), `madeira` (2), `lamina1` no saque, `madeira` forte (4), `queda` (5), `madeira` (6), `golpe` curto (7), `madeira` aguda (8), `queda` dupla (9).

### Luta 4: os três (cena 16, cerca de 17,5 s)
**Homem 5, espada:** rápido, emenda três golpes. **Homem 6, lança comprida:** fica atrás e fura os espaços que o 5 abre. **Homem 7, machado:** só força, entra pulando.
**Ideias que os vencem:** o 5, pelo tempo do golpe; o 6, perdendo a arma duas vezes; o 7, pelo mesmo erro que o Kaito cometeu no inverno.
Os quatro golpes do treino aparecem: de baixo (3), de cima (4), de lado (6) e de ponta (12).
Começo: Kaito x 170. H5 cai do pulo em x -230. H6 em x -480.

| # | Ataque | Resposta | Encontro | Como termina, e por que o próximo nasce daí |
|---|---|---|---|---|
| 1 | H5 pula por cima dos caídos e corta de CIMA, na cabeça | Kaito ergue a espada **deitada** acima da testa, duas mãos | meio de lâmina com meio de lâmina, (x 0, 650) | travados; os joelhos do Kaito dobram um pouco |
| 2 | H5 faz peso para baixo | Kaito abaixa a ponta da espada: ela vira uma rampa | lâmina escorre em lâmina | a espada do H5 desce raspando e bate na pedra, x -40; ele fica curvado |
| 3 | a ponta do Kaito já está embaixo: corte de BAIXO para cima | H5 **salta para trás**, x -230 para -320 | nenhum: a lâmina passa na frente do peito dele e só leva a ponta do lenço | espada do Kaito no ALTO, barriga aberta |
| 4 | H6 aproveita: estoca no MEIO (380), por baixo do braço do H5 | Kaito desce a espada, corte de CIMA, em cima da haste | lâmina na madeira, (x 0, 380) | a haste se parte; a ponta da espada termina embaixo |
| 5 | H5 volta (x -220) e corta BAIXO (130), na canela | a espada já está embaixo: Kaito só a põe em pé, ponta para o chão, na frente da perna | terço da ponta, (x 20, 130) | H5 recolhe por cima |
| 6 | H5 emenda na diagonal, ALTO (520), no ombro | Kaito vira os pulsos: ponta para cima, lâmina em pé, de LADO | terço da guarda, (x 20, 520) | H5 puxa a espada para trás, para o terceiro golpe |
| 7 | H5 corta de lado, ALTO (570), na cabeça | Kaito **abaixa**, como com o tronco | nenhum | a espada do H5 passa por cima e o peso dela gira o ombro dele |
| 8 | Kaito, de baixo, entra (x 170 para 0) e bate com o **cabo** da espada na barriga | H5 está de lado, sem defesa | (x -150, 330) | H5 dobra, larga a espada e cai de joelhos, curvado, x -260. **35** |
| 9 | H7 pisa nas costas curvadas do H5, salta e desce o machado de CIMA | Kaito dá **meio passo para trás**, x 0 para 80 | nenhum no Kaito; machado na pedra, x 0 | o machado entra na junta de duas pedras e prende. H7 fica curvado em x -130 |
| 10 | H6, com o que sobrou da haste, bate de lado, ALTO (560), por cima das costas do H7 | Kaito põe a lâmina em pé ao lado da cabeça | (x 10, 560) | a lâmina entra até a metade na madeira e **prende** |
| 11 | H6 puxa | Kaito gira os pulsos e puxa para baixo, com o corpo, como aprendeu no tronco | | o pau sai das mãos do H6 e cai no rio. A ponta da espada fica virada para ele |
| 12 | dali mesmo, estocada ALTA | H6 joga a cabeça para trás; a ponta **para a um palmo** do nariz | nenhum: Kaito segurou o golpe | H6 recua, tropeça no H5 caído e cai. **34** |
| 13 | H7, com o pé na pedra, ainda puxa o machado: **a mesma pose do Kaito puxando a espada do tronco** | Kaito olha, reconhece, e encosta a lâmina no ombro dele, fio ao lado do pescoço | lâmina no ombro, x -110 | H7 para. Olha para cima. Solta o cabo, ergue as mãos e volta de costas. **33** |

O machado fica cravado na ponte até a cena 18.
**Ritmo:** 1 a 4 em 4 s; 5 a 8 em 3,5 s, o trecho mais rápido do episódio; 9 e 10 em 2 s; 11 e 12 em 2 s; 13 respira, 2,5 s.
**Câmera:** de lado, uma só, andando com eles (`cx` -60, `z` .95). Um aperto rápido em 8 e outro em 13. Nenhum corte entre 1 e 10.
**Som:** `aparada1` (1), `raspada` (2), `vento2` (3), `madeira` (4), `lamina2` (5), `lamina3` (6), `vento1` (7), `golpe` (8), `estouro` com `tranca` (9), `madeira` (10), `raspada` e `agua` (11), `vento3` (12), `clique` (13).

## 6. Peças de desenho novas

| Peça | Cenas | Observação |
|---|---|---|
| **Abraço** | 7 | três desenhos: os dois de lado; o rosto dela por cima do ombro dele; o rosto dele por cima do ombro dela. Braços inteiros, mãos espalmadas nas costas |
| Kaito de frente, fase 1, sem máscara: chorando e pedindo perdão | 4 a 7 | `aRostoT` da Parte 2 ajuda |
| Kaito ajoelhado estendendo a tigela | 4, 5 | |
| Mika: queixo tremendo, soco sem força, chorando de olhos fechados | 4, 7 | |
| Vila em flor | 2 a 8, 11 | `vila` com outra cor de copa |
| Pedrinha vermelha e pontos que andam no desenho da terra | 9, 10 | |
| Mãos da Mika no cordão da armadura | 11 | |
| **Bandido com espada** e **bandido com machado** | 16 | `bandido` com `armaFn`; mudar cor e lenço para não repetir os da luta 3 |
| Lança comprida (haste 420) e haste com a lâmina presa na metade | 15, 16 | |
| Machado cravado, e o chute do gigante | 16 a 18 | |

**Mais difíceis:** 1) a luta 4; 2) o abraço, por ser todo de mãos e braços; 3) a luta 3, com um lutador na frente do outro.

## 7. Palavras de destaque da legenda

`samurai,inverno,bandidos,porta,mika,resposta,perdoa,fome,desculpa,tigela,fio,comida,abraçou,perdoava,vingar,culpa,ponte,quarenta,cercar,estreita,armadura,fugido,correndo,quebrada,próximo,lâmina,juntos,cabeça,pernas,três,treinei,sete,fingindo,fila,inteira`

## 8. Cartão final

**CONTINUA...** / PARTE 4 / **SEM ARMADURA**. Sem legenda, nos últimos 2,7 s.

## 9. Estado no último quadro (a Parte 4 abre aqui)

| | |
|---|---|
| Contador | **33** (inclui o gigante, Dozan e Yori) |
| Kaito | de pé em **x 240**, armadura inteira, máscara, espada na bainha, mão no cabo |
| Gigante | em **x -310**, escudo na frente, porrete saindo do ombro, sombra em cima do Kaito |
| Ponte | inteira, sem rachadura; sem o machado; sem restos de lança |
| Vila | longe, no celeiro; a Mika está com eles e com a tigela |
| Dozan e Yori | fundo da encosta, fora de vista |

Guardar a pose dos dois e a câmera (`cx -40, z .85`) como constantes novas em `_fonte\`. Não usar `emenda`, que tem o risco no escudo.

## 10. Coerência conferida

- **Fala 1 da Parte 1** ("os quarenta homens na minha frente ainda não sabem disso"): verdadeira. Os quarenta estão todos na frente dele, e nenhum sabe.
- **Fala 2** (como ele foi parar na ponte, seis meses antes): a cena 12 fecha esse arco com as mesmas palavras.
- **Fala 19** ("Um já foi. Faltam trinta e nove, e nessa ponte só cabe um"): verdadeira. O primeiro cai igual, e os grupos lutam em fila, nunca lado a lado.
- **A pergunta da Mika** ("pelo menos você sabia lutar?") foi feita na Parte 1. Ele responde "SEI." na cena 11.
- **A tigela** ficou na pedra na Parte 2. Ele a pega na descida. Ela fica com a Mika e volta na Parte 4.
- **Por que a vila não ouve o aviso:** é o mesmo aviso que ele gritou no outono, vindo do mesmo mentiroso.
- **Por que os bandidos vêm um a um no começo:** a ponte obriga, e os três cobradores estão com medo da armadura.
- **O motivo da ponte** aparece dito (9 e 10) e desenhado, antes de qualquer golpe.
