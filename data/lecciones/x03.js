// Trampas 3: Trampas de la Escocesa (Gambito Escocés y Escocesa, variante Mieses).
// Trampa 1 (blancas, Gambito Escocés): 1.e4 e5 2.Nf3 Nc6 3.d4 exd4 4.Bc4 Be7 5.c3 dxc3 6.Qd5 d6 7.Qxf7+ Kd7 8.Be6# (amenaza de mate en f7).
// Trampa 2 (blancas, Gambito Escocés): 4.Bc4 Qf6 5.O-O Bc5 6.e5 Qg6 7.Re1 Nge7 8.Nh4 (la dama negra queda atrapada).
// Trampa 3 (blancas, Escocesa): 4.Nxd4 Qh4 5.Nc3 Nf6 6.Nf5 Qh5 7.Be2 Qg6 8.Nh4 (otra dama cazada).
// Trampa 4 (negras, Escocesa, variante Mieses): 4.Nxd4 Nf6 5.Nxc6 bxc6 6.e5 Qe7 7.Qe2 Nd5 8.c4 Ba6 9.cxd5? Bxe2.
// Fuentes PGN (cursos de Eric): árbol "Traps" (traps1-3 y "Common Opening Traps and Blunders 1.e4" de Toth), "Attacking Repertoire for Club Players 1.e4" (Ratsma),
// "Starting Out: The Scotch Game" (Emms) y "Short and Sweet: 1.e4 e5" (Gustafsson). Cada jugada de las líneas principales salió del explorador.
// Comprobado con Stockfish (prof. 16): 6.Qd5 en la trampa 1 amenaza mate (tras 6…d6 es mate en 2, tras 6…Nh6 7.Bxh6 gxh6 8.Qxf7# también); la defensa correcta 6…Nh6 7.Bxh6 O-O deja a las
// blancas algo mejor (+0,5). Trampa 2: tras 5…Bc5 6.e5 las blancas ya están mejor (+2,4) y después de 7.Re1 Nge7 8.Nh4 la dama pierde (+8). Trampa 3: 5…Nf6 6.Nf5 da +3 y 6…Qh5 7.Be2 Qg6 8.Nh4 da +8;
// la defensa 5…Bb4 queda igualada. Trampa 4: 9.cxd5? Bxe2 queda en −6,5; 9.b3 y 9.Qe4 mantienen el equilibrio. Las jugadas 5…Na5 6.Be2 (trampa 1), 9.cxd5 Bxe2 10.Bxe2 Qxe5 (trampa 4) y
// la línea 6…Nh6 7.Bxh6 O-O 8.Bxg7 Kxg7 9.Nxc3 no figuran tal cual en los PGN: se usan porque Stockfish las respalda. Recorte: no se incluyen las trampas del Cuatro Caballos (ninguna ganaba material limpio según Stockfish).
// Los ejercicios con tablero "al espejo" vuelven blancas al bando negro que pone la trampa. Las explicaciones de Capi son originales (CC BY 4.0).

const FEN_ANTES_QD5 = 'r1bqk1nr/ppppbppp/2n5/8/2B1P3/2p2N2/PP3PPP/RNBQK2R w KQkq - 0 6';
const FEN_ANTES_E5 = 'r1b1k1nr/pppp1ppp/2n2q2/2b5/2BpP3/5N2/PPP2PPP/RNBQ1RK1 w kq - 4 6';
const FEN_ANTES_NF5 = 'r1b1kb1r/pppp1ppp/2n2n2/8/3NP2q/2N5/PPP2PPP/R1BQKB1R w KQkq - 3 6';
const FEN_MIESES = 'r3kb1r/p1ppqppp/b1p5/3nP3/2P5/8/PP2QPPP/RNB1KB1R w KQkq - 1 9';

const P = {
  apertura: { san: 'e4 e5 Nf3 Nc6', di: 'Peón de rey, caballo, caballo: así empiezan muchísimas partidas. Los dos bandos sacan piezas al centro y se preparan para pelear por él.' },
  d4: { san: 'd4 exd4', di: 'Las blancas abren el centro con d4. Las negras toman el peón, y ahora las blancas pueden recuperarlo con una pieza o dejarlo de gambito.', hacer: [{ marcar: ['d4'], tipo: 'zona' }] },
};

