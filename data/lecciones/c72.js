// Partida clásica 72: Bobby Fischer – Efim Geller, Montecarlo 1967, 0-1 en 25 jugadas. Defensa Siciliana (variante Najdorf) con el famoso "peón envenenado" de b2: Geller aguanta el ataque y gana.
// Elección documentada: de los Fischer – Geller de 1967 (Montecarlo y Skopje) se elige la de Montecarlo, porque tiene una idea que un niño recuerda: la dama negra se come un peón lejos de su rey y el ataque blanco no basta.
// Fuente de las jugadas: "Chess Secrets - The Giants of Power Play" (Neil McDonald, Everyman 2009), partida "Fischer, R. – Geller, E.", Event "Monte Carlo", fecha 1967.??.??, 0-1, 50 medias jugadas (sitio "?").
// La cabecera solo dice "Monte Carlo"; no trae ronda ni fecha exacta, y no se afirma ninguna. La línea empieza en la jugada 7 (tras 6...e6), con fen, y llega hasta la última jugada del PGN, 25...Ke6 (0-1).
// Lleva el color del ganador: las negras (lado 'b'). Los ejercicios están volteados (colores cambiados). Las explicaciones son de Capi (originales, CC BY 4.0).
// Valoraciones con Stockfish (prof. 14, desde el punto de vista de las blancas): 7...Qb6, 8...Qxb2, 9...Qa3, 12...bxc6, 15...dxe5, 17...Rf8, 18...Rxf1+, 20...dxc4, 21...Qd3 y 22...Be4 son la primera opción;
// 13...Nd5 fue algo menos exacta que 13...dxe5 (+0,9 frente a +0,2); 20.Bg4 es el momento clave: antes las blancas estaban mejor (+1,5 con 20.Qc2) y después 20...dxc4 deja -0,9; 22...Be4 da -2,4 (la alternativa 22...Qe4 solo -0,6).

