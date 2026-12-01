// Superaventura 7: El caballo avanzado.
// Idea: un caballo en un puesto avanzado (d5) protegido por peones, al que ningún peón rival puede echar.
// Línea: Ivanchuk – Macieja, Campeonato Mundial de la FIDE, Moscú 2001 (ronda 2.1, 29.11.2001; 1-0, 56 jugadas), jugadas 20 a 28.
// Fuente: "2001-2 FIDE World Championship.pgn" (Mega Training Pack, World Championships Matches 1896 to 2012, carpeta 22).
// Las jugadas 10 a 12 (Nd5, c4, Nc2) y 20 (f4) son la primera opción de Stockfish (prof. 14). Las explicaciones de Capi son originales (CC BY 4.0).

const CABALLO_Y_PEONES = '1r1r2k1/2nqbppp/2npb3/p2Np3/1pP1P3/1P2BP2/P1NQB1PP/1R1R2K1 w - - 3 20';
const SIN_PEON_C = '6k1/pp3ppp/2p5/3N4/4P3/8/PP3PPP/6K1 w - - 0 1';
const FEN_10 = 'r2qkbnr/5ppp/p1npb3/1p2p3/4P3/N1N1B3/PPP2PPP/R2QKB1R w KQkq - 0 10';
const FEN_11 = '1r1qkbnr/5ppp/p1npb3/1p1Np3/4P3/N3B3/PPP2PPP/R2QKB1R w KQk - 2 11';
const FEN_12 = '1r1qkbnr/5ppp/p1npb3/3Np3/1pP1P3/N3B3/PP3PPP/R2QKB1R w KQk - 0 12';

