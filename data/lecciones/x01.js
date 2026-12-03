// Trampas 1: Mate del Pastor y del Loco (y dos trampas más de dama y caballo).
// Trampa 1 – Mate del Pastor (pone la trampa: blancas): 1.e4 e5 2.Bc4 Nc6 3.Qh5 Nf6?? 4.Qxf7#. Defensas: 3…g6 y 3…Qe7.
// Trampa 2 – Mate del Loco (pone la trampa: negras): 1.f3 e5 2.g4?? Qh4#.
// Trampa 3 – Trampa Légal (blancas): 1.e4 e5 2.Nf3 d6 3.Bc4 Bg4 4.Nc3 g6 5.Nxe5! Bxd1 6.Bxf7+ Ke7 7.Nd5#.
// Trampa 4 – Trampa de la dama en el Gambito Englund (negras): 1.d4 e5 2.dxe5 Nc6 3.Nf3 Qe7 4.Bf4 Qb4+ 5.Bd2 Qxb2 6.Bc3? Bb4 7.Qd2 Bxc3 8.Qxc3 Qc1#. Defensa: 6.Nc3!
// Fuentes PGN (explorador): "The Checkmate Patterns Manual" (Bartholomew, Mate del Pastor), "700 Opening Traps" (Wall), "Short Games to Memorize" (Psilohead),
// "The Rules of Winning Chess" (Davies) y "Art of Attack in Chess" (Vukovic) para la Trampa Légal; "Ending the Englund Gambit" (IndrekR) y "The Greatest Ever Chess Tricks and Traps" (Lane) para Englund.
// El Mate del Loco es una posición universal de 2 jugadas: se comprobó con Stockfish (mate en 1) y con el validador.
// Stockfish (prof. 18): Qxf7 es mate; Qf3 tras 3…g6 deja la posición igualada (−0,2); 3…Qe7 igualada; en la Légal 5…dxe5 6.Qxg4 deja a las blancas con ventaja clara (+2,2);
// en Englund 4.Qd5 queda +0,7; tras 5.Bd2 Qxb2 las blancas ganan con 6.Nc3 (+2,2), mientras que 6.Bc3? Bb4 deja a las negras muy por encima (−5,6); Qc1# se verificó (mate en 1).
// Los ejercicios al espejo (tú abajo, como si fueras blancas) se marcan en el enunciado. Textos de Capi originales (CC BY 4.0).

