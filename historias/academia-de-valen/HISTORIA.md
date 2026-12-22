# Academia de Valen

**Padrão:** nenhum dos existentes. 3D em three.js, bonecos de bloco (estilo Roblox) com luz de anime, vozes por personagem e legenda na cor de quem fala. Usa o `filmar` da Esfera infinita.
**Situação:** Ep 1 e Ep 2 prontos em `videos-finais\`, aguardando opinião do usuário. Roteiros em `ROTEIRO.md` (Ep 1) e `ROTEIRO-EP2.md`.

## Ideia
Kael, garoto do interior sem sobrenome famoso, faz o exame prático da Academia Real de Valen com uma espada de aço velha e vence Cedric, o nobre da espada mágica.

## Decisões do usuário (22/12/2026)
- Estilo Roblox, sem "oof".
- Espada do Kael: **aço, bem velha e gasta** (não é de madeira: "não faz sentido ser de madeira").
- Equipamento genérico em 99% dos casos. Especiais: a espada avançada do Kael (mais adiante na história), a espada cara do Cedric e a espada nas costas do Julian.
- Kael: olhos verdes, cabelo castanho-escuro médio, forte.
- A cena 1 abre já na tensão, com a narração por cima.
- Fala da cena 4: "Kael provou que o treino duro pode superar os melhores equipamentos." Nada de explicar controle de mana.
- **A espada do Cedric não racha nem quebra** ("achei exagero", sobre a v2). Sem poeira nem onda de choque.
- **Luta com 4 a 5 movimentos ou mais**: no Ep 1, desvia, apara, desvia, apara e contra-ataca jogando a espada do Cedric no chão, com a lâmina no pescoço logo depois.
- Todos os personagens têm voz. Se ficar ruim, procurar outra ferramenta.

## Personagens
| Personagem | Aparência | Voz (em `voz_personagens`) | Cor da legenda |
|---|---|---|---|
| **Kael** | olhos verdes, cabelo castanho-escuro médio bagunçado, peito e braços largos, camisa crua, colete de couro, faixas no antebraço | Antonio grave e lento | verde |
| **Cedric** | cabelo preto alinhado, olhos azuis, farda branca com dourado, dragonas, capa roxa | Antonio agudo | azul |
| **Julian** | cabelo claro repartido de lado, olhos âmbar, uniforme azul, espada nas costas que ele não usa (motivo a definir no Ep 3) | Antonio um pouco agudo | laranja |
| **Lyra** | cabelo ruivo preso, olhos violeta, roupa verde com colete, espada comum | Francisca um pouco grave | lilás |
| Amigo do Julian | cabelo cacheado castanho, sardas, uniforme azul | Antonio bem agudo | rosa |
| Instrutor | cabelo grisalho, farda vinho, prancheta | Antonio bem grave | terra |
| Diretor | cabelo, bigode e barba brancos, túnica roxa com capa; fica na sacada da torre | Antonio muito lento | lilás claro |
| Narrador | | Antonio normal | amarelo |

## Peças (em `_fonte\`)
| Arquivo | O que tem |
|---|---|
| `elenco.js` | todos os personagens prontos (`criarKael`, `criarLyra`...), famílias de rosto e a prancheta |
| `filme.js` | motor dos episódios: trilhas de luta, gestos, andar, queda de objeto, câmera por cortes, legenda e cartão final |
| `boneco.js` | bonecos, poses, rostos (olho colorido, pálpebra, boca de fala, suor) |
| `figurino.js` | genéricos: `espadaComum` (`gasta: true` é a do Kael), `roupaSimples`, `uniforme`, `armadura`, `capacete`, `capa`; especial: `espadaCedric` (brilha; ainda sabe rachar e quebrar, sem uso); `forte` e `magro` mudam o corpo |
| `arena.js` | pátio, arquibancada com plateia (ri ou se choca), portão, torres, bandeiras |
| `luta.js` | braço que leva a mão ao ponto certo, contato das lâminas, rastro, faíscas, poeira, onda de choque |

## Regras de coerência
1. A luta tem uma linha do tempo só; o corte de câmera nunca move ninguém. Kael à esquerda, Cedric à direita.
2. A espada do Cedric sai inteira do duelo: cai no chão no último golpe.
3. A espada do Kael nunca sofre dano novo.
4. `window.CHECAR()` na página mede o alcance dos braços, o contato das lâminas, a folga da esquiva e a distância da ponta à garganta.

## Episódios
| Pasta | Vídeo | Duração | Situação |
|---|---|---|---|
| `ep01-a-espada-velha` | `videos-finais\01 - Ep 1 - A Espada Velha.mp4` | 77 s | na galeria, aguardando opinião |
| `ep02-foi-sorte` | `videos-finais\02 - Ep 2 - Foi Sorte.mp4` | 83 s | na galeria, aguardando opinião |
| `ep00-teste-duelo` | `videos\teste-duelo_v3.mp4` | 19,1 s | teste que deu origem ao Ep 1; não vai para `videos-finais` nem para a galeria. A v2, com a espada quebrando, foi recusada (cena guardada em `cena_v2_com-quebra.js`) |

## Como refazer (na raiz do projeto)
O `som_valen` precisa do Python 3.14 (`py -3.14`, que tem numpy) para a trilha, feita pelo `musica_valen`. O `snap` grava o `eventos.json`, que manda nos tempos do som.
```
python historias\academia-de-valen\voz_personagens__Claude_Code_MS125_luisgfr.py historias\academia-de-valen\<ep>
node historias\esfera-infinita\filmar__Claude_Code_MS125_luisgfr.mjs historias\academia-de-valen\<ep> snap <folha.jpg> "1,10,15" 270
node historias\esfera-infinita\filmar__Claude_Code_MS125_luisgfr.mjs historias\academia-de-valen\<ep> render <mudo.mp4> 0 <duracao> 4
python historias\academia-de-valen\som_valen__Claude_Code_MS125_luisgfr.py historias\academia-de-valen\<ep> <mudo.mp4> <saida.mp4>
```
