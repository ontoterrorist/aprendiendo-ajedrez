// Partida clásica 28: Mijaíl Chigorin – Wilhelm Steinitz, match por el título mundial, La Habana 1889 (encabezado del PGN: "2nd World Championship", 1889.02.10), 1-0 en 31 jugadas.
// Elección documentada: ningún PGN dice cuál es "la más célebre" del match; elegí esta por ser completa y corta (31 jugadas), con un Gambito Evans de Chigorin,
// un cambio de damas, una horquilla de caballo y un rey negro que sale a caminar hasta b4. Para un niño es fácil de recordar.
// Otra candidata es la del 1889.02.16 (64 jugadas, 1-0): su combinación (Rd6, Nxd6+, Qf6...) aparece en el "Sukhin - 1000 Most Famous Chess Combinations", pero es demasiado larga.
// Fuente de las jugadas: PGN "1889 World Championship.pgn" de la carpeta "World Championships Matches" de Eric. Termina en 31.Rd7 con resultado 1-0 (sin jugada negra).
// "La Habana" sale de los encabezados "Havana Wch-m" del mismo match en el PGN de Sukhin. Lleva el color del ganador: las blancas (lado 'w'); los ejercicios no necesitan voltearse.
// Comprobados con Stockfish: Be3, Bxd6 y e5+ son la mejor jugada en su posición. Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c28',
  numero: 28,
  titulo: 'Chigorin – Steinitz',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Chigorin – Steinitz',
      texto: 'La Habana, 1889. Un gambito, una horquilla de caballo y un rey que sale de paseo.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c28-linea',
      titulo: 'El rey que salió de paseo',
      cabecera: 'Chigorin – Steinitz · Match por el título mundial, La Habana, 1889',
      lado: 'w',
      final: 'abandono',
      intro: 'En el match por el título mundial de 1889, Mijaíl Chigorin ganó con blancas a Wilhelm Steinitz en 31 jugadas. Fíjate en el rey negro: nunca llega a enrocar y acaba caminando por el centro.',
      pasos: [
        {
          san: 'e4 e5 Nf3 Nc6',
          di: 'Un comienzo clásico: peones al centro y caballos a jugar. Chigorin lleva las blancas.',
        },
        {
          san: 'Bc4 Bc5 b4 Bxb4',
          di: '¡Un sacrificio! Con b4 Chigorin ofrece un peón para ganar tiempo y espacio en el centro. Esta apertura se llama Gambito Evans. Las negras aceptan y se llevan el peón.',
          hacer: [{ flecha: ['b2', 'b4'] }],
        },
        {
          san: 'c3 Ba5 O-O Qf6',
          di: 'c3 ataca el alfil y prepara d4. El alfil se retira a a5. Chigorin enroca y las negras sacan la dama a f6.',
        },
        {
          san: 'd4 Nge7 Bg5 Qd6',
          di: 'd4 pone un peón fuerte en el centro. Las negras sacan su otro caballo. Bg5 ataca la dama, que se aparta a d6.',
        },
        {
          san: 'd5 Nd8 Qa4 b6',
          di: 'd5 echa al caballo de c6, que se retira a d8. Qa4 ataca el alfil de a5 y las negras lo protegen con b6. El rey negro, en e8, todavía no ha enrocado.',
        },
        {
          san: 'Na3 a6 Bd3 Bxc3',
          di: 'El caballo de b1 viaja hacia c4. Las negras se llevan otro peón con el alfil. Comer peones es tentador, pero su rey sigue en el centro, sin enrocar.',
        },
        {
          san: 'Rab1 Bb7 Nc4 Qc5',
          di: 'La torre ocupa la columna b. El caballo salta a c4 y ataca la dama de d6, que se va a c5. Las blancas tienen sus piezas listas; las negras tienen el rey sin enrocar.',
          hacer: [{ flecha: ['c4', 'd6'] }],
        },
        {
          san: 'Be3 b5 Bxc5 bxa4',
          di: 'Be3 ataca la dama de c5. Las negras responden b5, que ataca a la dama blanca y al caballo. Se cambian las dos damas: Bxc5 y bxa4.',
        },
        {
          san: 'Rfc1 d6 Bxd6 cxd6',
          di: 'La torre de f1 ataca el alfil negro de c3. Las negras empujan d6 para atacar el alfil de c5. Chigorin sacrifica ese alfil: Bxd6, y las negras lo toman.',
        },
        {
          san: 'Nxd6+ Kd7 Nxb7 Bd4',
          di: '¡Nxd6+ es jaque y además ataca el alfil de b7! Dos cosas a la vez: una horquilla. El rey va a d7 y el caballo se lleva el alfil. El alfil negro de c3 escapa a d4.',
          hacer: [{ marcar: ['b7'], tipo: 'sol' }],
        },
        {
          san: 'Nxd4 exd4 Nxd8 Rhxd8',
          di: 'Nxd4 cambia el caballo de f3 por el alfil. Después el caballo de b7 se come el caballo de d8 y las negras recuperan con la torre.',
        },
        {
          san: 'Rb7+ Kd6 e5+ Kxd5',
          di: 'Rb7+: la torre entra con jaque. Después e5+ vuelve a echar al rey. El rey negro se come el peón de d5 y se queda solo, en medio del tablero.',
          hacer: [{ marcar: ['d5'], tipo: 'objetivo' }],
        },
        {
          san: 'Rxe7 Rac8 Rxc8 Rxc8',
          di: 'La torre captura el caballo de e7. Luego se cambian las torres en la columna c. Las blancas están muy por delante.',
        },
        {
          san: 'f3 Rc3 Be4+ Kc4',
          di: 'f3 protege la casilla e4 para el alfil. Be4+ da jaque y el rey negro no puede comerlo porque f3 lo cuida. El rey sigue caminando: llega a c4.',
          hacer: [{ marcar: ['e4'], tipo: 'sol' }],
        },
        {
          san: 'Rxf7 Kb4 e6 d3',
          di: 'Rxf7 gana otro peón. El rey negro sigue hasta b4 y el peón de e6 queda listo para avanzar. Las negras empujan su peón a d3.',
        },
        {
          san: 'Rd7',
          di: 'La torre ataca el peón de d3 y apoya al peón de e6. El PGN termina aquí con el resultado 1-0: ganó Chigorin.',
          hacer: [{ flecha: ['f7', 'd7'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c28-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r2nk2r/1bppnppp/pp6/2qPp1B1/Q1N1P3/2bB1N2/P4PPP/1R3RK1 w kq - 4 15',
        objetivo: 'llega', pieza: 'g5', destino: 'e3', solucion: ['g5e3'],
        enunciado: 'Eres Chigorin. La dama negra está en c5. Lleva tu alfil de g5 a una casilla desde donde la ataque.',
        explicacion: 'Be3: el alfil ataca la dama negra y las blancas siguen con la iniciativa.',
        pistas: { 'no-cumple-objetivo': 'El alfil de g5 baja por la diagonal hasta e3 y mira a la dama de c5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c28-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r2nk2r/1bp1nppp/p2p4/2BPp3/p1N1P3/2bB1N2/P4PPP/1RR3K1 w kq - 0 18',
        objetivo: 'llega', pieza: 'c5', destino: 'd6', solucion: ['c5d6'],
        enunciado: 'Eres Chigorin. Sacrifica tu alfil de c5 en d6: si lo toman, tu caballo de c4 dará un jaque muy fuerte.',
        explicacion: 'Bxd6: si lo toman, Nxd6+ da jaque y ataca el alfil de b7.',
        pistas: { 'no-cumple-objetivo': 'El alfil de c5 captura el peón de d6, en diagonal.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c28-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r2r4/1R2nppp/p2k4/3P4/p2pP3/3B4/P4PPP/2R3K1 w - - 2 24',
        objetivo: 'llega', pieza: 'e4', destino: 'e5', solucion: ['e4e5'],
        enunciado: 'Eres Chigorin. El rey negro está en d6. Da jaque con un peón y obliga al rey a salir a caminar.',
        explicacion: 'e5+: el peón da jaque y el rey negro queda cada vez más solo.',
        pistas: { 'no-cumple-objetivo': 'El peón de e4 da un paso adelante, a e5, y ataca al rey.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Chigorin y Steinitz!' },
  ],
};
