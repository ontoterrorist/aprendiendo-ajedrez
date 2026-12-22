// Apertura intermedia 17: Cuatro Caballos y Viena (blancas, 1.e4 e5). El niño lleva las blancas (lado 'w'). Tres líneas:
// Línea 1, Cuatro Caballos Española: 1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6 4.Bb5 Bb4 5.O-O O-O 6.d3 d6 7.Bg5 Bxc3 8.bxc3 Qe7 9.Re1 Nd8 10.d4 Ne6 11.Bd2 Rd8 12.Bd3 Nf8.
// Línea 2, Escocesa de Cuatro Caballos: 1.e4 e5 2.Nf3 Nc6 3.Nc3 Nf6 4.d4 exd4 5.Nxd4 Bb4 6.Nxc6 bxc6 7.Bd3 d5 8.exd5 cxd5 9.O-O O-O 10.Bg5 c6 11.Ne2 h6 12.Bh4 Bd6.
// Línea 3, Viena con f4: 1.e4 e5 2.Nc3 Nf6 3.f4 d5 4.fxe5 Nxe4 5.Nf3 Nc6 6.Be2 Be7 7.O-O Be6 8.Qe1 O-O 9.d3 Nc5 10.Qg3 Bf5 11.h4 Kh8.
// Fuentes PGN de Eric (solo jugadas, los textos son de Capi), consultadas con tools/explorar-apertura.mjs:
//   - Cyrus Lakdawala, "The Four Knights - Move by Move" (línea 1 completa, con 6.Bxc6 dxc6 7.d3 Bd6 8.Bg5 h6; 7.Bg5 Bxc3 8.bxc3 Ne7 9.Nh4 c6 10.Bc4 Be6;
//     4…Nd4 5.Ba4 c6 6.Nxe5; línea 2 completa, con 7.Bd3 d6 8.Bg5 h6 9.Bh4 Qe7 10.O-O g5 11.Bg3 Ng4; 11.Na4 Bd6 12.Re1 Rb8 13.c4 h6)
//     y John Emms, "Starting Out: The Scotch Game" (línea 2: 11.Ne2 h6 12.Bh4 Bd6; 10…Be6 11.Nb5 c5 12.a3 Ba5 13.b4 cxb4).
//   - "Dodgy's e4 e5 Tactics" (capítulo de la Viena; línea 3 y variantes: 5.Qf3 Nxc3 6.bxc3 Be7 7.d4 O-O 8.Bd3 c5; 5…Be7 6.d4 O-O 7.Bd3 f5 8.exf6 Nxf6 9.O-O Nc6 10.Ng5;
//     5…Bg4 6.Be2 Bxf3 7.Bxf3 Nxc3 8.bxc3 Bc5 9.d4 Bb6; 5…Nc6 6.d3 Nxc3 7.bxc3 d4 8.cxd4 Bb4 9.Bd2 Bxd2+ 10.Qxd2 Nxd4).
// Stockfish (prof. 16 a 18): todas las líneas principales acaban cerca de la igualdad (de -0,3 a +0,6); 5.Qf3 queda ≈+0,5 y 6.d3 ≈-0,7 (negras bien);
// 5…Bg4 es jugable (≈+0,3); solo tras 6.Be2 Bxf3 7.Bxf3 Nxc3 8.bxc3 Bc5? 9.d4 Bb6 las blancas quedan ≈+3,4. Y 10…Nb4? (tras 5…Be7 6.d4 O-O 7.Bd3 f5 8.exf6 Nxf6 9.O-O Nc6 10.Ng5) permite 11.Rxf6 (≈+2,4); no se usa.
// Los textos hablan de plan y de comodidad, nunca de ventajas decisivas. Textos de Capi originales (CC BY 4.0).

