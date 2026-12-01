// Superaventura 1: Controla el centro.
// Idea: las casillas d4, e4, d5 y e5 son el centro. Peones y piezas que las vigilan dan libertad a todo el ejército.
// Línea final: Al Hadarani – Carlsen, Dubái, 2004. Las jugadas salen del PGN del curso "Chess Principles Reloaded - Center"
// (A. Toth, Chessable 2020; capítulo "Seize the Center"), fragmento de la jugada 7 a la 18. Es la única copia en la colección:
// la base general solo trae otra partida con esos apellidos. Carlsen lleva las negras (lado 'b').
// Los ejercicios 5 a 8 salen de esa partida con los colores cambiados (el niño siempre mueve blancas); se comprobaron con Stockfish.
// Las explicaciones de Capi son originales (CC BY 4.0).

const CENTRO_PEONES = '4k3/8/8/8/3PP3/2N2N2/8/4K3 w - - 0 1';
const CABALLOS = '4k3/8/8/8/4N3/8/8/N3K3 w - - 0 1';
const INICIO = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

export default {
  id: 's01',
  numero: 1,
  titulo: 'Controla el centro',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Controla el centro',
      texto: 'Quien manda en el centro del tablero mueve sus piezas con libertad.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: CENTRO_PEONES,
      modo: 'suelta',
      pasos: [
        { di: 'Estas cuatro casillas son el centro: d4, e4, d5 y e5.', hacer: [{ marcar: ['d4', 'e4', 'd5', 'e5'], tipo: 'zona' }] },
        { di: 'Mis peones de d4 y e4 ocupan el centro y vigilan e5 y d5.', hacer: [{ limpiar: true }, { flecha: ['d4', 'e5'] }, { flecha: ['e4', 'd5'] }] },
        { di: 'Los caballos ayudan: el de f3 vigila e5 y el de c3 vigila d5.', hacer: [{ limpiar: true }, { flecha: ['f3', 'e5'] }, { flecha: ['c3', 'd5'] }] },
        { di: 'Así el rival no puede meter sus piezas en el centro.', hacer: [{ limpiar: true }, { marcar: ['d5', 'e5'], tipo: 'x' }] },
      ],
    },
    {
      tipo: 'explicacion',
      fen: CABALLOS,
      modo: 'suelta',
      pasos: [
        { di: 'Este caballo está en la esquina. Solo tiene dos saltos.', hacer: [{ marcar: ['a1'], tipo: 'sol' }, { flecha: ['a1', 'b3'] }, { flecha: ['a1', 'c2'] }] },
        {
          di: 'Este está en e4, en el centro. ¡Tiene ocho saltos!',
          hacer: [
            { limpiar: true }, { marcar: ['e4'], tipo: 'sol' },
            { flecha: ['e4', 'c3'] }, { flecha: ['e4', 'c5'] }, { flecha: ['e4', 'd2'] }, { flecha: ['e4', 'd6'] },
            { flecha: ['e4', 'f2'] }, { flecha: ['e4', 'f6'] }, { flecha: ['e4', 'g3'] }, { flecha: ['e4', 'g5'] },
          ],
        },
        { di: 'Por eso el centro es tan bueno: tus piezas llegan a todas partes.', hacer: [{ limpiar: true }, { marcar: ['d4', 'e4', 'd5', 'e5'], tipo: 'zona' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's01-e1', tipo: 'toca', modo: 'ajedrez', fen: INICIO,
        objetivo: 'toca', acepta: { lista: ['d4', 'e4', 'd5', 'e5'] }, solucion: ['e4'],
        enunciado: 'Toca una de las cuatro casillas del centro.',
        explicacion: 'El centro son d4, e4, d5 y e5: las cuatro casillas del medio.',
        pistas: { 'toca-otra': 'El centro está en el medio del tablero, entre las columnas d y e.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's01-e2', tipo: 'mueve', modo: 'ajedrez', fen: INICIO,
        objetivo: 'llega', pieza: 'e2', destino: 'e4', solucion: ['e2e4'],
        enunciado: 'Mete tu peón de rey en el centro: llévalo a e4.',
        explicacion: 'El peón de e4 vigila d5 y f5 y abre camino al alfil y a la dama.',
        pistas: {
          'pieza-no-corresponde': 'Usa el peón que está delante de tu rey.',
          'no-cumple-objetivo': 'El peón avanza dos pasos hasta e4, en el centro.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's01-e3', tipo: 'toca', modo: 'ajedrez', fen: '4k3/8/8/8/4P3/2N5/PP3PPP/4K3 w - - 0 1',
        objetivo: 'toca', acepta: { lista: ['c3', 'e4'] }, solucion: ['c3'],
        enunciado: 'Toca una pieza blanca que vigila la casilla d5.',
        explicacion: 'El caballo de c3 y el peón de e4 vigilan d5 a la vez.',
        pistas: { 'toca-otra': 'El caballo salta en L. El peón ataca en diagonal, un paso adelante.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's01-e4', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p3/4P3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq - 4 4',
        objetivo: 'llega', pieza: 'd2', destino: 'd4', solucion: ['d2d4'],
        enunciado: 'Pon el segundo peón en el centro: juega d4.',
        explicacion: 'Con peones en d4 y e4 vigilas e5 y d5 y el centro es tuyo.',
        pistas: { 'no-cumple-objetivo': 'Es el peón de dama. Avanza dos pasos hasta d4.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Como Carlsen',
      ejercicios: [
        {
          id: 's01-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: 'rnbqr1k1/pp3ppp/2p2n2/3pp3/1bP5/2N2NP1/PP1PPPBP/R1BQ1RK1 w - - 0 7',
          objetivo: 'llega', pieza: 'd2', destino: 'd4', solucion: ['d2d4'],
          enunciado: 'Colores cambiados: el rival puso peones en el centro. ¡Responde con otro peón en d4!',
          explicacion: 'Carlsen no se queda atrás: pelea el centro al instante.',
          pistas: { 'no-cumple-objetivo': 'Un peón tuyo avanza dos pasos hasta el centro, a d4.' },
        },
        {
          id: 's01-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: 'rnbqr1k1/pp3ppp/5n2/2p5/1bPp4/2NQ1NP1/PP2PPBP/R1B2RK1 w - - 0 10',
          objetivo: 'llega', pieza: 'c3', destino: 'd5', solucion: ['c3d5'],
          enunciado: 'Colores cambiados: salta con el caballo a una casilla central, a d5.',
          explicacion: 'En d5 el caballo está en pleno centro y mira muchas casillas.',
          pistas: { 'pieza-no-corresponde': 'Usa el caballo de c3. Salta en L.', 'no-cumple-objetivo': 'Busca la casilla central a la que llega el caballo.' },
        },
        {
          id: 's01-e7', tipo: 'mueve', modo: 'ajedrez',
          fen: 'rnbqrbk1/1p3pp1/7p/p2P4/3Q4/5NP1/1B2PPBP/R4RK1 w - - 2 17',
          objetivo: 'llega', pieza: 'e2', destino: 'e4', solucion: ['e2e4'],
          enunciado: 'Colores cambiados: tu dama ya está en el centro. Ayúdala con el peón de e2.',
          explicacion: 'Con peón en e4 y dama en d4, el centro es todo tuyo.',
          pistas: { 'no-cumple-objetivo': 'El peón de e2 avanza dos pasos hasta e4.' },
        },
        {
          id: 's01-e8', tipo: 'mueve', modo: 'ajedrez',
          fen: 'rnbqrbk1/5pp1/7p/pp1P4/3QP3/5NP1/1B3PBP/R4RK1 w - - 0 18',
          objetivo: 'llega', pieza: 'e4', destino: 'e5', solucion: ['e4e5'],
          enunciado: 'Colores cambiados: tu peón de e4 puede avanzar y ganar más espacio.',
          explicacion: 'e5 gana espacio y estorba a las piezas rivales.',
          pistas: { 'no-cumple-objetivo': 'El peón de e4 da un paso hacia adelante.' },
        },
      ],
    },
    // Línea real: Al Hadarani – Carlsen, Dubái 2004 (jugadas 7 a 18). Fuente: PGN del curso de Toth (ver cabecera del archivo).
    {
      tipo: 'linea',
      id: 's01-linea',
      titulo: 'Carlsen pelea por el centro',
      cabecera: 'Al Hadarani – Carlsen · Dubái, 2004',
      fen: 'r1bq1rk1/pp1pppbp/2n2np1/1Bp5/4P3/2P2N2/PP1P1PPP/RNBQR1K1 w - - 1 7',
      lado: 'b',
      intro: 'Una partida real jugada en Dubái en 2004: Hatim Al Hadarani con blancas contra Magnus Carlsen, que ganó. Tú llevas las negras. Mira cómo contesta a cada jugada blanca con una jugada en el centro. Vemos 12 jugadas.',
      pasos: [
        {
          san: 'd4 d5',
          di: 'Las blancas ponen otro peón en el centro. Carlsen contesta d5 enseguida: su peón ataca el peón blanco de e4.',
          hacer: [{ flecha: ['d5', 'e4'] }, { marcar: ['d4', 'e4'], tipo: 'zona' }],
        },
        {
          san: 'exd5 Qxd5',
          di: 'Se cambian peones y la dama negra se planta en d5, en pleno centro.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'c4 Qd6',
          di: 'El peón de c4 ataca la dama. Ella se aparta a d6, pero sigue cerca del centro.',
          hacer: [{ flecha: ['c4', 'd5'] }],
        },
        {
          san: 'd5 Nd4',
          di: 'Las blancas empujan d5 para ganar espacio. Carlsen salta con el caballo a d4, otra casilla central, y ningún peón blanco la vigila.',
          hacer: [{ marcar: ['d4'], tipo: 'sol' }],
        },
        {
          san: 'Nxd4 cxd4',
          di: 'Se cambian los caballos. Carlsen recoge con el peón de c: ahora tiene un peón en d4, bien adelantado.',
          hacer: [{ marcar: ['d4'], tipo: 'zona' }],
        },
        {
          san: 'h3 a6',
          di: 'h3 no toca el centro. Carlsen aprovecha para preparar b5 con a6.',
          hacer: [{ flecha: ['a6', 'b5'] }],
        },
        {
          san: 'Ba4 b5',
          di: 'El alfil se aparta, pero b5 ataca el alfil y también el peón de c4. Carlsen golpea el centro blanco desde un lado.',
          hacer: [{ flecha: ['b5', 'a4'] }, { flecha: ['b5', 'c4'] }],
        },
        {
          san: 'cxb5 axb5',
          di: 'Se cambian peones. El peón de b5 sigue atacando al alfil.',
          hacer: [{ flecha: ['b5', 'a4'] }],
        },
        {
          san: 'Bxb5 Qxd5',
          di: 'El alfil come en b5, y la dama negra come en d5: vuelve al centro.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'a4 Bb7',
          di: 'El alfil negro sale a b7, apunta hacia el centro y apoya a la dama de d5.',
          hacer: [{ flecha: ['b7', 'd5'] }],
        },
        {
          san: 'Bf1 e5',
          di: 'Las blancas retroceden con el alfil. Carlsen avanza e5: peones en d4 y e5 y la dama en d5. ¡Mucho centro!',
          hacer: [{ marcar: ['d4', 'e5', 'd5'], tipo: 'zona' }],
        },
        {
          san: 'b4 e4',
          di: 'Las blancas atacan por la columna b, pero Carlsen sigue ganando espacio: e4 ataca el caballo de f3.',
          hacer: [{ flecha: ['e4', 'f3'] }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes pelear por el centro, como Carlsen!' },
  ],
};
