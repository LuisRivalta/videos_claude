# Combate: padrão para luta fluida e que faz sentido

Vale para toda cena de luta do PADRÃO DE VIDEOS 1 (na Segunda Vida desde 17/12/2026). Nasceu das correções do
usuário nos Eps 12 e 14 (v2 a v9): personagem que some e reaparece, fala que não acompanha, golpe que para 3 s,
"joelhada bluetooth", lâmina torta no bloqueio, fera que muda de lugar, fogo que fica no ar, texto fora do quadro.

## 1. Antes de animar: o roteiro da luta
- **Escreva a coreografia como frases de ação**, uma por golpe: quem ataca, com o quê, onde acerta, o que o outro faz.
  Ex.: "fera desce a pata; Pai gira de baixo pra cima e corta os dois cotovelos; patas voam e caem".
- **Cada golpe tem causa e consequência visível.** Bloqueio = arma no caminho do golpe + impacto no ponto de contato.
  Corte = rastro + parte que sai. Golpe forte = quem leva é jogado longe e cai.
- **A narração descreve o que a imagem mostra.** Se a coreografia mudou, reescreva a fala (falas antigas vão para
  `falas_antes_vN/`). O golpe cai na palavra dele: leia o tempo da palavra em `falas/fN.json`
  (segundo da cena = `t` da palavra + 0,2) e ponha o impacto ali.
- **Sem drama parado.** Nada de "por um instante nada aconteceu" com 3 s de quadro parado; consequência vem logo
  (ex.: corte e, 1 s depois, a fera se parte e cai).

## 2. Espaço: ninguém pula de lugar
- **Uma linha do tempo absoluta para a luta inteira** (keyframes em segundos do episódio), não uma por cena.
  Todos os lutadores ficam sempre em cena; cena nova só muda a câmera, nunca a posição dos personagens.
- **Mesma câmera na troca de cena** quando a ação continua: a cena seguinte começa com o `camCine` (centro e zoom)
  em que a anterior terminou. Para afastar, afaste durante a cena (ex.: Ep 14 cena 11 afasta até o enquadramento do
  golpe), não com corte.
- **Regra dos 180°:** quem está à esquerda continua à esquerda. Quando alguém gira (fera vira pra encarar quem ataca),
  mostre o giro (borrão de giro) no quadro em que acontece.
- **Altura fixa** (ver PADRAO-DE-VIDEOS-1, seção 6): escala sempre por `esc()` (adulto, 12 anos) ou `escIdade(peca, idade)` (criança mais nova); a câmera enquadra.

## 3. Alcance: o golpe encosta de verdade
- **Nunca posicione o atacante no olho.** No keyframe do impacto, use a geometria (`_fonte/p9_padrao.txt`):
  - `mirar(rig, s, pose, alvo, frac)`: acha o ângulo do braço que põe o ponto da arma na altura do alvo e desliza o
    corpo no chão até encostar. `frac` 1 = ponta, .5 = meio da lâmina (bloqueio pega perto da guarda, ~.4).
  - `pontaArma(rig, s, pose, frac)` e `pataFera(x, s, rear, armA, armB)`: pontos sem desenhar, para o impacto, faíscas
    e onda de choque saírem **no ponto de contato**, não no centro do personagem.
  - Bloqueio: lâmina perpendicular ao golpe (pata descendo → lâmina deitada), contato a ~40% da lâmina.
- **Marque o contato** no quadro do impacto: `contato('corte nas patas', pontaArma(...), alvo)`. O checador acusa se a
  arma ficou a mais de 70 px.
- Chute e joelhada: o pé/joelho (`knee`, `foot` que as peças devolvem) tem que tocar o corpo do outro.

## 4. Ritmo: fluido, sem balançar
- **Antecipação curta → impacto (`snap`) → continuação → volta à guarda**. Nada de personagem parado olhando
  depois do golpe: ou ele emenda o próximo, ou o outro já está atacando (ataques podem ser simultâneos).
- **Hit-stop só nos golpes fortes**: congela ~0,09 s e recupera em ~0,2 s. Golpe fraco não para.
- **Sem respiração/balanço em luta a 24 fps**: o usuário vê como "personagem balançando". Movimento é ação.
- **24 fps** em luta (render com `FPS=24`); concat com a abertura re-encodando para 24.
- **Entre duas palavras-chave nunca fica nada parado.** Se a fala tem 3 s até o próximo golpe, encha com ação que
  faz sentido: queda de braço (um escorrega, o outro avança junto), aproximação pisando forte, rugido, patada de
  teste aparada, esquiva, troca de guarda, sacudir o fogo da lâmina. A checagem acusa **PARADO** (ninguém mexe um
  ponto do corpo a mais de 90 px/s por 0,7 s ou mais).
- **Momento dramático = close ou câmera lenta, não quadro parado.** Ex.: Ep 14 "fechei os olhos": close no rosto
  fechando os olhos e, de volta ao aberto, a pata descendo em câmera lenta até o impacto em tempo real.
