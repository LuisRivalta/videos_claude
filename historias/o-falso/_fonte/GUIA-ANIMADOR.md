# Guia do animador: O Falso, Partes 2 em diante

Leia também: `padroes\ANATOMIA-E-ESCALA.md` (obrigatório, conferência da seção 5), `padroes\COMBATE.md`, `padroes\PADRAO-DE-VIDEOS-1.md`, `HISTORIA.md`.
O modelo a imitar em qualidade e estilo é a Parte 1 v4 (`p1_v4_cenas.txt`, `ep01-o-falso-samurai\videos\ep01_o-falso-samurai_v4b.mp4`).

## Seus arquivos (só estes; outro animador trabalha ao mesmo tempo)
| Arquivo | Para quê |
|---|---|
| `_fonte\pN_cenas.txt` | as cenas da parte. Começa com `const SC = __SC__;`, termina com `const SHOTS = [...]` e `window.SONS = (() => {...})()` |
| `_fonte\pN_pecas.js` | peças de desenho novas da parte (já carregado pela sua página) |
| `_fonte\base_pN.html` | página da parte (já pronta; não precisa mexer) |
| `_fonte\remontar_pN.txt` | uma linha: o comando do montador da parte |
| `epNN-...\` | falas, vídeos, `sons.json`, `EPISODIO.md` |

**Não edite** `pecas.js`, `vila.js`, `golpe.js`, `comum.js`, `gigante.js`, `emenda.js`, `base.html`, nada da Parte 1 nem os scripts da raiz. Se achar um erro numa peça comum, redefina na sua `pN_pecas.js` com outro nome e avise no relatório.
Os scripts dividem o mesmo escopo global: **nome repetido com `const` quebra a página**. `comum.js` já usa `c1..c18`, `n9..n16`, `D16`, `KD`, `ND`, `CT`...; chame as suas cenas de `a1, a2...` (Parte 2) ou `b1, b2...` (Parte 3) e use o mesmo prefixo nas constantes. Cuidado com `//` no meio de linha única.

## Como a cena funciona
- `SHOTS[i](u, D, t)`: u = segundo dentro da cena, D = duração. A fala i entra em `SC[i] + 0,2` (a primeira em 0,4). O tempo de cada palavra está em `falas\fN.json` (`[{w, t}]`; some 0,2): **toda ação cai na palavra dela**.
- Mundo: `inCam(c, d, fn)` com `c = {cx, z, sx, sy, r}`; chão y = 0 fica em 1190 da tela; `em(x, fn, y, s)`. `d` só muda o deslocamento, não o tamanho.
- Personagem olha para a direita com dir 1; dir -1 espelha (e `pose.x` passa a ser local). Pessoa em pé tem h 310 a 326 e 640 de altura total; Naoki 340.
- Pose: `{x, h, l (inclinação), gx, gy, sw (mão e ângulo da arma), f, b (pés), fy, by (pé no ar), hd (cabeça), hp, sh (espada na bainha), ex, solta: [x, y] (segunda mão livre), pega}`. `trilha([[t, {...}], ...])` interpola com pés presos. `anda(distância, passo, h)` dá as pernas andando.
- `kaito(pose, fase, dir, v, o)`: fase 0 = antes, 1 = treino, 2 = depois (máscara e ferro). `o`: `semArmadura`, `semBainha`, `cintura`, `semCabo`, `troca: 0` (bambu), `armaFn`. Na vila use `kaitoV`.
- Outros: `bandido(pose, i, dir, v, o)`, `pessoa(tipo, pose, dir, v, o)`, `naoki(p, dir, v, o)`, `gigante(pose, dir, v, o)`, `rostoK` / `rostoG` / `bustoK` / `costasK`, `bracoF`, `balao`, `placa`, `faltam(n, k)`, `espadaAco()`, `toco()`, `cabo()`, `lanca()`, `tigela()`, `estrela(x, y, h)`.
- Cenários: `ponteP(c, v, t)`, `neve(c, v)` (com `ESPADA_PINHO = true` a espada fica cravada), `pinheiro(v, nevado, armadura, treme)`, `vila(c, v, o)`, `flocos(t, 'neve' | 'petala', n)`. Fundo desfocado: **sempre** `borra(px, fn)`, nunca `g.filter` durante o desenho.
- Lembrança ou recap: chame a cena da Parte 1 por dentro, por exemplo `duelo(6.45, cD(6.45))` (o meio passo do Naoki), `golpe(v)`, `c5(u, 7.4)`, `n16(u, 7.88)`.
- **Contato de golpe é calculado, não no olho:** ache o ponto do mundo (`lamP(corpo(pose, fase), d)`; `gigCorpo(pose)` vezes `GIG` para o gigante) e ajuste a pose até coincidir, como em `mira` e em `golpe.js`. Pausa de impacto de 0,09 s, tremida curta da câmera, `estrela` no ponto.
- Legenda em y 1335 (só aparece no vídeo): nada importante entre y 1250 e 1500. Texto da cena no alto. Esconda com `window.NOSUB = true` em cartão.
- Cartão final: igual ao da `c18` (CONTINUA... / PARTE N / TÍTULO).

## O gigante e a emenda (vale mais que os números do ROTEIRO)
- `gigante(pose, dir, v, o)` já existe e está aprovado: não redesenhe. O escudo é redondo e fica à frente dele; o centro dele cai uns 223 à direita do x do gigante na pose da emenda. Por isso o gigante para em **x -310** (e não em -90, como diz o roteiro), com Kaito em x 180.
- `emenda(v)` em `emenda.js` desenha o último quadro da Parte 2 (antes do cartão) e o primeiro da Parte 3 (depois do recap). A Parte 2 termina interpolando para `EM_K`, `EM_G`, `EM_CAM`; a Parte 3 começa neles.
- Enquadramento do empurrão (Partes 2 a 5): câmera `{ cx: -130, z: 1.15 }`.

