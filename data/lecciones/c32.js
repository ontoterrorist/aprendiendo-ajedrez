// Partida clásica 32: Harry Nelson Pillsbury – Emanuel Lasker, San Petersburgo, 4 de enero de 1896 (encabezado del PGN: "St Petersburg Four Masters", 1896.01.04), 0-1 en 32 jugadas.
// Elección documentada: una partida famosa de Lasker con enroques opuestos y una cacería de rey que termina en mate. Idea que un niño recuerda: sacrificar una torre
// para abrir el camino hacia el rey rival y rematar con la dama y el alfil juntos.
// Fuente de las jugadas: "Chapter 13. Opposite Side Castling Positions.pgn" del curso de Sanikidze (Grandmaster's Planning), 32 jugadas completas y legales.
// Hay otras partidas Pillsbury–Lasker de 1896 en el índice (Núremberg, 99 plies; un fragmento de 27 plies): no son esta.
// Comprobado con Stockfish: 20...Qb6+ es la mejor (+4 para Lasker frente a -5 de las demás), 29...b5+ da mate en 4 y 31...Bd8+ es la única que gana (mate en 2).
// Lleva el color del ganador: las negras (lado 'b'). Los ejercicios están volteados (colores cambiados). Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c32',
  numero: 32,
  titulo: 'Pillsbury – Lasker',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Pillsbury – Lasker',
      texto: 'San Petersburgo, 1896. Cada rey enroca para un lado distinto, y una torre se sacrifica para cazar al rey blanco.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c32-linea',
      titulo: 'La caza del rey blanco',
      cabecera: 'Pillsbury – Lasker · San Petersburgo, 1896',
      lado: 'b',
      final: 'mate',
      intro: 'En San Petersburgo, en 1896, Emanuel Lasker ganó con negras a Harry Pillsbury en 32 jugadas. Los dos reyes enrocaron a lados contrarios, así que cada uno atacó al rey del otro. Mira cómo termina: un mate con alfil.',
      pasos: [
        {
          san: 'd4 d5 c4 e6',
          di: 'Pillsbury abre con los peones de dama, d4 y c4. Lasker se defiende con d5 y e6, que cuidan bien el centro. Todavía nadie ataca a nadie.',
        },
        {
          san: 'Nc3 Nf6 Nf3 c5',
          di: 'Los dos sacan sus caballos. Después Lasker juega c5 para pelear por el centro con un peón del lado de la dama.',
        },
        {
          san: 'Bg5 cxd4',
          di: 'El alfil blanco sale a g5 y clava al caballo de f6. Las negras cambian un peón: cxd4 se lleva el peón blanco de d4.',
        },
        {
          san: 'Qxd4 Nc6',
          di: 'La dama blanca recupera el peón en d4. Lasker saca el caballo a c6 y le pega a la dama: la va a obligar a moverse.',
        },
        {
          san: 'Qh4 Be7',
          di: 'La dama se va a h4 y mira el lado del rey negro. Lasker responde con el alfil a e7, que protege al caballo clavado.',
        },
        {
          san: 'O-O-O Qa5',
          di: 'Pillsbury enroca largo: su rey queda en el lado de la dama. Lasker pone su dama en a5, y desde ahí apunta al rey blanco y al caballo de c3.',
          hacer: [{ flecha: ['a5', 'c3'] }],
        },
        {
          san: 'e3 Bd7',
          di: 'Las blancas abren camino al alfil de f1 con e3. Las negras sacan el alfil a d7 para terminar de colocar sus piezas.',
        },
        {
          san: 'Kb1 h6',
          di: 'El rey blanco se pone en b1, un poquito más escondido. Lasker pregunta al alfil de g5 con h6: ¿te quedas o te cambias?',
        },
        {
          san: 'cxd5 exd5',
          di: 'Cambio de peones en d5. Ahora la columna c, la de las torres, se queda abierta: eso va a importar para el ataque contra el rey blanco.',
          hacer: [{ marcar: ['c1', 'c8'], tipo: 'zona' }],
        },
        {
          san: 'Nd4 O-O',
          di: 'El caballo blanco salta a d4 y Lasker enroca corto. Ahora los dos reyes están en lados opuestos: cada bando va a atacar al otro.',
        },
        {
          san: 'Bxf6 Bxf6',
          di: 'Cambio de alfil por caballo en f6. Las negras recapturan con el alfil de e7, que ahora mira la diagonal hacia d4.',
        },
        {
          san: 'Qh5 Nxd4',
          di: 'La dama blanca sube a h5, pero Lasker no se asusta: cambia caballos en d4.',
        },
        {
          san: 'exd4 Be6',
          di: 'El peón recaptura. Lasker coloca su alfil en e6, que protege al peón de d5.',
        },
        {
          san: 'f4 Rac8',
          di: 'Pillsbury avanza el peón de f4 para atacar. Lasker coloca una torre en c8, en la columna abierta, frente al caballo de c3 y al rey blanco.',
          hacer: [{ marcar: ['c8'], tipo: 'sol' }],
        },
        {
          san: 'f5 Rxc3',
          di: 'f5 ataca al alfil de e6, pero Lasker no lo retira: ¡la torre toma el caballo de c3! Así rompe el escudo de peones que cuidaba al rey blanco.',
          hacer: [{ flecha: ['c8', 'c3'] }],
        },
        {
          san: 'fxe6 Ra3',
          di: 'El peón blanco se come al alfil. Lasker pone la torre en a3, justo al lado del rey blanco, y mantiene el ataque.',
        },
        {
          san: 'exf7+ Rxf7',
          di: 'El peón toma en f7 con jaque y la torre negra recaptura en f7. Las blancas tienen más material, pero su rey está muy abierto. Y Lasker sabe qué hacer.',
        },
        {
          san: 'bxa3 Qb6+',
          di: 'El peón de b2 se lleva la torre de a3. Pero al irse de b2 abrió la columna b hacia el rey. ¡La dama negra da jaque desde b6!',
          hacer: [{ flecha: ['b6', 'b1'] }],
          variantes: [
            {
              nombre: 'Si el rey se escapa a a1',
              san: 'Ka1 Bxd4+ Rxd4 Qxd4+',
              di: 'El alfil de f6 se come el peón de d4 con jaque, la torre recaptura y la dama negra toma la torre, también con jaque. Stockfish ve ahí una gran ventaja negra.',
            },
          ],
        },
        {
          san: 'Bb5 Qxb5+',
          di: 'El alfil blanco bloquea el jaque en b5, pero la dama se lo come con jaque otra vez. Lasker no suelta el ataque ni un momento.',
        },
        {
          san: 'Ka1 Rc7',
          di: 'El rey blanco corre a a1, el rincón. Lasker pone la torre en c7: va a subir por la columna c hacia el rey.',
        },
        {
          san: 'Rd2 Rc4',
          di: 'Las blancas defienden con la torre en d2. Lasker lleva su torre a c4, para seguir cerrando el cerco.',
        },
        {
          san: 'Rhd1 Rc3',
          di: 'La otra torre blanca llega a d1. Pero la torre negra sigue avanzando: c3 ya está pegada al rey blanco.',
        },
        {
          san: 'Qf5 Qc4',
          di: 'La dama blanca sale de h5 hacia f5 para amenazar. Lasker responde con la dama a c4, que protege a su torre y ataca por la columna c.',
        },
        {
          san: 'Kb2 Rxa3',
          di: 'El rey blanco sale a b2. Lasker se lleva el peón de a3 con la torre y deja al rey blanco sin casillas tranquilas.',
        },
        {
          san: 'Qe6+ Kh7',
          di: 'Pillsbury da jaque con la dama en e6. Lasker pone al rey en h7, a salvo, y sigue con la partida.',
        },
        {
          san: 'Kxa3 Qc3+',
          di: 'El rey blanco captura la torre de a3, pero ahora la dama negra le da jaque desde c3. Ya no tiene dónde esconderse.',
        },
        {
          san: 'Ka4 b5+',
          di: 'El rey sube a a4 y Lasker mete el peón de b5 con jaque: el rey queda en medio del tablero, sin ayuda.',
          hacer: [{ marcar: ['a4'], tipo: 'objetivo' }],
        },
        {
          san: 'Kxb5 Qc4+',
          di: 'El rey blanco se come el peón, y la dama negra da jaque desde c4. El rey solo tiene una casilla para ir.',
        },
        {
          san: 'Ka5 Bd8+',
          di: 'El rey va a a5. El alfil negro se va a d8, y da jaque. Ya no quedan salidas: las negras tienen un mate a la vista.',
          hacer: [{ flecha: ['f6', 'd8'] }],
        },
        {
          san: 'Qb6 Bxb6#',
          di: 'Pillsbury tapa el jaque con la dama en b6, pero el alfil la captura y es jaque mate. ¡Lasker cazó al rey blanco en medio del tablero!',
          hacer: [{ flecha: ['d8', 'b6'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c32-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '1k1r1b1r/p5pp/p7/3p4/Q2P3q/5B1P/PP3RP1/6K1 w - - 0 20',
        objetivo: 'llega', pieza: 'a4', destino: 'b3', solucion: ['a4b3'],
        enunciado: 'Colores cambiados: eres Lasker (con blancas). Ya se abrió la columna b. ¡Da jaque con la dama!',
        explicacion: 'Qb3+: la dama baja por la columna abierta y ataca al rey. Es mucho mejor que cualquier otra jugada.',
        pistas: { 'no-cumple-objetivo': 'Lleva la dama a la columna b: desde b3 mira al rey en b8.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c32-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '3r4/p2r2pp/2Q5/k2p4/3P4/4qB1P/PP4PK/8 w - - 2 29',
        objetivo: 'llega', pieza: 'b2', destino: 'b4', solucion: ['b2b4'],
        enunciado: 'Colores cambiados: eres Lasker (con blancas). El rey rival está en a5. ¡Da jaque con un peón!',
        explicacion: 'b4+: el peón da jaque al rey. En pocas jugadas llega el mate, ¡y desde aquí todo está ganado!',
        pistas: { 'no-cumple-objetivo': 'Avanza el peón de b2 dos casillas: queda al lado del rey y da jaque.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c32-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '3r4/p2r2pp/8/2Qp4/k2P4/4qB1P/P5PK/8 w - - 2 31',
        objetivo: 'llega', pieza: 'f3', destino: 'd1', solucion: ['f3d1'],
        enunciado: 'Colores cambiados: eres Lasker (con blancas). Con una jugada de alfil con jaque se acaba la partida. ¿Cuál?',
        explicacion: 'Bd1+: el alfil da jaque desde la diagonal larga. Si la dama blanca lo tapa, la capturas y es jaque mate.',
        pistas: { 'no-cumple-objetivo': 'Lleva el alfil de f3 por la diagonal hasta d1: es jaque al rey de a4.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la caza de rey de Pillsbury y Lasker!' },
  ],
};
