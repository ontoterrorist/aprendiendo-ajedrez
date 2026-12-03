// Apertura intermedia 8: Catalana (blancas). Sistema 1.d4 Nf6 2.c4 e6 3.g3 d5 4.Bg2 Be7 5.Nf3 O-O 6.O-O. Estilo de las dos líneas: fianchetto y peones centrales.
// Línea 1, Catalana Abierta (6…dxc4 7.Qc2 a6 8.a4 Bd7 9.Qxc4 Bc6 10.Bg5 Nbd7 11.Nc3 h6 12.Bxf6 Nxf6).
// Línea 2, Catalana Cerrada (6…Nbd7 7.Qc2 c6 8.Nbd2 b6 9.e4 dxe4 10.Nxe4 Nxe4 11.Qxe4 Bb7 12.Rd1 Qc8).
// Fuentes PGN de Eric (solo jugadas, los textos son de Capi), consultadas con tools/explorar-apertura.mjs:
//   - Nigel Davies, "Play the Catalan" (8.a4 Bd7 9.Qxc4 Bc6 10.Bg5; 8.Qxc4 b5 9.Qc2 Bb7 10.Bd2; 8.a4 c5 9.dxc5 Nc6 10.Be3; 7.Ne5 Nc6 8.Nxc6; sistema cerrado 7.Qc2 c6 8.Nbd2 b6 9.e4).
//   - Srinath Narayanan, "Lifetime Repertoires: The Catalan" (10.Bg5 Nbd7 11.Nc3 h6 12.Bxf6 Nxf6; cerrada 9.e4 dxe4 10.Nxe4 Nxe4 11.Qxe4 Bb7 12.Rd1 Qc8; 9…Bb7 10.e5 Ne8 11.cxd5 exd5; 9…dxc4 10.Nxc4 Bb7 11.Bf4 c5).
//   - Cursos de Catalana de la carpeta (4…dxc4 5.Nf3 a6 6.O-O; 7.Ne5 Nc6 8.Nxc6 bxc6 9.Na3).
// Stockfish (prof. 14): todas las posiciones quedan entre +0,1 y +0,7 para las blancas (la ligera ventaja normal de esta apertura),
// sin ninguna jugada que pierda material; por eso los textos hablan de presión y paciencia, nunca de ventajas decisivas.
// Los ejercicios son jugadas de la partida real (las blancas llevan el turno en todos).

const FEN_ANTES_BG2 = 'rnbqkb1r/ppp2ppp/4pn2/3p4/2PP4/6P1/PP2PP1P/RNBQKBNR w KQkq - 0 4';
const FEN_ANTES_QC2 = 'rnbq1rk1/ppp1bppp/4pn2/8/2pP4/5NP1/PP2PPBP/RNBQ1RK1 w - - 0 7';
const FEN_ANTES_QXC4 = 'rn1q1rk1/1ppbbppp/p3pn2/8/P1pP4/5NP1/1PQ1PPBP/RNB2RK1 w - - 1 9';
const FEN_CERRADA = 'r1bq1rk1/p2nbppp/1pp1pn2/3p4/2PP4/5NP1/PPQNPPBP/R1B2RK1 w - - 0 9'; // tras 8…b6: toca e4

