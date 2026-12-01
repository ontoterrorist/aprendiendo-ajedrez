// Superaventura 8: Caballo contra alfil.
// Idea: con peones que se estorban (posición cerrada) suele ser mejor el caballo; con el tablero abierto y peones en los dos lados, el alfil.
// Línea: Petrosian – Peters, Lone Pine 1976 (1-0, 50 jugadas), jugadas 43 a 50: el caballo de d3 contra el alfil negro encerrado por su peón de d4.
// Fuente: "Petrosian - Move by Move [Everyman 2014] - Engqvist Thomas.pgn" (carpeta Chess Everyman e-books CB & PGN); encabezado "49: Lone Pine", 1976, 1-0.
// La misma partida aparece sin datos en el curso de J. Hickl (capítulo "The Knight"); las jugadas coinciden. Las explicaciones de Capi son originales (CC BY 4.0).
// Stockfish (prof. 16): 44.Bh4, 45.Bxe7 y 46.Rc8+ son la primera opción; 43.Kb1 es la segunda (1.27 contra 1.28).

const CERRADA = '6k1/1p3pp1/1b5p/p6P/3p2P1/P2N1P2/1P2P3/1K6 w - - 0 1';
const ABIERTA = '6k1/pp1n1ppp/8/8/2B5/8/PP3PPP/6K1 w - - 0 1';
const FEN_43 = '3q2k1/1p3pp1/1bn4p/p6P/3p2P1/PQ1NrPB1/1PR1P3/2K5 w - - 1 43';
const FEN_44 = '3q2k1/1p2npp1/1b5p/p6P/3p2P1/PQ1NrPB1/1PR1P3/1K6 w - - 3 44';
const FEN_45 = '6k1/1p2npp1/1b1q3p/p6P/3p2PB/PQ1NrP2/1PR1P3/1K6 w - - 5 45';
const FEN_46 = '6k1/1p2rpp1/1b1q3p/p6P/3p2P1/PQ1N1P2/1PR1P3/1K6 w - - 0 46';

