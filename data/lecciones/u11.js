// Unidad 11: Ahogado y tablas.
// Ahogado: el rival NO está en jaque, pero no tiene ninguna jugada legal. Es empate (tablas), no victoria.
// Regla de oro: si vas ganando, déjale al rey rival una jugada... o da mate.
// Los ejercicios 'mate1' tienen una jugada tentadora que AHOGA y otra que da mate.
// Las otras tablas (acuerdo, pocas piezas, repetición) solo se explican, sin ejercicios.
// revisaDefensa:false en todo: la dama queda al lado del rey rival y aquí no es lo que se quiere enseñar.

const DAMA_G2 = '7k/8/5K2/8/8/8/6Q1/8 w - - 0 1';
const DAMA_F1 = '6k1/8/6K1/8/8/8/8/5Q2 w - - 0 1';
const DAMA_D1 = '2k5/8/2K5/8/8/8/8/3Q4 w - - 0 1';

const PISTA_AHOGADO = 'Ahogaste al rey: no tenía jugadas y salió tablas. ¡Busca el mate!';
const PISTA_NO_MATE = 'Eso no es mate. ¡Busca la jugada que deja al rey en jaque y sin salida!';

export default {
  id: 'u11',
  numero: 11,
  titulo: 'Ahogado y tablas',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Ahogado y tablas',
      texto: 'Hoy aprenderás una trampa: ¡a veces ganar se convierte en empate!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: DAMA_G2,
      modo: 'suelta',
      pasos: [
        { di: 'Mira al rey negro. Está en h8, en la esquina.', hacer: [{ marcar: 'h8', tipo: 'pista' }] },
        { di: 'Pongamos la dama en g6.', hacer: [{ limpiar: true }, { mover: ['g2', 'g6'] }] },
        { di: 'El rey no está en jaque. Pero sus casillas están vigiladas.', hacer: [{ marcar: ['g8', 'g7', 'h7'], tipo: 'x', cada: 100 }] },
        { di: 'Es su turno y no puede mover nada. Eso es ahogado.', hacer: [{ marcar: 'h8', tipo: 'luna' }] },
        { di: 'Ahogado es empate. Se llama tablas. ¡Nadie gana!', hacer: [] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u11-e1', tipo: 'toca', modo: 'ajedrez', fen: '8/8/8/8/8/2K5/7Q/k7 w - - 0 1',
        objetivo: 'toca', acepta: { lista: ['c2'] }, solucion: ['c2'],
        enunciado: 'Toca la casilla donde la dama ahogaría al rey negro.',
        explicacion: 'En c2 el rey negro no está en jaque, pero no puede moverse.',
        pistas: { 'toca-otra': 'Busca la casilla donde el rey no está en jaque... ¡y no tiene salida!' },
      },
    },
    {
      tipo: 'explicacion',
      fen: DAMA_G2,
      modo: 'suelta',
      pasos: [
        { di: 'Si vas ganando, ahogar es un error. ¡Tiras la victoria!', hacer: [{ mover: ['g2', 'g6'] }, { marcar: 'g6', tipo: 'x' }] },
        { di: 'Mejor da mate: dama a g7. Tu rey la cuida.', hacer: [{ reiniciar: true }, { flecha: ['g2', 'g7'] }, { marcar: 'g7', tipo: 'sol' }] },
        { di: 'Ahora el rey sí está en jaque y no escapa.', hacer: [{ limpiar: true }, { mover: ['g2', 'g7'] }, { marcar: 'h8', tipo: 'objetivo' }] },
        { di: 'Regla de oro: deja una jugada al rival... o da mate.', hacer: [] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u11-e2', tipo: 'mueve', modo: 'ajedrez', fen: 'k7/8/2K5/8/8/8/8/1Q6 w - - 0 1',
        objetivo: 'mate1', solucion: ['b1b7'], revisaDefensa: false,
        enunciado: 'Da mate en una jugada. ¡Cuidado con ahogar!',
        explicacion: 'Dama a b7 da mate. Dama a b6 habría sido ahogado.',
        pistas: { 'ahogado-pedia-mate': PISTA_AHOGADO, 'no-cumple-objetivo': PISTA_NO_MATE },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u11-e3', tipo: 'mueve', modo: 'ajedrez', fen: 'k7/8/1K6/8/8/8/8/6Q1 w - - 0 1',
        objetivo: 'mate1', solucion: ['g1g8'], revisaDefensa: false,
        enunciado: 'Da mate en una jugada. Hay varias jugadas que ahogan.',
        explicacion: 'Dama a g8 da jaque y el rey no tiene salida.',
        pistas: { 'ahogado-pedia-mate': PISTA_AHOGADO, 'no-cumple-objetivo': PISTA_NO_MATE },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u11-e4', tipo: 'mueve', modo: 'ajedrez', fen: '8/8/8/8/8/5K2/Q7/7k w - - 0 1',
        objetivo: 'mate1', solucion: ['a2g2'], revisaDefensa: false,
        enunciado: 'Da mate en una jugada. ¡Una casilla ahoga!',
        explicacion: 'Dama a g2 da mate. Dama a f2 habría sido ahogado.',
        pistas: { 'ahogado-pedia-mate': PISTA_AHOGADO, 'no-cumple-objetivo': PISTA_NO_MATE },
      },
    },
    {
      tipo: 'explicacion',
      fen: DAMA_F1,
      modo: 'suelta',
      pasos: [
        { di: 'A veces todavía no hay mate. ¿Qué haces?', hacer: [{ marcar: 'g8', tipo: 'pista' }] },
        { di: 'La dama a f6 ahoga al rey. ¡No!', hacer: [{ limpiar: true }, { mover: ['f1', 'f6'] }, { marcar: 'f6', tipo: 'x' }] },
        { di: 'Mejor una jugada tranquila: dama a f2.', hacer: [{ reiniciar: true }, { flecha: ['f1', 'f2'] }] },
        { di: 'Al rey le queda h8. ¡Tiene una casilla libre!', hacer: [{ limpiar: true }, { mover: ['f1', 'f2'] }, { marcar: 'h8', tipo: 'luz' }] },
        { di: 'Después podrás dar mate con calma.', hacer: [] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u11-e5', tipo: 'mueve', modo: 'ajedrez', fen: DAMA_F1,
        objetivo: 'llega', destino: 'h3', solucion: ['f1h3'], revisaDefensa: false,
        enunciado: 'Lleva la dama a la estrella. Al rey le queda una casilla libre.',
        explicacion: 'Con la dama en h3, el rey aún puede ir a f8.',
        pistas: { 'no-cumple-objetivo': 'Esa no es la estrella. ¡Y cuidado: al rey rival hay que dejarle una casilla!' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u11-e6', tipo: 'mueve', modo: 'ajedrez', fen: DAMA_D1,
        objetivo: 'llega', destino: 'b3', solucion: ['d1b3'], revisaDefensa: false,
        enunciado: 'Lleva la dama a la estrella sin ahogar al rey.',
        explicacion: 'Con la dama en b3, el rey aún puede ir a d8.',
        pistas: { 'no-cumple-objetivo': 'Esa no es la estrella. ¡Y cuidado: al rey rival hay que dejarle una casilla!' },
      },
    },
    {
      tipo: 'explicacion',
      fen: '4k3/8/8/8/8/8/8/2B1K3 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Hay otras formas de tablas. La primera: acuerdo.', hacer: [{ marcar: ['e1', 'e8'], tipo: 'pista' }] },
        { di: 'Si los dos jugadores quieren, pueden empatar.', hacer: [] },
        { di: 'La segunda: faltan piezas para dar mate.', hacer: [{ limpiar: true }, { marcar: 'c1', tipo: 'luz' }] },
        { di: 'Un rey y un alfil contra un rey no pueden dar mate.', hacer: [{ marcar: ['e1', 'e8'], tipo: 'pista' }] },
        { di: 'La tercera: repetir la misma posición varias veces.', hacer: [{ reiniciar: true }, { flecha: ['c1', 'b2'] }, { flecha: ['b2', 'c1'] }] },
        { di: 'En tablas nadie gana. Cada uno se lleva medio punto.', hacer: [] },
      ],
    },
    {
      tipo: 'desafio',
      titulo: '¿Mate o ahogado?',
      ejercicios: [
        {
          id: 'u11-d1', tipo: 'mueve', modo: 'ajedrez', fen: '8/8/8/8/8/2K5/7Q/k7 w - - 0 1',
          objetivo: 'mate1', solucion: ['h2b2'], revisaDefensa: false,
          enunciado: 'Da mate en una jugada. ¡Mira bien antes de mover!',
          explicacion: 'Dama a b2 da mate. Dama a c2 habría sido ahogado.',
          pistas: { 'ahogado-pedia-mate': PISTA_AHOGADO, 'no-cumple-objetivo': PISTA_NO_MATE },
        },
        {
          id: 'u11-d2', tipo: 'mueve', modo: 'ajedrez', fen: '7k/8/6K1/8/8/8/Q7/8 w - - 0 1',
          objetivo: 'mate1', solucion: ['a2a8'], revisaDefensa: false,
          enunciado: 'Da mate en una jugada. Hay muchas formas de ahogar.',
          explicacion: 'La dama en a8 da jaque por toda la fila. ¡Mate!',
          pistas: { 'ahogado-pedia-mate': PISTA_AHOGADO, 'no-cumple-objetivo': PISTA_NO_MATE },
        },
        {
          id: 'u11-d3', tipo: 'mueve', modo: 'ajedrez', fen: '7k/8/6K1/8/8/8/8/Q7 w - - 0 1',
          objetivo: 'mate1', solucion: ['a1a8', 'a1g7'], revisaDefensa: false,
          enunciado: 'Da mate en una jugada. Hay dos formas. ¡Y dos de ahogar!',
          explicacion: 'Dama a a8 o dama a g7 dan mate. Dama a a2 ahoga.',
          pistas: { 'ahogado-pedia-mate': PISTA_AHOGADO, 'no-cumple-objetivo': PISTA_NO_MATE },
        },
        {
          id: 'u11-d4', tipo: 'toca', modo: 'ajedrez', fen: DAMA_D1,
          objetivo: 'toca', acepta: { lista: ['d6'] }, solucion: ['d6'],
          enunciado: 'Toca la casilla donde la dama ahogaría al rey.',
          explicacion: 'En d6 el rey no está en jaque, pero no puede moverse.',
          pistas: { 'toca-otra': 'Busca la casilla donde el rey no está en jaque... ¡y no tiene salida!' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes evitar el ahogado! Ganar también requiere cuidado.' },
  ],
};
