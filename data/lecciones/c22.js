// Partida clásica 22: Paulsen – Morphy, Nueva York 1857, 0-1 en 28 jugadas. La partida de la combinación final de Morphy: 17...Qxf3!! y una red de jaques.
// Elección documentada: es la partida más conocida entre los dos; se ve entera (28 jugadas) hasta el final. Tiene una idea que un niño recuerda:
// sacrificar la dama (Qxf3) para abrir la columna g y atacar el rey con jaques descubiertos de la torre y el alfil.
// Fuentes de las jugadas: Gary Lane, "The Greatest Ever Chess Tricks and Traps" (Everyman 2008): "Paulsen, L. - Morphy, P., New York, 1857, 0-1, 28...Be3";
// y "Morphy - 59 Official Games" (PGN de Eric): "L. Paulsen - Morphy, 1857, 0-1": mismas jugadas, solo cambia el orden de 2.Nc3 Nc6 3.Nf3 (transposición).
// La partida termina en 28...Be3 (resultado 0-1: las blancas se rinden). Lleva el color del ganador: las negras (lado 'b').
// Los ejercicios tienen los colores invertidos (blancas siempre al mover). Comprobado con Stockfish (prof. 20): 17...Qxf3, 19...Bh3 y 26...Re2 son las mejores;
// 19...Bh3 (-5.4) frente a las demás (+1.9 o peor); 24...Bxf2 amenaza Bg2#; tras 19...Bh3 las blancas ya perdían (20.Rd1 permite mate en 7; la mejor defensa era 20.Qd3).
// Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c22',
  numero: 22,
  titulo: 'Paulsen – Morphy',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Paulsen – Morphy',
      texto: 'Nueva York, 1857. Morphy regala su dama y la partida termina con una lluvia de jaques.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c22-linea',
      titulo: 'La dama que se regala',
      cabecera: 'Paulsen – Morphy · Nueva York, 1857',
      lado: 'b',
      final: 'abandono',
      intro: 'Paul Morphy, con negras, juega contra Louis Paulsen en Nueva York, en 1857. Vemos la partida entera: 28 jugadas. Fíjate cómo sus piezas se acercan al rey blanco antes del gran golpe.',
      pasos: [
        {
          san: 'e4 e5 Nf3 Nc6',
          di: 'Los dos empiezan igual: peón de rey al centro y caballo de rey a su mejor casilla. Así se desarrollan las piezas con rapidez.',
        },
        {
          san: 'Nc3 Nf6',
          di: 'Cada uno saca su otro caballo. Los cuatro caballos miran al centro.',
        },
        {
          san: 'Bb5 Bc5',
          di: 'Paulsen saca el alfil a b5 y presiona al caballo de c6. Morphy saca el suyo a c5: desde ahí apunta a f2, el punto débil junto al rey blanco.',
          hacer: [{ flecha: ['c5', 'f2'] }],
        },
        {
          san: 'O-O O-O',
          di: 'Los dos enrocan para poner el rey a salvo y sacar las torres al juego.',
        },
        {
          san: 'Nxe5 Re8',
          di: 'Paulsen se lleva el peón de e5 con el caballo. Morphy pone la torre en e8: el caballo queda atacado y sin ningún amigo que lo defienda.',
          hacer: [{ flecha: ['e8', 'e5'] }],
        },
        {
          san: 'Nxc6 dxc6',
          di: 'El caballo cambia por el caballo de c6. Morphy recupera con el peón de d: así abre el camino de su dama y de su alfil de c8.',
        },
        {
          san: 'Bc4 b5',
          di: 'El alfil blanco se va a c4 y apunta a f7. Morphy lo ataca con el peón de b5 para echarlo.',
        },
        {
          san: 'Be2 Nxe4',
          di: 'El alfil se retira a e2. Morphy se come el peón de e4 con el caballo, y de paso ataca al caballo de c3.',
        },
        {
          san: 'Nxe4 Rxe4',
          di: 'Cambian los caballos: Nxe4 y la torre negra recupera con Rxe4. Ahora la torre queda muy activa en medio del tablero.',
        },
        {
          san: 'Bf3 Re6',
          di: 'El alfil ataca a la torre. Morphy la retira a e6, desde donde sigue vigilando la columna e.',
        },
        {
          san: 'c3 Qd3',
          di: '¡Qd3! La dama negra se mete en el campo de las blancas y ataca el alfil de f3. La dama blanca no puede tomarla: su propio peón de d2 le tapa el camino.',
          hacer: [{ flecha: ['d3', 'f3'] }, { marcar: ['d2'], tipo: 'zona' }],
        },
        {
          san: 'b4 Bb6',
          di: 'b4 ataca el alfil negro, que se retira a b6. Desde allí sigue mirando a f2, justo delante del rey blanco.',
          hacer: [{ flecha: ['b6', 'f2'] }],
        },
        {
          san: 'a4 bxa4',
          di: 'Las blancas empujan el peón a a4 para atacar b5. Morphy lo captura con su peón.',
        },
        {
          san: 'Qxa4 Bd7',
          di: 'La dama blanca recupera el peón y ataca el peón de c6. Morphy lo protege con el alfil de d7, que además termina de sacar sus piezas.',
        },
        {
          san: 'Ra2 Rae8',
          di: 'Ra2 protege la segunda fila, donde la dama negra molesta. Morphy trae la otra torre a e8: dos torres, dos alfiles y la dama, todos mirando al rey blanco.',
        },
        {
          san: 'Qa6 Qxf3',
          di: 'La dama blanca va a a6. Pero Morphy tiene una sorpresa: ¡Qxf3!, regala su dama. Si las blancas la toman, se abre la columna g y el rey queda sin protección.',
          hacer: [{ flecha: ['d3', 'f3'] }],
        },
        {
          san: 'gxf3 Rg6+',
          di: 'Las blancas toman con el peón de g, y eso abre la columna g. La torre negra salta a g6 y da jaque: el rey blanco ya no tiene escudo.',
          hacer: [{ flecha: ['g6', 'g1'] }],
        },
        {
          san: 'Kh1 Bh3',
          di: 'El rey se va a h1. ¡Bh3! es la mejor jugada: amenaza Bg2+, y cuando el alfil se mueva, la torre de g6 dará jaque descubierto.',
          hacer: [{ flecha: ['h3', 'g2'] }],
          variantes: [
            {
              nombre: 'La mejor defensa: Qd3',
              san: 'Qd3 f5',
              di: 'Qd3 era la mejor defensa blanca, según Stockfish, pero las negras ganan igual: sus piezas dominan el tablero y el rey blanco sigue muy débil.',
            },
          ],
        },
        {
          san: 'Rd1 Bg2+',
          di: 'Rd1 no sirve de nada. Morphy da jaque con el alfil: el rey blanco no puede comerlo porque la torre de g6 lo protege.',
        },
        {
          san: 'Kg1 Bxf3+',
          di: 'El rey tiene que ir a g1. Ahora el alfil se aparta tomando el peón de f3: la torre de g6 da jaque descubierto y el alfil, además, ataca la torre de d1.',
          hacer: [{ flecha: ['f3', 'd1'] }],
        },
        {
          san: 'Kf1 Bg2+',
          di: 'El rey se va a f1 y el alfil vuelve a g2 con jaque. Los jaques no dejan respirar al rey blanco.',
        },
        {
          san: 'Kg1 Bh3+',
          di: 'El rey vuelve a g1. El alfil se mueve a h3 y otra vez la torre da jaque descubierto. El rey solo puede ir a h1.',
        },
        {
          san: 'Kh1 Bxf2',
          di: 'Ahora, ¡Bxf2! El alfil de b6 se lleva el peón de f2 y amenaza Bg2#: un mate apoyado por la torre de g6.',
          hacer: [{ flecha: ['h3', 'g2'] }, { marcar: ['h1'], tipo: 'objetivo' }],
        },
        {
          san: 'Qf1 Bxf1',
          di: 'La dama blanca se pone en f1 para tapar el mate. Pero Morphy la toma con el alfil.',
        },
        {
          san: 'Rxf1 Re2',
          di: 'Las blancas toman el alfil con la torre. La torre negra entra en la segunda fila y las piezas de Morphy siguen mucho más activas que las blancas.',
        },
        {
          san: 'Ra1 Rh6',
          di: 'Una torre blanca se retira a a1. Morphy lleva la otra torre a h6 para apuntar al peón de h2, el que protege a su rey.',
          hacer: [{ flecha: ['h6', 'h2'] }],
        },
        {
          san: 'd4 Be3',
          di: 'd4 abre una salida para el alfil blanco, pero Be3 ataca el alfil de c1 y el peón de d4. Las negras ganan por mucho: aquí las blancas se rinden.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c22-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '2b2rk1/r2p1ppp/2pQ1b2/1p6/8/qBP1R3/P1PB1PPP/4R1K1 w - - 4 17',
        objetivo: 'llega', pieza: 'd6', destino: 'f6', solucion: ['d6f6'],
        enunciado: 'Colores cambiados: ¡sacrifica tu dama! Cómete el alfil de f6, aunque te lo recuperen.',
        explicacion: 'Qxf6! Si te la toman con el peón, se abre la columna g y empieza el ataque al rey.',
        pistas: { 'no-cumple-objetivo': 'La dama de d6 captura el alfil de f6 por la fila.', 'pieza-no-corresponde': 'Usa la dama de d6.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c22-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '2b2r1k/r2p1p1p/2p2p2/1p6/8/qBP3R1/P1PB1PPP/4R1K1 w - - 2 19',
        objetivo: 'llega', pieza: 'd2', destino: 'h6', solucion: ['d2h6'],
        enunciado: 'Colores cambiados: tu torre da jaque desde la columna g. Lleva el alfil a h6 para el siguiente golpe.',
        explicacion: 'Bh6 amenaza Bg7+, y luego los jaques descubiertos de la torre. Es la mejor jugada.',
        pistas: { 'no-cumple-objetivo': 'El alfil de d2 va por la diagonal hasta h6.', 'pieza-no-corresponde': 'Usa el alfil de d2.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c22-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '2b2r1k/r2p1B1p/2p5/1p6/8/2P3R1/P1P2PPP/4R1K1 w - - 0 26',
        objetivo: 'llega', pieza: 'e1', destino: 'e7', solucion: ['e1e7'],
        enunciado: 'Colores cambiados: entra con la torre de e1 en la séptima fila, donde están los peones rivales.',
        explicacion: 'Re7: la torre entra en la fila 7 y tus piezas siguen mucho más activas.',
        pistas: { 'no-cumple-objetivo': 'La torre de e1 sube por la columna e hasta e7.', 'pieza-no-corresponde': 'Usa la torre de e1.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Paulsen y Morphy!' },
  ],
};
