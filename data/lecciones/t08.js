// Táctica 8: Quita al defensor.
// Posiciones comprobadas con Stockfish 17 (la jugada pedida es la mejor o igual de buena). Textos de Capi originales (CC BY 4.0).

export default {
  id: 't08',
  numero: 8,
  titulo: 'Quita al defensor',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Quita al defensor',
      texto: 'Si una pieza cuida algo importante, ¡sácala del camino!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: '1k6/ppp3pp/5n2/6B1/4b3/8/PPP5/1K2R3 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Mira qué pieza está cuidando a otra.', hacer: [] },
        {
          di: 'Cambia o come primero a la defensora.',
          hacer: [
            { mover: ['g5', 'f6'] },
          ],
        },
        {
          di: 'Lo que ella cuidaba se queda solo.',
          hacer: [
            { mover: ['g7', 'f6'] },
            { mover: ['e1', 'e4'] },
          ],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 't08-e1',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '6k1/pp3ppp/2n5/1B6/3b4/8/5PPP/3R2K1 w - - 0 1',
        objetivo: 'llega',
        pieza: 'b5',
        destino: 'c6',
        solucion: ['b5c6'],
        enunciado: 'El caballo cuida al alfil. Come primero al caballo.',
        explicacion: 'Sin el caballo, el alfil negro queda solo.',
        pistas: {
          'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
          'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Quita al defensor',
      ejercicios: [
        {
          id: 't08-e2',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: '6k1/p4ppp/2p5/8/3b4/8/5PPP/3R2K1 w - - 0 2',
          objetivo: 'llega',
          pieza: 'd1',
          destino: 'd4',
          solucion: ['d1d4'],
          enunciado: 'Ahora come la pieza que quedó sin defensa.',
          explicacion: 'Ganaste un alfil entero.',
          pistas: {
            'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
            'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
          },
        },
        {
          id: 't08-e3',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: 'q4rk1/pp3ppp/5n2/6B1/8/3Q4/2B2PPP/6K1 w - - 0 1',
          objetivo: 'llega',
          pieza: 'g5',
          destino: 'f6',
          solucion: ['g5f6'],
          enunciado: 'El caballo defiende h7. ¡Quítalo!',
          explicacion: 'Sin el caballo, nadie cuida h7.',
          pistas: {
            'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?',
            'pieza-no-corresponde': 'Es otra pieza la que tiene que moverse.',
          },
        },
        {
          id: 't08-e4',
          tipo: 'mueve',
          modo: 'ajedrez',
          fen: 'q4rk1/pp3p1p/5p2/8/8/3Q4/2B2PPP/6K1 w - - 0 2',
          objetivo: 'mate1',
          solucion: ['d3h7'],
          enunciado: 'Da jaque mate en una jugada.',
          explicacion: 'La dama entra en h7 con ayuda del alfil.',
          pistas: { 'no-cumple-objetivo': 'Mira otra vez: ¿qué jugada logra lo que pide Capi?' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes dejar sin guardia a tu rival!' },
  ],
};
