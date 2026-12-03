// Apertura intermedia 18: Trompowsky y Torre (blancas, 1.d4 Nf6 y alfil a g5). Estilo de las tres líneas: peones centrales.
// Línea 1, Trompowsky contra 2…Ne4: 1.d4 Nf6 2.Bg5 Ne4 3.Bf4 c5 4.f3 Qa5+ 5.c3 Nf6 6.d5 Qb6 7.Bc1 e6 8.e4 exd5 9.exd5 d6 10.c4 Be7 11.Bd3 Nbd7 12.f4 Qd8.
// Línea 2, Trompowsky contra 2…d5: 1.d4 Nf6 2.Bg5 d5 3.Bxf6 exf6 4.e3 Bd6 5.c4 dxc4 6.Bxc4 O-O 7.Nc3 Nd7 8.Qc2 c6 9.Bd3 h6 10.Nge2 Qe7 11.Ng3 g6 12.Bxg6 fxg6.
// Línea 3, Torre: 1.d4 Nf6 2.Nf3 e6 3.Bg5 c5 4.e3 d5 5.Nbd2 Nc6 6.c3 h6 7.Bh4 Bd6 8.Bd3 O-O 9.O-O e5 10.dxe5 Nxe5 11.Nxe5 Bxe5 12.f4 Bd6.
// Fuentes PGN de Eric (solo jugadas, los textos son de Capi), consultadas con tools/explorar-apertura.mjs:
//   - "The Trompowsky Attack - Move by Move" (Lakdawala): línea 1 hasta 10.c4 y 12.f4 Qd8, 6.Nd2, 3…h6 de la Torre; "Trompowsky Tactics" (JeroenW): 3…d5, 4.d5, 4…Nf6 5.dxc5 y toda la línea 2.
//   - "The Trompowsky 2nd Edition" (Davies): 4.f3 Qa5+ 5.c3 Nf6 6.Nd2.
//   - "The Torre Attack - Move by Move" (Palliser): línea 3 (Morozevich - Alekseev), 4.c3, 4…Be7 y 4…b6.
// Stockfish (prof. 18, una línea; valores desde las blancas): línea 1 termina en +1,7; línea 2 en 10…Qe7 está igualada (0,0) y tras 11…g6 12.Bxg6 fxg6 las blancas tienen +5,6 (Qxg6 gana material);
// línea 3 termina en +0,3. Variantes: 3…d5 (-0,1), 4.d5 (+0,2), 5.dxc5 (+1,2), 6.Nd2 (+0,1); 3…gxf6 (-0,1), 6…c6 (-0,4), 7.Ne2 (+0,4); 3…h6 (-0,1), 4.c3 (+0,4), 4…Be7 (+0,1), 4…b6 (+1,2).
// Recorte: la partida de la línea 2 sigue con 13.Qxg6 Qg7 14.Qxg7 Kxg7 15.Nf5+; aquí se detiene en 12…fxg6.
// Los ejercicios son jugadas de las líneas (las blancas llevan el turno en todos). Las explicaciones de Capi son originales (CC BY 4.0).

const FEN_TRAS_D4NF6 = 'rnbqkb1r/pppppppp/5n2/8/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 1 2';
const FEN_BG5_NE4 = 'rnbqkb1r/pppppppp/8/6B1/3Pn3/8/PPP1PPPP/RN1QKBNR w KQkq - 3 3'; // Trompowsky tras 2…Ne4
const FEN_BG5_D5 = 'rnbqkb1r/ppp1pppp/5n2/3p2B1/3P4/8/PPP1PPPP/RN1QKBNR w KQkq - 0 3'; // Trompowsky tras 2…d5
const FEN_TORRE_H6 = 'r1bqkb1r/pp3pp1/2n1pn1p/2pp2B1/3P4/2P1PN2/PP1N1PPP/R2QKB1R w KQkq - 0 7'; // Torre tras 6…h6
const FEN_TORRE_PLAN = 'r1bq1rk1/pp3pp1/2nbpn1p/2pp4/3P3B/2PBPN2/PP1N1PPP/R2QK2R w KQ - 4 9'; // Torre tras 8…O-O

