// Superaventura 9: El peón aislado.
// Idea: un peón sin peones amigos en las columnas vecinas es débil (hay que cuidarlo y su casilla de delante es un hueco), pero da espacio e iniciativa.
// Cómo bloquearlo: un caballo en la casilla de delante.
// Línea: Huzman – Aronian, Plovdiv 2010, jugadas 17 a 28. Las negras tienen el peón aislado de d5 y lo lanzan con ...d4.
// Fuente: curso "Chess Structures - A Grandmaster Guide" (M. Flores Rios, 2019), capítulo "The Isolani", carpeta "3. Strategy" de los cursos de Chessable.
// El PGN del curso trae "Alexander Huzman - Levon Aronian, Plovdiv 2010" en el comentario inicial, sin evento ni resultado: por eso la línea no declara final.
// Stockfish (prof. 16): 17.Nd4 queda en equilibrio (-0.05); tras 18.Bf3 y 20...d4 las negras están mejor (de -2 a -4). Las explicaciones de Capi son originales (CC BY 4.0).

const BLOQUEO = '6k1/pp3ppp/8/3p4/3N4/8/PP3PPP/6K1 w - - 0 1';
const ISOLADO_BLANCO = '6k1/pp3ppp/8/8/4P3/8/PP4PP/6K1 w - - 0 1';
const ATACA_TORRE = '6k1/pp3ppp/8/3p4/8/8/PP3PPP/R5K1 w - - 0 1';
const FEN_17 = '2rqrnk1/1b3pp1/p4n1p/1pbp4/8/P1N1PN2/1PQ1BPPP/2RRB1K1 w - - 8 17';
const FEN_21 = '2r1r1k1/1b3pp1/pq2nn1p/1p6/3p4/P1N1PB2/1PQR1PPP/2R1B1K1 w - - 0 21';

