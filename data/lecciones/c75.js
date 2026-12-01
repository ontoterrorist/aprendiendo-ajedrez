// Partida clásica 75: Boris Spassky – Tigran Petrosian, Campeonato del Mundo, Moscú 1969 (encabezado del PGN: "26th World Championship", Site "Moscow, Soviet Union", fecha 1969.04.23, ronda 5), 1-0 en 30 jugadas. Un peón pasado que llega a la séptima fila.
// Elección documentada: de las partidas del match 1969 con Spassky de blancas y victoria (la de la ronda 5, 30 jugadas; y las de 1969.05.28 y 1969.06.11, de más de 50 jugadas), esta es la más corta y la más fácil de seguir:
// el peón de d avanza hasta d7 y la torre y el caballo llegan a la octava fila. Fuente de las jugadas: "1969 World Championship.pgn" (Mega Training Pack, "World Championships Matches 1896 to 2012", ciclo 1967-69),
// 59 medias jugadas, resultado 1-0; las mismas jugadas salen de "The Masters - Boris Spassky - Master of Initiative" (Raetsky y Chetverik, Everyman 2006).
// La línea empieza en la jugada 15 (tras 14...Rc8), con fen, y llega a 30.Nc6, la última jugada del PGN (1-0). Lleva el color del ganador: las blancas (lado 'w'), así que los ejercicios no necesitan voltear el tablero.
// Las explicaciones son de Capi (originales, CC BY 4.0).
// Valoraciones con Stockfish (prof. 14, desde el punto de vista de las blancas): 15.d5 +0,5; 16.Bxd5 es la segunda opción tras 16.exd5 (+0,5 frente a +1,2); 19.exd5, 20.Qf4, 21.d6, 22.d7 y 23.Qf5 son la primera opción;
// 25...b5 fue menos exacta que 25...Nb3 (+4,2 frente a +2,5); 27.Rc8 (+4,5 frente a +2,5), 28.Nc6 (+6,6) y 29.Nxd8 (+6,7; 29.Rxd8 solo +3,6) son la primera opción. Al final las blancas están en +6.

