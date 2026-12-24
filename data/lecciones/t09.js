// Táctica 9: Pieza atrapada.
// Posiciones comprobadas con Stockfish 17 (la jugada pedida es la mejor o igual de buena). Textos de Capi originales (CC BY 4.0).

export default {
  id: 't09',
  numero: 9,
  titulo: 'Pieza atrapada',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Pieza atrapada',
      texto: 'Una pieza sin casillas para escapar se puede cazar.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: '3k4/1pp5/8/8/8/5K2/1PP4P/7n w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Busca una pieza rival que se haya metido muy adentro.', hacer: [] },
        {
          di: 'Cuenta sus casillas de escape.',
          hacer: [
            { mover: ['f3', 'g2'] },
          ],
        },
        { di: 'Si las tapas todas y la atacas, es tuya.', hacer: [] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 't09-e1',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '4k3/5pp1/8/8/8/2K5/P4PP1/n7 w - - 0 1',
        objetivo: 'llega',
        pieza: 'c3',
        destino: 'b2',
        solucion: ['c3b2'],
        enunciado: 'El caballo del rincón no tiene salida. Atácalo con tu rey.',
        explicacion: 'El caballo no puede escapar y lo comerás.',
        pistas: {
          'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
          'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 't09-e2',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '4k3/6pp/8/8/8/8/bPP3PP/2K5 w - - 0 1',
        objetivo: 'llega',
        pieza: 'b2',
        destino: 'b3',
        solucion: ['b2b3'],
        enunciado: 'El alfil negro comió demasiado. Enciérralo con un peón.',
        explicacion: 'Con el peón en b3 el alfil no puede volver.',
        pistas: {
          'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
          'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 't09-e3',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '4k3/pp6/8/8/8/8/PP3PPb/5K2 w - - 0 1',
        objetivo: 'llega',
        pieza: 'g2',
        destino: 'g3',
        solucion: ['g2g3'],
        enunciado: 'El alfil negro entró en h2. ¡Ciérrale la puerta!',
        explicacion: 'El peón en g3 encierra al alfil.',
        pistas: {
          'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
          'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
        },
      },
    },
    { tipo: 'premio', texto: '¡Ya sabes cazar piezas!' },
  ],
};
