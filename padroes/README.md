# Padrões de vídeo

Cada padrão é um jeito completo de fazer vídeo: formato, estilo visual, narração, legenda, estrutura dos episódios, ferramentas e revisão. Toda história em `historias\` diz na `HISTORIA.md` qual padrão segue.

| Padrão | Arquivo | Em uma linha | Histórias |
|---|---|---|---|
| **PADRÃO DE VIDEOS 1** | `PADRAO-DE-VIDEOS-1.md` | 2D vetorial em canvas, vertical 1080x1920, narradora em primeira pessoa, legenda palavra por palavra, interface de jogo, abertura com recap e gancho no fim | Nível 1 (T1, 8 episódios) |

Documentos que valem para todos os padrões em 2D:
- `ANATOMIA-E-ESCALA.md`: corpo sem partes soltas, mão sempre com braço, cenário medido pela altura da pessoa, com conferência antes do render.
- `COMBATE.md`: luta fluida e que faz sentido (coreografia, espaço, alcance com `mirar`, ritmo, efeitos e sons, checagem automática).

## Padrão novo
Quando surgir outro jeito de fazer, por exemplo 3D, animação com imagem gerada, outra voz ou outro formato:
1. Crie `PADRAO-DE-VIDEOS-2.md` (depois 3, 4...) com as mesmas seções do Padrão 1. Diga o que muda e o que continua igual, como pastas, nomes, revisão e `videos-finais`.
2. Se o padrão novo precisar de ferramentas diferentes, deixe-as na raiz com o nome do padrão (por exemplo, `render3d__...`) e cite no documento.
3. Acrescente uma linha nesta tabela.
4. Um padrão já usado não muda de regra sem anotar no "Histórico" dele (seção 14 do Padrão 1). Mudança grande vira um padrão novo, para os vídeos antigos continuarem reproduzíveis.
