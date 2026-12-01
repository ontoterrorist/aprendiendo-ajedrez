// Superaventura 13: Cadenas de peones.
// Idea: peones en diagonal que se protegen unos a otros. El de adelante es la cabeza y el de atrás es la base. Si cae la base, la cadena se rompe.
// Partida real: Yemelin – Dolmatov, Campeonato de Rusia, Krasnoyarsk, 2003 (0-1, 23 jugadas). Dolmatov (negras) ataca la base d4 de la cadena blanca.
// Fuente de las jugadas: PGN "The French Advance [Everyman 2006] - Collins Sam.pgn" (Everyman e-books de Eric, partida 16 del libro).
// El fragmento (jugadas 5 a 18) parte de la posición tras 4...Nc6. Se contrastó con Stockfish: la mejor jugada de las blancas en la 15 era Rb1 (con 15.Ra2 las negras quedan algo mejor).
// Los ejercicios del desafio salen de esa partida con colores cambiados (el niño lleva las negras de Dolmatov como blancas).
// Las explicaciones de Capi son originales (CC BY 4.0).

// Posición real tras 8...Nf5: mi cadena blanca es d4-e5, y la negra es e6-d5.
const CADENA = 'r1b1kb1r/pp3ppp/1qn1p3/3pPn2/1P1P4/P4N2/5PPP/RNBQKB1R w KQkq - 1 9';

