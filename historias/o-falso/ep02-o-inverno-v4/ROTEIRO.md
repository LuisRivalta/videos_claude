# O Falso, Parte 2: O Inverno, v4 (só o treino)

PADRÃO DE VIDEOS 1, 24 quadros por segundo, voz do Antonio sem mexer no tom. 1 fala de recap + 19 falas.
**Duração estimada:** cerca de 2:28 (calculada pelos tempos reais da versão anterior e pelo ritmo da voz dela). A Parte 1 aprovada tem 2:27.
**Falas:** `falas.txt`, uma por linha, na ordem da tabela.
**Folgas sugeridas:** `2:.4,4:.5,6:1.2,7:.5,8:.9,10:.4,12:.4,13:.4,14:.6,15:1.2,16:.2,17:1,18:.8,19:2.2,20:3.8`
**Se passar de 2:30:** cortar primeiro das folgas 6, 4 e 2, nunca do treino com a espada.

**O que mudou, a pedido do usuário:** ninguém empurra nem derruba o pinheiro. O teste é tirar a espada. Ele tenta no dia 1 e no 50 e cai, e consegue no 90. Depois disso o treino continua, porque ele ainda não sabe usá-la. O episódio acaba com o fim do treino: sem ponte, sem bandido, sem gigante.

## 1. Regras que valem para a parte inteira

- **Lados e medidas:** pinheiro, tora e troncos à esquerda, Kaito à direita, olhando para a esquerda. Chão em y 0, pinheiro em x -400, espada cravada na altura 262 (`ESP_G`).
- **O pinheiro fica de pé do começo ao fim.** Depois do dia 90, sobra nele só o corte da lâmina. Nas cenas seguintes, `ESPADA_PINHO = false`.
- **Enquadramento da espada:** as cenas 6, 8 e 15 usam a mesma câmera (`cx -130, z 1.15`), o mesmo pé no tronco (`PE_T`) e as mesmas mãos no cabo (`noCabo`). Só mudam o corpo dele e o resultado. É a imagem que conta a história.
- **Corpo (`aForca`):** fase 0 no dia 1; .86 no 10; .92 no 50; 1.0 na ladeira; 1.04 na nevasca e na meditação; 1.06 no 80; 1.08 no 90; 1.10 no 110; 1.12 no 120. Mãos enfaixadas do dia 10 em diante.
- **Sempre com as duas mãos.** A imagem mostra, a narração não comenta.
- **Sem armadura:** ela fica pendurada no galho do pinheiro, inclusive no último quadro.
- **Bambu do Naoki:** quebrado e fincado na neve em todas as cenas da clareira. Ele treina com o galho pesado até o dia 90.
- **Bainha:** vazia na cintura dele em todo o treino. Nas cenas prontas ela não aparece (`NADA` liga `semBainha`): acrescentar nas cenas 6 a 12. Só recebe a espada na 15 e na 20.
- **Uma espada só no quadro:** no pinheiro, na mão ou na bainha.
- **Troncos de treino:** têm a mesma grossura da tora da corda (88). São os que ele carrega na cena 12, e a pilha aparece atrás dele da 14 em diante. Assim o corte da tora, na 19, já foi preparado na 18.
- **Naoki** aparece só duas vezes, por 1 segundo ou menos: na 6 (já pronta) e na 19.
- **Contador:** só a placa "DIA N DE 120". A placa FALTAM não aparece.
- **Sem sangue. Faixa da legenda (y 1250 a 1500) livre.**

## 2. O que é reaproveitado

| Cena | Situação | Ajuste |
|---|---|---|
| 1, 2, 3, 5, 7 | pronta (`a1`, `a2`, `a3`, `a5`, `a7`) | bainha vazia na 7 |
| 4 | pronta (`a4`) | **tirar o desenho da ponte na terra** (os dois riscos de 3,52 a 3,92); os pontos do bando começam logo depois da casa |
| 6 | pronta (`a6`) | bainha vazia |
| 9, 10, 11 | prontas (`a9`, `a10`, `a11`) | bainha vazia |
| 8, 13, 15, 16, 17, 18, 19, 20 | **novas** | ver a tabela e as coreografias |
| 12 | dois terços prontos (`a12` até 3,72 s: ladeira e nevasca) | a placa da ladeira passa de "DIA 80" para "DIA 65"; novo só o trecho do galho |
| 14 | metade pronta (a esquiva abaixada de `a12`, de 7,3 s em diante) | novos o close dos olhos e a passagem por baixo |

