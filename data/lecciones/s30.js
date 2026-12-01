// Superaventura 30: Ataque al rey enrocado.
// Idea: peones que avanzan hacia el rey, piezas que apuntan al mismo rincon y, al final, un sacrificio en h7 que abre la puerta.
// Partida real: Fischer – Panno, Buenos Aires, 1970 (30 de julio segun el PGN de Marin, ronda 8 segun el de Kasparov), 1-0 en 37 jugadas (mate).
// Jugadas de "Marin, Mihail - Learn from Fischer (2020).pgn" (capitulo "Positional attack"); las mismas jugadas aparecen en
// "Chapter 16. Planning with Closed Center (part I).pgn" (Sanikidze). Cabecera: Event "Buenos Aires", Date 1970.07.30.
// Se muestra de la jugada 26 a la 37 (el sacrificio Nxh7 y el mate). Con Stockfish: g4 (mejor), h4 (mejor), h5 (mejor),
// Nxh7 (+4,5 contra +1,4), Bxg6 (+5,2 contra +0,6), Nh5 (+9,2 contra +2,8), Nf6+ (+11,6 contra +1,9). Lleva el color del ganador: blancas.
// Ejercicios: posiciones reales de la partida, con blancas al mover.

const F18 = '2rq1rk1/p3npbp/2n1p1p1/1b1pP3/1p1P1B2/1P3NP1/P2QNPBP/2R1R1K1 w - - 4 18';
const F20 = '2r2rk1/4npbp/1qn1p1p1/pb1pP3/1p1P1BP1/1P3NN1/P2Q1PBP/2R1R1K1 w - - 2 20';
const F26 = '2n3k1/3n1p1p/1q2p1pQ/pb1pP3/1p1P2PP/1P3NN1/P4PB1/6K1 w - - 0 26';
const F28 = '2nq1nk1/5p1p/4p1pQ/pb1pP1NP/1p1P2P1/1P4N1/P4PB1/6K1 w - - 3 28';
const F29 = '2n2nk1/4qp1p/4p1pQ/pb1pP1NP/1p1PB1P1/1P4N1/P4P2/6K1 w - - 5 29';
const F31 = '2n3k1/4q2n/4p1pQ/pb1pP3/1p1PB1P1/1P4N1/P4P2/6K1 w - - 0 31';
const F32 = '2n3k1/4q3/4p1BQ/pb1pP1n1/1p1P2P1/1P4N1/P4P2/6K1 w - - 1 32';
const F35 = '2n3k1/4q3/4p1nQ/pb1pP2N/1p1P2P1/1P4K1/P4P2/8 w - - 0 35';
const F37 = '2n2k2/4q2Q/4pNn1/pb1pP3/1p1P2P1/1P4K1/P4P2/8 w - - 4 37';

