// Apertura media 4: Siciliana Dragón (con negras · fianchetto). 1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 g6 ...
// Línea 1 (Ataque Yugoslavo, 6.Be3 Bg7 7.f3 O-O 8.Qd2 Nc6 9.Bc4 Bd7 10.O-O-O Rc8 11.Bb3 Ne5 12.h4 h5) y variantes 9.O-O-O d5,
// 10.Bb3, 12.Kb1 Nc4 (con el error 14.Bh6?) y 13.Bg5 Rc5: cursos "Short & Sweet: The Sicilian Dragon", "Dragon Fire" (Schut) y "The Sicilian Dragon" (Vigorito).
// Línea 2 (Clásica, 6.Be2 Bg7 7.O-O Nc6 8.Be3 O-O 9.Nb3 Be6 10.f4 Rc8 11.f5 Bd7 12.g4 Ne5) y variantes 8.Nb3, 10...Qc8, 7.Be3 Nc6 8.Qd2 y 13.Bd4:
// cursos "Short & Sweet: The Sicilian Dragon", "Breathe Fire: The Dragon Sicilian" (Alkhatib), "The New Sicilian Dragon" (Williams) y "Starting Out: The Sicilian Dragon" (Martin).
// Stockfish (prof. 18): 12.h4 h5 queda parejo (+0,45); 9.O-O-O d5 … 12…Be6 es igual; tras 12.Kb1 Nc4 13.Bxc4 Rxc4 14.Bh6? Rxd4! las negras ganan (−4,3);
// 8.Nb3 … 10…b5 y 10…Qc8 son parejas; tras 12.g4 Ne5 las negras están algo mejor (−1,1) y 13.Bd4 Rxc3 14.Bxc3 Nxe4 sigue bien para las negras (−1,2).
// Las explicaciones son de Capi (originales, CC BY 4.0). Lado del niño: negras ('b'). Los ejercicios usan el tablero "girado" (tú abajo, como si fueras blancas).

// Posición tras 12…h5 (para "el plan de cada bando").
const PLAN_DRAGON = '2rq1rk1/pp1bppb1/3p1np1/4n2p/3NP2P/1BN1BP2/PPPQ2P1/2KR3R w - - 0 13';