const FEN_VIENA = 'rnbqkb1r/pppp1ppp/5n2/4p3/4P3/2N5/PPPP1PPP/R1BQKBNR w KQkq - 2 3'; // tras 1.e4 e5 2.Nc3 Nf6
const FEN_CUATRO = 'r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq - 4 4'; // tras 3.Nc3 Nf6
const FEN_ESPANOLA = 'r1bq1rk1/pppp1ppp/2n2n2/1B2p3/1b2P3/2N2N2/PPPP1PPP/R1BQ1RK1 w - - 8 6'; // tras 5…O-O
const FEN_PLAN = 'r1b2rk1/ppp1qppp/3pnn2/1B2p1B1/3PP3/2P2N2/P1P2PPP/R2QR1K1 w - - 1 11'; // tras 10…Ne6

// Los tres primeros pasos de las dos líneas con 2.Nf3 son iguales: se definen una vez (DRY).
const ABRE_E4 = {
  san: 'e4 e5',
  di: 'Las blancas ocupan el centro con e4 y las negras responden igual. Es el comienzo de las partidas abiertas.',
  hacer: [{ marcar: ['e4', 'e5'], tipo: 'zona' }],
};
const ABRE_NF3 = {
  san: 'Nf3 Nc6',
  di: 'Sacas el caballo a f3: ataca el peón de e5. Las negras lo defienden con el caballo de c6.',
  hacer: [{ flecha: ['f3', 'e5'] }, { flecha: ['c6', 'e5'] }],
};
const ABRE_NC3 = {
  san: 'Nc3 Nf6',
  di: 'Con Nc3 y Nf6 ya hay cuatro caballos en juego: de ahí el nombre. Todos miran el centro y ninguno está de adorno.',
  hacer: [{ marcar: ['c3', 'f3', 'c6', 'f6'], tipo: 'luz' }],
};

