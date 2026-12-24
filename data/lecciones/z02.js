// Súper táctica 2: Interferencia.
// Posiciones comprobadas con Stockfish 17 (la jugada pedida es la mejor o igual de buena). Textos de Capi originales (CC BY 4.0).

export default {
  id: 'z02',
  numero: 2,
  titulo: 'Interferencia',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Interferencia',
      texto: 'Pon una pieza en medio y corta la defensa del rival.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: '8/pk5p/8/1b5q/4P3/PQ6/1P4B1/K7 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Algunas piezas defienden desde muy lejos.', hacer: [] },
        {
          di: 'Si pones algo en su camino, dejan de defender.',
          hacer: [
            { mover: ['e4', 'e5'] },
          ],
        },
        { di: 'Entonces cae lo que protegían.', hacer: [] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'z02-e1',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '8/p5kp/8/q5b1/3P4/6QP/1B4P1/7K w - - 0 1',
        objetivo: 'llega',
        pieza: 'd4',
        destino: 'd5',
        solucion: ['d4d5'],
        enunciado: 'Corta la fila de la dama negra y da jaque a la vez.',
        explicacion: 'El peón da jaque descubierto y separa a la dama de su alfil.',
        pistas: {
          'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
          'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'z02-e2',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '8/p5kp/8/r5n1/3P4/6QP/1B4P1/7K w - - 0 1',
        objetivo: 'llega',
        pieza: 'd4',
        destino: 'd5',
        solucion: ['d4d5'],
        enunciado: 'Corta la fila de la torre negra con un jaque.',
        explicacion: 'La torre ya no puede cuidar a su caballo.',
        pistas: {
          'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
          'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'z02-e3',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '6k1/p6p/8/r2P2n1/8/6QP/1B4P1/7K w - - 1 2',
        objetivo: 'llega',
        pieza: 'g3',
        destino: 'g5',
        solucion: ['g3g5'],
        enunciado: 'Ahora come la pieza que quedó sola.',
        explicacion: 'La interferencia te regaló un caballo.',
        pistas: {
          'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
          'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
        },
      },
    },
    { tipo: 'premio', texto: '¡Ya sabes cortar defensas!' },
  ],
};
