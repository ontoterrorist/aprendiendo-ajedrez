// Superaventura 35: Rey activo (en el final el rey es una pieza fuerte: al centro y a donde hay peones).
// Partida elegida: Capablanca – Tartakower, Nueva York 1924 (1-0, 52 jugadas). Capablanca da dos peones (c3 y f4) para llevar su rey
// hasta f6, y desde allí, con la torre en la séptima fila, su rey y su torre se comen peones negros. Se ven las jugadas 33 a 48 (16 jugadas).
// Fuente de las jugadas: partida completa (103 plies) en el PGN de la carpeta de Eric "Kasparov_Garry-My_Great_Predecessors-Part_1_Chessable_2019.pgn"
// (entrada "Game #100: Capablanca vs. Tartakower, New York 1924"). Las mismas jugadas, con comentario, están en "Chess Secrets - The Giants of
// Strategy" (McDonald, Everyman 2007), donde el resultado es 1-0. Los comentarios sobre el rey en f6 (amenazas de mate y de coronar) y sobre
// los peones que caen ante el rey y la torre son de McDonald (se citan en palabras propias de Capi).
// Comprobado con Stockfish (prof. 16): Kf3, Kg3, Kg5, Kf6, Ke5, Kxd5 y Kd6 son la primera opción del motor.
// Las blancas son las de Capablanca y el ganador: lado 'w'. Los ejercicios son posiciones reales con las blancas al mover (sin voltear).
// Las explicaciones de Capi son originales (CC BY 4.0).

// Posición tras 32...Ne3+, con 33.Kf3 por jugar (inicio de la línea). El rey blanco está en jaque.
const INICIO = '5k2/p1p4R/1pr3p1/3p2P1/P2P1P2/2PBn3/6K1/8 w - - 1 33';

