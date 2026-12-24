// Súper táctica 12: La gran combinación.
// Posiciones comprobadas con Stockfish 17 (la jugada pedida es la mejor o igual de buena). Textos de Capi originales (CC BY 4.0).

export default {
  id: 'z12',
  numero: 12,
  titulo: 'La gran combinación',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'La gran combinación',
      texto: 'Morphy, 1858: cada golpe prepara el siguiente.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: 'r1bk2nr/pppq3p/2n2p2/1B1p2p1/3P1B2/5NQ1/PPP2PPP/R2K3R w - - 0 10',
      modo: 'suelta',
      pasos: [
        { di: 'Morphy jugó esta partida en una ópera de París.', hacer: [] },
        {
          di: 'Sacó todas sus piezas y abrió líneas.',
          hacer: [
            { mover: ['f3', 'g5'] },
          ],
        },
        {
          di: 'Después remató con sacrificios, uno tras otro.',
          hacer: [
            { mover: ['f6', 'g5'] },
            { mover: ['f4', 'g5'] },
          ],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'z12-e1',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: 'rn2kb1r/p3qppp/2p2n2/1p2p1B1/2B1P3/1QN5/PPP2PPP/R3K2R w KQkq - 0 10',
        objetivo: 'llega',
        pieza: 'c3',
        destino: 'b5',
        solucion: ['c3b5'],
        enunciado: 'Entrega el caballo para abrir líneas.',
        explicacion: 'El rey negro se queda en el centro.',
        pistas: {
          'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
          'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'La gran combinación',
      ejercicios: [
        {
          id: 'z12-e2',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '3rkb1r/p2nqppp/5n2/1B2p1B1/4P3/1Q6/PPP2PPP/2KR3R w k - 3 13',
          objetivo: 'llega',
          pieza: 'd1',
          destino: 'd7',
          solucion: ['d1d7'],
          enunciado: 'Sacrifica la torre en d7.',
          explicacion: 'La defensa negra queda clavada.',
          pistas: {
            'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
            'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
          },
        },
        {
          id: 'z12-e3',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 16',
          objetivo: 'llega',
          pieza: 'b3',
          destino: 'b8',
          solucion: ['b3b8'],
          enunciado: '¡Entrega la dama en b8!',
          explicacion: 'El caballo tiene que comer y deja libre la columna d.',
          pistas: {
            'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
            'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
          },
        },
        {
          id: 'z12-e4',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '1n2kb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2KR4 w k - 0 17',
          objetivo: 'mate1',
          solucion: ['d1d8'],
          enunciado: 'Da jaque mate en una jugada.',
          explicacion: 'La torre corona la gran combinación.',
          pistas: { 'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Jugaste como Morphy!' },
  ],
};
