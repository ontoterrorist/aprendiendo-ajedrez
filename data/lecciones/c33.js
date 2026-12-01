// Partida clásica 33: Frank Marshall – Emanuel Lasker, match por el título mundial, 1907 (encabezado del PGN: "World Championship 7th", 1907.??.??), 0-1 en 42 jugadas (84 plies).
// Elección documentada: entre las partidas Marshall–Lasker de 1907 del índice (hay varias, también tablas, y una de 98 plies) elegí esta porque es filuda y tiene una idea
// que un niño recuerda: Marshall desvía una torre con un sacrificio de caballo (Nxf7), Lasker contraataca con la dama y con un sacrificio de caballo (Nf3).
// Fuente de las jugadas: PGN "World Championship 7th" de la colección (Marshall – Lasker, 84 plies). El PGN termina en 42...Rf5, no declara resultado ni abandono en el texto de jugadas.
// Comprobado con Stockfish: 32...Qxf4+ es la mejor, 38...Qxh3+ es la única que mantiene (las demás pierden), 41.Qd8+ aún es igualada y 42.Rf1 es el error (mejor 42.Rb2); tras 42...Rf5 las negras ganan (mate en 5).
// La línea muestra las jugadas 21 a 42 desde un FEN (las 20 primeras fueron un gambito de dama rehusado con 4.Bg5 Be7 y 6.Bxe7 Qxe7).
// Lleva el color del ganador: las negras (lado 'b'). Los ejercicios están volteados (colores cambiados). Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c33',
  numero: 33,
  titulo: 'Marshall – Lasker',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Marshall – Lasker',
      texto: '1907, match por el título mundial. Un caballo se sacrifica, la dama contraataca, y el rey blanco se queda sin sitio.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c33-linea',
      titulo: 'Un contraataque con la dama y un sacrificio',
      cabecera: 'Marshall – Lasker · Match por el título mundial, 1907',
      fen: '4rnk1/pbq1rppp/1p6/2ppNB2/3P4/2P1P1Q1/P4PPP/1R3RK1 w - - 10 21',
      lado: 'b',
      intro: 'En el match por el título mundial de 1907, Frank Marshall jugó con blancas contra Emanuel Lasker, y ganó Lasker en 42 jugadas. Vemos desde la jugada 21: el caballo blanco de e5 y el alfil de f5 apuntan al rey negro.',
      pasos: [
        {
          san: 'f4 Bc8',
          di: 'Marshall empuja f4 para apoyar a su caballo de e5. Lasker lleva el alfil a c8: quiere cambiarlo por el alfil blanco que apunta a su rey.',
          hacer: [{ flecha: ['f4', 'e5'] }],
        },
        {
          san: 'Bxc8 Rxc8',
          di: 'Cambio de alfiles. Lasker recaptura con la torre y la deja en c8, en una columna donde pronto habrá trabajo.',
        },
        {
          san: 'Qf3 Qd6',
          di: 'La dama blanca apunta al peón de d5. Lasker pone su dama en d6: protege a d5 y está bien colocada en el centro.',
        },
        {
          san: 'Rfc1 Rec7',
          di: 'Marshall pone una torre en c1 para vigilar la columna c. Lasker responde con las dos torres juntas en la columna c: una protege a la otra.',
          hacer: [{ marcar: ['c7', 'c8'], tipo: 'zona' }],
        },
        {
          san: 'h3 h6',
          di: 'Los dos hacen una jugada tranquila de peón: h3 y h6 le dan al rey una casilla de escape si hay jaques.',
        },
        {
          san: 'Kh2 Nh7',
          di: 'El rey blanco sale de la fila de atrás. El caballo negro va a h7 para después saltar a f6 y estar más cerca del centro.',
        },
        {
          san: 'Qh5 Nf6',
          di: 'La dama blanca sube a h5, pero el caballo negro vuelve a f6 y le pega a la dama.',
        },
        {
          san: 'Qf5 cxd4',
          di: 'La dama se va a f5 y ataca a la torre de c8, que está protegida por la otra torre. Lasker se come en d4 y abre la columna c para sus torres.',
          hacer: [{ flecha: ['f5', 'c8'] }],
        },
        {
          san: 'exd4 Ne4',
          di: 'El peón blanco recaptura. Lasker salta con el caballo a e4: un puesto fuerte desde el que mira las casillas f2, d2 y g3.',
        },
        {
          san: 'Nxf7 Rxf7',
          di: 'Marshall sacrifica su caballo en f7. La torre negra de c7 tiene que recapturar... y deja sola a la torre de c8. Se llama desviar: sacar a una pieza de su trabajo.',
          hacer: [{ marcar: ['c8'], tipo: 'x' }],
        },
        {
          san: 'Qxc8+ Rf8',
          di: 'La dama blanca se come la torre de c8 con jaque. Lasker bloquea con la otra torre en f8. Las blancas tienen más material, pero su rey se ha quedado sin escudo.',
        },
        {
          san: 'Qb7 Qxf4+',
          di: 'La dama blanca va a b7 y amenaza al peón de a7. Lasker no se asusta: su dama se come el peón de f4 con jaque. Stockfish dice que es la mejor jugada.',
          hacer: [{ flecha: ['d6', 'f4'] }],
        },
        {
          san: 'Kg1 Qg5',
          di: 'El rey blanco se va a g1. La dama negra vuelve a g5: desde ahí apunta al rey y vigila la diagonal.',
        },
        {
          san: 'Kh2 Qg3+',
          di: 'El rey vuelve a h2 y la dama le da jaque desde g3. Ahora el rey solo tiene una salida: volver a g1.',
        },
        {
          san: 'Kg1 Nd2',
          di: 'El caballo salta a d2 y ataca a la torre blanca de f1. También prepara un salto a f3, ¡con una amenaza muy fuerte!',
          hacer: [{ flecha: ['e4', 'd2'] }, { flecha: ['d2', 'f1'] }],
        },
        {
          san: 'Qxd5+ Kh8',
          di: 'La dama blanca captura el peón de d5 con jaque. El rey negro se va a h8, la esquina.',
        },
        {
          san: 'Kh1 Nf3',
          di: 'El rey blanco sube a h1. Lasker ofrece el caballo en f3: si lo capturan, se abre el camino para la dama negra.',
          hacer: [{ marcar: ['f3'], tipo: 'sol' }],
        },
        {
          san: 'gxf3 Qxh3+',
          di: 'El peón de g2 captura el caballo y deja al rey sin su escudo. La dama negra se come el peón de h3 con jaque.',
        },
        {
          san: 'Kg1 Qg3+',
          di: 'El rey va a g1 y la dama negra da jaque otra vez en g3. Las blancas no pueden esconderse: solo les queda volver a h1.',
        },
        {
          san: 'Kh1 Rf4',
          di: 'La torre negra sale a f4 y entra al ataque. Ahora las negras amenazan con mover la torre a h4 con jaque.',
          hacer: [{ flecha: ['f8', 'f4'] }],
        },
        {
          san: 'Qd8+ Kh7',
          di: 'Marshall da jaque con la dama en d8. Lasker mueve el rey a h7. Stockfish ve la posición todavía igualada, pero al blanco le queda poco margen.',
        },
        {
          san: 'Rf1 Rf5',
          di: 'Aquí Rf1 es el error: era mejor Rb2. Lasker mueve la torre a f5 y amenaza llevarla a h5. Stockfish dice que las negras ganan, con mate en cinco jugadas.',
          hacer: [{ flecha: ['f5', 'h5'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c33-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '1rr5/p5pk/2p4p/3pNp2/3P4/1P1Q3P/Pq4P1/5RK1 w - - 2 32',
        objetivo: 'llega', pieza: 'd3', destino: 'f5', solucion: ['d3f5'],
        enunciado: 'Colores cambiados: eres Lasker (con blancas). Tu dama puede comerse un peón y dar jaque a la vez. ¡Hazlo!',
        explicacion: 'Qxf5+: la dama captura el peón con jaque. Es la mejor jugada, según Stockfish.',
        pistas: { 'no-cumple-objetivo': 'Tu dama puede capturar el peón de f5, en diagonal, y da jaque al rey.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c33-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '1rr4k/p2N2p1/2p3Qp/3p4/3q4/1P5P/P5P1/5R1K w - - 2 37',
        objetivo: 'llega', pieza: 'd7', destino: 'f6', solucion: ['d7f6'],
        enunciado: 'Colores cambiados: eres Lasker (con blancas). Ofrece tu caballo para abrir el camino de tu dama hacia el rey.',
        explicacion: 'Nf6: el caballo se ofrece para abrir el camino a los jaques de la dama. Es la idea que jugó Lasker.',
        pistas: { 'no-cumple-objetivo': 'Lleva el caballo de d7 a f6, cerca del rey rival.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c33-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '1rr4k/p7/2p2pQp/3p4/3q4/1P5P/P5P1/5R1K w - - 0 38',
        objetivo: 'captura', destino: 'h6', solucion: ['g6h6'],
        enunciado: 'Colores cambiados: eres Lasker (con blancas). Tu dama puede capturar con jaque. Mantiene el ataque.',
        explicacion: 'Qxh6+: la dama toma el peón con jaque. Las otras jugadas pierden, según Stockfish.',
        pistas: { 'no-cumple-objetivo': 'Tu dama de g6 puede capturar el peón de h6 y dar jaque.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces el contraataque de Lasker contra Marshall!' },
  ],
};
