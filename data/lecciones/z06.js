// Súper táctica 6: Mate de Anastasia.
// Posiciones comprobadas con Stockfish 17 (la jugada pedida es la mejor o igual de buena). Textos de Capi originales (CC BY 4.0).

export default {
  id: 'z06',
  numero: 6,
  titulo: 'Mate de Anastasia',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Mate de Anastasia',
      texto: 'Caballo y torre atrapan al rey en el borde del tablero.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: '1kr5/ppp3pp/8/Q3N3/8/3R4/PPP4q/1K6 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'El caballo en e7 le quita dos casillas al rey.', hacer: [] },
        {
          di: 'Un sacrificio en h7 lo saca al borde.',
          hacer: [
            { mover: ['e5', 'd7'] },
          ],
        },
        {
          di: 'La torre llega por la columna h y es mate.',
          hacer: [
            { mover: ['b8', 'a8'] },
            { mover: ['a5', 'a7'] },
          ],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'z06-e1',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '5rk1/pp3ppp/8/3N3Q/8/4R3/q4PPP/6K1 w - - 0 1',
        objetivo: 'llega',
        pieza: 'd5',
        destino: 'e7',
        solucion: ['d5e7'],
        enunciado: 'Lleva el caballo a e7 con jaque.',
        explicacion: 'Desde e7 el caballo vigila g8 y g6.',
        pistas: {
          'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
          'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'z06-e2',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '5r1k/pp2Nppp/8/7Q/8/4R3/q4PPP/6K1 w - - 2 2',
        objetivo: 'llega',
        pieza: 'h5',
        destino: 'h7',
        solucion: ['h5h7'],
        enunciado: '¡Entrega la dama en h7!',
        explicacion: 'El rey tiene que comer y queda en el borde.',
        pistas: {
          'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
          'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'z06-e3',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '5r2/pp2Nppk/8/8/8/4R3/q4PPP/6K1 w - - 0 3',
        objetivo: 'mate1',
        solucion: ['e3h3'],
        enunciado: 'Da jaque mate en una jugada.',
        explicacion: 'La torre en h3 termina el trabajo.',
        pistas: { 'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?' },
      },
    },
    { tipo: 'premio', texto: '¡Ya sabes el mate de Anastasia!' },
  ],
};
