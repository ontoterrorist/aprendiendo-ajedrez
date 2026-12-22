// Superaventura 16: Mayoría de peones.
// Idea: tener más peones que el rival en un lado del tablero (por ejemplo 3 contra 1). Se avanzan y se cambian para crear un peón pasado.
// Línea: Schlechter – Rubinstein, San Sebastián, 1912 (Rubinstein lleva las negras y gana). Fragmento: jugadas 32 a 41.
// Fuente de las jugadas: "The Greatest Ever Chess Endgames [Everyman 2012] - Giddins Steve.pgn" (Everyman e-books, Steve Giddins).
// Comprobadas con evaluar.mjs: las jugadas de Rubinstein en las posiciones elegidas son las preferidas del motor.
// Los ejercicios 1, 4, 5 y 6 salen de posiciones reales de esa partida con los COLORES CAMBIADOS (el niño juega blancas);
// los ejercicios 2 y 3 usan un tablero de enseñanza. Las explicaciones de Capi son originales (CC BY 4.0).

const MAYORIA = '6k1/2p2ppp/8/8/8/8/1PP2PPP/6K1 w - - 0 1';

export default {
  id: 's16',
  numero: 16,
  titulo: 'Mayoría de peones',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Mayoría de peones',
      texto: 'Más peones que el rival en un lado del tablero. ¡Y a crear un peón pasado!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: MAYORIA,
      modo: 'suelta',
      pasos: [
        { di: 'Mira el lado izquierdo. Tienes dos peones, b y c. Los negros solo uno: c7.', hacer: [{ marcar: ['b2', 'c2'], tipo: 'sol' }, { marcar: 'c7', tipo: 'x' }] },
        { di: 'Eso es una mayoría de peones: uno más que el rival en ese lado.', hacer: [{ limpiar: true }, { marcar: ['a2', 'b2', 'c2', 'a7', 'b7', 'c7'], tipo: 'zona' }] },
        { di: 'Con una mayoría se crea un peón pasado. Primero avanza los dos peones juntos.', hacer: [{ limpiar: true }, { mover: ['b2', 'b4'] }, { mover: ['b4', 'b5'] }, { mover: ['c2', 'c4'] }, { mover: ['c4', 'c5'] }] },
        { di: 'Ahora b6: tu peón ataca al peón negro de c7.', hacer: [{ mover: ['b5', 'b6'] }, { flecha: ['b6', 'c7'] }] },
        { di: 'Si lo come, recuperas con el peón de c5.', hacer: [{ limpiar: true }, { mover: ['c7', 'b6'] }, { mover: ['c5', 'b6'] }] },
        { di: 'Ya tienes un peón pasado en b6: no quedan peones negros por ese lado.', hacer: [{ marcar: 'b6', tipo: 'sol' }, { flecha: ['b6', 'b8'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's16-e1', tipo: 'toca', modo: 'ajedrez',
        fen: '8/ppk1r2p/4p3/2p5/4K2P/1P3RP1/P4P2/8 w - - 0 32',
        objetivo: 'toca', acepta: { lista: ['f2', 'g3', 'h4'] }, solucion: ['g3'],
        enunciado: 'Colores cambiados. A la derecha tienes tres peones y los negros uno. Toca uno.',
        explicacion: 'Los peones de f2, g3 y h4 son tu mayoría: tres contra uno.',
        pistas: { 'toca-otra': 'Mira las columnas f, g y h. Allí tienes más peones que el rival.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's16-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '6k1/2p2ppp/8/1PP5/8/8/5PPP/6K1 w - - 0 1',
        objetivo: 'llega', pieza: 'b5', destino: 'b6', solucion: ['b5b6'],
        enunciado: 'Tienes dos peones contra uno. Avanza b6 para atacar al peón negro.',
        explicacion: 'b6 ataca a c7. Si lo come, el peón de c5 recupera y queda un pasado.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el peón de b5, un paso adelante.',
          'no-cumple-objetivo': 'Sube el peón de b5 a la casilla de delante.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's16-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '6k1/5ppp/1p6/2P5/8/8/5PPP/6K1 w - - 0 1',
        objetivo: 'captura', destino: 'b6', solucion: ['c5b6'],
        enunciado: 'El peón negro comió en b6. ¡Recupera con tu otro peón!',
        explicacion: 'cxb6: ya no hay peones negros por ese lado. ¡Peón pasado!',
        pistas: {
          'pieza-no-corresponde': 'Un peón come en diagonal. Usa el peón de c5.',
          'no-cumple-objetivo': 'Come el peón negro de b6.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'La mayoría de Rubinstein',
      ejercicios: [
        {
          id: 's16-e4', tipo: 'mueve', modo: 'ajedrez',
          fen: '8/p3r2p/2k1p3/1p2K1P1/2p4P/1P3R2/P4P2/8 w - - 0 35',
          objetivo: 'llega', pieza: 'h4', destino: 'h5', solucion: ['h4h5'],
          enunciado: 'Colores cambiados. Avanza un peón más de tu mayoría de la derecha.',
          explicacion: 'h5: tus peones de g y h avanzan juntos hacia el peón negro de h7.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el peón de h4. Es de tu mayoría.',
            'no-cumple-objetivo': 'Sube el peón de h4 un paso.',
          },
        },
        {
          id: 's16-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: '8/p5rp/4p3/1pk1K1PP/2p5/1P4R1/P4P2/8 w - - 3 37',
          objetivo: 'llega', pieza: 'g5', destino: 'g6', solucion: ['g5g6'],
          enunciado: 'Colores cambiados. Empuja g6: ataca el peón de h7 y fuerza el cambio.',
          explicacion: 'g6 fuerza el cambio de peones. Es el golpe de la mayoría.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el peón de g5, un paso adelante.',
            'no-cumple-objetivo': 'Sube el peón de g5 una casilla, junto al peón de h5.',
          },
        },
        {
          id: 's16-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: '8/p5r1/4p1p1/1pk1K2P/2p5/1P4R1/P4P2/8 w - - 0 38',
          objetivo: 'llega', pieza: 'h5', destino: 'g6', solucion: ['h5g6'],
          enunciado: 'Colores cambiados. El peón negro comió en g6. ¡Recupera con tu peón!',
          explicacion: 'hxg6: ya no hay peones negros que paren a tu peón de g6. ¡Pasado!',
          pistas: {
            'pieza-no-corresponde': 'Un peón come en diagonal. Usa el peón de h5.',
            'no-cumple-objetivo': 'Come el peón negro de g6.',
          },
        },
      ],
    },
    // Fragmento de Schlechter – Rubinstein (San Sebastián, 1912). Posición inicial: tras 32.c4, mueven negras (jugada 32). El niño practica con negras.
    {
      tipo: 'linea',
      id: 's16-linea',
      titulo: 'Rubinstein y su mayoría de peones',
      cabecera: 'Schlechter – Rubinstein · San Sebastián, 1912',
      fen: '8/p4p2/1p3rp1/4k2p/2P5/4P3/PPK1R2P/8 b - - 0 32',
      lado: 'b',
      final: 'abandono',
      intro: 'Una partida real: Carl Schlechter (blancas) contra Akiba Rubinstein (negras), San Sebastián, 1912. Tú llevas las negras. Fíjate: por la derecha tienes tres peones (f, g, h) y las blancas solo uno (h2). ¡Esa es tu mayoría!',
      pasos: [
        {
          san: 'Ke4 b4',
          di: 'El rey negro entra al centro y ataca el peón de e3. Las blancas avanzan su peón de b.',
          hacer: [{ flecha: ['e5', 'e4'] }, { marcar: ['f7', 'g6', 'h5'], tipo: 'sol' }],
        },
        {
          san: 'g5 Kc3',
          di: 'Empieza la mayoría: el peón de g avanza. El rey blanco se acerca a su peón de la izquierda.',
          hacer: [{ flecha: ['g6', 'g5'] }],
        },
        {
          san: 'g4 c5',
          di: 'El peón sigue adelante. Las blancas también empujan su peón de c.',
          hacer: [{ flecha: ['g5', 'g4'] }],
        },
        {
          san: 'h4 Rg2',
          di: 'Ahora avanza el peón de h: los dos peones van juntos. La torre blanca se pone en g2 y mira el peón de g4.',
          hacer: [{ flecha: ['h5', 'h4'] }],
        },
        {
          san: 'Rg6 Kc4',
          di: 'La torre negra protege el peón de g4 desde g6. El rey blanco sigue su camino.',
          hacer: [{ flecha: ['f6', 'g6'] }],
        },
        {
          san: 'g3 hxg3',
          di: 'El peón de g4 pasa a g3 y ataca el peón de h2. Las blancas lo comen con el peón de h.',
          hacer: [{ flecha: ['g4', 'g3'] }],
        },
        {
          san: 'hxg3 Kb5',
          di: 'Las negras recapturan con el peón de h. Ahora el peón de g3 es pasado: en las columnas f, g y h no queda ningún peón blanco.',
          hacer: [{ marcar: 'g3', tipo: 'sol' }, { marcar: ['f2', 'g2', 'h2'], tipo: 'luz' }],
        },
        {
          san: 'bxc5 bxc5',
          di: 'Las negras comen un peón en c5 y las blancas recuperan. Mientras tanto, el peón pasado de g3 está esperando.',
        },
        {
          san: 'Kf3 Rg1',
          di: 'El rey negro se acerca a su peón pasado. La torre blanca se pone en g1, la casilla donde el peón quiere coronar.',
          hacer: [{ flecha: ['e4', 'f3'] }, { marcar: 'g3', tipo: 'sol' }],
        },
        {
          san: 'a6+',
          di: 'Jaque con el peón de a. Las blancas se rinden: el peón pasado de g3 y el rey negro cerca ganan la partida.',
          hacer: [{ flecha: ['a7', 'a6'] }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes qué es una mayoría de peones y cómo usarla!' },
  ],
};
