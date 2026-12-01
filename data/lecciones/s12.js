// Superaventura 12: Peones colgantes.
// Idea: dos peones lado a lado (por ejemplo c4 y d4) sin peones vecinos en las columnas b y e. Dan espacio, pero no tienen peones que los cuiden.
// Partida real: Bernstein – Capablanca, partida de exhibición n.º 79, Moscú, 1914 (0-1, 29 jugadas). Capablanca (negras) tiene los colgantes c5 y d5.
// Fuente de las jugadas: PGN "My Great Predecessors - Part 1 [Everyman 2003] - Kasparov Garry.pgn" (Everyman e-books de Eric).
// El fragmento (jugadas 14 a 29) parte de la posición tras 13...bxc5. Se contrastó con Stockfish: 27.Nxc3 es un error (las negras quedan con ventaja clara); 27.Nd4 era mejor.
// Los ejercicios del desafio salen de esa partida con colores cambiados (el niño lleva las negras de Capablanca como blancas).
// Las explicaciones de Capi son originales (CC BY 4.0).

// Posición real tras 14.O-O, con colores cambiados: mis peones colgantes son c4 y d4.
const COLGANTES = '2r2rk1/pp3ppp/2n1pn2/8/2PP4/q4N2/P3BPPP/R2Q1RK1 w - - 1 14';
// Posición sencilla: una torre negra ataca mi peón de c4.
const ATACADO = '2r3k1/pp3ppp/8/8/2PP4/8/P4PPP/R5K1 w - - 0 1';

