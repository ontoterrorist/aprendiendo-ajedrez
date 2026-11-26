// Unidad 12: Jugadas especiales. El enroque (corto y largo) y la captura al paso.
// Todo va en modo 'ajedrez' para que el FEN lleve los derechos de enroque (KQkq)
// y la casilla de captura al paso (campo 4 del FEN, p. ej. "d6").
// Enroque: objetivo 'llega' con pieza = casilla del rey y destino = casilla a la que llega el rey.
// Captura al paso: objetivo 'captura' con destino = casilla de llegada del peón (no la del peón comido).
// Las jugadas fallidas no necesitan revisar defensas: el foco es la regla especial.

const ENROQUE_BASE = 'r3k2r/ppp2ppp/8/8/8/8/PPP2PPP/R3K2R w KQkq - 0 1';
const PEONES_CENTRO = 'rnbqkbnr/pppppppp/8/4P3/8/8/PPPP1PPP/RNBQKBNR w KQkq - 0 1';
const PASO_D6 = 'rnbqkbnr/ppp1pppp/8/3pP3/8/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 3';
const TORRE_VIGILA_D1 = 'r2rk3/pp3ppp/8/8/8/8/PP3PPP/R3K2R w KQ - 0 1';
const TORRE_VIGILA_F1 = 'r3kr2/pppq2pp/8/8/8/8/PPPP2PP/R3K2R w KQq - 0 1';