export default {
  id: 'c72',
  numero: 72,
  titulo: 'Fischer – Geller',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Fischer – Geller',
      texto: 'Montecarlo, 1967. Un peón "envenenado" y un ataque que no alcanza.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c72-linea',
      titulo: 'El peón envenenado',
      cabecera: 'Fischer – Geller · Montecarlo, 1967',
      fen: 'rnbqkb1r/1p3ppp/p2ppn2/6B1/3NP3/2N5/PPP2PPP/R2QKB1R w KQkq - 0 7',
      lado: 'b',
      final: 'abandono',
      intro: 'Montecarlo, 1967: Efim Geller, con negras, ganó a Bobby Fischer en 25 jugadas. Empezamos en la jugada 7, en una Siciliana. Fíjate en cómo la dama negra se come un peón lejos de casa y en cómo las negras resisten el ataque.',
      pasos: [
        {
          san: 'f4 Qb6',
          di: 'Fischer avanza el peón de f para atacar con fuerza. Geller saca la dama a b6: desde ahí ataca el caballo de d4 y el peón de b2.',
          hacer: [{ flecha: ['b6', 'd4'] }, { flecha: ['b6', 'b2'] }],
        },
        {
          san: 'Qd2 Qxb2',
          di: 'Fischer defiende su caballo y sigue el ataque. Geller se come el peón de b2. Es un peón "envenenado": su dama se aleja de su rey y puede quedar en peligro.',
          hacer: [{ marcar: ['b2'], tipo: 'objetivo' }],
        },
        {
          san: 'Rb1 Qa3',
          di: 'La torre blanca ataca a la dama negra, que escapa a a3. Desde allí presiona al caballo de c3 y vuelve a mirar hacia el centro.',
          hacer: [{ flecha: ['a3', 'c3'] }],
        },
        {
          san: 'f5 Nc6',
          di: 'Fischer empuja el peón de f para romper la defensa del rey negro. Geller saca el caballo a c6 y presiona al caballo de d4.',
        },
        {
          san: 'fxe6 fxe6',
          di: 'Fischer captura en e6 y Geller recaptura con el peón de f7. Cambio de peones: la columna f queda abierta y el rey negro, un poco desprotegido.',
        },
        {
          san: 'Nxc6 bxc6',
          di: 'Fischer cambia su caballo por el de c6. Geller recaptura con el peón de b7, que es la jugada más segura según Stockfish.',
          hacer: [{ marcar: ['c6'], tipo: 'luz' }],
        },
        {
          san: 'e5 Nd5',
          di: 'El peón de e5 ataca al caballo de f6. Geller lo pone en d5. Stockfish prefería dxe5, que era algo más exacta, pero Nd5 también permite seguir jugando.',
          hacer: [{ marcar: ['d5'], tipo: 'zona' }],
        },
        {
          san: 'Nxd5 cxd5',
          di: 'Cambio de caballos. Geller recaptura con el peón de c6 y deja un peón en d5, en el centro.',
        },
        {
          san: 'Be2 dxe5',
          di: 'Fischer lleva el alfil a e2 para poder enrocar. Geller captura el peón de e5. Ahora tiene dos peones más, aunque su rey todavía está en el centro.',
          hacer: [{ marcar: ['e5'], tipo: 'sol' }],
        },
        {
          san: 'O-O Bc5+',
          di: 'Fischer enroca. Geller saca el alfil a c5 con jaque: la diagonal hacia g1 está abierta y el rey blanco tiene que moverse.',
          hacer: [{ flecha: ['c5', 'g1'] }],
        },
        {
          san: 'Kh1 Rf8',
          di: 'El rey blanco se esconde en h1. Geller pone su torre en la columna f, frente a la torre blanca de f1.',
        },
        {
          san: 'c4 Rxf1+',
          di: 'Fischer ataca el peón de d5 con c4. Geller cambia las torres en f1, para dejar menos piezas de ataque a su rival.',
        },
        {
          san: 'Rxf1 Bb7',
          di: 'Fischer recaptura con la torre. El alfil negro sale a b7 y defiende el peón de d5 desde lejos.',
          hacer: [{ flecha: ['b7', 'd5'] }],
          variantes: [
            {
              nombre: 'Una jugada mejor para Fischer',
              san: 'Qc2 g6',
              di: 'Qc2 mantenía mejor a las blancas (+1,5 según Stockfish). Con Bg4, en la partida, la ventaja pasó a las negras.',
            },
          ],
        },
        {
          san: 'Bg4 dxc4',
          di: 'Fischer lleva el alfil a g4 y amenaza a e6. Pero Geller captura en c4 y, de pronto, las negras están mejor.',
          hacer: [{ marcar: ['c4'], tipo: 'sol' }],
        },
        {
          san: 'Bxe6 Qd3',
          di: '¡Qd3! La dama negra ofrece cambiar damas y ataca la torre de f1. Es la única buena: la segunda opción de Stockfish deja a las blancas muy por encima (+6).',
          hacer: [{ flecha: ['a3', 'd3'] }, { marcar: ['f1'], tipo: 'x' }],
        },
        {
          san: 'Qe1 Be4',
          di: 'Fischer evita el cambio y defiende la torre. Geller coloca el alfil en e4: es la mejor jugada, por mucho, según Stockfish.',
          hacer: [{ marcar: ['e4'], tipo: 'sol' }],
        },
        {
          san: 'Bg4 Rb8',
          di: 'El alfil blanco vuelve a g4. Geller lleva la torre a la columna b, que quedó abierta cuando se comió el peón de b2.',
        },
        {
          san: 'Bd1 Kd7',
          di: 'Fischer retira el alfil a d1. Geller mueve su rey a d7, buscando un lugar más seguro entre sus propias piezas.',
        },
        {
          san: 'Rf7+ Ke6',
          di: 'La torre da jaque en f7, pero el rey negro avanza a e6, bien protegido por sus piezas. Las blancas no tienen más ataque y la partida terminó con victoria de Geller: 0-1.',
          hacer: [{ marcar: ['e6'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c72-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r3kb1r/pppq2pp/2n5/3npp2/6b1/PQ1PPN2/1P3PPP/RNB1KB1R w KQkq - 2 8',
        objetivo: 'captura', destino: 'b7', solucion: ['b3b7'],
        enunciado: 'Colores cambiados: eres Geller. Come con tu dama el peón de b7, el famoso peón envenenado.',
        explicacion: 'Qxb2 en la partida: Stockfish la considera la mejor, aunque es arriesgada.',
        pistas: { 'no-cumple-objetivo': 'Tu dama de b3 puede capturar el peón de b7.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c72-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '1r2kb1r/p1pq2pp/Q1n5/4p3/6b1/P1nPPN2/1P4PP/R1B1KB1R w KQk - 0 12',
        objetivo: 'captura', destino: 'c3', solucion: ['b2c3'],
        enunciado: 'Colores cambiados: eres Geller. Recaptura el caballo de c3 con un peón.',
        explicacion: 'bxc6 en la partida: es más segura que la otra opción, d5, que le da ventaja al rival.',
        pistas: { 'no-cumple-objetivo': 'Captura el caballo de c3 con el peón de b2.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c72-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '5r1k/p2q2pp/Q7/2P5/2B1P1b1/P3b3/1B4PP/R3K3 w Q - 0 21',
        objetivo: 'llega', pieza: 'a6', destino: 'd6', solucion: ['a6d6'],
        enunciado: 'Colores cambiados: eres Geller. Lleva tu dama de a6 a d6: ataca y ofrece cambiar damas.',
        explicacion: 'Qd3 en la partida: ataca la torre y ofrece cambio. Es la jugada exacta.',
        pistas: { 'pieza-no-corresponde': 'Mueve la dama de a6.', 'no-cumple-objetivo': 'Lleva la dama de a6 a d6.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Fischer y Geller!' },
  ],
};
