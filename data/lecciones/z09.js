// Súper táctica 9: Mate de las charreteras.
// Posiciones comprobadas con Stockfish 17 (la jugada pedida es la mejor o igual de buena). Textos de Capi originales (CC BY 4.0).

export default {
  id: 'z09',
  numero: 9,
  titulo: 'Mate de las charreteras',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Mate de las charreteras',
      texto: 'Las torres del rey se vuelven sus propias paredes.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: '2rkr3/6pp/8/8/5Q2/8/PP6/1K6 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'El rey tiene una torre a cada lado.', hacer: [] },
        {
          di: 'Parecen hombreras, y no lo dejan moverse.',
          hacer: [
            { mover: ['f4', 'd6'] },
          ],
        },
        { di: 'La dama da mate de frente.', hacer: [] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'z09-e1',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '3rkr2/pp6/8/8/2Q5/8/6PP/6K1 w - - 0 1',
        objetivo: 'mate1',
        solucion: ['c4e6'],
        enunciado: 'Da jaque mate. Mira las torres a los lados del rey.',
        explicacion: 'El rey no puede moverse: sus torres lo encierran.',
        pistas: { 'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'z09-e2',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '5rkr/pp6/8/8/8/8/2Q5/4R1K1 w - - 0 1',
        objetivo: 'mate1',
        solucion: ['c2g6'],
        enunciado: 'Da jaque mate en el flanco del rey.',
        explicacion: 'La dama no se puede comer y el rey no puede salir.',
        pistas: { 'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'z09-e3',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '2rkr3/6pp/8/1B6/6Q1/8/PP6/6K1 w - - 0 1',
        objetivo: 'mate1',
        solucion: ['g4d7'],
        enunciado: 'Da jaque mate junto al rey.',
        explicacion: 'Sus propias torres le cierran el paso.',
        pistas: { 'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?' },
      },
    },
    { tipo: 'premio', texto: '¡Ya sabes el mate de las charreteras!' },
  ],
};