export default {
  id: 'u12',
  numero: 12,
  titulo: 'Jugadas especiales',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Jugadas especiales',
      texto: 'Hoy conocerás dos jugadas con truco. ¡Una mueve dos piezas a la vez!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: ENROQUE_BASE,
      modo: 'ajedrez',
      pasos: [
        { di: 'El enroque mueve dos piezas en una sola jugada.', hacer: [{ marcar: ['e1', 'h1'], tipo: 'pista' }] },
        { di: 'Primero se mueve el rey: dos casillas hacia la torre.', hacer: [{ limpiar: true }, { flecha: ['e1', 'g1'] }] },
        { di: 'Y la torre salta al otro lado del rey.', hacer: [{ limpiar: true }, { mover: ['e1', 'g1'] }] },
        { di: 'Este es el enroque corto. El rey queda más seguro.', hacer: [{ marcar: ['g1', 'f1'], tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u12-e1', tipo: 'mueve', modo: 'ajedrez', fen: ENROQUE_BASE,
        objetivo: 'llega', pieza: 'e1', destino: 'g1', solucion: ['e1g1'], revisaDefensa: false,
        enunciado: 'Haz el enroque corto: mueve el rey dos casillas hacia la torre.',
        explicacion: 'El rey fue a g1 y la torre saltó a f1.',
        pistas: { 'no-cumple-objetivo': 'En el enroque corto el rey da dos pasos hacia la torre de h1.' },
      },
    },
    {
      tipo: 'explicacion',
      fen: ENROQUE_BASE,
      modo: 'ajedrez',
      pasos: [
        { di: 'También se puede enrocar hacia el otro lado.', hacer: [{ marcar: ['e1', 'a1'], tipo: 'pista' }] },
        { di: 'El rey va dos casillas hacia la torre de a1.', hacer: [{ limpiar: true }, { flecha: ['e1', 'c1'] }] },
        { di: 'La torre salta al otro lado del rey.', hacer: [{ limpiar: true }, { mover: ['e1', 'c1'] }] },
        { di: 'Este es el enroque largo. El rey acaba en c1.', hacer: [{ marcar: ['c1', 'd1'], tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u12-e2', tipo: 'mueve', modo: 'ajedrez', fen: ENROQUE_BASE,
        objetivo: 'llega', pieza: 'e1', destino: 'c1', solucion: ['e1c1'], revisaDefensa: false,
        enunciado: 'Haz el enroque largo: el rey va a c1.',
        explicacion: 'El rey fue a c1 y la torre de a1 saltó a d1.',
        pistas: { 'no-cumple-objetivo': 'En el enroque largo el rey da dos pasos hacia la torre de a1.' },
      },
    },
    {
      tipo: 'explicacion',
      fen: ENROQUE_BASE,
      modo: 'ajedrez',
      pasos: [
        { di: 'Para enrocar, revisa tres cosas.', hacer: [] },
        { di: 'Uno: el rey y la torre no se han movido nunca.', hacer: [{ marcar: ['e1', 'h1'], tipo: 'sol' }] },
        { di: 'Dos: no hay piezas entre el rey y la torre.', hacer: [{ limpiar: true }, { marcar: ['f1', 'g1'], tipo: 'luz' }] },
        { di: 'Tres: el rey no está en jaque ni pasa por casillas atacadas.', hacer: [{ limpiar: true }, { marcar: ['e1', 'f1', 'g1'], tipo: 'zona' }] },
        { di: 'Si falla una, ese enroque no se puede.', hacer: [{ limpiar: true }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u12-e3', tipo: 'toca', modo: 'ajedrez', fen: 'r3k2r/pppq1ppp/8/8/8/8/PPPP1PPP/R3KB1R w KQkq - 0 1',
        objetivo: 'toca', acepta: { lista: ['f1'] }, solucion: ['f1'],
        enunciado: 'No puedes enrocar corto. Toca la pieza que estorba.',
        explicacion: 'El alfil de f1 está entre el rey y la torre.',
        pistas: { 'toca-otra': 'Mira entre el rey y la torre de h1. ¿Qué pieza hay?' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u12-e4', tipo: 'toca', modo: 'ajedrez', fen: TORRE_VIGILA_D1,
        objetivo: 'toca', acepta: { lista: ['d1'] }, solucion: ['d1'],
        enunciado: 'La torre negra vigila una casilla del enroque largo. Tócala.',
        explicacion: 'El rey pasaría por d1, y la torre la ataca.',
        pistas: { 'toca-otra': 'Sigue con la vista la columna de la torre negra hasta abajo.' },
      },
    },
    {
      tipo: 'explicacion',
      fen: PEONES_CENTRO,
      modo: 'ajedrez',
      pasos: [
        { di: 'Ahora conocerás la captura al paso.', hacer: [] },
        { di: 'Tu peón blanco está en e5.', hacer: [{ marcar: 'e5', tipo: 'pista' }] },
        { di: 'El peón negro de d7 avanza dos pasos de golpe.', hacer: [{ limpiar: true }, { mover: ['d7', 'd5'] }] },
        { di: 'Quedó justo al lado de tu peón.', hacer: [{ marcar: ['d5', 'e5'], tipo: 'luz' }] },
        { di: 'Pasó volando por d6. ¡Puedes comerlo ahí!', hacer: [{ limpiar: true }, { marcar: 'd6', tipo: 'objetivo' }, { flecha: ['e5', 'd6'] }] },
        { di: 'Tu peón va a d6 y el peón negro sale del tablero.', hacer: [{ limpiar: true }, { mover: ['e5', 'd6'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u12-e5', tipo: 'mueve', modo: 'ajedrez', fen: PASO_D6,
        objetivo: 'captura', destino: 'd6', solucion: ['e5d6'], revisaDefensa: false,
        enunciado: 'El peón negro avanzó dos pasos. ¡Cómelo al paso!',
        explicacion: 'Lo comiste como si hubiera avanzado un solo paso.',
        pistas: { 'peon-diagonal': 'Come en diagonal hacia d6, por donde pasó el peón negro.' },
      },
    },
    {
      tipo: 'explicacion',
      fen: 'rnbqkbnr/pppppppp/8/3P4/8/8/PPP1PPPP/RNBQKBNR w KQkq - 0 1',
      modo: 'ajedrez',
      pasos: [
        { di: 'Funciona igual hacia el otro lado.', hacer: [{ marcar: 'd5', tipo: 'pista' }] },
        { di: 'El peón negro de c7 avanza dos pasos.', hacer: [{ limpiar: true }, { mover: ['c7', 'c5'] }] },
        { di: 'Puedes comerlo al paso, pasando por c6.', hacer: [{ marcar: 'c6', tipo: 'objetivo' }, { flecha: ['d5', 'c6'] }] },
        { di: 'Pero solo en la jugada siguiente. Si esperas, se pierde.', hacer: [{ limpiar: true }, { marcar: ['c5', 'd5'], tipo: 'zona' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u12-e6', tipo: 'mueve', modo: 'ajedrez', fen: 'rnbqkbnr/pp1ppppp/8/2pP4/8/8/PPP1PPPP/RNBQKBNR w KQkq c6 0 3',
        objetivo: 'captura', destino: 'c6', solucion: ['d5c6'], revisaDefensa: false,
        enunciado: 'El peón negro acaba de avanzar dos pasos. ¡Cómelo al paso!',
        explicacion: 'Tu peón llegó a c6 y el peón negro desapareció.',
        pistas: { 'peon-diagonal': 'Come en diagonal hacia c6, por donde pasó el peón negro.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Jugadas especiales',
      ejercicios: [
        {
          id: 'u12-d1', tipo: 'mueve', modo: 'ajedrez', fen: TORRE_VIGILA_D1,
          objetivo: 'llega', pieza: 'e1', destino: 'g1', solucion: ['e1g1'], revisaDefensa: false,
          enunciado: 'Un enroque no se puede. Haz el que sí puedes.',
          explicacion: 'El largo pasaba por d1, que estaba vigilada. El corto estaba libre.',
          pistas: { 'no-cumple-objetivo': 'Haz un enroque: el rey se mueve dos casillas.' },
        },
        {
          id: 'u12-d2', tipo: 'mueve', modo: 'ajedrez', fen: 'rnbqkbnr/ppp1p1pp/5p2/3pP3/8/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 3',
          objetivo: 'captura', destino: 'd6', solucion: ['e5d6'], revisaDefensa: false,
          enunciado: 'Hay dos capturas. Elige la captura al paso.',
          explicacion: 'El peón de d5 avanzó dos pasos y lo comes en d6.',
          pistas: { 'no-cumple-objetivo': 'Esa es una captura normal. Busca el peón que avanzó dos pasos.' },
        },
        {
          id: 'u12-d3', tipo: 'mueve', modo: 'ajedrez', fen: TORRE_VIGILA_F1,
          objetivo: 'llega', pieza: 'e1', destino: 'c1', solucion: ['e1c1'], revisaDefensa: false,
          enunciado: 'La torre vigila f1. Enroca hacia el otro lado.',
          explicacion: 'Con f1 vigilada no hay enroque corto. El largo sí se puede.',
          pistas: { 'no-cumple-objetivo': 'Haz el enroque largo: el rey va a c1.' },
        },
        {
          id: 'u12-d4', tipo: 'toca', modo: 'ajedrez', fen: 'r3k2r/pppp1ppp/8/8/1b6/8/PPP2PPP/R3K2R w KQkq - 0 1',
          objetivo: 'toca', acepta: { lista: ['b4'] }, solucion: ['b4'],
          enunciado: 'Tu rey está en jaque, así que no puedes enrocar. Toca la pieza que lo ataca.',
          explicacion: 'El alfil de b4 da jaque. Con el rey en jaque no se enroca.',
          pistas: { 'toca-otra': 'Busca la pieza negra que mira diagonalmente a tu rey.' },
        },
      ],
    },
    {
      tipo: 'premio',
      texto: '¡Ya dominas el enroque y la captura al paso!',
    },
  ],
};
