// Táctica 7: Jaque doble.
// Posiciones comprobadas con Stockfish 17 (la jugada pedida es la mejor o igual de buena). Textos de Capi originales (CC BY 4.0).

export default {
  id: 't07',
  numero: 7,
  titulo: 'Jaque doble',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Jaque doble',
      texto: 'Dos piezas dan jaque a la vez. ¡El rey solo puede huir!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: '3k3r/p1p1q1pp/8/8/3N4/8/PPP5/1K1R2R1 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'El jaque doble viene de dos piezas al mismo tiempo.', hacer: [] },
        {
          di: 'No se puede tapar ni comer a las dos: el rey tiene que moverse.',
          hacer: [
            { mover: ['d4', 'c6'] },
          ],
        },
        { di: 'Por eso es uno de los golpes más fuertes del ajedrez.', hacer: [] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 't07-e1',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: 'r3k3/pp1q1p1p/8/8/4N3/8/5PPP/1R2R1K1 w - - 0 1',
        objetivo: 'llega',
        pieza: 'e4',
        destino: 'f6',
        solucion: ['e4f6'],
        enunciado: 'Salta con el caballo, da jaque doble y ataca a la dama.',
        explicacion: 'El caballo y la torre dan jaque juntos. Después cae la dama.',
        pistas: {
          'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
          'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Jaque doble',
      ejercicios: [
        {
          id: 't07-e2',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: 'rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 9',
          objetivo: 'llega',
          pieza: 'd3',
          destino: 'd8',
          solucion: ['d3d8'],
          enunciado: 'Entrega la dama en d8 para atraer al rey.',
          explicacion: 'El rey tiene que comer. Ahora viene el jaque doble.',
          pistas: {
            'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
            'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
          },
        },
        {
          id: 't07-e3',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: 'rnbk1b1r/pp3ppp/2p5/4q3/4n3/8/PPPB1PPP/2KR1BNR w - - 0 10',
          objetivo: 'llega',
          pieza: 'd2',
          destino: 'g5',
          solucion: ['d2g5'],
          enunciado: '¡Jaque doble! Mueve el alfil y destapa la torre.',
          explicacion: 'El alfil y la torre dan jaque a la vez.',
          pistas: {
            'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
            'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
          },
        },
        {
          id: 't07-e4',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: 'rnb2b1r/ppk2ppp/2p5/4q1B1/4n3/8/PPP2PPP/2KR1BNR w - - 2 11',
          objetivo: 'mate1',
          solucion: ['g5d8'],
          enunciado: 'Da jaque mate en una jugada.',
          explicacion: 'El alfil vuelve a d8 y el rey no tiene salida.',
          pistas: { 'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes dar jaque doble!' },
  ],
};
