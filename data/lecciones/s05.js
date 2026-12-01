// Superaventura 5: Piezas activas.
// Idea: una pieza activa mira muchas casillas y el centro; una pasiva está encerrada o en el borde. Mejora siempre tu peor pieza.
// Línea final: Gelfand – Svidler, 6th Zurich Chess Challenge (partidas relámpago), Zúrich 2017. Las jugadas salen del PGN del curso
// "The Method of Quick Development" (E. Atalik, Chessable 2021; capítulo 4), fragmento de la jugada 13 a la 25.
// El fichero del curso no trae fecha completa ni resultado, así que no se afirma el resultado. Lleva el color de quien enseña la idea:
// las blancas. Comprobado con Stockfish: 13.Bf3, 16.a4, 19.Bxd5 y 22.Bf4 son las mejores jugadas (22.Bf4 con +3.1); 15.Nc5 queda a 0,01 de la mejor.
// Las blancas ya estaban mejor (+1.2) antes de 13...Nd8; no se afirma que Nd8 sea "el" error, solo que es una pieza pasiva.
// Las explicaciones de Capi son originales (CC BY 4.0).

const PASIVA = '4k3/pppp1ppp/8/8/4B3/8/PPPP1PPP/2B1K3 w - - 0 1';

export default {
  id: 's05',
  numero: 5,
  titulo: 'Piezas activas',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Piezas activas',
      texto: 'Una pieza activa trabaja. Una pasiva mira desde el banco. ¡Pon a todas a jugar!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: PASIVA,
      modo: 'suelta',
      pasos: [
        { di: 'Mira mi alfil de e4. Está en pleno centro.', hacer: [{ marcar: ['e4'], tipo: 'sol' }] },
        { di: 'Desde allí vigila muchas casillas. ¡Es una pieza activa!', hacer: [{ flecha: ['e4', 'b7'] }, { flecha: ['e4', 'h7'] }, { flecha: ['e4', 'h1'] }, { flecha: ['e4', 'b1'] }] },
        { di: 'Mi alfil de c1 está encerrado por sus propios peones. Es pasivo.', hacer: [{ limpiar: true }, { marcar: ['c1'], tipo: 'x' }, { marcar: ['b2', 'd2'], tipo: 'pista' }] },
        { di: 'Regla de oro: busca tu peor pieza y ponla a trabajar.', hacer: [{ limpiar: true }, { marcar: ['c1'], tipo: 'objetivo' }] },
        { di: 'Con d3 le abro camino. Ahora mira hasta h6.', hacer: [{ limpiar: true }, { mover: ['d2', 'd3'] }, { flecha: ['c1', 'h6'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's05-e1', tipo: 'toca', modo: 'ajedrez', fen: PASIVA,
        objetivo: 'toca', acepta: { lista: ['c1'] }, solucion: ['c1'],
        enunciado: 'Toca la pieza blanca que está pasiva: no se puede mover.',
        explicacion: 'El alfil de c1 está encerrado por los peones de b2 y d2.',
        pistas: { 'toca-otra': 'Busca el alfil que tiene peones propios pegados en sus dos diagonales.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's05-e2', tipo: 'mueve', modo: 'ajedrez', fen: PASIVA,
        objetivo: 'llega', pieza: 'd2', destino: 'd3', solucion: ['d2d3'],
        enunciado: 'Libera tu alfil encerrado: avanza un paso el peón de d2.',
        explicacion: 'Con d3 el alfil de c1 ya tiene camino y se vuelve activo.',
        pistas: { 'pieza-no-corresponde': 'Usa el peón que está delante de la dama, el de d2.', 'no-cumple-objetivo': 'El peón de d2 avanza solo un paso, hasta d3.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's05-e3', tipo: 'toca', modo: 'ajedrez', fen: '4k3/8/8/3N4/8/8/N7/4K3 w - - 0 1',
        objetivo: 'toca', acepta: { lista: ['d5'] }, solucion: ['d5'],
        enunciado: 'Toca el caballo activo, el que está mejor colocado.',
        explicacion: 'El caballo de d5 tiene ocho saltos. El de a2, en el borde, tiene tres.',
        pistas: { 'toca-otra': 'Busca el caballo que está en el centro del tablero.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's05-e4', tipo: 'mueve', modo: 'ajedrez', fen: '4k3/pppp1ppp/8/8/8/N7/PPPP1PPP/4K3 w - - 0 1',
        objetivo: 'llega', pieza: 'a3', destino: 'c4', solucion: ['a3c4'],
        enunciado: 'Tu caballo está en el borde. Mejóralo: llévalo a c4.',
        explicacion: 'Desde c4 el caballo mira hacia el centro y tiene más saltos.',
        pistas: { 'pieza-no-corresponde': 'Usa el caballo de a3. Salta en L.', 'no-cumple-objetivo': 'Busca la casilla c4, más cerca del centro.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Pon a trabajar tus piezas',
      ejercicios: [
        {
          id: 's05-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r4rk1/1bp1ppbp/p1nq1np1/1p2N3/3P4/2P5/PP1NBPPP/R1BQR1K1 w - - 2 13',
          objetivo: 'llega', pieza: 'e2', destino: 'f3', solucion: ['e2f3'],
          enunciado: 'Activa tu alfil: ponlo en f3, en la diagonal larga.',
          explicacion: 'Desde f3 el alfil apunta al caballo de c6 y al alfil de b7.',
          pistas: { 'pieza-no-corresponde': 'Usa el alfil de e2. Va en diagonal.', 'no-cumple-objetivo': 'Busca la casilla f3, que mira hacia la esquina contraria.' },
        },
        {
          id: 's05-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r2n1rk1/2p1ppbp/p2q1np1/1p1bN3/3P4/1NP2B2/PP3PPP/R1BQR1K1 w - - 6 15',
          objetivo: 'llega', pieza: 'b3', destino: 'c5', solucion: ['b3c5'],
          enunciado: 'Salta con el caballo de b3 a una casilla muy activa: c5.',
          explicacion: 'En c5 lo protege tu peón de d4 y ningún peón negro lo ataca.',
          pistas: { 'pieza-no-corresponde': 'Usa el caballo de b3. Salta en L.', 'no-cumple-objetivo': 'Busca la casilla c5, delante de las piezas negras.' },
        },
        {
          id: 's05-e7', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r2n1rk1/4ppbp/p1pq1np1/1pNbN3/3P4/2P2B2/PP3PPP/R1BQR1K1 w - - 0 16',
          objetivo: 'llega', pieza: 'a2', destino: 'a4', solucion: ['a2a4'],
          enunciado: 'Ataca el peón de b5 y abre camino a tu torre: ¡a4!',
          explicacion: 'a4 ataca b5 y prepara la columna a para tu torre.',
          pistas: { 'pieza-no-corresponde': 'Usa el peón de a2.', 'no-cumple-objetivo': 'El peón de a2 avanza dos pasos hasta a4.' },
        },
        {
          id: 's05-e8', tipo: 'mueve', modo: 'ajedrez',
          fen: '2r2rk1/2q1ppbp/p1n3p1/1pPB4/8/2P2Q2/1P3PPP/R1B1R1K1 w - - 1 22',
          objetivo: 'llega', pieza: 'c1', destino: 'f4', solucion: ['c1f4'],
          enunciado: 'Saca tu último alfil y ataca la dama negra.',
          explicacion: 'Bf4 activa el último alfil y ataca la dama de c7.',
          pistas: { 'pieza-no-corresponde': 'Usa el alfil de c1. Va en diagonal.', 'no-cumple-objetivo': 'Busca la casilla f4, desde donde ves la dama.' },
        },
      ],
    },
    // Línea real: Gelfand – Svidler, Zúrich 2017 (jugadas 13 a 25). Fuente: PGN del curso de Atalik (ver cabecera del archivo).
    {
      tipo: 'linea',
      id: 's05-linea',
      titulo: 'Un caballo en el banco',
      cabecera: 'Gelfand – Svidler · Zurich Chess Challenge (partidas relámpago), 2017',
      fen: 'r4rk1/1bp1ppbp/p1nq1np1/1p2N3/3P4/2P5/PP1NBPPP/R1BQR1K1 w - - 2 13',
      lado: 'w',
      intro: 'Una partida real de 2017: Boris Gelfand con blancas contra Peter Svidler, en partidas relámpago de Zúrich. Un caballo negro retrocede a d8 y se queda sin jugar, mientras las blancas ponen sus piezas en casillas activas. Vemos 13 jugadas desde la 13.',
      pasos: [
        {
          san: 'Bf3 Nd8',
          di: 'El alfil blanco se pone en f3 y mira al caballo de c6, con el alfil de b7 detrás. El caballo negro retrocede a d8, lejos del juego.',
          hacer: [{ marcar: 'linea:f3-b7', tipo: 'pista' }, { marcar: ['d8'], tipo: 'x' }],
        },
        {
          san: 'Nb3 Bd5',
          di: 'El caballo de d2 va a b3, rumbo a c5. El alfil negro se pone en d5 para cambiar alfiles.',
          hacer: [{ flecha: ['b3', 'c5'] }],
        },
        {
          san: 'Nc5 c6',
          di: 'El caballo salta a c5: lo protege el peón de d4 y ningún peón negro lo ataca. Las negras refuerzan d5 con c6.',
          hacer: [{ marcar: ['c5'], tipo: 'sol' }],
        },
        {
          san: 'a4 Qc7',
          di: 'a4 ataca el peón de b5. La dama negra se va a c7.',
          hacer: [{ flecha: ['a4', 'b5'] }],
        },
        {
          san: 'axb5 cxb5',
          di: 'Se cambian peones y se abre la columna a: la torre blanca mira el peón de a6.',
          hacer: [{ marcar: 'linea:a1-a6', tipo: 'pista' }],
        },
        {
          san: 'Ned7 Nxd7',
          di: 'El otro caballo salta a d7 y ataca la torre y el caballo de f6. Las negras lo capturan con ese caballo, que defendía el alfil de d5.',
          hacer: [{ flecha: ['e5', 'd7'] }, { marcar: ['d5'], tipo: 'x' }],
        },
        {
          san: 'Bxd5 Nc6',
          di: 'El alfil blanco come el alfil negro, que se quedó sin defensa. El caballo de d8 por fin sale a c6, pero las blancas ya tienen mucha ventaja.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }, { flecha: ['d8', 'c6'] }],
        },
        {
          san: 'Qf3 Nxc5',
          di: 'La dama blanca protege el alfil de d5. Las negras cambian caballos en c5.',
          hacer: [{ flecha: ['f3', 'd5'] }],
        },
        {
          san: 'dxc5 Rac8',
          di: 'El peón recoge en c5. Las negras llevan una torre a la columna c.',
          hacer: [{ marcar: ['c5'], tipo: 'zona' }],
        },
        {
          san: 'Bf4 Qb7',
          di: 'El último alfil blanco sale a f4 y ataca la dama de c7. La dama negra se va a b7.',
          hacer: [{ flecha: ['f4', 'c7'] }],
        },
        {
          san: 'Bxc6 Qxc6',
          di: 'El alfil blanco cambia por el caballo de c6.',
          hacer: [{ marcar: ['c6'], tipo: 'zona' }],
        },
        {
          san: 'Qxc6 Rxc6',
          di: 'Se cambian las damas.',
          hacer: [{ marcar: ['c6'], tipo: 'zona' }],
        },
        {
          san: 'Rxe7 Rd8',
          di: 'La torre blanca gana el peón de e7. Las blancas tienen todas las piezas activas y un peón más.',
          hacer: [{ marcar: ['e7'], tipo: 'sol' }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes poner a trabajar a todas tus piezas!' },
  ],
};
