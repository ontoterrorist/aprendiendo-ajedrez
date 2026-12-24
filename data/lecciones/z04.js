// Súper táctica 4: El molino.
// Posiciones comprobadas con Stockfish 17 (la jugada pedida es la mejor o igual de buena). Textos de Capi originales (CC BY 4.0).

export default {
  id: 'z04',
  numero: 4,
  titulo: 'El molino',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'El molino',
      texto: 'Torre y alfil giran dando jaques y se llevan todo.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: '1knr3r/1pp3bp/p2pp3/QB4q1/4P1P1/1R1N4/PPP4P/1K1R4 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'La torre da jaque y el alfil espera detrás.', hacer: [] },
        {
          di: 'Al apartarse la torre, el alfil da jaque por descubierta.',
          hacer: [
            { mover: ['b5', 'c6'] },
          ],
        },
        {
          di: 'Torre contra Lasker, 1925: la torre vuelve una y otra vez.',
          hacer: [
            { mover: ['g5', 'a5'] },
            { mover: ['b3', 'b7'] },
          ],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'z04-e1',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: 'r3rnk1/pb3pp1/3pp2p/1q4BQ/1P1P4/4N1R1/P4PPP/4R1K1 w - - 0 1',
        objetivo: 'llega',
        pieza: 'g5',
        destino: 'f6',
        solucion: ['g5f6'],
        enunciado: 'Ofrece tu dama: lleva el alfil a f6.',
        explicacion: 'Si comen la dama, empieza el molino.',
        pistas: {
          'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
          'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'El molino',
      ejercicios: [
        {
          id: 'z04-e2',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: 'r3rnk1/pb3pp1/3ppB1p/7q/1P1P4/4N1R1/P4PPP/4R1K1 w - - 0 2',
          objetivo: 'llega',
          pieza: 'g3',
          destino: 'g7',
          solucion: ['g3g7'],
          enunciado: 'Empieza el molino: come en g7 con jaque.',
          explicacion: 'El rey tiene que ir al rincón.',
          pistas: {
            'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
            'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
          },
        },
        {
          id: 'z04-e3',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: 'r3rn1k/pb3pR1/3ppB1p/7q/1P1P4/4N3/P4PPP/4R1K1 w - - 1 3',
          objetivo: 'llega',
          pieza: 'g7',
          destino: 'f7',
          solucion: ['g7f7'],
          enunciado: 'Come en f7 y destapa el jaque del alfil.',
          explicacion: 'La torre come gratis mientras el alfil da jaque.',
          pistas: {
            'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
            'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
          },
        },
        {
          id: 'z04-e4',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: 'r3rn1k/pb4R1/3ppB1p/7q/1P1P4/4N3/P4PPP/4R1K1 w - - 3 5',
          objetivo: 'llega',
          pieza: 'g7',
          destino: 'b7',
          solucion: ['g7b7'],
          enunciado: 'Come el alfil con jaque descubierto.',
          explicacion: 'El molino sigue ganando piezas.',
          pistas: {
            'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
            'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
          },
        },
        {
          id: 'z04-e5',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: 'r3rn1k/p5R1/3ppB1p/7q/1P1P4/4N3/P4PPP/4R1K1 w - - 3 7',
          objetivo: 'llega',
          pieza: 'g7',
          destino: 'g5',
          solucion: ['g7g5'],
          enunciado: 'Destapa el jaque y apunta a la dama.',
          explicacion: 'La torre da paso al alfil y ataca a la dama.',
          pistas: {
            'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
            'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
          },
        },
        {
          id: 'z04-e6',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: 'r3rn2/p6k/3ppB1p/6Rq/1P1P4/4N3/P4PPP/4R1K1 w - - 5 8',
          objetivo: 'llega',
          pieza: 'g5',
          destino: 'h5',
          solucion: ['g5h5'],
          enunciado: 'Come la dama.',
          explicacion: 'El molino recuperó la dama con ganancia.',
          pistas: {
            'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
            'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
          },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes mover el molino!' },
  ],
};
