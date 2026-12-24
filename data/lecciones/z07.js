// Súper táctica 7: Mate árabe.
// Posiciones comprobadas con Stockfish 17 (la jugada pedida es la mejor o igual de buena). Textos de Capi originales (CC BY 4.0).

export default {
  id: 'z07',
  numero: 7,
  titulo: 'Mate árabe',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Mate árabe',
      texto: 'La torre y el caballo forman un equipo que encierra al rey.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: 'k7/p6R/2N5/7p/8/8/6rP/1K6 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'El caballo en f6 protege a la torre.', hacer: [] },
        {
          di: 'También le quita al rey la casilla g8.',
          hacer: [
            { mover: ['h7', 'a7'] },
          ],
        },
        { di: 'La torre da el mate junto al rey.', hacer: [] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'z07-e1',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '7k/R6p/5N2/p7/8/8/Pr6/6K1 w - - 0 1',
        objetivo: 'mate1',
        solucion: ['a7h7'],
        enunciado: 'Da jaque mate con la torre.',
        explicacion: 'El caballo protege a la torre y cubre la huida.',
        pistas: { 'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Mate árabe',
      ejercicios: [
        {
          id: 'z07-e2',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: 'k5r1/p6R/2N5/7p/8/8/6P1/6K1 w - - 0 1',
          objetivo: 'mate1',
          solucion: ['h7a7'],
          enunciado: 'Da jaque mate en el otro rincón.',
          explicacion: 'El caballo protege a la torre desde c6.',
          pistas: { 'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?' },
        },
        {
          id: 'z07-e3',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '5bk1/pp1R3p/8/8/4N3/q7/6PP/6K1 w - - 0 1',
          objetivo: 'llega',
          pieza: 'e4',
          destino: 'f6',
          solucion: ['e4f6'],
          enunciado: 'Lleva el caballo a f6 con jaque.',
          explicacion: 'El rey solo puede ir al rincón.',
          pistas: {
            'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
            'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
          },
        },
        {
          id: 'z07-e4',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '5b1k/pp1R3p/5N2/8/8/q7/6PP/6K1 w - - 2 2',
          objetivo: 'mate1',
          solucion: ['d7h7'],
          enunciado: 'Da jaque mate en una jugada.',
          explicacion: 'Torre y caballo trabajan en equipo.',
          pistas: { 'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes el mate árabe!' },
  ],
};
