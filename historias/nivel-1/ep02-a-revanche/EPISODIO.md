# Ep 2: A Revanche

Continuação do Ep 1 (pedra + regador). O gancho do Ep 1 mostrou o Tigrão subindo para o Nv 70 e olhos de outros gatos no escuro.
Vídeo: `videos/ep02_a-revanche.mp4` (42 s). Narração FranciscaNeural (`falas/f1..f16`).

| # | Tempo | Fala | Cena |
|---|---|---|---|
| 1 | 0–3,6 | Seis da manhã. E a rua estava estranha. | Malu e Amora param na calçada; gatos no alto da cerca |
| 2 | 3,6–5,6 | Tinha gato em todo muro. | câmera corre a cerca; placas Pipoca Nv 22, Bigode Nv 18, Sardinha Nv 25 |
| 3 | 5,6–8,0 | E no meio deles, o Tigrão. | Tigrão no pilar do portão do Seu Zé; barra de chefe Nv 70 |
| 4 | 8,0–9,6 | Nível setenta. | close no rosto, "Nv 70" |
| 5 | 9,6–11,4 | A Amora latiu. | onda de choque "AU!" |
| 6 | 11,4–13,4 | E não aconteceu nada. | ninguém se mexe; "-0 SEM EFEITO" |
| 7 | 13,4–15,8 | Ele tinha resistência a latido. | ficha do chefe: Resistência LATIDO |
| 8 | 15,8–17,8 | Aí eu tive uma ideia. | close da Malu, lâmpada |
| 9 | 17,8–20,0 | Puxei o cordão do moletom. | Malu balança o cordão; ITEM OBTIDO Cordão |
| 10 | 20,0–22,6 | Nenhum gato resiste a um cordão. | os gatos seguem o cordão com a cabeça, olhos arregalados |
| 11 | 22,6–24,2 | Nem o Tigrão. | Tigrão dá patada no cordão; DISTRAÍDO, barra caindo |
| 12 | 24,2–27,6 | Batalha vencida. E pela primeira vez... | plano geral, VITÓRIA!, DERROTADO |
| 13 | 27,6–29,6 | Eu ganhei experiência! | barra de XP enche, +97 XP |
| 14 | 29,6–33,6 | Noventa e nove de cem. Faltou um. | 99/100, Malu murcha |
| 15 | 33,6–36,4 | Aí a pedra brilhou de novo. | brilho azul no bolso; SINAL DETECTADO |
| 16 | 36,4–42,0 | E alguém estava procurando por ela. | encapuzado no fim da rua com aparelho que apita; CONTINUA... Ep 3: O Dono da Pedra |

## Coerência
- O cordão é o do capuz do moletom roxo que a Malu usa desde o Ep 1. Gatos perseguem cordão: faz sentido sem item mágico.
- O latido falha porque o Tigrão subiu de nível (gancho do Ep 1). A Amora não é derrotada, só não funciona.
- XP: 0 → 99. A Malu ainda é nível 1, o que mantém a piada da série e prepara o Ep 3.
- Fala sem siglas: "experiência" e "noventa e nove de cem" em vez de XP.

## Peças novas no cena.html
`cat({pal, scar, paw, eyes:'wide'})`, `BANDO`/`bando()`, `tigrao()`, `cord()`, `cordIcon()`, `bulb()`, `statusCard()`, `hooded()`,
`bossBar(..., lvl, tag)`, `playerHUD(..., {xp, xpLabel, flash, pulse})`, `itemPopup(..., icon)`.

## Publicação
- Vídeo publicado: `videos/ep02_a-revanche_com_abertura.mp4` (publicado com abertura).
- Cópia de entrega: `../videos-finais/02 - Ep 2 - A Revanche.mp4`.
- Abertura: premissa + "No último episódio, o Tigrão subiu de nível. / E trouxe o bando." Usar `abertura/videos/abertura_v2.mp4`.
- Falas uma por linha em `falas.txt`.
