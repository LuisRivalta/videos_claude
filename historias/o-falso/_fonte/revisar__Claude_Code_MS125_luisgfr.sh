# [CLAUDE-CODE-AUDIT]
# ID                 : 20261222-114134-b092
# Tipo de item       : Script Shell
# Autores            : luisgfr; MS125; Claude Code
# Titulo             : Revisao por quadros das partes
# Assunto            : Monta a parte e gera folhas de quadros
# Origem             : iniciativa do Claude
# Motivo             : Os dois animadores precisam da mesma revisao antes de renderizar
# Criado em          : 2026-12-22 11:41:34
# Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
# [/CLAUDE-CODE-AUDIT]
# monta a parte e gera folhas de quadros (8 por folha): bash revisar__...sh <n da parte> <pasta de saida C:/...> "cena:seg cena:seg ..." <prefixo>
# ex.: bash historias/o-falso/_fonte/revisar__Claude_Code_MS125_luisgfr.sh 2 C:/.../scratchpad/p2 "1:1 1:3.5 2:2" a
set -e; cd "$(dirname "$0")/../../.."; N=$1; S=$2; mkdir -p "$S"; E=$(ls -d historias/o-falso/ep0$N-* | grep -v espada-de-bambu | head -1)
bash historias/o-falso/_fonte/remontar_p$N.txt | tail -2 | cut -c1-600
python - "$E" "$3" > "$S/$4.txt" <<'P'
import json,sys
sc=json.loads(open(sys.argv[1]+'/cena.html',encoding='utf-8').read().split('const SC = ')[1].split(';')[0]); T=[str(round(sc[int(n)-1]+float(t),2)) for n,t in (x.split(':') for x in sys.argv[2].split())]
for i in range(0,len(T),8): print(','.join(T[i:i+8]))
P
i=0; while read -r l; do node folha_quadros__Claude_Code_MS125_luisgfr.mjs $E "$S/$4$i.png" "$l" 2>&1 | grep -v SONS | cut -c1-300 | sort | uniq -c | head -5 & i=$((i+1)); [ $((i%2)) = 0 ] && wait; done < "$S/$4.txt"; wait; ls "$S"/$4*.png
