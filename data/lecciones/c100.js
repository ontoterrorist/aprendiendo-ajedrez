// Partida clásica 100: Magnus Carlsen – Sergey Karjakin, Campeonato del Mundo, Nueva York 2016 (1-0, 50 jugadas más la continuación 50...gxh6 51.Rxf7#). Siciliana (variante con f3) y un golpe final con sacrificio de dama.
// Elección documentada: de las partidas Carlsen–Karjakin de Nueva York 2016 que hay en los PGN hay dos: la que ganó Karjakin (1.d4, Berlin Defense de Shankland, la que termina en 52...a2) y la que ganó Carlsen. Elijo la de Carlsen:
// termina con 50.Qh6+!, un sacrificio de dama que da mate en las dos respuestas posibles. Es la última clásica de la serie: el premio felicita por completar las 100 partidas.
// Fuente de las jugadas: "Master_Your_Chess_with_Judit_Polgar_Part_1_Chessable_2020.pgn" (capítulo "2b. Calculations - Pattern Recognition & Puzzles", cabecera "Magnus Carlsen vs. Sergey Karjakin, New York 2016", resultado "*"), jugadas hasta 51.Rxf7#.
// El comentario de la fuente dice que Karjakin abandonó tras 50.Qh6+; la misma partida aparece con 99 plies (hasta 50.Qh6+) en "The Best Chess Moves of All Time.pgn" (cabecera "1-0 Magnus Carlsen vs. Sergey Karjakin, New York, 2016").
// El PGN no trae número de partida ni fecha, así que no los digo. El color del niño: las blancas ('w'), el del ganador.
// La línea empieza en la jugada 29 (tras 28...Bf8, con fen), 22 pasos hasta 50.Qh6+; final 'abandono'. Las dos respuestas a Qh6+ (gxh6 Rxf7# y Kxh6 Rh8#) van como variantes y las comprobé con chess.js (son mate en una).
// Valoraciones con Stockfish (prof. 16): tras 49.Rc8+ el motor ve mate en 7 para las blancas; antes de eso las blancas ya tenían ventaja (+1,7 al inicio de la línea, +4,7 tras 48...Qf2).
// Las explicaciones son de Capi (originales, CC BY 4.0); no se copió ningún comentario de la fuente.

