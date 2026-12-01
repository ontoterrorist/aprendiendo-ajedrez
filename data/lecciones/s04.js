// Superaventura 4: Casillas débiles.
// Idea: una casilla es débil cuando ningún peón tuyo puede volver a defenderla. El rival instala allí una pieza que no se puede echar.
// Línea final: Almasi – Bacrot, Szeged, 2000. Las jugadas salen del PGN del curso "Chess Principles Reloaded - Center"
// (A. Toth, Chessable 2020; capítulo "The Central Aspect of Weak Squares"), fragmento de la jugada 17 a la 28.
// Es la única copia en la colección (la base general trae otra partida de esos dos jugadores, no esta). El fichero del curso
// no trae resultado, así que no se afirma. Lleva el color del que enseña la idea: las blancas.
// Comprobado con Stockfish: 17.dxc6, 19.Bxf6, 20.Ng4, 22.Ne3 y 23.Nd5 son las mejores jugadas (23.Nd5 por mucho margen).
// Las explicaciones de Capi son originales (CC BY 4.0).

const SIN_PEONES = 'r3k2r/p5pp/1p6/8/8/2N5/PPP2PPP/R3K2R w KQkq - 0 1';

export default {
  id: 's04',
  numero: 4,
  titulo: 'Casillas débiles',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Casillas débiles',
      texto: 'Hay casillas que ningún peón puede cuidar. ¡Instala allí una pieza!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: SIN_PEONES,
      modo: 'suelta',
      pasos: [
        { di: 'Mira la casilla d5. Está en pleno centro.', hacer: [{ marcar: ['d5'], tipo: 'objetivo' }] },
        { di: 'Un peón negro solo podría vigilarla desde c6 o e6.', hacer: [{ marcar: ['c6', 'e6'], tipo: 'pista' }] },
        { di: 'Pero las negras ya no tienen peones de c, d, e ni f.', hacer: [{ limpiar: true }, { marcar: ['c7', 'd7', 'e7', 'f7'], tipo: 'x' }] },
        { di: 'Los peones no vuelven atrás. Nunca podrán vigilar d5.', hacer: [{ limpiar: true }, { marcar: ['d5'], tipo: 'zona' }] },
        { di: 'Una casilla así es débil. ¡Mi caballo se instala allí!', hacer: [{ mover: ['c3', 'd5'] }] },
        { di: 'Desde d5 el caballo vigila b6, c7, e7 y f6. Ningún peón lo echa.', hacer: [{ flecha: ['d5', 'b6'] }, { flecha: ['d5', 'c7'] }, { flecha: ['d5', 'e7'] }, { flecha: ['d5', 'f6'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's04-e1', tipo: 'toca', modo: 'ajedrez',
        fen: 'r2qk2r/pp3ppp/2p1p3/8/8/2N5/PPP2PPP/R1BQ1RK1 w kq - 0 1',
        objetivo: 'toca', acepta: { lista: ['d6'] }, solucion: ['d6'],
        enunciado: 'Toca la casilla débil de las negras: ningún peón suyo puede defenderla.',
        explicacion: 'Para defender d6 haría falta un peón en c7 o e7. Ya no pueden volver.',
        pistas: { 'toca-otra': 'Mira entre los peones de c6 y e6. ¿Qué casilla queda sin peón que la cuide?' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's04-e2', tipo: 'mueve', modo: 'ajedrez', fen: SIN_PEONES,
        objetivo: 'llega', pieza: 'c3', destino: 'd5', solucion: ['c3d5'],
        enunciado: 'Instala tu caballo en la casilla débil: ¡a d5!',
        explicacion: 'Ningún peón negro puede echarlo de allí.',
        pistas: { 'pieza-no-corresponde': 'Usa el caballo de c3. Salta en L.', 'no-cumple-objetivo': 'Busca la casilla d5, en el centro.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's04-e3', tipo: 'toca', modo: 'ajedrez',
        fen: 'r2qrbk1/3n1ppp/p1bp1n2/1p2p3/1P2P3/2P4P/P1B2PPN/R1BQRNK1 w - - 0 18',
        objetivo: 'toca', acepta: { lista: ['d5'] }, solucion: ['d5'],
        enunciado: 'Toca la casilla del centro que ningún peón negro vigila.',
        explicacion: 'En d5 no hay peón negro en c6 ni en e6. Las blancas la quieren.',
        pistas: { 'toca-otra': 'Las casillas del centro son d4, e4, d5 y e5. ¿Cuál no cuida ningún peón negro?' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Camino a la casilla débil',
      ejercicios: [
        {
          id: 's04-e4', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1q1rbk1/3n1ppp/p1bp1n2/1p2p1B1/1P2P3/2P4P/P1B2PPN/R2QRNK1 w - - 2 19',
          objetivo: 'captura', destino: 'f6', solucion: ['g5f6'],
          enunciado: 'Cambia tu alfil por el caballo de f6, que vigila d5.',
          explicacion: 'Los cambios dejan a las negras con menos piezas que vigilen d5.',
          pistas: { 'pieza-no-corresponde': 'Usa el alfil de g5. Va en diagonal.', 'no-cumple-objetivo': 'Come el caballo de f6.' },
        },
        {
          id: 's04-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1q1rbk1/5ppp/p1bp1n2/1p2p3/1P2P3/2P4P/P1B2PPN/R2QRNK1 w - - 0 20',
          objetivo: 'llega', pieza: 'h2', destino: 'g4', solucion: ['h2g4'],
          enunciado: 'Ataca otra vez al caballo que vigila d5: salta a g4.',
          explicacion: 'Ng4 ataca el caballo de f6. Si lo cambian, d5 queda menos cuidada.',
          pistas: { 'pieza-no-corresponde': 'Usa el caballo de h2. Salta en L.', 'no-cumple-objetivo': 'Busca la casilla g4, desde donde ves el caballo de f6.' },
        },
        {
          id: 's04-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1q1rbk1/3b1ppp/p2p4/1p2p3/1P2P1P1/2P5/P1B2PP1/R2QRNK1 w - - 1 22',
          objetivo: 'llega', pieza: 'f1', destino: 'e3', solucion: ['f1e3'],
          enunciado: 'Lleva tu caballo rumbo a d5. El primer salto es a e3.',
          explicacion: 'Desde e3 el caballo mira d5 y puede saltar allí en el próximo turno.',
          pistas: { 'pieza-no-corresponde': 'Usa el caballo de f1. Salta en L.', 'no-cumple-objetivo': 'Busca la casilla e3, desde donde el caballo ve d5.' },
        },
        {
          id: 's04-e7', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r3rbk1/3b1ppp/p2p4/1p2p3/1P2P1P1/2q1N3/P1B2PP1/R2QR1K1 w - - 0 23',
          objetivo: 'llega', pieza: 'e3', destino: 'd5', solucion: ['e3d5'],
          enunciado: '¡Instala el caballo en la casilla débil! Salta a d5.',
          explicacion: 'Nd5 ataca la dama y ningún peón negro puede echar al caballo.',
          pistas: { 'pieza-no-corresponde': 'Usa el caballo de e3. Salta en L.', 'no-cumple-objetivo': 'Busca la casilla d5, en el centro.' },
        },
      ],
    },
    // Línea real: Almasi – Bacrot, Szeged 2000 (jugadas 17 a 28). Fuente: PGN del curso de Toth (ver cabecera del archivo).
    {
      tipo: 'linea',
      id: 's04-linea',
      titulo: 'Un caballo en d5',
      cabecera: 'Almasi – Bacrot · Szeged, 2000',
      fen: 'r2qrbk1/1b1n1ppp/p1pp1n2/1p1Pp3/1P2P3/2P4P/P1B2PPN/R1BQRNK1 w - - 1 17',
      lado: 'w',
      intro: 'Una partida real jugada en Szeged en 2000: Zoltan Almasi con blancas contra Etienne Bacrot. Las negras se quedan sin peón en c y la casilla d5 queda sin cuidado. Las blancas hacen cambios hasta instalar allí un caballo. Vemos 12 jugadas desde la 17.',
      pasos: [
        {
          san: 'dxc6 Bxc6',
          di: 'El peón blanco come en c6 y el alfil negro recoge. Ahora las negras no tienen peón de c, y ningún peón negro vigila d5.',
          hacer: [{ marcar: ['d5'], tipo: 'objetivo' }],
        },
        {
          san: 'Bg5 Qc8',
          di: 'El alfil blanco ataca el caballo de f6, que vigila d5, y detrás de él está la dama. La dama negra se aparta a c8.',
          hacer: [{ flecha: ['g5', 'f6'] }, { flecha: ['f6', 'd5'] }],
        },
        {
          san: 'Bxf6 Nxf6',
          di: 'Las blancas cambian su alfil por el caballo. Las negras recogen con el otro caballo.',
          hacer: [{ marcar: ['f6'], tipo: 'zona' }],
        },
        {
          san: 'Ng4 Nxg4',
          di: 'Otro cambio: el caballo de h2 salta a g4 y los caballos se cambian. Ya no hay caballos negros que vigilen d5.',
          hacer: [{ flecha: ['g4', 'f6'] }],
        },
        {
          san: 'hxg4 Bd7',
          di: 'El peón recoge en g4. El alfil negro se retira a d7, y ya no mira d5: queda libre para las blancas.',
          hacer: [{ marcar: ['d5'], tipo: 'zona' }],
        },
        {
          san: 'Ne3 Qxc3',
          di: 'El caballo de f1 va a e3, rumbo a d5. La dama negra come el peón de c3.',
          hacer: [{ flecha: ['e3', 'd5'] }],
        },
        {
          san: 'Nd5 Qc6',
          di: 'El caballo llega a d5 y ataca la dama de c3. Allí está seguro: ningún peón negro lo ataca y el peón de e4 lo protege.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'Bb3 Qb7',
          di: 'El alfil se pone en b3 y protege otra vez al caballo. La dama negra se va a b7.',
          hacer: [{ flecha: ['b3', 'd5'] }],
        },
        {
          san: 'g5 Be6',
          di: 'El peón de g sigue avanzando. El alfil negro ataca el caballo, pero está bien protegido por el peón y el alfil.',
          hacer: [{ flecha: ['e6', 'd5'] }],
        },
        {
          san: 'Re3 Rec8',
          di: 'La torre blanca pasa a e3 para ayudar. Las negras llevan una torre a la columna c.',
          hacer: [{ flecha: ['e1', 'e3'] }],
        },
        {
          san: 'Qh5 Rc4',
          di: 'La dama blanca se une al ataque por el lado del rey. La torre negra sale a c4.',
          hacer: [{ flecha: ['h5', 'h7'] }],
        },
        {
          san: 'Bxc4 bxc4',
          di: 'El alfil come la torre y el peón negro recoge el alfil. Las blancas ganan una torre por un alfil, y el caballo sigue en d5.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes encontrar casillas débiles e instalar una pieza allí!' },
  ],
};
