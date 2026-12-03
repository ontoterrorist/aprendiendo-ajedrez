// Apertura avanzada 3: Siciliana Sveshnikov (con negras). 1.e4 c5 2.Nf3 Nc6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 e5 6.Ndb5 d6
// Línea 1 (7.Bg5 a6 8.Na3 b5 9.Nd5 · peones centrales): 9…Be7 10.Bxf6 Bxf6 11.c3 O-O 12.Nc2 Bg5 13.a4 bxa4 14.Rxa4 a5 15.Bc4 Rb8.
// Línea 2 (Chelyabinsk · peones centrales): 9.Bxf6 gxf6 10.Nd5 f5 11.Bd3 Be6 12.O-O Bxd5 13.exd5 Ne7 14.c3 Bg7 15.Qh5 e4.
// Línea 3 (7.Nd5 · peones centrales): 7…Nxd5 8.exd5 Nb8 9.c4 Be7 10.Be2 O-O 11.O-O a6 12.Nc3 f5 13.f4 Bf6 14.Kh1 Nd7 15.a4 exf4.
// Fuentes PGN (explorador): cursos "The Sicilian Sveshnikov – Move by Move" (Lakdawala), "Starting Out: The Sicilian Sveshnikov" (Cox),
// "Fight Like Magnus, The Sicilian" (Sielecki), "Thematic Tactics – Sveshnikov Sicilian" (Voigt/Sebastian). Textos sin nombres de jugadores.
// Variantes: 8.Bxf6, 9…Qa5, 11…Bg5, 12…Rb8 (línea 1); 11.Bxb5 (sacrificio), 12.Qh5, 12.c3, 14.Qh5 (línea 2); 9.a4, 9.Qf3, 12…Nd7, 13.f3 (línea 3).
// Stockfish (prof. 16): las posiciones finales de las líneas y variantes quedan entre −0,9 y +0,8 (8.Bxf6 gxf6 … 12.c4 Qa5 es cómoda para las negras, −0,9);
// 11.Bxb5 axb5 12.Nxb5 es pareja (−0,1) aunque muy afilada; ningún recorte de jugadas. Los ejercicios usan el tablero "girado" (tú abajo, como si fueras blancas).
// Las explicaciones son de Capi (originales, CC BY 4.0).

const ESTRUCTURA = 'r1bqkb1r/5ppp/p1np1n2/1p2p1B1/4P3/N1N5/PPP2PPP/R2QKB1R w KQkq - 0 9';
const CHELYABINSK = 'r2qkb1r/5p1p/p1npb3/1p1Npp2/4P3/N2B4/PPP2PPP/R2Q1RK1 b kq - 3 12';

