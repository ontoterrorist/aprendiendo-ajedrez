// Superaventura 21: Torres unidas.
// Idea: cuando entre mis dos torres no queda ninguna pieza (primero saco caballos, alfiles y dama, y enroco), se protegen entre sí
// y pueden ir juntas a la misma columna.
// Ejemplo real: Nezhmetdinov – Kotkov, 17.º campeonato de la RSFSR, 1957 (blancas ganan, 25 jugadas). Fuente de las jugadas: PGN de Eric,
// "Improve Your Chess Pattern Recognition.pgn" (cabecera: Event "17th RSFSR Ch", 1957, 1-0). Se muestra el fragmento de las jugadas 13 a 25
// (posición tras 12...Ne8). El PGN termina en 25.Re8+: no se afirma cómo acabó, solo que (según Stockfish, prof. 16) tras 25.Re8+ cualquier
// captura negra permite mate en una jugada (...Bxe8 Qf8# o ...Qxe8 Qxf6#).
// Stockfish (prof. 15): 13.Ba3, 14.Rae1, 19.Re8 y 20.Rxf8+ son las mejores jugadas blancas de cada posición.
// Los ejercicios 1 y 2 usan una posición sencilla inventada solo para reconocer la idea; los del desafío son posiciones reales (blancas, sin voltear).
// Las explicaciones de Capi son originales (CC BY 4.0).

const INICIO = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const BLOQUEO = 'r4rk1/pp3ppp/2n2n2/3pp3/3PP3/2N2N2/PPP2PPP/R1B2RK1 w - - 0 1';

