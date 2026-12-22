// Partida clásica 17: Kasparov – Topalov, Hoogovens, Wijk aan Zee 1999 (ronda 4, 20 de enero). El sacrificio de torre 24.Rxd4!!
// Fuentes: explorador de maestros de Lichess (id 9gFZXLl5: cabeceras y jugadas) y PGN de la carpeta de Eric
// (Gallagher, "Starting Out: The Pirc/Modern"), con las mismas 44 jugadas. Esta lección llega hasta la jugada 36.
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c17',
  numero: 17,
  titulo: 'Kasparov – Topalov',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Kasparov – Topalov',
      texto: 'Wijk aan Zee, 1999. Una torre regalada y un rey que sale de paseo.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c17-linea',
      titulo: 'La torre de la jugada 24',
      cabecera: 'Kasparov – Topalov · Wijk aan Zee, 1999',
      lado: 'w',
      intro: 'Kasparov ganó esta partida en 44 jugadas; aquí la vemos hasta la 36, cuando el rey negro ya no tiene salida. Mira bien el sacrificio de torre de la jugada 24: es de los más famosos de la historia.',
      pasos: [
        {
          san: 'e4 d6',
          di: 'Kasparov abre con el peón del rey. Topalov contesta d6: deja que las blancas ocupen el centro y planea atacarlo después. Esta idea se llama Defensa Pirc.',
        },
        {
          san: 'd4 Nf6',
          di: 'Las blancas toman el centro con dos peones. El caballo negro sale a f6 y presiona el peón de e4. Las negras juegan a esperar y a golpear más tarde.',
        },
        {
          san: 'Nc3 g6',
          di: 'Otro caballo sale y protege e4. Con g6 las negras preparan su alfil en g7: desde la esquina podrá mirar toda la diagonal larga.',
        },
        {
          san: 'Be3 Bg7',
          di: 'El alfil blanco sale a e3 y la dama irá a d2. Es un plan conocido: poner la dama y el alfil juntos para atacar el lado del rey negro.',
        },
        {
          san: 'Qd2 c6',
          di: 'La dama mira hacia h6, cerca del rey negro. Topalov juega c6 para preparar b5: él también quiere atacar, pero por el otro lado del tablero.',
        },
        {
          san: 'f3 b5',
          di: 'f3 protege el peón de e4 y deja un buen sitio al caballo en e2. Topalov avanza b5: las dos partes se lanzan a atacar, cada una por su lado.',
        },
        {
          san: 'Nge2 Nbd7',
          di: 'Cada bando saca otra pieza. Las blancas ya tienen todo listo para el golpe del alfil; el caballo negro se coloca en d7 para cuidar el centro.',
        },
        {
          san: 'Bh6 Bxh6',
          di: 'El alfil de e3 va a h6 y propone un cambio: si el alfil negro desaparece, el rey negro pierde a su mejor guardián. Topalov acepta el cambio.',
          hacer: [{ flecha: ['e3', 'h6'] }],
        },
        {
          san: 'Qxh6 Bb7',
          di: 'La dama blanca queda muy cerca del rey enemigo. Las negras sacan el alfil a b7: desde ahí presiona e4 y se prepara para jugar en el otro flanco.',
        },
        {
          san: 'a3 e5',
          di: 'a3 es una jugada de prevención: evita que las negras empujen su peón a b4. Topalov golpea el centro con e5 y abre la diagonal de su alfil.',
        },
        {
          san: 'O-O-O Qe7',
          di: 'Kasparov enroca largo y su rey se va al lado de la dama. Las negras ponen la dama en e7, preparan su enroque y mantienen el centro.',
        },
        {
          san: 'Kb1 a6',
          di: 'El rey blanco se esconde un paso más en b1, lejos de las columnas abiertas. Topalov apoya su peón de b5 con a6 y sigue con su plan de ataque.',
        },
        {
          san: 'Nc1 O-O-O',
          di: 'El caballo vuelve a c1 para ir a b3. Topalov también enroca largo: ¡los dos reyes viven en el mismo lado del tablero, uno frente al otro!',
        },
        {
          san: 'Nb3 exd4',
          di: 'Nb3 prepara el salto a a5. Las negras cambian su peón de e5 por el de d4 y se abre la columna d, donde la torre blanca va a estar muy cómoda.',
        },
        {
          san: 'Rxd4 c5',
          di: 'La torre recupera el peón y queda activa en el centro. Topalov empuja c5 para echarla: parece una buena idea, pero abre diagonales cerca de su rey.',
        },
        {
          san: 'Rd1 Nb6',
          di: 'La torre se retira a d1, donde estará lista para volver. El caballo de las negras salta a b6 y quiere seguir con ...d5 para abrir más el centro.',
        },
        {
          san: 'g3 Kb8',
          di: 'g3 prepara el alfil en h3, que apuntará hacia la esquina del rey negro. Topalov mueve el rey a b8 para alejarlo de la diagonal peligrosa.',
        },
        {
          san: 'Na5 Ba8',
          di: 'El caballo salta a a5 y ataca el alfil de b7. Topalov lo retira a a8. Fíjate: el alfil se queda metido en la esquina y su rey, cerca, ya tiene poco aire.',
          hacer: [{ flecha: ['b3', 'a5'] }],
        },
        {
          san: 'Bh3 d5',
          di: 'Bh3 mira hacia c8, justo al lado del rey negro. Las negras responden con d5, un golpe en el centro: quieren abrir el juego antes de que les ataquen.',
        },
        {
          san: 'Qf4+ Ka7',
          di: 'La dama da jaque por la diagonal larga. El rey negro va a a7. Con el alfil en a8 y los peones delante, el rey tiene poco espacio.',
          hacer: [{ flecha: ['f4', 'b8'] }],
        },
        {
          san: 'Rhe1 d4',
          di: 'La segunda torre llega a la columna e, aunque el peón de e4 todavía está delante. Las negras empujan d4 para echar al caballo de c3 y ganar espacio. La tensión sube.',
        },
        {
          san: 'Nd5 Nbxd5',
          di: 'El caballo salta a d5 para cambiarse y abrir el juego. Las negras lo toman y después las blancas recuperan la pieza con el peón de e4.',
        },
        {
          san: 'exd5 Qd6',
          di: 'El peón de e4 toma y se abre la columna e para las torres. Topalov pone su dama en d6: ofrece cambiar las damas para quedarse tranquilo.',
          hacer: [{ flecha: ['d6', 'f4'] }],
        },
        {
          san: 'Rxd4 cxd4',
          di: '¡Rxd4!! Kasparov no cambia las damas: regala una torre. Si Topalov la toma, el peón de c5 deja su sitio y se abren líneas justo contra su rey.',
          hacer: [{ flecha: ['d1', 'd4'] }],
        },
        {
          san: 'Re7+ Kb6',
          di: 'Otro regalo: la otra torre da jaque en e7 por la fila del rey. Topalov elige Kb6, y su rey sale del rincón hacia el centro. ¡Un viaje peligroso!',
          hacer: [{ flecha: ['e1', 'e7'] }],
        },
        {
          san: 'Qxd4+ Kxa5',
          di: 'La dama toma el peón de d4 con jaque, y el rey toma el caballo en a5. Las negras tienen mucho material de más, pero su rey está en pleno campo enemigo.',
          hacer: [{ flecha: ['f4', 'd4'] }],
        },
        {
          san: 'b4+ Ka4',
          di: 'El peón de b2 avanza con jaque. El rey se va a a4, un lugar donde casi no tiene casillas libres y donde ya no puede volver atrás.',
          hacer: [{ marcar: ['a4'], tipo: 'objetivo' }],
        },
        {
          san: 'Qc3 Qxd5',
          di: 'Qc3 no da jaque: es una jugada de cazador, que se acerca en silencio y cierra casillas. Las negras comen un peón en d5, pero eso no frena el ataque.',
          hacer: [{ flecha: ['d4', 'c3'] }],
        },
        {
          san: 'Ra7 Bb7',
          di: 'La torre salta a a7 y presiona el peón de a6. Topalov pone el alfil en b7 para frenarla, pero la torre lo captura.',
        },
        {
          san: 'Rxb7 Qc4',
          di: 'La torre blanca se come el alfil y se queda al lado del rey enemigo. La dama negra busca aire en c4 y protege un poco a su rey.',
        },
        {
          san: 'Qxf6 Kxa3',
          di: 'Qxf6 se lleva un caballo y amenaza la torre de h8. El rey negro toma el peón de a3: cada paso lo aleja más de su casa.',
        },
        {
          san: 'Qxa6+ Kxb4',
          di: 'La dama toma el peón de a6 con jaque. El rey negro toma el peón de b4 y se mete todavía más en el campo blanco.',
        },
        {
          san: 'c3+ Kxc3',
          di: 'El peón da otro jaque. El rey negro toma, y ya está en la mitad del tablero, rodeado de piezas blancas y sin ninguna pieza propia cerca.',
        },
        {
          san: 'Qa1+ Kd2',
          di: 'Otro jaque desde a1. El rey sigue su paseo hacia el otro lado del tablero, buscando algún escondite que no existe.',
        },
        {
          san: 'Qb2+ Kd1',
          di: 'Otro jaque. El rey negro llega a d1, ¡la primera fila del tablero! Un rey que acaba en la fila de las piezas enemigas casi nunca vuelve.',
        },
        {
          san: 'Bf1',
          di: 'Bf1 es una jugada tranquila y fuerte: ataca la dama negra de c4 y vigila casillas cerca del rey. Kasparov ganó la partida en la jugada 44.',
          hacer: [{ flecha: ['h3', 'f1'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c17-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'b2r3r/k4p1p/p2q1np1/NppP4/3p1Q2/P4PPB/1PP4P/1K1RR3 w - - 1 24',
        objetivo: 'llega', destino: 'd4', pieza: 'd1', solucion: ['d1d4'],
        enunciado: 'La torre de d1 puede dar el golpe más famoso de la partida. ¡Cómete el peón de d4!',
        explicacion: 'Rxd4!! regala una torre pero abre líneas contra el rey negro.',
        pistas: { 'no-cumple-objetivo': 'Un peón negro está justo enfrente de tu torre de d1.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c17-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'b2r3r/k4p1p/p2q1np1/Np1P4/3p1Q2/P4PPB/1PP4P/1K2R3 w - - 0 25',
        objetivo: 'llega', destino: 'e7', pieza: 'e1', solucion: ['e1e7'],
        enunciado: 'Las negras aceptaron la torre. Ahora la otra torre da jaque: ¡llévala a e7!',
        explicacion: 'Re7+ da jaque por la séptima fila y echa al rey fuera de su rincón.',
        pistas: { 'no-cumple-objetivo': 'La torre de e1 puede subir por su columna hasta la séptima fila.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c17-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'b2r3r/4Rp1p/p2q1np1/kp1P4/3Q4/P4PPB/1PP4P/1K6 w - - 0 27',
        objetivo: 'llega', destino: 'b4', pieza: 'b2', solucion: ['b2b4'],
        enunciado: 'El rey negro está en a5. Da jaque con el peón de b2 para empujarlo más lejos.',
        explicacion: 'b4+ es un jaque de peón: el rey se queda sin casillas y camina hacia la trampa.',
        pistas: { 'no-cumple-objetivo': 'Un peón puede avanzar dos casillas desde b2 y dar jaque.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Kasparov y Topalov!' },
  ],
};
