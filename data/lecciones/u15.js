// Unidad 15: La gran partida. Repaso en espiral de todo lo aprendido
// (captura que conviene, jaque, mate, ahogado, coronar, enroque, horquilla)
// y, al final, una partida completa contra Pipo (la diapositiva 'partida' la dibuja la vista).
// Todo va en modo 'ajedrez' y siempre juegan las blancas.
// revisaDefensa:false en los mates: lo que importa es mirar las salidas del rey.

const PASILLO = '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1';

/** Ejercicio 'mueve' en modo ajedrez. `extra` trae objetivo, solucion, pistas, etc. */
const mueve = (id, fen, extra) => ({ id, tipo: 'mueve', modo: 'ajedrez', fen, ...extra });

/** Mate en 1: `solucion` lista TODOS los mates. */
const mate = (id, fen, solucion, enunciado, explicacion, pistas = {}) =>
  mueve(id, fen, {
    objetivo: 'mate1', solucion, enunciado, explicacion, revisaDefensa: false,
    pistas: { 'no-cumple-objetivo': 'Mira si el rey rival todavía tiene a dónde ir.', ...pistas },
  });

/** Ejercicio 'llega': una pieza concreta (`pieza`) debe ir a `destino`. */
const llega = (id, fen, pieza, destino, enunciado, explicacion, pistas = {}, extra = {}) =>
  mueve(id, fen, {
    objetivo: 'llega', pieza, destino, solucion: [pieza + destino], enunciado, explicacion, pistas, ...extra,
  });

export default {
  id: 'u15',
  numero: 15,
  titulo: 'La gran partida',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'La gran partida',
      texto: 'Repasamos todo lo que sabes. ¡Y después juegas una partida de verdad!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: PASILLO,
      modo: 'ajedrez',
      pasos: [
        { di: 'Una partida se gana con jaque mate. Mira al rey negro.', hacer: [{ marcar: 'g8', tipo: 'pista' }] },
        { di: 'Tu torre puede subir a la última fila.', hacer: [{ flecha: ['a1', 'a8'] }] },
        { di: 'Desde a8 la torre da jaque.', hacer: [{ limpiar: true }, { mover: ['a1', 'a8'] }] },
        { di: 'Sus peones le tapan la salida.', hacer: [{ marcar: ['f7', 'g7', 'h7'], tipo: 'x' }] },
        { di: 'Y no puede comerse la torre. ¡Jaque mate!', hacer: [{ limpiar: true }, { marcar: 'g8', tipo: 'sol' }] },
        { di: 'Siempre mira: ¿hay jaque? ¿Se mueve? ¿Se tapa? ¿Se come?', hacer: [{ limpiar: true }, { reiniciar: true }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: mueve('u15-e1', '4k3/5p2/r7/8/2B5/8/8/6K1 w - - 0 1', {
        objetivo: 'captura', destino: 'a6', solucion: ['c4a6'],
        enunciado: 'Come la pieza que nadie protege.',
        explicacion: 'La torre de a6 está solita. El peón de f7 tiene al rey de guardia.',
        pistas: {
          'no-cumple-objetivo': 'Hay que comer. Busca la pieza que no tiene quién la cuide.',
          'pieza-sin-defensa': 'Ese peón tiene al rey de guardia. ¡Busca una pieza solita!',
        },
      }),
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u15-e2', tipo: 'toca', modo: 'ajedrez', fen: '2k3r1/8/8/8/8/8/8/6K1 w - - 0 1',
        objetivo: 'toca', acepta: { lista: ['g8'] }, solucion: ['g8'],
        enunciado: 'Tu rey está en jaque. Toca la pieza que lo ataca.',
        explicacion: 'La torre de g8 mira por la columna g hasta tu rey.',
        pistas: { 'toca-otra': 'Sigue la columna de tu rey hacia arriba. ¿Quién lo mira?' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: mueve('u15-e3', '2k4r/8/8/8/8/8/8/7K w - - 0 1', {
        objetivo: 'salJaque', solucion: ['h1g1', 'h1g2'],
        enunciado: 'Tu rey está en jaque. Sácalo del peligro.',
        explicacion: 'La torre vigila la columna h. Tu rey se aparta a g1 o g2.',
        revisaDefensa: false,
        pistas: { 'deja-rey-en-jaque': 'Esa casilla sigue en la columna de la torre. ¡Sal de ahí!' },
      }),
    },
    {
      tipo: 'tuTurno',
      ejercicio: mate(
        'u15-e4', '7k/8/6K1/8/8/8/8/R7 w - - 0 1', ['a1a8'],
        'Da jaque mate con la torre. Tu rey ayuda.',
        'En a8 la torre da jaque y tu rey cierra g7 y h7.',
      ),
    },
    {
      tipo: 'tuTurno',
      ejercicio: mate(
        'u15-e5', 'k7/2K5/8/8/8/8/8/3Q4 w - - 0 1', ['d1a4', 'd1a1'],
        'Da jaque mate. ¡Cuidado, no dejes al rey sin jugadas!',
        'La dama en a1 o a4 da mate. Otras jugadas dejan al rey ahogado.',
      ),
    },
    {
      tipo: 'desafio',
      titulo: 'Todo lo que sabes',
      ejercicios: [
        mueve('u15-d1', '1r6/P7/8/8/8/8/6k1/4K3 w - - 0 1', {
          objetivo: 'corona', solucion: ['a7a8q', 'a7b8q'],
          enunciado: 'Corona al peón. ¡Puedes elegir cómo!',
          explicacion: 'Avanzando o comiendo la torre, el peón llega al final y se vuelve dama.',
        }),
        llega(
          'u15-d2', '4k3/8/8/8/8/8/PPP2PPP/R3K2R w KQ - 0 1', 'e1', 'g1',
          'Pon a salvo a tu rey con el enroque corto.',
          'El rey da dos pasos hacia la torre de h1 y queda protegido.',
          { 'no-cumple-objetivo': 'En el enroque corto el rey da dos pasos hacia la torre de h1.' },
          { revisaDefensa: false },
        ),
        llega(
          'u15-d3', 'r3k3/8/N7/8/8/8/8/6K1 w - - 0 1', 'a6', 'c7',
          'Haz una horquilla: el caballo ataca al rey y a la torre.',
          'Desde c7 el caballo da jaque y ataca la torre de a8. ¡La ganas!',
          { 'no-cumple-objetivo': 'Ese salto no ataca a las dos. Busca la casilla del rey y la torre.' },
        ),
        mate(
          'u15-d4', '6k1/5ppp/8/8/8/8/4RPPP/6K1 w - - 0 1', ['e2e8'],
          'Da jaque mate en una jugada.',
          'La torre llega a e8 y los peones rivales tapan la salida.',
        ),
      ],
    },
    {
      tipo: 'partida',
      id: 'u15-partida',
      texto: 'Ahora jugamos una partida de verdad. Tu llevas las blancas. Elige como juega Pipo.',
      niveles: ['facil', 'medio', 'dificil'],
    },
    { tipo: 'premio', texto: '¡Terminaste el camino! Ya sabes jugar al ajedrez.' },
  ],
};
