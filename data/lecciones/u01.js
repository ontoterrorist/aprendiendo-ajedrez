// Unidad 1: El tablero. Casillas claras y oscuras, filas, columnas, diagonales,
// cómo se coloca el tablero y coordenadas.
// Formato de pasos de una explicación: { di, hacer: [acciones] }
//   marcar: selector + tipo (luz, sol, luna, x, objetivo, pista, zona) · flecha · mover · limpiar · reiniciar · coordenadas

const VACIO = '8/8/8/8/8/8/8/8 w - - 0 1';

export default {
  id: 'u01',
  numero: 1,
  titulo: 'El tablero',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'El tablero',
      texto: '¡Hola! Yo soy Capi. Hoy vamos a conocer el tablero.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: VACIO,
      modo: 'suelta',
      pasos: [
        { di: 'Este es el tablero. ¡Tiene 64 casillas!', hacer: [{ marcar: 'todas', tipo: 'luz', cada: 14 }] },
        { di: 'Unas casillas son claras.', hacer: [{ limpiar: true }, { marcar: 'claras', tipo: 'sol', cada: 30 }] },
        { di: 'Y otras son oscuras.', hacer: [{ limpiar: true }, { marcar: 'oscuras', tipo: 'luna', cada: 30 }] },
        { di: 'Van una y una, como en un tablero de damas.', hacer: [{ limpiar: true }, { marcar: 'linea:a1-h1', tipo: 'luz', cada: 160 }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u01-e1', tipo: 'toca', modo: 'suelta', fen: VACIO, objetivo: 'toca',
        enunciado: 'Toca una casilla oscura.',
        acepta: { color: 'oscura' }, solucion: ['b2'], coordenadas: false,
        pistas: { 'toca-otra': 'Busca una casilla de color más fuerte.' },
        explicacion: 'Esta es oscura. Hay 32 oscuras y 32 claras.',
      },
    },
    {
      tipo: 'explicacion',
      fen: VACIO,
      modo: 'suelta',
      pasos: [
        { di: 'Mira la esquina de abajo a la derecha.', hacer: [{ marcar: 'h1', tipo: 'pista' }] },
        { di: 'Esa casilla siempre es clara.', hacer: [{ limpiar: true }, { marcar: 'h1', tipo: 'sol' }] },
        { di: 'Y la de abajo a la izquierda es oscura.', hacer: [{ marcar: 'a1', tipo: 'luna' }] },
        { di: 'Para poner el tablero: clara a la derecha.', hacer: [{ limpiar: true }, { flecha: ['a1', 'h1'] }, { marcar: 'h1', tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u01-e2', tipo: 'toca', modo: 'suelta', fen: VACIO, objetivo: 'toca',
        enunciado: 'Toca la esquina de abajo a la derecha.',
        acepta: { lista: ['h1'] }, solucion: ['h1'], coordenadas: false,
        zona: ['linea:g1-h1', 'h2'],
        pistas: { 'toca-otra': 'Es la última casilla de la fila de abajo, a la derecha.' },
        explicacion: '¡Es esta! Y siempre es clara.',
      },
    },
    {
      tipo: 'explicacion',
      fen: VACIO,
      modo: 'suelta',
      coordenadas: true,
      pasos: [
        { di: 'Las filas van de lado a lado.', hacer: [{ marcar: 'fila:3', tipo: 'zona', cada: 90 }, { flecha: ['a3', 'h3'] }] },
        { di: 'Los números dicen cuál fila es.', hacer: [{ limpiar: true }, { marcar: 'fila:6', tipo: 'zona', cada: 90 }, { flecha: ['a6', 'h6'] }] },
        { di: 'Las columnas van de arriba a abajo.', hacer: [{ limpiar: true }, { marcar: 'columna:c', tipo: 'zona', cada: 90 }, { flecha: ['c1', 'c8'] }] },
        { di: 'Las letras dicen cuál columna es.', hacer: [{ limpiar: true }, { marcar: 'columna:f', tipo: 'zona', cada: 90 }, { flecha: ['f1', 'f8'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u01-e3', tipo: 'toca', modo: 'suelta', fen: VACIO, objetivo: 'toca',
        enunciado: 'Toca cualquier casilla de la fila 4.',
        acepta: { fila: 4 }, solucion: ['c4'], coordenadas: true,
        zona: 'fila:4',
        pistas: { 'toca-otra': 'Las filas van de lado a lado. Busca el número 4.' },
        explicacion: 'Todas estas casillas están en la fila 4.',
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u01-e4', tipo: 'toca', modo: 'suelta', fen: VACIO, objetivo: 'toca',
        enunciado: 'Toca cualquier casilla de la columna e.',
        acepta: { columna: 'e' }, solucion: ['e6'], coordenadas: true,
        zona: 'columna:e',
        pistas: { 'toca-otra': 'Las columnas van de arriba a abajo. Busca la letra e.' },
        explicacion: 'Todas estas casillas están en la columna e.',
      },
    },
    {
      tipo: 'explicacion',
      fen: VACIO,
      modo: 'suelta',
      pasos: [
        { di: 'Las diagonales van en escalera.', hacer: [{ marcar: 'linea:a1-h8', tipo: 'luz', cada: 140 }] },
        { di: 'Suben o bajan, una casilla de cada lado.', hacer: [{ limpiar: true }, { marcar: 'linea:a8-h1', tipo: 'luz', cada: 140 }] },
        { di: 'Una diagonal siempre tiene el mismo color.', hacer: [{ limpiar: true }, { marcar: 'linea:c1-h6', tipo: 'luna', cada: 140 }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u01-e5', tipo: 'toca', modo: 'suelta', fen: VACIO, objetivo: 'toca',
        enunciado: 'Toca una casilla en diagonal a la estrella.',
        estrellas: ['c1'],
        acepta: { diagonalDe: 'c1' }, solucion: ['d2'], coordenadas: false,
        zona: ['linea:c1-h6', 'linea:c1-a3'],
        pistas: { 'toca-otra': 'La diagonal sale de la estrella como una escalera.' },
        explicacion: 'Esta casilla está en la diagonal de la estrella.',
      },
    },
    {
      tipo: 'explicacion',
      fen: VACIO,
      modo: 'suelta',
      coordenadas: true,
      pasos: [
        { di: 'Cada casilla tiene un nombre.', hacer: [{ marcar: 'e4', tipo: 'pista' }] },
        { di: 'La letra dice la columna.', hacer: [{ marcar: 'columna:e', tipo: 'zona', cada: 60 }] },
        { di: 'El número dice la fila.', hacer: [{ marcar: 'fila:4', tipo: 'zona', cada: 60 }] },
        { di: 'Se cruzan en e4. ¡Esa es la casilla e4!', hacer: [{ limpiar: true }, { marcar: 'e4', tipo: 'objetivo' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u01-e6', tipo: 'toca', modo: 'suelta', fen: VACIO, objetivo: 'toca',
        enunciado: 'Encuentra la casilla e4.',
        acepta: { lista: ['e4'] }, solucion: ['e4'], coordenadas: true,
        zona: 'columna:e',
        explicacion: 'La letra e y el número 4: ¡e4!',
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Encuentra la casilla',
      ejercicios: [
        { id: 'u01-d1', tipo: 'toca', modo: 'suelta', fen: VACIO, objetivo: 'toca', enunciado: 'Encuentra la casilla d5.', acepta: { lista: ['d5'] }, solucion: ['d5'], coordenadas: true, zona: 'columna:d', explicacion: 'La letra d y el número 5: ¡d5!' },
        { id: 'u01-d2', tipo: 'toca', modo: 'suelta', fen: VACIO, objetivo: 'toca', enunciado: 'Encuentra la casilla g2.', acepta: { lista: ['g2'] }, solucion: ['g2'], coordenadas: true, zona: 'columna:g', explicacion: 'La letra g y el número 2: ¡g2!' },
        { id: 'u01-d3', tipo: 'toca', modo: 'suelta', fen: VACIO, objetivo: 'toca', enunciado: 'Encuentra la casilla b7.', acepta: { lista: ['b7'] }, solucion: ['b7'], coordenadas: true, zona: 'columna:b', explicacion: 'La letra b y el número 7: ¡b7!' },
        { id: 'u01-d4', tipo: 'toca', modo: 'suelta', fen: VACIO, objetivo: 'toca', enunciado: 'Encuentra la casilla h4.', acepta: { lista: ['h4'] }, solucion: ['h4'], coordenadas: true, zona: 'columna:h', explicacion: 'La letra h y el número 4: ¡h4!' },
        {
          id: 'u01-d5', tipo: 'toca', modo: 'suelta', fen: VACIO, objetivo: 'toca',
          enunciado: 'Sin letras: encuentra la casilla c6.',
          acepta: { lista: ['c6'] }, solucion: ['c6'], coordenadas: false, zona: 'columna:c',
          pistas: { 'toca-otra': 'Cuenta las columnas desde la izquierda: a, b, c. Luego sube hasta el 6.' },
          explicacion: 'Tercera columna, sexta fila: ¡c6!',
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces el tablero!' },
  ],
};