export default {
  id: 'v03',
  numero: 3,
  titulo: 'Siciliana Sveshnikov',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Siciliana Sveshnikov',
      texto: 'Aceptas un peón atrasado a cambio de piezas activas y un centro propio.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'v03-posicional',
      titulo: 'Sveshnikov: la línea posicional',
      cabecera: 'Siciliana Sveshnikov · 9.Nd5 · con negras · peones centrales',
      lado: 'b',
      intro: 'La Sveshnikov es una Siciliana con ...Nc6 y ...e5. Las blancas se instalan en d5 y tú aceptas un peón atrasado en d6 a cambio de espacio y actividad. Llevas las negras: repite tus jugadas.',
      pasos: [
        { san: 'e4 c5 Nf3 Nc6', di: 'Respondes con ...c5 y, en vez de ...d6, sacas el caballo a c6: vigila d4 y e5 y deja el peón de d libre para otro plan.', hacer: [{ marcar: ['c6'], tipo: 'sol' }] },
        { san: 'd4 cxd4 Nxd4 Nf6', di: 'Cambias el peón de flanco por el central y las blancas recapturan con el caballo. Tu caballo sale a f6 y presiona el peón de e4.', hacer: [{ flecha: ['f6', 'e4'] }] },
        { san: 'Nc3 e5', di: 'Esta es la jugada característica: ...e5 ataca el caballo de d4 y te da el centro. A cambio, debilitas la casilla d5 y tu peón de d queda atrasado.', hacer: [{ flecha: ['e5', 'd4'] }, { marcar: ['d5'], tipo: 'objetivo' }] },
        { san: 'Ndb5 d6', di: 'El caballo salta a b5 mirando c7 y d6. ...d6 tapa esa casilla y libera tu alfil de c8: ahora sí es la Sveshnikov. Tu peón de d6 es firme, pero algo pasivo.', hacer: [{ marcar: ['b5'], tipo: 'x' }, { marcar: ['d6'], tipo: 'sol' }] },
        {
          san: 'Bg5 a6',
          di: 'Bg5 aumenta la presión sobre d6 y f6. Con ...a6 atacas el caballo de b5 y lo obligas a retroceder.',
          hacer: [{ flecha: ['a6', 'b5'] }],
          variantes: [
            {
              nombre: '8.Bxf6: cambiar antes de Na3',
              san: 'Bxf6 gxf6 Na3 b5 Nd5 f5 Bd3 Be6 c4 Qa5',
              di: 'Si las blancas cambian el alfil en f6 primero, llegas a posiciones de la Chelyabinsk con otro orden. Aquí, con ...Qa5, Stockfish ve la posición cómoda para las negras.',
            },
          ],
        },
        { san: 'Na3 b5', di: 'El caballo se va a a3, camino de c4. Con ...b5 ganas espacio en el flanco de dama y controlas la casilla c4: el caballo blanco no puede usarla.', hacer: [{ marcar: ['b5'], tipo: 'sol' }, { marcar: ['c4'], tipo: 'x' }] },
        {
          san: 'Nd5',
          di: 'Nd5 ocupa el hueco central: desde allí el caballo es muy fuerte, porque ninguno de tus peones puede echarlo. Tendrás que aguantar la presión sobre f6 y c7.',
          hacer: [{ marcar: ['d5'], tipo: 'x' }],
          variantes: [
            {
              nombre: '9…Qa5: provocar Bd2',
              san: 'Qa5 Bd2 Qd8 Bd3 Nxd5 exd5 Ne7 c4 g6 cxb5 Bg7 Qb3',
              di: 'Con ...Qa5 obligas al alfil a retroceder a d2; tu dama vuelve a d8 y luego cambias en d5. Es otra manera de llegar al juego, algo mejor para las blancas según Stockfish.',
            },
          ],
        },
        { san: 'Be7 Bxf6', di: 'Tu alfil protege el caballo de f6 y prepara el enroque. Pero las blancas cambian en f6 para que tu caballo no pueda quitarles el caballo de d5.', hacer: [{ flecha: ['g5', 'f6'] }] },
        {
          san: 'Bxf6 c3',
          di: 'Recapturas con el alfil, que respalda tu peón de e5 y vigila d4. c3 sostiene el centro blanco y prepara Nc2, para llevar ese caballo a una casilla mejor.',
          hacer: [{ marcar: ['f6'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '11…Bg5: sin enrocar',
              san: 'Bg5 Nc2 Rb8 a4 bxa4 Ncb4 Nxb4 Nxb4 Bd7',
              di: 'Puedes sacar el alfil a g5 antes de enrocar. Tras Nc2 y ...Rb8, los cambios en b4 te dejan con el alfil de d7 vigilando b5. Stockfish ve la posición pareja.',
            },
          ],
        },
        {
          san: 'O-O Nc2',
          di: 'Enrocas: tu rey está a salvo. El caballo blanco de a3 pasa a c2 para ir a e3 o b4, mientras el de d5 se queda firme en el centro.',
          hacer: [{ marcar: ['g8'], tipo: 'luz' }],
          variantes: [
            {
              nombre: '12…Rb8: la torre en la columna b',
              san: 'Rb8 Be2 Bg5 O-O Kh8 Qd3 f5',
              di: 'La torre en b8 presiona hacia b2. Después de ...Bg5, ...Kh8 y ...f5, tus piezas se activan. Es muy frecuente en las partidas de los cursos y está en equilibrio.',
            },
          ],
        },
        { san: 'Bg5 a4', di: 'Tu alfil se instala en g5, donde cuida la diagonal hacia c1. a4 ataca tu peón de b5 para abrir la columna a y debilitarte en el flanco de dama.', hacer: [{ flecha: ['g5', 'c1'] }, { marcar: ['a4'], tipo: 'x' }] },
        { san: 'bxa4 Rxa4', di: 'Capturas en a4 y la torre blanca recupera el peón. Se abre la columna b, ideal para tus torres.', hacer: [{ marcar: ['a4'], tipo: 'x' }] },
        { san: 'a5 Bc4', di: '...a5 fija la torre blanca en a4 y prepara tu torre en la columna b. Bc4 apunta a f7, que está bien protegido.', hacer: [{ flecha: ['c4', 'f7'] }, { marcar: ['a5'], tipo: 'sol' }] },
        { san: 'Rb8', di: 'Tu torre ocupa la columna b, hacia b2. La posición está equilibrada: las blancas tienen su caballo en d5; tú tienes la pareja de alfiles y actividad.', hacer: [{ flecha: ['b8', 'b2'] }] },
      ],
    },
    {
      tipo: 'linea',
      id: 'v03-chelyabinsk',
      titulo: 'Sveshnikov: la Chelyabinsk',
      cabecera: 'Siciliana Sveshnikov · 9.Bxf6 gxf6 · con negras · peones centrales',
      lado: 'b',
      intro: 'En la Chelyabinsk las blancas cambian alfil por caballo y tus peones quedan doblados en f. A cambio, tus piezas ganan casillas y tu alfil se vuelve muy fuerte. Es una línea afilada.',
      pasos: [
        { san: 'e4 c5 Nf3 Nc6 d4 cxd4', di: 'Las mismas primeras jugadas: ...c5, ...Nc6 y cambio en d4. Todas las líneas de la Sveshnikov comparten este comienzo.', hacer: [{ marcar: ['c6', 'd4'], tipo: 'pista' }] },
        { san: 'Nxd4 Nf6 Nc3 e5', di: 'Tu caballo sale a f6 y luego ...e5 ataca al caballo de d4: el golpe que da carácter a toda la apertura.', hacer: [{ flecha: ['e5', 'd4'] }] },
        { san: 'Ndb5 d6', di: 'El caballo salta a b5. Con ...d6 tapas la casilla d6 y liberas tu alfil. Ahora las blancas deben elegir entre varios planes.', hacer: [{ marcar: ['d6'], tipo: 'sol' }] },
        { san: 'Bg5 a6', di: 'Bg5 aumenta la presión y ...a6 echa al caballo de b5. Esta es la posición clave antes de que las blancas elijan entre Bxf6 y Na3.', hacer: [{ flecha: ['a6', 'b5'] }] },
        { san: 'Na3 b5', di: 'El caballo se retira a a3 y tú ganas espacio con ...b5. Las blancas deciden ahora cuál es su plan para entrar en d5.', hacer: [{ marcar: ['b5'], tipo: 'sol' }] },
        { san: 'Bxf6 gxf6', di: 'Las blancas cambian el alfil por tu caballo. Recapturas con el peón de g: queda feo (peones doblados), pero abres la columna g y tu alfil tendrá una gran diagonal.', hacer: [{ marcar: ['f6', 'f7'], tipo: 'x' }] },
        {
          san: 'Nd5 f5',
          di: 'El caballo vuelve al hueco de d5 y ataca tu peón de f6. Con ...f5 lo pones a salvo y atacas el peón de e4.',
          hacer: [{ flecha: ['f5', 'e4'] }, { marcar: ['d5'], tipo: 'x' }],
          variantes: [
            {
              nombre: '11.Bxb5: sacrificio de alfil',
              san: 'Bxb5 axb5 Nxb5',
              di: 'Las blancas regalan un alfil por dos peones y amenazan Nbc7+, que atacaría rey y torre. Stockfish ve la posición pareja, pero es muy peligrosa para las dos partes.',
            },
          ],
        },
        {
          san: 'Bd3 Be6',
          di: 'Bd3 protege e4 y presiona sobre b5. Tu alfil sale a e6: ataca el caballo de d5 y prepara el cambio que acaba con el hueco.',
          hacer: [{ flecha: ['e6', 'd5'] }],
          variantes: [
            {
              nombre: '12.Qh5: la dama contra f5',
              san: 'Qh5 Rg8 g3 Rg5 Qd1 Bxd5 exd5 Ne7',
              di: 'La dama blanca presiona f5. ...Rg8 y ...Rg5 contraatacan y, tras cambiar en d5, ...Ne7 completa la defensa. Stockfish ve la posición cómoda para las negras.',
            },
            {
              nombre: '12.c3: preparar Nc2',
              san: 'c3 Bg7',
              di: 'c3 refuerza el centro y prepara Nc2. Tú sacas el alfil con ...Bg7 y esperas el cambio en d5. Stockfish ve la posición equilibrada.',
            },
          ],
        },
        { san: 'O-O Bxd5', di: 'Las blancas enrocan. Tú cambias tu alfil por el caballo de d5: el hueco desaparece y la pieza más fuerte de las blancas se va del tablero.', hacer: [{ flecha: ['e6', 'd5'] }] },
        {
          san: 'exd5 Ne7',
          di: 'El peón recapturado queda adelantado en d5. Tu caballo sale a e7: ataca d5 y deja libre la diagonal de tu alfil, que pronto jugará ...Bg7.',
          hacer: [{ flecha: ['e7', 'd5'] }],
          variantes: [
            {
              nombre: '14.Qh5: la dama enseguida',
              san: 'Qh5 e4 Be2 Bg7',
              di: 'Si Qh5 llega ya, ...e4 gana espacio y un tiempo contra el alfil. Con ...Bg7 tu alfil sale: la posición queda equilibrada.',
            },
          ],
        },
        { san: 'c3 Bg7', di: 'c3 sostiene el centro blanco. Tu alfil sale por fin a g7: tu peón de e5 le tapa la diagonal, pero ...e4 la abrirá pronto.', hacer: [{ marcar: ['g7'], tipo: 'luz' }] },
        { san: 'Qh5 e4', di: 'Qh5 ataca el peón de f5. ...e4 ataca al alfil de d3 y abre la gran diagonal de tu alfil. La posición es equilibrada y llena de contrajuego.', hacer: [{ flecha: ['e4', 'd3'] }, { marcar: ['g7'], tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'linea',
      id: 'v03-nd5',
      titulo: 'Sveshnikov: 7.Nd5',
      cabecera: 'Siciliana Sveshnikov · 7.Nd5 · con negras · peones centrales',
      lado: 'b',
      intro: 'Aquí las blancas saltan a d5 antes de Bg5. Cambias el caballo y tu caballo de c6 se retira a b8, pero ganas tiempo con ...f5 y un plan claro. Una línea más sobria que las anteriores.',
      pasos: [
        { san: 'e4 c5 Nf3 Nc6 d4 cxd4', di: 'Siempre el mismo comienzo: ...c5, ...Nc6 y cambio en d4. Hasta aquí no hay sorpresas en la Sveshnikov.', hacer: [{ marcar: ['d4'], tipo: 'objetivo' }] },
        { san: 'Nxd4 Nf6 Nc3 e5', di: 'Caballo a f6 y ...e5 contra el caballo de d4. El centro es tuyo, aunque deja un hueco en d5 que las blancas querrán usar.', hacer: [{ flecha: ['e5', 'd4'] }, { marcar: ['d5'], tipo: 'objetivo' }] },
        { san: 'Ndb5 d6', di: 'El caballo salta a b5 y ...d6 tapa la casilla d6. Las blancas ahora pueden elegir entre Bg5 (las líneas anteriores) y Nd5.', hacer: [{ marcar: ['d6'], tipo: 'sol' }] },
        { san: 'Nd5 Nxd5', di: 'Nd5 salta a la casilla del hueco. Tú no lo dejas tranquilo: ...Nxd5 cambia tu caballo por el suyo antes de que cause daño.', hacer: [{ marcar: ['d5'], tipo: 'x' }] },
        {
          san: 'exd5 Nb8',
          di: 'La recaptura ataca tu caballo de c6, que se retira a b8: parece raro, pero desde allí irá a d7. Las blancas ganaron espacio con el peón de d5.',
          hacer: [{ flecha: ['c6', 'b8'] }, { marcar: ['d5'], tipo: 'zona' }],
          variantes: [
            {
              nombre: '9.a4: evitar ...b5',
              san: 'a4 Be7 Be2 O-O O-O Nd7 Kh1 f5 f4 a6 Na3 exf4 Bxf4 Ne5',
              di: 'a4 frena tu avance en el flanco de dama. Tú sigues con ...Nd7 y ...f5, y tras f4 y los cambios, tu caballo se instala en e5. Stockfish ve algo mejor a las blancas.',
            },
            {
              nombre: '9.Qf3: dama contra b7',
              san: 'Qf3 a6 Qa3 Be7 Bg5 f6 Bd2 O-O Bb4 Qd7 O-O-O Rd8',
              di: 'La dama sale a f3 y luego a a3. ...a6 la obliga a moverse, y ...f6 refuerza e5. Con Bb4 los cambios dejan la posición equilibrada.',
            },
          ],
        },
        { san: 'c4 Be7', di: 'c4 refuerza el peón de d5 y ocupa espacio. Tu alfil sale a e7 y prepara el enroque.', hacer: [{ marcar: ['c4', 'd5'], tipo: 'zona' }] },
        { san: 'Be2 O-O', di: 'Las blancas desarrollan el alfil y tú enrocas: tu rey queda a salvo. Ahora las dos partes preparan sus planes.', hacer: [{ marcar: ['g8'], tipo: 'luz' }] },
        { san: 'O-O a6', di: 'Las blancas enrocan. ...a6 ataca al caballo de b5, que debe retirarse. Tu caballo de b8 saldrá a d7 en el momento justo.', hacer: [{ marcar: ['b5'], tipo: 'x' }] },
        {
          san: 'Nc3',
          di: 'El caballo retrocede a c3 y vuelve al juego. Tu plan es ...f5: ganar espacio en el flanco de rey y preparar ...e4. Las blancas contestarán con f4.',
          hacer: [{ marcar: ['c3'], tipo: 'luz' }],
          variantes: [
            {
              nombre: '12…Nd7: el caballo primero',
              san: 'Nd7 a4 a5 Nb5 f5 f4 Bf6',
              di: 'Puedes sacar el caballo a d7 antes de ...f5. Con ...a5 frenas a las blancas en el flanco de dama y, aunque el caballo salta a b5, ...f5 y ...Bf6 te dan juego. Stockfish ve la posición pareja.',
            },
          ],
        },
        {
          san: 'f5',
          di: 'Ahora ...f5 abre el juego en el flanco de rey y prepara ...e4. Las blancas suelen responder con f4 para frenarlo.',
          hacer: [{ marcar: ['f5'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '13.f3: frenar …e4',
              san: 'f3 Bg5 Bxg5 Qxg5 Qc1 Qf6',
              di: 'f3 frena tu ...e4. Cambias alfiles con ...Bg5 y tu dama sale a f6. Stockfish ve la posición algo mejor para las blancas, pero el juego es sólido.',
            },
          ],
        },
        { san: 'f4 Bf6', di: 'f4 ataca tu peón de e5. ...Bf6 lo defiende y prepara el ataque a la columna e. Tu alfil se instala en una diagonal fuerte.', hacer: [{ flecha: ['f4', 'e5'] }, { marcar: ['f6'], tipo: 'sol' }] },
        { san: 'Kh1 Nd7', di: 'El rey blanco evita jaques a la diagonal. Tu caballo sale por fin a d7, apuntando a c5 y e5: tus piezas ya están todas bien colocadas.', hacer: [{ marcar: ['d7'], tipo: 'sol' }] },
        { san: 'a4 exf4', di: 'a4 vuelve a frenar tu plan en el flanco de dama. ...exf4 abre la columna e y deja a tu alfil de f6 como arma potente. La posición está equilibrada.', hacer: [{ marcar: ['e5'], tipo: 'zona' }] },
      ],
    },
    {
      tipo: 'explicacion',
      fen: ESTRUCTURA,
      modo: 'suelta',
      pasos: [
        { di: 'En la Sveshnikov tu peón de d6 queda algo atrasado.', hacer: [{ marcar: ['d6'], tipo: 'x' }] },
        { di: 'Por eso la casilla d5 es un hueco: un caballo blanco ahí es muy fuerte.', hacer: [{ limpiar: true }, { marcar: ['d5'], tipo: 'objetivo' }, { flecha: ['c3', 'd5'] }] },
        { di: 'A cambio, tu peón de b5 gana espacio y tus piezas son activas.', hacer: [{ limpiar: true }, { marcar: ['b5'], tipo: 'sol' }] },
        { di: 'En la Chelyabinsk aceptas peones doblados en f: tu alfil y tus piezas ganan casillas.', hacer: [{ limpiar: true }, { mover: ['g5', 'f6'] }, { mover: ['g7', 'f6'] }, { marcar: ['f6', 'f7'], tipo: 'x' }] },
        { di: 'Tu plan: ...f5, ...Be6 y cambiar el caballo de d5 para acabar con el hueco.', hacer: [{ limpiar: true }, { flecha: ['f6', 'f5'] }] },
      ],
    },
    {
      tipo: 'explicacion',
      fen: CHELYABINSK,
      modo: 'suelta',
      pasos: [
        { di: 'El caballo blanco de d5 es la pieza más fuerte de las blancas.', hacer: [{ marcar: ['d5'], tipo: 'x' }] },
        { di: 'Con ...Bxd5 lo cambias por tu alfil y eliminas el hueco.', hacer: [{ limpiar: true }, { mover: ['e6', 'd5'] }, { mover: ['e4', 'd5'] }] },
        { di: 'Después ...Ne7 ataca el peón de d5, que quedó adelantado.', hacer: [{ limpiar: true }, { mover: ['c6', 'e7'] }, { flecha: ['e7', 'd5'] }] },
        { di: 'Tus peones doblados en f quedan compensados por la actividad de tus piezas.', hacer: [{ limpiar: true }, { marcar: ['f5', 'f6'], tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'v03-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bqkb1r/ppp2ppp/2n5/3np3/8/2N2N2/PP1PPPPP/R1BQKB1R w KQkq - 2 5',
        objetivo: 'llega', pieza: 'e2', destino: 'e4', solucion: ['e2e4'],
        enunciado: 'Vista al revés (tú abajo): ataca al caballo rival con tu peón de rey y toma el centro.',
        explicacion: 'Es la jugada característica de la Sveshnikov: el peón ataca al caballo y gana espacio.',
        pistas: { 'pieza-no-corresponde': 'Usa el peón de rey, el de la columna e.', 'no-cumple-objetivo': 'El peón avanza dos casillas y ataca a un caballo.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'v03-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bqkb1r/ppp2ppp/2n5/4p3/1n2P3/2N2N2/PP1P1PPP/R1BQKB1R w KQkq - 1 6',
        objetivo: 'llega', pieza: 'd2', destino: 'd3', solucion: ['d2d3'],
        enunciado: 'Libera tu alfil y tapa una casilla clave del caballo rival con un movimiento de tu peón de dama.',
        explicacion: 'El peón tapa esa casilla y abre el camino de tu alfil.',
        pistas: { 'pieza-no-corresponde': 'Usa el peón de dama, el de la columna d.', 'no-cumple-objetivo': 'El peón de dama avanza una casilla.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Planes de la Sveshnikov',
      ejercicios: [
        {
          id: 'v03-e3', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r2q1rk1/ppp2ppp/n2b4/4p3/1P1nPP2/P1NPB3/5P1P/R2QKB1R w KQ - 3 12',
          objetivo: 'captura', destino: 'd4', solucion: ['e3d4'],
          enunciado: 'Cambia tu alfil por el caballo rival más fuerte y termina con el hueco.',
          explicacion: 'Al capturar, el hueco desaparece y se acaba la mejor pieza del rival.',
          pistas: { 'no-cumple-objetivo': 'Tu alfil ataca a un caballo rival que ocupa el centro.' },
        },
        {
          id: 'v03-e4', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r2qkb1r/ppp2ppp/n1n5/4p3/4P1b1/P1NP1N2/1P3PPP/R1BQKB1R w KQkq - 1 8',
          objetivo: 'llega', pieza: 'b2', destino: 'b4', solucion: ['b2b4'],
          enunciado: 'Gana espacio en el flanco de dama y vigila la casilla c4 con un peón.',
          explicacion: 'El peón avanza dos casillas: controla una casilla clave y gana espacio.',
          pistas: { 'pieza-no-corresponde': 'Usa el peón de la columna b.', 'no-cumple-objetivo': 'El peón de b avanza dos casillas.' },
        },
        {
          id: 'v03-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r2qkb1r/ppp2ppp/n7/4p3/1P1nP3/P1NP1b2/4BPPP/R1BQK2R w KQkq - 0 10',
          objetivo: 'llega', pieza: 'e2', destino: 'f3', solucion: ['e2f3'],
          enunciado: 'El rival cambió su alfil por tu caballo. Recaptura con tu alfil.',
          explicacion: 'El alfil recaptura: es la forma habitual en esta línea y cuida tu estructura de peones.',
          pistas: { 'pieza-no-corresponde': 'Usa el alfil que está junto a tu rey.', 'no-cumple-objetivo': 'El alfil captura en diagonal, hacia delante y a la derecha.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Conoces la Sveshnikov! Peón atrasado, piezas activas y mucho espacio.' },
  ],
};
