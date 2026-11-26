// Unidad 8: Capturar y el valor de las piezas.
// Valores: peón 1, caballo y alfil 3, torre 5, dama 9. El rey no se cambia.
// Las insignias v1, v3, v5 y v9 ponen el número sobre la casilla (forma además de color).
// "¿Qué pieza conviene comer?": objetivo 'captura' con `destino` (la pieza que conviene).
// Desde esta unidad el diagnóstico avisa si la jugada deja una pieza propia sin defensa (modo 'ajedrez').

const PIEZAS_EN_FILA = '8/8/8/8/PNBRQ2K/8/8/8 w - - 0 1';
const PEON_PROTEGIDO = '8/8/3p4/4p3/8/8/4Q3/8 w - - 0 1';
const CABALLO_VS_TORRE = '6k1/3p4/4r3/8/3N4/8/8/6K1 w - - 0 1';

export default {
  id: 'u08',
  numero: 8,
  titulo: 'Capturar y valor',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Capturar y valor',
      texto: 'Hoy aprenderás cuánto vale cada pieza. ¡Y qué conviene comer!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: '8/8/8/p7/8/8/8/R7 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'La torre puede llegar hasta el peón rival.', hacer: [{ marcar: 'a5', tipo: 'sol' }, { flecha: ['a1', 'a5'] }] },
        { di: 'Llega a su casilla y se lo come.', hacer: [{ limpiar: true }, { mover: ['a1', 'a5'] }] },
        { di: 'Comer se llama capturar. La pieza comida sale del tablero.', hacer: [] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u08-e1', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/p7/8/8/8/R7 w - - 0 1',
        objetivo: 'captura', solucion: ['a1a5'],
        enunciado: 'Captura el peón con la torre.',
        explicacion: 'La torre llega a la casilla del peón y se lo come.',
      },
    },
    {
      tipo: 'explicacion',
      fen: PIEZAS_EN_FILA,
      modo: 'suelta',
      pasos: [
        { di: 'Cada pieza tiene un valor, como si fueran monedas.', hacer: [] },
        { di: 'El peón vale 1.', hacer: [{ marcar: 'a4', tipo: 'v1' }] },
        { di: 'El caballo y el alfil valen 3.', hacer: [{ marcar: ['b4', 'c4'], tipo: 'v3' }] },
        { di: 'La torre vale 5.', hacer: [{ marcar: 'd4', tipo: 'v5' }] },
        { di: 'La dama vale 9. ¡Es la que más vale!', hacer: [{ marcar: 'e4', tipo: 'v9' }] },
        { di: 'El rey no tiene valor: ¡es tan importante que nunca se pierde!', hacer: [{ marcar: 'h4', tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u08-e2', tipo: 'toca', modo: 'suelta', fen: '8/8/8/5Q2/8/2N5/P7/8 w - - 0 1',
        objetivo: 'toca', acepta: { lista: ['f5'] }, solucion: ['f5'],
        enunciado: 'Toca la pieza que más vale.',
        explicacion: 'La dama vale 9: es la que más vale de todas.',
        pistas: { 'toca-otra': 'Recuerda: la dama vale 9. ¡Es la que más vale!' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u08-e3', tipo: 'toca', modo: 'suelta', fen: '8/8/8/8/3R4/1P6/5B2/8 w - - 0 1',
        objetivo: 'toca', acepta: { lista: ['b3'] }, solucion: ['b3'],
        enunciado: 'Toca la pieza que menos vale.',
        explicacion: 'El peón vale 1: es el que menos vale.',
        pistas: { 'toca-otra': 'Recuerda: el peón vale 1. ¡Es el que menos vale!' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u08-e4', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/p7/8/8/8/R6q w - - 0 1',
        objetivo: 'captura', destino: 'h1', solucion: ['a1h1'],
        enunciado: 'Puedes comer dos piezas. Come la que más vale.',
        explicacion: 'La dama vale 9 y el peón solo 1. ¡Come la dama!',
        pistas: { 'no-cumple-objetivo': 'Esa también se puede comer. ¿Cuál vale más?' },
      },
    },
    {
      tipo: 'explicacion',
      fen: PEON_PROTEGIDO,
      modo: 'suelta',
      pasos: [
        { di: 'La dama puede comer el peón de e5.', hacer: [{ marcar: 'e5', tipo: 'luz' }, { flecha: ['e2', 'e5'] }] },
        { di: 'Se lo come. ¡Gana un peón!', hacer: [{ limpiar: true }, { mover: ['e2', 'e5'] }] },
        { di: 'Pero ese peón tiene un amigo que lo cuida.', hacer: [{ marcar: 'd6', tipo: 'sol' }, { flecha: ['d6', 'e5'] }] },
        { di: '¡Y se come a la dama! Perdiste 9 por 1.', hacer: [{ limpiar: true }, { mover: ['d6', 'e5'] }, { marcar: 'e5', tipo: 'x' }] },
        { di: 'Antes de comer, mira si la pieza tiene amigos que la cuidan.', hacer: [{ reiniciar: true }, { marcar: 'd6', tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u08-e5', tipo: 'mueve', modo: 'ajedrez', fen: '6k1/8/3p4/4p3/8/n3Q3/8/6K1 w - - 0 1',
        objetivo: 'captura', destino: 'a3', solucion: ['e3a3'],
        enunciado: 'Come la pieza que nadie cuida.',
        explicacion: 'El caballo está solito. El peón de e5 tiene un amigo que lo cuida.',
        pistas: { 'pieza-sin-defensa': 'Ese peón tiene un amigo que lo cuida. ¡Busca la pieza solita!' },
      },
    },
    {
      tipo: 'explicacion',
      fen: CABALLO_VS_TORRE,
      modo: 'suelta',
      pasos: [
        { di: 'El caballo puede comer la torre. Un peón la cuida.', hacer: [{ marcar: 'e6', tipo: 'luz' }, { flecha: ['d7', 'e6'] }] },
        { di: 'El caballo se come la torre. ¡Ganas 5!', hacer: [{ limpiar: true }, { mover: ['d4', 'e6'] }] },
        { di: 'El peón se come al caballo. Pierdes 3.', hacer: [{ mover: ['d7', 'e6'] }] },
        { di: 'Ganaste 5 y perdiste 3. ¡Es un buen cambio!', hacer: [{ marcar: 'e6', tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u08-e6', tipo: 'mueve', modo: 'ajedrez', fen: CABALLO_VS_TORRE,
        objetivo: 'captura', destino: 'e6', solucion: ['d4e6'],
        enunciado: 'Come la torre. ¡Aunque la cuiden, es buen cambio!',
        explicacion: 'Das un caballo (3) y ganas una torre (5). ¡Ganas 2!',
      },
    },
    {
      tipo: 'desafio',
      titulo: '¿Qué pieza conviene comer?',
      ejercicios: [
        {
          id: 'u08-d1', tipo: 'mueve', modo: 'ajedrez', fen: '6k1/p7/8/8/R6b/8/8/6K1 w - - 0 1',
          objetivo: 'captura', destino: 'h4', solucion: ['a4h4'],
          enunciado: 'Elige bien: ¿qué pieza conviene comer?',
          explicacion: 'El alfil vale 3 y el peón solo 1. ¡Come el alfil!',
          pistas: { 'no-cumple-objetivo': 'Las dos se pueden comer. ¿Cuál vale más?' },
        },
        {
          id: 'u08-d2', tipo: 'mueve', modo: 'ajedrez', fen: '6k1/r5p1/5n2/8/3Q4/8/8/6K1 w - - 0 1',
          objetivo: 'captura', destino: 'a7', solucion: ['d4a7'],
          enunciado: 'Elige bien: ¿qué pieza conviene comer?',
          explicacion: 'El caballo tiene un amigo que lo cuida. La torre está solita.',
          pistas: { 'pieza-sin-defensa': 'Ese caballo tiene un amigo que lo cuida. ¡Mira la otra!' },
        },
        {
          id: 'u08-d3', tipo: 'mueve', modo: 'ajedrez', fen: '7k/8/8/3r1q2/4P3/8/8/6K1 w - - 0 1',
          objetivo: 'captura', destino: 'f5', solucion: ['e4f5'],
          enunciado: 'El peón puede comer en diagonal. ¿Cuál conviene?',
          explicacion: 'La dama vale 9 y la torre 5. ¡Come la dama!',
          pistas: {
            'no-cumple-objetivo': 'Las dos se pueden comer. ¿Cuál vale más?',
            'pieza-sin-defensa': 'Las dos se pueden comer. ¿Cuál vale más?',
          },
        },
        {
          id: 'u08-d4', tipo: 'mueve', modo: 'ajedrez', fen: '4k3/3q4/8/8/3R3p/8/8/6K1 w - - 0 1',
          objetivo: 'captura', destino: 'd7', solucion: ['d4d7'],
          enunciado: 'Elige bien: ¿qué pieza conviene comer?',
          explicacion: 'Aunque el rey cuide a la dama, ella vale 9. ¡Es un gran cambio!',
          pistas: { 'no-cumple-objetivo': 'Las dos se pueden comer. ¿Cuál vale más?' },
        },
        {
          id: 'u08-d5', tipo: 'mueve', modo: 'ajedrez', fen: '6k1/8/8/3b1p2/4p3/2N5/8/6K1 w - - 0 1',
          objetivo: 'captura', destino: 'd5', solucion: ['c3d5'],
          enunciado: 'Elige bien: ¿qué pieza conviene comer?',
          explicacion: 'El peón de e4 tiene un amigo. El alfil está solito.',
          pistas: { 'pieza-sin-defensa': 'Ese peón tiene un amigo que lo cuida. ¡Mira la otra!' },
        },
      ],
    },
    {
      tipo: 'premio',
      texto: '¡Ya sabes cuánto vale cada pieza!',
    },
  ],
};
