// Apertura avanzada 11: Ruy López, Breyer y Chigorin (con negras, peones centrales). Sistema cerrado 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Be7 6.Re1 b5 7.Bb3 d6 8.c3 O-O 9.h3
// y dos formas de seguir: 9…Nb8 (Breyer: el caballo vuelve a casa para ir a d7) y 9…Na5 (Chigorin: el caballo ataca al alfil de b3). El niño lleva las negras (lado 'b').
// Cuatro líneas: Breyer principal (12…Re8, hasta 17…Nf8), Breyer con 12…c5 (hasta 16…Rfb8), Chigorin principal (hasta 17…Qb7) y Chigorin con 12…Nc6 y 13.dxc5 (hasta 18…fxe6).
// Fuentes PGN de Eric (solo jugadas; los textos de Capi son originales). Cada jugada de las líneas y de las variantes aparece en estos cursos:
//   - 'GermanMC - Ruy Lopez - Masterclass Edition' (Breyer 1 a 4: 12…c5 13.d5 c4 14.Nf1 Qc7 15.Ng3 g6 16.Bh6 Rfb8 17.Qd2 y 12…Re8 … 17.Bg5 Nf8 18.Qd2; Chigorin 2 y 4 a 7).
//   - 'John Emms - Easy Guide to the Ruy Lopez' (Breyer 15.a4 c5 16.d5 c4 17.Bg5 h6 18.Be3 Nc5 19.Qd2 h5 20.Bg5 Be7; 12…c5 13.b3 Re8 14.d5 g6; Chigorin 13…Bd7, 17…Qb7, 12…Nc6 13.dxc5 y 17.Nf5).
//   - 'Neil McDonald - The Ruy Lopez Move by Move' (Breyer 15.a4 Bg7 16.Bd3 c6 17.Bg5 h6 18.Bd2 Qc7 19.Qc2 Rad8 20.b4 Nf8; Chigorin 12…Nc6 13.dxc5 dxc5 14.Nf1 Be6 15.Ne3 Rad8 16.Qe2 c4 17.Ng5 h6 18.Nxe6 fxe6).
//   - 'Roiz - Complete Spanish Repertoire for Black - The Breyer System' (capítulos 10 a 12: 15.b3 a5, 15.a4 Bg7 16.Bd3 exd4 y 15.Bg5 h6 16.Bd2 Bg7 17.a4 Nb6 18.b3 bxa4 19.bxa4 Nc4).
//   - 'ChessForLife - The Ruy Lopez Rebooted' (12…c5 13.d5 c4 14.b3 cxb3 15.axb3 Qc7 16.Bb2 a5 17.b4 axb4 18.Rxa8 Rxa8 19.cxb4 Nb6 y 16…Rfb8 17.Ra2 Bf8 18.Bd3 Nc5).
//   - 'Bojkov - Understand the Ruy Lopez' (Chigorin 17…Rac8 18.Bd3 Qb8 19.Qe2 Nb4 20.Bb1 y 12…Nc6 13.dxc5 … 17.Nf5 Rfe8 18.Nxe7 Nxe7 19.Ng5 Bc8 20.a4 h6),
//     'John Shaw - Starting Out: The Ruy Lopez' (Chigorin 13…Bd7 14.Nf1) y 'Timothy Taylor - Slay the Spanish!' (12…Nc6 13.dxc5 dxc5 14.Nf1 Be6 15.Ne3 Rad8 16.Qe2 g6 17.Ng5 Bc8 18.a4 c4).
// Ajuste frente al encargo: en los PGN la jugada 17 negra del Chigorin principal es 17…Qb7 (la dama a b7), no 17…Qb8; 17…Rac8 18.Bd3 Qb8 aparece como variante.
// Stockfish (prof. 20): los finales de las cuatro líneas quedan entre 0,0 y +0,6 (equilibrados). Variantes: entre -0,2 y +0,7, salvo 17…h6 del Breyer (+0,8) y 13.d5 Nd8 de la Chigorin (+1,0),
// donde las blancas quedan algo más cómodas (los textos lo dicen). Ajustes por Stockfish: en 12…c5 13.b3 los PGN traen 13…Re8 (+1,2 para las blancas); la variante usa 13…exd4 (+0,1, solo respaldo Stockfish);
// y 16…g6 del Chigorin 12…Nc6 se corta en 18…c4 (la continuación de los PGN deja un peón colgado en c4: +2,0). Los textos no prometen más que eso. Los ejercicios están al espejo (colores volteados, el niño mueve las blancas por la regla del proyecto): son las jugadas negras de las líneas vistas desde el otro lado.

