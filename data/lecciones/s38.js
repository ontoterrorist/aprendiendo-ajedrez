// Superaventura 38: Torre activa.
// Idea: en un final con torres, es mejor tener una torre activa (que invade la fila 7 y ataca) que quedarse defendiendo un peón de forma pasiva,
// aunque cueste un peón.
// Ejemplo real: Capablanca – Tartakower, Nueva York, 1924, jugadas 30 a 45 (30.Th7!, torre en la fila 7 + peón pasado de g).
// Fuente de las jugadas: PGN de Eric, "All Chess Openings a00 to a99 - Study Database\a85.pgn" (partida completa de 103 plies, 1-0, fecha 1924.02);
// el mismo final aparece en "Fundamental Chess Endings" (Müller & Lamprecht) como "New York 1924". Se cortan las jugadas en la 45 (la partida sigue hasta la 52).
// Stockfish (prof. 18-20): tras 30.Rh7 las blancas están mejor (+0.7) que tras 30.Rc1, torre pasiva (+0.2); 34.Bxf5, 35.Kg3, 36.Kh4, 37.g6, 38.Kg5,
// 39.Kf6, 41.Rxc7, 43.Kf6 y 44.Ke5 son la mejor jugada en cada posición. 31.g4 no es la primera elección del motor (queda cerca): no digo que sea la mejor.
// Ejercicios: posiciones reales de esa partida con las blancas (Capablanca) al mover; no hace falta voltear.
// Las explicaciones de Capi son originales (CC BY 4.0).

const INICIO = '5k2/p1p5/1p3rp1/n2p4/P2P1P2/2PB2P1/6K1/7R w - - 2 30';