export default {
  id: 'x03',
  numero: 3,
  titulo: 'Trampas de la Escocesa',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Trampas de la Escocesa',
      texto: 'Cuatro trampas para ganar una dama o dar mate, y cómo no caer en ellas.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'x03-qd5',
      titulo: 'Gambito Escocés: mate en f7',
      cabecera: 'Gambito Escocés · trampa de Qd5 · con blancas · peones centrales',
      lado: 'w',
      final: 'mate',
      intro: 'En el Gambito Escocés ofreces dos peones para dejar una amenaza de mate en f7. La trampa funciona si el rival se come todo y olvida cuidar a su rey. Llevas las blancas: ¡dale a Siguiente!',
      pasos: [
        P.apertura,
        P.d4,
        {
          san: 'Bc4 Be7',
          di: 'Tu alfil apunta a f7, el punto más débil de las negras: solo lo protege el rey. Las negras sacan el alfil a e7 y no se dan cuenta de lo que viene.',
          hacer: [{ flecha: ['c4', 'f7'] }, { marcar: ['f7'], tipo: 'objetivo' }],
        },
        {
          san: 'c3',
          di: 'Ofreces un segundo peón. Si las negras lo comen, quedan con dos peones de más, pero con casi ninguna pieza desarrollada.',
          hacer: [{ marcar: ['c3'], tipo: 'zona' }],
          variantes: [{
            nombre: 'Cómo evitarla: 5…Na5',
            san: 'Na5 Be2 dxc3 Nxc3 d6 O-O',
            di: 'Con ...Na5 las negras echan a tu alfil y se quitan el peligro. Tú retiras el alfil a e2, recuperas el peón con el caballo y tienes un juego cómodo.',
          }],
        },
        {
          san: 'dxc3 Qd5',
          di: '¡La trampa! Tras comer el peón, la dama blanca llega a d5 y, junto al alfil, amenaza Qxf7#: mate en f7. Las negras deben parar el mate con mucho cuidado.',
          hacer: [{ flecha: ['d5', 'f7'] }, { marcar: ['f7'], tipo: 'objetivo' }],
          variantes: [{
            nombre: '¿Y si no cae? 6…Nh6',
            san: 'Nh6 Bxh6 O-O Bxg7 Kxg7 Nxc3',
            di: 'Con ...Nh6 y el enroque las negras evitan el mate. Cuidado: si recapturan 7…gxh6, 8.Qxf7# es mate. Si juegan bien, tú recuperas los peones y quedas algo mejor.',
          }],
        },
        {
          san: 'd6 Qxf7+',
          di: 'Las negras defienden el peón de e5... pero se olvidan de f7. La dama come en f7 con jaque: el rey solo tiene una casilla.',
          hacer: [{ marcar: ['f7'], tipo: 'zona' }],
        },
        {
          san: 'Kd7 Be6#',
          di: 'El rey se va a d7, pero el alfil da mate en e6. La dama de f7 lo protege y la dama negra, en d8, le tapa la huida a su propio rey.',
          hacer: [{ marcar: ['e6'], tipo: 'sol' }, { marcar: ['d7'], tipo: 'x' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x03-e1', tipo: 'mueve', modo: 'ajedrez', fen: 'r1bq2nr/pppkbQpp/2np4/8/2B1P3/2p2N2/PP3PPP/RNB1K2R w KQ - 1 8',
        objetivo: 'mate1', solucion: ['c4e6'],
        enunciado: '¡Aprovecha la trampa! El rey negro quedó acorralado en d7. Dale mate con tu alfil.',
        explicacion: 'Be6#: la dama de f7 protege al alfil y el rey no tiene casillas libres.',
        pistas: { 'no-cumple-objetivo': 'Busca una casilla que el alfil de c4 pueda alcanzar y que dé jaque al rey en d7.' },
      },
    },
    {
      tipo: 'linea',
      id: 'x03-dama-f6',
      titulo: 'Gambito Escocés: la dama atrapada',
      cabecera: 'Gambito Escocés · 4…Qf6 · con blancas · peones centrales',
      lado: 'w',
      intro: 'Algunos sacan la dama muy pronto, a f6, para molestar. Tú no te asustas: la dama es la pieza más valiosa y, si se queda sin casillas, se pierde. Esta trampa la deja sin escape. Llevas las blancas.',
      pasos: [
        P.apertura,
        P.d4,
        {
          san: 'Bc4 Qf6',
          di: 'Tu alfil apunta a f7. Las negras sacan la dama a f6, que ataca a f2 y a d4. Parece atrevida, pero ahí empieza el problema de la dama.',
          hacer: [{ marcar: ['f6'], tipo: 'pista' }, { flecha: ['c4', 'f7'] }],
        },
        {
          san: 'O-O',
          di: 'Enrocas y pones la torre en la columna e: tu rey queda a salvo y tu torre mira al centro. Ahora las negras deben elegir bien su siguiente jugada.',
          hacer: [{ marcar: ['f1', 'g1'], tipo: 'luz' }],
          variantes: [{
            nombre: 'Cómo evitarla: 5…d6',
            san: 'd6 c3 dxc3 Nxc3',
            di: 'Con ...d6 el peón negro protege a la dama y a e5 de futuros empujes. Tú sigues desarrollando con c3 y Nxc3; las blancas tienen mucho juego por los peones dados.',
          }],
        },
        {
          san: 'Bc5 e5',
          di: 'Las negras sacan el alfil a c5 y no ven el peligro: ¡e5! El peón ataca a la dama. Mira dónde puede ir ella, porque ahí empieza el problema.',
          hacer: [{ flecha: ['e5', 'f6'] }, { marcar: ['g6'], tipo: 'pista' }],
          variantes: [{
            nombre: '¿Y si 6…Nxe5?',
            san: 'Nxe5 Nxe5 Qxe5 Re1',
            di: 'Las negras toman el peón con el caballo; tras Nxe5 Qxe5 la torre ataca a la dama. La dama debe huir y las blancas quedan con mucho mejor juego.',
          }],
        },
        {
          san: 'Qg6 Re1',
          di: 'La dama se va a g6, que parece segura, pero desde allí casi no podrá moverse. La torre llega a la columna e y apoya al peón de e5.',
          hacer: [{ flecha: ['e1', 'e5'] }, { marcar: ['g6'], tipo: 'pista' }],
        },
        {
          san: 'Nge7 Nh4',
          di: 'Las negras sacan el caballo a e7 sin ver el peligro. Nh4 ataca a la dama y le quita la casilla g6; las demás casillas las vigilan tus piezas.',
          hacer: [{ flecha: ['h4', 'g6'] }, { marcar: ['h5'], tipo: 'x' }],
        },
        {
          san: 'Qh5 Qxh5',
          di: 'La dama negra cae. Ganas la pieza más valiosa del rival sin dar nada a cambio: lo que sigue es solo técnica.',
          hacer: [{ marcar: ['h5'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x03-e2', tipo: 'mueve', modo: 'ajedrez', fen: 'r1b1k2r/ppppnppp/2n3q1/2b1P3/2Bp4/5N2/PPP2PPP/RNBQR1K1 w kq - 3 8',
        objetivo: 'llega', pieza: 'f3', destino: 'h4', solucion: ['f3h4'],
        enunciado: '¡Aprovecha la trampa! La dama negra está en g6. Atrápala con el caballo de f3.',
        explicacion: 'Nh4 ataca a la dama y todas sus casillas están cubiertas: se pierde.',
        pistas: { 'pieza-no-corresponde': 'Usa el caballo de f3.', 'no-cumple-objetivo': 'El caballo salta a una casilla desde la que ataca a la dama en g6.' },
      },
    },
    {
      tipo: 'linea',
      id: 'x03-escocesa-qh4',
      titulo: 'Escocesa: Nf5 caza a la dama',
      cabecera: 'Escocesa · 4…Qh4 · con blancas · peones centrales',
      lado: 'w',
      intro: 'En la Escocesa, las negras a veces sacan la dama a h4 para atacar tu peón de e4. Si la respuesta es buena, esa dama se queda sin casas. Tu caballo de f5 es el cazador. Llevas las blancas.',
      pasos: [
        P.apertura,
        P.d4,
        {
          san: 'Nxd4 Qh4',
          di: 'Recuperas el peón con el caballo: eso es la Escocesa. Las negras sacan la dama a h4, que ataca el peón de e4. Es un ataque muy tentador y, a la vez, peligroso.',
          hacer: [{ flecha: ['h4', 'e4'] }],
        },
        {
          san: 'Nc3',
          di: 'Nc3 defiende al peón de e4 con una pieza. Las negras tienen que decidir cómo seguir: si sacan mal el caballo, la dama de h4 queda en peligro.',
          hacer: [{ marcar: ['c3'], tipo: 'luz' }],
          variantes: [{
            nombre: 'Cómo evitarla: 5…Bb4',
            san: 'Bb4 Be2 Qxe4 Nb5 Bxc3+ bxc3 Qe5',
            di: 'Con ...Bb4 las negras clavan a tu caballo de c3 y cuidan mejor a la dama. Las blancas tienen que jugar con cuidado, pero la partida queda igualada.',
          }],
        },
        {
          san: 'Nf6 Nf5',
          di: 'Las negras sacan el caballo, que también ataca a e4; parece que todo va bien. ¡Pero Nf5! Tu caballo ataca a la dama, que tiene que huir.',
          hacer: [{ flecha: ['f5', 'h4'] }],
        },
        {
          san: 'Qh5 Be2',
          di: 'La dama se va a h5: no puede comer en e4 porque el caballo de c3 lo protege. Tu alfil sale a e2 y la ataca por la diagonal.',
          hacer: [{ flecha: ['e2', 'h5'] }],
        },
        {
          san: 'Qg6 Nh4',
          di: 'La dama baja a g6 y mira a tu caballo de f5, pero Nh4 la ataca otra vez. Ya no tiene a dónde ir sin perderse.',
          hacer: [{ flecha: ['h4', 'g6'] }],
        },
        {
          san: 'Nxe4 Nxg6',
          di: 'Las negras comen un peón para consolarse. Tu caballo se come a la dama: la pieza más valiosa del rival cae.',
          hacer: [{ marcar: ['g6'], tipo: 'sol' }],
        },
        {
          san: 'Nxc3 bxc3',
          di: 'Las negras toman el caballo de c3 y tú recapturas con el peón. Ganaste la dama a cambio de un caballo y un peón: una ventaja enorme.',
        },
        {
          san: 'hxg6',
          di: 'El peón negro recaptura en g6, y el resto es técnica: tienes una dama y piezas más activas contra un rival sin su dama.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x03-e3', tipo: 'mueve', modo: 'ajedrez', fen: 'r1b1kb1r/pppp1ppp/2n2nq1/5N2/4P3/2N5/PPP1BPPP/R1BQK2R w KQkq - 7 8',
        objetivo: 'llega', pieza: 'f5', destino: 'h4', solucion: ['f5h4'],
        enunciado: '¡Aprovecha la trampa! La dama negra está en g6. Atrápala con tu caballo de f5.',
        explicacion: 'Nh4 ataca a la dama y no tiene casillas seguras: la ganas.',
        pistas: { 'pieza-no-corresponde': 'Usa el caballo de f5.', 'no-cumple-objetivo': 'Salta atrás, a una casilla desde la que mires a la dama en g6.' },
      },
    },
    {
      tipo: 'linea',
      id: 'x03-mieses',
      titulo: 'Escocesa Mieses: …Ba6 clava a la dama',
      cabecera: 'Escocesa · variante Mieses · con negras · peones centrales',
      lado: 'b',
      intro: 'Ahora llevas las negras. En esta línea las blancas parecen poder ganar un caballo con cxd5, pero ...Ba6 les pone una trampa: su dama queda a merced de tu alfil. Sin cebo no hay trampa. ¡Dale a Siguiente!',
      pasos: [
        P.apertura,
        P.d4,
        {
          san: 'Nxd4 Nf6',
          di: 'Las blancas recuperan el peón con el caballo. Tú sacas el caballo de g8 a f6, que ataca al peón de e4. Es la forma más natural de seguir.',
          hacer: [{ flecha: ['f6', 'e4'] }],
        },
        {
          san: 'Nxc6 bxc6',
          di: 'Se cambian los caballos. Recapturas con el peón de b, y así dejas libre la columna b y también la salida del alfil de c8 por a6.',
          hacer: [{ marcar: ['c6', 'b6'], tipo: 'luz' }],
        },
        {
          san: 'e5 Qe7',
          di: 'e5 ataca a tu caballo. Tú sacas la dama a e7: ataca al peón de e5 y deja al caballo que se mueva con tiempo. Se vienen las damas frente a frente.',
          hacer: [{ flecha: ['e7', 'e5'] }],
        },
        {
          san: 'Qe2 Nd5',
          di: 'La dama blanca protege a e5 y a la vez queda frente a tu dama. Tú pones el caballo en d5, una buena casilla en el centro.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'c4 Ba6',
          di: 'c4 ataca a tu caballo. Pero ...Ba6 mira a la dama blanca a través del peón de c4. Mientras c4 no se mueva, no pasa nada; si el peón captura, la dama queda atacada.',
          hacer: [{ flecha: ['a6', 'e2'] }, { marcar: ['c4'], tipo: 'zona' }],
          variantes: [{
            nombre: '¿Y si no cae? 9.b3',
            san: 'b3 f6 g3 fxe5 Bg2 Nf6',
            di: 'Si las blancas no comen y juegan b3 o Qe4, no hay trampa: la partida sigue equilibrada. Ahí empieza la teoría de esta variante.',
          }],
        },
        {
          san: 'cxd5 Bxe2',
          di: 'Las blancas comen el caballo, pero el peón de c4 dejó de tapar al alfil. ¡Bxe2! Tu alfil se come a la dama. Quien comió el caballo perdió la pieza grande.',
          hacer: [{ marcar: ['e2'], tipo: 'sol' }],
        },
        {
          san: 'Bxe2 Qxe5',
          di: 'Las blancas recapturan el alfil y tú ganas el peón de e5. Cambiaste dos piezas menores por la dama y un peón: una ventaja grande para las negras.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x03-e4', tipo: 'mueve', modo: 'ajedrez', fen: 'rnb1kb1r/pp2qppp/8/2p5/3Np3/2P5/P1PPQPPP/R1B1KB1R w KQkq - 0 8',
        objetivo: 'llega', pieza: 'c1', destino: 'a3', solucion: ['c1a3'],
        enunciado: 'Al espejo: juegas con blancas, pero es la trampa de las negras. Saca el alfil por la diagonal de a3.',
        explicacion: 'Ba3 mira a la dama a través del peón de c4: si ese peón captura, la dama cae.',
        pistas: { 'pieza-no-corresponde': 'Usa el alfil de c1.', 'no-cumple-objetivo': 'Sale hacia el flanco de dama, por la diagonal que termina en a3.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: '¿Caes o no caes?',
      ejercicios: [
        {
          id: 'x03-e5', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_QD5,
          objetivo: 'llega', pieza: 'd1', destino: 'd5', solucion: ['d1d5'],
          enunciado: 'Las negras comieron dos peones y descuidaron f7. ¡Lanza tu dama!',
          explicacion: 'Qd5 y el alfil de c4 amenazan Qxf7#: las negras deben defenderse bien.',
          pistas: { 'pieza-no-corresponde': 'Usa la dama.', 'no-cumple-objetivo': 'Mira dónde la dama y el alfil apuntan al mismo punto, f7.' },
        },
        {
          id: 'x03-e6', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_E5,
          objetivo: 'llega', pieza: 'e4', destino: 'e5', solucion: ['e4e5'],
          enunciado: 'La dama negra salió pronto a f6. ¡Atácala con un peón!',
          explicacion: 'e5 ataca a la dama; las casillas de huida que le quedan son pocas.',
          pistas: { 'pieza-no-corresponde': 'Usa el peón de e4.', 'no-cumple-objetivo': 'El peón avanza una casilla y ataca a la dama.' },
        },
        {
          id: 'x03-e7', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_NF5,
          objetivo: 'llega', pieza: 'd4', destino: 'f5', solucion: ['d4f5'],
          enunciado: 'La dama negra de h4 ataca tu peón de e4, que está protegido. ¡Cázala con tu caballo de d4!',
          explicacion: 'Nf5 ataca a la dama: ella pierde tiempo y se queda sin casillas.',
          pistas: { 'pieza-no-corresponde': 'Usa el caballo de d4.', 'no-cumple-objetivo': 'El caballo salta a una casilla desde la que ataca a la dama.' },
        },
        {
          id: 'x03-e8', tipo: 'mueve', modo: 'ajedrez', fen: FEN_MIESES,
          objetivo: 'llega', pieza: 'b2', destino: 'b3', solucion: ['b2b3'],
          enunciado: '¡No caigas! Si comes en d5 con cxd5, pierdes la dama. Defiende tu peón de c4 con un peón.',
          explicacion: 'b3 evita la trampa: sigues sin comer el caballo y la partida está igualada.',
          pistas: { 'pieza-no-corresponde': 'Usa el peón de b2.', 'no-cumple-objetivo': 'El peón de b2 da un paso para proteger a c4.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces cuatro trampas de la Escocesa! Cuida a tu dama y fíjate siempre en f7.' },
  ],
};
