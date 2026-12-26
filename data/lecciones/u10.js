// Unidad 10: Jaque mate. Jaque sin salida: no se mueve, no se tapa, no se captura.
// Casi todo son ejercicios 'mate1' (mate en 1, siempre con blancas).
// Mate del pasillo (torre o dama en la última fila) y mate con dama y rey contra rey solo.
// revisaDefensa:false: aquí lo que importa es mirar las salidas del rey, no las piezas sueltas.

const PISTAS = { 'no-cumple-objetivo': 'Mira si el rey rival todavía tiene a dónde ir.' };

/** Ejercicio 'mate1' en modo ajedrez; `solucion` lista TODOS los mates en 1. */
const mate = (id, fen, solucion, enunciado, explicacion, extra = {}) => ({
  id, tipo: 'mueve', modo: 'ajedrez', fen, objetivo: 'mate1', solucion,
  enunciado, explicacion, revisaDefensa: false, pistas: PISTAS, ...extra,
});

const UNA_TORRE = '4k3/8/8/8/8/8/8/R5K1 w - - 0 1';
const MATE_DAMA = '7k/8/5K2/8/8/8/8/6Q1 w - - 0 1';
const PASILLO = '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1';
const PASILLO_ABIERTO = '6k1/5pp1/7p/8/8/8/5PPP/R5K1 w - - 0 1';