export default {
  id: 's13',
  numero: 13,
  titulo: 'Cadenas de peones',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Cadenas de peones',
      texto: 'Peones en diagonal que se cuidan unos a otros. ¡Aprende a romperlas por la base!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: CADENA,
      modo: 'suelta',
      pasos: [
        { di: 'Mira mis peones de d4 y e5: van en diagonal y el de d4 cuida al de e5. Es una cadena de peones.', hacer: [{ marcar: ['d4', 'e5'], tipo: 'objetivo' }, { flecha: ['d4', 'e5'] }] },
        { di: 'El de adelante, e5, es la cabeza. El de atrás, d4, es la base.', hacer: [{ limpiar: true }, { marcar: ['e5'], tipo: 'sol' }, { marcar: ['d4'], tipo: 'objetivo' }] },
        { di: 'Si cae la base, la cabeza se queda sin protector. Por eso las negras atacan d4 con tres piezas.', hacer: [{ limpiar: true }, { flecha: ['f5', 'd4'] }, { flecha: ['c6', 'd4'] }, { flecha: ['b6', 'd4'] }] },
        { di: 'Yo la defiendo con el caballo de f3 y la dama.', hacer: [{ limpiar: true }, { flecha: ['f3', 'd4'] }, { flecha: ['d1', 'd4'] }, { marcar: ['d4'], tipo: 'objetivo' }] },
        { di: 'Las negras también tienen una cadena: e6 y d5. Su base es e6.', hacer: [{ limpiar: true }, { marcar: ['e6', 'd5'], tipo: 'objetivo' }, { flecha: ['e6', 'd5'] }] },
        { di: 'Recuerda: para romper una cadena, ataca su base.', hacer: [{ limpiar: true }, { marcar: ['d4', 'e6'], tipo: 'x' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's13-e1', tipo: 'toca', modo: 'ajedrez', fen: CADENA,
        objetivo: 'toca', acepta: { lista: ['e5'] }, solucion: ['e5'],
        enunciado: 'Toca la cabeza de mi cadena blanca: el peón de adelante.',
        explicacion: 'La cabeza es e5. Está protegida por el peón de d4.',
        pistas: { 'toca-otra': 'La cabeza es el peón de la cadena que está más adelante.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's13-e2', tipo: 'toca', modo: 'ajedrez', fen: CADENA,
        objetivo: 'toca', acepta: { lista: ['d4'] }, solucion: ['d4'],
        enunciado: 'Toca la base de mi cadena blanca: el peón de atrás.',
        explicacion: 'La base es d4. Si cae, el peón de e5 se queda sin protección.',
        pistas: { 'toca-otra': 'La base es el peón que sostiene a los demás desde atrás.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's13-e3', tipo: 'toca', modo: 'ajedrez', fen: CADENA,
        objetivo: 'toca', acepta: { lista: ['e6'] }, solucion: ['e6'],
        enunciado: 'Ahora la cadena negra (e6 y d5). Toca su base.',
        explicacion: 'La base negra es e6, el peón de atrás.',
        pistas: { 'toca-otra': 'Busca el peón negro que cuida a su compañero desde atrás.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's13-e4', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rnbqkbnr/ppp2ppp/8/3p4/3Pp3/4P3/PPP2PPP/RNBQKBNR w KQkq - 0 3',
        objetivo: 'llega', pieza: 'c2', destino: 'c4', solucion: ['c2c4'],
        enunciado: 'Colores cambiados: la cadena negra es d5-e4. Ataca su base d5 con un peón.',
        explicacion: 'El peón de c4 ataca la base d5. Así empieza a romperse la cadena.',
        pistas: {
          'pieza-no-corresponde': 'Usa el peón de la columna c.',
          'no-cumple-objetivo': 'Avanza el peón de c2 dos casillas.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Con la partida de Dolmatov',
      ejercicios: [
        {
          id: 's13-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: 'rnbqkb1r/5ppp/p1p2n2/1p1p4/2PPp3/1QN1P2N/PP3PPP/R1B1KB1R w KQkq - 0 7',
          objetivo: 'llega', pieza: 'c4', destino: 'd5', solucion: ['c4d5'],
          enunciado: 'Colores cambiados: partida real. Toma con tu peón de c4 la base rival de d5.',
          explicacion: 'Dolmatov tomó en d4. Así empieza a deshacerse la cadena.',
          pistas: {
            'pieza-no-corresponde': 'Usa el peón de c4.',
            'no-cumple-objetivo': 'El peón captura en diagonal, en la casilla d5.',
          },
        },
        {
          id: 's13-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: 'rnbqkb1r/5ppp/p4n2/1p1p4/3Pp3/1QN1P2N/PP3PPP/R1B1KB1R w KQkq - 0 8',
          objetivo: 'llega', pieza: 'h3', destino: 'f4', solucion: ['h3f4'],
          enunciado: 'Colores cambiados: lleva el caballo de h3 a f4, atacando la base de d5.',
          explicacion: 'Desde f4 el caballo ataca d5, la base. Dolmatov jugó esta idea.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el caballo de h3.',
            'no-cumple-objetivo': 'Desde f4 el caballo mira al peón de d5.',
          },
        },
        {
          id: 's13-e7', tipo: 'mueve', modo: 'ajedrez',
          fen: '3qk1r1/rb1n1p2/pNnb4/P2p2pp/Qp1Pp3/4P2N/1P1BBPPP/R3K2R w KQ - 10 17',
          objetivo: 'llega', pieza: 'b6', destino: 'd5', solucion: ['b6d5'],
          enunciado: 'Colores cambiados: captura la base rival, el peón de d5, con tu caballo.',
          explicacion: 'Dolmatov capturó la base y la cadena se rompió.',
          pistas: {
            'pieza-no-corresponde': 'Usa el caballo de b6.',
            'no-cumple-objetivo': 'El caballo salta a la casilla d5.',
          },
        },
      ],
    },
    // Línea final: Yemelin – Dolmatov, Krasnoyarsk 2003 (jugadas 5 a 18 de 23). Dolmatov lleva las negras.
    {
      tipo: 'linea',
      id: 's13-linea',
      titulo: 'Atacar la base d4',
      cabecera: 'Yemelin – Dolmatov · Campeonato de Rusia, Krasnoyarsk, 2003',
      fen: 'r1bqkbnr/pp3ppp/2n1p3/2ppP3/3P4/2P5/PP3PPP/RNBQKBNR w KQkq - 1 5',
      lado: 'b',
      intro: 'Yemelin (blancas) jugó contra Dolmatov en el Campeonato de Rusia, en Krasnoyarsk, en 2003. Las blancas tienen una cadena c3-d4-e5 y las negras atacan d4. Vemos las jugadas 5 a 18 de 23. Dolmatov ganó.',
      pasos: [
        {
          san: 'Nf3 Qb6',
          di: 'Las negras ya atacan d4 con el peón de c5 y el caballo de c6. Ahora la dama de b6 se suma a la presión.',
          hacer: [{ marcar: ['d4'], tipo: 'objetivo' }, { flecha: ['b6', 'd4'] }],
        },
        {
          san: 'a3 Nh6',
          di: 'El caballo negro sale a h6: va camino de f5, desde donde atacará d4.',
          hacer: [{ flecha: ['h6', 'f5'] }],
        },
        {
          san: 'b4 cxd4',
          di: 'Las negras capturan en d4 y piden que las blancas recapturen.',
          hacer: [{ flecha: ['c5', 'd4'] }],
        },
        {
          san: 'cxd4 Nf5',
          di: 'Ahora la cadena es d4-e5 y su base es d4. El caballo de f5 la ataca.',
          hacer: [{ marcar: ['d4'], tipo: 'objetivo' }, { marcar: ['e5'], tipo: 'sol' }, { flecha: ['f5', 'd4'] }],
        },
        {
          san: 'Bb2 Be7',
          di: 'El alfil blanco defiende la base d4. Las negras sacan su alfil.',
          hacer: [{ flecha: ['b2', 'd4'] }],
        },
        {
          san: 'h4 a5',
          di: 'Las blancas avanzan por el flanco de rey con h4. Las negras contestan en el otro lado con a5.',
          hacer: [{ flecha: ['a7', 'a5'] }],
        },
        {
          san: 'b5 a4',
          di: 'El peón blanco llega a b5 y el negro a a4. El peón de a4 queda frente al de a3.',
          hacer: [{ marcar: ['a4', 'b5'], tipo: 'zona' }],
        },
        {
          san: 'g4 Nh6',
          di: 'El peón de g4 amenaza al caballo, que se retira a h6. La base d4 se salva por ahora.',
          hacer: [{ flecha: ['g4', 'f5'] }],
        },
        {
          san: 'Rg1 Na5',
          di: 'El caballo de c6 va a a5: desde ahí puede llegar a b3 y a c4.',
          hacer: [{ flecha: ['c6', 'a5'] }, { flecha: ['a5', 'b3'] }],
        },
        {
          san: 'Nc3 Nb3',
          di: 'El caballo salta a b3: ataca la torre de a1 y también la base d4.',
          hacer: [{ flecha: ['b3', 'a1'] }, { flecha: ['b3', 'd4'] }],
          variantes: [
            { nombre: 'Mejor: Rb1', san: 'Rb1 Qa5', di: 'Con Rb1 la torre se salvaba y el motor veía la posición equilibrada.' },
          ],
        },
        {
          san: 'Ra2 Qa5',
          di: 'La torre se salva con Ra2. La dama negra ataca al caballo de c3, que vigila d5 y b5.',
          hacer: [{ flecha: ['a5', 'c3'] }],
        },
        {
          san: 'Bd3 Bd7',
          di: 'Las blancas sacan el alfil y las negras acercan el suyo a b5.',
          hacer: [{ flecha: ['d7', 'b5'] }],
        },
        {
          san: 'Nd2 Nxd4',
          di: '¡La base cae! El caballo captura en d4 y la cadena blanca se rompe: el peón de e5 se queda sin su amigo.',
          hacer: [{ marcar: ['d4'], tipo: 'sol' }, { flecha: ['b3', 'd4'] }],
        },
        {
          san: 'Nxd5 Bxb5',
          di: 'Las blancas toman el peón de d5 y las negras el de b5. Dolmatov quedó mejor y ganó la partida.',
          hacer: [{ marcar: ['d5', 'b5'], tipo: 'zona' }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes qué es una cadena de peones y por qué se ataca su base!' },
  ],
};
