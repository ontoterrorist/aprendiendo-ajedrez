// Partida clásica 97: Viswanathan Anand – Veselin Topalov, Campeonato del Mundo, Sofía 2010, partida del 25 de abril (1-0, 43 jugadas). Gambito de Dama aceptado (Catalana) y un peón pasado que corre hacia la coronación.
// Elección documentada: Anand fue blancas solo en una victoria del match que aparece completa en el índice (cabecera "Anand, Viswanathan - Topalov, Veselin", World Championship, 2010.04.25, 1-0, 85 plies).
// Archivo fuente: carpeta "World Championships Matches 1896 to 2012" (ciclo del Mundial 2010). Existe otro registro "Game 4, Sofia" con otras jugadas (63 plies, Anand 1-0) cuya cabecera me parece dudosa; no lo uso.
// Las jugadas son las del PGN. La cabecera no trae número de partida, así que no lo digo. No declaro 'final' porque el PGN no trae el abandono; el último movimiento del PGN es 43.Ke4.
// La línea empieza en la jugada 21 (tras 20...Rbd8, con fen), son 22 pasos. Lleva el color del ganador: las blancas ('w').
// Valoraciones con Stockfish: 28.Rxb6 mejor (+0,45 frente a -0,13 de la segunda); 34...Ra2 no está entre las tres mejores del negro (2,2 a 2,7 para las blancas, contra 3,6 tras Ra2); 35.Nb4 muy fuerte (+3,6, casi igual que la mejor, Ra8+, +3,65);
// 41.b7 es mejor (+6,9, igual que Kf3).