// Los primeros pasos son iguales en las dos líneas: se definen una vez (DRY).
const COMUN = [
  {
    san: 'd4 Nf6 c4 e6',
    di: 'Abres con d4 y c4: dos peones que toman espacio en el centro. Las negras sacan el caballo y juegan e6, y piensan en d5 para tener una posición sólida.',
    hacer: [{ marcar: ['d4', 'c4'], tipo: 'zona' }],
  },
  {
    san: 'g3 d5',
    di: 'Aquí empieza lo tuyo: g3 prepara el fianchetto, que es poner el alfil de lado, en g2. Las negras plantan su peón en d5 y pelean por el centro.',
    hacer: [{ marcar: ['g3'], tipo: 'zona' }, { marcar: ['d5'], tipo: 'x' }],
  },
  {
    san: 'Bg2',
    di: 'Tu alfil se instala en g2 y mira por la diagonal larga hasta la esquina a8. Desde allí presiona d5 y el flanco de dama negro sin mover más peones.',
    hacer: [{ flecha: ['g2', 'a8'] }],
    variantes: [
      {
        nombre: '¿Y si 4…dxc4?',
        san: 'dxc4 Nf3 a6 O-O',
        di: 'Las negras toman el peón enseguida: es la Catalana Abierta. Tú no te apuras; sacas el caballo, enrocas y tu alfil de g2 sigue presionando mientras te preparas para recuperar el peón.',
      },
    ],
  },
  {
    san: 'Be7 Nf3',
    di: 'Las negras desarrollan el alfil y tú el caballo de g1: protege el centro y deja listo el enroque. Tu estructura es tranquila y no tiene puntos débiles.',
    hacer: [{ flecha: ['f3', 'e5'] }],
  },
  {
    san: 'O-O O-O',
    di: 'Los dos reyes se enrocan. El tuyo queda protegido por el alfil de g2 y los peones f, g y h: el fianchetto es también un escudo para el rey.',
    hacer: [{ marcar: ['g1', 'g2'], tipo: 'luz' }],
  },
];

// Solo en la línea cerrada: la alternativa 6…dxc4 es la línea abierta.
const VARIANTE_ABIERTA = {
  nombre: '¿Y si 6…dxc4?',
  san: 'dxc4 Qc2 a6 a4',
  di: 'Es la Catalana Abierta de la línea anterior: tú juegas Qc2, preparas a4 y recuperas el peón de c4 en poco tiempo.',
};

