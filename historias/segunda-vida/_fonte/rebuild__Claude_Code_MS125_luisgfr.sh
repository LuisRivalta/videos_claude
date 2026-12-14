# [CLAUDE-CODE-AUDIT]
# ID                 : 20261212-174555-f365
# Tipo de item       : Script Shell
# Autores            : luisgfr; MS125; Claude Code
# Titulo             : Remonta episodio da Segunda Vida
# Assunto            : Roda a base e o montar_episodio para um episodio ou abertura da Segunda Vida
# Origem             : iniciativa do Claude
# Motivo             : Atalho para remontar um episodio a partir dos fontes salvos no projeto
# Criado em          : 2026-12-12 17:45:55
# Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
# [/CLAUDE-CODE-AUDIT]
# reconstroi a base da Segunda Vida e remonta um episodio ou abertura:
# bash rebuild__Claude_Code_MS125_luisgfr.sh <pasta do ep, ex. ep02-quarto-andar ou ep02-quarto-andar/abertura> <cenas.txt> <titulo> <destaque> <folga>
S="$(cd "$(dirname "$0")" && pwd)"
R="$S/../../.."
cd "$S" && python "base__Claude_Code_MS125_luisgfr.py" > /dev/null && cd "$R" && python montar_episodio__Claude_Code_MS125_luisgfr.py "historias/segunda-vida/$1" --base "$S/base.html" --cenas "$S/$2" --titulo "$3" --destaque "$4" --folga "$5" | tail -1
