# Anatomia e escala: corpo inteiro e mundo do tamanho certo

Vale para **toda cena com gente** em qualquer padrão 2D. Nasceu da v1 de *O Falso, Parte 1* (22/12/2026), em que o
usuário apontou: corpo separado das pernas na ponte, mão flutuando no close e casas menores que os personagens.

## 1. O corpo é uma peça só
- **Nada solto.** Entre duas partes vizinhas (cabeça, pescoço, tronco, cintura, pernas, pés) nunca aparece o fundo.
  Cada parte entra pelo menos 10 px por baixo da outra.
- **Cintura sempre desenhada:** faixa, saia da armadura ou barra da roupa cobre a emenda do tronco com as pernas.
- **Uma função desenha o corpo inteiro.** A cena não desenha as pernas por conta própria e encaixa o tronco em cima:
  foi assim que ele se separou.
- **Caído ou deitado:** estique as pernas para trás do quadril (pés a uns 300 px dele). Com os pés perto demais, o joelho dobra para dentro do chão e a coxa some.
- Pessoa sentada, ajoelhada ou de costas segue a mesma regra. Teste a pose nova sozinha antes de pôr na cena.

## 2. Mão nunca sem braço
- **Caminho obrigatório: ombro, cotovelo, punho, mão.** Em close de rosto e tronco, o braço nasce no ombro.
- **Cotovelo dobra para fora e para baixo.** Se cruzar a barriga ou subir acima do ombro, inverta o lado.
- **Os dois braços existem em todo busto**, mesmo parados. Tronco sem braço parece garrafa.
- **Exceção:** close só de mãos, sem o tronco no quadro. Aí a manga precisa sair pela borda da tela.
- **O que a mão segura fica entre a palma e os dedos** e acompanha a mão.
- Gesto que esconde algo (a mão sobre a marca) tem que cobrir de fato o que a fala diz.

## 3. Tudo é medido pela altura da pessoa
Constante `PESSOA` = altura do adulto em pé (640 em *O Falso*). Objeto do cenário não recebe tamanho no olho.

| Coisa | Medida mínima |
|---|---|
| Porta por onde alguém passa | 1,1 x a pessoa |
| Beiral do telhado | 1,2 x |
| Casa ou celeiro, até o topo | 1,6 x |
| Portão, poste, varal de lanterna | 1,4 x |
| Árvore adulta | 1,5 x |
| Tranca, balcão, cerca | da cintura ao peito |
| Criança | 0,6 a 0,75 x |

- **Longe pode ser menor, mas com a mesma proporção:** se a casa do fundo usa 0,76, a porta dela serve a uma pessoa
  de 0,76. Atenção: `inCam(c, d)` só muda o deslocamento, **não diminui** o desenho.
- **Teste rápido:** o personagem caberia em pé naquela porta?

## 4. Peças prontas (em `historias\o-falso\_fonte\`)
| Peça | Para quê |
|---|---|
| `bracoF(lado, punho, cores, o)` em `pecas.js` | braço de frente ou de costas, sempre saindo do ombro; mão `solta`, `palma` ou `pega` |
| `costasK(..., vazia, sentado)` em `pecas.js` | costas com braços; `sentado` traz a saia da armadura e as pernas juntas |
| `rostoG(..., { bracos, frente })` em `vila.js` | busto com os dois braços; `bracos` move um deles, `frente` desenha por cima |
| `bustoK(..., mao)` em `vila.js` | Kaito de frente; `mao` leva a mão ao peito |
| `PESSOA`, `PORTA`, `PORTAL` em `vila.js` | medidas do cenário |

## 5. Conferência antes de renderizar
Na folha de quadros, um quadro de **cada enquadramento** (todo close, toda pose nova, todo cenário):
- [ ] Dá para ver o fundo entre duas partes do corpo?
- [ ] Toda mão tem punho, cotovelo e ombro?
- [ ] O cotovelo dobra para o lado certo?
- [ ] O corpo chega até a borda de baixo nos closes, inclusive com a câmera se movendo?
- [ ] O personagem passa pela porta? Os postes e o portão estão acima da cabeça?
- [ ] A legenda não cobre a mão ou o objeto de que a fala trata?

Achou um erro? Corrija **a peça**, não a cena: todas as cenas que a usam ficam certas juntas.