export default {
  id: 'i17',
  numero: 17,
  titulo: 'Cuatro Caballos y Viena',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Cuatro Caballos y Viena',
      texto: 'Tres formas de seguir tras 1.e4 e5 sacando el caballo de dama a c3. Tranquila con el alfil en b5, abierta con d4, o valiente con el avance f4 de la Viena.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'i17-espanola',
      titulo: 'Cuatro Caballos con Bb5',
      cabecera: 'Cuatro Caballos, Variante Española · Blancas · peones centrales',
      lado: 'w',
      intro: 'Es una apertura de piezas y de calma. Clavas el caballo con tu alfil, enrocas y esperas el momento de abrir el centro con d4. Las negras copian tus jugadas, pero tú juegas primero. ¡Dale a Siguiente!',
      pasos: [
        ABRE_E4,
        ABRE_NF3,
        ABRE_NC3,
        {
          san: 'Bb5',
          di: 'Tu alfil se pone frente al caballo de c6, que defiende el peón de e5. Es la misma idea de la Española, pero con los caballos de dama ya en casa.',
          hacer: [{ flecha: ['b5', 'c6'] }],
          variantes: [
            {
              nombre: '¿Y si 4…Nd4?',
              san: 'Nd4 Ba4 c6 Nxe5',
              di: 'El caballo salta a d4 para cambiar tu alfil. Retiras con Ba4 y, si juegan c6, comes en e5. Está bien para las negras, pero tienes algo más de espacio.',
            },
          ],
        },
        {
          san: 'Bb4 O-O',
          di: 'Las negras clavan tu caballo de c3 y tú enrocas: el rey a salvo y la torre al centro. Aquí las dos partes se miran en un espejo.',
          hacer: [{ flecha: ['b4', 'c3'] }, { marcar: ['g1', 'f1'], tipo: 'luz' }],
        },
        {
          san: 'O-O',
          di: 'Las negras también enrocan: los dos reyes quedan a salvo y las dos partes tienen tiempo para desarrollar sus planes con calma.',
          hacer: [{ marcar: ['g8', 'f8'], tipo: 'luz' }],
          variantes: [
            {
              nombre: '¿Y si 6.Bxc6?',
              san: 'Bxc6 dxc6 d3 Bd6 Bg5 h6',
              di: 'Cambias el alfil por el caballo y las negras quedan con peones doblados en c. A cambio, ellas tienen la pareja de alfiles. Es un plan más tranquilo.',
            },
          ],
        },
        {
          san: 'd3 d6',
          di: 'Con d3 aseguras el peón de e4 y abres el camino al alfil de c1. Es una jugada de calma. Las negras abren la diagonal de su alfil de c8.',
          hacer: [{ marcar: ['d3'], tipo: 'sol' }],
        },
        {
          san: 'Bg5',
          di: 'Tu alfil sale a g5 y clava el caballo de f6 contra la dama de d8: si el caballo se mueve, tu alfil se come la dama.',
          hacer: [{ flecha: ['g5', 'f6'] }],
        },
        {
          san: 'Bxc3',
          di: 'Las negras cambian su alfil por tu caballo de c3. Se quedan sin la clavada, pero te regalan algo: la pareja de alfiles.',
          hacer: [{ marcar: ['c3'], tipo: 'x' }],
        },
        {
          san: 'bxc3',
          di: 'Recapturas con el peón de b. Tienes dos peones en la columna c, pero también tus alfiles y una columna b abierta para tu torre.',
          hacer: [{ marcar: ['c2', 'c3'], tipo: 'zona' }],
          variantes: [
            {
              nombre: '¿Y si 8…Ne7?',
              san: 'Ne7 Nh4 c6 Bc4 Be6',
              di: 'El caballo se va a e7 para romper la clavada. Tú llevas el caballo a h4, sacas el alfil a c4 y buscas la jugada Bxf6 en el momento justo.',
            },
          ],
        },
        {
          san: 'Qe7 Re1',
          di: 'La dama negra refuerza el peón de e5 y tú pones la torre en la columna e. Así cargas contra el centro y preparas el golpe d4.',
          hacer: [{ marcar: ['e1'], tipo: 'luz' }, { flecha: ['e1', 'e5'] }],
        },
        {
          san: 'Nd8 d4',
          di: 'El caballo negro retrocede a d8 para ir a e6. Tú avanzas d4: ahora tu centro presiona e5 y tu alfil de b5 queda bien colocado.',
          hacer: [{ marcar: ['d4'], tipo: 'sol' }],
        },
        {
          san: 'Ne6 Bd2',
          di: 'El caballo negro ataca tu alfil de g5, y tú lo retiras a d2. El alfil sigue sano y tu estructura de peones no sufre.',
          hacer: [{ flecha: ['e6', 'g5'] }],
        },
        {
          san: 'Rd8 Bd3',
          di: 'La torre negra va a d8 y tú llevas el alfil a d3, apuntando a la casilla h7. Tienes una posición cómoda y todas tus piezas bien activas.',
          hacer: [{ flecha: ['d3', 'h7'] }],
        },
        {
          san: 'Nf8',
          di: 'Las negras guardan el caballo en f8 para defender su rey. La partida está igualada, pero tienes el plan de Nh4 y de los alfiles. ¡Bien jugado!',
          hacer: [{ marcar: ['f8'], tipo: 'luna' }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'i17-escocesa',
      titulo: 'Escocesa de Cuatro Caballos',
      cabecera: 'Escocesa de Cuatro Caballos, 4.d4 · Blancas · peones centrales',
      lado: 'w',
      intro: 'Aquí no esperas: con 4.d4 abres el centro enseguida. Cambias caballos, ocupas el centro con peones y juegas con piezas activas. Es una línea más abierta y viva. ¡Dale a Siguiente!',
      pasos: [
        ABRE_E4,
        ABRE_NF3,
        ABRE_NC3,
        {
          san: 'd4 exd4',
          di: 'En vez de esperar, golpeas el centro con d4. Las negras capturan el peón y tú recuperas la pieza en la jugada siguiente.',
          hacer: [{ marcar: ['d4'], tipo: 'sol' }],
        },
        {
          san: 'Nxd4 Bb4',
          di: 'Tu caballo recupera el peón y queda en el centro. Las negras clavan tu otro caballo con el alfil y tú no pierdes tiempo.',
          hacer: [{ marcar: ['d4'], tipo: 'sol' }, { flecha: ['b4', 'c3'] }],
        },
        {
          san: 'Nxc6 bxc6',
          di: 'Cambias el caballo de d4 por el de c6 y las negras recapturan con el peón de b. Ahora tienen peones doblados en la columna c.',
          hacer: [{ marcar: ['c6', 'c7'], tipo: 'zona' }],
        },
        {
          san: 'Bd3',
          di: 'Tu alfil se instala en d3, donde protege e4 y mira hacia h7. Es una casilla activa que no estorba a tus peones.',
          hacer: [{ marcar: ['d3'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '¿Y si 7…d6?',
              san: 'd6 Bg5 h6 Bh4 Qe7 O-O g5 Bg3 Ng4',
              di: 'Las negras defienden con d6 y tú clavas el caballo con Bg5. Si se lanzan con h6 y g5 juegan una partida más peligrosa para su propio rey.',
            },
          ],
        },
        {
          san: 'd5 exd5',
          di: 'Las negras abren el centro con d5 y tú capturas. Así recuperas el control de las casillas centrales y mantienes la iniciativa.',
          hacer: [{ marcar: ['d5'], tipo: 'x' }],
        },
        {
          san: 'cxd5 O-O',
          di: 'Las negras recapturan y tú enrocas: el rey seguro y la torre lista para la columna e. Antes de atacar, siempre pon a salvo a tu rey.',
          hacer: [{ marcar: ['g1', 'f1'], tipo: 'luz' }],
        },
        {
          san: 'O-O Bg5',
          di: 'Las negras enrocan también. Tu alfil sale a g5 y clava de nuevo el caballo de f6: sus piezas quedan atadas a la defensa del rey.',
          hacer: [{ flecha: ['g5', 'f6'] }],
          variantes: [
            {
              nombre: '¿Y si 10…Be6?',
              san: 'Be6 Nb5 c5 a3 Ba5 b4 cxb4',
              di: 'Las negras desarrollan su alfil y tú saltas a b5 con el caballo. El juego se abre y las dos partes tienen opciones: es una lucha entre iguales.',
            },
          ],
        },
        {
          san: 'c6',
          di: 'Las negras refuerzan su peón de d5 con c6. Su centro es sólido, pero ahora tu caballo de c3 tiene que decidir adónde ir.',
          hacer: [{ marcar: ['c6', 'd5'], tipo: 'zona' }],
          variantes: [
            {
              nombre: '¿Y si 11.Na4?',
              san: 'Na4 Bd6 Re1 Rb8 c4 h6',
              di: 'El caballo salta a a4 y mira la casilla c5. Tras Re1 y c4 atacas el peón de d5 y abres el juego en el centro con mucha actividad.',
            },
          ],
        },
        {
          san: 'Ne2 h6',
          di: 'Llevas el caballo a e2 para ir a d4 o f4. Las negras preguntan a tu alfil con h6: hay que decidir si cambias o te retiras.',
          hacer: [{ marcar: ['e2'], tipo: 'sol' }, { marcar: ['h6'], tipo: 'zona' }],
        },
        {
          san: 'Bh4 Bd6',
          di: 'Mantienes la clavada con Bh4. Las negras llevan su alfil a d6 para soltar el caballo. Partida igualada con juego para las dos partes. ¡Bien!',
          hacer: [{ flecha: ['h4', 'f6'] }, { marcar: ['d6'], tipo: 'luz' }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'i17-viena',
      titulo: 'Viena con f4',
      cabecera: 'Gambito de la Viena · Blancas · peones centrales',
      lado: 'w',
      intro: 'En la Viena sacas solo el caballo de dama y dejas libre el peón de f. Con f4 atacas el centro rival y abres la columna f. Es valiente: las negras contraatacan con d5. Tú buscas piezas activas y ataque al rey. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'e4 e5',
          di: 'Las blancas abren con e4 y las negras responden igual. Hasta aquí todo es normal.',
          hacer: [{ marcar: ['e4', 'e5'], tipo: 'zona' }],
        },
        {
          san: 'Nc3 Nf6',
          di: 'Sacas el caballo de dama y dejas libre el peón de f. Las negras desarrollan su caballo y atacan tu peón de e4.',
          hacer: [{ flecha: ['f6', 'e4'] }],
        },
        {
          san: 'f4 d5',
          di: 'f4 es el avance de la Viena: ataca el centro y abre la columna f para tu torre. Las negras contestan con d5, golpeando e4.',
          hacer: [{ marcar: ['f4'], tipo: 'sol' }, { flecha: ['d5', 'e4'] }],
        },
        {
          san: 'fxe5 Nxe4',
          di: 'Capturas en e5 y las negras toman el peón de e4. Quedan igualadas las capturas, pero el caballo negro está muy adelantado.',
          hacer: [{ marcar: ['e5'], tipo: 'x' }, { marcar: ['e4'], tipo: 'zona' }],
          variantes: [
            {
              nombre: '¿Y si 5.Qf3?',
              san: 'Qf3 Nxc3 bxc3 Be7 d4 O-O Bd3 c5',
              di: 'Con la dama presionas el caballo de e4, pero tras Nxc3 y bxc3 quedas con peones doblados. Las negras también están cómodas.',
            },
          ],
        },
        {
          san: 'Nf3',
          di: 'Desarrollas el caballo de rey y proteges el peón de e5. Es mejor sacar las piezas que lanzar la dama temprano.',
          hacer: [{ marcar: ['f3'], tipo: 'sol' }, { flecha: ['f3', 'e5'] }],
          variantes: [
            {
              nombre: '¿Y si 5…Be7?',
              san: 'Be7 d4 O-O Bd3 f5 exf6 Nxf6 O-O Nc6 Ng5',
              di: 'Las negras preparan el enroque y luego atacan con f5. Tras exf6 Nxf6 y O-O, saltas a g5 con tu caballo y la partida queda pareja.',
            },
            {
              nombre: '¿Y si 5…Bg4?',
              san: 'Bg4 Be2 Bxf3 Bxf3 Nxc3 bxc3 Bc5 d4 Bb6',
              di: 'Es una idea jugable. Pero si tras los cambios las negras juegan Bc5, con d4 y Bb6 tu pareja de alfiles las deja peor.',
            },
          ],
        },
        {
          san: 'Nc6',
          di: 'El caballo negro ataca tu peón de e5. Tienes que defenderlo y a la vez seguir desarrollando.',
          hacer: [{ flecha: ['c6', 'e5'] }],
          variantes: [
            {
              nombre: '¿Y si 6.d3?',
              san: 'd3 Nxc3 bxc3 d4 cxd4 Bb4 Bd2 Bxd2+ Qxd2 Nxd4',
              di: 'd3 echa al caballo de e4, pero tras Nxc3 y bxc3 las negras abren el centro con d4. Las negras quedan cómodas, así que es mejor no tener prisa.',
            },
          ],
        },
        {
          san: 'Be2 Be7',
          di: 'Sacas el alfil a e2 para enrocar pronto. Las negras llevan el suyo a e7 y se preparan para enrocar también.',
          hacer: [{ marcar: ['e2', 'e7'], tipo: 'luz' }],
        },
        {
          san: 'O-O Be6',
          di: 'Enrocas y pones tu rey a salvo. Las negras desarrollan su alfil de dama a e6, cubriendo el centro y d5.',
          hacer: [{ marcar: ['g1', 'f1'], tipo: 'luz' }],
        },
        {
          san: 'Qe1 O-O',
          di: 'La dama va a e1: desde allí puede subir a g3 o h4 y atacar el flanco de rey. Las negras enrocan para poner a salvo su rey.',
          hacer: [{ flecha: ['e1', 'g3'] }],
        },
        {
          san: 'd3 Nc5',
          di: 'Con d3 echas al caballo negro de e4. Lo lleva a c5, desde donde apunta a d3 y b3.',
          hacer: [{ flecha: ['c5', 'd3'] }],
        },
        {
          san: 'Qg3 Bf5',
          di: 'Tu dama sube a g3 y apunta al rey rival. El alfil negro sale a f5 para evitar que te acerques demasiado.',
          hacer: [{ flecha: ['g3', 'g7'] }],
        },
        {
          san: 'h4 Kh8',
          di: 'Con h4 avanzas el peón de torre para atacar. Las negras ponen el rey en h8 para salir de la diagonal. La partida está pareja, pero con juego.',
          hacer: [{ marcar: ['h4'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'explicacion',
      fen: FEN_PLAN,
      modo: 'suelta',
      pasos: [
        { di: 'Tu alfil de g5 clava el caballo de f6: ese caballo no puede irse tranquilo.', hacer: [{ marcar: ['g5', 'f6'], tipo: 'sol' }, { flecha: ['g5', 'f6'] }] },
        { di: 'Tu torre en e1 y tu peón de d4 presionan el centro: el peón de e5 es el blanco.', hacer: [{ limpiar: true }, { marcar: ['e1', 'd4'], tipo: 'luz' }, { flecha: ['d4', 'e5'] }] },
        { di: 'Tienes dos peones en la columna c, pero las negras ya no tienen el alfil que los vigilaba.', hacer: [{ limpiar: true }, { marcar: ['c2', 'c3'], tipo: 'zona' }] },
        { di: 'Plan blanco: Bd2, Bd3 y Nh4 para presionar sin prisa. Tu rey está a salvo en g1.', hacer: [{ limpiar: true }, { flecha: ['f3', 'h4'] }, { marcar: ['g1'], tipo: 'luz' }] },
        { di: 'Plan negro: Ne6 echa al alfil de g5, y luego Rd8 y Nf8 protegen su rey.', hacer: [{ limpiar: true }, { flecha: ['e6', 'g5'] }, { marcar: ['d8', 'f8'], tipo: 'luna' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'i17-e1', tipo: 'mueve', modo: 'ajedrez', fen: FEN_VIENA,
        objetivo: 'llega', pieza: 'f2', destino: 'f4', solucion: ['f2f4'],
        enunciado: 'Estás en la Viena: avanza el peón de f para atacar el centro.',
        explicacion: 'f4 es la idea de la Viena: abre la columna f y ataca e5.',
        pistas: { 'no-cumple-objetivo': 'El peón de la columna f avanza dos casillas.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Las ideas de los Cuatro Caballos',
      ejercicios: [
        {
          id: 'i17-e2', tipo: 'mueve', modo: 'ajedrez', fen: FEN_CUATRO,
          objetivo: 'llega', pieza: 'f1', destino: 'b5', solucion: ['f1b5'],
          enunciado: 'Cuatro Caballos tranquilo: clava el caballo de c6 con tu alfil.',
          explicacion: 'Bb5 presiona al defensor de e5, como en la Española.',
          pistas: { 'no-cumple-objetivo': 'El alfil de f1 sube por su diagonal hasta la casilla b5.' },
        },
        {
          id: 'i17-e3', tipo: 'mueve', modo: 'ajedrez', fen: FEN_CUATRO,
          objetivo: 'llega', pieza: 'd2', destino: 'd4', solucion: ['d2d4'],
          enunciado: 'Escocesa de Cuatro Caballos: abre el centro con tu peón de dama.',
          explicacion: 'd4 golpea el centro de inmediato y abre líneas a tus piezas.',
          pistas: { 'no-cumple-objetivo': 'El peón de dama avanza dos casillas.' },
        },
        {
          id: 'i17-e4', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ESPANOLA,
          objetivo: 'llega', pieza: 'd2', destino: 'd3', solucion: ['d2d3'],
          enunciado: 'Cuatro Caballos con Bb5: asegura e4 y abre paso al alfil de c1.',
          explicacion: 'd3 es una jugada de calma: protege e4 y prepara Bg5.',
          pistas: { 'no-cumple-objetivo': 'El peón de dama avanza una sola casilla.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces los Cuatro Caballos y la Viena! Sabes elegir entre calma, centro abierto y ataque con f4.' },
  ],
};
