// Súper táctica 3: Despeje.
// Posiciones comprobadas con Stockfish 17 (la jugada pedida es la mejor o igual de buena). Textos de Capi originales (CC BY 4.0).

export default {
  id: 'z03',
  numero: 3,
  titulo: 'Despeje',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Despeje',
      texto: 'A veces tu propia pieza estorba. ¡Quítala con fuerza!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: '1kr5/ppp1b1pp/8/7q/3N4/4Q3/PPP2B2/1K6 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Mira si una pieza tuya tapa el camino de otra.', hacer: [] },
        {
          di: 'Muévela dando jaque o amenazando algo.',
          hacer: [
            { mover: ['d4', 'c6'] },
          ],
        },
        {
          di: 'La línea queda abierta para el golpe final.',
          hacer: [
            { mover: ['b7', 'c6'] },
            { mover: ['e3', 'a7'] },
          ],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'z03-e1',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '5rk1/pp1b1ppp/8/q7/4N3/3Q4/2B2PPP/6K1 w - - 0 1',
        objetivo: 'llega',
        pieza: 'e4',
        destino: 'f6',
        solucion: ['e4f6'],
        enunciado: 'Tu caballo tapa la diagonal. Sácalo con jaque.',
        explicacion: 'El caballo se va y abre el camino a la dama.',
        pistas: {
          'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
          'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Despeje',
      ejercicios: [
        {
          id: 'z03-e2',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '5rk1/pp1b1p1p/5p2/q7/8/3Q4/2B2PPP/6K1 w - - 0 2',
          objetivo: 'mate1',
          solucion: ['d3h7'],
          enunciado: 'Da jaque mate en una jugada.',
          explicacion: 'La dama entra en h7 apoyada por el alfil.',
          pistas: { 'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?' },
        },
        {
          id: 'z03-e3',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '1kr5/ppp1b1pp/8/7q/3N4/4Q3/PPP2B2/1K6 w - - 0 1',
          objetivo: 'llega',
          pieza: 'd4',
          destino: 'c6',
          solucion: ['d4c6'],
          enunciado: 'Tu caballo tapa la diagonal. Sácalo con jaque.',
          explicacion: 'El caballo se va y abre el camino a la dama.',
          pistas: {
            'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
            'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
          },
        },
        {
          id: 'z03-e4',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '1kr5/p1p1b1pp/2p5/7q/8/4Q3/PPP2B2/1K6 w - - 0 2',
          objetivo: 'mate1',
          solucion: ['e3a7'],
          enunciado: 'Da jaque mate en una jugada.',
          explicacion: 'La dama entra en h7 apoyada por el alfil.',
          pistas: { 'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes despejar el camino!' },
  ],
};
