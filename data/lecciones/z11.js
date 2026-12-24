// Súper táctica 11: La caza del rey.
// Posiciones comprobadas con Stockfish 17 (la jugada pedida es la mejor o igual de buena). Textos de Capi originales (CC BY 4.0).

export default {
  id: 'z11',
  numero: 11,
  titulo: 'La caza del rey',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'La caza del rey',
      texto: 'Un sacrificio saca al rey y una fila de jaques lo persigue.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: '1kr3nr/pp1qppbp/2bp2p1/Q2N4/3NP3/4B3/PPP2PPP/R2K3R w - - 6 11',
      modo: 'suelta',
      pasos: [
        { di: 'Esta cacería ocurrió en una partida de 1912.', hacer: [] },
        {
          di: 'La dama se entrega para sacar al rey de su casa.',
          hacer: [
            { mover: ['a5', 'a7'] },
          ],
        },
        {
          di: 'Luego cada jaque lo empuja más lejos.',
          hacer: [
            { mover: ['b8', 'a7'] },
            { mover: ['d4', 'c6'] },
          ],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'z11-e1',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: 'rn3rk1/pbppq1pp/1p2pb2/4N2Q/3PN3/3B4/PPP2PPP/R3K2R w KQ - 6 11',
        objetivo: 'llega',
        pieza: 'h5',
        destino: 'h7',
        solucion: ['h5h7'],
        enunciado: '¡Entrega la dama en h7!',
        explicacion: 'El rey tiene que salir de su casa.',
        pistas: {
          'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
          'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'La caza del rey',
      ejercicios: [
        {
          id: 'z11-e2',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: 'rn3r2/pbppq1pk/1p2pb2/4N3/3PN3/3B4/PPP2PPP/R3K2R w KQ - 0 12',
          objetivo: 'llega',
          pieza: 'e4',
          destino: 'f6',
          solucion: ['e4f6'],
          enunciado: 'Come en f6 con jaque doble.',
          explicacion: 'El caballo y el alfil dan jaque a la vez.',
          pistas: {
            'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
            'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
          },
        },
        {
          id: 'z11-e3',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: 'rn3r2/pbppq1p1/1p2pN1k/4N3/3P4/3B4/PPP2PPP/R3K2R w KQ - 1 13',
          objetivo: 'llega',
          pieza: 'e5',
          destino: 'g4',
          solucion: ['e5g4'],
          enunciado: 'Sigue la caza con el otro caballo.',
          explicacion: 'El rey tiene que avanzar.',
          pistas: {
            'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
            'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
          },
        },
        {
          id: 'z11-e4',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: 'rn3r2/pbppq1p1/1p2pN2/6k1/3P2N1/3B4/PPP2PPP/R3K2R w KQ - 3 14',
          objetivo: 'llega',
          pieza: 'h2',
          destino: 'h4',
          solucion: ['h2h4'],
          enunciado: 'Da jaque con el peón de la columna h.',
          explicacion: 'El rey baja hasta el campo de las blancas.',
          pistas: {
            'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
            'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
          },
        },
        {
          id: 'z11-e5',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: 'rn3r2/pbppq1p1/1p2pN2/8/3P2NP/6P1/PPP1BP1R/R3K1k1 w Q - 5 18',
          objetivo: 'mate1',
          solucion: ['e1d2', 'e1c1'],
          enunciado: 'Da jaque mate en una jugada.',
          explicacion: 'El rey negro llegó hasta tu casa y ahí cayó.',
          pistas: { 'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes cazar al rey!' },
  ],
};
