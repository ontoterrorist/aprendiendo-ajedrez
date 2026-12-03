// Apertura media 14: Siciliana Taimanov y Kan (con negras · peones centrales). 1.e4 c5 2.Nf3 e6 3.d4 cxd4 4.Nxd4 ...
// Línea 1 (Taimanov, 4…Nc6 · Ataque Inglés): 5.Nc3 Qc7 6.Be3 a6 7.Qd2 Nf6 8.O-O-O Be7 9.f3 b5 10.g4 Nxd4 11.Bxd4 Bb7 12.Kb1 O-O.
//   Variantes: 6.f4 a6 7.Nxc6 Qxc6; 7.Qf3 Nf6 8.O-O-O Ne5; 8…Bb4 9.f3 Ne5 10.Nb3 b5; 10.Nxc6 dxc6 11.g4; 10.g4 Nxd4 11.Qxd4 Bb7 12.g5.
//   Fuentes PGN (cursos de Eric): "Short & Sweet: The Taimanov Sicilian" y "Lifetime Repertoires: Taimanov Sicilian" (Harikrishna), con la línea principal hasta 12.Kb1 en ambos.
// Línea 2 (Kan, 4…a6): 5.Bd3 Bc5 6.Nb3 Ba7 7.Qe2 Ne7 8.Be3 O-O 9.O-O Nbc6 10.Bxa7 Rxa7 11.c4 d5.
//   Variantes: 5.c4 Nf6 6.Nc3 Qc7; 6…Be7 7.O-O d6; 7.O-O Nc6 8.Qg4 Nf6; 7.Qe2 Nc6 8.Be3 d6.
//   Fuente PGN: curso "Kan Sicilian" (Neiksans y Kovalenko), capítulo 5.Bd3 con 7.Qe2 Ne7 8.Be3; las variantes salen de ese curso y de los demás cursos de Siciliana de Eric.
// Stockfish (prof. 18): la posición final de cada línea y de cada variante queda entre 0,0 y +0,7 (posiciones parejas, ventaja mínima de quien mueve primero);
//   por eso el texto solo dice "pareja" o "jugable". Lado del niño: negras ('b'). Los ejercicios usan el tablero "girado" (tú abajo, como si fueras blancas).
// Las explicaciones de Capi son originales (CC BY 4.0).

// Posición tras 12…O-O (para "el plan de cada bando").
const PLAN_TAIMANOV = 'r4rk1/1bqpbppp/p3pn2/1p6/3BP1P1/2N2P2/PPPQ3P/1K1R1B1R w - - 3 13';
// Posiciones al espejo: el niño mueve con "blancas" lo que en la partida real juegan las negras.
const ESPEJO_TRAS_4 = 'rnbqkb1r/ppp2ppp/8/3np3/8/4P3/PP1P1PPP/RNBQKBNR w KQkq - 0 4'; // 4.Nxd4: ...Nc6 (aquí Nb1-c3)
const ESPEJO_TRAS_7 = 'r3kb1r/pppq1ppp/2n1b3/3np3/8/P1N1P3/1PQP1PPP/R1B1KBNR w KQkq - 1 7'; // 7.Qd2: ...Nf6 (aquí Ng1-f3)
const ESPEJO_TRAS_10 = '2kr1b1r/pppq3p/2n1bp2/3np1p1/1P6/P1N1PN2/2QPBPPP/R1B1K2R w KQ - 0 10'; // 10.g4: ...Nxd4 (aquí Nc3xd5)
const ESPEJO_KAN = 'rnbqk2r/ppp2ppp/3b4/3np3/8/P3P3/1P1P1PPP/RNBQKBNR w KQkq - 1 5'; // 5.Bd3: ...Bc5 (aquí Bf1-c4)