export default {
  id: 'i18',
  numero: 18,
  titulo: 'Trompowsky y Torre',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Trompowsky y Torre',
      texto: 'Dos aperturas con la misma idea: sacar el alfil de dama a g5, antes de cerrarlo con tus propios peones, y molestar al caballo de f6.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'i18-tromp-ne4',
      titulo: 'Trompowsky contra 2…Ne4',
      cabecera: 'Trompowsky, 2…Ne4 3.Bf4 · con blancas · peones centrales',
      lado: 'w',
      intro: 'En la Trompowsky sacas el alfil a g5 en la segunda jugada. Si las negras responden con el caballo a e4, el alfil se retira a f4 y tú juegas f3 para echar al caballo. Llevas las blancas. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'd4 Nf6',
          di: 'Las blancas abren con el peón de dama y las negras sacan el caballo a f6. Desde aquí nacen las dos aperturas de esta lección.',
          hacer: [{ marcar: ['d4', 'f6'], tipo: 'zona' }],
        },
        {
          san: 'Bg5 Ne4',
          di: 'El alfil sale a g5 y apunta al caballo de f6. El caballo negro no espera: salta a e4 y ataca a tu alfil.',
          hacer: [{ flecha: ['g5', 'f6'] }, { flecha: ['e4', 'g5'] }],
        },
        {
          san: 'Bf4',
          di: 'El alfil se retira a f4 y sigue vigilando la gran diagonal. Las negras suelen pelear por el centro con c5 o con d5.',
          hacer: [{ marcar: ['f4'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '3…d5: centro de peones',
              san: 'd5 f3 Nf6 e4 dxe4 fxe4 Nxe4 Bd3 Nf6 Nf3 e6',
              di: 'Con d5 las negras ocupan el centro. Tú juegas f3 y e4 para echar al caballo; entregas un peón, pero tus piezas ganan mucho juego. Queda igualado.',
            },
          ],
        },
        {
          san: 'c5',
          di: 'c5 ataca tu peón de d4. Pero el caballo de e4 está muy adelantado y solo: eso se aprovecha en la jugada siguiente.',
          hacer: [{ flecha: ['c5', 'd4'] }],
          variantes: [
            {
              nombre: '4.d5: ganar espacio',
              san: 'd5 d6 f3 Nf6 e4 g6 c3 Bg7',
              di: 'En lugar de defender d4, avanzas d5: tu peón gana espacio y las negras se quedan con menos casillas. Con f3, e4 y c3 armas un centro firme.',
            },
          ],
        },
        {
          san: 'f3',
          di: 'f3 ataca al caballo de e4 y prepara el golpe e4. Mueves un peón del lado del rey, pero a cambio echas al caballo negro.',
          hacer: [{ flecha: ['f3', 'e4'] }],
          variantes: [
            {
              nombre: '4…Nf6: cambio en c5',
              san: 'Nf6 dxc5 Qa5+ Nc3 Qxc5 e4 d6 Qd2 a6 O-O-O',
              di: 'El caballo vuelve a f6 enseguida. Tú capturas en c5, la dama negra da jaque y, tras e4, enrocas largo con un centro muy grande. Stockfish prefiere a las blancas.',
            },
          ],
        },
        {
          san: 'Qa5+ c3',
          di: 'La dama negra da jaque desde a5. Tú tapas con c3: ese peón también protege a d4 y la dama no puede seguir molestando.',
          hacer: [{ flecha: ['a5', 'e1'] }, { marcar: ['c3'], tipo: 'sol' }],
        },
        {
          san: 'Nf6',
          di: 'El caballo negro vuelve a f6: fue y vino y perdió jugadas. Tu centro de peones sigue completo y tu alfil está bien en f4.',
          hacer: [{ marcar: ['f6'], tipo: 'zona' }],
          variantes: [
            {
              nombre: '6.Nd2: cambio de damas',
              san: 'Nd2 cxd4 Nb3 Qb6 Qxd4 Nc6 Qxb6 axb6',
              di: 'Si juegas Nd2, las negras capturan en d4 y se cambian las damas. Es una partida más tranquila y la posición queda pareja.',
            },
          ],
        },
        {
          san: 'd5 Qb6',
          di: 'd5 gana espacio y encierra un poco a las piezas negras. La dama sale a b6 y amenaza a tu peón de b2.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }, { flecha: ['b6', 'b2'] }],
        },
        {
          san: 'Bc1 e6',
          di: 'El alfil vuelve a c1 para proteger a b2. Las negras abren su juego con e6 y atacan tu peón de d5.',
          hacer: [{ marcar: ['b2'], tipo: 'luz' }, { flecha: ['e6', 'd5'] }],
        },
        {
          san: 'e4 exd5',
          di: 'e4 protege a d5 y te da un centro enorme. Las negras capturan en d5 y la columna e queda abierta.',
          hacer: [{ marcar: ['e4'], tipo: 'sol' }],
        },
        {
          san: 'exd5 d6',
          di: 'Recapturas con el peón de e y conservas un peón fuerte en d5. Las negras lo vigilan con d6 y quieren desarrollar sus piezas.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'c4 Be7',
          di: 'c4 pone otro peón al lado de d5: tu centro queda como una pared. Las negras sacan el alfil a e7 para poder enrocar.',
          hacer: [{ marcar: ['c4', 'd5'], tipo: 'zona' }],
        },
        {
          san: 'Bd3 Nbd7',
          di: 'Bd3 pone al alfil en su diagonal y deja libre el enroque. Las negras sacan el último caballo a d7.',
          hacer: [{ flecha: ['f1', 'd3'] }],
        },
        {
          san: 'f4 Qd8',
          di: 'f4 gana aún más espacio. La dama negra vuelve a casa: las blancas tienen más espacio y Stockfish las prefiere (+1,7).',
          hacer: [{ marcar: ['f4'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'i18-tromp-d5',
      titulo: 'Trompowsky contra 2…d5',
      cabecera: 'Trompowsky, 2…d5 3.Bxf6 · con blancas · peones centrales',
      lado: 'w',
      intro: 'Si las negras contestan al alfil con d5, tú lo cambias por el caballo de f6 y dejas a las negras con peones doblados. Después juntas alfil y dama contra el flanco de rey negro. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'd4 Nf6',
          di: 'Mismo comienzo: d4 y caballo a f6. Ahora el alfil sale a g5, pero las negras tienen otra respuesta.',
          hacer: [{ marcar: ['f6'], tipo: 'zona' }],
        },
        {
          san: 'Bg5 d5',
          di: 'Las negras no mueven el caballo: ocupan el centro con d5. Entonces el alfil tiene una idea clara: cambiarse por el caballo.',
          hacer: [{ flecha: ['g5', 'f6'] }, { marcar: ['d5'], tipo: 'zona' }],
        },
        {
          san: 'Bxf6',
          di: 'Bxf6 cambia tu alfil por el caballo. Las negras tienen que recapturar y su estructura de peones va a quedar dañada.',
          hacer: [{ marcar: ['f6'], tipo: 'x' }],
          variantes: [
            {
              nombre: '3…gxf6: recaptura con el peón g',
              san: 'gxf6 c4 dxc4 e3 c5 Bxc4 cxd4 exd4 Bg7',
              di: 'Recapturando con el peón de g, las negras dejan su enroque con huecos, pero ganan juego para las piezas. Atacas el centro con c4 y la partida queda pareja.',
            },
          ],
        },
        {
          san: 'exf6 e3',
          di: 'Las negras recapturan con el peón de e: ahora tienen dos peones en la columna f. Tú abres al alfil de f1 con e3.',
          hacer: [{ marcar: ['f6', 'f7'], tipo: 'x' }, { marcar: ['e3'], tipo: 'sol' }],
        },
        {
          san: 'Bd6 c4',
          di: 'El alfil negro sale a d6. Tú atacas el peón de d5 con c4: quieres cambiarlo y abrir líneas para tus piezas.',
          hacer: [{ flecha: ['c4', 'd5'] }],
        },
        {
          san: 'dxc4 Bxc4',
          di: 'Las negras se comen en c4 y tú recapturas con el alfil, que ahora apunta a f7. Todas tus piezas miran hacia el rey negro.',
          hacer: [{ flecha: ['c4', 'f7'] }],
          variantes: [
            {
              nombre: '6…c6: la dama sale a h5',
              san: 'c6 Nc3 O-O Qh5 Qe7 Nge2 Nd7',
              di: 'Con c6 las negras refuerzan el centro. Tú sacas la dama a h5 para molestar a su rey, y la partida queda pareja.',
            },
          ],
        },
        {
          san: 'O-O',
          di: 'Las negras enrocan y ponen a salvo su rey. Sus peones doblados en la columna f les quitarán casillas a sus piezas.',
          hacer: [{ marcar: ['g8'], tipo: 'luz' }],
          variantes: [
            {
              nombre: '7.Ne2: enroque largo',
              san: 'Ne2 f5 Qc2 Qf6 Nbc3 Re8 O-O-O Bf8',
              di: 'Con el caballo en e2 y la dama en c2 enrocas largo y sigues desarrollando. Stockfish da una pequeña ventaja a las blancas.',
            },
          ],
        },
        {
          san: 'Nc3 Nd7',
          di: 'Tu caballo sale a c3 y el de b8 sale a d7. Todas tus piezas van entrando en juego, una por una.',
          hacer: [{ flecha: ['b1', 'c3'] }],
        },
        {
          san: 'Qc2 c6',
          di: 'La dama sube a c2 y mira hacia h7 por la diagonal. Las negras refuerzan su centro con c6.',
          hacer: [{ flecha: ['c2', 'h7'] }],
        },
        {
          san: 'Bd3 h6',
          di: 'Alfil y dama van en la misma línea hacia h7: dos piezas apuntando a lo mismo (una batería). Las negras mueven h6.',
          hacer: [{ marcar: ['d3', 'c2'], tipo: 'sol' }],
        },
        {
          san: 'Nge2 Qe7',
          di: 'El caballo de g1 va a e2, camino de g3. La dama negra sube a e7, detrás de sus peones.',
          hacer: [{ flecha: ['g1', 'e2'] }],
        },
        {
          san: 'Ng3 g6',
          di: 'Ng3 apunta a h5 y f5. Las negras juegan g6, pero es un error: ahora puedes sacrificar el alfil en g6. ¡Mira la jugada siguiente!',
          hacer: [{ marcar: ['g6'], tipo: 'objetivo' }, { flecha: ['d3', 'g6'] }],
        },
        {
          san: 'Bxg6 fxg6',
          di: 'Bxg6 es un sacrificio que funciona: tras fxg6, Qxg6 y luego Nf5 ganan material. Stockfish ve una ventaja de más de cinco peones.',
          hacer: [{ flecha: ['c2', 'g6'] }, { marcar: ['g6'], tipo: 'x' }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'i18-torre',
      titulo: 'La Torre: 2.Nf3 e6 3.Bg5',
      cabecera: 'Ataque Torre, 3…c5 4.e3 · con blancas · peones centrales',
      lado: 'w',
      intro: 'En la Torre primero sacas el caballo a f3 y después el alfil a g5. Armas un muro de peones en c3, d4 y e3 y esperas el momento para romper con e4. Llevas las blancas. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'd4 Nf6',
          di: 'Peón de dama contra caballo a f6. El alfil de c1 todavía está libre y sale antes de cerrar la cadena de peones.',
          hacer: [{ marcar: ['c1'], tipo: 'luz' }],
        },
        {
          san: 'Nf3 e6',
          di: 'Primero el caballo a f3, que vigila e5. Las negras abren la diagonal de su alfil de f8 con e6.',
          hacer: [{ flecha: ['f3', 'e5'] }],
        },
        {
          san: 'Bg5',
          di: 'Ahora sí: el alfil sale a g5 y clava al caballo de f6 contra la dama de d8. Si el caballo se mueve, el alfil ataca a la dama.',
          hacer: [{ flecha: ['g5', 'd8'] }],
          variantes: [
            {
              nombre: '3…h6: cambio de alfil por caballo',
              san: 'h6 Bxf6 Qxf6 e4 d6 Nc3 Nd7 Qd2 a6 O-O-O Qe7',
              di: 'Con h6 las negras preguntan al alfil. Tú lo cambias por el caballo, juegas e4 y enrocas largo con la dama en d2. La partida queda pareja.',
            },
          ],
        },
        {
          san: 'c5',
          di: 'c5 es el golpe típico: ataca a tu peón de d4. Tú lo defiendes con e3, sin mover el alfil de g5.',
          hacer: [{ flecha: ['c5', 'd4'] }],
          variantes: [
            {
              nombre: '4.c3: otro orden de jugadas',
              san: 'c3 d5 e3 Nbd7 Nbd2 Be7 Bd3 b6 Ne5 Nxe5 dxe5 Nd7 Bxe7 Qxe7',
              di: 'Defiendes con c3 primero y llegas al mismo muro de peones. Tras cambios en e5 y e7 las blancas quedan un poco mejor, con más espacio.',
            },
          ],
        },
        {
          san: 'e3',
          di: 'e3 defiende a d4 y le abre camino al alfil de f1. Es la jugada que da forma a la Torre. Las negras pueden elegir varias ideas.',
          hacer: [{ marcar: ['e3'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '4…Be7: respuesta tranquila',
              san: 'Be7 Bd3 b6 O-O Bb7',
              di: 'Las negras preparan su enroque. Tú sacas el alfil a d3 y enrocas. Queda una partida pareja y tranquila.',
            },
            {
              nombre: '4…b6: avanzar d5',
              san: 'b6 d5 h6 Bxf6 Qxf6 Nc3 a6 a4 Be7',
              di: 'Si las negras juegan b6, tú avanzas d5 y cambias el alfil por el caballo. Stockfish prefiere a las blancas.',
            },
          ],
        },
        {
          san: 'd5 Nbd2',
          di: 'Las negras ocupan el centro con d5. El caballo de b1 sale a d2: apoya e4 y no estorba al peón de c.',
          hacer: [{ flecha: ['b1', 'd2'] }, { marcar: ['e4'], tipo: 'pista' }],
        },
        {
          san: 'Nc6 c3',
          di: 'El caballo negro presiona d4. Con c3 lo defiendes con un peón: c3, d4 y e3 forman un muro muy firme.',
          hacer: [{ marcar: ['c3', 'd4', 'e3'], tipo: 'zona' }],
        },
        {
          san: 'h6 Bh4',
          di: 'h6 le pregunta al alfil qué va a hacer. Con Bh4 mantienes la clavada sobre el caballo de f6 y no cambias tu alfil.',
          hacer: [{ flecha: ['g5', 'h4'] }],
        },
        {
          san: 'Bd6 Bd3',
          di: 'Las negras sacan el alfil a d6. El tuyo sale a d3 y apunta al enroque negro, donde está su rey.',
          hacer: [{ flecha: ['d3', 'h7'] }],
        },
        {
          san: 'O-O O-O',
          di: 'Los dos bandos enrocan: reyes a salvo. Ahora empieza la lucha por el centro, y las negras van a romper con e5.',
          hacer: [{ marcar: ['g1', 'g8'], tipo: 'luz' }],
        },
        {
          san: 'e5 dxe5',
          di: 'Las negras avanzan e5 para abrir el juego y liberar a sus piezas. Tú capturas con el peón de d4.',
          hacer: [{ marcar: ['e5'], tipo: 'x' }],
        },
        {
          san: 'Nxe5 Nxe5',
          di: 'Las negras recapturan con el caballo y tú cambias caballos: el tuyo de f3 captura en e5.',
          hacer: [{ marcar: ['e5'], tipo: 'zona' }],
        },
        {
          san: 'Bxe5 f4',
          di: 'El alfil negro recaptura en e5. Tú juegas f4 y lo echas de ahí: ganas espacio y preparas el golpe e4.',
          hacer: [{ flecha: ['f4', 'e5'] }],
        },
        {
          san: 'Bd6',
          di: 'El alfil negro retrocede a d6. La partida está casi igual, con un poco de ventaja para las blancas: más espacio y piezas listas.',
          hacer: [{ marcar: ['d6'], tipo: 'luz' }],
        },
      ],
    },
    {
      tipo: 'explicacion',
      fen: FEN_TORRE_PLAN,
      modo: 'suelta',
      pasos: [
        { di: 'Tu alfil de h4 clava al caballo de f6 contra la dama: es el sello de esta apertura.', hacer: [{ flecha: ['h4', 'f6'] }, { marcar: ['d8'], tipo: 'objetivo' }] },
        { di: 'Tus peones c3, d4 y e3 forman un muro sólido que protege el centro.', hacer: [{ limpiar: true }, { marcar: ['c3', 'd4', 'e3'], tipo: 'zona' }] },
        { di: 'Tu plan: preparar e4 con el caballo de d2 y el alfil de d3 detrás.', hacer: [{ limpiar: true }, { flecha: ['e3', 'e4'] }, { marcar: ['d2', 'd3'], tipo: 'sol' }] },
        { di: 'El plan de las negras: romper con e5 para liberar a sus piezas.', hacer: [{ limpiar: true }, { flecha: ['e6', 'e5'] }] },
        { di: 'Tu alfil de d3 apunta a h7, justo frente al rey negro enrocado.', hacer: [{ limpiar: true }, { flecha: ['d3', 'h7'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'i18-e1', tipo: 'mueve', modo: 'ajedrez', fen: FEN_TRAS_D4NF6,
        objetivo: 'llega', pieza: 'c1', destino: 'g5', solucion: ['c1g5'],
        enunciado: 'Es el sello de la Trompowsky: saca el alfil de dama a g5 y ataca al caballo.',
        explicacion: 'Bg5 sale antes de cerrar la cadena de peones y presiona a f6.',
        pistas: {
          'pieza-no-corresponde': 'Usa el alfil que corre por las casillas oscuras desde c1.',
          'no-cumple-objetivo': 'El alfil viaja en diagonal, tres casillas, hasta g5.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Las ideas del alfil de g5',
      ejercicios: [
        {
          id: 'i18-e2', tipo: 'mueve', modo: 'ajedrez', fen: FEN_BG5_NE4,
          objetivo: 'llega', pieza: 'g5', destino: 'f4', solucion: ['g5f4'],
          enunciado: 'El caballo negro ataca a tu alfil. Retíralo a una casilla segura de la diagonal.',
          explicacion: 'Bf4 conserva el alfil y sigue vigilando la gran diagonal.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el alfil de g5, el que está siendo atacado.',
            'no-cumple-objetivo': 'Retrocede una casilla en diagonal, hacia f4.',
          },
        },
        {
          id: 'i18-e3', tipo: 'mueve', modo: 'ajedrez', fen: FEN_BG5_D5,
          objetivo: 'llega', pieza: 'g5', destino: 'f6', solucion: ['g5f6'],
          enunciado: 'Las negras jugaron d5. Cambia tu alfil por el caballo de f6.',
          explicacion: 'Bxf6 daña la estructura de peones negra: quedarán doblados.',
          pistas: {
            'pieza-no-corresponde': 'Usa el alfil de g5 para capturar.',
            'no-cumple-objetivo': 'El alfil captura al caballo, una casilla en diagonal: f6.',
          },
        },
        {
          id: 'i18-e4', tipo: 'mueve', modo: 'ajedrez', fen: FEN_TORRE_H6,
          objetivo: 'llega', pieza: 'g5', destino: 'h4', solucion: ['g5h4'],
          enunciado: 'Las negras preguntan con h6. Retira el alfil sin cambiarlo y sigue clavando.',
          explicacion: 'Bh4 mantiene la clavada del caballo de f6 contra la dama.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el alfil de g5, el que está siendo atacado por el peón.',
            'no-cumple-objetivo': 'Retrocede una casilla en diagonal, hacia el borde: h4.',
          },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces la Trompowsky y la Torre! El alfil a g5, un centro sólido y el golpe e4 cuando llegue el momento.' },
  ],
};
