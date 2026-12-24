// Súper táctica 8: Mate de Boden.
// Posiciones comprobadas con Stockfish 17 (la jugada pedida es la mejor o igual de buena). Textos de Capi originales (CC BY 4.0).

export default {
  id: 'z08',
  numero: 8,
  titulo: 'Mate de Boden',
  diapositivas: [
    { tipo: 'portada', titulo: 'Mate de Boden', texto: 'Dos alfiles en diagonales cruzadas dan mate.', estado: 'contento' },
    {
      tipo: 'explicacion',
      fen: '4rk2/4n1pp/5p2/8/q1B5/2Q5/3B2PP/1K6 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Los dos alfiles apuntan como una equis.', hacer: [] },
        {
          di: 'Un sacrificio rompe la defensa del rey.',
          hacer: [
            { mover: ['c3', 'f6'] },
          ],
        },
        {
          di: 'El segundo alfil entra y es mate.',
          hacer: [
            { mover: ['g7', 'f6'] },
            { mover: ['d2', 'h6'] },
          ],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'z08-e1',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '2kr4/pp1n4/2p5/8/5B1q/5Q2/PP2B3/6K1 w - - 0 1',
        objetivo: 'llega',
        pieza: 'f3',
        destino: 'c6',
        solucion: ['f3c6'],
        enunciado: 'Entrega la dama en c6.',
        explicacion: 'El peón tiene que comer y abre una diagonal.',
        pistas: {
          'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
          'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Mate de Boden',
      ejercicios: [
        {
          id: 'z08-e2',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '2kr4/p2n4/2p5/8/5B1q/8/PP2B3/6K1 w - - 0 2',
          objetivo: 'mate1',
          solucion: ['e2a6'],
          enunciado: 'Da jaque mate con un alfil.',
          explicacion: 'Los dos alfiles cruzados no dejan salida.',
          pistas: { 'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?' },
        },
        {
          id: 'z08-e3',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '4rk2/4n1pp/5p2/8/q1B5/2Q5/3B2PP/1K6 w - - 0 1',
          objetivo: 'llega',
          pieza: 'c3',
          destino: 'f6',
          solucion: ['c3f6'],
          enunciado: 'Entrega la dama en c6.',
          explicacion: 'El peón tiene que comer y abre una diagonal.',
          pistas: {
            'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
            'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
          },
        },
        {
          id: 'z08-e4',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '4rk2/4n2p/5p2/8/q1B5/8/3B2PP/1K6 w - - 0 2',
          objetivo: 'mate1',
          solucion: ['d2h6'],
          enunciado: 'Da jaque mate con un alfil.',
          explicacion: 'Los dos alfiles cruzados no dejan salida.',
          pistas: { 'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes el mate de Boden!' },
  ],
};