- **Chegada de quem salva:** entra correndo de fora da tela (da esquerda), com borrão de velocidade, linhas e poeira,
  e chega exatamente no quadro do impacto, já na pose de bloqueio. Se tem alguém no caminho, ele **salta por
  cima** (ninguém atravessa ninguém).
- **Cena de noite: nada de flash branco de tela cheia no golpe** (lava a imagem e o quadro fica cinza). O impacto
  vai no tremor, zoom rápido, faíscas e onda de choque (Ep 13).
- **Monstro escuro no escuro:** dê leitura com um fio fino de luar pálido no contorno de cima, sem brilho
  (`source-over`, alpha ~.3). Nunca contorno azul brilhante: parece raio, o elemento da Marca do Luís (Ep 15).
- Tamanho do monstro segue a fala: "lobo enorme" = dorso na altura do ombro das crianças, cabeça erguida acima delas.
- Fantasma de movimento com `globalAlpha` não funciona nas peças (elas voltam o alpha pra 1): use brilho/elipses
  em `lighter` atrás do corpo.

## 5. Efeitos: fortes e que somem
- Flash no máximo 0,1 a 0,3 de opacidade e por ≤ 0,15 s (flash alto deixa a tela cinza).
- Fogo, rastro e brilho **somem** logo depois do evento (o rastro do dash some em 0,35 s quando a fera se parte).
  Nada de brilho flutuando sem corpo.
- Texto de impacto ("KRAANG!", "GRRRAAAH!") com `bigText`, curto, e sumindo antes da próxima ação.
- **Som em todo evento** (`window.SONS` na cena, `sons__*.py`): whoosh antes do golpe, golpe/clang no impacto,
  corte no corte, rugido com som, queda quando algo cai, fogo quando acende. Tipos: golpe, clang, whoosh, corte,
  rugido, fogo, estouro, queda, passo. A trilha tensa abaixa sozinha sob a narração.

## 6. Conferir (obrigatório antes de renderizar)
1. `node checar_cenas__Claude_Code_MS125_luisgfr.mjs <ep>`: ALTURA, PULO entre cenas, SALTO, CONTATO e grava
   `sons.json`. Pulo em troca de enquadramento proposital (close → aberto) pode ficar; o resto se corrige.
2. Folha de quadros nos impactos (quadro do contato e 0,2 s depois), nas trocas de cena e nos quadros com texto.
3. Depois do render: `sons__*.py` (vídeo com som), concat com a abertura, volume perto de -20 dB, publicar.

## 7. Lições que viraram regra (histórico)
| Problema que o usuário viu | Regra |
|---|---|
| Lina na frente do monstro some e aparece o Luís (Ep 12 v2) | Uma linha do tempo, todos sempre em cena (§2) |
| Fala não acompanha os acontecimentos | Impacto na palavra (§1) |
| Golpe e 3 s parado olhando | Emendar ou o outro já ataca (§4) |
| Joelhada de longe, "bluetooth" | `mirar` / contato marcado (§3) |
| 24 quadros só balançando | Sem balanço; ação densa e simultânea (§4) |
| Espada pra cima sem encostar; defesa torta | Lâmina perpendicular calculada (§3) |
| Fera perto antes e longe depois que o Pai aparece | Mesma câmera e posição na troca (§2) |
| Fogo do corte fica depois da fera partir | Efeito some (§5) |
| "Meu pai sumiu" na troca de cena | Afastar a câmera durante a cena, TP visível (§2) |
| Espadas batendo soam como sino (teste de O Falso, 22/12/2026) | Espada × espada usa `lamina1` a `lamina3`, alternando, e `aparada1`/`aparada2` por cima nos golpes fortes; golpe no ar: `vento1` a `vento3`; golpe decisivo: `corte_final`. Nunca `clang` nem `whoosh`. Aço de verdade tem energia entre 3 e 9 kHz e some em uns 0,3 s (medido em gravações). Lâminas travadas: `raspada`; guarda ou bainha: `clique` |
| Criança maior que adulto | Altura fixa por personagem (§2) |
| Combate travado, demora entre um acontecimento e outro (todos os eps) | Nada parado entre palavras-chave; checagem PARADO (§4) |
| Pai "cai do alto" sem sentido | Chega correndo da esquerda e faz CLASH na pata, saltando por cima dos filhos (§4) |

## Conferência automática do contato (O Falso, Partes 3 e 4)
`historias/o-falso/_fonte/combate.js` calcula o ponto de encontro das armas e `conferir_luta__Claude_Code_MS125_luisgfr.mjs` aponta choque
que não encosta, armas que já estavam cruzadas antes de bater, golpe no ar sem esquiva, esquiva à toa, arma dentro do corpo,
acerto sem reação e trecho parado. Regras do usuário: nada de empurrão, nada de golpe no ar (a não ser que alguém tenha
desviado), e a arma de quem defende vai até a altura do ataque. Ver a seção de lutas do `GUIA-ANIMADOR.md`.