export default {
  id: 's09',
  numero: 9,
  titulo: 'El peón aislado',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'El peón aislado',
      texto: 'Un peón sin amigos cerca es débil... ¡pero también puede ser peligroso! Vamos a conocerlo.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: BLOQUEO,
      modo: 'suelta',
      pasos: [
        { di: 'Mira el peón negro de d5: no tiene peones amigos en las columnas c ni e. Es un peón aislado.', hacer: [{ marcar: ['d5'], tipo: 'sol' }, { marcar: ['c7', 'c6', 'c5', 'e7', 'e6', 'e5'], tipo: 'x' }] },
        { di: 'Su debilidad: ningún peón puede protegerlo. Tienen que cuidarlo las piezas.', hacer: [{ limpiar: true }, { marcar: ['d5'], tipo: 'objetivo' }] },
        { di: 'Y delante tiene un hueco: la casilla d4. Ningún peón negro podrá vigilarla.', hacer: [{ marcar: ['d4'], tipo: 'objetivo' }] },
        { di: 'Por eso un caballo blanco en d4 es ideal: bloquea el peón y nadie lo puede echar.', hacer: [{ limpiar: true }, { marcar: ['d4'], tipo: 'sol' }, { flecha: ['d4', 'd5'] }] },
        { di: 'Pero ojo, el peón aislado también tiene fuerza: da espacio en el centro a las piezas negras.', hacer: [{ limpiar: true }, { marcar: ['d5'], tipo: 'sol' }, { flecha: ['d5', 'c4'] }, { flecha: ['d5', 'e4'] }] },
        { di: 'Y a veces se lanza hacia adelante para abrir el juego. Por eso hay que vigilar d4 siempre.', hacer: [{ flecha: ['d5', 'd4'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's09-e1', tipo: 'toca', modo: 'ajedrez', fen: FEN_17,
        objetivo: 'toca', acepta: { lista: ['d5'] }, solucion: ['d5'],
        enunciado: 'Toca el peón aislado de las negras: el que no tiene peones amigos al lado.',
        explicacion: 'El peón de d5 no tiene peones negros en las columnas c ni e.',
        pistas: { 'toca-otra': 'Busca un peón negro sin vecinos en las columnas de al lado.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's09-e2', tipo: 'toca', modo: 'ajedrez', fen: ISOLADO_BLANCO,
        objetivo: 'toca', acepta: { lista: ['e4'] }, solucion: ['e4'],
        enunciado: 'Ahora el aislado es tuyo. Toca tu peón aislado.',
        explicacion: 'El peón de e4 no tiene peones tuyos en las columnas d ni f.',
        pistas: { 'toca-otra': 'Busca tu peón que no tiene peones al lado, en columnas vecinas.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's09-e3', tipo: 'toca', modo: 'ajedrez', fen: FEN_17,
        objetivo: 'toca', acepta: { lista: ['d4'] }, solucion: ['d4'],
        enunciado: 'Toca la casilla donde un caballo blanco bloquea al peón aislado negro.',
        explicacion: 'Se bloquea justo delante del peón: en d4, donde ningún peón negro llega.',
        pistas: { 'toca-otra': 'Es la casilla que está delante del peón, hacia tus piezas.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Bloquear y vigilar',
      ejercicios: [
        {
          id: 's09-e4', tipo: 'mueve', modo: 'ajedrez', fen: FEN_17,
          objetivo: 'llega', pieza: 'f3', destino: 'd4', solucion: ['f3d4'],
          enunciado: 'Bloquea el peón aislado: lleva tu caballo de f3 a la casilla de delante.',
          explicacion: 'El caballo de d4 frena al peón y ningún peón negro lo echa.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el caballo que está en f3.',
            'no-cumple-objetivo': 'El caballo salta en L: busca la casilla d4.',
          },
        },
        {
          id: 's09-e5', tipo: 'mueve', modo: 'ajedrez', fen: ATACA_TORRE,
          objetivo: 'llega', pieza: 'a1', destino: 'd1', solucion: ['a1d1'],
          enunciado: 'Ataca el peón aislado con tu torre: ponla frente a él, en la columna d.',
          explicacion: 'Ningún peón negro lo protege: solo las piezas pueden defenderlo.',
          pistas: {
            'pieza-no-corresponde': 'Mueve la torre blanca.',
            'no-cumple-objetivo': 'La torre va por la fila 1 hasta la columna d.',
          },
        },
        {
          id: 's09-e6', tipo: 'mueve', modo: 'ajedrez', fen: FEN_21,
          objetivo: 'captura', pieza: 'f3', destino: 'b7', solucion: ['f3b7'],
          enunciado: 'El peón aislado negro se lanzó a d4 y ataca tu caballo. Cambia alfiles en b7.',
          explicacion: 'Cambias el alfil negro antes de recuperar el peón con exd4.',
          pistas: {
            'pieza-no-corresponde': 'Usa el alfil blanco que está en f3.',
            'no-cumple-objetivo': 'Come el alfil negro de b7.',
          },
        },
      ],
    },
    // Línea: Huzman – Aronian, Plovdiv 2010 (curso de M. Flores Rios).
    {
      tipo: 'linea',
      id: 's09-linea',
      titulo: 'El peón aislado se libera',
      cabecera: 'Huzman – Aronian · Plovdiv, 2010',
      fen: FEN_17,
      lado: 'b',
      intro: 'Alexander Huzman (blancas) y Levon Aronian (negras) jugaron en Plovdiv en 2010. Vemos 12 jugadas, desde la 17. Las negras tienen un peón aislado en d5: mira cómo lo bloquean las blancas y cómo logra liberarse.',
      pasos: [
        {
          san: 'Nd4 Qb6',
          di: 'El caballo blanco se planta en d4, justo delante del peón aislado: lo bloquea. Las negras apuntan a ese caballo con el alfil de c5 y la dama de b6.',
          hacer: [{ marcar: ['d4'], tipo: 'sol' }, { flecha: ['c5', 'd4'] }, { flecha: ['b6', 'd4'] }],
        },
        {
          san: 'Bf3 Bxd4',
          di: 'El alfil blanco sale a f3 y presiona d5. Pero las negras cambian su alfil por el caballo que bloqueaba.',
          hacer: [{ flecha: ['f3', 'd5'] }, { marcar: ['d4'], tipo: 'x' }],
        },
        {
          san: 'Rxd4 Ne6',
          di: 'La torre recaptura en d4 y sigue bloqueando. Pero el caballo negro llega a e6 y la ataca.',
          hacer: [{ flecha: ['e6', 'd4'] }],
        },
        {
          san: 'Rd2 d4',
          di: 'La torre retrocede a d2 y deja la casilla libre. ¡El peón aislado salta a d4! Ahora ataca tu caballo de c3 y tu peón de e3.',
          hacer: [{ flecha: ['d4', 'c3'] }, { flecha: ['d4', 'e3'] }],
        },
        {
          san: 'Bxb7 Qxb7',
          di: 'Las blancas cambian los alfiles en b7. El peón negro sigue amenazando.',
          hacer: [{ marcar: ['d4'], tipo: 'objetivo' }],
        },
        {
          san: 'exd4 Ne4',
          di: 'El peón de e3 se come el peón que se lanzó. Pero el caballo negro salta a e4 y ataca la torre de d2 y el caballo de c3.',
          hacer: [{ flecha: ['e4', 'd2'] }, { flecha: ['e4', 'c3'] }],
        },
        {
          san: 'Rdd1 Nf4',
          di: 'La torre se retira a d1. El otro caballo negro, el de e6, salta a f4: ahora todas las piezas negras están activas.',
          hacer: [{ marcar: ['e4', 'f4'], tipo: 'sol' }],
        },
        {
          san: 'd5 a5',
          di: 'Las blancas avanzan su peón de d4 hasta d5. Las negras empujan el peón de a, y luego el de b.',
          hacer: [{ flecha: ['a6', 'a5'] }],
        },
        {
          san: 'Qb3 b4',
          di: 'La dama blanca sale a b3 y las negras juegan b4, atacando el caballo de c3.',
          hacer: [{ flecha: ['b4', 'c3'] }],
        },
        {
          san: 'axb4 axb4',
          di: 'Cambian peones y el peón negro de b4 sigue atacando el caballo de c3.',
          hacer: [{ flecha: ['b4', 'c3'] }],
        },
        {
          san: 'Na2 Ne2+',
          di: 'El caballo blanco huye a a2 y el caballo negro de f4 da jaque desde e2.',
          hacer: [{ marcar: ['e2'], tipo: 'sol' }],
        },
        {
          san: 'Kh1 Nxc1',
          di: 'El rey va a h1 y el caballo negro se come la torre de c1. Las blancas recapturarán con el caballo, y según Stockfish las negras están mucho mejor.',
          hacer: [{ marcar: ['c1'], tipo: 'sol' }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes reconocer un peón aislado, bloquearlo y vigilar su fuerza!' },
  ],
};
