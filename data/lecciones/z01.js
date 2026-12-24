// Súper táctica 1: Jugada intermedia.
// Posiciones comprobadas con Stockfish 17 (la jugada pedida es la mejor o igual de buena). Textos de Capi originales (CC BY 4.0).

export default {
  id: 'z01',
  numero: 1,
  titulo: 'Jugada intermedia',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Jugada intermedia',
      texto: 'Antes de recapturar, mira si hay algo más fuerte.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: '1kr1q3/ppp3pp/2n5/4N3/8/2b5/PPP5/1KR2Q1R w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'No siempre hay que comer de vuelta enseguida.', hacer: [] },
        {
          di: 'Primero busca un jaque o una captura que obligue a responder.',
          hacer: [
            { mover: ['e5', 'c6'] },
          ],
        },
        {
          di: 'Después recuperas lo tuyo con ganancia.',
          hacer: [
            { mover: ['b7', 'c6'] },
            { mover: ['b2', 'c3'] },
          ],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'z01-e1',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '3q1rk1/pp3ppp/5n2/3N4/8/5b2/5PPP/R1Q2RK1 w - - 0 1',
        objetivo: 'llega',
        pieza: 'd5',
        destino: 'f6',
        solucion: ['d5f6'],
        enunciado: 'Te comieron en f3. Antes de recapturar, ¡haz otra cosa!',
        explicacion: 'Primero cambias el caballo con jaque.',
        pistas: {
          'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
          'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Jugada intermedia',
      ejercicios: [
        {
          id: 'z01-e2',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '3q1rk1/pp3p1p/5p2/8/8/5b2/5PPP/R1Q2RK1 w - - 0 2',
          objetivo: 'llega',
          pieza: 'g2',
          destino: 'f3',
          solucion: ['g2f3'],
          enunciado: 'Ahora sí, recupera la pieza.',
          explicacion: 'Terminas con un alfil de más.',
          pistas: {
            'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
            'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
          },
        },
        {
          id: 'z01-e3',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '1kr1q3/ppp3pp/2n5/4N3/8/2b5/PPP5/1KR2Q1R w - - 0 1',
          objetivo: 'llega',
          pieza: 'e5',
          destino: 'c6',
          solucion: ['e5c6'],
          enunciado: 'Te comieron en f3. Antes de recapturar, ¡haz otra cosa!',
          explicacion: 'Primero cambias el caballo con jaque.',
          pistas: {
            'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
            'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
          },
        },
        {
          id: 'z01-e4',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '1kr1q3/p1p3pp/2p5/8/8/2b5/PPP5/1KR2Q1R w - - 0 2',
          objetivo: 'llega',
          pieza: 'b2',
          destino: 'c3',
          solucion: ['b2c3'],
          enunciado: 'Ahora sí, recupera la pieza.',
          explicacion: 'Terminas con un alfil de más.',
          pistas: {
            'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
            'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
          },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes pensar antes de recapturar!' },
  ],
};