export default {
  id: 'i14',
  numero: 14,
  titulo: 'Siciliana Taimanov y Kan',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Siciliana Taimanov y Kan',
      texto: 'Dos Sicilianas flexibles con 2…e6: una con el caballo en c6 y otra con el peón en a6.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'i14-taimanov',
      titulo: 'Taimanov: caballo en c6 y dama en c7',
      cabecera: 'Siciliana Taimanov · Ataque Inglés · con negras · peones centrales',
      lado: 'b',
      intro: 'Con 2…e6 eliges una Siciliana flexible. En la Taimanov sacas el caballo a c6 y la dama a c7 y, cuando las blancas enrocan largo, tú atacas por el flanco de dama con tus peones.',
      pasos: [
        {
          san: 'e4 c5',
          di: 'Las blancas abren con e4 y tú contestas c5: un peón del borde que vigila la casilla d4. Así empiezan todas las Sicilianas.',
          hacer: [{ flecha: ['c5', 'd4'] }, { marcar: ['d4'], tipo: 'objetivo' }],
        },
        {
          san: 'Nf3 e6',
          di: 'El caballo blanco apunta a d4. Con e6 abres la salida de tu alfil de f8 y controlas d5. Todavía no decides cómo colocar el resto de tus piezas.',
          hacer: [{ marcar: ['f8'], tipo: 'luz' }, { marcar: ['d5'], tipo: 'pista' }],
        },
        {
          san: 'd4 cxd4',
          di: 'Las blancas abren el centro y tú cambias tu peón de c por su peón de d. Ganas una columna c abierta, ideal para tu dama y tus torres.',
          hacer: [{ marcar: ['c8', 'c7'], tipo: 'zona' }],
        },
        {
          san: 'Nxd4 Nc6',
          di: 'El caballo blanco recupera en d4 y queda en el centro. Con ...Nc6 lo atacas de frente: así empieza la Taimanov.',
          hacer: [{ flecha: ['c6', 'd4'] }],
        },
        {
          san: 'Nc3 Qc7',
          di: 'Las blancas sacan su otro caballo. Tu dama sale a c7: protege al caballo de c6, mira la columna c y deja a tus alfiles libres. Es la marca de la Taimanov.',
          hacer: [{ marcar: ['c7'], tipo: 'sol' }, { flecha: ['c7', 'c6'] }],
          variantes: [
            {
              nombre: '6.f4: más espacio',
              san: 'f4 a6 Nxc6 Qxc6',
              di: 'Con f4 las blancas ganan espacio en el centro. Tras ...a6 cambian caballos en c6 y tu dama recaptura: tu posición sigue sana y pareja.',
            },
          ],
        },
        {
          san: 'Be3 a6',
          di: 'El alfil blanco apoya al caballo de d4. ...a6 quita a los caballos blancos la casilla b5, donde atacarían a tu dama, y prepara tu avance ...b5.',
          hacer: [{ marcar: ['b5'], tipo: 'x' }, { marcar: ['a6'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '7.Qf3: dama al centro',
              san: 'Qf3 Nf6 O-O-O Ne5',
              di: 'La dama blanca sale a f3 y enroca largo. Tu caballo salta a e5, una casilla central desde donde amenaza a la dama.',
            },
          ],
        },
        {
          san: 'Qd2 Nf6',
          di: 'Con Qd2 las blancas se preparan para enrocar largo. Tu caballo sale a f6 y presiona el peón de e4, el más importante de las blancas.',
          hacer: [{ flecha: ['f6', 'e4'] }],
        },
        {
          san: 'O-O-O',
          di: 'Las blancas enrocan largo: su rey queda cerca de tu columna c, justo donde tú piensas atacar. Cada bando tiene un rey en una banda distinta.',
          hacer: [{ marcar: ['c1', 'd1'], tipo: 'objetivo' }],
          variantes: [
            {
              nombre: '8…Bb4: el alfil presiona',
              san: 'Bb4 f3 Ne5 Nb3 b5',
              di: 'Con ...Bb4 presionas al caballo de c3. Las blancas juegan f3, tu caballo va a e5, el de d4 se retira a b3 y tú sigues con ...b5.',
            },
          ],
        },
        {
          san: 'Be7 f3',
          di: 'Tu alfil sale a e7 y prepara el enroque. f3 protege e4 y deja a las blancas listas para lanzar los peones de g y h contra tu rey.',
          hacer: [{ marcar: ['f3'], tipo: 'sol' }],
        },
        {
          san: 'b5',
          di: 'Este es tu plan: con ...b5 avanzas tus peones del flanco de dama hacia el rey blanco. Pronto ...b4 echará al caballo de c3.',
          hacer: [{ flecha: ['b5', 'b4'] }, { marcar: ['c3'], tipo: 'x' }],
          variantes: [
            {
              nombre: '10.Nxc6: cambio antes de g4',
              san: 'Nxc6 dxc6 g4',
              di: 'Las blancas cambian caballos primero. Tú recapturas con el peón de d: tu alfil de c8 queda libre y tu centro gana movimiento.',
            },
          ],
        },
        {
          san: 'g4 Nxd4',
          di: 'Las blancas avanzan g4 para atacar tu rey. Tú cambias los caballos en d4: con menos piezas en el centro, la presión se alivia.',
          hacer: [{ marcar: ['g4'], tipo: 'x' }, { flecha: ['c6', 'd4'] }],
          variantes: [
            {
              nombre: '11.Qxd4: recapturar con la dama',
              san: 'Qxd4 Bb7 g5',
              di: 'Las blancas recapturan con la dama en lugar del alfil. Tú sacas el alfil a b7 y ellas siguen con g5 para echar a tu caballo de f6.',
            },
          ],
        },
        {
          san: 'Bxd4 Bb7',
          di: 'Las blancas recapturan con el alfil. El tuyo sale a b7 y mira por la gran diagonal hacia el peón de e4.',
          hacer: [{ flecha: ['b7', 'e4'] }],
        },
        {
          san: 'Kb1 O-O',
          di: 'Las blancas ponen su rey a salvo en b1 y tú enrocas corto. La posición queda pareja: los dos atacan en bandas opuestas.',
          hacer: [{ marcar: ['b1', 'g8'], tipo: 'luz' }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'i14-kan',
      titulo: 'Kan: el peón a6 y el alfil a7',
      cabecera: 'Siciliana Kan · 5.Bd3 · con negras · peones centrales',
      lado: 'b',
      intro: 'En la Kan juegas 4…a6 en lugar de sacar el caballo a c6. Es una jugada útil que te deja elegir después cómo colocar tus piezas. Aquí tu alfil se instala en a7 y tú preparas el golpe ...d5.',
      pasos: [
        {
          san: 'e4 c5',
          di: 'Las blancas abren con e4 y tú contestas c5, vigilando la casilla d4. Es la entrada a la Siciliana.',
          hacer: [{ flecha: ['c5', 'd4'] }],
        },
        {
          san: 'Nf3 e6',
          di: 'El caballo blanco sale a f3 y tú juegas e6: así tu alfil de f8 tendrá salida y d5 queda vigilada.',
          hacer: [{ marcar: ['f8'], tipo: 'luz' }],
        },
        {
          san: 'd4 cxd4',
          di: 'Las blancas abren el centro y tú cambias tu peón de c por su peón de d. Es la idea de siempre en la Siciliana.',
          hacer: [{ marcar: ['d4'], tipo: 'zona' }],
        },
        {
          san: 'Nxd4 a6',
          di: 'Aquí está la Kan: ...a6 impide que un caballo o un alfil blanco entre en b5 y deja tus piezas libres para elegir después su mejor casilla.',
          hacer: [{ marcar: ['a6'], tipo: 'sol' }, { marcar: ['b5'], tipo: 'x' }],
          variantes: [
            {
              nombre: '5.c4: tomar más espacio',
              san: 'c4 Nf6 Nc3 Qc7',
              di: 'Con c4 las blancas ocupan más centro. Tú sacas el caballo a f6 y la dama a c7, desde donde vigilas la columna c.',
            },
          ],
        },
        {
          san: 'Bd3 Bc5',
          di: 'El alfil blanco apunta hacia tu flanco de rey. El tuyo sale a c5 y presiona al caballo de d4.',
          hacer: [{ flecha: ['c5', 'd4'] }, { flecha: ['d3', 'h7'] }],
        },
        {
          san: 'Nb3',
          di: 'El caballo retrocede a b3 y ataca a tu alfil: tienes que decidir adónde ir.',
          hacer: [{ flecha: ['b3', 'c5'] }],
          variantes: [
            {
              nombre: '6…Be7: el alfil se retira',
              san: 'Be7 O-O d6',
              di: 'El alfil también puede ir a e7, más cerca de tu rey. Las blancas enrocan y tú juegas d6 para abrir el paso a tu alfil de c8.',
            },
          ],
        },
        {
          san: 'Ba7',
          di: 'Tu alfil se instala en a7, en la diagonal que apunta a f2 y al rey blanco. Ahí está seguro y activo.',
          hacer: [{ marcar: ['a7'], tipo: 'sol' }, { flecha: ['a7', 'f2'] }],
          variantes: [
            {
              nombre: '7.O-O: enrocar primero',
              san: 'O-O Nc6 Qg4 Nf6',
              di: 'Las blancas enrocan y luego sacan la dama a g4 para presionar tu flanco de rey. Tu caballo sale a f6 y obliga a la dama a moverse.',
            },
          ],
        },
        {
          san: 'Qe2',
          di: 'La dama blanca va a e2: protege e4 y se prepara para el enroque. Ahora tú decides qué caballo sacar primero.',
          hacer: [{ marcar: ['e2'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '7…Nc6: el otro caballo',
              san: 'Nc6 Be3 d6',
              di: 'También puedes sacar el caballo de b8 a c6. Tras Be3 juegas d6: abres el camino a tu alfil de c8 y proteges tu centro.',
            },
          ],
        },
        {
          san: 'Ne7 Be3',
          di: 'Tu caballo va a e7 y apoya el golpe ...d5 que preparas. El alfil blanco se pone en e3, frente a tu alfil de a7.',
          hacer: [{ marcar: ['e7'], tipo: 'luz' }, { flecha: ['e3', 'a7'] }],
        },
        {
          san: 'O-O O-O',
          di: 'Tú enrocas y las blancas también: los dos reyes quedan a salvo en el flanco de rey.',
          hacer: [{ marcar: ['g8', 'g1'], tipo: 'luz' }],
        },
        {
          san: 'Nbc6 Bxa7',
          di: 'Sacas el otro caballo a c6, con lo que tus dos caballos quedan activos. Las blancas cambian su alfil de e3 por tu alfil de a7.',
          hacer: [{ flecha: ['e3', 'a7'] }],
        },
        {
          san: 'Rxa7 c4',
          di: 'Recuperas con la torre. c4 da más espacio a las blancas y vigila la casilla d5, que tú querías usar.',
          hacer: [{ marcar: ['c4'], tipo: 'sol' }, { marcar: ['d5'], tipo: 'pista' }],
        },
        {
          san: 'd5',
          di: 'Este es el golpe típico de la Kan: con ...d5 desafías el centro blanco. La posición queda pareja y llena de juego para los dos.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'explicacion',
      fen: PLAN_TAIMANOV,
      modo: 'suelta',
      pasos: [
        { di: 'Los reyes están en bandas distintas: el blanco en b1 y el tuyo en g8.', hacer: [{ marcar: ['b1'], tipo: 'objetivo' }, { marcar: ['g8'], tipo: 'luz' }] },
        { di: 'Las blancas atacan con peones: g4, g5 y h4 contra tu rey.', hacer: [{ limpiar: true }, { flecha: ['g4', 'g5'] }, { marcar: ['g8'], tipo: 'x' }] },
        { di: 'Tú atacas por el otro lado: ...b4 echará al caballo de c3.', hacer: [{ limpiar: true }, { flecha: ['b5', 'b4'] }, { marcar: ['c3'], tipo: 'x' }] },
        { di: 'La columna c, abierta desde el cambio en d4, es para tu dama y tus torres.', hacer: [{ limpiar: true }, { marcar: ['c7', 'c8'], tipo: 'zona' }] },
        { di: 'Tu alfil de b7 vigila la gran diagonal y presiona el peón de e4.', hacer: [{ limpiar: true }, { flecha: ['b7', 'e4'] }] },
        { di: 'Gana quien llegue antes con su ataque. ¡Cada jugada cuenta!', hacer: [{ limpiar: true }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'i14-e1', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_TRAS_4,
        objetivo: 'llega', pieza: 'b1', destino: 'c3', solucion: ['b1c3'],
        enunciado: 'Al espejo (tú abajo): la jugada de la Taimanov. Saca el caballo de b1 para atacar al que está en el centro.',
        explicacion: 'Nc6 en la partida real: el caballo ataca al rival y es la marca de la Taimanov.',
        pistas: { 'pieza-no-corresponde': 'Usa el caballo del flanco de dama.', 'no-cumple-objetivo': 'El caballo salta a la casilla frente al peón de c.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Taimanov y Kan en acción (al espejo)',
      ejercicios: [
        {
          id: 'i14-e2', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_TRAS_7,
          objetivo: 'llega', pieza: 'g1', destino: 'f3', solucion: ['g1f3'],
          enunciado: 'Al espejo (tú abajo): saca el caballo del lado del rey para presionar el peón central.',
          explicacion: 'Nf6 en la partida real: presiona e4, el peón blanco más importante.',
          pistas: { 'pieza-no-corresponde': 'Usa el caballo que está junto a tu rey.', 'no-cumple-objetivo': 'El caballo sale por delante del peón de f.' },
        },
        {
          id: 'i14-e3', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_TRAS_10,
          objetivo: 'captura', destino: 'd5', solucion: ['c3d5'],
          enunciado: 'Al espejo (tú abajo): cambia los caballos en el centro para aliviar la presión.',
          explicacion: 'Nxd4 en la partida real: con menos piezas, el ataque rival pierde fuerza.',
          pistas: { 'pieza-no-corresponde': 'Usa el caballo de la columna c.', 'no-cumple-objetivo': 'El caballo salta al centro y se come al otro caballo.' },
        },
        {
          id: 'i14-e4', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_KAN,
          objetivo: 'llega', pieza: 'f1', destino: 'c4', solucion: ['f1c4'],
          enunciado: 'Al espejo (tú abajo): en la Kan, saca el alfil de f1 para presionar al caballo del centro.',
          explicacion: 'Bc5 en la partida real: el alfil presiona al caballo de d4.',
          pistas: { 'pieza-no-corresponde': 'Usa el alfil que está junto a tu rey.', 'no-cumple-objetivo': 'El alfil avanza por la diagonal larga, hasta la cuarta fila.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces la Taimanov y la Kan! Dos Sicilianas flexibles: caballo y dama en la Taimanov, peón en a6 y alfil en a7 en la Kan.' },
  ],
};