export default {
  id: 's35',
  numero: 35,
  titulo: 'Rey activo',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Rey activo',
      texto: 'En el final, ¡el rey sale a pelear! Llévalo al centro y a donde hay peones.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: INICIO,
      modo: 'suelta',
      pasos: [
        { di: 'Mira cuántas piezas quedan: pocas. En el final casi no hay peligro de mate.', hacer: [{ limpiar: true }] },
        { di: 'Por eso el rey ya no necesita esconderse. ¡Puede salir y ayudar como una pieza más!', hacer: [{ marcar: ['g2'], tipo: 'sol' }] },
        { di: 'Fíjate en este rey: está en g2, casi en el borde. Allí no hace nada.', hacer: [{ limpiar: true }, { marcar: ['g2'], tipo: 'x' }] },
        { di: 'Mejor: lo acercas al centro, y de ahí hacia los peones rivales y hacia tus peones.', hacer: [{ limpiar: true }, { flecha: ['g2', 'f3'] }, { marcar: ['e4', 'e5', 'd4'], tipo: 'zona' }] },
        { di: 'Un rey en el centro llega rápido a los dos lados. Un rey en el borde llega tarde.', hacer: [{ limpiar: true }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's35-e1', tipo: 'toca', modo: 'ajedrez', fen: INICIO,
        objetivo: 'toca', acepta: { lista: ['g2'] }, solucion: ['g2'],
        enunciado: 'Toca el rey blanco. Está en jaque y casi en el borde.',
        explicacion: 'El rey blanco está en g2. Hay que sacarlo del jaque hacia el centro.',
        pistas: { 'toca-otra': 'Busca el rey blanco, abajo a la derecha. Está en jaque del caballo.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's35-e2', tipo: 'toca', modo: 'ajedrez', fen: INICIO,
        objetivo: 'toca', acepta: { lista: ['c7'] }, solucion: ['c7'],
        enunciado: 'Tu torre de h7 ataca por la séptima fila. Toca el peón negro de c7.',
        explicacion: 'La torre de h7 mira el peón de c7. Con el rey cerca, tu torre arrasa.',
        pistas: { 'toca-otra': 'Sigue la fila de tu torre hacia la izquierda hasta un peón negro.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's35-e3', tipo: 'mueve', modo: 'ajedrez', fen: INICIO,
        objetivo: 'llega', pieza: 'g2', destino: 'f3', solucion: ['g2f3'],
        enunciado: 'Sal del jaque con tu rey hacia el centro.',
        explicacion: 'Kf3 saca el rey del jaque y lo acerca al centro. Allí es más fuerte.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el rey.',
          'no-cumple-objetivo': 'El rey sube a la tercera fila y se acerca al centro: f3.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's35-e4', tipo: 'mueve', modo: 'ajedrez',
        fen: '5k2/p1p4R/1pr5/3p1pP1/P2P1P2/2P2K2/8/8 w - - 0 35',
        objetivo: 'llega', pieza: 'f3', destino: 'g3', solucion: ['f3g3'],
        enunciado: 'Lleva el rey hacia donde hay peones, aunque dejes uno. Un paso a la derecha.',
        explicacion: 'Kg3 deja caer el peón de c3, pero el rey va hacia los peones del lado del rey.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el rey.',
          'no-cumple-objetivo': 'El rey da un paso a la derecha, a g3.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Marcha del rey',
      ejercicios: [
        {
          id: 's35-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: '5k2/p1p4R/1p4P1/3p1p2/P2P1r1K/8/8/8 w - - 0 38',
          objetivo: 'llega', pieza: 'h4', destino: 'g5', solucion: ['h4g5'],
          enunciado: 'Avanza el rey hacia el rey negro, junto a tu peón de g6.',
          explicacion: 'Kg5 acerca el rey al rey negro y a la casilla f6.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el rey de h4.',
            'no-cumple-objetivo': 'El rey sube en diagonal, a g5.',
          },
        },
        {
          id: 's35-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: '5k2/p1p4R/1p4P1/3p1pK1/P2Pr3/8/8/8 w - - 2 39',
          objetivo: 'llega', pieza: 'g5', destino: 'f6', solucion: ['g5f6'],
          enunciado: 'Pon el rey en f6, la casilla desde donde amenaza mate y coronar.',
          explicacion: 'Kf6: tu rey, tu torre y tu peón de g6 ahora amenazan mate y coronar.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el rey de g5.',
            'no-cumple-objetivo': 'El rey da un paso hacia el centro, a f6.',
          },
        },
        {
          id: 's35-e7', tipo: 'mueve', modo: 'ajedrez',
          fen: '7k/p1R5/1p3KP1/3p4/P2P1r2/8/8/8 w - - 3 44',
          objetivo: 'llega', pieza: 'f6', destino: 'e5', solucion: ['f6e5'],
          enunciado: 'Ataca la torre negra con tu rey.',
          explicacion: 'Ke5 ataca la torre de f4 y se acerca al peón de d5. ¡El rey es un atacante!',
          pistas: {
            'pieza-no-corresponde': 'Mueve el rey de f6.',
            'no-cumple-objetivo': 'El rey da un paso hacia el centro, a e5.',
          },
        },
        {
          id: 's35-e8', tipo: 'mueve', modo: 'ajedrez',
          fen: '6k1/R5P1/1p6/3pK3/P2P4/8/8/6r1 w - - 1 47',
          objetivo: 'llega', pieza: 'e5', destino: 'd5', solucion: ['e5d5'],
          enunciado: 'Come el peón negro que queda en el centro con tu rey.',
          explicacion: 'Kxd5: tu rey se come un peón. Ya sumas cuatro peones contra los dos que diste.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el rey de e5.',
            'no-cumple-objetivo': 'El rey da un paso hacia el centro, a d5, donde hay un peón.',
          },
        },
        {
          id: 's35-e9', tipo: 'mueve', modo: 'ajedrez',
          fen: '6k1/R5P1/1p6/3K4/P2P4/8/8/2r5 w - - 1 48',
          objetivo: 'llega', pieza: 'd5', destino: 'd6', solucion: ['d5d6'],
          enunciado: 'Sigue la marcha: acerca el rey a los peones negros del lado de la dama.',
          explicacion: 'Kd6 acerca el rey a los peones negros que quedan. El rey sigue avanzando.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el rey de d5.',
            'no-cumple-objetivo': 'El rey da un paso hacia adelante, a d6.',
          },
        },
      ],
    },
    {
      tipo: 'linea',
      id: 's35-linea',
      titulo: 'El rey de Capablanca',
      cabecera: 'Capablanca – Tartakower · Nueva York, 1924',
      fen: INICIO,
      lado: 'w',
      intro: 'José Raúl Capablanca (blancas) jugó contra Savielly Tartakower en Nueva York, 1924, y ganó. Capablanca da dos peones para llevar su rey hasta f6. Vemos de la jugada 33 a la 48: ¡mira cuánto camina el rey!',
      pasos: [
        {
          san: 'Kf3 Nf5',
          di: 'El rey sale del jaque hacia el centro. El caballo negro salta a f5 y tapa esa casilla.',
          hacer: [{ flecha: ['g2', 'f3'] }],
        },
        {
          san: 'Bxf5 gxf5',
          di: 'El alfil blanco cambia el caballo negro de f5 y el peón recaptura. El peón negro de g6 pasó a f5.',
          hacer: [{ flecha: ['d3', 'f5'] }],
        },
        {
          san: 'Kg3 Rxc3+',
          di: 'El rey va a g3, y el peón de c3 queda sin defensa. La torre negra come ese peón con jaque. Capablanca da un peón, pero el rey sigue su viaje.',
          hacer: [{ flecha: ['f3', 'g3'] }, { marcar: ['c3'], tipo: 'x' }],
        },
        {
          san: 'Kh4 Rf3',
          di: 'El rey sube a h4, cerca de los peones del lado del rey. La torre negra se pone en f3 y ataca el peón de f4.',
          hacer: [{ flecha: ['g3', 'h4'] }],
        },
        {
          san: 'g6 Rxf4+',
          di: 'El peón de g avanza a g6. La torre negra come el peón de f4 con jaque. Capablanca ya dio dos peones.',
          hacer: [{ flecha: ['g5', 'g6'] }, { marcar: ['f4'], tipo: 'x' }],
        },
        {
          san: 'Kg5 Re4',
          di: 'El rey blanco llega a g5, muy cerca del rey negro. La torre negra va a e4.',
          hacer: [{ flecha: ['h4', 'g5'] }],
        },
        {
          san: 'Kf6 Kg8',
          di: 'El rey blanco llega a f6: desde ahí amenaza mate y coronar. El rey negro se va a g8.',
          hacer: [{ flecha: ['g5', 'f6'] }, { marcar: ['f6'], tipo: 'sol' }],
        },
        {
          san: 'Rg7+ Kh8',
          di: 'La torre da jaque en g7 y el rey negro se va a h8.',
          hacer: [{ flecha: ['h7', 'g7'] }],
        },
        {
          san: 'Rxc7 Re8',
          di: 'La torre blanca come el peón de c7 en la séptima fila. La torre negra pasa a e8.',
          hacer: [{ flecha: ['g7', 'c7'] }],
        },
        {
          san: 'Kxf5 Re4',
          di: 'El rey se come el peón de f5. El rey blanco ya gana peones, igual que la torre. La torre negra vuelve a e4.',
          hacer: [{ flecha: ['f6', 'f5'] }],
        },
        {
          san: 'Kf6 Rf4+',
          di: 'El rey vuelve a f6 y amenaza otra vez a su rival. La torre negra da jaque desde f4.',
          hacer: [{ flecha: ['f5', 'f6'] }],
        },
        {
          san: 'Ke5 Rg4',
          di: 'El rey va a e5 y ataca la torre negra de f4. La torre negra se aparta a g4, y el rey cruza hacia el centro.',
          hacer: [{ flecha: ['f6', 'e5'] }],
        },
        {
          san: 'g7+ Kg8',
          di: 'El peón de g da jaque en g7 y el rey negro vuelve a g8.',
          hacer: [{ flecha: ['g6', 'g7'] }],
        },
        {
          san: 'Rxa7 Rg1',
          di: 'La torre blanca come otro peón, el de a7. La torre negra se va a g1.',
          hacer: [{ flecha: ['c7', 'a7'] }],
        },
        {
          san: 'Kxd5 Rc1',
          di: 'El rey come el peón de d5. Las blancas dieron dos peones, pero ya ganaron cuatro.',
          hacer: [{ flecha: ['e5', 'd5'] }],
        },
        {
          san: 'Kd6 Rc2',
          di: 'El rey va a d6, hacia los peones negros del lado de la dama. La partida sigue hasta la jugada 52 y gana Capablanca: su rey activo decidió.',
          hacer: [{ flecha: ['d5', 'd6'] }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes usar el rey en el final: al centro y hacia los peones!' },
  ],
};