export default {
  id: 's38',
  numero: 38,
  titulo: 'Torre activa',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Torre activa',
      texto: 'Una torre que ataca vale más que una torre que solo defiende.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: INICIO,
      modo: 'suelta',
      pasos: [
        { di: 'Las negras quieren llevar su torre a c6 y atacar el peón de c3.', hacer: [{ flecha: ['f6', 'c6'] }, { marcar: ['c3'], tipo: 'objetivo' }] },
        { di: 'Podría defenderlo con la torre en c1. Pero esa torre sería pasiva: solo mira un peón.', hacer: [{ limpiar: true }, { mover: ['h1', 'c1'] }, { marcar: ['c1'], tipo: 'x' }] },
        { di: 'Capablanca prefiere otra cosa: ¡Th7! La torre invade la fila 7 del rival.', hacer: [{ reiniciar: true }, { mover: ['h1', 'h7'] }, { marcar: 'linea:h7-c7', tipo: 'pista' }] },
        { di: 'Desde h7 ataca el peón de c7 y no deja que el rey negro suba de la última fila.', hacer: [{ marcar: ['c7'], tipo: 'objetivo' }, { marcar: ['f8'], tipo: 'zona' }] },
        { di: 'Quizá cueste un peón, pero una torre activa vale más que un peón bien defendido.', hacer: [{ limpiar: true }, { marcar: ['h7'], tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's38-e1', tipo: 'mueve', modo: 'ajedrez', fen: INICIO,
        objetivo: 'llega', pieza: 'h1', destino: 'h7', solucion: ['h1h7'],
        enunciado: 'Activa tu torre: llévala a la fila 7 del rival, a la casilla h7.',
        explicacion: 'Desde h7 la torre ataca por la fila 7 y encierra al rey negro.',
        pistas: {
          'pieza-no-corresponde': 'Mueve la torre blanca, la que está en h1.',
          'no-cumple-objetivo': 'La torre sube por la columna h hasta la fila 7.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's38-e2', tipo: 'toca', modo: 'ajedrez', fen: '4r2k/p1R5/1p3KP1/3p1p2/P2P4/8/8/8 w - - 1 42',
        objetivo: 'toca', acepta: { lista: ['c7', 'e8'] }, solucion: ['c7'],
        enunciado: 'Toca la torre ACTIVA: la que ya está dentro del campo rival.',
        explicacion: 'La torre de c7 ataca por la fila 7. La de e8 solo defiende.',
        pistas: { 'toca-otra': 'La torre activa ataca. La pasiva está atrás defendiendo.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's38-e3', tipo: 'mueve', modo: 'ajedrez', fen: '5k2/p1p4R/1pr3p1/3p1nP1/P2P1P2/2PB1K2/8/8 w - - 3 34',
        objetivo: 'llega', pieza: 'd3', destino: 'f5', solucion: ['d3f5'],
        enunciado: 'Cambia tu alfil por el caballo negro. ¡Así tu peón de g queda libre!',
        explicacion: 'Si las negras recapturan en f5, tu peón de g5 queda sin peón negro delante.',
        pistas: {
          'pieza-no-corresponde': 'Usa el alfil. Va por la diagonal hacia el caballo.',
          'no-cumple-objetivo': 'El caballo negro está en f5. Tu alfil puede comerlo.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Torre y rey, juntos al ataque',
      ejercicios: [
        {
          id: 's38-e4', tipo: 'mueve', modo: 'ajedrez', fen: '5k2/p1p4R/1p6/3p1pP1/P2P1P1K/5r2/8/8 w - - 2 37',
          objetivo: 'llega', pieza: 'g5', destino: 'g6', solucion: ['g5g6'],
          enunciado: 'Tu peón de g no tiene peones negros delante. ¡Empújalo!',
          explicacion: 'g6 avanza el peón pasado. Aunque cae un peón, el ataque va más rápido.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el peón de g5.',
            'no-cumple-objetivo': 'Un paso adelante con el peón de g.',
          },
        },
        {
          id: 's38-e5', tipo: 'mueve', modo: 'ajedrez', fen: '5k2/p1p4R/1p4P1/3p1p2/P2P1r1K/8/8/8 w - - 0 38',
          objetivo: 'llega', pieza: 'h4', destino: 'g5', solucion: ['h4g5'],
          enunciado: 'Acerca tu rey para ayudar al peón de g6.',
          explicacion: 'El rey junto al peón se une al ataque: en los finales el rey también es fuerte.',
          pistas: {
            'pieza-no-corresponde': 'Esta vez mueve el rey.',
            'no-cumple-objetivo': 'El rey sube un paso, hacia el peón de g6.',
          },
        },
        {
          id: 's38-e6', tipo: 'mueve', modo: 'ajedrez', fen: '5k2/p1p4R/1p4P1/3p1pK1/P2Pr3/8/8/8 w - - 2 39',
          objetivo: 'llega', pieza: 'g5', destino: 'f6', solucion: ['g5f6'],
          enunciado: 'Sigue con tu rey: llévalo a f6, delante del rey negro.',
          explicacion: 'El rey en f6, con el peón de g6 y la torre en h7, deja al rey negro sin aire.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el rey.',
            'no-cumple-objetivo': 'El rey avanza en diagonal, hacia el rey negro.',
          },
        },
        {
          id: 's38-e7', tipo: 'mueve', modo: 'ajedrez', fen: '7k/p1p3R1/1p3KP1/3p1p2/P2Pr3/8/8/8 w - - 6 41',
          objetivo: 'captura', destino: 'c7', solucion: ['g7c7'],
          enunciado: 'Tu torre activa está en la fila 7. ¡Cómete el peón de c7!',
          explicacion: 'La torre activa gana un peón. Para eso sirve estar dentro del campo rival.',
          pistas: { 'no-cumple-objetivo': 'Tu torre de g7 puede ir por la fila 7 hasta un peón negro.' },
        },
        {
          id: 's38-e8', tipo: 'mueve', modo: 'ajedrez', fen: '7k/p1R5/1p3KP1/3p4/P2P1r2/8/8/8 w - - 3 44',
          objetivo: 'llega', pieza: 'f6', destino: 'e5', solucion: ['f6e5'],
          enunciado: 'Tu rey recibe jaque de la torre. Sal del jaque yendo al centro: e5.',
          explicacion: 'El rey sale del jaque y deja el camino libre al peón de g6.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el rey: está en jaque.',
            'no-cumple-objetivo': 'El rey sale del jaque hacia el centro, a la columna e.',
          },
        },
      ],
    },
    // Fragmento real: Capablanca – Tartakower, Nueva York, 1924. Jugadas 30 a 45.
    {
      tipo: 'linea',
      id: 's38-linea',
      titulo: 'La torre que invade',
      cabecera: 'Capablanca – Tartakower · Nueva York, 1924',
      fen: INICIO,
      lado: 'w',
      intro: 'Una partida real de 1924. Capablanca juega con blancas. Vemos las jugadas 30 a 45; la partida siguió hasta la 52 y la ganó Capablanca. Su torre invade la fila 7 y su peón de g se vuelve peligroso.',
      pasos: [
        {
          san: 'Rh7 Rc6',
          di: 'Capablanca no defiende pasivo: ¡Th7! La torre invade la fila 7. Las negras llevan su torre a c6 y atacan el peón de c3.',
          hacer: [{ marcar: 'linea:h7-c7', tipo: 'pista' }, { marcar: ['c3'], tipo: 'objetivo' }],
        },
        {
          san: 'g4 Nc4',
          di: 'El peón de g sale a g4 para preparar g5. El caballo negro sale a c4.',
          hacer: [{ flecha: ['g3', 'g4'] }],
        },
        {
          san: 'g5 Ne3+',
          di: 'El peón avanza a g5 y ataca el peón de g6. El caballo da jaque desde e3.',
          hacer: [{ flecha: ['c4', 'e3'] }],
        },
        {
          san: 'Kf3 Nf5',
          di: 'El rey blanco sale del jaque y ataca al caballo. El caballo escapa a f5.',
        },
        {
          san: 'Bxf5 gxf5',
          di: 'Capablanca cambia su alfil por el caballo. Ahora el peón de g5 no tiene ningún peón negro delante: es un peón pasado.',
          hacer: [{ marcar: ['g5'], tipo: 'sol' }],
        },
        {
          san: 'Kg3 Rxc3+',
          di: 'Las negras ganan el peón de c3, con jaque. A cambio, la torre y el peón de g de las blancas son muy peligrosos.',
          hacer: [{ marcar: ['c3'], tipo: 'x' }],
        },
        {
          san: 'Kh4 Rf3',
          di: 'El rey blanco sube hacia el peón pasado. La torre negra ataca el peón de f4.',
          hacer: [{ flecha: ['c3', 'f3'] }],
        },
        {
          san: 'g6 Rxf4+',
          di: 'El peón pasado avanza a g6. Las negras ganan el peón de f4 con jaque.',
          hacer: [{ flecha: ['g5', 'g6'] }],
        },
        {
          san: 'Kg5 Re4',
          di: 'El rey blanco sigue subiendo y se pone junto a su peón.',
        },
        {
          san: 'Kf6 Kg8',
          di: 'El rey blanco llega a f6, por delante del rey negro, y el peón de g6 y la torre de h7 están listos.',
          hacer: [{ marcar: ['f6'], tipo: 'sol' }],
        },
        {
          san: 'Rg7+ Kh8',
          di: 'La torre da jaque desde g7 y el rey negro se va a la esquina.',
        },
        {
          san: 'Rxc7 Re8',
          di: 'La torre activa se come el peón de c7. Es lo que se gana por tenerla dentro del campo rival.',
          hacer: [{ marcar: ['c7'], tipo: 'objetivo' }],
        },
        {
          san: 'Kxf5 Re4',
          di: 'El rey blanco también come el peón de f5.',
        },
        {
          san: 'Kf6 Rf4+',
          di: 'El rey vuelve a f6 y la torre negra le da jaque.',
        },
        {
          san: 'Ke5 Rg4',
          di: 'El rey sale del jaque hacia el centro. La torre negra va a g4 para parar el peón.',
        },
        {
          san: 'g7+ Kg8',
          di: 'El peón llega a g7 con jaque. La torre blanca de c7 sigue mirando el peón de a7. Hasta aquí vemos la partida.',
          hacer: [{ marcar: ['g7'], tipo: 'sol' }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes que una torre activa vale oro!' },
  ],
};