export default {
  id: 's07',
  numero: 7,
  titulo: 'El caballo avanzado',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'El caballo avanzado',
      texto: 'Un caballo bien puesto en el campo rival puede ser un gigante. ¡Te enseño dónde ponerlo!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: CABALLO_Y_PEONES,
      modo: 'suelta',
      pasos: [
        { di: 'Mira el caballo blanco de d5. Está muy adentro del campo rival: es un caballo avanzado.', hacer: [{ marcar: ['d5'], tipo: 'sol' }] },
        { di: 'Lo protegen dos peones blancos: el de c4 y el de e4.', hacer: [{ flecha: ['c4', 'd5'] }, { flecha: ['e4', 'd5'] }] },
        { di: 'Para echarlo, un peón negro tendría que estar en c6 o en e6.', hacer: [{ limpiar: true }, { marcar: ['d5'], tipo: 'sol' }, { marcar: ['c6', 'e6'], tipo: 'x' }] },
        { di: 'Pero ya no pueden llegar allí: no tienen peón en la columna c y el de e5 no retrocede.', hacer: [{ marcar: ['e5'], tipo: 'zona' }] },
        { di: 'Desde d5 el caballo vigila b6, c7, e7 y f6. Molesta mucho a las negras.', hacer: [{ limpiar: true }, { marcar: ['d5'], tipo: 'sol' }, { marcar: ['b6', 'c7', 'e7', 'f6'], tipo: 'objetivo' }] },
        { di: 'Esa casilla se llama puesto avanzado: protegida por peones y sin peones rivales que la ataquen.', hacer: [{ limpiar: true }, { marcar: ['d5'], tipo: 'luz' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's07-e1', tipo: 'toca', modo: 'ajedrez', fen: CABALLO_Y_PEONES,
        objetivo: 'toca', acepta: { lista: ['d5'] }, solucion: ['d5'],
        enunciado: 'Toca el caballo blanco avanzado: el que está en el campo rival.',
        explicacion: 'El caballo de d5 está protegido por los peones de c4 y e4.',
        pistas: { 'toca-otra': 'Busca el caballo blanco que está más adelantado.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's07-e2', tipo: 'toca', modo: 'ajedrez', fen: CABALLO_Y_PEONES,
        objetivo: 'toca', acepta: { lista: ['c4', 'e4'] }, solucion: ['c4', 'e4'],
        enunciado: 'Toca uno de los peones que protegen al caballo de d5.',
        explicacion: 'Los peones de c4 y e4 lo defienden: si lo cambian, recuperan.',
        pistas: { 'toca-otra': 'Un peón protege en diagonal, hacia adelante.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's07-e3', tipo: 'toca', modo: 'ajedrez', fen: SIN_PEON_C,
        objetivo: 'toca', acepta: { lista: ['c6'] }, solucion: ['c6'],
        enunciado: 'Aquí tu caballo no está seguro. Toca el peón negro que puede echarlo de d5.',
        explicacion: 'El peón de c6 ataca d5. Por eso este puesto no es seguro.',
        pistas: { 'toca-otra': 'Un peón negro ataca en diagonal hacia abajo.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Lleva el caballo al puesto avanzado',
      ejercicios: [
        {
          id: 's07-e4', tipo: 'mueve', modo: 'ajedrez', fen: FEN_10,
          objetivo: 'llega', pieza: 'c3', destino: 'd5', solucion: ['c3d5'],
          enunciado: 'Las negras no tienen peón en la columna c. Lleva tu caballo de c3 a d5.',
          explicacion: 'Desde d5 ningún peón negro lo puede echar.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el caballo que está en c3.',
            'no-cumple-objetivo': 'El caballo salta en L: busca la casilla d5.',
          },
        },
        {
          id: 's07-e5', tipo: 'mueve', modo: 'ajedrez', fen: FEN_11,
          objetivo: 'llega', pieza: 'c2', destino: 'c4', solucion: ['c2c4'],
          enunciado: 'Protege a tu caballo de d5 con un peón: avanza el de c2 dos casillas.',
          explicacion: 'El peón de c4 defiende d5 y el caballo se queda firme.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el peón de la columna c.',
            'no-cumple-objetivo': 'El peón puede avanzar dos casillas desde su sitio.',
          },
        },
        {
          id: 's07-e6', tipo: 'mueve', modo: 'ajedrez', fen: FEN_12,
          objetivo: 'llega', pieza: 'a3', destino: 'c2', solucion: ['a3c2'],
          enunciado: 'Tu caballo de a3 está atacado. Sálvalo llevándolo a c2.',
          explicacion: 'En c2 está a salvo y vigila b4 y d4.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el caballo que está en a3.',
            'no-cumple-objetivo': 'Desde a3, el caballo puede ir a c2 en un salto.',
          },
        },
        {
          id: 's07-e7', tipo: 'mueve', modo: 'ajedrez', fen: CABALLO_Y_PEONES,
          objetivo: 'llega', pieza: 'f3', destino: 'f4', solucion: ['f3f4'],
          enunciado: 'Con el caballo firme en d5, ataca el peón negro de e5 con tu peón de f3.',
          explicacion: 'El caballo bien puesto da tiempo para atacar en otro lado.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el peón de la columna f.',
            'no-cumple-objetivo': 'El peón avanza una casilla.',
          },
        },
      ],
    },
    // Línea: Ivanchuk – Macieja, Mundial de la FIDE, Moscú 2001.
    {
      tipo: 'linea',
      id: 's07-linea',
      titulo: 'Un caballo que nadie echa',
      cabecera: 'Ivanchuk – Macieja · Campeonato Mundial de la FIDE, Moscú, 2001',
      fen: CABALLO_Y_PEONES,
      lado: 'w',
      intro: 'Ivanchuk (blancas) y Macieja (negras) jugaron en el Campeonato Mundial de la FIDE, en Moscú, en 2001. Ganó Ivanchuk. La partida dura 56 jugadas; vemos 9, desde la 20. Mira el caballo blanco de d5: nadie puede echarlo.',
      pasos: [
        {
          san: 'f4 exf4',
          di: 'Las blancas atacan el peón de e5 con f4 y las negras lo cambian. Ahora no queda ningún peón negro en las columnas c ni e: ninguno puede atacar el caballo de d5.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }, { marcar: ['c6', 'e6'], tipo: 'x' }],
        },
        {
          san: 'Bxf4 Ne8',
          di: 'El alfil recupera el peón y apunta a d6. El caballo negro vuelve a e8 y desde allí defiende ese peón.',
          hacer: [{ flecha: ['f4', 'd6'] }, { flecha: ['e8', 'd6'] }],
        },
        {
          san: 'Qe3 Bf8',
          di: 'La dama blanca sale a e3 y las negras defienden d6 también con el alfil. El caballo de d5 sigue en su puesto.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'Kh1 Bg4',
          di: 'El rey blanco se pone a salvo en h1. El alfil negro sale a g4 y ataca el alfil blanco de e2.',
          hacer: [{ flecha: ['g4', 'e2'] }],
        },
        {
          san: 'Bf3 Bxf3',
          di: 'El alfil blanco va a f3 y se cambian los alfiles. Fíjate: el caballo de d5 no se ha movido.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'gxf3 Qe6',
          di: 'Las blancas recapturan con el peón de g. La dama negra se coloca en e6 y mira al caballo, pero lo protegen los peones de c4 y e4.',
          hacer: [{ flecha: ['e6', 'd5'] }, { flecha: ['c4', 'd5'] }, { flecha: ['e4', 'd5'] }],
        },
        {
          san: 'a3 f5',
          di: 'Las blancas juegan a3 y las negras responden con f5, atacando el peón de e4.',
          hacer: [{ flecha: ['f5', 'e4'] }],
        },
        {
          san: 'axb4 axb4',
          di: 'Cambian peones en el flanco de dama y se abre la columna a para las torres.',
          hacer: [{ marcar: ['a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8'], tipo: 'zona' }],
        },
        {
          san: 'Re1 Rd7',
          di: 'La torre blanca va a e1 y protege el peón de e4. El caballo de d5 sigue firme. Según Stockfish, las blancas están algo mejor.',
          hacer: [{ flecha: ['e1', 'e4'] }, { marcar: ['d5'], tipo: 'sol' }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes poner un caballo avanzado donde nadie lo pueda echar!' },
  ],
};
