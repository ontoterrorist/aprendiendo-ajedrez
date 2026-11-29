// Táctica 3: Enfilada y rayos X.
// Enfilada: atacas una pieza valiosa; al apartarse deja al descubierto la que había detrás.
// Rayos X: tu pieza "ve a través" de otra para vigilar o atacar lo que hay detrás.
// La línea es una posición real de una partida de Lichess (lichess.org/A21SQZXP, jugada 19; datos CC0, problema Qa8en).
// Las explicaciones de Pipo son originales (CC BY 4.0).

const ENFILADA_TORRE = '8/8/8/q3k3/8/8/8/6KR w - - 0 1';
const BATERIA = '3r2k1/3p1ppp/8/8/8/8/3R1PPP/3R2K1 w - - 0 1';

export default {
  id: 't03',
  numero: 3,
  titulo: 'Enfilada y rayos X',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Enfilada y rayos X',
      texto: 'Pinchar una pieza y ganar la que se esconde detrás. ¡Como un pincho moruno!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: ENFILADA_TORRE,
      modo: 'suelta',
      pasos: [
        { di: 'La enfilada es una clavada al revés: delante va la pieza importante.', hacer: [{ marcar: 'e5', tipo: 'sol' }, { marcar: 'a5', tipo: 'v9' }] },
        { di: 'Tu torre sube a h5 y da jaque al rey.', hacer: [{ mover: ['h1', 'h5'] }, { flecha: ['h5', 'e5'] }] },
        { di: 'El rey tiene que apartarse. Ya no tapa a la dama.', hacer: [{ limpiar: true }, { mover: ['e5', 'd6'] }, { marcar: 'linea:h5-a5', tipo: 'pista' }] },
        { di: 'Tu torre se come la dama. ¡Eso es una enfilada!', hacer: [{ limpiar: true }, { mover: ['h5', 'a5'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 't03-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '8/5r2/8/3k4/8/8/2B5/6K1 w - - 0 1',
        objetivo: 'llega', pieza: 'c2', destino: 'b3', solucion: ['c2b3'],
        enunciado: 'Da jaque con el alfil. Detrás del rey hay una torre.',
        explicacion: 'El rey se aparta y tu alfil se come la torre de f7.',
        pistas: {
          'pieza-no-corresponde': 'El alfil va en diagonal. Busca la que pasa por el rey y la torre.',
          'no-cumple-objetivo': 'Desde ahí no das jaque por esa diagonal. ¡Busca otra casilla!',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 't03-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '4q3/8/4k3/8/8/7R/8/6K1 w - - 0 1',
        objetivo: 'llega', pieza: 'h3', destino: 'e3', solucion: ['h3e3'],
        enunciado: 'Da jaque con la torre: la dama está detrás del rey.',
        explicacion: 'En e3 la torre da jaque. Cuando el rey se aparta, cae la dama.',
        pistas: {
          'pieza-no-corresponde': 'La torre va recta. Busca la columna del rey y la dama.',
          'no-cumple-objetivo': 'Ese jaque no deja nada detrás del rey. Busca la columna.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 't03-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '8/5r2/8/2k5/8/1B6/8/6K1 w - - 0 1',
        objetivo: 'captura', destino: 'f7', solucion: ['b3f7'],
        enunciado: 'El rey se apartó del jaque. ¡Come la torre!',
        explicacion: 'La torre de f7 se quedó sin el rey que la tapaba.',
        pistas: { 'pieza-no-corresponde': 'Busca la pieza tuya que llega a la torre negra.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 't03-e4', tipo: 'mueve', modo: 'ajedrez',
        fen: '4r3/5k2/8/8/8/8/8/3Q2K1 w - - 0 1',
        objetivo: 'llega', pieza: 'd1', destino: 'h5', solucion: ['d1h5'],
        enunciado: 'Da jaque con la dama y gana la torre de e8.',
        explicacion: 'En h5 la dama da jaque. Detrás del rey queda la torre.',
        pistas: {
          'pieza-no-corresponde': 'La dama puede ir recta o en diagonal. Busca la diagonal del rey.',
          'no-cumple-objetivo': 'Busca el jaque por la diagonal que sigue hasta la torre.',
        },
      },
    },
    {
      tipo: 'explicacion',
      fen: BATERIA,
      modo: 'suelta',
      pasos: [
        { di: 'Rayos X: una pieza ve a través de otra, como si fuera de cristal.', hacer: [{ marcar: 'd1', tipo: 'sol' }, { marcar: 'd2', tipo: 'luz' }] },
        { di: 'La torre de d1 apoya a la de d2 desde atrás.', hacer: [{ limpiar: true }, { marcar: 'linea:d1-d7', tipo: 'pista' }] },
        { di: 'El peón de d7 tiene un defensor. Tú tienes dos atacantes.', hacer: [{ marcar: 'd7', tipo: 'objetivo' }, { marcar: 'd8', tipo: 'luna' }] },
        { di: 'Tu torre come. Ellos recapturan. Tu otra torre vuelve a comer.', hacer: [{ limpiar: true }, { mover: ['d2', 'd7'] }, { mover: ['d8', 'd7'] }, { mover: ['d1', 'd7'] }] },
        { di: 'Ganaste un peón. La torre de atrás trabajó aunque no se movía.', hacer: [{ marcar: 'd7', tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'desafio',
      titulo: 'Rayos X en acción',
      ejercicios: [
        {
          id: 't03-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: '3r2k1/3p1ppp/8/8/8/8/3R1PPP/R5K1 w - - 0 1',
          objetivo: 'llega', pieza: 'a1', destino: 'd1', solucion: ['a1d1'],
          enunciado: 'Pon tu otra torre detrás de la primera, en la columna d.',
          explicacion: 'Dos torres juntas atacan d7 con rayos X: una apoya a la otra.',
          pistas: { 'no-cumple-objetivo': 'Busca la casilla de la columna d, detrás de tu otra torre.' },
        },
        {
          id: 't03-e6', tipo: 'mueve', modo: 'ajedrez', fen: BATERIA,
          objetivo: 'captura', destino: 'd7', solucion: ['d2d7'],
          enunciado: 'Dos torres atacan el peón de d7. ¡Empieza a comer!',
          explicacion: 'Come con la torre de adelante. La de atrás recaptura.',
          pistas: { 'pieza-no-corresponde': 'Solo la torre de adelante puede llegar. La otra la apoya.' },
        },
        {
          id: 't03-e7', tipo: 'mueve', modo: 'ajedrez',
          fen: '4k3/8/3b4/4q3/8/8/8/4R1K1 w - - 0 1',
          objetivo: 'captura', destino: 'e5', solucion: ['e1e5'],
          enunciado: '¡Cambia tu torre por la dama! Come la dama con jaque.',
          explicacion: 'Tu torre mira a través de la dama hasta el rey. ¡Gran cambio!',
          pistas: { 'pieza-no-corresponde': 'Busca la pieza tuya que llega a la dama negra.' },
        },
      ],
    },
    {
      tipo: 'linea',
      id: 't03-linea',
      titulo: 'Una enfilada con la dama',
      cabecera: 'Partida real de Lichess (blitz) · desde la jugada 19',
      lado: 'w',
      fen: '2r3k1/p4ppp/3bpq2/1p1p4/1PbP4/P3PN2/2Q2PPP/1B2R1K1 w - - 0 19',
      intro: 'Una posición de una partida real de Lichess. Juegan las blancas y hay cuatro jugadas para ganar una torre con una enfilada. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'Qxh7+ Kf8',
          di: 'La dama y el alfil de b1 forman una batería por la misma diagonal. Qxh7+ come un peón con jaque y el alfil la protege.',
          hacer: [{ marcar: 'linea:b1-h7', tipo: 'pista' }, { marcar: 'g8', tipo: 'sol' }],
        },
        {
          san: 'Qh8+ Ke7',
          di: 'Qh8+ es la enfilada: el rey está delante y la torre de c8 queda detrás, en la misma fila. El rey se aparta.',
          hacer: [{ marcar: 'linea:h8-c8', tipo: 'pista' }, { marcar: 'c8', tipo: 'v5' }],
        },
        {
          san: 'Qxc8',
          di: 'Sin el rey en medio, la dama recorre toda la fila y se come la torre. ¡Una torre ganada con una sola enfilada!',
          hacer: [{ flecha: ['h8', 'c8'] }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya dominas la enfilada y los rayos X!' },
  ],
};
