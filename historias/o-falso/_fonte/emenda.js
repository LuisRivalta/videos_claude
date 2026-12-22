// [CLAUDE-CODE-AUDIT]
// ID                 : 20261222-114916-b5a5
// Tipo de item       : Arquivo JavaScript
// Autores            : luisgfr; MS125; Claude Code
// Titulo             : Emenda entre as Partes 2 e 3
// Assunto            : Pose, camera e cenario do quadro que liga as duas partes
// Origem             : iniciativa do Claude
// Motivo             : Os dois animadores trabalham em paralelo e precisam terminar e comecar no mesmo desenho
// Criado em          : 2026-12-22 11:49:16
// Registro           : C:\Users\luisgfr\biblioteca-claude\logs\claude-auditoria.log
// [/CLAUDE-CODE-AUDIT]
// O Falso: a emenda entre a Parte 2 e a Parte 3. O último quadro da 2 (antes do cartão) e o primeiro da 3 (depois do recap) são ESTE desenho.
// As duas partes carregam este arquivo. Não editar durante a produção.
const EM_CAM = { cx: -40, z: .85 }, EM_KX = 180, EM_GX = -310;   // Kaito e gigante no mundo
const EM_K = { ...POSE, h: 300, l: -6, gx: 70, gy: 0, sw: -78, f: 70, b: -96, ex: 1 };                      // lâmina erguida na frente do rosto, duas mãos
const EM_G = { h: 306, l: -2, gx: -34, gy: 6, sw: -122, f: 74, b: -84, esc: [150, 92], ex: 0 };              // porrete saindo do ombro
const EM_RISCO = [EM_GX + 252, -630];                                                                      // risco claro no alto do escudo (mundo)
function riscoEscudo(x = EM_RISCO[0], y = EM_RISCO[1]) { ln(P([[x - 34, y - 30], [x, y + 4], [x + 26, y + 38]], false), '#f4f1ff', 8); }
function emenda(v) {                                                                                       // v = tempo só do vento e da água
  ponteP(EM_CAM, v, v + 5); inCam(EM_CAM, 1, () => { fila(v, -120); em(EM_GX, () => { sombraC(0, 190); gigante(EM_G, 1, v); }); riscoEscudo(); em(EM_KX, () => { sombraC(0); kaito(EM_K, 2, -1, v); }); });
  flocos(v + 5, 'petala', 90); faltam(38);
}