export default {
  id: 's12',
  numero: 12,
  titulo: 'Peones colgantes',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Peones colgantes',
      texto: 'Dos peones lado a lado que dan mucho espacio. ¡Pero hay que cuidarlos!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: COLGANTES,
      modo: 'suelta',
      pasos: [
        { di: 'Mira mis peones de c4 y d4: van lado a lado y no tienen peones amigos junto a ellos.', hacer: [{ marcar: ['c4', 'd4'], tipo: 'objetivo' }] },
        { di: 'Se llaman peones colgantes. Juntos vigilan b5, c5, d5 y e5: ¡mucho espacio!', hacer: [{ marcar: ['b5', 'c5', 'd5', 'e5'], tipo: 'zona' }] },
        { di: 'Además pueden avanzar y ganar aún más espacio.', hacer: [{ limpiar: true }, { marcar: ['c4', 'd4'], tipo: 'objetivo' }, { flecha: ['c4', 'c5'] }] },
        { di: 'Pero ojo: en b3 y e3 no hay peones que los cuiden. Si los atacan, tienen que defenderlos las piezas.', hacer: [{ limpiar: true }, { marcar: ['b3', 'e3'], tipo: 'x' }, { marcar: ['c4', 'd4'], tipo: 'objetivo' }] },
        { di: 'Por eso puedo poner mi torre en c1: así cuida a mi peón de c4.', hacer: [{ limpiar: true }, { flecha: ['a1', 'c1'] }, { marcar: ['c4', 'd4'], tipo: 'objetivo' }] },
        { di: 'Los peones colgantes dan espacio, pero son un blanco. Hay que usarlos y cuidarlos.', hacer: [{ limpiar: true }, { marcar: ['c4', 'd4'], tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's12-e1', tipo: 'toca', modo: 'ajedrez', fen: COLGANTES,
        objetivo: 'toca', acepta: { lista: ['c4', 'd4'] }, solucion: ['c4', 'd4'],
        enunciado: 'Toca uno de tus dos peones colgantes.',
        explicacion: 'Los peones de c4 y d4 van lado a lado y no tienen peones vecinos.',
        pistas: { 'toca-otra': 'Busca dos peones blancos lado a lado, en las columnas c y d.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's12-e2', tipo: 'toca', modo: 'ajedrez', fen: COLGANTES,
        objetivo: 'toca', acepta: { lista: ['b5', 'c5', 'd5', 'e5'] }, solucion: ['b5', 'c5', 'd5', 'e5'],
        enunciado: 'Toca una casilla que tus peones colgantes vigilan.',
        explicacion: 'Juntos vigilan b5, c5, d5 y e5. ¡Es su fuerza: el espacio!',
        pistas: { 'toca-otra': 'Un peón vigila las dos casillas en diagonal delante de él.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's12-e3', tipo: 'toca', modo: 'ajedrez', fen: ATACADO,
        objetivo: 'toca', acepta: { lista: ['c4'] }, solucion: ['c4'],
        enunciado: 'La torre negra ataca a uno de tus peones colgantes. Tócalo.',
        explicacion: 'La torre ataca c4 y nadie lo protege. Ese es el peligro de los colgantes.',
        pistas: { 'toca-otra': 'Sigue la columna de la torre negra hacia abajo.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's12-e4', tipo: 'mueve', modo: 'ajedrez', fen: ATACADO,
        objetivo: 'llega', pieza: 'a1', destino: 'c1', solucion: ['a1c1'],
        enunciado: 'Protege tu peón atacado con la torre.',
        explicacion: 'Desde c1 la torre cuida a c4. Los colgantes necesitan a las piezas.',
        pistas: {
          'pieza-no-corresponde': 'Usa la torre de a1.',
          'no-cumple-objetivo': 'Lleva la torre a la columna del peón atacado, la columna c.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Con la partida de Capablanca',
      ejercicios: [
        {
          id: 's12-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: '2r2rk1/pp2qppp/2n1pn2/8/2PP4/1Q3N2/P3BPPP/R4RK1 w - - 3 15',
          objetivo: 'llega', pieza: 'c4', destino: 'c5', solucion: ['c4c5'],
          enunciado: 'Colores cambiados: partida real. Avanza tu peón colgante de c4 y gana espacio.',
          explicacion: 'Capablanca lo avanzó. Los peones colgantes ganan espacio al avanzar.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el peón de c4.',
            'no-cumple-objetivo': 'Avanza una casilla el peón de la columna c.',
          },
        },
        {
          id: 's12-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: '2rr2k1/p3qppp/1pn1p3/1BPn4/3P4/1Q3N2/P4PPP/R2R2K1 w - - 0 18',
          objetivo: 'llega', pieza: 'a1', destino: 'c1', solucion: ['a1c1'],
          enunciado: 'Colores cambiados: el peón de b6 ataca tu peón de c5. Defiéndelo con la torre.',
          explicacion: 'Capablanca lo defendió con la torre. Así su peón colgante siguió firme.',
          pistas: {
            'pieza-no-corresponde': 'Usa la torre de a1.',
            'no-cumple-objetivo': 'Lleva la torre a la columna c, detrás de tu peón.',
          },
        },
        {
          id: 's12-e7', tipo: 'mueve', modo: 'ajedrez',
          fen: '3r2k1/p1r1qppp/4p3/2Pn4/3N4/1Q6/P4PPP/2RR2K1 w - - 2 22',
          objetivo: 'llega', pieza: 'c5', destino: 'c6', solucion: ['c5c6'],
          enunciado: 'Colores cambiados: tu peón de c5 ya no tiene rivales delante. ¡Empújalo a c6!',
          explicacion: 'Un peón pasado avanza y molesta mucho. Tu caballo de d4 lo cuida de cerca.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el peón de c5.',
            'no-cumple-objetivo': 'Avanza el peón una casilla hacia la meta.',
          },
        },
      ],
    },
    // Línea final: Bernstein – Capablanca, Moscú 1914 (jugadas 14 a 29 de 29). Capablanca lleva las negras.
    {
      tipo: 'linea',
      id: 's12-linea',
      titulo: 'Los colgantes de Capablanca',
      cabecera: 'Bernstein – Capablanca · Partida de exhibición, Moscú, 1914',
      fen: 'r2q1rk1/p3bppp/Q4n2/2pp4/8/2N1PN2/PP3PPP/2R1K2R w K - 0 14',
      lado: 'b',
      intro: 'Bernstein (blancas) jugó contra Capablanca en una partida de exhibición en Moscú, en 1914. Las negras tienen peones colgantes en c5 y d5. Vemos las jugadas 14 a 29. Capablanca ganó.',
      pasos: [
        {
          san: 'O-O Qb6',
          di: 'Mira los peones negros de c5 y d5: son colgantes. La dama negra sale a b6 y amenaza a la dama blanca de a6.',
          hacer: [{ marcar: ['c5', 'd5'], tipo: 'objetivo' }, { flecha: ['b6', 'a6'] }],
        },
        {
          san: 'Qe2 c4',
          di: 'Capablanca avanza el peón a c4: gana espacio y vigila b3 y d3.',
          hacer: [{ flecha: ['c5', 'c4'] }, { marcar: ['b3', 'd3'], tipo: 'zona' }],
        },
        {
          san: 'Rfd1 Rfd8',
          di: 'Las dos torres se ponen en la columna d, la del otro peón colgante.',
          hacer: [{ marcar: ['d1', 'd8'], tipo: 'luz' }],
        },
        {
          san: 'Nd4 Bb4',
          di: 'El caballo blanco se planta en d4, justo delante del peón d5. El alfil negro ataca al caballo de c3.',
          hacer: [{ marcar: ['d4'], tipo: 'zona' }, { flecha: ['b4', 'c3'] }],
        },
        {
          san: 'b3 Rac8',
          di: 'Este es el peligro: las blancas atacan el peón c4 con b3. Capablanca lo defiende con la torre.',
          hacer: [{ flecha: ['b3', 'c4'] }, { flecha: ['c8', 'c4'] }],
        },
        {
          san: 'bxc4 dxc4',
          di: 'Las blancas capturan y el peón d5 recaptura. Queda un peón negro en c4 sin peones rivales delante.',
          hacer: [{ marcar: ['c4'], tipo: 'sol' }],
        },
        {
          san: 'Rc2 Bxc3',
          di: 'La torre blanca protege a su caballo. Capablanca lo cambia con el alfil.',
          hacer: [{ flecha: ['b4', 'c3'] }],
        },
        {
          san: 'Rxc3 Nd5',
          di: 'El caballo negro llega a d5 y ataca a la torre de c3.',
          hacer: [{ flecha: ['d5', 'c3'] }],
        },
        {
          san: 'Rc2 c3',
          di: 'El peón avanza a c3. Está protegido por el caballo de d5, así que las blancas no lo pueden comer.',
          hacer: [{ marcar: ['c3'], tipo: 'sol' }, { flecha: ['d5', 'c3'] }],
        },
        {
          san: 'Rdc1 Rc5',
          di: 'La torre negra se pone detrás del peón c3 para apoyarlo.',
          hacer: [{ flecha: ['c5', 'c3'] }],
        },
        {
          san: 'Nb3 Rc6',
          di: 'El caballo blanco ataca la torre de c5. La torre negra se retira a c6.',
          hacer: [{ flecha: ['b3', 'c5'] }],
        },
        {
          san: 'Nd4 Rc7',
          di: 'El caballo vuelve a d4 y ataca otra vez a la torre. Ella se mueve a c7.',
          hacer: [{ flecha: ['d4', 'c6'] }],
        },
        {
          san: 'Nb5 Rc5',
          di: 'Otra vez el caballo ataca a la torre. Capablanca la lleva a c5, junto a su peón avanzado.',
          hacer: [{ flecha: ['b5', 'c7'] }],
          variantes: [
            { nombre: 'Mejor para las blancas', san: 'Nd4 Qd6', di: 'Con Nd4 las blancas aguantaban mejor. Después de la partida, el motor las ve casi igualadas.' },
          ],
        },
        {
          san: 'Nxc3 Nxc3',
          di: 'Las blancas capturan el peón c3, pero fue un error: el caballo negro de d5 se come al suyo.',
          hacer: [{ flecha: ['d5', 'c3'] }],
        },
        {
          san: 'Rxc3 Rxc3',
          di: 'Las torres se cambian en c3.',
          hacer: [{ marcar: ['c3'], tipo: 'zona' }],
        },
        {
          san: 'Rxc3 Qb2',
          di: 'Doble ataque: la dama de b2 ataca a la dama de e2 y a la torre de c3. Las blancas pierden material. Capablanca ganó.',
          hacer: [{ flecha: ['b2', 'e2'] }, { flecha: ['b2', 'c3'] }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes qué son los peones colgantes: espacio y peligro a la vez!' },
  ],
};