export default {
  id: 'u10',
  numero: 11,
  titulo: 'Jaque mate',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Jaque mate',
      texto: 'Hoy aprenderás a ganar la partida. ¡Con jaque mate!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: UNA_TORRE,
      modo: 'suelta',
      pasos: [
        { di: 'Tu torre da jaque al rey rival.', hacer: [{ mover: ['a1', 'a8'] }, { marcar: 'e8', tipo: 'pista' }] },
        { di: 'El rey puede salir del jaque de tres formas.', hacer: [] },
        { di: 'Una: moverse a una casilla segura.', hacer: [{ marcar: ['d7', 'e7', 'f7'], tipo: 'luz', cada: 80 }] },
        { di: 'Dos: tapar el jaque con otra pieza.', hacer: [{ limpiar: true }, { marcar: ['b8', 'c8', 'd8'], tipo: 'luna', cada: 80 }] },
        { di: 'Tres: comerse a la pieza que da jaque.', hacer: [{ limpiar: true }, { marcar: 'a8', tipo: 'objetivo' }] },
        { di: 'Si no puede ninguna de las tres, es jaque mate.', hacer: [{ reiniciar: true }] },
      ],
    },
    {
      tipo: 'explicacion',
      fen: MATE_DAMA,
      modo: 'suelta',
      pasos: [
        { di: 'Mira al rey rival, en la esquina.', hacer: [{ marcar: 'h8', tipo: 'pista' }] },
        { di: 'La dama llega a g7 y da jaque.', hacer: [{ limpiar: true }, { mover: ['g1', 'g7'] }] },
        { di: '¿Puede moverse? Esas casillas están atacadas.', hacer: [{ marcar: ['g8', 'h7'], tipo: 'x', cada: 80 }] },
        { di: '¿Puede comerse la dama? Tu rey la cuida.', hacer: [{ limpiar: true }, { flecha: ['f6', 'g7'] }] },
        { di: 'No tiene salida. ¡Es jaque mate! Ganaste.', hacer: [{ marcar: 'h8', tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: mate(
        'u10-e1', MATE_DAMA, ['g1g7'],
        'Da jaque mate con la dama.',
        'La dama en g7 da jaque. Tu rey la cuida y el rey rival no escapa.',
      ),
    },
    {
      tipo: 'explicacion',
      fen: PASILLO,
      modo: 'suelta',
      pasos: [
        { di: 'Este rey está encerrado por sus propios peones.', hacer: [{ marcar: 'g8', tipo: 'pista' }, { marcar: ['f7', 'g7', 'h7'], tipo: 'luna' }] },
        { di: 'Si la torre llega a la última fila, da jaque.', hacer: [{ limpiar: true }, { mover: ['a1', 'a8'] }] },
        { di: 'Los peones le tapan la salida. Sus amigos le estorban.', hacer: [{ marcar: ['f7', 'g7', 'h7'], tipo: 'x' }] },
        { di: 'Las casillas f8 y h8 están vigiladas por la torre.', hacer: [{ marcar: ['f8', 'h8'], tipo: 'x' }] },
        { di: 'Eso se llama mate del pasillo.', hacer: [{ limpiar: true }, { marcar: 'g8', tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u10-e2', tipo: 'toca', modo: 'ajedrez', fen: PASILLO,
        objetivo: 'toca', acepta: { lista: ['g8'] }, solucion: ['g8'],
        enunciado: 'Toca al rey que no podrá escapar.',
        explicacion: 'Sus propios peones le cierran el camino.',
        pistas: { 'toca-otra': 'Busca al rey negro, el que está detrás de sus peones.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: mate(
        'u10-e3', '6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', ['d1d8'],
        'Mate del pasillo: lleva la torre a la última fila.',
        'La torre en d8 da jaque y los peones rivales tapan la salida.',
      ),
    },
    {
      tipo: 'tuTurno',
      ejercicio: mate(
        'u10-e4', '6k1/5ppp/8/8/8/8/Q4PPP/6K1 w - - 0 1', ['a2a8'],
        'La dama también hace el mate del pasillo. ¡Búscalo!',
        'La dama en a8 ataca toda la última fila. El rey no tiene a dónde ir.',
      ),
    },
    {
      tipo: 'explicacion',
      fen: PASILLO_ABIERTO,
      modo: 'suelta',
      pasos: [
        { di: 'Ojo: aquí el peón de h6 dejó un hueco.', hacer: [{ marcar: 'h7', tipo: 'luz' }] },
        { di: 'La torre da jaque en a8.', hacer: [{ limpiar: true }, { mover: ['a1', 'a8'] }] },
        { di: 'Pero el rey se escapa a h7. ¡No es mate!', hacer: [{ mover: ['g8', 'h7'] }] },
        { di: 'Antes de dar jaque, cuenta las salidas del rey.', hacer: [{ reiniciar: true }, { marcar: 'h7', tipo: 'luz' }] },
      ],
    },
    {
      tipo: 'desafio',
      titulo: 'Mate del pasillo',
      ejercicios: [
        mate(
          'u10-d1', '6k1/5ppp/8/8/3R4/8/5PPP/6K1 w - - 0 1', ['d4d8'],
          'Da jaque mate en una jugada.',
          'La torre sube a d8 y el pasillo queda cerrado.',
        ),
        mate(
          'u10-d2', '7k/6pp/8/8/8/8/5PPP/4R1K1 w - - 0 1', ['e1e8'],
          'Da jaque mate en una jugada.',
          'En e8 la torre da jaque. El rey no puede ir a g8.',
        ),
        mate(
          'u10-d3', '3q2k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', ['d1d8'],
          'Da jaque mate. ¡Puedes comer una dama!',
          'La torre se come a la dama y da mate a la vez.',
        ),
        mate(
          'u10-d4', '6k1/5ppp/8/8/8/8/R4PPP/1R4K1 w - - 0 1', ['a2a8', 'b1b8'],
          'Tienes dos torres. Da jaque mate en una jugada.',
          'Cualquiera de las dos torres llega a la última fila y es mate.',
        ),
      ],
    },
    {
      tipo: 'explicacion',
      fen: '7k/5K2/8/8/8/8/8/3Q4 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'También se da mate con dama y rey contra rey solo.', hacer: [{ marcar: ['f7', 'd1'], tipo: 'sol' }] },
        { di: 'Tu rey ayuda: vigila casillas del rival.', hacer: [{ limpiar: true }, { marcar: ['e8', 'f8', 'g8', 'g7', 'g6'], tipo: 'zona', cada: 60 }] },
        { di: 'La dama llega a h1 y vigila toda la columna h.', hacer: [{ limpiar: true }, { mover: ['d1', 'h1'] }, { marcar: 'linea:h2-h7', tipo: 'x', cada: 60 }] },
        { di: 'Rey y dama juntos cierran todas las salidas.', hacer: [{ marcar: 'h8', tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: mate(
        'u10-e5', '7k/5K2/8/8/8/8/8/3Q4 w - - 0 1', ['d1h1', 'd1h5'],
        'Da jaque mate con la dama. Tu rey ayuda.',
        'En h1 o en h5 hay mate. Tu rey cierra g8 y g7.',
      ),
    },
    {
      tipo: 'tuTurno',
      ejercicio: mate(
        'u10-e6', '5k2/8/5K2/8/8/8/8/Q7 w - - 0 1', ['a1a8'],
        'Da jaque mate en la última fila.',
        'La dama ataca toda la fila. Tu rey cierra las casillas de abajo.',
      ),
    },
    {
      tipo: 'desafio',
      titulo: 'Dama y rey',
      ejercicios: [
        mate(
          'u10-d5', '7k/8/6K1/8/8/8/8/5Q2 w - - 0 1', ['f1f8'],
          'Da jaque mate. ¡Cuidado, no dejes al rey sin jugadas!',
          'En f8 hay jaque. En f7 no habría jaque y el rey quedaría ahogado.',
        ),
        mate(
          'u10-d6', 'k7/8/1K6/8/8/2Q5/8/8 w - - 0 1', ['c3c8', 'c3h8'],
          'Da jaque mate. Hay dos formas de hacerlo.',
          'La dama da jaque mate en c8 o en h8. Tu rey cierra las salidas.',
        ),
        mate(
          'u10-d7', '3k4/8/3K4/8/8/8/8/6Q1 w - - 0 1', ['g1g8'],
          'Da jaque mate. Los reyes están frente a frente.',
          'La dama ataca la última fila y tu rey cierra las demás casillas.',
        ),
      ],
    },
    {
      tipo: 'premio',
      texto: '¡Sabes dar jaque mate!',
    },
  ],
};