export default {
  id: 'c97',
  numero: 97,
  titulo: 'Anand – Topalov',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Anand – Topalov',
      texto: 'Sofía, 2010. Un peón gana poquito a poco y termina corriendo hacia la coronación.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c97-linea',
      titulo: 'Un peón de más y un peón que corre',
      cabecera: 'Anand – Topalov · Campeonato del Mundo, Sofía, 2010',
      fen: '3rr1k1/bb3ppp/pp2pn2/3nN3/3p4/P2N2P1/P1RBPPBP/2R3K1 w - - 4 21',
      lado: 'w',
      intro: 'Sofía, 2010: Viswanathan Anand jugó con blancas contra Veselin Topalov en un campeonato del mundo y ganó. Empezamos en la jugada 21. Mira cómo las torres blancas ganan peones y cómo un peón de b se convierte en un peligro.',
      pasos: [
        {
          san: 'f4 Bb8',
          di: 'El peón de f avanza y protege al caballo de e5. Topalov pone el alfil en b8 y presiona a ese caballo.',
          hacer: [{ flecha: ['b8', 'e5'] }],
        },
        {
          san: 'a4 a5',
          di: 'Anand avanza su peón de a y gana espacio en el lado de la dama. Topalov responde con a5 y cierra el paso.',
        },
        {
          san: 'Nc6 Bxc6',
          di: 'El caballo salta a c6 y ataca a la vez la torre de d8, el alfil de b8 y el peón de a5. Topalov lo captura con el alfil.',
          hacer: [{ marcar: ['d8', 'b8', 'a5'], tipo: 'objetivo' }],
        },
        {
          san: 'Rxc6 h5',
          di: 'La torre recupera en c6 y se queda en una casilla activa, mirando al peón de b6. Topalov avanza el peón de h.',
          hacer: [{ flecha: ['c6', 'b6'] }],
        },
        {
          san: 'R1c4 Ne3',
          di: 'Las dos torres blancas quedan en la columna c. Pero el caballo negro salta a e3: ataca a la torre de c4 y al alfil de g2 a la vez.',
          hacer: [{ flecha: ['e3', 'c4'] }, { flecha: ['e3', 'g2'] }],
        },
        {
          san: 'Bxe3 dxe3',
          di: 'El alfil de d2 captura al caballo. El peón de d4 recupera en e3: un peón negro muy adelantado, que hay que vigilar.',
        },
        {
          san: 'Bf3 g6',
          di: 'El alfil de g2 se pone en f3 y ataca el peón de h5. Topalov lo protege con g6.',
          hacer: [{ flecha: ['f3', 'h5'] }],
        },
        {
          san: 'Rxb6 Ba7',
          di: 'La torre se come el peón de b6: las blancas ganan un peón. Topalov ataca esa torre con el alfil de a7.',
          hacer: [{ marcar: ['b6'], tipo: 'x' }],
        },
        {
          san: 'Rb3 Rd4',
          di: 'La torre retrocede a b3 y protege al caballo de d3. Topalov pone su torre en d4, en el centro.',
        },
        {
          san: 'Rc7 Bb8',
          di: 'La otra torre blanca entra en la séptima fila y ataca al alfil de a7. El alfil se escapa a b8 y ataca a la torre.',
          hacer: [{ marcar: ['c7'], tipo: 'sol' }],
        },
        {
          san: 'Rc5 Bd6',
          di: 'La torre se pone en c5 y mira al peón de a5. Topalov la ataca con el alfil de d6.',
        },
        {
          san: 'Rxa5 Rc8',
          di: 'La torre captura el peón de a5: ahora las blancas tienen un peón más. Topalov busca la columna c con su otra torre.',
          hacer: [{ marcar: ['a5'], tipo: 'x' }],
        },
        {
          san: 'Kg2 Rc2',
          di: 'El rey blanco se pone a salvo en g2. La torre negra invade la segunda fila y ataca el peón de e2.',
        },
        {
          san: 'a3 Ra2',
          di: 'Anand mueve el peón de a. Topalov juega Ra2 y quiere comerse peones, pero esa torre queda lejos de su rey y pronto será atacada.',
        },
        {
          san: 'Nb4 Bxb4',
          di: 'El caballo salta a b4 y ataca a la torre de a2. Topalov lo cambia por su alfil.',
          hacer: [{ flecha: ['b4', 'a2'] }],
        },
        {
          san: 'axb4 Nd5',
          di: 'El peón de a3 recupera en b4. Ahora el peón de b4 va a ser un peón pasado: nadie lo puede frenar con peones. El caballo negro ataca a b4.',
          hacer: [{ marcar: ['b4'], tipo: 'sol' }],
        },
        {
          san: 'b5 Raxa4',
          di: 'El peón sigue adelante, a b5, protegido por la torre de a5. Topalov se lleva el peón de a4.',
        },
        {
          san: 'Rxa4 Rxa4',
          di: 'Cambio de torres: cada bando se queda con una sola torre.',
        },
        {
          san: 'Bxd5 exd5',
          di: 'El alfil blanco se lleva el caballo de d5. Topalov recupera con el peón de e6.',
        },
        {
          san: 'b6 Ra8',
          di: 'El peón de b sube a b6 y amenaza con coronar. Topalov pone su torre en a8 para frenarlo.',
          hacer: [{ flecha: ['b6', 'b8'] }],
        },
        {
          san: 'b7 Rb8',
          di: 'El peón llega a b7, a un paso de coronar. La torre negra se pone delante y lo bloquea, pero ahora está atada a esa casilla.',
          hacer: [{ marcar: ['b7'], tipo: 'sol' }],
        },
        {
          san: 'Kf3 d4',
          di: 'El rey blanco camina hacia el centro y ataca al peón de e3. Topalov avanza el peón a d4 para protegerlo.',
        },
        {
          san: 'Ke4',
          di: 'El rey blanco llega a e4 y ataca al peón de d4. Anand jugó con mucha paciencia: ganó un peón, lo cuidó y dejó a su peón de b a un paso de coronar.',
          hacer: [{ marcar: ['d4'], tipo: 'objetivo' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c97-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '1b1rr1k1/5p2/1pR1pnp1/p6p/P1R2P2/3NpBP1/P3P2P/6K1 w - - 0 28',
        objetivo: 'captura', destino: 'b6', solucion: ['c6b6'],
        enunciado: 'Eres Anand. Tu torre de c6 puede comerse un peón negro en b6. ¡Hazlo!',
        explicacion: 'Rxb6: Anand gana un peón. Fue la mejor jugada según el motor.',
        pistas: { 'no-cumple-objetivo': 'Captura el peón de b6 con tu torre de c6.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c97-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '6k1/5p2/3bpnp1/R6p/P2r1P2/PR1NpBP1/r3P1KP/8 w - - 1 35',
        objetivo: 'llega', pieza: 'd3', destino: 'b4', solucion: ['d3b4'],
        enunciado: 'Eres Anand. Una torre negra está en a2. ¡Lleva tu caballo a b4 para atacarla!',
        explicacion: 'Nb4: el caballo ataca la torre de a2 y fuerza cambios que favorecen a las blancas.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el caballo de d3.',
          'no-cumple-objetivo': 'Lleva el caballo de d3 a b4.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c97-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r5k1/5p2/1P4p1/3p3p/5P2/1R2p1P1/4P1KP/8 w - - 1 41',
        objetivo: 'llega', pieza: 'b6', destino: 'b7', solucion: ['b6b7'],
        enunciado: 'Eres Anand. Tu peón de b6 puede avanzar un paso más y quedar a un paso de coronar. ¡Empújalo!',
        explicacion: 'b7: el peón queda a un paso de coronar y la torre negra se queda atada a vigilarlo.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el peón de b6.',
          'no-cumple-objetivo': 'Avanza el peón de b6 a b7.',
        },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la paciencia de Anand contra Topalov!' },
  ],
};