Narração: as falas 1 a 7 e 9 a 11 são idênticas e têm o mesmo número, então `f1` a `f7` e `f9` a `f11` (mp3 e json) podem ser copiadas de `..\ep02-o-inverno\falas\`. Gravar só a 8 e da 12 à 20.
Cenas novas em arquivo próprio (por exemplo `_fonte\p2_v4_cenas.txt`), sem mexer em `p2_cenas.txt`.

## 3. Tabela de cenas

Palavras em **negrito** na coluna da imagem são as da fala em que a ação acontece.

| # | Fala exata | O que se vê | Na tela |
|---|---|---|---|
| 1 (recap) | Eu fingi ser samurai, a vila me expulsou, e minha espada ficou presa num pinheiro. | **Pronta.** O sorriso falso na vila, a expulsão, a espada no pinheiro com neve. | "◀◀ ANTERIORMENTE" e "O FALSO · PARTE 2" |
| 2 | Só que eu escondi uma coisa de você: quando eu achei o dono da armadura, ele ainda estava vivo. | **Pronta.** Kaito vai puxar o cordão, o velho segura o pulso dele, ele cai sentado. | "SEIS MESES ANTES" |
| 3 | Numa noite ele me mostrou como cortar, bloquear e firmar o pé, mas eu só pensava em comida. | **Pronta.** Fogueira: o velho corta, bloqueia, bate no pé torto do Kaito, que olha a panela. | balão "O RESTO É TREINAR." |
| 4 | Ele sabia que ia morrer, e pediu pra eu avisar a vila que o bando inteiro vinha na primavera. | **Pronta, sem a ponte riscada.** O nome que o público não ouve; a vila e os quarenta pontos na terra; a **folhinha verde** pousa em "primavera" (volta na cena 20). | balão "MEU NOME É..." |
| 5 | Também pediu pra eu entregar a espada a quem soubesse usar. Eu enterrei ele, vesti a armadura e fui comer. | **Pronta.** A espada passa de mão, o túmulo, a armadura, a fumaça da vila. | balão "A QUEM SOUBER USAR." |
| 6 | No primeiro dia de treino, botei o pé no pinheiro e puxei a espada. Ela nem se mexeu. | **Pronta.** Magro, puxa com o pé no tronco, as mãos escapam, ele voa de costas. A espada nem treme. Naoki parado ali por um instante. | "DIA 1 DE 120" |
| 7 | Pendurei um tronco numa corda pra treinar defesa, e no dia dez ele ainda me derrubava todas as vezes. | **Pronta.** Três quedas: de frente contra o galho, por cima da guarda baixa, e **por trás, na volta** (paga na 14). | "DIA 10 DE 120" |
| 8 | No dia cinquenta, puxei a espada com tudo, mas os meus braços não aguentaram, e eu caí de novo. | **Nova.** Coreografia A. Mesmo enquadramento da 6. Agora a espada treme, mas não sai. | "DIA 50 DE 120" |
| 9 | Aí eu larguei tudo e fui embora, porque um mentiroso não virava samurai batendo em árvore. | **Pronta.** Larga o galho e desce a trilha. A espada fica. | nada |
| 10 | Só que no meio da trilha tinha uma tigela de arroz quente, e era a minha tigela lá da vila. | **Pronta.** A tigela com o fio azul, as pegadas pequenas, os olhos cheios. | nada |
| 11 | Alguém lá embaixo ainda queria que eu vivesse, então eu comi até o último grão e voltei pro treino. | **Pronta.** Come, cata o último grão, sobe mais rápido do que desceu. | nada |
| 12 | Carreguei tronco ladeira acima, treinei na nevasca, e girei aquele galho pesado até ele parecer um graveto. | **ladeira** e **nevasca:** prontas; ele escorrega, põe a mão no chão e segue. **girei aquele galho pesado:** novo, clareira, câmera de lado (`cx -20, z 1.1`). Primeiro giro lateral lento: o peso do galho puxa o corpo dele e ele dá dois passos tortos. **leve na minha mão:** corte seco, a mesma pose com o corpo maior: o giro sai rápido, o galho passa assobiando, levanta um arco de neve e **para seco** onde ele quer. Atrás dele, a pilha de troncos que ele carregou. | "DIA 65 DE 120" na ladeira |
| 13 | Mas eu fechava os olhos antes do tronco bater, então todo dia eu meditava na neve, até ficar calmo. | **Nova: a meditação.** Coreografia B. A cada vez que a tora cruza o quadro, ele aparece mais calmo e com mais neve nos ombros. | "DIA 75 DE 120" |
| 14 | Aí, quando o tronco desceu, eu nem pisquei, me abaixei no tempo certo, e ele passou por cima de mim. | **Metade nova: a esquiva.** Coreografia C. Abaixa quando ela vem e passa andando por baixo quando ela volta por trás. | "DIA 80 DE 120" |
| 15 | No dia noventa, botei o pé no mesmo pinheiro, puxei com o corpo inteiro, e dessa vez a espada saiu. | **Nova.** Coreografia D. Mesmo enquadramento da 6 e da 8. A espada sai, ele não cai, o pinheiro nem se mexe. | "DIA 90 DE 120" |
| 16 | Só que tirar não era saber usar: no primeiro tronco, a lâmina prendeu, e eu tive que puxar de novo. | **Nova.** Coreografia E. A lâmina para no meio do tronco e ele fica com o pé na madeira, puxando, na mesma pose do pinheiro. É a piada seca do episódio. | nada |
| 17 | Treinei cada golpe com ela, de cima, de lado, de baixo e de ponta, errando menos a cada dia. | **Nova: os quatro golpes.** Coreografia F. Cada golpe erra de um jeito; depois os quatro saem certos, emendados. | nada (a fala 18 conta os vinte dias a partir do 90) |
| 18 | Vinte dias depois, a lâmina passou limpa pelo tronco, então eu cortei outro, e mais outro, sem parar. | **Nova: os troncos.** Coreografia G. Um corte limpo, depois mais quatro em sequência. Ele para, e só então as cinco pontas caem, uma atrás da outra. | "DIA 110 DE 120" |
| 19 | No dia cento e vinte, o tronco voltou voando, e eu só dei meio passo, igual ao Naoki. | **Nova: a mesma tora do dia 10.** Coreografia H. Meio passo, sem levantar a mão. Na volta, um corte só, e a tora se abre em duas. | "DIA 120 DE 120" |
| 20 (gancho) | O treino tinha acabado, só que a neve também, e o velho avisou que o bando vinha na primavera. | **Nova: pose de aura.** Coreografia I. A espada entra na bainha, a neve escorrega da armadura, uma folhinha verde no chão, e ele olhando para a estrada. | cartão final |

## 4. Coreografias (`padroes\COMBATE.md`)

### A. A segunda queda (cena 8, dia 50)
1. **No dia cinquenta:** ele chega com o galho na mão e o finca na neve, à direita. Põe o pé no tronco e fecha as duas mãos enfaixadas no cabo.
2. **com tudo:** joga o corpo para trás. Diferente do dia 1, a espada **treme** e a neve cai do cabo. Close das mãos (0,7 s): as faixas esticam, os dedos escorregam um por um.
3. **não aguentaram:** os braços dele, tremendo, se abrem de uma vez.
4. **caí de novo:** ele voa e cai de costas, no mesmo lugar do dia 1. O pinheiro solta um punhado de neve na cara dele.
5. **Folga:** sentado, ele agarra o galho e dá uma pancada de raiva no tronco. O galho quica. Ele abaixa a cabeça. (Liga com o "batendo em árvore" e com o galho na mão, da cena 9.)

**Som:** `raspada` no puxão, `queda`, `neve`, `madeira` na pancada.

### B. A meditação (cena 13, dia 75)
1. **eu fechava os olhos:** plano médio: ele de pé com o galho, a tora vindo da esquerda. Close: ele aperta os olhos **antes** da batida. **antes da tora bater:** pancada, ele cai para fora do quadro.
2. **todo dia eu sentava na neve:** ele empurra a tora e se senta (`SENTADO`) **ao lado** do caminho dela, um pouco atrás, mãos nos joelhos. Não embaixo: sentado, a cabeça dele fica mais alta que a parte de baixo da tora.
3. A câmera fecha no rosto e nos ombros. A tora passa **entre ele e a câmera**, grande, e varre o quadro inteiro. Cada passagem troca o dia:
   - 1ª: encolhido, tremendo, olhos apertados, bafo rápido;
   - 2ª: um dedo de neve nos ombros, ainda franze a testa;
   - 3ª: neve no cabelo e nos ombros, rosto solto, bafo lento.
4. **até ficar calmo:** a tora passa mais uma vez, o vento dela mexe o cabelo dele, e ele **não pisca**: abre os olhos devagar. O resto do quadro fica quieto.

**Função, clara só pela imagem:** antes ele fechava os olhos de medo, agora aguenta olhar. Nada de sentir sem ver.
**Som:** `madeira` e `queda` na pancada; `vento3` a cada passagem; no fim, quase silêncio, só `neve`.

### C. A esquiva (cena 14, dia 80)
1. **quando a tora veio:** mesmo enquadramento da cena 7. A tora desce da esquerda.
2. **de olho aberto:** close dos olhos, bem abertos, a tora crescendo neles (0,6 s).
3. **me abaixei na hora certa:** ele dobra os joelhos e o tronco. **passou direto:** a tora passa por cima e leva só a neve do cabelo dele.
4. **Folga:** ela volta **por trás**, do jeito que o derrubou no dia 10. A corda range. Ele se abaixa de novo sem parar de andar, passa por baixo dela, sai em pé do outro lado e solta o ar.

**Som:** `vento3` nas passagens, `raspada` baixa na corda. Nenhuma pancada nesta cena.

### D. A espada sai (cena 15, dia 90)
1. **botei o pé no mesmo pinheiro:** pose da cena 6, com o corpo largo. Ele não corre nem grita: firma o pé de trás primeiro.
2. **com o corpo inteiro:** desta vez o puxão vem das pernas e das costas, com os braços firmes. Os pés não escorregam. O gelo em volta da lâmina racha.
3. **a espada saiu:** a lâmina desliza para fora do tronco, na direção do cabo, soltando gelo e resina. Ele recua um passo, dois, balança, e **fica em pé**. O pinheiro só solta um pouco de neve do galho.
4. **Folga:** a espada nas duas mãos, a ponta desce um palmo com o peso, e ele ri sem som. Reflexo do rosto dele na lâmina (o plano pronto do fim de `a13`, com fundo de neve, sem o degelo).

**Contato a marcar:** pé no tronco e mãos no cabo até a lâmina sair inteira. A lâmina sai reta, sem atravessar o corpo dele.
**Som:** `raspada`, `estouro` baixo no gelo, `lamina2` quando sai, `passo` duplo.

### E. O primeiro tronco (cena 16, um dia depois)
Tronco em pé, fincado na neve, com 88 de grossura e 420 de altura, em x -150. Kaito em x 60.
1. **tirar não era saber usar:** ele ergue a espada com pose demais.
2. **primeiro tronco:** corte de cima, na diagonal. **prendeu:** a lâmina para no meio da madeira, e o tranco sobe pelos braços dele.
3. **puxar de novo:** corte seco: pé no tronco, corpo para trás, **a mesma pose do pinheiro**. A lâmina solta, ele cai sentado, e o tronco inteiro continua ali com um talho na metade.

**Som:** `vento1`, `madeira` forte, `raspada`, `queda`.

### F. Os quatro golpes (cena 17, os dias entre o 90 e o 110, sem placa)
Câmera fixa de lado, clareira. Cada erro dura de 0,7 a 0,9 s e cai na palavra dele.

| Palavra | Golpe | Alvo | O erro |
|---|---|---|---|
| **de cima** | vertical, de cima para baixo | bloco de neve sobre um toco | desce demais e enterra a ponta no chão |
| **de lado** | horizontal, da direita para a esquerda | galho fino fincado | não para, roda com a espada e cai sentado |
| **de baixo** | diagonal, subindo | monte de neve | levanta a neve na própria cara |
| **de ponta** | estocada reta | pinha pendurada num fio | passa ao lado, e a pinha bate no nariz dele |

**errando menos a cada dia, e a folga:** os quatro emendados, sem corte de câmera, uns 0,55 s cada, terminando um onde começa o outro: racha o bloco de neve; vira o pulso e corta o galho; sobe e abre o monte ao meio, a neve abre em leque; avança um passo, e a ponta **atravessa a pinha**. Ele fica parado na estocada, a pinha na ponta, a neve descendo em volta.

**Contato a marcar:** os quatro do acerto, com a ponta no centro da pinha. **Som:** `vento1`, `vento2` e `vento3` alternados, `madeira` no galho, `clique` na pinha.

### G. Os troncos (cena 18, dia 110)
Cinco troncos iguais ao da cena 16, em fila, de x 60 a x -600, a cada 165. O primeiro tem o **talho antigo** da cena 16. Kaito começa em x 260.
1. **a lâmina passou limpa:** corte diagonal, no mesmo ângulo da cena 16. A lâmina atravessa e sai do outro lado. Ele olha, quase sem acreditar (0,3 s). A ponta do tronco ainda não caiu.
2. **cortei outro:** avança e corta de lado. **e mais outro:** corta de baixo para cima. **sem parar:** gira o corpo com o passo e corta de lado pelo outro lado; no último, corta de cima com as duas mãos. A câmera anda com ele.
3. **Folga:** ele para em x -720, de costas para a fila, a lâmina baixa. Silêncio de 0,3 s. As cinco pontas escorregam pelo corte e caem **uma atrás da outra**: tum, tum, tum, tum, tum.

Ele passa por trás da fila (mais fundo que os troncos), para não atravessar nenhum.
**Som:** ventos alternados, `madeira` curta em cada corte, `corte_final` no quinto, cinco `queda` subindo de volume.

### H. O meio passo (cena 19, dia 120)
Degelo (`degelo: 1`), mesma câmera das quedas do dia 10. Espada na bainha, mãos soltas.
1. **a tora veio com tudo:** ela vem da esquerda, mais rápida e mais alta que no dia 10.
2. **meio passo:** no último instante ele leva um pé para trás e vira o ombro. A tora passa **na frente do peito dele**, entre ele e a câmera (ela cobre de 386 a 474 de altura; o rosto fica acima, descoberto). Ele nem levanta a mão, nem pisca. O cabelo e a manga voam.
3. **igual ao Naoki:** lembrança de 0,8 s, com cor desbotada: Naoki, no duelo, com o mesmo meio passo, e a espada do Kaito cortando o vento (`duelo(6.45, cD(6.45))`). Volta para o Kaito parado na mesma pose.
4. **Folga:** a tora volta da direita. Ele saca e corta de cima para baixo num gesto só, bem no meio, **entre as duas cordas**. Pausa de impacto de 0,09 s.
5. A tora se abre em duas. Cada metade fica pendurada na própria corda, balança para um lado, volta, e elas se batem: toc. Ele já está de costas para elas.

**Contato a marcar:** 60% da lâmina no alto da tora, em x -150, no ponto mais baixo do balanço.
**Som:** `vento3` na passagem, `corte_final` no corte, `madeira` nas metades.

### I. O fim do treino (cena 20)
1. **O treino tinha acabado:** ele limpa a lâmina na manga e a guarda na bainha, vazia desde o outono: **clique** em "acabado" (gesto pronto, `K14` de `a14`, com outro fundo).
2. **só que a neve também:** a armadura no galho do pinheiro: a neve escorrega dos ombros dela e cai. Água pingando, terra aparecendo. No tronco, o corte vazio da lâmina.
3. **o velho avisou:** detalhe do chão: uma **folhinha verde** saindo da neve, com a mesma forma da que pousou nos quarenta pontos na cena 4.
4. **primavera:** plano aberto, câmera baixa, sol atrás: Kaito de lado, costas largas, a mão no cabo da espada na bainha, cabelo e faixas ao vento. À direita o bambu do Naoki fincado, atrás o pinheiro de pé com a armadura. Ele olha para a esquerda, para longe. Nada aparece lá.
5. A câmera fecha devagar no rosto. Ele estreita os olhos. Entra o cartão.

**Som:** `clique` limpo, `queda` baixa na neve, `agua`, um `tambor` só no cartão.

## 5. Peças de desenho novas

| Peça | Cenas | Observação |
|---|---|---|
| Bainha vazia na cintura | 6 a 19 | opção em `aK`; a peça da Parte 1 (`cintura` com `semCabo`) serve de base |
| Tora em primeiro plano, varrendo o quadro | 13 | `aTora` maior, na frente dele |
| Neve acumulada nos ombros e no cabelo, em três quantidades | 13 | |
| **Lâmina saindo do tronco** | 15 | espada solta, com o tronco cobrindo a parte que ainda está dentro; `espadaSo` e o recorte de `aPinhoCai` ajudam. O pinheiro não gira |
| Tronco em pé, com talho, e cortado com a ponta escorregando | 16, 18 | uma peça só, com o corte como opção |
| Pilha de troncos | 12, 14, 16 a 19 | fundo, pouco detalhe |
| Pinha no fio, bloco de neve, galho fino | 17 | pequenos, mas grandes o bastante para ler no celular |
| Tora partida em duas, cada metade na sua corda | 19 | `aTora` já tem as duas cordas |
| Folhinha verde na neve | 20 | mesma forma da folha de `a4` |

**Mais difíceis:** 1) a cena 18, por ser uma corrida com cinco cortes; 2) a 17, pelos oito golpes curtos; 3) a lâmina saindo do tronco na 15.

## 6. Palavras de destaque da legenda

`fingi,samurai,espada,vivo,bloquear,comida,morrer,primavera,entregar,enterrei,comer,pinheiro,mexeu,tora,derrubava,cinquenta,braços,caí,larguei,mentiroso,tigela,arroz,vivesse,voltei,nevasca,pesado,leve,olhos,calmo,aberto,abaixei,noventa,saiu,usar,prendeu,cima,lado,baixo,ponta,limpa,outro,vinte,passo,treino,neve,bando`

## 7. Cartão final

**CONTINUA...** / **PARTE 3**, sem título (o próximo episódio ainda vai ser decidido). Sem legenda, nos últimos 2,7 s.

## 8. Estado no último quadro

Kaito de pé na clareira, sem armadura, olhando para a esquerda. Espada na bainha, na cintura. Armadura no galho do pinheiro, que está de pé, com o corte vazio no tronco. Bambu do Naoki fincado na neve. Tora partida em duas. Começo do degelo. Nenhum bandido à vista.

## 9. Coerência conferida

- **Por que a espada sai no dia 90?** Ele ficou mais forte, e só. No dia 1 ela nem treme, no 50 treme, no 90 sai: o progresso aparece no mesmo objeto.
- **Naoki disse "quando souber usar, vem buscar".** Por isso o treino não acaba quando a espada sai: a fala 16 diz isso com todas as letras.
- **Naoki, na 19, é meio passo para trás**, como no duelo. Kaito repete o que viu e apanhou, não descobre segredo nenhum.
- **A tora não prova que ele está invencível.** Ela mostra que quem caía todas as vezes agora não cai.
- **O bando na primavera** foi avisado pelo velho (cena 4) e gritado pelo Kaito na Parte 1. O gancho só lembra disso.
- **Parte 1, cena 18:** já resume o treino em alguns golpes. Aqui os golpes são outros e mostram os erros.
- **Os vídeos atuais da Parte 3 começam no gigante (`emenda`).** Não emendam com este final e precisam ser revistos.
