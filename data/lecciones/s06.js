// Superaventura 6: Alfil bueno, alfil malo.
// Idea: un alfil bueno tiene sus peones en casillas del otro color y sus diagonales libres; un alfil malo está encerrado por sus propios peones.
// Línea: Cvitan – Doric, Rijeka 2006, jugadas 37 a 46 (partida de 59 jugadas). Fuente: PGN del curso "Chess Structures - A Grandmaster Guide"
// (M. Flores Rios, Chessable 2019), capítulo "Stonewall"; el título del capítulo trae jugadores y lugar/año, pero el PGN no trae resultado.
// Por eso la línea no declara final ni resultado. Las jugadas clave (37.Bxd8, 38.Nd4, 42.Rcg1, 46.Qh6) coinciden con la primera opción de Stockfish (prof. 16/14).
// Las explicaciones de Capi son originales (CC BY 4.0).

const BUENO_Y_MALO = '6k1/3b4/2p1p3/3p4/3P4/2P1P3/4B3/6K1 w - - 0 1';
const ALFIL_TAPADO = '6k1/8/8/8/3P4/4P3/8/2B3K1 w - - 0 1';
const FEN_37 = '1r1bbr2/2q4p/k1p1p1pn/1pPpPp2/pP3PPB/P2BPN1P/4Q1R1/2R3K1 w - - 8 37';
const FEN_38 = '1r1qbr2/7p/k1p1p1pn/1pPpPp2/pP3PP1/P2BPN1P/4Q1R1/2R3K1 w - - 0 38';
const FEN_42 = '1r2br2/1k2q2p/2p1p3/1pPpPp2/pP1N1P2/P3P2P/4Q1RK/2R5 w - - 2 42';