export default {
  id: 's08',
  numero: 8,
  titulo: 'Caballo contra alfil',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Caballo contra alfil',
      texto: '¿Qué vale más, un caballo o un alfil? Depende de cómo estén los peones. ¡Vamos a verlo!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: CERRADA,
      modo: 'suelta',
      pasos: [
        { di: 'Aquí los peones se estorban entre sí: es una posición cerrada.', hacer: [{ marcar: ['d4', 'a5', 'a3', 'e2', 'f3', 'g4', 'h5'], tipo: 'zona' }] },
        { di: 'Mira el alfil negro de b6: su peón de d4 le tapa una diagonal y el de a5 otra casilla.', hacer: [{ limpiar: true }, { marcar: ['b6'], tipo: 'x' }, { marcar: ['d4', 'a5'], tipo: 'zona' }] },
        { di: 'El caballo blanco de d3 no necesita diagonales: salta por encima de los peones.', hacer: [{ limpiar: true }, { marcar: ['d3'], tipo: 'sol' }, { flecha: ['d3', 'c5'] }, { flecha: ['d3', 'e5'] }, { flecha: ['d3', 'f4'] }] },
        { di: 'Desde d3 vigila c5, la casilla por donde el alfil negro querría salir.', hacer: [{ limpiar: true }, { marcar: ['d3'], tipo: 'sol' }, { marcar: ['c5'], tipo: 'objetivo' }] },
        { di: 'Y además bloquea el peón de d4. Con peones trabados, el caballo suele ser mejor.', hacer: [{ flecha: ['d3', 'd4'] }, { marcar: ['d4'], tipo: 'x' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's08-e1', tipo: 'toca', modo: 'ajedrez', fen: CERRADA,
        objetivo: 'toca', acepta: { lista: ['d3'] }, solucion: ['d3'],
        enunciado: 'Posición cerrada. Toca la pieza menor que está mejor.',
        explicacion: 'El caballo salta sobre los peones y el alfil negro está encerrado.',
        pistas: { 'toca-otra': 'Una pieza salta y la otra necesita diagonales libres.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's08-e2', tipo: 'toca', modo: 'ajedrez', fen: CERRADA,
        objetivo: 'toca', acepta: { lista: ['b6'] }, solucion: ['b6'],
        enunciado: 'Ahora toca la pieza menor que está peor.',
        explicacion: 'Sus propios peones, d4 y a5, le cierran el camino.',
        pistas: { 'toca-otra': 'Busca la pieza que tiene casi todas las diagonales tapadas.' },
      },
    },
    {
      tipo: 'explicacion',
      fen: ABIERTA,
      modo: 'suelta',
      pasos: [
        { di: 'Ahora el tablero está abierto: hay casillas libres y peones en los dos lados.', hacer: [{ marcar: ['a2', 'b2', 'a7', 'b7'], tipo: 'zona' }, { marcar: ['f2', 'g2', 'h2', 'f7', 'g7', 'h7'], tipo: 'zona' }] },
        { di: 'El alfil blanco de c4 cruza el tablero de un solo movimiento.', hacer: [{ limpiar: true }, { marcar: ['c4'], tipo: 'sol' }, { flecha: ['c4', 'f7'] }, { flecha: ['c4', 'a6'] }] },
        { di: 'El caballo negro de d7 da saltos cortos: tarda más en ir de un lado a otro.', hacer: [{ limpiar: true }, { marcar: ['d7'], tipo: 'luna' }, { flecha: ['d7', 'f6'] }, { flecha: ['d7', 'b6'] }] },
        { di: 'Con peones en los dos lados, el alfil puede vigilar los dos flancos a la vez.', hacer: [{ limpiar: true }, { marcar: ['c4'], tipo: 'sol' }, { marcar: ['a7', 'b7', 'f7', 'g7', 'h7'], tipo: 'objetivo' }] },
        { di: 'Resumen: peones trabados, mejor el caballo. Tablero abierto y peones en los dos lados, mejor el alfil.', hacer: [{ limpiar: true }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's08-e3', tipo: 'toca', modo: 'ajedrez', fen: ABIERTA,
        objetivo: 'toca', acepta: { lista: ['c4'] }, solucion: ['c4'],
        enunciado: 'Tablero abierto. Toca la pieza menor que llega lejos de una sola vez.',
        explicacion: 'El alfil cruza todo el tablero en una jugada. El caballo salta corto.',
        pistas: { 'toca-otra': 'Piensa cuál de las dos piezas se mueve en línea recta, muy lejos.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'El caballo contra el alfil encerrado',
      ejercicios: [
        {
          id: 's08-e4', tipo: 'mueve', modo: 'ajedrez', fen: FEN_44,
          objetivo: 'llega', pieza: 'g3', destino: 'h4', solucion: ['g3h4'],
          enunciado: 'El caballo negro de e7 se asoma. Ataca ese caballo con tu alfil de g3.',
          explicacion: 'Desde h4 el alfil mira e7. Quieres cambiarlo por ese caballo.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el alfil blanco que está en g3.',
            'no-cumple-objetivo': 'El alfil va en diagonal, una casilla hacia arriba, a h4.',
          },
        },
        {
          id: 's08-e5', tipo: 'mueve', modo: 'ajedrez', fen: FEN_45,
          objetivo: 'captura', destino: 'e7', solucion: ['h4e7'],
          enunciado: 'Cambia tu alfil por el caballo negro de e7.',
          explicacion: 'Así queda tu caballo contra el alfil negro encerrado.',
          pistas: {
            'pieza-no-corresponde': 'Usa el alfil de h4.',
            'no-cumple-objetivo': 'Come el caballo negro de e7.',
          },
        },
        {
          id: 's08-e6', tipo: 'toca', modo: 'ajedrez', fen: FEN_46,
          objetivo: 'toca', acepta: { lista: ['b6'] }, solucion: ['b6'],
          enunciado: 'Ya hay un caballo blanco contra un alfil negro. Toca el alfil, el que está peor.',
          explicacion: 'El peón de d4 y el de a5 lo encierran: casi no tiene salida.',
          pistas: { 'toca-otra': 'El alfil negro está en la columna b.' },
        },
        {
          id: 's08-e7', tipo: 'mueve', modo: 'ajedrez', fen: FEN_46,
          objetivo: 'llega', pieza: 'c2', destino: 'c8', solucion: ['c2c8'],
          enunciado: 'Las negras están atadas. Entra con tu torre de c2 dando jaque en c8.',
          explicacion: 'La torre llega a la última fila y da jaque al rey.',
          pistas: {
            'pieza-no-corresponde': 'Mueve la torre blanca que está en c2.',
            'no-cumple-objetivo': 'La torre sube por la columna c hasta la fila 8.',
          },
        },
      ],
    },
    // Línea: Petrosian – Peters, Lone Pine 1976 (Everyman, Engqvist).
    {
      tipo: 'linea',
      id: 's08-linea',
      titulo: 'Un caballo contra un alfil encerrado',
      cabecera: 'Petrosian – Peters · Lone Pine, 1976',
      fen: FEN_43,
      lado: 'w',
      final: 'abandono',
      intro: 'Petrosian (blancas) jugó contra Peters (negras) en Lone Pine, en 1976. Ganó Petrosian en 50 jugadas; vemos las últimas 8. Fíjate en el caballo blanco de d3 y en el alfil negro de b6, encerrado por su peón de d4.',
      pasos: [
        {
          san: 'Kb1 Ne7',
          di: 'El peón negro de d4 está bloqueado por el caballo de d3 y le tapa una diagonal al alfil de b6. Las negras juegan Ne7 y ahora las blancas pueden atacar ese caballo.',
          hacer: [{ marcar: ['d4', 'b6'], tipo: 'x' }, { marcar: ['d3'], tipo: 'sol' }],
        },
        {
          san: 'Bh4 Qd6',
          di: 'El alfil blanco ataca el caballo de e7 y la dama negra lo defiende desde d6. Según Stockfish, esta jugada era la mejor.',
          hacer: [{ flecha: ['h4', 'e7'] }, { flecha: ['d6', 'e7'] }],
        },
        {
          san: 'Bxe7 Rxe7',
          di: 'Cambio: el alfil blanco se lleva el caballo negro. Ahora quedan un caballo blanco y un alfil negro. El alfil sigue sin diagonales buenas.',
          hacer: [{ marcar: ['d3'], tipo: 'sol' }, { marcar: ['b6'], tipo: 'x' }],
        },
        {
          san: 'Rc8+ Kh7',
          di: 'La torre blanca entra con jaque por la última fila y el rey negro se va a h7.',
          hacer: [{ flecha: ['c2', 'c8'] }],
        },
        {
          san: 'Rf8 Qc7',
          di: 'La torre llega a f8 y presiona el peón de f7. La dama negra se va a c7.',
          hacer: [{ flecha: ['f8', 'f7'] }],
        },
        {
          san: 'f4 Bc5',
          di: 'El peón blanco avanza a f4. El alfil negro salta a c5, pero el caballo de d3 vigila esa casilla.',
          hacer: [{ flecha: ['d3', 'c5'] }],
        },
        {
          san: 'Qd5 Re5',
          di: 'La dama blanca entra al centro. La torre negra va a e5, una casilla que el peón de f4 y el caballo de d3 vigilan.',
          hacer: [{ marcar: ['e5'], tipo: 'objetivo' }, { flecha: ['f4', 'e5'] }, { flecha: ['d3', 'e5'] }],
        },
        {
          san: 'Rxf7',
          di: 'La torre blanca se come el peón de f7 y las negras abandonaron. Ganó Petrosian.',
          hacer: [{ marcar: ['f7'], tipo: 'sol' }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes cuándo conviene más un caballo y cuándo un alfil!' },
  ],
};
