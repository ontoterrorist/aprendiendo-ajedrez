// Partida clásica 30: Emanuel Lasker – Wilhelm Steinitz, match por el título mundial, Montreal 1894, partida 15 (encabezado del PGN: "World Championship (Game 15), Montreal", 1894.??.??), 1-0 en 44 jugadas (87 plies).
// Elección documentada: es la partida indicada. Tiene una idea clara para un niño: Lasker se queda con un peón aislado en d4 (y luego con dos peones colgantes), lo usa para ganar espacio
// y al final lo lanza con d5 y d6. La partida real es larga (44 jugadas), así que SE CORTA en la jugada 38 (38...Qxf7), cuando ya está claramente ganada (Stockfish: +5,9); se omite `final` y la intro lo dice.
// Fuente de las jugadas: PGN "Chess Secrets - Giants of Innovation" de Pritchett (Everyman 2011): 87 plies, última jugada 44.Bd5. Las otras partidas Lasker–Steinitz de 1894 del índice son otras (otros números de jugadas).
// Lleva el color del ganador: las blancas (lado 'w'); los ejercicios no necesitan voltearse.
// Comprobados con Stockfish (prof. 20): 23.c5, 34.d5 y 38.Rxf7 son la mejor jugada en su posición. Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c30',
  numero: 30,
  titulo: 'Lasker – Steinitz',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Lasker – Steinitz',
      texto: 'Montreal, 1894. Un peón aislado que espera su momento y se lanza al ataque.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c30-linea',
      titulo: 'El peón aislado se lanza',
      cabecera: 'Lasker – Steinitz · Match por el título mundial, Montreal, 1894 (partida 15)',
      lado: 'w',
      intro: 'En la partida 15 del match de 1894, Emanuel Lasker ganó con blancas a Steinitz en 44 jugadas. Aquí vemos hasta la jugada 38, cuando ya está claro quién gana. Mira el peón de d4: espera, espera y al final se lanza.',
      pasos: [
        {
          san: 'd4 d5 c4 e6',
          di: 'Lasker abre con el peón de dama y ofrece el peón de c4: es el Gambito de Dama. Las negras lo rechazan y defienden d5 con e6.',
        },
        {
          san: 'Nc3 Nf6 Nf3 Be7',
          di: 'Los dos sacan los caballos hacia el centro. El alfil negro va a e7, listo para enrocar.',
        },
        {
          san: 'e3 O-O Bd3 c5',
          di: 'Lasker juega e3 y saca el alfil a d3. Las negras enrocan y atacan el peón de d4 con c5.',
        },
        {
          san: 'O-O cxd4 exd4 dxc4',
          di: 'Se cambian peones y las blancas quedan con el peón de d4 solo, sin peones amigos a los lados: es un peón aislado. A cambio, sus piezas quedan activas. Las negras toman en c4.',
          hacer: [{ marcar: ['d4'], tipo: 'zona' }],
        },
        {
          san: 'Bxc4 Nbd7 Bb3 Nb6',
          di: 'El alfil recupera el peón. Las negras sacan el caballo a d7 y luego a b6. Lasker retira el alfil a b3, donde sigue apuntando al centro.',
        },
        {
          san: 'Bg5 Bd7 Qd3 Rc8',
          di: 'El alfil de c1 sale a g5 y presiona el caballo de f6. Las negras sacan el alfil, Lasker pone la dama en d3 y las negras una torre en la columna c.',
        },
        {
          san: 'Ne5 Bc6 Nxc6 Rxc6',
          di: 'El caballo salta a e5, una casilla central muy buena, junto al peón aislado. Se cambia por el alfil de c6 y la torre recupera.',
          hacer: [{ marcar: ['e5'], tipo: 'sol' }],
        },
        {
          san: 'Rfd1 Nfd5 Bxe7 Nxe7',
          di: 'La torre se pone en d1, detrás del peón aislado, para apoyarlo. Las negras ponen un caballo en d5, en el centro. Se cambian los alfiles.',
        },
        {
          san: 'Bc2 Ng6 Qf3 Nd5',
          di: 'El alfil se va a c2 y apunta al lado del rey negro. La dama pasa a f3. Las negras mueven los caballos: uno a g6 y el otro a d5.',
        },
        {
          san: 'Be4 Nxc3 bxc3 Rb6',
          di: 'El alfil va a e4 y apunta al caballo de d5. Se cambian caballos y las blancas recapturan con el peón. Ahora c3 y d4 quedan juntos, sin vecinos: son peones colgantes.',
          hacer: [{ marcar: ['c3', 'd4'], tipo: 'zona' }],
        },
        {
          san: 'c4 f5 Bc2 Qf6',
          di: 'Lasker empuja su peón a c4 para ganar espacio. Las negras juegan f5, el alfil se retira a c2 y las negras sacan la dama a f6.',
        },
        {
          san: 'c5 Rc6 Rab1 Nh4',
          di: 'c5 ataca la torre de b6 y la echa a c6. Lasker pone la otra torre en la columna b. El caballo negro salta a h4 y ataca a la dama.',
          hacer: [{ flecha: ['c4', 'c5'] }],
        },
        {
          san: 'Qe3 Rc7 f4 Ng6',
          di: 'La dama se aparta a e3. Con f4 Lasker le quita la casilla e5 a las negras. El caballo negro vuelve a g6.',
        },
        {
          san: 'Bb3 Re7 a4 Rd8',
          di: 'El alfil vuelve a b3 y apunta al peón de e6. Lasker empieza a empujar los peones del flanco de dama con a4. Las negras mueven sus torres.',
        },
        {
          san: 'a5 a6 Ba4 Qh4',
          di: 'El peón de a5 impide que las negras jueguen b6. El alfil pasa a a4 y las negras llevan la dama a h4.',
        },
        {
          san: 'g3 Qg4 Rd2 Nf8',
          di: 'g3 echa a la dama de h4. Lasker coloca la torre en d2, para llevarla después a la columna b, y las negras mandan el caballo a f8.',
        },
        {
          san: 'Bd1 Qg6 d5 Rf7',
          di: 'El alfil ataca a la dama negra desde d1. Y ahora, ¡d5! El peón aislado se lanza al centro y abre líneas. Las negras llevan la torre a f7.',
          hacer: [{ flecha: ['d4', 'd5'] }],
        },
        {
          san: 'd6 Qf6 Rdb2 g5',
          di: 'El peón llega a d6, protegido por el peón de c5. Lasker pone las dos torres en la columna b y las negras intentan abrir el juego con g5.',
          hacer: [{ marcar: ['d6'], tipo: 'sol' }],
        },
        {
          san: 'Rxb7 gxf4 Rxf7 Qxf7',
          di: 'Rxb7 gana un peón y ataca la torre de f7. Se cambian las torres. Las blancas están claramente mejor: cortamos aquí, en la jugada 38.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c30-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '5rk1/pp4pp/1r2pqn1/5p2/2PP4/5Q2/P1B2PPP/R2R2K1 w - - 2 23',
        objetivo: 'llega', pieza: 'c4', destino: 'c5', solucion: ['c4c5'],
        enunciado: 'Eres Lasker. Tu peón de c4 puede avanzar y atacar la torre negra de b6.',
        explicacion: 'c5: el peón ataca la torre y gana espacio en el flanco de dama.',
        pistas: { 'no-cumple-objetivo': 'El peón de c4 da un paso adelante, a c5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c30-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '3r1nk1/1p2r1pp/p3p1q1/P1P2p2/3P1P2/4Q1P1/3R3P/1R1B2K1 w - - 5 34',
        objetivo: 'llega', pieza: 'd4', destino: 'd5', solucion: ['d4d5'],
        enunciado: 'Eres Lasker. Es el momento de poner en marcha tu peón aislado: ¡rompe el centro!',
        explicacion: 'd5: abre líneas y el peón llega después a d6, protegido por el peón de c5.',
        pistas: { 'no-cumple-objetivo': 'El peón de d4 da un paso adelante, a d5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c30-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '3r1nk1/1R3r1p/p2Ppq2/P1P2p2/5p2/4Q1P1/7P/1R1B2K1 w - - 0 38',
        objetivo: 'llega', pieza: 'b7', destino: 'f7', solucion: ['b7f7'],
        enunciado: 'Eres Lasker. Tu torre de b7 está frente a la torre negra de f7. Cámbiala y sigue mejor.',
        explicacion: 'Rxf7: se cambian las torres y las blancas conservan una gran ventaja.',
        pistas: { 'no-cumple-objetivo': 'La torre de b7 recorre la séptima fila hasta capturar en f7.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Lasker y Steinitz!' },
  ],
};
