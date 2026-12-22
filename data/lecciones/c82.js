// Partida clásica 82: Karpov – Korchnoi, match de Candidatos (final), Moscú 1974, partida 6 (encabezado del PGN: "6th matchgame, Moscow Candidates", fecha 1974.??.??, 1-0, 31 jugadas). Defensa Petroff.
// Elección: del duelo de 1974 hay en la colección cinco partidas (tres tablas y dos victorias de Karpov). De las dos victorias se descarta la Siciliana Dragón de 27 jugadas (su encabezado dice solo "Moscow Candidates Final", sin ronda,
// y el PGN termina en 27.Qh8+ sin resultado claro) y se elige esta, cuya cabecera es explícita (partida 6) y que se ve de principio a fin con una idea simple: las negras sacrifican para atacar y las blancas se defienden con calma.
// Se muestran las jugadas 3 a 31 (la línea parte de 1.e4 e5 2.Nf3 Nf6). El PGN termina en 31.Rxe6 (1-0); no se declara 'abandono' porque la fuente no dice cómo acabó.
// Fuente: PGN de la carpeta de Eric (Nigel Davies, "10 Great Ways to Get Better at Chess", Everyman 2010); jugadas normalizadas con buscar-partida.mjs.
// Comprobado con Stockfish (prof. 16): 13.Qxb7 es la mejor (+0.26; las demás, -0.8 o peor); 16.Rf1 es la mejor (+1.27) y 16.Kf1 es mala (-4.78); en 15 las negras tenían mejor Bd6 (+0.33); 31.Rxe6 es muy fuerte (+4.4).
// Lleva el color del ganador: las blancas (lado 'w'). Todos los ejercicios son de las blancas (sin voltear).
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c82',
  numero: 82,
  titulo: 'Karpov – Korchnoi',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Karpov – Korchnoi',
      texto: 'Moscú, 1974. Las negras sacrifican piezas para atacar, y las blancas se defienden con calma.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c82-linea',
      titulo: 'Defender con calma',
      cabecera: 'Karpov – Korchnoi · Candidatos, Moscú, 1974 (partida 6)',
      fen: 'rnbqkb1r/pppp1ppp/5n2/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
      lado: 'w',
      intro: 'Anatoly Karpov jugó con blancas contra Viktor Korchnoi en la final de Candidatos de 1974. Empezamos en la jugada 3 de una Defensa Petroff y vemos hasta la jugada 31. Fíjate en cómo se defiende Karpov.',
      pasos: [
        {
          san: 'Nxe5 d6',
          di: 'El caballo blanco captura el peón de e5. Las negras no lo capturan de vuelta: atacan al caballo con el peón de d6 para echarlo de allí.',
        },
        {
          san: 'Nf3 Nxe4',
          di: 'El caballo vuelve a f3 y las negras capturan el peón de e4 con su caballo. Cada bando ha ganado un peón y la partida sigue abierta.',
        },
        {
          san: 'd4 d5',
          di: 'Las blancas ponen un peón en el centro con d4. Las negras contestan con d5 y el caballo de e4 queda muy bien defendido.',
        },
        {
          san: 'Bd3 Be7',
          di: 'El alfil sale a d3 y mira hacia el caballo de e4. Las negras sacan su alfil a e7, que prepara el enroque.',
        },
        {
          san: 'O-O Nc6',
          di: 'Las blancas enrocan para proteger al rey. Las negras sacan el caballo a c6 y atacan el peón de d4.',
        },
        {
          san: 'Re1 Bg4',
          di: 'La torre se pone en la columna e, frente al caballo de e4. El alfil negro clava el caballo de f3: si se mueve, puede dejar sin protección a la dama.',
        },
        {
          san: 'c3 f5',
          di: 'El peón de c3 protege al peón de d4. Las negras empujan el peón de f a f5 para que el caballo de e4 no pueda ser atacado fácilmente.',
        },
        {
          san: 'Qb3 O-O',
          di: 'La dama sale a b3 y ataca el peón de b7, que está solito. Las negras enrocan y dejan ese peón sin ayuda.',
        },
        {
          san: 'Nbd2 Kh8',
          di: 'El caballo de b1 sale a d2 y presiona al caballo de e4. Las negras mueven el rey a h8, fuera de la diagonal de la dama blanca.',
        },
        {
          san: 'h3 Bh5',
          di: 'El peón de h3 pregunta al alfil de g4 qué quiere hacer. El alfil retrocede a h5 y mantiene clavado el caballo de f3.',
        },
        {
          san: 'Qxb7 Rf6',
          di: '¡Karpov se come el peón de b7! La dama ataca al caballo de c6. La torre negra va a f6 y protege al caballo.',
          hacer: [{ marcar: ['b7'], tipo: 'x' }],
        },
        {
          san: 'Qb3 Rg6',
          di: 'La dama vuelve a b3, a salvo. La torre negra se pone en g6 y apunta al rey blanco con el alfil de h5.',
        },
        {
          san: 'Be2 Bh4',
          di: 'El alfil de d3 baja a e2 y defiende al caballo de f3. Las negras mueven su alfil a h4 y amenazan el peón de f2, defendido solo por el rey.',
          hacer: [{ flecha: ['h4', 'f2'] }],
          variantes: [
            {
              nombre: 'Si el rey se mueve: Kf1',
              san: 'Kf1 Bxf2',
              di: 'Si el rey sale de g1 con Kf1, el alfil negro captura en f2 con ataque. Stockfish ve esta línea muy buena para las negras.',
            },
          ],
        },
        {
          san: 'Rf1 Bxf3',
          di: 'La torre baja a f1 y protege al peón de f2. Las negras cambian su alfil por el caballo de f3. Quieren abrir líneas para atacar.',
          hacer: [{ marcar: ['f2'], tipo: 'zona' }],
        },
        {
          san: 'Nxf3 Bxf2+',
          di: 'El caballo de d2 captura en f3. Las negras sacrifican su alfil en f2 con jaque: quieren abrir el rey blanco.',
        },
        {
          san: 'Rxf2 Nxf2',
          di: 'La torre toma el alfil. Ahora el caballo de e4 captura la torre en f2: las negras siguen con su combinación.',
        },
        {
          san: 'Kxf2 Qd6',
          di: 'El rey blanco toma el caballo. Después de los cambios, las blancas tienen más piezas que las negras. Stockfish ve ventaja clara para las blancas. La dama negra se va a d6.',
        },
        {
          san: 'Ng5 Rf8',
          di: 'El caballo salta a g5 y ataca el peón de h7. La torre negra vuelve a f8, dejando a la otra torre en g6.',
        },
        {
          san: 'Qa3 Qd8',
          di: 'La dama va a a3 y ataca a la dama negra. La dama negra se retira a d8.',
          hacer: [{ flecha: ['b3', 'a3'] }],
        },
        {
          san: 'Bf4 h6',
          di: 'El alfil blanco sale a f4 y apunta al peón de c7. Las negras empujan h6 y echan al caballo de g5.',
        },
        {
          san: 'Nf3 Re8',
          di: 'El caballo vuelve a f3, a salvo. La torre negra de f8 va a e8, a la columna abierta.',
        },
        {
          san: 'Bd3 Re4',
          di: 'El alfil se pone en d3 y vigila el peón de f5. La torre negra baja a e4 y ataca al alfil de f4.',
        },
        {
          san: 'g3 Rf6',
          di: 'El peón de g3 protege al alfil de f4. La torre negra de g6 va a f6 y se prepara para empujar el peón a g5.',
        },
        {
          san: 'Qc5 g5',
          di: 'La dama blanca se pone en c5 y ataca el peón de d5 y el caballo de c6. El peón negro de g5 ataca al alfil de f4.',
        },
        {
          san: 'Nxg5 hxg5',
          di: 'Karpov entrega el caballo y captura el peón de g5. Las negras lo capturan con el peón de h6.',
        },
        {
          san: 'Bxg5 Ree6',
          di: 'El alfil toma en g5 y ataca la torre de f6. Las negras llevan la torre de e4 a e6, para que las dos torres se protejan.',
          hacer: [{ flecha: ['g5', 'f6'] }],
        },
        {
          san: 'Re1 Qg8',
          di: 'La torre de a1 sube a e1 y presiona las torres de e6. La dama negra baja a g8 para ayudar a defender.',
        },
        {
          san: 'h4 Rg6',
          di: 'El peón de h3 avanza a h4 para dar más fuerza al alfil de g5. La torre negra de f6 se mueve a g6.',
        },
        {
          san: 'Rxe6',
          di: 'La torre blanca de e1 captura la torre negra de e6. Stockfish ve esta jugada muy fuerte: las blancas están mucho mejor. La fuente termina aquí.',
          hacer: [{ marcar: ['e6'], tipo: 'x' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c82-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r2q1r1k/ppp1b1pp/2n5/3p1p1b/3Pn3/1QPB1N1P/PP1N1PP1/R1B1R1K1 w - - 1 13',
        objetivo: 'captura', destino: 'b7', solucion: ['b3b7'],
        enunciado: 'Hay un peón negro en b7 sin protección. ¡Captúralo con la dama!',
        explicacion: 'Qxb7 gana un peón y ataca al caballo de c6. Stockfish la ve como la mejor.',
        pistas: { 'no-cumple-objetivo': 'Tu dama ataca el peón de b7 desde b3.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c82-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r2q3k/p1p3pp/2n3r1/3p1p1b/3Pn2b/1QP2N1P/PP1NBPP1/R1B1R1K1 w - - 5 16',
        objetivo: 'llega', pieza: 'e1', destino: 'f1', solucion: ['e1f1'],
        enunciado: 'El alfil negro de h4 ataca tu peón de f2. ¡Defiéndelo con la torre!',
        explicacion: 'Rf1 protege a f2. Con Kf1 el rey estaría peor: Stockfish lo ve muy malo.',
        pistas: { 'no-cumple-objetivo': 'La torre de e1 da un paso al lado, a f1.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c82-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '6qk/p1p5/2n1r1r1/2Qp1pB1/3P3P/2PB2P1/PP3K2/4R3 w - - 1 31',
        objetivo: 'captura', destino: 'e6', solucion: ['e1e6'],
        enunciado: 'Hay una torre negra en e6 que tu torre ataca. ¡Cápturala!',
        explicacion: 'Rxe6 cambia torres. Stockfish ve esta jugada muy fuerte para las blancas.',
        pistas: { 'no-cumple-objetivo': 'Tu torre de e1 sube por la columna e hasta la torre de e6.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Karpov y Korchnoi!' },
  ],
};
