// Partida clásica 80: Boris Spassky – Robert J. Fischer, match por el título mundial, Reikiavik 1972, 3.ª partida (16 de julio de 1972), 0-1 en 41 jugadas. Una Defensa Benoni con un caballo al borde y un peón que cae en la columna e.
// Elección documentada: c15 ya es Fischer – Spassky (6.ª partida, Gambito de Dama rehusado). Aquí Spassky lleva las blancas y gana Fischer. Del match hay unas veinte partidas en el índice; se eligió la 3.ª
// (Lichess, id 3LQVzAsV: Reikiavik, 1972.07.16, ronda 3, 0-1) por ser corta y con ideas claras: el caballo de h5, los peones negros que avanzan y la torre que gana el peón de e4.
// Fuentes: PGN "1972 World Championship" del índice (cabecera "27th World Championship, 1972.07.16", 82 plies, 41 jugadas), y la base de maestros de Lichess (mismas jugadas, comprobadas hasta la jugada 22).
// La línea empieza en la jugada 12, justo tras 11...Nh5 (FEN con turno blancas), y llega hasta 41...Bd3+ (29 pasos); el PGN termina ahí con 0-1, así que se declara 'abandono'. Lleva el color del ganador: las negras (lado 'b').
// Valoraciones con Stockfish (prof. 16-18): 11...Nh5 casi la mejor (-0,75 frente a -0,66 de Ne4, en el FEN volteado); 31...Bxc3 mejor (+1,45 para las negras); 32...Rxe4 mejor (+1,53 frente a +0,22); tras 41...Bd3+ las negras ganan (-6,5).
// Los ejercicios son del lado negro, así que usan FEN volteado (colores cambiados).
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c80',
  numero: 80,
  titulo: 'Spassky – Fischer',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Spassky – Fischer',
      texto: 'Reikiavik, 1972. Un caballo al borde del tablero, peones que avanzan y una torre que gana un peón.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c80-linea',
      titulo: 'Peones y torres de Fischer',
      cabecera: 'Spassky – Fischer · Reikiavik, 1972',
      fen: 'r1bqr1k1/pp1n1pbp/3p2p1/2pP3n/4P3/2N5/PPQNBPPP/R1B2RK1 w - - 7 12',
      lado: 'b',
      final: 'abandono',
      intro: 'Reikiavik, 1972: Boris Spassky jugó con blancas contra Robert Fischer en el match por el título mundial, en la tercera partida (16 de julio). Ganó Fischer. Empezamos en la jugada 12, cuando su caballo acaba de llegar a h5.',
      pasos: [
        {
          san: 'Bxh5 gxh5',
          di: 'Spassky captura el caballo con el alfil, y Fischer recupera con el peón de g. Ahora tiene dos peones en la columna h, pero también sus dos alfiles y una columna g abierta.',
          hacer: [{ marcar: ['h5', 'h7'], tipo: 'zona' }],
        },
        {
          san: 'Nc4 Ne5',
          di: 'El caballo blanco sale a c4, una casilla central. Fischer lo ataca con su caballo desde e5.',
          hacer: [{ flecha: ['e5', 'c4'] }],
        },
        {
          san: 'Ne3 Qh4',
          di: 'El caballo vuelve a e3, protegiendo el centro. La dama negra sube a h4: mira el peón de e4 y el lado del rey blanco.',
        },
        {
          san: 'Bd2 Ng4',
          di: 'El alfil blanco sale a d2. El caballo negro salta a g4 y ataca al caballo de e3.',
          hacer: [{ flecha: ['g4', 'e3'] }],
        },
        {
          san: 'Nxg4 hxg4',
          di: 'Spassky cambia los caballos y Fischer recupera con el peón de h. El peón negro llega a g4 y quita espacio a las piezas blancas.',
          hacer: [{ marcar: ['g4'], tipo: 'sol' }],
        },
        {
          san: 'Bf4 Qf6',
          di: 'El alfil blanco sale a f4. La dama negra lo ataca desde f6 y también vigila el caballo de c3.',
          hacer: [{ flecha: ['f6', 'f4'] }],
        },
        {
          san: 'g3 Bd7',
          di: 'g3 protege el alfil de f4. Fischer saca su alfil de c8 a d7, para unir sus piezas.',
        },
        {
          san: 'a4 b6',
          di: 'Spassky avanza el peón de a, para ganar espacio en el lado de la dama. Fischer prepara su propio avance con b6.',
        },
        {
          san: 'Rfe1 a6',
          di: 'La torre blanca va a e1, a la columna del peón de e4. Fischer juega a6 para preparar b5.',
        },
        {
          san: 'Re2 b5',
          di: 'Spassky dobla las torres en la columna e. Fischer lanza el peón de b y abre el juego en el lado de la dama.',
          hacer: [{ marcar: ['b5'], tipo: 'sol' }],
        },
        {
          san: 'Rae1 Qg6',
          di: 'Ya están las dos torres en la columna e. Fischer coloca la dama en g6 y desde allí vigila el peón de e4.',
        },
        {
          san: 'b3 Re7',
          di: 'b3 prepara el avance b4. Fischer dobla sus torres en la columna e, frente a las del rival.',
        },
        {
          san: 'Qd3 Rb8',
          di: 'La dama blanca va a d3 y protege el peón de e4. Fischer lleva una torre a b8, detrás de sus peones del lado de la dama.',
        },
        {
          san: 'axb5 axb5',
          di: 'Cambio de peones en la columna b. Los peones negros quedan en b5 y c5.',
        },
        {
          san: 'b4 c4',
          di: 'Spassky avanza b4 y Fischer responde c4: el peón ataca a la dama de d3 y cierra el lado de la dama.',
          hacer: [{ flecha: ['c5', 'c4'] }, { marcar: ['d3'], tipo: 'x' }],
        },
        {
          san: 'Qd2 Rbe8',
          di: 'La dama se va a d2. Fischer pone sus dos torres en la columna e: ya presionan el peón de e4.',
          hacer: [{ marcar: ['e4'], tipo: 'objetivo' }],
        },
        {
          san: 'Re3 h5',
          di: 'Spassky mueve una torre a e3. Fischer avanza el peón de h al lado del de g4, para asegurar sus peones.',
        },
        {
          san: 'R3e2 Kh7',
          di: 'Spassky regresa la torre a e2. Fischer mueve su rey a h7, una jugada de espera para ver qué hace el rival.',
        },
        {
          san: 'Re3 Kg8',
          di: 'Spassky repite el movimiento de la torre. Fischer devuelve el rey a g8. Los dos esperan.',
        },
        {
          san: 'R3e2 Bxc3',
          di: 'Spassky vuelve a repetir. Esta vez Fischer actúa: cambia su alfil por el caballo de c3, que protegía el peón de e4. Es la mejor jugada.',
          hacer: [{ marcar: ['c3'], tipo: 'sol' }],
        },
        {
          san: 'Qxc3 Rxe4',
          di: '¡Fischer captura el peón de e4! El peón estaba atacado tres veces y protegido solo dos. Es la mejor jugada.',
          hacer: [{ marcar: ['e4'], tipo: 'sol' }],
        },
        {
          san: 'Rxe4 Rxe4',
          di: 'Spassky recupera con una torre, pero Fischer captura otra vez con la otra torre. Las torres se van cambiando.',
        },
        {
          san: 'Rxe4 Qxe4',
          di: 'La última torre blanca captura en e4, y la dama negra la recupera. Después de los cambios, Fischer tiene un peón más y su dama queda muy activa.',
        },
        {
          san: 'Bh6 Qg6',
          di: 'Spassky intenta molestar con el alfil en h6. Fischer pone la dama en g6, cerca de su rey.',
        },
        {
          san: 'Bc1 Qb1',
          di: 'El alfil blanco se retira. La dama negra entra a b1 y ataca al alfil de c1, que está protegido por la dama.',
          hacer: [{ flecha: ['b1', 'c1'] }],
        },
        {
          san: 'Kf1 Bf5',
          di: 'El rey blanco se va a f1. Fischer pone su alfil en f5, y ahora apunta a la casilla d3.',
        },
        {
          san: 'Ke2 Qe4+',
          di: 'El rey va a e2 y Fischer da jaque con la dama en e4.',
        },
        {
          san: 'Qe3 Qc2+',
          di: 'Spassky pone su dama en e3. Fischer da otro jaque desde c2 y sigue sin cambiar damas.',
        },
        {
          san: 'Qd2 Qb3',
          di: 'La dama blanca va a d2 y Fischer retrocede a b3, evitando el cambio de damas.',
        },
        {
          san: 'Qd4 Bd3+',
          di: 'Spassky centraliza su dama, pero Fischer da jaque con el alfil en d3. Con ese jaque las negras ganan la partida: el PGN termina aquí con 0-1.',
          hacer: [{ marcar: ['d3'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c80-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1b2rk1/ppqnbppp/2n5/4p3/2Pp4/3P1NP1/PP1N1PBP/R1BQR1K1 w - - 6 11',
        objetivo: 'llega', pieza: 'f3', destino: 'h4', solucion: ['f3h4'],
        enunciado: 'Colores cambiados: eres Fischer, con blancas. Salta con el caballo de f3 al borde, a h4.',
        explicacion: 'Nh5 en la partida: el caballo del borde va hacia f4 o g3. Es una buena jugada.',
        pistas: { 'no-cumple-objetivo': 'Mueve el caballo de f3 a h4, un salto en forma de L.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c80-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '4r1k1/3qrp1p/2n3p1/1pP1pbP1/1P1p3P/3P2Q1/3BRPB1/4R1K1 w - - 5 31',
        objetivo: 'captura', destino: 'c6', solucion: ['g2c6'],
        enunciado: 'Colores cambiados: eres Fischer, con blancas. Tu alfil de g2 puede capturar el caballo de c6.',
        explicacion: 'Bxc3 en la partida: el cambio quita un defensor del peón de e4. Es la mejor.',
        pistas: { 'no-cumple-objetivo': 'Lleva el alfil de g2 a c6 por la diagonal larga.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c80-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '4r1k1/4rp1p/2q3p1/1pP1pbP1/1P1p3P/3P2Q1/3BRP2/4R1K1 w - - 0 32',
        objetivo: 'llega', pieza: 'e2', destino: 'e5', solucion: ['e2e5'],
        enunciado: 'Colores cambiados: eres Fischer, con blancas. Tu torre de e2 puede capturar el peón de e5.',
        explicacion: 'Rxe4 en la partida: el peón estaba atacado tres veces y protegido dos. Es la mejor.',
        pistas: { 'no-cumple-objetivo': 'Sube la torre de e2 por la columna e y captura el peón.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Spassky y Fischer!' },
  ],
};