export default {
  id: 'c100',
  numero: 100,
  titulo: 'Carlsen – Karjakin',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Carlsen – Karjakin',
      texto: 'Nueva York, 2016. La última partida de la serie: ¡una dama que se sacrifica para dar mate!',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c100-linea',
      titulo: 'El sacrificio de dama final',
      cabecera: 'Carlsen – Karjakin · Campeonato del Mundo, Nueva York, 2016',
      fen: 'r4bk1/2qn1pp1/1pbpn3/r3p3/2P1P2p/1PN1BPPB/2NR1Q1P/3R2K1 w - - 4 29',
      lado: 'w',
      final: 'abandono',
      intro: 'Nueva York, 2016: Magnus Carlsen jugó con blancas contra Sergey Karjakin en el match por el título mundial y ganó. Empezamos en la jugada 29 y llegamos hasta la 50. Fíjate en cómo las torres dobles preparan el golpe final.',
      pasos: [
        {
          san: 'gxh4 Nf4',
          di: 'El peón de g3 se come el peón de h4 y abre la columna g. Karjakin salta con el caballo a f4: ataca al alfil de h3.',
          hacer: [{ flecha: ['f4', 'h3'] }],
        },
        {
          san: 'Bxf4 exf4',
          di: 'Carlsen cambia su alfil de e3 por el caballo. El peón de e5 recupera en f4.',
        },
        {
          san: 'Bxd7 Qxd7',
          di: 'El alfil de h3 captura el caballo de d7. La dama negra recupera en d7.',
        },
        {
          san: 'Nb4 Ra3',
          di: 'El caballo salta a b4 y ataca al alfil de c6. Karjakin pone su torre en a3 y ataca el peón de b3.',
          hacer: [{ flecha: ['b4', 'c6'] }],
        },
        {
          san: 'Nxc6 Qxc6',
          di: 'El caballo se lleva el alfil de c6 y la dama negra recupera en c6. Se cambian piezas y el tablero se despeja.',
        },
        {
          san: 'Nb5 Rxb3',
          di: 'El caballo de c3 salta a b5 y ataca la torre de a3. La torre se come el peón de b3 y se escapa.',
        },
        {
          san: 'Nd4 Qxc4',
          di: 'El caballo vuelve a d4 y ataca a la vez a la dama de c6 y a la torre de b3. La dama negra se lleva el peón de c4.',
          hacer: [{ flecha: ['d4', 'c6'] }, { flecha: ['d4', 'b3'] }],
        },
        {
          san: 'Nxb3 Qxb3',
          di: 'El caballo captura la torre de b3 y la dama negra recupera el caballo. Carlsen ahora tiene dos torres y la dama; las negras, una torre, un alfil y la dama.',
        },
        {
          san: 'Qe2 Be7',
          di: 'La dama blanca baja a e2. El alfil negro se pone en e7 y mira al peón de h4.',
        },
        {
          san: 'Kg2 Qe6',
          di: 'El rey blanco se pone a salvo en g2. La dama negra se centraliza en e6.',
        },
        {
          san: 'h5 Ra3',
          di: 'El peón de h avanza a h5 y le quita casillas al rey negro. La torre negra se va a a3.',
          hacer: [{ marcar: ['h5'], tipo: 'sol' }],
        },
        {
          san: 'Rd3 Ra2',
          di: 'La torre blanca ataca a la torre de a3, que se escapa a a2 y presiona a la dama blanca.',
        },
        {
          san: 'R3d2 Ra3',
          di: 'La torre vuelve a d2 para proteger a la dama. La torre negra regresa a a3.',
        },
        {
          san: 'Rd3 Ra7',
          di: 'Carlsen vuelve a poner la torre en d3 y la torre negra retrocede a a7. Las blancas esperan con paciencia.',
        },
        {
          san: 'Rd5 Rc7',
          di: 'La torre se instala en d5, una casilla muy activa. La torre negra pasa a la columna c.',
        },
        {
          san: 'Qd2 Qf6',
          di: 'La dama blanca va a d2 y apunta al peón de f4. La dama negra se pone en f6 y lo defiende.',
        },
        {
          san: 'Rf5 Qh4',
          di: 'La torre blanca ataca a la dama negra. La dama se escapa a h4.',
          hacer: [{ flecha: ['f5', 'f6'] }],
        },
        {
          san: 'Rc1 Ra7',
          di: 'La otra torre llega a la columna c y ataca a la torre de c7, que se retira a a7.',
          hacer: [{ marcar: ['linea:c1-c7'], tipo: 'luz' }],
        },
        {
          san: 'Qxf4 Ra2+',
          di: 'La dama se come el peón de f4. La torre negra da jaque desde a2.',
          hacer: [{ marcar: ['f4'], tipo: 'x' }],
        },
        {
          san: 'Kh1 Qf2',
          di: 'El rey se va a h1. La dama negra baja a f2.',
        },
        {
          san: 'Rc8+ Kh7',
          di: 'La torre entra con jaque en c8. Karjakin mueve el rey a h7. Aquí el motor ya ve mate forzado para las blancas.',
          hacer: [{ marcar: ['c8'], tipo: 'sol' }],
        },
        {
          san: 'Qh6+',
          di: '¡La dama se sacrifica en h6 con jaque! Si el peón la toma, Rxf7 es mate. Si el rey la toma, Rh8 es mate. Karjakin abandonó.',
          hacer: [{ marcar: ['h6'], tipo: 'x' }, { flecha: ['f4', 'h6'] }],
          variantes: [
            {
              nombre: 'Si el peón captura',
              san: 'gxh6 Rxf7#',
              di: 'Con el peón de g7 fuera, la torre de f7 da mate. La torre de c8 cuida la fila 8 y el peón de h5 cuida g6.',
            },
            {
              nombre: 'Si el rey captura',
              san: 'Kxh6 Rh8#',
              di: 'La torre llega a h8: el rey no puede ir a g5 (la otra torre lo cuida) ni a g6 (lo cuida el peón de h5), y tampoco puede tomar en h5.',
            },
          ],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c100-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '6k1/4bpp1/1p1p4/5R1P/4PQ2/5P2/r4q1P/2R4K w - - 3 49',
        objetivo: 'llega', pieza: 'c1', destino: 'c8', solucion: ['c1c8'],
        enunciado: 'Eres Carlsen. Lleva la torre de c1 a c8 con jaque. ¡Es el principio del golpe final!',
        explicacion: 'Rc8+: da jaque y el motor ve mate forzado para las blancas.',
        pistas: {
          'pieza-no-corresponde': 'Mueve la torre de c1.',
          'no-cumple-objetivo': 'Lleva la torre de c1 a c8.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c100-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '2R5/4bppk/1p1p4/5R1P/4PQ2/5P2/r4q1P/7K w - - 5 50',
        objetivo: 'llega', pieza: 'f4', destino: 'h6', solucion: ['f4h6'],
        enunciado: 'Eres Carlsen. ¡Sacrifica la dama en h6 con jaque! Las dos respuestas pierden.',
        explicacion: 'Qh6+: si gxh6 sigue Rxf7# y si Kxh6 sigue Rh8#.',
        pistas: {
          'pieza-no-corresponde': 'Mueve la dama de f4.',
          'no-cumple-objetivo': 'Lleva la dama de f4 a h6.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c100-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '2R5/4bp1k/1p1p3p/5R1P/4P3/5P2/r4q1P/7K w - - 0 51',
        objetivo: 'mate1', solucion: ['f5f7'],
        enunciado: 'Eres Carlsen. El peón tomó tu dama. ¡Da mate con una torre!',
        explicacion: 'Rxf7#: la torre de f7 da jaque y la de c8 cierra la fila 8.',
        pistas: { 'no-cumple-objetivo': 'Captura el peón de f7 con la torre de f5.' },
      },
    },
    { tipo: 'premio', texto: '¡Felicidades! Completaste las 100 partidas clásicas. ¡Ya conoces a los grandes campeones y sus mejores ideas!' },
  ],
};
