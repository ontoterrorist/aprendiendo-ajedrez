// Partida clásica 58: Paul Keres – Alexander Alekhine, Margate 1937 (encabezado del PGN: Event "Margate", fecha 1937.??.??, sin ronda), 1-0 en 23 jugadas.
// Elección documentada: es la partida pedida (Keres – Alekhine, Margate 1937) y es la única copia que hay en la carpeta de Eric con esos dos jugadores en 1937.
// Tiene una idea clara para niños: un alfil en c5 impide el enroque corto; el rey negro se queda en el centro y termina con un golpe de dama (23.Qxd7+) con mate de pasillo.
// Fuente de las jugadas: "Seirawan, Yasser - Winning Chess Combinations (2006, 2020).pgn" (Chessable PGN Collection), buscada con tools/buscar-partida.mjs (45 plies).
// El PGN termina en 23.Qxd7+ con resultado 1-0 (las negras se rinden); esa es la última jugada de la línea. Las variantes al final (Rxd7 Re8+ y Kb8 Qxd8+) las comprobé con Stockfish: no son de la partida, solo muestran por qué se rinde.
// La cabecera del PGN no trae ronda ni mes, así que la cabecera de la lección dice solo "Margate, 1937".
// Valoraciones comprobadas con Stockfish (tools/evaluar.mjs): 22...Qb4 es el error decisivo (22...Qf8 aguantaba mucho mejor); las negras pierden material en ambas respuestas a 23.Qxd7+.
// Lleva el color del ganador: las blancas (lado 'w'). Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c58',
  numero: 58,
  titulo: 'Keres – Alekhine',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Keres – Alekhine',
      texto: 'Margate, 1937. Un rey que no puede enrocar y un sacrificio de dama que termina en mate.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c58-linea',
      titulo: 'El golpe de dama en d7',
      cabecera: 'Keres – Alekhine · Margate, 1937',
      lado: 'w',
      final: 'abandono',
      intro: 'En Margate, 1937, Paul Keres jugó con blancas contra Alexander Alekhine y ganó en 23 jugadas. El alfil de c5 impide que el rey negro enroque, y al final una dama se sacrifica para abrir el camino a las torres.',
      pasos: [
        {
          san: 'e4 e5 Nf3 Nc6',
          di: 'Los dos empiezan con las jugadas más clásicas: peones al centro y caballos que los defienden y los atacan. Nada raro todavía.',
        },
        {
          san: 'Bb5 a6 Ba4 d6',
          di: 'Es la Apertura Española o Ruy López: el alfil presiona al caballo de c6. Alekhine le pregunta con a6, el alfil se retira a a4 y las negras protegen su peón de e5 con d6.',
        },
        {
          san: 'c4 Bd7',
          di: 'Keres juega c4 para ganar espacio en el centro. Alekhine saca su alfil a d7: así la presión del alfil blanco sobre el caballo de c6 deja de molestarle.',
        },
        {
          san: 'Nc3 g6',
          di: 'Sale el otro caballo blanco. Alekhine prepara el fianchetto: el peón a g6 abre un hueco para poner el alfil en g7.',
        },
        {
          san: 'd4 Bg7',
          di: 'Keres abre el centro con d4 y Alekhine coloca su alfil en g7, desde donde mira el centro y la gran diagonal.',
        },
        {
          san: 'Be3 Nf6',
          di: 'El alfil blanco sale a e3 para vigilar el centro. Alekhine saca el caballo a f6, que vigila e4.',
        },
        {
          san: 'dxe5 dxe5',
          di: 'Se cambian peones y la columna d queda abierta. Será un camino importante para las torres y las damas de los dos bandos.',
        },
        {
          san: 'Bc5 Nh5',
          di: '¡Bc5! El alfil vigila la casilla f8, y el rey negro no puede enrocar corto: tendría que pasar por una casilla atacada. Alekhine saca el caballo a h5, buscando f4.',
          hacer: [{ flecha: ['c5', 'f8'] }, { marcar: ['f8'], tipo: 'x' }],
        },
        {
          san: 'Nd5 Nf4',
          di: 'El caballo blanco salta a d5, un puesto fortísimo desde el que ataca c7 y e7. Alekhine responde con Nf4, y su caballo ataca al de d5.',
        },
        {
          san: 'Nxf4 exf4',
          di: 'Se cambian los caballos. Alekhine recaptura con el peón de e5 y gana espacio, pero su rey sigue en e8, sin poder enrocar corto.',
        },
        {
          san: 'e5 g5',
          di: 'El peón blanco avanza a e5 y gana espacio. Alekhine protege su peón de f4 con g5.',
        },
        {
          san: 'Qd5 Bf8',
          di: 'La dama blanca baja a d5 y presiona el caballo de c6 y el alfil de d7. Alekhine mueve su alfil a f8 para cambiarlo por el alfil de c5.',
        },
        {
          san: 'Bxf8 Rxf8',
          di: 'Se cambian los alfiles y las negras recapturan con la torre. El rey negro se quedó con un defensor menos.',
        },
        {
          san: 'O-O-O Qe7',
          di: 'Keres enroca largo: su rey queda a salvo y su torre de d1 queda en la columna d, frente al rey negro. Alekhine pone la dama en e7.',
          hacer: [{ marcar: ['d1'], tipo: 'sol' }],
        },
        {
          san: 'Bxc6 Bxc6',
          di: 'El alfil blanco cambia el caballo de c6 y el alfil negro recaptura, atacando la dama de d5. Ahora la dama tiene que moverse.',
        },
        {
          san: 'Qd3 Bd7',
          di: 'La dama se retira a d3, sobre la columna d, con la torre de d1 detrás: dos piezas blancas apuntan hacia d7. Alekhine regresa su alfil a d7 para cubrir esa columna.',
        },
        {
          san: 'Nxg5 O-O-O',
          di: 'Keres toma el peón de g5. Alekhine enroca largo: su rey va a c8 y su torre a d8, justo en la columna d donde más presiona Keres.',
        },
        {
          san: 'Nf3 f6',
          di: 'El caballo regresa a f3. Alekhine ataca el peón de e5 con f6, para abrir la columna f y liberar a sus torres.',
        },
        {
          san: 'exf6 Rxf6',
          di: 'Se cambian peones y la torre negra captura en f6. Mira al rey negro, en c8: sus defensores son la torre de d8, el alfil de d7 y sus propios peones de b7 y c7.',
        },
        {
          san: 'Rhe1',
          di: 'La torre de h1 viene a e1 y ataca la dama de e7 por la columna e. La dama tiene que moverse, y hay que elegir bien a dónde.',
          hacer: [{ flecha: ['h1', 'e1'] }],
          variantes: [
            {
              nombre: 'Mejor era Qf8',
              san: 'Qf8 Qxh7',
              di: 'Con Qf8 la dama protege la última fila. Las negras pierden un peón, pero siguen en la lucha y no hay golpe inmediato.',
            },
          ],
        },
        {
          san: 'Qb4 Qxd7+',
          di: 'Qb4 ataca b2, pero deja la última fila sin la dama. ¡Qxd7+! Keres sacrifica su dama y las negras no tienen defensa: el PGN termina aquí con victoria de Keres.',
          hacer: [{ flecha: ['d3', 'd7'] }],
          variantes: [
            {
              nombre: 'Si Rxd7: mate de pasillo',
              san: 'Rxd7 Re8+ Rd8 Rdxd8#',
              di: 'Si la torre captura la dama, Re8+ obliga a bloquear con la torre y Rdxd8 es mate: el rey no tiene casillas porque sus propios peones lo encierran.',
            },
            {
              nombre: 'Si Kb8: las blancas ganan',
              san: 'Kb8 Qxd8+ Ka7 Qxf6',
              di: 'Si el rey se aparta a b8, la dama captura la torre de d8 con jaque y luego la otra torre: las blancas se llevan mucho material.',
            },
          ],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c58-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r2qk2r/1ppb1pbp/p1n2np1/4p3/B1P1P3/2N1BN2/PP3PPP/R2QK2R w KQkq - 0 10',
        objetivo: 'llega', pieza: 'e3', destino: 'c5', solucion: ['e3c5'],
        enunciado: 'Pon tu alfil donde vigile la casilla f8 y le impida al rey negro enrocar corto.',
        explicacion: 'Bc5 vigila f8: el rey negro no puede enrocar y se queda en el centro.',
        pistas: { 'no-cumple-objetivo': 'Tu alfil de e3 sube por la diagonal hasta c5. Desde allí mira f8.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c58-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '2kr4/1ppb3p/p4r2/8/1qP2p2/3Q1N2/PP3PPP/2KRR3 w - - 2 23',
        objetivo: 'captura', destino: 'd7', solucion: ['d3d7'],
        enunciado: 'Tu dama puede capturar con jaque el alfil de d7. ¡Es un sacrificio que abre la columna d!',
        explicacion: 'Qxd7+! da jaque y las negras no tienen defensa: si Rxd7, hay mate de pasillo.',
        pistas: { 'no-cumple-objetivo': 'La dama de d3 sube por la columna d y captura el alfil de d7.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c58-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '2krR3/1pp4p/p4r2/8/1qP2p2/5N2/PP3PPP/2KR4 w - - 2 25',
        objetivo: 'mate1', solucion: ['d1d8', 'e8d8'],
        enunciado: 'Tras el sacrificio, la torre negra bloqueó en d8. Da mate en una jugada capturándola.',
        explicacion: 'Rxd8#: el rey no tiene casillas, porque sus propios peones lo encierran. ¡Mate de pasillo!',
        pistas: { 'no-cumple-objetivo': 'Captura la torre negra de d8 con una de tus torres: ¡es mate!' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Keres y Alekhine!' },
  ],
};
