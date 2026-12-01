// Partida clásica 89: Anand – Kasparov, match por el título mundial de la PCA, Nueva York 1995 (cabecera del PGN: "PCA-World Ch., New York", fecha 1995.??.??, 1-0 en 35 jugadas).
// Defensa Siciliana, variante Najdorf con 6.Be2. Anand (blancas) gana con una presión de piezas en el flanco de dama y un peón que llega a d6.
// Elección documentada: entre las partidas Anand – Kasparov de 1995 que trae el índice (tools/buscar-partida.mjs Anand Kasparov --anio=1995) hay una sola victoria de Anand con blancas;
// la otra con cabecera Anand – Kasparov y resultado decisivo (28-09-1995, 0-1, Dragón) la descarto: termina en un final de torres con poca idea para niños.
// Es la única partida del match que Anand ganó con blancas en el índice; me quedo con ella por el orden real de la cabecera y porque se ve cómo crece la ventaja.
// Fuente: "Excelling at Chess [Everyman 2002] - Aagaard Jacob.pgn" (PGN de Eric, 69 semijugadas, termina en 35.Kh2). El PGN no trae fecha ni ronda: se dice "Nueva York, 1995" sin más.
// DUDA: ese archivo no indica la ronda; por la cabecera "PCA-World Ch., New York" y el resultado coincide con la única victoria de Anand en el match de 1995, pero no lo he podido verificar con otra fuente en el índice.
// Se muestra desde la jugada 13 (fen: posición tras 12...Bd7) hasta 35.Kh2, con victoria blanca (Stockfish, prof. 18: unos +7 para blancas en la posición final).
// Comprobado con Stockfish: 23.Bb6 (+1,2, igual que la mejor), 31.Qd7 (+2,5 contra +1,3 de la segunda) y 33.d6 (+4,2, la mejor es Qxb7 con +5,0).
// Lleva el color del ganador: las blancas (lado 'w'). Los ejercicios tienen blancas al mover (posiciones reales, sin voltear).
// Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c89',
  numero: 89,
  titulo: 'Anand – Kasparov',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Anand – Kasparov',
      texto: 'Nueva York, 1995. Un peón que avanza hasta d6 y piezas muy activas.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c89-linea',
      titulo: 'El peón que llega a d6',
      cabecera: 'Anand – Kasparov · Nueva York, 1995 (match PCA)',
      fen: 'r3r1k1/1pqbbppp/p1nppn2/8/P2NPP2/2N1BB2/1PP3PP/R2Q1R1K w - - 5 13',
      lado: 'w',
      final: 'abandono',
      intro: 'Viswanathan Anand llevó las blancas contra Garry Kasparov en el match por el título de la PCA, en Nueva York, 1995. Empezamos en la jugada 13, en plena Defensa Siciliana. ¡Mira cómo crece la ventaja blanca!',
      pasos: [
        {
          san: 'Nb3 Na5',
          di: 'El caballo retrocede a b3, y desde allí vigila c5 y a5. Kasparov manda su caballo a a5 para cambiarlo.',
        },
        {
          san: 'Nxa5 Qxa5',
          di: 'Cambio de caballos. La dama negra recupera en a5 y apunta a la columna a, al peón de a4.',
        },
        {
          san: 'Qd3 Rad8',
          di: 'La dama blanca se pone en d3, desde donde cuida e4 y el flanco de dama. Kasparov lleva la torre a d8, a la columna del centro.',
        },
        {
          san: 'Rfd1 Bc6',
          di: 'Las torres blancas buscan sus columnas. Kasparov saca el alfil a c6, que mira hacia e4.',
        },
        {
          san: 'b4 Qc7',
          di: 'Anand empuja el peón de b y le quita a la dama negra la casilla de a5. Kasparov la retira a c7.',
          hacer: [{ flecha: ['b2', 'b4'] }],
        },
        {
          san: 'b5 Bd7',
          di: 'El peón sigue avanzando y ataca al alfil de c6. Kasparov lo retira a d7.',
        },
        {
          san: 'Rab1 axb5',
          di: 'La torre blanca se coloca en la columna b, tras el peón. Kasparov toma el peón de b5 y abre la columna a.',
        },
        {
          san: 'Nxb5 Bxb5',
          di: 'El caballo toma en b5, y el alfil de d7 lo recupera. Se abren las columnas y casillas del flanco de dama.',
        },
        {
          san: 'Qxb5 Ra8',
          di: 'La dama blanca recupera en b5: tiene el control de la columna b. Kasparov mueve su torre a a8 para atacar el peón de a4.',
          hacer: [{ marcar: ['b5'], tipo: 'sol' }],
        },
        {
          san: 'c4 e5',
          di: 'El peón de c2 protege la dama y gana espacio. Kasparov empuja e5 para abrir su juego en el centro.',
        },
        {
          san: 'Bb6 Qc8',
          di: 'El alfil de e3 salta a b6 y ataca a la dama negra. Kasparov la retira a c8.',
          hacer: [{ flecha: ['e3', 'b6'] }],
        },
        {
          san: 'fxe5 dxe5',
          di: 'Se cambian peones en e5. La columna f queda abierta y el peón negro de d6 pasa a e5.',
        },
        {
          san: 'a5 Bf8',
          di: 'El peón de a4 avanza hasta a5 y gana más espacio en el flanco de dama. Kasparov retira el alfil a f8, para defender.',
        },
        {
          san: 'h3 Qe6',
          di: 'Anand da una casilla de escape a su rey con h3. Kasparov mueve la dama a e6, que mira el peón de c4.',
        },
        {
          san: 'Rd5 Nxd5',
          di: 'La torre blanca se ofrece en d5. Kasparov se la come con el caballo.',
          hacer: [{ flecha: ['d1', 'd5'] }],
        },
        {
          san: 'exd5 Qg6',
          di: 'El peón de e4 recupera en d5 y ahora tiene un peón avanzado en el centro, que ataca a la dama de e6. Kasparov la lleva a g6.',
          hacer: [{ marcar: ['d5'], tipo: 'zona' }],
        },
        {
          san: 'c5 e4',
          di: 'El peón de c4 avanza y apoya al de d5: dos peones juntos y avanzados. Kasparov empuja su peón de e4 y ataca al alfil.',
          hacer: [{ marcar: ['c5', 'd5'], tipo: 'sol' }],
        },
        {
          san: 'Be2 Re5',
          di: 'El alfil blanco se coloca en e2. Kasparov pone su torre en e5, atacando el peón de d5.',
        },
        {
          san: 'Qd7 Rg5',
          di: 'Qd7: la dama entra en la séptima fila y ataca los peones de b7 y f7. Kasparov saca su torre a g5 para atacar.',
          hacer: [{ flecha: ['b5', 'd7'] }],
        },
        {
          san: 'Rg1 e3',
          di: 'La torre blanca protege el peón de g2 y la primera fila. Kasparov empuja su peón a e3, un peón muy avanzado pero que necesita ayuda.',
        },
        {
          san: 'd6 Rg3',
          di: 'El peón blanco llega a d6 y se acerca a la última fila. Kasparov ataca con la torre en g3.',
          hacer: [{ flecha: ['d5', 'd6'] }],
        },
        {
          san: 'Qxb7 Qe6',
          di: 'La dama toma el peón de b7 y ataca la torre de a8. Kasparov devuelve su dama a e6.',
        },
        {
          san: 'Kh2',
          di: 'Anand mueve el rey a h2 y ataca la torre de g3. El PGN termina aquí con victoria blanca. Según el motor, las blancas tienen una gran ventaja.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c89-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r3r1k1/1pq1bppp/3p1n2/1Q2p3/P1P1PP2/4BB2/6PP/1R1R3K w - - 0 23',
        objetivo: 'llega', pieza: 'e3', destino: 'b6', solucion: ['e3b6'],
        enunciado: 'Lleva tu alfil de e3 a una casilla activa en el flanco de dama, atacando a la dama rival.',
        explicacion: 'Bb6 ataca a la dama negra y presiona a las piezas rivales.',
        pistas: { 'no-cumple-objetivo': 'Tu alfil de e3 puede ir en diagonal hasta b6.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c89-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r4bk1/1p3ppp/1B4q1/PQPPr3/4p3/7P/4B1P1/1R5K w - - 2 31',
        objetivo: 'llega', pieza: 'b5', destino: 'd7', solucion: ['b5d7'],
        enunciado: 'Entra con tu dama en la séptima fila, donde ataca dos peones rivales.',
        explicacion: 'Qd7 ataca los peones de b7 y f7. Es la mejor, según el motor.',
        pistas: { 'no-cumple-objetivo': 'Tu dama de b5 puede ir hasta d7.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c89-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r4bk1/1p1Q1ppp/1B4q1/P1PP2r1/8/4p2P/4B1P1/6RK w - - 0 33',
        objetivo: 'llega', pieza: 'd5', destino: 'd6', solucion: ['d5d6'],
        enunciado: 'Tu peón de d5 tiene el camino libre hacia adelante. ¡Avanza!',
        explicacion: 'd6 acerca el peón a la última fila. Es muy fuerte, según el motor.',
        pistas: { 'no-cumple-objetivo': 'Tu peón de d5 avanza un paso hacia la octava fila.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Anand y Kasparov!' },
  ],
};
