// Táctica 12: Camino a la corona.
// Posiciones comprobadas con Stockfish 17 (la jugada pedida es la mejor o igual de buena). Textos de Capi originales (CC BY 4.0).

export default {
  id: 't12',
  numero: 12,
  titulo: 'Camino a la corona',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Camino a la corona',
      texto: 'Un peón que corona vale una dama. ¡Ábrele paso!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: '8/5ppp/8/5PPP/3k4/8/8/K7 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Un peón en la última fila se convierte en dama.', hacer: [] },
        {
          di: 'A veces hay que regalar peones para que uno pase.',
          hacer: [
            { mover: ['g5', 'g6'] },
          ],
        },
        {
          di: 'O quitar de en medio a quien lo frena.',
          hacer: [
            { mover: ['h7', 'g6'] },
            { mover: ['f5', 'f6'] },
          ],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 't12-e1',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '8/ppp5/8/PPP5/4k3/8/8/7K w - - 0 1',
        objetivo: 'llega',
        pieza: 'b5',
        destino: 'b6',
        solucion: ['b5b6'],
        enunciado: 'Avanza el peón del medio para abrir camino.',
        explicacion: 'Sea cual sea la captura, otro peón se cuela.',
        pistas: {
          'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
          'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Camino a la corona',
      ejercicios: [
        {
          id: 't12-e2',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '8/1pp5/1p6/P1P5/4k3/8/8/7K w - - 0 2',
          objetivo: 'llega',
          pieza: 'c5',
          destino: 'c6',
          solucion: ['c5c6'],
          enunciado: 'Ahora ofrece otro peón.',
          explicacion: 'Las negras se apartan del camino del peón a.',
          pistas: {
            'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
            'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
          },
        },
        {
          id: 't12-e3',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '8/2p5/1pp5/P7/4k3/8/8/7K w - - 0 3',
          objetivo: 'llega',
          pieza: 'a5',
          destino: 'a6',
          solucion: ['a5a6'],
          enunciado: 'Avanza el peón que ya nadie puede frenar.',
          explicacion: 'Este peón llega a dama.',
          pistas: {
            'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
            'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
          },
        },
        {
          id: 't12-e4',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '3r4/1P3pkp/6p1/8/8/7P/5PP1/2R3K1 w - - 0 1',
          objetivo: 'llega',
          pieza: 'c1',
          destino: 'c8',
          solucion: ['c1c8'],
          enunciado: 'Ofrece tu torre para que tu peón pueda coronar.',
          explicacion: 'La torre negra tiene que moverse o comer.',
          pistas: {
            'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
            'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
          },
        },
        {
          id: 't12-e5',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '2r5/1P3pkp/6p1/8/8/7P/5PP1/6K1 w - - 0 2',
          objetivo: 'corona',
          solucion: ['b7c8q', 'b7b8q'],
          enunciado: 'Come la torre y corona.',
          explicacion: 'El peón se convirtió en dama.',
          pistas: { 'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes llegar a la corona!' },
  ],
};