export default {
  id: 's21',
  numero: 21,
  titulo: 'Torres unidas',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Torres unidas',
      texto: 'Dos torres que se miran se cuidan entre sí. ¡Aprende a juntarlas!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: INICIO,
      modo: 'suelta',
      pasos: [
        { di: 'Mira mis torres: empiezan solas, cada una en una esquina.', hacer: [{ marcar: ['a1', 'h1'], tipo: 'sol' }] },
        { di: 'Entre ellas hay muchas piezas. Así no se ven ni se pueden proteger.', hacer: [{ marcar: ['b1', 'c1', 'd1', 'e1', 'f1', 'g1'], tipo: 'zona' }] },
        { di: 'Primero saco los caballos, los alfiles y abro paso a la dama.', hacer: [{ limpiar: true }, { mover: ['b1', 'c3'] }, { mover: ['g1', 'f3'] }, { mover: ['e2', 'e4'] }, { mover: ['f1', 'c4'] }, { mover: ['d2', 'd3'] }, { mover: ['c1', 'e3'] }] },
        { di: 'Luego enroco: el rey se esconde y una torre sale de la esquina.', hacer: [{ mover: ['e1', 'g1'] }] },
        { di: 'Muevo la dama. ¡Ahora no hay nada entre mis dos torres!', hacer: [{ mover: ['d1', 'e2'] }, { marcar: 'linea:a1-f1', tipo: 'pista' }] },
        { di: 'Unidas se protegen: si una captura, la otra puede recapturar.', hacer: [{ flecha: ['a1', 'f1'] }, { flecha: ['f1', 'a1'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's21-e1', tipo: 'toca', modo: 'ajedrez', fen: BLOQUEO,
        objetivo: 'toca', acepta: { lista: ['c1', 'a1', 'f1', 'g1'] }, solucion: ['c1'],
        enunciado: 'Tus torres no están unidas. Toca la pieza que está entre ellas.',
        explicacion: 'El alfil de c1 está en medio. Si sale, las torres se verán.',
        pistas: { 'toca-otra': 'Mira la primera fila entre las dos torres. ¿Qué pieza se interpone?' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's21-e2', tipo: 'toca', modo: 'ajedrez',
        fen: 'r1bq1rk1/ppp2pbp/3p1np1/8/8/BPNBRQ2/P1PP1PPP/4R1K1 w - - 2 15',
        objetivo: 'toca', acepta: { lista: ['e1', 'e3', 'f3', 'a3'] }, solucion: ['e1'],
        enunciado: 'Tus torres están en la columna e. Toca la torre que protege a la de e3.',
        explicacion: 'La torre de e1 cuida a la de e3: están una detrás de la otra.',
        pistas: { 'toca-otra': 'Busca la otra torre blanca, la que está detrás en la misma columna.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Las torres de Nezhmetdinov',
      ejercicios: [
        {
          id: 's21-e3', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1bqnrk1/pppp1pbp/6p1/8/8/1PNBRQ2/P1PP1PPP/R1B3K1 w - - 1 13',
          objetivo: 'llega', pieza: 'c1', destino: 'a3', solucion: ['c1a3'],
          enunciado: 'Saca el alfil de c1 a a3 para liberar la torre de a1.',
          explicacion: 'Con el alfil fuera, la torre de a1 ya ve toda la primera fila.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el alfil de c1, en diagonal.',
            'no-cumple-objetivo': 'El alfil puede ir a a3 por la diagonal que sube hacia la izquierda.',
          },
        },
        {
          id: 's21-e4', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1bqnrk1/ppp2pbp/3p2p1/8/8/BPNBRQ2/P1PP1PPP/R5K1 w - - 0 14',
          objetivo: 'llega', pieza: 'a1', destino: 'e1', solucion: ['a1e1'],
          enunciado: 'Une tus torres: lleva la torre de a1 a la columna e.',
          explicacion: 'Rae1: las dos torres quedan en la columna e y se protegen.',
          pistas: {
            'pieza-no-corresponde': 'Usa la torre de la esquina, la de a1.',
            'no-cumple-objetivo': 'La torre de a1 puede ir a e1 por la primera fila, que está libre.',
          },
        },
        {
          id: 's21-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1b2r1k/ppqn2bp/3p2p1/3Q1p2/8/BP1BR2P/P1PP1PP1/4R1K1 w - - 2 19',
          objetivo: 'llega', pieza: 'e3', destino: 'e8', solucion: ['e3e8'],
          enunciado: 'Lleva la torre de e3 a e8. ¡La otra torre la protege!',
          explicacion: 'Si la comen en e8, la torre de e1 recaptura con jaque.',
          pistas: {
            'pieza-no-corresponde': 'Usa la torre que está delante, en e3.',
            'no-cumple-objetivo': 'La columna e está libre. Sube hasta la última fila.',
          },
        },
        {
          id: 's21-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1b1Rr1k/ppq3bp/3p1np1/3Q1p2/8/BP1B3P/P1PP1PP1/4R1K1 w - - 4 20',
          objetivo: 'llega', pieza: 'e8', destino: 'f8', solucion: ['e8f8'],
          enunciado: 'Cambia las torres: come la torre de f8 con jaque.',
          explicacion: 'Rxf8+ da jaque y quita una torre al rey negro.',
          pistas: {
            'pieza-no-corresponde': 'Usa la torre que está en e8.',
            'no-cumple-objetivo': 'Come la torre negra que está justo al lado, en f8.',
          },
        },
      ],
    },
    // Línea: Nezhmetdinov – Kotkov, RSFSR 1957. Jugadas 13 a 25. FEN = posición tras 12...Ne8 (blancas juegan).
    {
      tipo: 'linea',
      id: 's21-linea',
      titulo: 'Torres que trabajan juntas',
      cabecera: 'Nezhmetdinov – Kotkov · Campeonato de la RSFSR, 1957',
      fen: 'r1bqnrk1/pppp1pbp/6p1/8/8/1PNBRQ2/P1PP1PPP/R1B3K1 w - - 1 13',
      lado: 'w',
      intro: 'Una partida de 1957: Rashid Nezhmetdinov jugó con blancas contra Yuri Kotkov y ganó. Vemos las jugadas 13 a 25. Fíjate cómo las torres blancas se juntan en la columna e y se ayudan.',
      pasos: [
        {
          san: 'Ba3 d6',
          di: 'El alfil sale de c1 hacia a3. Ahora la torre de a1 ve toda la primera fila: ya no tiene nada en medio.',
          hacer: [{ flecha: ['c1', 'a3'] }, { marcar: 'linea:a1-e1', tipo: 'pista' }],
        },
        {
          san: 'Rae1 Nf6',
          di: 'La torre de a1 salta a e1, detrás de la otra. Las dos quedan en fila en la columna e y se protegen una a la otra.',
          hacer: [{ marcar: ['e1', 'e3'], tipo: 'sol' }],
        },
        {
          san: 'h3 Nd7',
          di: 'Las blancas dan un pequeño paso de peón con h3. Las negras llevan el caballo a d7.',
        },
        {
          san: 'Nd5 f5',
          di: 'El caballo blanco salta a d5, una casilla muy activa. Las negras empujan el peón a f5, y el motor de análisis ve que ahí las blancas pasan a estar mucho mejor.',
          hacer: [{ marcar: ['d5'], tipo: 'zona' }],
        },
        {
          san: 'Nxc7 Qxc7',
          di: 'El caballo come el peón de c7 y las negras recapturan con la dama. Las blancas dan un caballo por un peón, pero abren camino a su dama.',
        },
        {
          san: 'Qd5+ Kh8',
          di: 'La dama blanca da jaque desde d5, y el rey negro se esconde en h8.',
          hacer: [{ flecha: ['d5', 'g8'] }],
        },
        {
          san: 'Re8 Nf6',
          di: 'La torre llega a e8 sin miedo: la otra torre, en e1, la protege. Si la comen, la de e1 recaptura con jaque.',
          hacer: [{ marcar: ['e8'], tipo: 'sol' }, { marcar: ['e1'], tipo: 'luz' }],
        },
        {
          san: 'Rxf8+ Bxf8',
          di: 'Las blancas cambian torres: la de e8 come en f8 con jaque y el alfil negro recaptura.',
        },
        {
          san: 'Bb2 Bg7',
          di: 'El alfil blanco pasa a b2 y mira hacia el caballo de f6 por la gran diagonal. El alfil negro se coloca en g7.',
          hacer: [{ flecha: ['b2', 'f6'] }],
        },
        {
          san: 'Bc4 Bd7',
          di: 'El otro alfil sale a c4 y apunta hacia g8. Las negras mueven el alfil a d7.',
          hacer: [{ marcar: 'linea:c4-g8', tipo: 'pista' }],
        },
        {
          san: 'Bxf6 Bxf6',
          di: 'Se cambia el alfil blanco por el caballo de f6.',
        },
        {
          san: 'Qf7 Qd8',
          di: 'La dama blanca entra a f7, muy cerca del rey negro. Las negras llevan su dama a d8.',
        },
        {
          san: 'Re8+',
          di: 'La torre da jaque en e8. Según el motor, si las negras la comen, las blancas dan mate en la jugada siguiente. El PGN termina aquí.',
          hacer: [{ flecha: ['e1', 'e8'] }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes unir las torres para que trabajen en equipo!' },
  ],
};