export default {
  id: 'c75',
  numero: 75,
  titulo: 'Spassky – Petrosian',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Spassky – Petrosian',
      texto: 'Moscú, 1969. Un peón en la séptima fila vale su peso en oro.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c75-linea',
      titulo: 'El peón en la séptima',
      cabecera: 'Spassky – Petrosian · Campeonato del Mundo, Moscú, 1969',
      fen: '2rq1rk1/pb3ppp/1pn1p3/8/2BPP3/5N2/P2Q1PPP/3RR1K1 w - - 4 15',
      lado: 'w',
      final: 'abandono',
      intro: 'Moscú, 1969: Boris Spassky, con blancas, ganó a Tigran Petrosian en una partida del match por el título mundial. Empezamos en la jugada 15. Fíjate cómo un peón pasado avanza hasta la séptima fila y obliga a las negras a defenderlo con todo.',
      pasos: [
        {
          san: 'd5 exd5',
          di: 'Spassky empuja el peón de d5, que ataca al caballo de c6 y abre el centro. Petrosian captura el peón.',
          hacer: [{ flecha: ['d5', 'c6'] }],
        },
        {
          san: 'Bxd5 Na5',
          di: 'El alfil recaptura y queda muy bien colocado en el centro. El caballo negro se retira a a5, lejos del centro. Stockfish prefería recapturar con el peón, pero el alfil también es buena jugada.',
          hacer: [{ marcar: ['d5'], tipo: 'zona' }],
        },
        {
          san: 'Qf4 Qc7',
          di: 'La dama sube a f4, activa y cerca del centro. Petrosian responde con la dama a c7, que ataca a la dama blanca.',
          hacer: [{ flecha: ['c7', 'f4'] }],
        },
        {
          san: 'Qf5 Bxd5',
          di: 'La dama se aparta a f5 y sigue activa, cerca del rey negro. El alfil negro captura en d5.',
        },
        {
          san: 'exd5 Qc2',
          di: '¡Ahora el peón de d5 es un peón pasado! No hay peones negros en las columnas c, d ni e que lo detengan. La dama negra entra a c2 y ataca a la torre de d1, que está protegida.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }, { flecha: ['c2', 'd1'] }],
        },
        {
          san: 'Qf4 Qxa2',
          di: 'La dama blanca vuelve a f4 y se prepara para ayudar al peón. Petrosian se lleva el peón de a2, pero su dama queda lejos del centro.',
        },
        {
          san: 'd6 Rcd8',
          di: '¡El peón avanza a d6! Cada paso lo acerca a la octava fila. Stockfish ve que d6 es la mejor jugada. Petrosian bloquea con una torre en d8.',
          hacer: [{ flecha: ['d5', 'd6'] }],
        },
        {
          san: 'd7 Qc4',
          di: 'El peón llega a la séptima fila. Ahora amenaza con coronar si la torre de d8 se mueve. La dama negra va a c4 y ofrece cambiar damas.',
          hacer: [{ marcar: ['d7'], tipo: 'sol' }, { marcar: ['d8'], tipo: 'objetivo' }],
        },
        {
          san: 'Qf5 h6',
          di: 'Spassky evita el cambio de damas con Qf5 y mantiene a su dama cerca del peón. Las negras dan aire a su rey con h6.',
        },
        {
          san: 'Rc1 Qa6',
          di: 'La torre ocupa la columna c y ataca a la dama negra, que se va a a6.',
          hacer: [{ flecha: ['c1', 'c4'] }],
        },
        {
          san: 'Rc7 b5',
          di: 'La torre entra a c7, en la séptima fila, y ataca el peón de a7. Petrosian empuja b5; Stockfish prefería Nb3, que era más resistente.',
          hacer: [{ marcar: ['c7'], tipo: 'sol' }],
        },
        {
          san: 'Nd4 Qb6',
          di: 'El caballo llega a d4 y ataca el peón de b5. Petrosian pone la dama en b6, que ataca al caballo y a la torre de c7.',
          hacer: [{ flecha: ['b6', 'd4'] }, { flecha: ['b6', 'c7'] }],
        },
        {
          san: 'Rc8 Nb7',
          di: '¡Rc8! La torre llega a la octava fila y el peón de d7 la protege. Ataca a la torre de d8. El caballo negro va a b7 para defender, pero Stockfish ya ve ventaja grande para las blancas.',
          hacer: [{ marcar: ['c8'], tipo: 'sol' }],
        },
        {
          san: 'Nc6 Nd6',
          di: '¡Nc6! El caballo ataca la torre de d8 y está protegido por la torre de c8. Las negras contraatacan: Nd6 ataca a la dama de f5 y a la torre de c8.',
          hacer: [{ marcar: ['c6'], tipo: 'sol' }, { flecha: ['d6', 'f5'] }],
        },
        {
          san: 'Nxd8 Nxf5',
          di: 'Spassky no salva su dama: ¡toma la torre de d8! Es mejor que recapturar con la torre: Stockfish le da +6,7 contra +3,6. Las negras se llevan la dama.',
          hacer: [{ marcar: ['d8'], tipo: 'objetivo' }],
        },
        {
          san: 'Nc6',
          di: 'El caballo vuelve a c6 y guarda la casilla d8. El peón de d7 va a coronar y las blancas tienen ventaja decisiva (+6 según Stockfish). La partida terminó con victoria de Spassky: 1-0.',
          hacer: [{ marcar: ['d8'], tipo: 'sol' }, { flecha: ['d7', 'd8'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c75-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '2r2rk1/p4ppp/1p6/n2P4/5Q2/5N2/q4PPP/3RR1K1 w - - 0 21',
        objetivo: 'llega', pieza: 'd5', destino: 'd6', solucion: ['d5d6'],
        enunciado: 'Eres Spassky. Tu peón de d5 es pasado. ¡Avánzalo a d6!',
        explicacion: 'd6: el peón pasado se acerca a la octava fila. Stockfish lo ve como la mejor.',
        pistas: { 'pieza-no-corresponde': 'Mueve el peón de d5.', 'no-cumple-objetivo': 'Lleva el peón de d5 a d6.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c75-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '3r1rk1/p1RP1pp1/1q5p/np3Q2/3N4/8/5PPP/4R1K1 w - - 2 27',
        objetivo: 'llega', pieza: 'c7', destino: 'c8', solucion: ['c7c8'],
        enunciado: 'Lleva tu torre de c7 a c8: el peón de d7 la protege.',
        explicacion: 'Rc8: la torre ataca a la de d8 y está protegida por el peón de d7.',
        pistas: { 'pieza-no-corresponde': 'Mueve la torre de c7.', 'no-cumple-objetivo': 'Lleva la torre de c7 a c8.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c75-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '2Rr1rk1/p2P1pp1/1qNn3p/1p3Q2/8/8/5PPP/4R1K1 w - - 6 29',
        objetivo: 'llega', pieza: 'c6', destino: 'd8', solucion: ['c6d8'],
        enunciado: 'Tu dama está atacada, pero hay algo mejor. Captura la torre de d8 con el caballo.',
        explicacion: 'Nxd8: es mejor que Rxd8, y prepara coronar el peón de d7.',
        pistas: { 'pieza-no-corresponde': 'Mueve el caballo de c6.', 'no-cumple-objetivo': 'Lleva el caballo de c6 a d8.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Spassky y Petrosian!' },
  ],
};