const BREYER_ESTRUCTURA = 'r2qr1k1/1bpn1pbp/p2p1np1/1p2p3/P2PP3/2PB1NNP/1P3PP1/R1BQR1K1 b - - 2 16';
const CHIGORIN_ESTRUCTURA = 'r4rk1/2qbbppp/2np1n2/1p2p3/p2PP3/4BN1P/PPBN1PP1/R2QR1K1 w - - 2 17';
// Posiciones al espejo (turno de las "blancas" = el niño), en el orden en que aparecen en las líneas.
const ESPEJO_TRAS_H3 = 'rnbqr1k1/pp1p1pp1/1bp2n1p/4p3/1P2P3/P1NP1N2/2P1BPPP/R1BQ1RK1 w - - 0 9'; // 9.h3: Nb8 (aquí Nc3-b1) o Na5 (aquí Nc3-a4)
const ESPEJO_ANTES_BB7 = 'r1bqr1k1/pp1n1pp1/1bp2n1p/3pp3/1P2P3/P2P1N2/2PNBPPP/R1BQ1RK1 w - - 2 11'; // 11.Nbd2: Bb7 (aquí Bc1-b2)
const ESPEJO_ANTES_RE8 = 'r1bqr1k1/ppbn1pp1/2p2n1p/3pp3/1P2P3/P2P1N2/1BPNBPPP/R2Q1RK1 w - - 4 12'; // 12.Bc2: Re8 (aquí Rf1-e1)
const ESPEJO_ANTES_BF8 = 'r1bqrnk1/ppb2pp1/2p2n1p/3pp3/1P2P3/P2P1N2/1BPNBPPP/R2QR1K1 w - - 6 13'; // 13.Nf1: Bf8 (aquí Be2-f1)
const ESPEJO_ANTES_C5 = 'rnbqr1k1/ppbp1pp1/2p2n1p/4p3/NP2P3/P2P1N2/2P1BPPP/R1BQ1RK1 w - - 2 10'; // 10.Bc2: c5 (aquí c2-c4)
const ESPEJO_ANTES_QC7 = 'rnbqr1k1/ppb2pp1/2p2n1p/3pp3/NPP1P3/P2P1N2/4BPPP/R1BQ1RK1 w - - 0 11'; // 11.d4: Qc7 (aquí Qd1-c2)
const ESPEJO_ANTES_CXD4 = 'r1bqr1k1/ppbn1pp1/2p2n1p/3pp3/NPP1P3/P2P1N2/2Q1BPPP/R1B2RK1 w - - 2 12'; // 12.Nbd2: cxd4 (aquí c4xd5)
const ESPEJO_ANTES_A4 = 'r2qr1k1/ppb2pp1/1n2bn1p/3pp3/PP2P3/2NP1N2/2Q1BPPP/R1B2RK1 w - - 1 15'; // 15.Be3: a4 (aquí a4-a5)

// Los 8 primeros pasos son iguales en las cuatro líneas (DRY): el sistema cerrado hasta 8.c3 O-O.
const SISTEMA = [
  { san: 'e4 e5', di: 'Las blancas abren con e4 y tú contestas e5. Empieza una de las aperturas más clásicas: la Ruy López.', hacer: [{ marcar: ['e4', 'e5'], tipo: 'zona' }] },
  { san: 'Nf3 Nc6', di: 'El caballo blanco ataca e5 y tu caballo de c6 lo defiende. Cada bando saca una pieza hacia el centro.', hacer: [{ flecha: ['f3', 'e5'] }, { flecha: ['c6', 'e5'] }] },
  { san: 'Bb5 a6', di: 'El alfil blanco presiona al caballo que defiende e5. Con a6 le preguntas qué quiere: ¿cambiar o retirarse?', hacer: [{ flecha: ['b5', 'c6'] }] },
  { san: 'Ba4 Nf6', di: 'El alfil se retira a a4 y tú sacas el caballo a f6, que ataca el peón de e4.', hacer: [{ flecha: ['f6', 'e4'] }] },
  { san: 'O-O Be7', di: 'Las blancas enrocan. Tú sacas el alfil a e7 para enrocar enseguida y de paso proteger el caballo de f6.', hacer: [{ marcar: ['e7'], tipo: 'sol' }] },
  { san: 'Re1 b5', di: 'La torre blanca protege e4. Con b5 echas al alfil de a4 y ganas espacio en el flanco de dama.', hacer: [{ flecha: ['b5', 'a4'] }] },
  { san: 'Bb3 d6', di: 'El alfil se coloca en b3, mirando a f7. Con d6 apoyas el peón de e5 y abres el camino de tu alfil de c8.', hacer: [{ marcar: ['d6'], tipo: 'sol' }] },
  { san: 'c3 O-O', di: 'c3 prepara el empuje d4. Tú enrocas y pones el rey a salvo: ya estás listo para elegir tu plan.', hacer: [{ marcar: ['g8'], tipo: 'luz' }] },
];

