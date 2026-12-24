// Táctica 11: Pieza sobrecargada.
// Posiciones comprobadas con Stockfish 17 (la jugada pedida es la mejor o igual de buena). Textos de Capi originales (CC BY 4.0).

export default {
  id: 't11',
  numero: 11,
  titulo: 'Pieza sobrecargada',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Pieza sobrecargada',
      texto: 'Una pieza con dos trabajos no puede cumplir los dos.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: '1k2r3/ppp3pp/8/4b3/8/7n/PPP5/1K1RR3 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Busca una defensora que cuide dos cosas a la vez.', hacer: [] },
        {
          di: 'Obliga a que haga uno de sus trabajos.',
          hacer: [
            { mover: ['e1', 'e5'] },
          ],
        },
        {
          di: 'El otro queda abandonado.',
          hacer: [
            { mover: ['e8', 'e5'] },
            { mover: ['d1', 'd8'] },
          ],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 't11-e1',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '3r2k1/pp3ppp/8/3b4/8/n7/5PPP/3RR1K1 w - - 0 1',
        objetivo: 'llega',
        pieza: 'd1',
        destino: 'd5',
        solucion: ['d1d5'],
        enunciado: 'La torre negra cuida dos cosas. Come el alfil.',
        explicacion: 'Si la torre recaptura, deja sola la última fila.',
        pistas: {
          'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
          'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Pieza sobrecargada',
      ejercicios: [
        {
          id: 't11-e2',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '6k1/pp3ppp/8/3r4/8/n7/5PPP/4R1K1 w - - 0 2',
          objetivo: 'mate1',
          solucion: ['e1e8'],
          enunciado: 'Da jaque mate en una jugada.',
          explicacion: 'La torre entra hasta el fondo: es mate.',
          pistas: { 'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?' },
        },
        {
          id: 't11-e3',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '3r1qk1/pp3ppp/8/5N2/6Q1/8/5PPP/3R2K1 w - - 0 1',
          objetivo: 'llega',
          pieza: 'd1',
          destino: 'd8',
          solucion: ['d1d8'],
          enunciado: 'La dama negra cuida g7 y también su torre. Come la torre.',
          explicacion: 'Si la dama recaptura, ya no cuida g7.',
          pistas: {
            'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
            'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
          },
        },
        {
          id: 't11-e4',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '3q2k1/pp3ppp/8/5N2/6Q1/8/5PPP/6K1 w - - 0 2',
          objetivo: 'mate1',
          solucion: ['g4g7'],
          enunciado: 'Da jaque mate en una jugada.',
          explicacion: 'El caballo protege a tu dama en g7.',
          pistas: { 'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes aprovechar a las piezas cansadas!' },
  ],
};