export default {
  id: 'i08',
  numero: 8,
  titulo: 'Catalana',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Catalana',
      texto: 'Tu alfil se esconde en g2 y vigila la diagonal más larga del tablero. Es una apertura de paciencia: presionas, recuperas el peón y juegas con ventaja de espacio.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'i08-abierta',
      titulo: 'Abierta: 6…dxc4',
      cabecera: 'Catalana Abierta · Blancas · fianchetto y peones centrales',
      lado: 'w',
      intro: 'Las negras se llevan el peón de c4, pero no pueden defenderlo para siempre. Tu plan: dama a c2, a4 para impedir b5 y recuperar el peón. ¡Dale a Siguiente!',
      pasos: [
        ...COMUN,
        {
          san: 'dxc4',
          di: 'Las negras capturan en c4: ganan un peón, pero lo dejan en una casilla difícil de defender. Tu alfil de g2 y tu dama van a presionar esa casilla.',
          hacer: [{ marcar: ['c4'], tipo: 'objetivo' }],
          variantes: [
            {
              nombre: '¿Y si 7.Ne5?',
              san: 'Ne5 Nc6 Nxc6 bxc6 Na3',
              di: 'Ne5 cambia un caballo y deja peones doblados en c6 y c7 a las negras. Con Na3 el otro caballo apunta al peón de c4 para recuperarlo.',
            },
          ],
        },
        {
          san: 'Qc2 a6',
          di: 'La dama va a c2 y mira el peón de c4. Con a6 las negras preparan b5 para defenderlo y quedarse con el peón extra.',
          hacer: [{ flecha: ['c2', 'c4'] }, { marcar: ['b5'], tipo: 'x' }],
          variantes: [
            {
              nombre: '¿Y si 8.Qxc4?',
              san: 'Qxc4 b5 Qc2 Bb7 Bd2',
              di: 'Recuperas el peón al instante. Las negras avanzan b5 y echan a tu dama hacia atrás, pero tu alfil de g2 apunta a b7 y Bd2 desarrolla una pieza más.',
            },
          ],
        },
        {
          san: 'a4',
          di: 'a4 es la jugada clave: frena el avance b5 y deja el peón de c4 sin defensa. Sin ese peón en b5, las negras no tienen cómo conservarlo.',
          hacer: [{ marcar: ['a4'], tipo: 'sol' }, { marcar: ['b5'], tipo: 'x' }],
          variantes: [
            {
              nombre: '¿Y si 8…c5?',
              san: 'c5 dxc5 Nc6 Be3',
              di: 'Las negras responden en el centro con c5. Tú capturas dxc5 y sacas el alfil a e3 para seguir desarrollando tus piezas.',
            },
            {
              nombre: '¿Y si 8…Nc6?',
              san: 'Nc6 Qxc4',
              di: 'El caballo ataca d4, pero tú simplemente recuperas el peón con la dama. El material queda igualado y tu centro sigue firme.',
            },
          ],
        },
        {
          san: 'Bd7 Qxc4',
          di: 'Las negras preparan Bc6 para cambiar tu alfil de g2. Tú recuperas el peón con Qxc4: material igual otra vez, y tú con más espacio en el centro.',
          hacer: [{ marcar: ['c4'], tipo: 'x' }],
        },
        {
          san: 'Bc6 Bg5',
          di: 'El alfil negro mira a g2 y quiere cambiarlo. Tú sacas tu alfil de c1 a g5, que presiona el caballo de f6, el defensor del rey negro.',
          hacer: [{ flecha: ['c6', 'g2'] }, { flecha: ['g5', 'f6'] }],
        },
        {
          san: 'Nbd7 Nc3',
          di: 'Las negras suman el otro caballo y tú completas tu desarrollo con Nc3. Ahora todas tus piezas menores miran al centro y la torre ya es útil.',
          hacer: [{ marcar: ['c3'], tipo: 'luz' }],
        },
        {
          san: 'h6 Bxf6 Nxf6',
          di: 'Con h6 las negras preguntan al alfil. Lo cambias por el caballo de f6 y la posición queda igualada y sana. Desde aquí se juega con paciencia, con tu alfil largo vigilando.',
          hacer: [{ marcar: ['g2'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'i08-cerrada',
      titulo: 'Cerrada: 6…Nbd7',
      cabecera: 'Catalana Cerrada · Blancas · fianchetto y peones centrales',
      lado: 'w',
      intro: 'Aquí las negras no capturan en c4 y mantienen el centro tenso. Tú sigues con el fianchetto y preparas el avance e4 para ganar espacio. ¡Dale a Siguiente!',
      pasos: [
        ...COMUN.slice(0, -1),
        { ...COMUN.at(-1), variantes: [VARIANTE_ABIERTA] },
        {
          san: 'Nbd7 Qc2',
          di: 'Las negras desarrollan el caballo de b8 a d7: apoya e5 y c5. Tú pones la dama en c2, desde donde apoya a la vez el avance e4 y el peón de c4.',
          hacer: [{ flecha: ['c2', 'e4'] }],
        },
        {
          san: 'c6 Nbd2',
          di: 'Con c6 las negras protegen d5 con un peón. Tú sacas el caballo de b1 a d2: así apoya el avance e4 y no estorba a tu alfil de g2.',
          hacer: [{ marcar: ['d2'], tipo: 'luz' }],
        },
        {
          san: 'b6 e4',
          di: 'Las negras preparan su alfil en b7 con b6. Tú das el golpe central: e4 abre el tablero y libera la diagonal de tu alfil de g2.',
          hacer: [{ flecha: ['e2', 'e4'] }, { flecha: ['g2', 'b7'] }],
          variantes: [
            {
              nombre: '¿Y si 9…Bb7?',
              san: 'Bb7 e5 Ne8 cxd5 exd5',
              di: 'Con e5 empujas al caballo hacia e8 y ganas espacio. Después cambias en d5 y tu centro avanzado limita a las piezas negras.',
            },
            {
              nombre: '¿Y si 9…dxc4?',
              san: 'dxc4 Nxc4 Bb7 Bf4 c5',
              di: 'Las negras capturan, pero tú recuperas con Nxc4 y desarrollas el alfil a f4 con presión. La partida sigue pareja.',
            },
          ],
        },
        {
          san: 'dxe4 Nxe4',
          di: 'Las negras toman el peón de e4 y tú recapturas con el caballo. Tus piezas quedan activas y el centro se abre justo como querías.',
          hacer: [{ marcar: ['e4'], tipo: 'sol' }],
        },
        {
          san: 'Nxe4 Qxe4',
          di: 'Se cambian los caballos y recapturas con la dama: ahora centraliza en e4 y mira hacia b7 junto con tu alfil de g2. Eso ya es mucha presión.',
          hacer: [{ marcar: ['e4'], tipo: 'sol' }, { flecha: ['e4', 'b7'] }],
        },
        {
          san: 'Bb7 Rd1',
          di: 'Las negras ponen su alfil en b7 frente a tu alfil y tu dama. Tú pasas la torre a d1: presiona la columna d, donde está el peón de d4 y las piezas negras.',
          hacer: [{ marcar: ['d1', 'd4'], tipo: 'luz' }],
        },
        {
          san: 'Qc8',
          di: 'La dama negra sale a c8 para defender b7 y liberar su juego. Tienes un pequeño plus de espacio y más actividad; es una posición cómoda para jugar con paciencia.',
          hacer: [{ marcar: ['c8'], tipo: 'x' }],
        },
      ],
    },
    {
      tipo: 'explicacion',
      fen: FEN_CERRADA,
      modo: 'suelta',
      pasos: [
        { di: 'Tu alfil de g2 apunta a b7 y c6: aquí presiona todo el flanco de dama negro.', hacer: [{ flecha: ['g2', 'b7'] }] },
        { di: 'Los peones de d4 y c4 sujetan el centro. Tu dama de c2 apoya a e4.', hacer: [{ limpiar: true }, { marcar: ['d4', 'c4'], tipo: 'zona' }, { flecha: ['c2', 'e4'] }] },
        { di: 'Tu plan: romper con e4 para abrir la diagonal de tu alfil.', hacer: [{ limpiar: true }, { flecha: ['e2', 'e4'] }] },
        { di: 'Las negras quieren liberarse con ...c5 o con ...dxc4.', hacer: [{ limpiar: true }, { marcar: ['c5', 'c4'], tipo: 'x' }] },
        { di: 'Cuando el centro se abra, tu alfil de g2 será tu mejor pieza.', hacer: [{ limpiar: true }, { marcar: ['g2'], tipo: 'sol' }, { flecha: ['g2', 'a8'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'i08-e1', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_BG2,
        objetivo: 'llega', pieza: 'f1', destino: 'g2', solucion: ['f1g2'],
        enunciado: 'El fianchetto: pon el alfil en la casilla de la diagonal larga.',
        explicacion: 'Bg2 vigila la diagonal larga hasta a8 y protege el enroque.',
        pistas: { 'no-cumple-objetivo': 'Tu alfil de casillas blancas sale por la casilla detrás del peón de g.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'El plan de la Catalana',
      ejercicios: [
        {
          id: 'i08-e2', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_QC2,
          objetivo: 'llega', pieza: 'd1', destino: 'c2', solucion: ['d1c2'],
          enunciado: 'Las negras tomaron en c4. Presiona ese peón con la dama.',
          explicacion: 'Qc2 mira el peón de c4 y prepara a4 para recuperarlo.',
          pistas: { 'no-cumple-objetivo': 'Tu dama avanza una casilla en diagonal y queda detrás de c4.' },
        },
        {
          id: 'i08-e3', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_QXC4,
          objetivo: 'llega', pieza: 'c2', destino: 'c4', solucion: ['c2c4'],
          enunciado: 'Recupera el peón que las negras te habían ganado.',
          explicacion: 'Qxc4: el peón extra de las negras ya no tiene defensa.',
          pistas: { 'no-cumple-objetivo': 'La dama de c2 puede subir por su columna y capturar.' },
        },
        {
          id: 'i08-e4', tipo: 'mueve', modo: 'ajedrez', fen: FEN_CERRADA,
          objetivo: 'llega', pieza: 'e2', destino: 'e4', solucion: ['e2e4'],
          enunciado: 'Hora de abrir el juego: avanza el peón de e dos casillas.',
          explicacion: 'e4 abre la diagonal del alfil de g2 y gana espacio.',
          pistas: { 'no-cumple-objetivo': 'El peón central que sigue en casa debe dar el golpe.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces la Catalana! Sabes cuándo recuperar el peón con paciencia y cuándo romper con e4 en la línea cerrada.' },
  ],
};