export default {
  id: 's06',
  numero: 6,
  titulo: 'Alfil bueno, alfil malo',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Alfil bueno, alfil malo',
      texto: 'Tus peones pueden ayudar a tus alfiles o estorbarlos. ¡Aprende a elegir bien!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: BUENO_Y_MALO,
      modo: 'suelta',
      pasos: [
        { di: 'Un alfil siempre camina por casillas del mismo color. El negro de d7 pisa casillas claras.', hacer: [{ marcar: ['d7'], tipo: 'sol' }] },
        { di: 'Mira sus peones: c6, d5 y e6 también están en casillas claras.', hacer: [{ marcar: ['c6', 'd5', 'e6'], tipo: 'zona' }] },
        { di: 'Esos peones le cierran el paso. Es un alfil malo: lo encierran sus propios peones.', hacer: [{ flecha: ['d7', 'c6'] }, { flecha: ['d7', 'e6'] }, { marcar: ['d7'], tipo: 'x' }] },
        { di: 'Ahora mira el alfil blanco de e2. Sus peones c3, d4 y e3 están en casillas oscuras.', hacer: [{ limpiar: true }, { marcar: ['e2'], tipo: 'sol' }, { marcar: ['c3', 'd4', 'e3'], tipo: 'zona' }] },
        { di: 'Sus diagonales claras están libres. Es un alfil bueno: puede irse lejos.', hacer: [{ flecha: ['e2', 'a6'] }, { flecha: ['e2', 'h5'] }] },
        { di: 'Truco: pon tus peones en casillas de otro color que tu alfil.', hacer: [{ limpiar: true }, { marcar: ['c3', 'd4', 'e3'], tipo: 'luz' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's06-e1', tipo: 'toca', modo: 'ajedrez', fen: BUENO_Y_MALO,
        objetivo: 'toca', acepta: { lista: ['d7'] }, solucion: ['d7'],
        enunciado: 'Toca el alfil malo: el que sus propios peones encierran.',
        explicacion: 'Sus peones c6, d5 y e6 le tapan las diagonales.',
        pistas: { 'toca-otra': 'Busca el alfil que tiene sus peones en casillas de su mismo color.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's06-e2', tipo: 'toca', modo: 'ajedrez', fen: BUENO_Y_MALO,
        objetivo: 'toca', acepta: { lista: ['e2'] }, solucion: ['e2'],
        enunciado: 'Ahora toca el alfil bueno: el que tiene las diagonales libres.',
        explicacion: 'Tus peones están en casillas oscuras y tu alfil pisa claras.',
        pistas: { 'toca-otra': 'Busca el alfil que no tiene sus peones estorbándole.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's06-e3', tipo: 'mueve', modo: 'ajedrez', fen: ALFIL_TAPADO,
        objetivo: 'llega', pieza: 'e3', destino: 'e4', solucion: ['e3e4'],
        enunciado: 'Tu alfil de c1 está tapado por el peón de e3. Mueve ese peón.',
        explicacion: 'Con el peón en e4, el alfil ya tiene su diagonal libre.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el peón que tapa la diagonal del alfil.',
          'no-cumple-objetivo': 'El peón de e3 solo avanza una casilla.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Con un alfil malo rival',
      ejercicios: [
        {
          id: 's06-e4', tipo: 'toca', modo: 'ajedrez', fen: FEN_42,
          objetivo: 'toca', acepta: { lista: ['e8'] }, solucion: ['e8'],
          enunciado: 'Todos los peones negros están en casillas claras. Toca su alfil malo.',
          explicacion: 'El alfil claro de e8 está encerrado por sus propios peones.',
          pistas: { 'toca-otra': 'Es el único alfil negro que queda en el tablero.' },
        },
        {
          id: 's06-e5', tipo: 'mueve', modo: 'ajedrez', fen: FEN_37,
          objetivo: 'captura', destino: 'd8', solucion: ['h4d8'],
          enunciado: 'Cambia tu alfil de h4 por el alfil oscuro negro, que era el bueno.',
          explicacion: 'Así las negras se quedan solo con su alfil malo.',
          pistas: {
            'pieza-no-corresponde': 'El alfil de h4 va por la diagonal que llega a d8.',
            'no-cumple-objetivo': 'Come el alfil negro de d8.',
          },
        },
        {
          id: 's06-e6', tipo: 'mueve', modo: 'ajedrez', fen: FEN_38,
          objetivo: 'llega', pieza: 'f3', destino: 'd4', solucion: ['f3d4'],
          enunciado: 'Lleva tu caballo a d4: ningún peón negro lo puede echar de allí.',
          explicacion: 'Los peones negros de c6 y e6 no pueden atacar d4.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el caballo de f3.',
            'no-cumple-objetivo': 'El caballo salta en L: busca la casilla d4.',
          },
        },
        {
          id: 's06-e7', tipo: 'mueve', modo: 'ajedrez', fen: FEN_42,
          objetivo: 'llega', pieza: 'c1', destino: 'g1', solucion: ['c1g1'],
          enunciado: 'El alfil negro no se mueve. Pon tu torre de c1 en la columna g.',
          explicacion: 'Las torres blancas dominan la columna g abierta.',
          pistas: {
            'pieza-no-corresponde': 'Mueve la torre que está en c1.',
            'no-cumple-objetivo': 'La torre va por la fila 1 hasta g1.',
          },
        },
      ],
    },
    // Línea: Cvitan – Doric, Rijeka 2006 (capítulo "Stonewall" del curso de M. Flores Rios).
    {
      tipo: 'linea',
      id: 's06-linea',
      titulo: 'Un alfil negro encerrado',
      cabecera: 'Cvitan – Doric · Rijeka, 2006',
      fen: FEN_37,
      lado: 'w',
      intro: 'Cvitan (blancas) jugó contra Doric (negras) en Rijeka, en 2006. La partida entera dura 59 jugadas; vemos 10 desde la jugada 37. Los peones negros están en casillas claras y su alfil claro queda sin salida.',
      pasos: [
        {
          san: 'Bxd8 Qxd8',
          di: 'Las blancas cambian su alfil de h4 por el alfil oscuro de las negras. Como los peones negros están en casillas claras, ese alfil oscuro era el bueno de ellas.',
          hacer: [{ flecha: ['h4', 'd8'] }, { marcar: ['d8'], tipo: 'sol' }],
        },
        {
          san: 'Nd4 Qe7',
          di: 'El caballo salta a d4: ningún peón negro puede echarlo. Fíjate: los ocho peones negros están en casillas claras y el alfil de e8 apenas puede moverse.',
          hacer: [{ marcar: ['d4'], tipo: 'sol' }, { marcar: ['e8'], tipo: 'x' }],
        },
        {
          san: 'gxf5 Nxf5',
          di: 'Las blancas abren el juego: el peón de g4 se come el de f5 y el caballo negro lo recupera.',
          hacer: [{ flecha: ['g4', 'f5'] }],
        },
        {
          san: 'Bxf5 gxf5',
          di: 'Ahora el alfil blanco claro se cambia por el caballo negro. Quedan el caballo blanco, fuerte en d4, y el alfil negro de e8, que sigue sin salida.',
          hacer: [{ marcar: ['d4'], tipo: 'sol' }, { marcar: ['e8'], tipo: 'x' }],
        },
        {
          san: 'Kh2 Kb7',
          di: 'El rey blanco pasa a h2: la columna g, ahora abierta, será para las torres. Las negras mueven su rey.',
          hacer: [{ marcar: ['g1', 'g2', 'g3', 'g4', 'g5', 'g6'], tipo: 'zona' }],
        },
        {
          san: 'Rcg1 Bg6',
          di: 'Una torre blanca va a la columna g. Por fin sale el alfil negro, a g6, pero allí lo atacan las dos torres blancas.',
          hacer: [{ flecha: ['g2', 'g6'] }, { marcar: ['g6'], tipo: 'objetivo' }],
        },
        {
          san: 'Rg5 Rg8',
          di: 'La torre sube a g5, muy cerca del alfil negro. Las negras ponen una torre en g8 para defenderse.',
          hacer: [{ flecha: ['g5', 'g6'] }],
        },
        {
          san: 'Qf2 Rbe8',
          di: 'La dama blanca se acerca por f2. Las piezas negras están ocupadas en defender, y ponen su otra torre en e8.',
        },
        {
          san: 'Qh4 Kc7',
          di: 'La dama pasa a h4. Las blancas mejoran sus piezas una a una; el alfil negro sigue defendiendo, sin poder atacar.',
        },
        {
          san: 'Qh6 Qf8',
          di: 'La dama blanca entra por h6 y las negras ofrecen cambiar damas. Con el alfil negro tan limitado, las blancas están mucho mejor.',
          hacer: [{ marcar: ['g6'], tipo: 'x' }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes distinguir un alfil bueno de un alfil malo!' },
  ],
};
