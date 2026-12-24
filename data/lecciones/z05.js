// Súper táctica 5: El regalo griego.
// Posiciones comprobadas con Stockfish 17 (la jugada pedida es la mejor o igual de buena). Textos de Capi originales (CC BY 4.0).

export default {
  id: 'z05',
  numero: 5,
  titulo: 'El regalo griego',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'El regalo griego',
      texto: 'Un alfil se sacrifica en h7 para sacar al rey de su casa.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: '1kr1qb1r/ppp1nppp/3p4/3Pp3/4P1b1/2N1BN2/PPP2PPP/R2KQB1R w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'El alfil se entrega en h7.', hacer: [] },
        {
          di: 'Luego el caballo salta a g5 con jaque.',
          hacer: [
            { mover: ['e3', 'a7'] },
          ],
        },
        {
          di: 'La dama llega y el rey queda en apuros.',
          hacer: [
            { mover: ['b8', 'a7'] },
            { mover: ['c3', 'b5'] },
          ],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'z05-e1',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: 'r1bq1rk1/pppn1ppp/4p3/3pP3/1b1P4/2NB1N2/PPP2PPP/R1BQK2R w KQ - 0 1',
        objetivo: 'llega',
        pieza: 'd3',
        destino: 'h7',
        solucion: ['d3h7'],
        enunciado: 'Entrega el alfil en h7 con jaque.',
        explicacion: 'El rey sale de su refugio.',
        pistas: {
          'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
          'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'z05-e2',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: 'r1bq1r2/pppn1ppk/4p3/3pP3/1b1P4/2N2N2/PPP2PPP/R1BQK2R w KQ - 0 2',
        objetivo: 'llega',
        pieza: 'f3',
        destino: 'g5',
        solucion: ['f3g5'],
        enunciado: 'Salta con el caballo a g5 dando jaque.',
        explicacion: 'El caballo ataca y abre el paso a tu dama.',
        pistas: {
          'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
          'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'z05-e3',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: 'r1bq1rk1/pppn1pp1/4p3/3pP1N1/1b1P4/2N5/PPP2PPP/R1BQK2R w KQ - 2 3',
        objetivo: 'llega',
        pieza: 'd1',
        destino: 'h5',
        solucion: ['d1h5'],
        enunciado: 'Trae la dama para amenazar mate en h7.',
        explicacion: 'La amenaza en h7 es muy fuerte.',
        pistas: {
          'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
          'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
        },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces el regalo griego!' },
  ],
};