export default {
  id: 's30',
  numero: 30,
  titulo: 'Ataque al rey enrocado',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Ataque al rey enrocado',
      texto: 'Peones que avanzan, piezas que apuntan y un sacrificio que abre la puerta.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: F28,
      modo: 'suelta',
      pasos: [
        { di: 'El rey negro está enrocado en g8, detrás de f7, g6 y h7.', hacer: [{ marcar: ['g8'], tipo: 'objetivo' }, { marcar: ['f7', 'g6', 'h7'], tipo: 'zona' }] },
        { di: 'Mis peones g4 y h5 ya avanzaron: están pegados a su rey.', hacer: [{ limpiar: true }, { marcar: ['g4', 'h5'], tipo: 'sol' }] },
        { di: 'Mi dama de h6 y mi caballo de g5 apuntan a h7. ¡Dos ataques!', hacer: [{ limpiar: true }, { flecha: ['h6', 'h7'] }, { flecha: ['g5', 'h7'] }] },
        { di: 'Mi alfil viene a e4 y apunta a g6, otro peón del escudo.', hacer: [{ limpiar: true }, { mover: ['g2', 'e4'] }, { flecha: ['e4', 'g6'] }] },
        { di: 'Ahora el sacrificio: el caballo come en h7 para romper el escudo.', hacer: [{ limpiar: true }, { mover: ['g5', 'h7'] }] },
        { di: 'Doy una pieza, pero su rey queda sin escudo y mis piezas entran.', hacer: [{ reiniciar: true }, { marcar: ['g8'], tipo: 'objetivo' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's30-e1', tipo: 'toca', modo: 'ajedrez', fen: F29,
        objetivo: 'toca', acepta: { lista: ['f7', 'g6', 'h7'] }, solucion: ['h7'],
        enunciado: 'Toca el peón negro que atacan a la vez tu dama y tu caballo.',
        explicacion: 'La dama de h6 y el caballo de g5 atacan el peón de h7.',
        pistas: { 'toca-otra': 'Busca el peón al que llegan tu dama y tu caballo juntos.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's30-e2', tipo: 'mueve', modo: 'ajedrez', fen: F18,
        objetivo: 'llega', pieza: 'g3', destino: 'g4', solucion: ['g3g4'],
        enunciado: '¡Peones al ataque! Avanza el peón de g3 para acercarlo al rey negro.',
        explicacion: 'g4 gana espacio y prepara el ataque con los peones g y h.',
        pistas: {
          'pieza-no-corresponde': 'Busca el peón de la columna g.',
          'no-cumple-objetivo': 'El peón de g3 da un paso adelante, a g4.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's30-e3', tipo: 'mueve', modo: 'ajedrez', fen: F20,
        objetivo: 'llega', pieza: 'h2', destino: 'h4', solucion: ['h2h4'],
        enunciado: 'Que se una el otro peón: avanza el peón de h2 dos pasos.',
        explicacion: 'Con g4 y h4, mis dos peones empujan contra el rey negro.',
        pistas: {
          'pieza-no-corresponde': 'Busca el peón de la columna h.',
          'no-cumple-objetivo': 'El peón de h2 da dos pasos, hasta h4.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'El golpe en h7',
      ejercicios: [
        {
          id: 's30-e4', tipo: 'mueve', modo: 'ajedrez', fen: F29,
          objetivo: 'llega', pieza: 'g5', destino: 'h7', solucion: ['g5h7'],
          enunciado: '¡El sacrificio! Come el peón de h7 con tu caballo.',
          explicacion: 'Nxh7 rompe el escudo del rey. Después hxg6 abre más caminos.',
          pistas: {
            'pieza-no-corresponde': 'Usa el caballo de g5.',
            'no-cumple-objetivo': 'El caballo de g5 salta a h7 y come un peón.',
          },
        },
        {
          id: 's30-e5', tipo: 'mueve', modo: 'ajedrez', fen: F31,
          objetivo: 'llega', pieza: 'e4', destino: 'g6', solucion: ['e4g6'],
          enunciado: 'Ya no queda escudo. Lleva tu alfil de e4 a comer en g6.',
          explicacion: 'Bxg6 apunta al rey y deja a las negras sin defensas.',
          pistas: {
            'pieza-no-corresponde': 'Usa el alfil que está en e4.',
            'no-cumple-objetivo': 'El alfil sigue la diagonal y come el peón de g6.',
          },
        },
        {
          id: 's30-e6', tipo: 'mueve', modo: 'ajedrez', fen: F32,
          objetivo: 'llega', pieza: 'g3', destino: 'h5', solucion: ['g3h5'],
          enunciado: 'Trae otra pieza al ataque: el caballo de g3 salta a h5.',
          explicacion: 'Nh5 mira a g7 y f6. Ahora la dama y el caballo apuntan al rey.',
          pistas: {
            'pieza-no-corresponde': 'Usa el caballo de g3.',
            'no-cumple-objetivo': 'El caballo de g3 salta en L hasta h5.',
          },
        },
        {
          id: 's30-e7', tipo: 'mueve', modo: 'ajedrez', fen: F35,
          objetivo: 'llega', pieza: 'h5', destino: 'f6', solucion: ['h5f6'],
          enunciado: 'Da jaque con tu caballo: de h5 a f6.',
          explicacion: 'Nf6+ da jaque y deja a la dama de h6 lista para entrar.',
          pistas: {
            'pieza-no-corresponde': 'Usa el caballo de h5.',
            'no-cumple-objetivo': 'El caballo salta a una casilla desde donde ataca g8.',
          },
        },
        {
          id: 's30-e8', tipo: 'mueve', modo: 'ajedrez', fen: F37,
          objetivo: 'mate1', solucion: ['h7g8'],
          enunciado: '¡Jaque mate en una jugada! Tu caballo protege la casilla clave.',
          explicacion: 'Qg8 es mate: el caballo de f6 la protege y el rey no puede escapar.',
          pistas: { 'no-cumple-objetivo': 'Mueve la dama a la casilla g8, junto al rey.' },
        },
      ],
    },
    {
      tipo: 'linea',
      id: 's30-linea',
      titulo: 'El sacrificio en h7',
      cabecera: 'Fischer – Panno · Buenos Aires, 1970',
      fen: F26,
      lado: 'w',
      final: 'mate',
      intro: 'Una partida real de Bobby Fischer con blancas contra Oscar Panno, en Buenos Aires, 1970. Fischer ganó con mate en la jugada 37. Vemos de la 26 a la 37: los peones y las piezas ya apuntan al rey, y llega el sacrificio.',
      pasos: [
        {
          san: 'h5 Qd8',
          di: 'Otro peón al ataque: h5 se acerca al escudo negro. La dama negra vuelve a d8 para ayudar a su rey.',
          hacer: [{ flecha: ['h4', 'h5'] }],
        },
        {
          san: 'Ng5 Nf8',
          di: 'El caballo salta a g5 y mira h7: con mi dama de h6, ese peón está atacado dos veces. Un caballo negro va a f8 a defenderlo.',
          hacer: [{ flecha: ['g5', 'h7'] }, { flecha: ['h6', 'h7'] }],
        },
        {
          san: 'Be4 Qe7',
          di: 'El alfil de g2 va a e4 y apunta a g6, otro peón del escudo. La dama negra va a e7.',
          hacer: [{ flecha: ['e4', 'g6'] }],
        },
        {
          san: 'Nxh7 Nxh7',
          di: '¡El sacrificio! El caballo come en h7 aunque lo van a capturar. Quiero romper el escudo del rey.',
          hacer: [{ marcar: ['h7'], tipo: 'objetivo' }],
        },
        {
          san: 'hxg6 fxg6',
          di: 'El peón de h5 come en g6 y las negras recapturan. Ahora el rey negro tiene muchos huecos delante.',
          hacer: [{ marcar: ['g6'], tipo: 'zona' }],
        },
        {
          san: 'Bxg6 Ng5',
          di: 'Mi alfil come en g6 y mira al rey. El caballo negro salta a g5, justo al lado de mi dama.',
          hacer: [{ flecha: ['e4', 'g6'] }],
        },
        {
          san: 'Nh5 Nf3+',
          di: 'El caballo de g3 salta a h5 y se une al ataque: mira g7 junto a mi dama. Las negras dan jaque con el caballo.',
          hacer: [{ flecha: ['g3', 'h5'] }, { marcar: ['g7'], tipo: 'objetivo' }],
        },
        {
          san: 'Kg2 Nh4+',
          di: 'Mi rey se esconde en g2. El caballo negro da otro jaque.',
        },
        {
          san: 'Kg3 Nxg6',
          di: 'Mi rey sube a g3 y el caballo negro come mi alfil de g6.',
        },
        {
          san: 'Nf6+ Kf7',
          di: 'El caballo de h5 da jaque desde f6. El rey negro va a f7.',
          hacer: [{ flecha: ['h5', 'f6'] }],
        },
        {
          san: 'Qh7+ Kf8',
          di: 'La dama da jaque desde h7. El rey negro va a f8.',
          hacer: [{ flecha: ['h6', 'h7'] }],
        },
        {
          san: 'Qg8#',
          di: '¡Jaque mate! La dama va a g8, protegida por el caballo de f6. El rey no tiene dónde ir.',
          hacer: [{ flecha: ['h7', 'g8'] }, { marcar: ['f8'], tipo: 'x' }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes atacar al rey enrocado!' },
  ],
};
