// Partida clásica 94 (SUSTITUTA): Viswanathan Anand – Peter Leko, Moscú 2009 (cabecera del PGN: "Moscow", 2009.??.??, sin ronda), 1-0 en 45 jugadas. Semieslava con 5.Bg5 (variante con 5...h6 6.Bh4 dxc4 7.e4 g5).
// Por qué sustituta: el encargo era Leko – Anand (Linares 2003), pero el índice solo trae un fragmento de final de 39 plies (empieza en 1.Kg2 Re1, sin apertura ni medio juego).
// Sin el PGN completo no se puede escribir la lección sin inventar jugadas. Elegí Anand – Leko 2009 porque el PGN trae las 45 jugadas completas y es un duelo de la misma pareja.
// Fuente de las jugadas: PGN de Eric (Everyman, Bryan Paulsen, "Chess Developments - Semi-Slav 5 Bg5", 89 plies). No afirmo que sea "famosa"; el PGN no trae nombre de torneo.
// Se enseña el tramo de las jugadas 13 a 31 (con "fen" de partida: la posición tras 12...Nxd7). Las primeras 12 jugadas: 1.d4 d5 2.c4 c6 3.Nf3 Nf6 4.Nc3 e6 5.Bg5 h6 6.Bh4 dxc4 7.e4 g5 8.Bg3 b5 9.Be2 Bb7 10.O-O Nbd7 11.Ne5 Bg7 12.Nxd7 Nxd7.
// Comprobaciones con Stockfish (prof. 18): 17.Re1 es la única buena (+0.88; la siguiente da 0.00); 23.Re6 es la preferida (+0.76 contra -0.19 de 23.Qg4);
// 24.Rg6+ es la preferida (+0.99).
// Lleva el color del ganador: las blancas (lado 'w'). Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c94',
  numero: 94,
  titulo: 'Anand – Leko',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Anand – Leko',
      texto: 'Moscú, 2009. Dos golpes de torre en la columna e que dejan al rey negro sin refugio.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c94-linea',
      titulo: 'Los golpes de torre en e1 y e6',
      cabecera: 'Anand – Leko · Moscú, 2009',
      fen: 'r2qk2r/pb1n1pb1/2p1p2p/1p4p1/2pPP3/2N3B1/PP2BPPP/R2Q1RK1 w kq - 0 13',
      lado: 'w',
      intro: 'Viswanathan Anand llevó las blancas contra Peter Leko en Moscú, 2009, y ganó en 45 jugadas. Empezamos en la jugada 13, cuando los dos ya han sacado sus piezas. Fíjate en las torres de Anand.',
      pasos: [
        {
          san: 'Bd6 a6',
          di: 'El alfil blanco se mete en d6, en el campo negro: vigila e7 y f8 y estorba al rey negro, que todavía no enroca. Leko juega a6 para apoyar su peón de b5.',
          hacer: [{ marcar: ['d6'], tipo: 'sol' }],
        },
        {
          san: 'a4 e5',
          di: 'El peón de a4 ataca al de b5. Leko contesta con e5 y ataca el peón de d4, apoyado por el caballo de d7 y el alfil de g7.',
        },
        {
          san: 'Bg4 exd4',
          di: 'El alfil blanco sale a g4 y ataca al caballo de d7. El peón negro captura en d4 y ataca el caballo de c3.',
          hacer: [{ flecha: ['g4', 'd7'] }],
        },
        {
          san: 'e5 c5',
          di: 'El peón de e5 apoya al alfil de d6. Pero el peón negro de c5 ataca ese alfil: ¡las blancas deben encontrar algo bueno!',
          hacer: [{ marcar: ['d6'], tipo: 'objetivo' }],
          variantes: [
            {
              nombre: 'Con f4 no era tan fuerte',
              san: 'f4 gxf4',
              di: 'Con f4 el programa ve la partida igual. En cambio la jugada de Anand le daba a las blancas ventaja.',
            },
          ],
        },
        {
          san: 'Re1 Nxe5',
          di: '¡Re1! La torre se pone en la columna e y apoya el peón de e5. Leko captura ese peón con el caballo. Stockfish dice que Re1 era la única jugada buena.',
          hacer: [{ flecha: ['f1', 'e1'] }],
        },
        {
          san: 'Bxe5 O-O',
          di: 'El alfil blanco recaptura en e5. Leko enroca para poner su rey a salvo.',
        },
        {
          san: 'Bxg7 Kxg7',
          di: 'Se cambian los alfiles. El rey negro queda en g7, un poco al descubierto, sin el alfil que lo cuidaba.',
        },
        {
          san: 'Ne2 f5',
          di: 'El caballo va a e2 y ataca el peón de d4. Leko empuja f5 y ataca al alfil de g4.',
        },
        {
          san: 'Bh5 f4',
          di: 'El alfil se retira a h5. Leko avanza su peón de f y gana espacio, pero deja la columna e muy libre.',
          hacer: [{ marcar: ['e6'], tipo: 'zona' }],
        },
        {
          san: 'Nxd4 cxd4',
          di: 'El caballo captura en d4 y el peón negro lo toma. Ahora la torre entra por la columna e.',
          variantes: [
            {
              nombre: 'Qg4 era más floja',
              san: 'Qg4 Bd5',
              di: 'Con Qg4 el programa ve la partida casi igual. Con Re6 la ventaja blanca crece.',
            },
          ],
        },
        {
          san: 'Re6 Bc8',
          di: '¡Re6! La torre se mete al campo negro y amenaza dar jaque en g6. El alfil negro va a c8 y ataca a la torre. Stockfish prefiere esta jugada a Qg4.',
          hacer: [{ flecha: ['e1', 'e6'] }, { marcar: ['g6'], tipo: 'objetivo' }],
        },
        {
          san: 'Rg6+ Kh7',
          di: 'La torre da jaque en g6, y el alfil de h5 la protege. El rey negro tiene que ir a h7.',
          hacer: [{ flecha: ['e6', 'g6'] }],
        },
        {
          san: 'axb5 Rf6',
          di: 'El peón captura en b5 y abre la columna a, donde está la torre blanca. Leko defiende con Rf6, que ataca a la torre de g6.',
        },
        {
          san: 'Rxf6 Qxf6',
          di: 'Se cambian las torres. La dama negra recaptura en f6.',
        },
        {
          san: 'Qc2+ Bf5',
          di: 'Anand da jaque con la dama desde c2. El alfil negro se pone en f5 y tapa el jaque.',
          hacer: [{ flecha: ['c2', 'h7'] }],
        },
        {
          san: 'Qxc4 Rc8',
          di: 'La dama captura el peón de c4 y ataca al peón de d4, además de mirar a g8. Leko pone su torre en c8, frente a ella.',
        },
        {
          san: 'Qd5 axb5',
          di: 'La dama blanca se centraliza en d5 y ataca al alfil de f5. El peón negro de a6 captura en b5.',
        },
        {
          san: 'h3 Kh8',
          di: 'El peón de h3 le da una casilla al rey blanco y cuida g4. Leko pone su rey en h8.',
        },
        {
          san: 'Qxb5 Rf8',
          di: 'La dama captura el peón de b5. Aquí termina el tramo; Anand ganó en 45 jugadas.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c94-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r2qk2r/1b1n1pb1/p2B3p/1pp1P1p1/P1pp2B1/2N5/1P3PPP/R2Q1RK1 w kq - 0 17',
        objetivo: 'llega', destino: 'e1', pieza: 'f1', solucion: ['f1e1'],
        enunciado: 'Tu alfil de d6 está atacado por un peón. ¡Apoya al peón de e5 con una torre!',
        explicacion: 'Re1! es la única jugada buena, según Stockfish: apoya al peón de e5.',
        pistas: { 'no-cumple-objetivo': 'La torre de f1 se mueve a la columna e, a e1.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c94-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r2q1r2/1b4k1/p6p/1p4pB/P1pp1p2/8/1P3PPP/R2QR1K1 w - - 0 23',
        objetivo: 'llega', destino: 'e6', pieza: 'e1', solucion: ['e1e6'],
        enunciado: 'La columna e está libre. ¡Entra con tu torre y amenaza al rey!',
        explicacion: 'Re6! amenaza Rg6+ con el apoyo del alfil de h5. Stockfish la prefiere.',
        pistas: { 'no-cumple-objetivo': 'La torre de e1 sube por la columna e hasta e6.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c94-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bq1r2/6k1/p3R2p/1p4pB/P1pp1p2/8/1P3PPP/R2Q2K1 w - - 2 24',
        objetivo: 'llega', destino: 'g6', pieza: 'e6', solucion: ['e6g6'],
        enunciado: 'Tu torre está atacada, pero puede dar jaque con ayuda de tu alfil. ¡Hazlo!',
        explicacion: 'Rg6+ da jaque protegida por el alfil de h5. Stockfish la prefiere.',
        pistas: { 'no-cumple-objetivo': 'La torre de e6 va a g6 con jaque.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Anand y Leko!' },
  ],
};
