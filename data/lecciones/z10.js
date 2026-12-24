// Súper táctica 10: Ahogado salvador.
// Posiciones comprobadas con Stockfish 17 (la jugada pedida es la mejor o igual de buena). Textos de Capi originales (CC BY 4.0).

export default {
  id: 'z10',
  numero: 10,
  titulo: 'Ahogado salvador',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Ahogado salvador',
      texto: 'Cuando todo parece perdido, el ahogado te salva.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: 'k7/p7/8/7p/8/1R6/2q5/K7 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Si no puedes mover y no estás en jaque, es tablas.', hacer: [] },
        {
          di: 'A veces conviene regalar tu última pieza.',
          hacer: [
            { mover: ['b3', 'b8'] },
          ],
        },
        { di: 'Así un juego perdido termina empatado.', hacer: [] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'z10-e1',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '7k/7p/8/p7/8/6R1/5q2/7K w - - 0 1',
        objetivo: 'llega',
        pieza: 'g3',
        destino: 'g8',
        solucion: ['g3g8'],
        enunciado: 'Vas perdiendo. ¡Regala la torre para quedar ahogado!',
        explicacion: 'Si el rey come, no puedes mover y es tablas.',
        pistas: {
          'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
          'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Ahogado salvador',
      ejercicios: [
        {
          id: 'z10-e2',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: 'k7/p7/8/7p/8/1R6/2q5/K7 w - - 0 1',
          objetivo: 'llega',
          pieza: 'b3',
          destino: 'b8',
          solucion: ['b3b8'],
          enunciado: 'Salva la partida regalando tu torre con jaque.',
          explicacion: 'Si el rey come, es tablas por ahogado.',
          pistas: {
            'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
            'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
          },
        },
        {
          id: 'z10-e3',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: 'k7/p7/8/7p/8/1R6/2q5/K7 w - - 0 1',
          objetivo: 'llega',
          pieza: 'b3',
          destino: 'b8',
          solucion: ['b3b8'],
          enunciado: 'Vas perdiendo. ¡Regala la torre para quedar ahogado!',
          explicacion: 'Si el rey come, no puedes mover y es tablas.',
          pistas: {
            'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
            'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
          },
        },
        {
          id: 'z10-e4',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '7k/7p/8/p7/8/6R1/5q2/7K w - - 0 1',
          objetivo: 'llega',
          pieza: 'g3',
          destino: 'g8',
          solucion: ['g3g8'],
          enunciado: 'Salva la partida regalando tu torre con jaque.',
          explicacion: 'Si el rey come, es tablas por ahogado.',
          pistas: {
            'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
            'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
          },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes salvarte con el ahogado!' },
  ],
};
