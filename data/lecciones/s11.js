// Superaventura 11: El peón retrasado.
// Idea: un peón que quedó atrás de sus vecinos, no tiene peón que lo cuide y no puede avanzar sin que se lo coman.
// La casilla de delante es un puesto para las piezas del rival, y la columna (semiabierta) deja atacarlo con torres.
// Partida real: Geller – Najdorf, Torneo de Candidatos, Zúrich, 22.09.1953 (1-0, 57 jugadas). Peón retrasado negro en d6.
// Fuente de las jugadas: PGN "1953 Candidates Tournament - Zuerich.pgn" (carpeta World Championships Matches 1896 to 2012 de Eric).
// El fragmento (jugadas 25 a 34) parte de la posición tras 24...Bd8; todas las jugadas se contrastaron con Stockfish (son las mejores o casi).
// Los ejercicios e6, e7 y e8 salen de posiciones de esa partida; los demás son posiciones sencillas para ver la idea.
// Las explicaciones de Capi son originales (CC BY 4.0).

const RETRASADO = '6k1/pp3ppp/3p4/4p3/4P3/2N5/PPP2PPP/3R2K1 w - - 0 1';

export default {
  id: 's11',
  numero: 11,
  titulo: 'El peón retrasado',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'El peón retrasado',
      texto: 'Un peón que se quedó atrás y no puede avanzar. ¡Aprende a aprovecharlo!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: RETRASADO,
      modo: 'suelta',
      pasos: [
        { di: 'Mira el peón negro de d6. Quedó atrás y no tiene peón en c7 ni en e7 que lo cuide.', hacer: [{ marcar: ['d6'], tipo: 'objetivo' }, { marcar: ['c7', 'e7'], tipo: 'x' }] },
        { di: 'Y no puede avanzar: si juega d5, mi peón de e4 se lo come.', hacer: [{ limpiar: true }, { mover: ['d6', 'd5'] }, { flecha: ['e4', 'd5'] }] },
        { di: 'Como no tengo peón en d, la columna es semiabierta: mi torre la ve entera.', hacer: [{ reiniciar: true }, { marcar: 'linea:d1-d6', tipo: 'pista' }, { marcar: ['d6'], tipo: 'objetivo' }] },
        { di: 'Ahora fíjate en d5, la casilla de delante: ningún peón negro la puede atacar.', hacer: [{ limpiar: true }, { marcar: ['d5'], tipo: 'zona' }, { marcar: ['c6', 'e6'], tipo: 'x' }] },
        { di: 'Es un puesto para mis piezas: mi caballo llega y nadie lo echa.', hacer: [{ limpiar: true }, { mover: ['c3', 'd5'] }, { marcar: ['d5'], tipo: 'sol' }] },
        { di: 'Un peón retrasado es una debilidad, y la casilla de delante es un puesto para el rival.', hacer: [{ limpiar: true }, { marcar: ['d6'], tipo: 'objetivo' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's11-e1', tipo: 'toca', modo: 'ajedrez', fen: RETRASADO,
        objetivo: 'toca', acepta: { lista: ['d6'] }, solucion: ['d6'],
        enunciado: 'Toca el peón negro que está retrasado.',
        explicacion: 'El peón de d6 no tiene peones que lo cuiden y no puede avanzar.',
        pistas: { 'toca-otra': 'Busca el peón que quedó atrás de sus vecinos, en la columna d.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's11-e2', tipo: 'toca', modo: 'ajedrez', fen: RETRASADO,
        objetivo: 'toca', acepta: { lista: ['d5'] }, solucion: ['d5'],
        enunciado: 'Toca la casilla de delante del peón retrasado. Es un puesto para ti.',
        explicacion: 'Es d5: ningún peón negro la puede atacar.',
        pistas: { 'toca-otra': 'Es la casilla justo delante del peón de d6.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's11-e3', tipo: 'mueve', modo: 'ajedrez', fen: RETRASADO,
        objetivo: 'llega', pieza: 'c3', destino: 'd5', solucion: ['c3d5'],
        enunciado: 'Instala tu caballo en el puesto de d5.',
        explicacion: 'Desde d5 el caballo es fuerte y ningún peón negro lo echa.',
        pistas: {
          'pieza-no-corresponde': 'Usa el caballo de c3.',
          'no-cumple-objetivo': 'El puesto es la casilla de delante del peón retrasado: d5.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's11-e4', tipo: 'mueve', modo: 'ajedrez',
        fen: '6k1/pp3ppp/3p4/4p3/4P3/2N5/PPP2PPP/R5K1 w - - 0 1',
        objetivo: 'llega', pieza: 'a1', destino: 'd1', solucion: ['a1d1'],
        enunciado: 'Pon la torre en la columna semiabierta y ataca el peón retrasado.',
        explicacion: 'Desde d1 la torre ataca el peón de d6, que no tiene peones amigos.',
        pistas: {
          'pieza-no-corresponde': 'Mueve la torre de a1.',
          'no-cumple-objetivo': 'Lleva la torre a la columna d, la del peón retrasado.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's11-e5', tipo: 'toca', modo: 'ajedrez',
        fen: '6k1/pp3ppp/8/2p5/4P3/3P4/PP3PPP/6K1 w - - 0 1',
        objetivo: 'toca', acepta: { lista: ['d3'] }, solucion: ['d3'],
        enunciado: '¡Ojo! A veces el peón retrasado es tuyo. Toca tu peón retrasado.',
        explicacion: 'El peón de d3 no puede avanzar: el peón de c5 se lo comería en d4.',
        pistas: { 'toca-otra': 'Busca un peón blanco que quedó atrás de sus vecinos.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Con la partida de Geller',
      ejercicios: [
        {
          id: 's11-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: '2rb2k1/r4pp1/p1qp1n2/4pP2/R1N1P2p/2N4P/RPP1Q1PK/8 w - - 14 27',
          objetivo: 'llega', pieza: 'c4', destino: 'e3', solucion: ['c4e3'],
          enunciado: 'Lleva el caballo de c4 a e3: desde ahí vigila d5.',
          explicacion: 'Desde e3 el caballo apunta a d5, el puesto de delante del peón retrasado.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el caballo de c4.',
            'no-cumple-objetivo': 'Un salto de caballo lleva a e3, y desde allí se ve d5.',
          },
        },
        {
          id: 's11-e7', tipo: 'mueve', modo: 'ajedrez',
          fen: '2q3k1/r4pp1/1b1p1n2/p3pP2/4P2p/1PN1N2P/R1P1Q1PK/8 w - - 0 31',
          objetivo: 'llega', pieza: 'e3', destino: 'd5', solucion: ['e3d5'],
          enunciado: 'Instala el caballo de e3 en el puesto de d5.',
          explicacion: 'Si lo cambian, tu otro caballo se sienta en d5.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el caballo de e3.',
            'no-cumple-objetivo': 'El puesto es d5, delante del peón retrasado.',
          },
        },
        {
          id: 's11-e8', tipo: 'toca', modo: 'ajedrez',
          fen: '6k1/r4pp1/1b1p4/p1qNpP2/4P2p/1P5P/R1P1Q1PK/8 w - - 1 33',
          objetivo: 'toca', acepta: { lista: ['d6'] }, solucion: ['d6'],
          enunciado: 'Partida real. Toca el peón retrasado de las negras.',
          explicacion: 'El peón de d6 sigue débil, y tu caballo de d5 manda.',
          pistas: { 'toca-otra': 'Busca el peón negro en la columna d.' },
        },
      ],
    },
    // Línea final: Geller – Najdorf, Zúrich 1953 (jugadas 25 a 34 de 57).
    {
      tipo: 'linea',
      id: 's11-linea',
      titulo: 'Un caballo en d5',
      cabecera: 'Geller – Najdorf · Torneo de Candidatos, Zúrich, 1953',
      fen: 'r2b2k1/r4pp1/pq1p1n2/4pP2/R3P2p/1NN4P/RPP1Q1PK/8 w - - 10 25',
      lado: 'w',
      intro: 'Geller (blancas) jugó con Najdorf en el Torneo de Candidatos de Zúrich, en 1953. Mira el peón negro de d6: es un peón retrasado. Fíjate cómo los caballos blancos van hacia d5, el puesto de delante. Geller ganó.',
      pasos: [
        {
          san: 'Na5 Rc8',
          di: 'El caballo de b3 salta a a5 para ir luego a c4. Las negras ponen la torre en c8.',
          hacer: [{ flecha: ['a5', 'c4'] }],
        },
        {
          san: 'Nc4 Qc6',
          di: 'Nc4 ataca a la dama de b6, que se va a c6. Ese caballo también mira al peón retrasado de d6.',
          hacer: [{ flecha: ['c4', 'd6'] }, { marcar: ['d6'], tipo: 'objetivo' }],
        },
        {
          san: 'Ne3 a5',
          di: 'El caballo se va a e3 y desde ahí vigila d5, el puesto de delante del peón retrasado.',
          hacer: [{ flecha: ['e3', 'd5'] }, { marcar: ['d5'], tipo: 'zona' }],
        },
        {
          san: 'Rc4 Qa6',
          di: 'La torre sube a c4 para pelear por la columna c. La dama negra la ataca desde a6.',
          hacer: [{ flecha: ['a6', 'c4'] }],
        },
        {
          san: 'b3 Bb6',
          di: 'El peón de b3 protege a la torre. El alfil negro se pone en b6 y ataca al caballo de e3.',
          hacer: [{ flecha: ['b6', 'e3'] }],
        },
        {
          san: 'Rxc8+ Qxc8',
          di: 'Se cambian las torres en c8. Quedan los caballos blancos listos para saltar al puesto.',
        },
        {
          san: 'Ned5 Nxd5',
          di: '¡El caballo llega a d5! Desde ahí ataca al caballo de f6 y al alfil de b6. Las negras cambian caballos.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }, { flecha: ['d5', 'b6'] }, { flecha: ['d5', 'f6'] }],
        },
        {
          san: 'Nxd5 Qc5',
          di: 'El otro caballo recaptura y se sienta en d5. Ningún peón negro lo puede echar. La dama negra sale a c5.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'Ra1 Qf2',
          di: 'La torre se pone en a1 y presiona el peón de a5. Las negras ofrecen cambiar damas con Qf2.',
          hacer: [{ flecha: ['a1', 'a5'] }],
        },
        {
          san: 'Qxf2 Bxf2',
          di: 'Se cambian las damas. El caballo de d5 sigue fuerte y el peón de d6 sigue débil. Geller ganó la partida más tarde.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }, { marcar: ['d6'], tipo: 'objetivo' }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes qué es un peón retrasado y cómo aprovechar la casilla de delante!' },
  ],
};