// Los tres primeros pasos de las dos líneas Breyer son iguales (DRY).
const BREYER = [
  { san: 'h3 Nb8', di: 'h3 evita ...Bg4. Tu jugada es la Breyer: el caballo vuelve a b8, parece retroceder, pero va a d7 para defender e5 sin estorbar a tus peones.', hacer: [{ flecha: ['c6', 'b8'] }, { flecha: ['b8', 'd7'] }] },
  { san: 'd4 Nbd7', di: 'Las blancas toman el centro con d4. Tu caballo llega a d7: defiende e5 y deja libre el peón de c para romper el centro cuando quieras.', hacer: [{ marcar: ['d7'], tipo: 'sol' }] },
  { san: 'Nbd2 Bb7', di: 'El caballo blanco sale a d2. Tu alfil va a b7, la diagonal larga que apunta a e4: la pieza más activa de tu campo.', hacer: [{ flecha: ['b7', 'e4'] }, { marcar: ['b7'], tipo: 'sol' }] },
];

// Los tres primeros pasos de las dos líneas Chigorin son iguales (DRY).
const CHIGORIN = [
  { san: 'h3 Na5', di: 'Ahora el caballo salta a a5 y ataca al alfil de b3. Deja libre tu peón de c: lo vas a usar enseguida para pelear por el centro.', hacer: [{ flecha: ['c6', 'a5'] }, { flecha: ['a5', 'b3'] }] },
  { san: 'Bc2 c5', di: 'El alfil se retira a c2. Tu peón salta a c5 y le pone presión al centro. Tu caballo de a5 quedó fuera del juego, pero volverá.', hacer: [{ marcar: ['c5'], tipo: 'sol' }] },
  { san: 'd4 Qc7', di: 'Las blancas ocupan el centro. Tu dama sale a c7: apoya el peón de c5, defiende e5 y mira a la columna c. Nadie quiere soltar la tensión.', hacer: [{ marcar: ['c7'], tipo: 'sol' }, { flecha: ['c7', 'c5'] }] },
];

