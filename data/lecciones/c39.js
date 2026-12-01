// Partida clásica 39: Emanuel Lasker – José Raúl Capablanca, San Petersburgo 1914 (cabecera del PGN: "St Petersburg f", 1914.??.??), 1-0 en 42 jugadas.
// Elección documentada: es la partida famosa de Lasker contra Capablanca en San Petersburgo 1914 (Ruy López, Variante del Cambio). Enseña tres ideas claras para niños:
// (1) cambiar damas pronto y ganar con una mayoría de peones (cuatro contra tres en el lado del rey), (2) el caballo en e6, una casilla que ningún peón negro puede atacar,
// y (3) acercar el rey al centro en el final. Dura 42 jugadas y termina con victoria de Lasker (1-0), sin pasar de 30 pasos.
// Fuente de las jugadas: "6. Libros\Improve Your Chess Pattern Recognition.pgn" (cabecera "Lasker, Emanuel - Capablanca, Jose Raul", "St Petersburg f", 1914, 83 plies, 42.Nc5).
// La misma partida aparece en fragmentos en "Opening Laboratory ... 2Answer.pgn" (desde 12.f5) y en Sukhin "1000 Most Famous Chess Combinations" (desde 35.e5), con las mismas jugadas.
// Las otras partidas Lasker – Capablanca de 1914 de los PGN son tablas (Capablanca – Lasker), así que no hay confusión de copias.
// Valoraciones (Stockfish, profundidad 18): 30...Nb6 es un error (mejor 30...Rxe6: +2.5; con 30...Nb6 las blancas pasan a +4); 35.e5 casi la mejor (+6.4; la mejor 35.Rh8 +6.5);
// 38.Nxd7 es la mejor (+7.6); 39.Rh7 es la mejor (+7.5); tras 42.Nc5 las blancas llevan +8.7.
// Lleva el color del ganador: las blancas (lado 'w'). Los ejercicios son con blancas, sin cambiar colores.
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c39',
  numero: 39,
  titulo: 'Lasker – Capablanca',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Lasker – Capablanca',
      texto: 'San Petersburgo, 1914. Un caballo en e6 y un rey que también ataca.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c39-linea',
      titulo: 'El caballo de e6',
      cabecera: 'Lasker – Capablanca · San Petersburgo, 1914',
      lado: 'w',
      final: 'abandono',
      intro: 'En San Petersburgo, en 1914, Emanuel Lasker ganó con blancas a José Raúl Capablanca en 42 jugadas. Jugó con calma: cambió las damas, usó sus peones y su rey, y puso un caballo en e6.',
      pasos: [
        {
          san: 'e4 e5 Nf3 Nc6',
          di: 'Empieza el duelo: los dos mueven el peón de rey y sacan el caballo. Lasker juega con blancas y Capablanca con negras.',
        },
        {
          san: 'Bb5 a6 Bxc6 dxc6',
          di: 'Lasker ataca el caballo de c6 y, tras a6, cambia su alfil por el caballo. Los peones negros quedan doblados en la columna c, aunque Capablanca conserva sus dos alfiles.',
        },
        {
          san: 'd4 exd4 Qxd4 Qxd4',
          di: 'Lasker abre el centro con d4 y las damas se cambian muy pronto. Fíjate en los peones del lado del rey: las blancas tienen cuatro contra tres.',
        },
        {
          san: 'Nxd4 Bd6 Nc3 Ne7',
          di: 'El caballo recupera el peón en d4. Capablanca saca el alfil a d6 y el caballo a e7; Lasker desarrolla el suyo a c3. Parece tranquilo, pero Lasker ya tiene un plan con sus peones.',
        },
        {
          san: 'O-O O-O f4 Re8',
          di: 'Los dos enrocan. Lasker empuja el peón de f4: quiere avanzar sus cuatro peones del lado del rey. Capablanca pone la torre en e8, frente al peón de e4.',
        },
        {
          san: 'Nb3 f6 f5 b6',
          di: 'El caballo de Lasker se retira a b3 y Capablanca juega f6 para vigilar e5. Lasker avanza f5: gana espacio y tapa el camino del alfil negro de c8.',
        },
        {
          san: 'Bf4 Bb7 Bxd6 cxd6',
          di: 'Lasker cambia su alfil por el alfil negro de d6: Capablanca se queda sin la pareja de alfiles. Su peón de d6 queda aislado, sin peones vecinos que lo cuiden.',
          hacer: [{ marcar: ['d6'], tipo: 'zona' }],
        },
        {
          san: 'Nd4 Rad8 Ne6 Rd7',
          di: 'El caballo vuelve a d4 y salta a e6: una casilla donde ningún peón negro puede echarlo. Desde allí ataca la torre de d8, que se aparta a d7.',
          hacer: [{ marcar: ['e6'], tipo: 'sol' }],
        },
        {
          san: 'Rad1 Nc8 Rf2 b5',
          di: 'Lasker pone una torre en d1 para atacar el peón de d6. Capablanca lo protege con el caballo de c8. Lasker lleva la otra torre a f2 y Capablanca avanza b5.',
        },
        {
          san: 'Rfd2 Rde7 b4 Kf7',
          di: 'Las dos torres blancas apuntan a d6. La torre negra va a e7. Lasker avanza b4 para frenar los peones negros, y el rey negro sube a f7, junto al caballo de e6.',
        },
        {
          san: 'a3 Ba8 Kf2 Ra7',
          di: 'Lasker protege b4 con a3. Capablanca retira el alfil a a8, y Lasker acerca su rey al centro: en el final, con pocas piezas, el rey es una pieza fuerte.',
        },
        {
          san: 'g4 h6 Rd3 a5',
          di: 'Lasker avanza g4 para ganar más espacio, y Capablanca juega h6. La torre blanca pasa a d3 y Capablanca ataca el peón de b4 con a5.',
        },
        {
          san: 'h4 axb4 axb4 Rae7',
          di: 'Los peones de Lasker del lado del rey avanzan juntos: h4. Se cambian los peones de a y b, y la torre negra vuelve a e7.',
        },
        {
          san: 'Kf3 Rg8 Kf4 g6',
          di: 'El rey blanco camina hasta f4: ¡en el final el rey también ataca! Capablanca intenta frenar los peones del rey con Rg8 y g6, que ataca el peón de f5.',
        },
        {
          san: 'Rg3 g5+ Kf3',
          di: 'Lasker lleva la torre a g3 y Capablanca da jaque con el peón, g5. El rey se retira a f3: su caballo de e6 y su peón de f5 siguen muy firmes.',
          variantes: [
            {
              nombre: 'Más duro era Rxe6',
              san: 'Rxe6 fxe6+ Kxe6 Rh3',
              di: 'Capablanca podía dar torre por caballo y peón. Las blancas seguían mejor, pero con menos ventaja que en la partida.',
            },
          ],
        },
        {
          san: 'Nb6 hxg5 hxg5 Rh3',
          di: 'Capablanca juega Nb6 y es un error: las blancas pasan a tener una ventaja grande. Lasker abre la columna h con hxg5 y pone la torre en h3.',
        },
        {
          san: 'Rd7 Kg3 Ke8 Rdh1',
          di: 'Capablanca mueve la torre a d7 y el rey a e8. Lasker pone su rey en g3 y dobla las torres en la columna h: las dos apuntan al lado negro.',
        },
        {
          san: 'Bb7 e5 dxe5 Ne4',
          di: 'Capablanca saca el alfil a b7. Lasker rompe el centro con e5, una jugada muy fuerte que abre líneas. Si las negras capturan, el caballo de c3 salta a e4 con gran fuerza.',
          hacer: [{ flecha: ['e4', 'e5'] }],
        },
        {
          san: 'Nd5 N6c5 Bc8 Nxd7',
          di: 'El caballo negro va a d5. Lasker pone un caballo en c5 que ataca la torre de d7. El alfil la protege desde c8, pero Nxd7 gana una torre por un caballo.',
          hacer: [{ marcar: ['d7'], tipo: 'objetivo' }],
        },
        {
          san: 'Bxd7 Rh7 Rf8 Ra1',
          di: 'Capablanca recupera el caballo con el alfil. La torre blanca entra en la séptima fila con Rh7. Capablanca mueve su torre a f8 y Lasker lleva la otra torre a a1.',
        },
        {
          san: 'Kd8 Ra8+ Bc8 Nc5',
          di: 'El rey negro va a d8 y Lasker da jaque con Ra8+. El alfil bloquea en c8 y Lasker juega Nc5: la ventaja blanca es enorme, y Lasker ganó la partida.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c39-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '4k1r1/1b1r4/1nppNp2/1p3Pp1/1P2P1P1/2N3KR/2P5/7R w - - 6 35',
        objetivo: 'llega', pieza: 'e4', destino: 'e5', solucion: ['e4e5'],
        enunciado: 'Eres Lasker. Tus torres vigilan la columna h. ¡Abre el centro empujando tu peón de e4!',
        explicacion: 'e5! abre líneas para tus caballos y torres. Es una jugada muy fuerte, y Lasker la jugó.',
        pistas: { 'no-cumple-objetivo': 'El peón de e4 da un paso adelante, a e5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c39-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '2b1k1r1/3r4/2p2p2/1pNnpPp1/1P2N1P1/6KR/2P5/7R w - - 4 38',
        objetivo: 'captura', destino: 'd7', solucion: ['c5d7'],
        enunciado: 'Eres Lasker. Tu caballo de c5 ataca la torre de d7. ¡Cómela!',
        explicacion: 'Nxd7: ganas una torre a cambio de un caballo, y tu ventaja crece. Es la mejor jugada.',
        pistas: { 'no-cumple-objetivo': 'Captura con el caballo de c5 la torre que está en d7.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c39-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '4k1r1/3b4/2p2p2/1p1npPp1/1P2N1P1/6KR/2P5/7R w - - 0 39',
        objetivo: 'llega', pieza: 'h3', destino: 'h7', solucion: ['h3h7'],
        enunciado: 'Eres Lasker. La columna h está abierta. ¡Entra con una torre a la séptima fila y ataca al alfil!',
        explicacion: 'Rh7: la torre invade la séptima fila y ataca al alfil de d7. Es la mejor jugada.',
        pistas: { 'no-cumple-objetivo': 'La torre de h3 sube por la columna h hasta la casilla h7.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Lasker y Capablanca!' },
  ],
};