## Passo a passo
1. `falas.txt` pronto e `voz.txt` da história (Antonio): o montador grava as falas que faltam. Escreva `remontar_pN.txt` copiando o formato da linha 4 de `remontar.txt`, com `--base .../base_pN.html --cenas .../pN_cenas.txt`, título, destaques em minúsculas e folgas (segundos extras depois da fala, onde a ação precisa respirar).
2. Rode uma primeira montagem para gravar as falas e leia os tempos das palavras antes de animar.
3. Revise: `bash historias/o-falso/_fonte/revisar__Claude_Code_MS125_luisgfr.sh N <sua pasta de rascunho> "cena:seg ..." prefixo` (até 32 quadros por vez) e **olhe as imagens com o Read**. Na luta, 8 ou mais quadros por troca, inclusive o instante exato do contato e o quadro seguinte. Repita até a conferência da seção 5 passar em todos os enquadramentos.
4. Sons: `node folha_quadros__...mjs <ep> x.png "1"` imprime `SONS [...]` no console; salve em `<ep>\sons.json`. Só use tipos que existem em `sons__Claude_Code_MS125_luisgfr.py`.
5. Render em segundo plano (só um por animador): `FPS=24 ABAS=2 node render__Claude_Code_MS125_luisgfr.mjs <ffmpeg> <ep> <ep>/videos/epNN_sem_efeitos_v1.mp4`, depois `python sons__...py <ffmpeg> <ep> <entrada> <ep>/videos/epNN_<nome>_v1.mp4`. Nunca sobrescreva vídeo: versão nova é `_v2`.
6. Confira o vídeo: duração, média perto de -20 dB (`volumedetect`), `blackdetect`, grade do vídeo inteiro (`fps=1/2.3,scale=216:-2,tile=8x4`) e legendas cortadas na borda.
7. Registre na auditoria (CLAUDE.md do usuário) todo `.js`, `.sh`, `.py` criado ou alterado. Módulo `pN_pecas.js` mantém o nome.

## Erros que já aconteceram (não repita)
Corpo separado da cintura; mão sem braço; casa menor que gente; cotovelo para dentro; lâmina atravessando o corpo de quem deveria ter desviado; arma passando pela boca de quem segura; duas espadas no mesmo quadro; objeto que troca de lado entre cenas; placa de nome antes do personagem; legenda sobre o cartão; objeto que atravessa o tronco antes do impacto; placa FALTAM em cima de rosto no close (esconda a placa); balão que cobre o cabelo ou aponta para a testa (ponha ao lado do rosto, com a ponta perto da boca); rosto cortado no meio pela borda; alguém que some no corte sem ter saído do quadro; pose parada por mais de 1 s no meio da luta.

## Lutas das Partes 3 e 4 (obrigatório)

O usuário reclamou de três coisas: golpe sem sentido (empurrar o gigante), golpe no ar sem ninguém ter desviado, e armas
que "colidem" sem ter se encontrado (um ataca embaixo, o outro em cima e do nada as espadas aparecem batendo no meio).

1. Toda luta usa `_fonte/combate.js` (`lut`, `encaixa`, `luta`, `relogio`, `rastro`, `faiscas`, `abalo`, `sonsLuta`). O cabeçalho do
   arquivo explica cada peça; `_teste-luta/cenas.txt` é o exemplo que passa no verificador.
2. Ordem para montar uma troca: (a) pose do atacante no instante do golpe; (b) `P = cPt(atacante, pose, d)`; (c) pose do
   defensor com a arma atravessada no caminho, passada por `encaixa(defensor, pose, P, d2)`; (d) as duas viram quadros-chave
   no MESMO segundo; (e) 0,1 a 0,2 s antes, as duas armas ainda estão longe do ponto e vindo na direção dele; (f) logo
   depois, a arma de quem levou a pior sai na direção em que foi batida, e o golpe seguinte nasce dali.
3. Bloqueio na altura do ataque. Ataque alto, a defesa sobe; ataque baixo, a defesa desce. A armação do golpe (0,15 a 0,3 s)
   mostra de onde ele vem.
4. Esquiva: o golpe passa por onde a pessoa ESTAVA. Se ela ficasse parada, seria atingida.
5. Proibido: empurrão, golpe que ninguém pediu, adversário parado esperando a vez, encostar arma com arma já cruzada.
6. Todo acerto tem consequência no corpo de quem recebe, já no quadro seguinte, e muda a posição dele.
7. Densidade: de 5 a 8 eventos a cada 8 s nos trechos de luta, com respiros curtos de propósito.
8. Verificador: `node conferir_luta__Claude_Code_MS125_luisgfr.mjs historias/o-falso/<ep>` tem que dar 0 problemas (o que sobrar
   precisa de uma razão escrita no EPISODIO.md). Ele não vê tudo: monte também a folha densa de cada luta
   (`... <ep> saida.png "ini-fim:12" 8`) e leia quadro a quadro.
9. A luta inteira cabe no quadro, com as duas pontas das armas visíveis no contato e tudo acima da legenda (y < 1250).
10. O relógio com congelamento (`relogio`) atrasa e alcança: use `relogio(l, u)` nas poses e `u` nas faíscas e no abalo.
