// Unidad 3: El alfil. Camina en diagonal, no salta, y se queda siempre en el color en que nació.
// Laberintos de diagonales: objetivo 'recoge', `solucion` es un camino de ejemplo.

const ALFIL_D4 = '8/8/8/8/3B4/8/8/8 w - - 0 1';
const DOS_ALFILES = '8/8/8/8/8/8/8/2B2B2 w - - 0 1';

export default {
  id: 'u03',
  numero: 3,
  titulo: 'El alfil',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'El alfil',
      texto: 'Hoy conocerás al alfil. ¡Le encantan las diagonales!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: ALFIL_D4,
      modo: 'suelta',
      pasos: [
        { di: 'Este es el alfil. Camina en diagonal.', hacer: [{ marcar: ['linea:e5-h8', 'linea:c5-a7'], tipo: 'luz', cada: 120 }, { flecha: ['d4', 'h8'] }, { flecha: ['d4', 'a7'] }] },
        { di: 'Hacia abajo también.', hacer: [{ limpiar: true }, { marcar: ['linea:c3-a1', 'linea:e3-g1'], tipo: 'luz', cada: 120 }, { flecha: ['d4', 'a1'] }, { flecha: ['d4', 'g1'] }] },
        { di: 'Camina tan lejos como quiera.', hacer: [{ limpiar: true }, { mover: ['d4', 'h8'] }, { mover: ['h8', 'e5'] }] },
        { di: 'Pero nunca recto.', hacer: [{ reiniciar: true }, { marcar: ['d5', 'd6', 'c4', 'b4', 'e4', 'd3'], tipo: 'x', cada: 100 }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u03-e1', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/8/8/8/2B5 w - - 0 1',
        objetivo: 'llega', destino: 'h6', solucion: ['c1h6'],
        enunciado: 'Lleva el alfil a la estrella.',
        explicacion: 'El alfil sube por la diagonal hasta la estrella.',
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u03-e2', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/8/8/8/7B w - - 0 1',
        objetivo: 'llega', destino: 'd5', solucion: ['h1d5'],
        enunciado: 'Lleva el alfil a la estrella.',
        explicacion: 'Esta vez sube hacia la izquierda.',
      },
    },
    {
      tipo: 'explicacion',
      fen: DOS_ALFILES,
      modo: 'suelta',
      pasos: [
        { di: 'Este alfil nació en una casilla oscura.', hacer: [{ marcar: 'c1', tipo: 'luna' }] },
        { di: 'Solo pisa casillas oscuras.', hacer: [{ limpiar: true }, { marcar: 'oscuras', tipo: 'luna', cada: 25 }] },
        { di: 'Nunca pisa una casilla clara.', hacer: [{ limpiar: true }, { marcar: 'claras', tipo: 'x', cada: 25 }] },
        { di: 'Su hermano vive en las casillas claras.', hacer: [{ limpiar: true }, { marcar: 'f1', tipo: 'sol' }, { marcar: 'claras', tipo: 'sol', cada: 25 }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u03-e3', tipo: 'toca', modo: 'suelta', fen: '8/8/8/8/8/8/8/2B5 w - - 0 1', objetivo: 'toca',
        enunciado: 'Toca una casilla donde este alfil pueda caminar.',
        acepta: { color: 'oscura' }, solucion: ['e5'], coordenadas: false,
        zona: 'oscuras',
        pistas: { 'toca-otra': 'Este alfil vive en las casillas oscuras. ¡Busca una!' },
        explicacion: 'Este alfil solo camina por casillas oscuras.',
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u03-e4', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/8/8/8/B7 w - - 0 1',
        objetivo: 'recoge', estrellas: ['c1'], maxJugadas: 2, solucion: ['a1b2', 'b2c1'],
        enunciado: 'Llega a la estrella. ¡No se puede ir de lado!',
        pistas: { 'pieza-no-corresponde': 'El alfil no camina de lado. Usa dos diagonales: sube y baja.' },
        explicacion: 'Sube una casilla y baja otra: ¡dos diagonales!',
      },
    },
    {
      tipo: 'explicacion',
      fen: '8/8/8/8/8/8/3P4/2B5 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Mira: hay un peón amigo en el camino.', hacer: [{ marcar: 'd2', tipo: 'pista' }] },
        { di: 'El alfil no puede pasar por encima.', hacer: [{ marcar: 'linea:e3-h6', tipo: 'x', cada: 100 }] },
        { di: 'Pero tiene otra diagonal libre.', hacer: [{ limpiar: true }, { marcar: 'linea:b2-a3', tipo: 'luz', cada: 120 }, { mover: ['c1', 'a3'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u03-e5', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/8/8/3P4/2B5 w - - 0 1',
        objetivo: 'recoge', estrellas: ['c5'], maxJugadas: 2, solucion: ['c1a3', 'a3c5'],
        enunciado: 'Llega a la estrella dando la vuelta.',
        pistas: { bloqueada: 'El peón amigo está en el camino. ¡Prueba con la otra diagonal!' },
        explicacion: 'Primero a la esquina, después hacia arriba.',
      },
    },
    {
      tipo: 'explicacion',
      fen: '8/8/8/5p2/8/8/8/2B5 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Si en su diagonal hay una pieza rival...', hacer: [{ marcar: 'f5', tipo: 'pista' }] },
        { di: '¡El alfil se la puede comer!', hacer: [{ limpiar: true }, { mover: ['c1', 'f4'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u03-e6', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/5p2/8/8/2B5 w - - 0 1',
        objetivo: 'captura', solucion: ['c1f4'],
        enunciado: 'Come el peón negro con el alfil.',
        explicacion: 'El alfil baja por la diagonal y se come al peón.',
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u03-e7', tipo: 'mueve', modo: 'suelta', fen: '8/8/1p3p2/8/3B4/8/8/8 w - - 0 1',
        objetivo: 'captura', solucion: ['d4b6', 'd4f6'],
        enunciado: 'Come un peón negro. ¡Puedes elegir!',
        explicacion: 'Cualquiera de los dos queda en su diagonal.',
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Laberinto de diagonales',
      ejercicios: [
        {
          id: 'u03-d1', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/8/8/8/2B5 w - - 0 1',
          objetivo: 'recoge', estrellas: ['f4', 'h6'], maxJugadas: 3, solucion: ['c1f4', 'f4h6'],
          enunciado: 'Come las dos estrellas.',
          explicacion: 'Primero la estrella del medio, luego la de la esquina.',
        },
        {
          id: 'u03-d2', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/8/8/8/B7 w - - 0 1',
          objetivo: 'recoge', estrellas: ['d4', 'b6'], maxJugadas: 3, solucion: ['a1d4', 'd4b6'],
          enunciado: 'Come las dos estrellas.',
          explicacion: 'Sube hasta el centro y luego gira hacia arriba.',
        },
        {
          id: 'u03-d3', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/8/8/6P1/5B2 w - - 0 1',
          objetivo: 'recoge', estrellas: ['b5', 'e8'], maxJugadas: 3, solucion: ['f1b5', 'b5e8'],
          enunciado: 'Come las dos estrellas. ¡Cuidado con el peón!',
          pistas: { bloqueada: 'El peón amigo está en el camino. ¡Usa la otra diagonal!' },
          explicacion: 'Se va por la diagonal libre y luego sube.',
        },
        {
          id: 'u03-d4', tipo: 'mueve', modo: 'suelta', fen: '8/8/5p2/8/3p4/8/8/B7 w - - 0 1',
          objetivo: 'captura', solucion: ['a1d4'],
          enunciado: 'Come un peón negro.',
          pistas: { bloqueada: 'El otro peón está detrás del primero. ¡No se puede saltar!' },
          explicacion: 'Solo se puede comer el primer peón del camino.',
        },
        {
          id: 'u03-d5', tipo: 'mueve', modo: 'ajedrez', fen: '4k3/8/8/6n1/8/8/8/2B1K3 w - - 0 1',
          objetivo: 'captura', solucion: ['c1g5'],
          enunciado: 'Come el caballo negro.',
          explicacion: 'Tu alfil sube en diagonal y se come al caballo.',
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes mover el alfil!' },
  ],
};