export default {
  id: 'x01',
  numero: 1,
  titulo: 'Mate del Pastor y del Loco',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Mate del Pastor y del Loco',
      texto: 'Las trampas más cortas del ajedrez: aprende a ponerlas y, sobre todo, a no caer.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'x01-pastor',
      titulo: 'Mate del Pastor',
      cabecera: 'Trampa · Mate del Pastor · con blancas',
      lado: 'w',
      intro: 'Es la trampa de principiantes: dama y alfil apuntan juntos a f7, el punto más débil de las negras, que solo defiende el rey. Si el rival no ve la amenaza, el mate llega en 4 jugadas.',
      pasos: [
        { san: 'e4 e5', di: 'Un peón al centro y el rival responde igual. Con e4 abres el camino de tu alfil y de tu dama.', hacer: [{ marcar: ['e4'], tipo: 'luz' }] },
        { san: 'Bc4 Nc6', di: 'Tu alfil apunta a f7, el peón que solo protege el rey. Las negras sacan un caballo y no notan la amenaza.', hacer: [{ flecha: ['c4', 'f7'] }, { marcar: ['f7'], tipo: 'objetivo' }] },
        {
          san: 'Qh5',
          di: 'Ahora la dama también apunta a f7: dos piezas contra un punto defendido solo por el rey. Si las negras no hacen nada, la dama toma f7 con mate.',
          hacer: [{ flecha: ['h5', 'f7'] }, { marcar: ['f7'], tipo: 'x' }],
          variantes: [
            { nombre: '¿Y si no cae? 3…g6', san: 'g6 Qf3 Nf6 Ne2 d6', di: 'Con ...g6 atacan tu dama y la obligan a retirarse. Tras Qf3, el caballo de f6 tapa la columna f y f7 queda a salvo: la trampa falló y la partida sigue casi igualada.' },
            { nombre: 'Otra defensa: 3…Qe7', san: 'Qe7 Nc3 Nd4 Qd1 c6 Nf3 Nf6', di: 'La dama negra defiende f7 y el juego sigue normal. Sacar la dama tan pronto te hace perder tiempo: la trampa solo vale si el rival cae.' },
            { nombre: 'Castigo: 3…g6 4.Qf3 Nd4??', san: 'g6 Qf3 Nd4 Qxf7', di: 'Si tras ...g6 y Qf3 el rival juega ...Nd4, ataca tu dama pero se olvida de f7: Qxf7 es mate otra vez. La trampa se repite.' },
          ],
        },
        { san: 'Nf6 Qxf7', di: 'Las negras sacan el caballo y atacan tu dama... pero no defienden f7. La dama toma f7 con mate: protegida por el alfil, el rey no puede capturarla. ¡Mate del Pastor!', hacer: [{ marcar: ['f7'], tipo: 'x' }] },
      ],
      final: 'mate',
    },
    {
      tipo: 'linea',
      id: 'x01-loco',
      titulo: 'Mate del Loco',
      cabecera: 'Trampa · Mate del Loco · con negras',
      lado: 'b',
      intro: 'Es el mate más corto posible: dos jugadas. Las blancas abren la diagonal de su propio rey sin darse cuenta, y la dama negra da mate al instante. Aquí tú pones la trampa con las negras.',
      pasos: [
        {
          san: 'f3 e5',
          di: 'Las blancas mueven el peón de f y debilitan su rey: la diagonal e1-h4 queda abierta. Tú abres la diagonal de tu dama con ...e5.',
          hacer: [{ marcar: ['f3'], tipo: 'x' }, { flecha: ['d8', 'h4'] }],
          variantes: [
            { nombre: '¿Y si no cae? 2.e4', san: 'e4 Nf6 Nc3 Bc5', di: 'Con 2.e4 las blancas toman el centro y no hay mate. Evitarlo es fácil: no mover los peones de f y g demasiado pronto y, sobre todo, no jugar g4.' },
          ],
        },
        { san: 'g4 Qh4', di: 'g4 era el error: el peón se va de g2 y ya no puede tapar en g3. La dama negra baja a h4 con jaque; el rey no puede huir ni nadie se interpone. ¡Mate del Loco!', hacer: [{ flecha: ['h4', 'e1'] }, { marcar: ['e1'], tipo: 'x' }] },
      ],
      final: 'mate',
    },
    {
      tipo: 'linea',
      id: 'x01-legal',
      titulo: 'Trampa Légal',
      cabecera: 'Trampa · Légal · con blancas',
      lado: 'w',
      intro: 'Un clásico: ofreces tu dama como cebo. Si las negras la toman, un alfil y dos caballos dan mate. Funciona si el rival clava tu caballo y se deja llevar por la codicia.',
      pasos: [
        { san: 'e4 e5', di: 'Un peón al centro y las negras responden igual. Es la base de las aperturas abiertas.', hacer: [{ marcar: ['e4', 'e5'], tipo: 'luz' }] },
        { san: 'Nf3 d6', di: 'Tu caballo ataca e5. Las negras lo defienden con ...d6, una jugada sólida pero algo pasiva: la defensa Philidor.', hacer: [{ flecha: ['f3', 'e5'] }] },
        { san: 'Bc4 Bg4', di: 'Tu alfil mira f7. El alfil negro sale a g4 y clava tu caballo contra la dama: si el caballo se mueve, el alfil toma la dama.', hacer: [{ flecha: ['g4', 'd1'] }, { marcar: ['f3'], tipo: 'pista' }] },
        { san: 'Nc3 g6', di: 'Desarrollas otra pieza. Las negras, sin ver el peligro, juegan ...g6. Es el error: ahora puedes sacrificar la dama.', hacer: [{ marcar: ['g6'], tipo: 'x' }] },
        {
          san: 'Nxe5',
          di: '¡El sacrificio! Tu caballo toma e5 y deja la dama colgada. Si las negras toman la dama están perdidas; lo correcto es recuperar el caballo con el peón.',
          hacer: [{ marcar: ['e5'], tipo: 'x' }, { marcar: ['d1'], tipo: 'pista' }],
          variantes: [
            { nombre: '¿Y si no cae? 5…dxe5', san: 'dxe5 Qxg4', di: 'Con 5...dxe5 tu dama toma el alfil de g4: te quedas con un peón más y mejor posición (Stockfish: +2,2). El cebo es la dama: quien la toma, pierde.' },
          ],
        },
        { san: 'Bxd1 Bxf7', di: 'Las negras toman la dama por avaricia. Tu alfil toma f7 con jaque: el rey solo tiene una casilla, la de e7.', hacer: [{ marcar: ['f7'], tipo: 'x' }, { marcar: ['e7'], tipo: 'pista' }] },
        { san: 'Ke7 Nd5', di: 'El rey va a e7 y tu caballo salta a d5 con mate: está cubierto por el alfil de f7 y por el caballo de e5, y el rey no tiene ninguna casilla. ¡Mate Légal!', hacer: [{ marcar: ['d5'], tipo: 'sol' }, { marcar: ['e7'], tipo: 'x' }] },
      ],
      final: 'mate',
    },
    {
      tipo: 'linea',
      id: 'x01-englund',
      titulo: 'Trampa de la dama en Englund',
      cabecera: 'Trampa · Gambito Englund · con negras',
      lado: 'b',
      intro: 'Si las blancas no responden con cuidado al Gambito Englund, tu dama puede devorar un peón y dar mate en c1. Es una trampa muy conocida: aprende a ponerla y la respuesta correcta.',
      pasos: [
        { san: 'd4 e5', di: 'Atacas el peón de d4 con ...e5 y ofreces un peón: eso es un gambito. Si las blancas lo toman, empieza la trampa.', hacer: [{ marcar: ['e5'], tipo: 'sol' }] },
        { san: 'dxe5 Nc6', di: 'Las blancas toman el peón de e5 y tu caballo lo ataca. Estás un peón abajo, pero con mucho juego.', hacer: [{ flecha: ['c6', 'e5'] }] },
        {
          san: 'Nf3 Qe7',
          di: 'Las blancas defienden e5 con el caballo y tu dama sale a e7 para atacarlo otra vez. Si ahora sacan el alfil a f4, la trampa está lista.',
          hacer: [{ flecha: ['e7', 'e5'] }],
          variantes: [
            { nombre: '¿Y si no cae? 4.Qd5', san: 'Qd5 f6 exf6 Nxf6 Qb3 d5 Bf4 Bd7', di: 'La dama blanca defiende e5 y evita la trampa. Tienes juego por el peón, pero las blancas están algo mejor (Stockfish: +0,7).' },
          ],
        },
        {
          san: 'Bf4 Qb4',
          di: 'Bf4 protege e5, pero tu dama da jaque en b4 y también ataca ese alfil. Las blancas deben tapar el jaque y salvar el alfil a la vez.',
          hacer: [{ flecha: ['b4', 'e1'] }, { marcar: ['b2'], tipo: 'objetivo' }],
          variantes: [
            { nombre: 'Si 5.Nbd2? Qxf4', san: 'Nbd2 Qxf4', di: 'Tapar con el caballo deja el alfil de f4 sin protección: tu dama lo captura y las blancas pierden una pieza. Por eso la jugada buena es Bd2.' },
          ],
        },
        {
          san: 'Bd2 Qxb2',
          di: 'Bd2 tapa el jaque y salva el alfil, pero deja b2 sin defensa. Tu dama toma el peón y ataca la torre de a1 y el caballo de b1.',
          hacer: [{ marcar: ['b2'], tipo: 'x' }, { flecha: ['b2', 'a1'] }],
          variantes: [
            { nombre: '¿Y si no cae? 6.Nc3', san: 'Nc3 Bb4 Rb1 Qa3 Rb3 Qa5 e4', di: 'Con 6.Nc3 el caballo ocupa c3 y el alfil de d2 lo respalda: las blancas ganan (Stockfish: +2,2). La trampa solo funciona si juegan 6.Bc3.' },
          ],
        },
        { san: 'Bc3 Bb4', di: 'Bc3 parece natural: ataca tu dama. Pero ...Bb4 clava ese alfil contra el rey y las negras ya ganan con claridad.', hacer: [{ flecha: ['b4', 'c3'] }] },
        { san: 'Qd2 Bxc3', di: 'Qd2 protege el alfil, pero tú lo tomas: la dama blanca queda clavada contra su rey y tiene que recapturar.', hacer: [{ marcar: ['c3'], tipo: 'x' }] },
        { san: 'Qxc3 Qc1', di: 'Tras Qxc3, ...Qc1 da jaque en la primera fila. El rey no tiene casillas y el peón de c2 tapa a la dama blanca: no puede capturar. ¡Mate!', hacer: [{ marcar: ['c1'], tipo: 'sol' }, { flecha: ['c1', 'e1'] }] },
      ],
      final: 'mate',
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x01-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4',
        objetivo: 'mate1', solucion: ['h5f7'],
        enunciado: '¡Aprovecha la trampa! Las negras no defendieron f7: da mate en una jugada.',
        explicacion: 'La dama toma f7 con apoyo del alfil de c4: el rey no puede capturarla ni escapar.',
        pistas: { 'no-cumple-objetivo': 'La dama y el alfil apuntan al mismo peón, el que solo protege el rey.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x01-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rnbqkbnr/ppppp2p/5p2/6p1/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
        objetivo: 'mate1', solucion: ['d1h5'],
        enunciado: '¡Aprovecha la trampa, al espejo (tú abajo)! El rival abrió la diagonal de su rey: da mate.',
        explicacion: 'La dama sube por la diagonal abierta hasta h5 y da jaque: el rey no tiene escape. ¡Mate del Loco!',
        pistas: { 'no-cumple-objetivo': 'La dama puede recorrer toda la diagonal que dejaron abierta los peones del rival.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x01-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rn1q1bnr/ppp1kB1p/3p2p1/4N3/4P3/2N5/PPPP1PPP/R1BbK2R w KQ - 1 7',
        objetivo: 'mate1', solucion: ['c3d5'],
        enunciado: '¡Aprovecha la trampa! Las negras tomaron tu dama y su rey huyó a e7: da mate en una jugada.',
        explicacion: 'El caballo salta a d5 y da mate: el alfil de f7 y el caballo de e5 cubren todas las casillas del rey.',
        pistas: { 'no-cumple-objetivo': 'Es un salto de caballo: va a una casilla del centro que ataca el rey.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x01-e4', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rn2kb1r/pQp1pppp/2q2n2/8/4p3/2N5/PPPP1PPP/R1B1K1NR w KQkq - 0 8',
        objetivo: 'mate1', solucion: ['b7c8'],
        enunciado: '¡Aprovecha la trampa, al espejo (tú abajo)! Tu dama ya se comió el peón de b7: da mate.',
        explicacion: 'La dama llega a c8 con jaque: el caballo de b8 tapa a la torre y el rey no tiene casillas.',
        pistas: { 'no-cumple-objetivo': 'La dama puede dar jaque por la última fila del rival.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: '¿Caes o no caes?',
      ejercicios: [
        {
          id: 'x01-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1b1kbnr/pppp1ppp/2n5/4P3/8/5N2/PqPBPPPP/RN1QKB1R w KQkq - 0 6',
          objetivo: 'llega', pieza: 'b1', destino: 'c3', solucion: ['b1c3'],
          enunciado: 'Englund: la dama rival se comió tu peón de b2. Evita la trampa: no juegues Bc3 y saca otra pieza.',
          explicacion: 'Nc3 es lo correcto: las blancas siguen mejor. Bc3 caería en la clavada de ...Bb4.',
          pistas: { 'pieza-no-corresponde': 'Usa el caballo de la dama, el de b1.', 'no-cumple-objetivo': 'El caballo salta hacia el centro, junto al peón de c2.' },
        },
        {
          id: 'x01-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: 'rnbqkbnr/pppp1ppp/8/4p3/8/5P2/PPPPP1PP/RNBQKBNR w KQkq - 0 2',
          objetivo: 'llega', pieza: 'e2', destino: 'e4', solucion: ['e2e4'],
          enunciado: 'Cuidado con el Mate del Loco: el rival juega ...e5. Toma el centro con el peón de rey y no juegues g4.',
          explicacion: 'e4 toma el centro y no regala el mate más corto del ajedrez. Nunca juegues g4 aquí.',
          pistas: { 'pieza-no-corresponde': 'Usa el peón de la columna e, el que está delante del rey.', 'no-cumple-objetivo': 'El peón de rey avanza dos casillas.' },
        },
        {
          id: 'x01-e7', tipo: 'mueve', modo: 'ajedrez',
          fen: 'rnb1k1nr/pppp1ppp/8/2b1p3/4P2q/2N5/PPPP1PPP/R1BQKBNR w KQkq - 3 3',
          objetivo: 'llega', pieza: 'g2', destino: 'g3', solucion: ['g2g3'],
          enunciado: 'Pastor al espejo (tú abajo): la dama rival amenaza f2. Ataca su dama con un peón.',
          explicacion: 'g3 ataca la dama y tapa el camino a f2: así se castiga un ataque demasiado temprano.',
          pistas: { 'pieza-no-corresponde': 'Usa el peón de la columna g.', 'no-cumple-objetivo': 'El peón avanza una casilla y ataca a la dama.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes poner estas trampas y, mejor aún, no caer en ellas!' },
  ],
};