export default {
  id: 'v11',
  numero: 11,
  titulo: 'Ruy López: Breyer y Chigorin',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Ruy López: Breyer y Chigorin',
      texto: 'Dos formas de defender la Ruy López cerrada: la Breyer, con el caballo que retrocede, y la Chigorin, con el caballo que sale al borde.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'v11-breyer',
      titulo: 'Breyer: 12…Re8',
      cabecera: 'Ruy López cerrada, Variante Breyer · Negras · peones centrales',
      lado: 'b',
      intro: 'La Breyer es la defensa más serena: tus piezas se ponen detrás de los peones y esperas. El caballo vuelve a b8, el alfil se retira a f8 y más tarde aparece ...g6 y ...Bg7.',
      pasos: [
        ...SISTEMA,
        ...BREYER,
        { san: 'Bc2 Re8', di: 'El alfil blanco apoya a e4 desde c2. Tu torre va a e8: refuerza el peón de e5 y libera la casilla f8 para tu alfil.', hacer: [{ marcar: ['e8'], tipo: 'sol' }] },
        { san: 'Nf1 Bf8', di: 'El caballo blanco va hacia g3 o e3. Tu alfil se retira a f8: defiende d6 y prepara ...g6. Todas tus piezas están detrás de los peones.', hacer: [{ marcar: ['f8'], tipo: 'sol' }, { flecha: ['f1', 'g3'] }] },
        {
          san: 'Ng3 g6',
          di: 'El caballo llega a g3. Con g6 preparas ...Bg7 y le quitas la casilla f5 a las piezas blancas. Ahora las blancas deciden su plan.',
          hacer: [{ marcar: ['g6'], tipo: 'luz' }],
          variantes: [
            { nombre: '15.Bg5: clavar el caballo', san: 'Bg5 h6 Bd2 Bg7 a4 Nb6 b3 bxa4 bxa4 Nc4', di: 'Bg5 clava el caballo de f6. Tú preguntas con ...h6; tras Bd2 pones el alfil en g7 y el caballo salta a c4. Posición equilibrada.' },
            { nombre: '15.b3: apoyar el flanco', san: 'b3 a5 a4 b4 cxb4 axb4 Bb2 Bh6', di: 'Las blancas preparan a4. Tú contestas con ...a5 y ...b4 para abrir el flanco de dama, y el alfil sale a h6. Stockfish: equilibrio.' },
          ],
        },
        {
          san: 'a4',
          di: 'a4 pone presión sobre tu peón de b5. Tienes dos buenas ideas: seguir con la torre y el alfil, o romper el centro con ...c5.',
          hacer: [{ flecha: ['a4', 'b5'] }],
          variantes: [
            { nombre: '15…c5: romper en el centro', san: 'c5 d5 c4 Bg5 h6 Be3 Nc5 Qd2 h5 Bg5 Be7', di: 'Con ...c5 y ...c4 ganas espacio y le quitas la casilla d3 al alfil blanco. Tras ...h5 y ...Be7 el juego es de maniobras y casi igualado.' },
          ],
        },
        {
          san: 'Bg7 Bd3',
          di: 'Tu alfil de g7 apunta al centro. El alfil blanco va a d3 y mira a tu peón de b5. Ahora tienes que decidir cómo responder en el centro.',
          hacer: [{ marcar: ['g7'], tipo: 'sol' }, { flecha: ['d3', 'b5'] }],
          variantes: [
            { nombre: '16…exd4: abrir el centro', san: 'exd4 cxd4 c5 axb5 axb5 Rxa8 Bxa8 dxc5 Nxc5 Bxb5 Rf8', di: 'Abres el centro con ...exd4 y ...c5. Las blancas ganan el peón de b5, pero tus piezas se activan y Stockfish lo ve casi igualado.' },
          ],
        },
        {
          san: 'c6 Bg5',
          di: 'Con ...c6 apoyas d5 y te preparas para el centro. Bg5 clava el caballo de f6 sobre la dama: tienes que elegir cómo moverte.',
          hacer: [{ marcar: ['c6'], tipo: 'sol' }, { flecha: ['g5', 'f6'] }],
          variantes: [
            { nombre: '17…h6: preguntar al alfil', san: 'h6 Bd2 Qc7 Qc2 Rad8 b4 Nf8', di: 'Con ...h6 haces que el alfil decida. Si se retira, sacas la dama a c7 y la torre a d8, y el caballo va a f8. Las blancas quedan algo más cómodas.' },
          ],
        },
        { san: 'Nf8 Qd2', di: 'Nf8 libera la casilla d7 y prepara ...Ne6 para presionar el centro. La posición queda cerrada y rica: ahora vienen las maniobras.', hacer: [{ marcar: ['f8'], tipo: 'sol' }, { flecha: ['f8', 'e6'] }] },
      ],
    },
    {
      tipo: 'linea',
      id: 'v11-breyer-c5',
      titulo: 'Breyer: 12…c5',
      cabecera: 'Ruy López cerrada, Breyer con 12…c5 · Negras · peones centrales',
      lado: 'b',
      intro: 'Ahora no esperas: con ...c5 atacas el centro blanco enseguida. Es una forma más activa de jugar la Breyer. Las blancas cierran el centro con d5 y tú te lanzas con ...c4.',
      pasos: [
        ...SISTEMA,
        ...BREYER,
        {
          san: 'Bc2 c5',
          di: 'Esta vez tu peón de c salta al centro. Si el centro se cierra, tendrás espacio; si se abre, tus piezas estarán listas.',
          hacer: [{ marcar: ['c5'], tipo: 'sol' }, { flecha: ['c5', 'd4'] }],
          variantes: [
            { nombre: '13.b3: apoyar antes de d5', san: 'b3 exd4 cxd4 cxd4 Bb2 Re8 Bxd4 Nc5', di: 'Las blancas preparan el flanco con b3. En vez de ...Re8, tomas en d4: abres el centro antes de que se cierre. Stockfish: igualado.' },
          ],
        },
        {
          san: 'd5 c4',
          di: 'd5 cierra el centro y gana espacio, pero tú contestas ...c4: ataca d3 y b3 y amenaza abrir el flanco de dama. Es el plan de la variante.',
          hacer: [{ marcar: ['c4'], tipo: 'sol' }, { marcar: ['d3', 'b3'], tipo: 'zona' }],
          variantes: [
            { nombre: '14.b3: romper la cadena', san: 'b3 cxb3 axb3 Qc7 Bb2 a5 b4 axb4 Rxa8 Rxa8 cxb4 Nb6', di: 'b3 abre el flanco. Tú tomas, sacas la dama a c7 y luego cambias torres. Con el caballo en b6 las blancas están algo mejor, pero tu posición es firme.' },
            { nombre: '14.b3 con 16…Rfb8', san: 'b3 cxb3 axb3 Qc7 Bb2 Rfb8 Ra2 Bf8 Bd3 Nc5', di: 'Otra manera: pones la torre en b8 y el alfil en f8. El caballo llega a c5 y tus piezas quedan bien colocadas.' },
          ],
        },
        { san: 'Nf1 Qc7', di: 'El caballo blanco va a f1 camino de g3. Tu dama sale a c7: apoya e5 y vigila el flanco de dama y la casilla c4.', hacer: [{ marcar: ['c7'], tipo: 'sol' }] },
        { san: 'Ng3 g6', di: 'El caballo ocupa g3. Con ...g6 vigilas las casillas f5 y h5 y preparas el alfil en g7 o f8. Ahora las blancas lanzan su alfil a h6.', hacer: [{ marcar: ['g6'], tipo: 'luz' }] },
        { san: 'Bh6 Rfb8', di: 'Bh6 ataca tu torre de f8. La torre se va a b8, donde apoya el flanco de dama. La Breyer es así: cada pieza se coloca para el plan largo.', hacer: [{ flecha: ['h6', 'f8'] }, { marcar: ['b8'], tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'explicacion',
      fen: BREYER_ESTRUCTURA,
      modo: 'suelta',
      pasos: [
        { di: 'Tus piezas están detrás de los peones: sólida y elástica.', hacer: [{ marcar: ['e5', 'd6'], tipo: 'sol' }] },
        { di: 'Tu alfil de b7 mira a e4; el alfil de g7 apunta al centro.', hacer: [{ limpiar: true }, { flecha: ['b7', 'e4'] }, { marcar: ['g7'], tipo: 'sol' }] },
        { di: 'El peón de e5 es tu ancla: torre y caballo lo defienden.', hacer: [{ limpiar: true }, { marcar: ['e5'], tipo: 'pista' }, { flecha: ['e8', 'e5'] }] },
        { di: 'Tu plan: el caballo por f8 hacia e6, y ...c6 o ...c5 a tiempo.', hacer: [{ limpiar: true }, { flecha: ['d7', 'f8'] }, { flecha: ['f8', 'e6'] }] },
        { di: 'Si el centro se cierra con d5, ataca por el flanco de dama.', hacer: [{ limpiar: true }, { marcar: ['d4', 'e4'], tipo: 'zona' }, { marcar: ['c5'], tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'linea',
      id: 'v11-chigorin',
      titulo: 'Chigorin: 12…cxd4 y 15…a4',
      cabecera: 'Ruy López cerrada, Variante Chigorin · Negras · peones centrales',
      lado: 'b',
      intro: 'La Chigorin es la respuesta combativa. El caballo salta a a5 para atacar al alfil de b3, y tú peleas por el centro con ...c5 y ...Qc7. Luego empujas con ...a5 y ...a4.',
      pasos: [
        ...SISTEMA,
        ...CHIGORIN,
        { san: 'Nbd2 cxd4', di: 'El caballo blanco sale a d2. Es el momento de cambiar: ...cxd4 abre la columna c. Tu torre y tu dama tendrán esa autopista.', hacer: [{ marcar: ['d4'], tipo: 'x' }] },
        {
          san: 'cxd4',
          di: 'Las blancas recapturan con el peón de c y su centro queda grande: d4 y e4. Tu caballo de a5 vuelve al juego por c6. Hay varias maneras de seguir.',
          hacer: [{ marcar: ['d4', 'e4'], tipo: 'zona' }],
          variantes: [
            { nombre: '13…Bd7: sin mover el caballo', san: 'Bd7 Nf1 Rac8 Ne3 Nc6 d5 Nb4 Bb1 a5', di: 'Sacas el alfil de c8 y pones la torre en la columna c. El caballo vuelve a c6 y, si las blancas cierran con d5, salta a b4. Casi igualado.' },
            { nombre: '13…Rd8: torre a la columna d', san: 'Rd8 b3 Nc6 Bb2 Bb7 Rc1 Qb6 d5 Nb4 Bb1 a5', di: 'Con la torre en d8 y el alfil en b7 presionas el centro. Si las blancas empujan d5, el caballo salta a b4 y tú sigues con ...a5.' },
          ],
        },
        { san: 'Nc6 Nb3', di: 'El caballo vuelve por c6 y presiona d4. El caballo blanco sale a b3 para apoyar el centro y vigilar a5 y c5.', hacer: [{ flecha: ['c6', 'd4'] }, { marcar: ['b3'], tipo: 'luz' }] },
        {
          san: 'a5 Be3',
          di: 'Con ...a5 preparas ...a4, que va a atacar al caballo de b3. El alfil blanco sale a e3 para defender el peón de d4.',
          hacer: [{ flecha: ['a5', 'a4'] }, { marcar: ['b3'], tipo: 'objetivo' }],
          variantes: [
            { nombre: '15…Nb4: ir a por el alfil', san: 'Nb4 Bb1 a4 Nbd2', di: 'El caballo salta a b4 y el alfil blanco se va a b1. Después de ...a4 el caballo de b3 tiene que retirarse a d2.' },
          ],
        },
        { san: 'a4 Nbd2', di: '¡Ganaste un tiempo! El peón de a4 echó al caballo de b3 y quedó con espacio en el flanco de dama. Es la idea principal de esta línea.', hacer: [{ marcar: ['a4'], tipo: 'sol' }, { flecha: ['a4', 'b3'] }] },
        {
          san: 'Bd7 Rc1',
          di: 'El alfil sale a d7 y completa tu desarrollo. La torre blanca ocupa la columna c, la misma que querías tú: tu dama y su torre quedan frente a frente.',
          hacer: [{ marcar: ['d7'], tipo: 'sol' }, { marcar: ['c1'], tipo: 'pista' }],
          variantes: [
            { nombre: '17…Rac8: tu torre en c8', san: 'Rac8 Bd3 Qb8 Qe2 Nb4 Bb1', di: 'Con la torre en c8 y la dama en b8 presionas la columna c. Cuando el alfil se va a b1, tu caballo ya está en b4. Equilibrio.' },
          ],
        },
        { san: 'Qb7', di: 'Qb7 deja libre la columna c para tus torres: luego vendrá ...Rfc8. Tienes espacio en el flanco de dama y la posición está equilibrada.', hacer: [{ marcar: ['b7'], tipo: 'sol' }, { marcar: ['c8', 'a8'], tipo: 'luz' }] },
      ],
    },
    {
      tipo: 'linea',
      id: 'v11-chigorin-nc6',
      titulo: 'Chigorin: 12…Nc6 y 13.dxc5',
      cabecera: 'Ruy López cerrada, Chigorin con 12…Nc6 · Negras · peones centrales',
      lado: 'b',
      intro: 'Otra forma de jugar la Chigorin: el caballo vuelve enseguida a c6. Si las blancas cambian en c5, el centro se abre y tu alfil sale a e6. Te toca jugar con piezas activas y con los peones sanos.',
      pasos: [
        ...SISTEMA,
        ...CHIGORIN,
        {
          san: 'Nbd2 Nc6',
          di: 'En vez de cambiar en d4, tu caballo vuelve a c6 y apoya la presión sobre d4. El centro está muy tenso: ahora las blancas deciden.',
          hacer: [{ flecha: ['c6', 'd4'] }, { marcar: ['d4'], tipo: 'objetivo' }],
          variantes: [
            { nombre: '13.d5: cerrar el centro', san: 'd5 Nd8', di: 'Las blancas cierran con d5. Tu caballo se va a d8, desde donde vuelve al juego por b7. Posición cerrada: las blancas tienen más espacio y algo de ventaja.' },
          ],
        },
        { san: 'dxc5 dxc5', di: 'Las blancas cambian en c5 y tú recapturas con el peón de d: ahora tu peón de c5 domina d4 y tus piezas ganan espacio.', hacer: [{ marcar: ['c5'], tipo: 'sol' }, { marcar: ['d4'], tipo: 'luz' }] },
        { san: 'Nf1 Be6', di: 'El caballo blanco va hacia e3. Tu alfil sale a e6: apunta a c4 y mira el flanco de rey. Ya tienes todas las piezas activas.', hacer: [{ marcar: ['e6'], tipo: 'sol' }, { flecha: ['e6', 'c4'] }] },
        { san: 'Ne3 Rad8', di: 'El caballo se centraliza en e3. Tu torre se pone en la columna d, la que se abrió con los cambios. Tienes más piezas activas.', hacer: [{ marcar: ['d8'], tipo: 'sol' }, { marcar: ['e3'], tipo: 'luz' }] },
        {
          san: 'Qe2',
          di: 'La dama blanca va a e2 y apoya al caballo de e3. Tu respuesta natural es ...c4: gana espacio y quita las casillas b3 y d3 a las blancas.',
          hacer: [{ marcar: ['e2'], tipo: 'luz' }],
          variantes: [
            { nombre: '16…g6: alfil a c8', san: 'g6 Ng5 Bc8 a4 c4', di: 'Con ...g6 evitas el salto del caballo a f5. Tras Ng5 el alfil vuelve a c8 y tú juegas ...c4. Es una posición equilibrada y más tranquila.' },
          ],
        },
        {
          san: 'c4',
          di: 'El peón de c4 gana espacio y quita las casillas b3 y d3 a las blancas. Ahora el caballo de e3 elige casilla: f5 o g5.',
          hacer: [{ marcar: ['c4'], tipo: 'sol' }, { marcar: ['b3', 'd3'], tipo: 'zona' }],
          variantes: [
            { nombre: '17.Nf5: cambiar alfiles', san: 'Nf5 Rfe8 Bg5 Nd7 Bxe7 Nxe7 Ng5 Nf8 Nxe6 Nxe6 g3 Qc6', di: 'El caballo salta a f5. Tú cambias alfiles y el caballo va a f8 y e6 para apoyar tu centro. Es una posición equilibrada con piezas en juego.' },
            { nombre: '17.Nf5 Rfe8 18.Nxe7', san: 'Nf5 Rfe8 Nxe7 Nxe7 Ng5 Bc8 a4 h6', di: 'El caballo cambia tu alfil de e7 y tu caballo recaptura. Tu alfil vuelve a c8 y tras ...h6 tu juego sigue sano.' },
          ],
        },
        { san: 'Ng5 h6', di: 'Ng5 ataca tu alfil de e6. Con ...h6 le preguntas qué quiere hacer: tu alfil no se mueve y las blancas tienen que decidir.', hacer: [{ flecha: ['g5', 'e6'] }, { marcar: ['h6'], tipo: 'luz' }] },
        { san: 'Nxe6 fxe6', di: 'Recapturas con el peón de f. Tus peones de e6 y e5 controlan el centro y la columna f queda abierta para tu torre. Equilibrio dinámico.', hacer: [{ marcar: ['e6', 'e5'], tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'explicacion',
      fen: CHIGORIN_ESTRUCTURA,
      modo: 'suelta',
      pasos: [
        { di: 'Tu peón de a4 echó al caballo de b3: ganaste espacio y tiempo.', hacer: [{ marcar: ['a4'], tipo: 'sol' }, { flecha: ['a4', 'b3'] }] },
        { di: 'La columna c está abierta: ahí van tus torres.', hacer: [{ limpiar: true }, { marcar: ['c8', 'c1'], tipo: 'zona' }] },
        { di: 'El centro está tenso: tus peones d6 y e5 frente a d4 y e4.', hacer: [{ limpiar: true }, { marcar: ['d6', 'e5'], tipo: 'sol' }, { marcar: ['d4', 'e4'], tipo: 'x' }] },
        { di: 'Tu plan: dama a b7 y torres a la columna c.', hacer: [{ limpiar: true }, { flecha: ['c7', 'b7'] }, { flecha: ['a8', 'c8'] }] },
        { di: 'Ojo: si las blancas juegan d5, tu caballo de c6 salta a b4.', hacer: [{ limpiar: true }, { flecha: ['c6', 'b4'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'v11-e1', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_TRAS_H3,
        objetivo: 'llega', pieza: 'c3', destino: 'b1', solucion: ['c3b1'],
        enunciado: 'Al espejo (tú abajo): la jugada de la Breyer. Devuelve el caballo de c3 a su casa.',
        explicacion: 'El caballo retrocede a b1 para ir a d2 y defender e4 sin estorbar a tus peones.',
        pistas: { 'pieza-no-corresponde': 'Usa el caballo de la columna c.', 'no-cumple-objetivo': 'El caballo vuelve hacia su casilla inicial, en el flanco de dama.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'v11-e2', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_TRAS_H3,
        objetivo: 'llega', pieza: 'c3', destino: 'a4', solucion: ['c3a4'],
        enunciado: 'Al espejo (tú abajo): la jugada de la Chigorin. Salta con el caballo de c3 al borde.',
        explicacion: 'El caballo ataca al alfil enemigo y deja libre el peón de c para pelear por el centro.',
        pistas: { 'pieza-no-corresponde': 'Usa el caballo de la columna c.', 'no-cumple-objetivo': 'El caballo salta hacia la banda, a la columna a.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Planes de la Breyer y la Chigorin',
      ejercicios: [
        {
          id: 'v11-e3', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ANTES_BB7,
          objetivo: 'llega', pieza: 'c1', destino: 'b2', solucion: ['c1b2'],
          enunciado: 'Al espejo (tú abajo): saca el alfil de dama a la diagonal larga.',
          explicacion: 'Bb7 apunta a e4 desde la diagonal larga: es la pieza más activa de la Breyer.',
          pistas: { 'pieza-no-corresponde': 'Usa el alfil de casillas oscuras del flanco de dama.', 'no-cumple-objetivo': 'El alfil se coloca justo al lado del peón de la esquina.' },
        },
        {
          id: 'v11-e4', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ANTES_BF8,
          objetivo: 'llega', pieza: 'e2', destino: 'f1', solucion: ['e2f1'],
          enunciado: 'Al espejo (tú abajo): el alfil se retira para defender y dar paso a ...g6.',
          explicacion: 'Bf8 protege d6 y deja libre la diagonal para ...g6 y ...Bg7.',
          pistas: { 'pieza-no-corresponde': 'Usa el alfil de e2.', 'no-cumple-objetivo': 'El alfil retrocede a la casilla inicial de su color, junto al rey.' },
        },
        {
          id: 'v11-e5', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ANTES_C5,
          objetivo: 'llega', pieza: 'c2', destino: 'c4', solucion: ['c2c4'],
          enunciado: 'Al espejo (tú abajo): pelea por el centro. Avanza el peón de c dos casillas.',
          explicacion: 'c5 pone en duda el centro blanco: es la forma de jugar de la Chigorin.',
          pistas: { 'pieza-no-corresponde': 'Usa el peón de c, el que está en c2.', 'no-cumple-objetivo': 'El peón salta dos casillas hacia el centro.' },
        },
        {
          id: 'v11-e6', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ANTES_QC7,
          objetivo: 'llega', pieza: 'd1', destino: 'c2', solucion: ['d1c2'],
          enunciado: 'Al espejo (tú abajo): dama a la columna del peón que presiona el centro.',
          explicacion: 'Qc7 apoya c5 y defiende e5: la dama controla la columna c.',
          pistas: { 'pieza-no-corresponde': 'Usa la dama.', 'no-cumple-objetivo': 'La dama da un paso en diagonal hacia el flanco de dama.' },
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'v11-e7', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ANTES_CXD4,
        objetivo: 'llega', pieza: 'c4', destino: 'd5', solucion: ['c4d5'],
        enunciado: 'Al espejo (tú abajo): cambia en el centro con tu peón de c y abre la columna.',
        explicacion: 'cxd4 abre la columna c: tus torres y tu dama la usarán.',
        pistas: { 'pieza-no-corresponde': 'Usa el peón de c, el que está en c4.', 'no-cumple-objetivo': 'El peón toma en diagonal hacia el centro.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'v11-e8', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ANTES_A4,
        objetivo: 'llega', pieza: 'a4', destino: 'a5', solucion: ['a4a5'],
        enunciado: 'Al espejo (tú abajo): echa al caballo rival con tu peón de a.',
        explicacion: 'a4 en la partida real: el peón ataca al caballo de b3 y tú ganas espacio y tiempo.',
        pistas: { 'pieza-no-corresponde': 'Usa el peón de a, el que está en a4.', 'no-cumple-objetivo': 'El peón avanza una casilla y ataca al caballo vecino.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la Breyer y la Chigorin! Dos caminos para defender la Ruy López: serena con el caballo en b8, o combativa con el caballo en a5.' },
  ],
};