export default {
  id: 'i04',
  numero: 4,
  titulo: 'Siciliana Dragón',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Siciliana Dragón',
      texto: 'Alfil en g7, enroques opuestos y mucho ataque: una de las respuestas más afiladas a 1.e4.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'i04-yugoslavo',
      titulo: 'Dragón: el Ataque Yugoslavo',
      cabecera: 'Siciliana Dragón · Ataque Yugoslavo · con negras · fianchetto',
      lado: 'b',
      intro: 'Llevas las negras: repite tus jugadas y las blancas responden solas. Es una línea afilada: las blancas atacan tu rey con peones y tú contraatacas por la columna c. ¡Cada jugada cuenta!',
      pasos: [
        {
          san: 'e4 c5',
          di: 'Las blancas abren con e4. Tú no copias: ...c5 pelea por la casilla d4 desde un flanco y evita el duelo simétrico. Así empieza la Siciliana.',
          hacer: [{ flecha: ['c5', 'd4'] }, { marcar: ['d4'], tipo: 'objetivo' }],
        },
        {
          san: 'Nf3 d6',
          di: 'Las blancas sacan el caballo para jugar d4. Con ...d6 apoyas el centro, vigilas la casilla e5 y le abres camino a tu alfil de c8.',
          hacer: [{ marcar: ['e5'], tipo: 'pista' }],
        },
        {
          san: 'd4 cxd4',
          di: 'Las blancas golpean el centro con d4 y tú cambias tu peón del flanco por su peón central. Ahora tienes una columna c casi libre para tus torres.',
          hacer: [{ marcar: ['c8'], tipo: 'luz' }],
        },
        {
          san: 'Nxd4 Nf6',
          di: 'El caballo blanco recupera el peón y queda en el centro. Tu caballo sale a f6 y ataca el peón de e4: obliga a las blancas a defenderlo.',
          hacer: [{ flecha: ['f6', 'e4'] }],
        },
        {
          san: 'Nc3 g6',
          di: 'Nc3 defiende e4. Ahora tu jugada especial: ...g6 prepara el fianchetto, es decir, poner el alfil en la diagonal larga desde g7. Aquí nace el Dragón.',
          hacer: [{ marcar: ['g6', 'g7'], tipo: 'zona' }],
        },
        {
          san: 'Be3 Bg7',
          di: 'Las blancas sacan el alfil a e3. Tu alfil llega a g7 y mira hacia a1: la gran diagonal es tu mejor arma y estará libre cuando se cambien los caballos.',
          hacer: [{ flecha: ['g7', 'a1'] }],
        },
        {
          san: 'f3 O-O',
          di: 'f3 protege e4 y deja el camino a la dama y al enroque largo. Tú enrocas corto: el rey queda detrás de los peones f7, g6 y h7, a salvo por ahora.',
          hacer: [{ marcar: ['g8', 'f8'], tipo: 'luz' }],
        },
        {
          san: 'Qd2 Nc6',
          di: 'La dama blanca sale a d2 y se prepara para el ataque. Tu caballo viene a c6 y presiona el caballo de d4: quieres cambiarlo para abrir la diagonal.',
          hacer: [{ flecha: ['c6', 'd4'] }],
          variantes: [
            {
              nombre: '9.O-O-O d5: liberar el juego',
              san: 'O-O-O d5 Kb1 Nxd4 Bxd4 dxe4 fxe4 Be6',
              di: 'Si las blancas enrocan enseguida, ...d5 es el golpe liberador: cambias piezas y peones y tus piezas ganan casillas. Stockfish ve la posición muy pareja.',
            },
          ],
        },
        {
          san: 'Bc4 Bd7',
          di: 'El alfil de c4 apunta a f7 y prepara el enroque largo. Tú sacas el último alfil a d7: protege a tu caballo de c6 y libera tu torre de a8 hacia c8.',
          hacer: [{ flecha: ['c4', 'f7'] }, { marcar: ['d7'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '10.Bb3: otro orden de jugadas',
              san: 'Bb3 Rc8 h4 h5 O-O-O Ne5 Bg5 Rc5',
              di: 'Las blancas pueden lanzar h4 antes de enrocar. Llegas a una posición casi igual con ...Rc8, ...h5 y ...Ne5. Al final, ...Rc5 refuerza a tu caballo de e5.',
            },
          ],
        },
        {
          san: 'O-O-O Rc8',
          di: 'Enroques opuestos: las blancas largo y tú corto. Los dos atacan el rey rival, así que gana el que vaya más rápido. Tu torre ocupa la columna c, frente al rey blanco.',
          hacer: [{ marcar: ['c1', 'g8'], tipo: 'zona' }, { flecha: ['c8', 'c1'] }],
        },
        {
          san: 'Bb3 Ne5',
          di: 'El alfil blanco se retira a b3 y sigue vigilando su diagonal. Tu caballo salta a e5: desde ahí apunta a c4 y a f3 y se planta en el centro.',
          hacer: [{ marcar: ['e5'], tipo: 'sol' }, { flecha: ['e5', 'c4'] }],
          variantes: [
            {
              nombre: '12.Kb1 Nc4: cuidado con 14.Bh6?',
              san: 'Kb1 Nc4 Bxc4 Rxc4 Bh6 Rxd4',
              di: 'Con Kb1 el rey blanco se esconde. Si tu caballo va a c4, cambian y las blancas juegan Bh6?, ...Rxd4! gana material: el alfil de e3 ya no defiende el caballo de d4. Stockfish lo confirma.',
            },
          ],
        },
        {
          san: 'h4 h5',
          di: 'Las blancas lanzan el peón h para abrir tu rey. Con ...h5 lo frenas: queda de frente al tuyo y no puede avanzar. Así ganas tiempo para tu ataque en la columna c.',
          hacer: [{ marcar: ['h4'], tipo: 'x' }, { marcar: ['h5'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '13.Bg5 Rc5: la torre entra en acción',
              san: 'Bg5 Rc5 Kb1 b5 g4 a5',
              di: 'Después de h5, Bg5 ataca tu caballo de f6. ...Rc5 refuerza a tu caballo de e5, y tus peones del flanco de dama (...b5, ...a5) empezarán a empujar contra el rey blanco.',
            },
          ],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'i04-clasica',
      titulo: 'Dragón: la Variante Clásica',
      cabecera: 'Siciliana Dragón · Variante Clásica · con negras · fianchetto',
      lado: 'b',
      intro: 'Aquí las blancas no enrocan largo: ponen el alfil en e2 y enrocan corto. Es una lucha más lenta, pero con la misma idea tuya: alfil en g7 y torre en la columna c.',
      pasos: [
        {
          san: 'e4 c5 Nf3 d6',
          di: 'Empiezas igual que antes: ...c5 y ...d6 vigilan el centro. Las blancas sacan su caballo para preparar d4. Todo sigue el mismo guion.',
          hacer: [{ marcar: ['d4', 'e5'], tipo: 'pista' }],
        },
        {
          san: 'd4 cxd4 Nxd4 Nf6',
          di: 'Cambio de peones, el caballo recupera en d4 y tu caballo sale a f6 atacando e4. Es la entrada obligada a todas las líneas del Dragón.',
          hacer: [{ flecha: ['f6', 'e4'] }],
        },
        {
          san: 'Nc3 g6',
          di: 'Nc3 protege e4 y tú sigues con el fianchetto: ...g6, y enseguida el alfil a g7. Esa es la señal de que juegas Dragón.',
          hacer: [{ marcar: ['g6'], tipo: 'zona' }],
        },
        {
          san: 'Be2 Bg7',
          di: 'Esta vez el alfil blanco sale a e2, más tranquilo: las blancas quieren enrocar corto antes de pensar en el ataque. Tu alfil toma la diagonal larga en g7.',
          hacer: [{ flecha: ['g7', 'a1'] }],
          variantes: [
            {
              nombre: '7.Be3 Nc6 8.Qd2: mezcla de ideas',
              san: 'Be3 Nc6 Qd2 O-O O-O-O Bd7 h4 h5 f3 Rc8',
              di: 'Las blancas pueden combinar el alfil en e2 con Qd2 y el enroque largo. Tu respuesta es la misma: ...Bd7, ...h5 frena el peón h y ...Rc8 ocupa la columna c.',
            },
          ],
        },
        {
          san: 'O-O Nc6',
          di: 'Las blancas enrocan corto. Tu caballo sale a c6 y presiona el caballo de d4. Todavía queda una pieza por sacar: el alfil de c8.',
          hacer: [{ flecha: ['c6', 'd4'] }],
          variantes: [
            {
              nombre: '8.Nb3: el caballo se retira',
              san: 'Nb3 O-O Kh1 a6 f4 b5',
              di: 'Con Nb3 el caballo no se deja cambiar. Después de enrocar, ...a6 y ...b5 ganan espacio en el flanco de dama. Stockfish ve la posición pareja.',
            },
          ],
        },
        {
          san: 'Be3 O-O',
          di: 'Be3 completa el desarrollo blanco. Tú enrocas: tu rey queda a salvo y tu alfil de g7 queda bien protegido. Falta decidir dónde sacas el alfil de c8.',
          hacer: [{ marcar: ['g8', 'f8'], tipo: 'luz' }],
        },
        {
          san: 'Nb3 Be6',
          di: 'El caballo blanco se retira a b3 para no ser cambiado. Tu alfil sale a e6 y apunta al caballo de b3 a lo largo de la diagonal.',
          hacer: [{ flecha: ['e6', 'b3'] }],
        },
        {
          san: 'f4',
          di: 'Las blancas avanzan f4 para ganar espacio: ahora quieren seguir con f5 y echar tu alfil de e6. Fíjate en tu respuesta típica.',
          hacer: [{ marcar: ['f4'], tipo: 'x' }],
          variantes: [
            {
              nombre: '10…Qc8: la dama detrás del alfil',
              san: 'Qc8',
              di: 'También se juega ...Qc8: la dama se coloca en la columna c y protege a tu alfil de e6. Es otra manera de equilibrar el juego, y Stockfish la ve pareja.',
            },
          ],
        },
        {
          san: 'Rc8 f5',
          di: 'Tu torre ocupa la columna c: es tu casa en casi toda la Siciliana. f5 ataca tu alfil de e6 y gana más espacio para las blancas.',
          hacer: [{ marcar: ['c8'], tipo: 'sol' }, { flecha: ['f5', 'e6'] }],
        },
        {
          san: 'Bd7 g4',
          di: 'Retiras el alfil a d7 sin perder tiempo. Las blancas siguen con g4 y sus peones avanzan hacia tu rey. Es un ataque más lento que en el Yugoslavo.',
          hacer: [{ marcar: ['g4', 'f5'], tipo: 'zona' }],
        },
        {
          san: 'Ne5',
          di: 'Tu caballo se planta en e5, ataca el peón de g4 y busca la casilla c4. Con tantos peones adelantados, el rey blanco queda expuesto: Stockfish prefiere a las negras.',
          hacer: [{ marcar: ['e5'], tipo: 'sol' }, { flecha: ['e5', 'g4'] }],
          variantes: [
            {
              nombre: '13.Bd4: calidad por un peón',
              san: 'Bd4 Rxc3 Bxc3 Nxe4',
              di: 'Si las blancas juegan Bd4, ...Rxc3! entrega una torre por un caballo, pero después ...Nxe4 gana el peón y activa tu juego. Stockfish ve ventaja negra.',
            },
          ],
        },
      ],
    },
    {
      tipo: 'explicacion',
      fen: PLAN_DRAGON,
      modo: 'suelta',
      pasos: [
        { di: 'Enroques opuestos: tu rey está a la derecha y el blanco a la izquierda.', hacer: [{ marcar: ['c1'], tipo: 'objetivo' }, { marcar: ['g8'], tipo: 'luz' }] },
        { di: 'Las blancas atacan con peones: h4, g4 y h5 contra tu rey.', hacer: [{ limpiar: true }, { flecha: ['h4', 'h5'] }, { marcar: ['g2'], tipo: 'x' }] },
        { di: 'Tú atacas con la torre por la columna c, casi abierta, hacia su rey.', hacer: [{ limpiar: true }, { flecha: ['c8', 'c1'] }] },
        { di: 'Tu alfil de g7 vigila la gran diagonal. Si se abre, es peligrosísimo.', hacer: [{ limpiar: true }, { marcar: 'linea:g7-a1', tipo: 'pista' }] },
        { di: 'Con ...h5 bloqueaste el peón h: las blancas ya no abren tu rey tan fácil.', hacer: [{ limpiar: true }, { marcar: ['h4'], tipo: 'x' }, { marcar: ['h5'], tipo: 'sol' }] },
        { di: 'Gana quien llegue primero con su ataque. ¡Cada jugada cuenta!', hacer: [{ limpiar: true }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'i04-e1', tipo: 'toca', modo: 'ajedrez',
        fen: 'r3kb1r/pppq2pp/2n1bp2/3np3/8/3P1NP1/PP2PPBP/RNBQ1RK1 w kq - 2 8',
        objetivo: 'toca', acepta: { lista: ['g2'] }, solucion: ['g2'],
        enunciado: 'Vista al revés (tú abajo): toca tu alfil del dragón, el del fianchetto.',
        explicacion: 'Es el alfil que se asoma junto al rey enrocado: dispara por la diagonal larga.',
        pistas: { 'toca-otra': 'Busca el alfil que está en la segunda fila, pegado al rey.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'El Dragón en acción',
      ejercicios: [
        {
          id: 'i04-e2', tipo: 'mueve', modo: 'ajedrez',
          fen: '2kr3r/pppq2pp/2n1bp2/2bnp3/8/2NP1NP1/PP1BPPBP/R2Q1RK1 w - - 6 10',
          objetivo: 'llega', pieza: 'a1', destino: 'c1', solucion: ['a1c1'],
          enunciado: 'Al revés: el rival enrocó largo. Pon tu torre en la columna de su rey.',
          explicacion: 'Con la torre en la columna c ya presionas a su rey y a sus piezas.',
          pistas: { 'no-cumple-objetivo': 'La torre se mueve en línea recta. Elige la columna donde estaba el peón que cambiaste.' },
        },
        {
          id: 'i04-e3', tipo: 'mueve', modo: 'ajedrez',
          fen: '1k1r3r/pppq2pp/2n2p2/2Rnp3/8/3P1NPb/PP1BPPBP/3Q1RK1 w - - 1 14',
          objetivo: 'captura', destino: 'd5', solucion: ['c5d5'],
          enunciado: 'Al revés: el rival movió el alfil que defendía su caballo. ¡Cómelo con la torre!',
          explicacion: 'Si recapturan con la dama, tu alfil de la esquina se come el otro alfil: ganas material.',
          pistas: { 'no-cumple-objetivo': 'Tu torre ataca un caballo rival que ya no tiene tantos defensores. ¡Cómelo!' },
        },
        {
          id: 'i04-e4', tipo: 'mueve', modo: 'ajedrez',
          fen: '2kr3r/pppq2p1/1bn2p2/3np2p/4N1bP/3P1NP1/PP1BPPB1/2RQ1RK1 w - - 1 13',
          objetivo: 'llega', pieza: 'c1', destino: 'c4', solucion: ['c1c4'],
          enunciado: 'El alfil rival presiona tu caballo de f3. Sube la torre a c4 y refuerza tu caballo de e4.',
          explicacion: 'Rc4 refuerza el caballo de e4 y deja la torre activa. En la partida sería ...Rc5.',
          pistas: { 'no-cumple-objetivo': 'La torre sube por la columna c hasta la fila de tu caballo de e4.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya dominas el Dragón! Alfil en g7, torre en c8 y a contraatacar.' },
  ],
};
