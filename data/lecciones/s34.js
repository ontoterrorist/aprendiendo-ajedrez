// Superaventura 34: Frena su ruptura (ver el avance de peón que prepara el rival y prevenirlo o dejarlo sin efecto).
// Partida elegida: Karpov – Illescas, Lanzarote 2003 (1-0, Grünfeld con g3). Las negras tienen todas sus piezas activas y quieren
// romper con ...e5. Karpov juega 15.Bd2, una jugada tranquila que, según McDonald, quita las ganas de ...e5 (sería incómoda);
// las negras buscan otro plan (...h5 y ...g5), se debilitan, y cuando por fin juegan ...e5 ya es tarde. Se ven las jugadas 15 a 25 (11 jugadas).
// Fuente de las jugadas y del comentario: PGN de la carpeta de Eric, "Chess Secrets - The Giants of Strategy"
// (McDonald, Everyman 2007), partida 101. Es la misma partida que aparece en otros libros del índice.
// Comprobado con Stockfish (prof. 16): Bd2 es la primera opción en la posición inicial (+0,10). Si tras 15.Bd2 las negras juegan ...e5,
// las blancas mejoran con d5 (+0,5): ventaja pequeña, por eso se dice solo "incómoda", como dice el libro, y no "imposible".
// Primera opción del motor: Bd2, dxe5, Nd4, Qd2, Qd1, Nxe5 y Qxh5. Rac1 no lo es (Nc5 era mejor), y Be1 no estaba entre las tres mejores
// (era mejor Rac1): por eso no se piden como ejercicio.
// Las blancas son las de Karpov y el ganador: lado 'w'. Los ejercicios son posiciones reales con las blancas al mover.
// Las explicaciones de Capi son originales (CC BY 4.0).

// Posición tras 14...Rfd8, con 15.Bd2 por jugar (inicio de la línea).
const INICIO = '2rr2k1/pp2ppbp/1qn2np1/5b2/3P4/NN2P1P1/P3QPBP/R1BR2K1 w - - 3 15';

export default {
  id: 's34',
  numero: 34,
  titulo: 'Frena su ruptura',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Frena su ruptura',
      texto: 'Antes de que tu rival avance su peón, ¡descubre su plan y frénalo!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: INICIO,
      modo: 'suelta',
      pasos: [
        { di: 'Las negras tienen todas sus piezas activas. Les falta algo: un avance de peón para abrir el juego.', hacer: [{ limpiar: true }] },
        { di: 'Ese avance es el peón de e7 a e5. Se llama ruptura: rompe la fila de peones y abre líneas.', hacer: [{ flecha: ['e7', 'e5'] }, { marcar: ['e5'], tipo: 'objetivo' }] },
        { di: 'Un buen jugador no espera a que el peón avance. Se pregunta: ¿qué quiere hacer mi rival?', hacer: [{ limpiar: true }, { marcar: ['e7'], tipo: 'x' }] },
        { di: 'Puedes frenarlo con una pieza que vigile esa casilla, o preparar una respuesta que lo deje sin efecto.', hacer: [{ limpiar: true }, { marcar: ['d4', 'e3'], tipo: 'luz' }] },
        { di: 'A veces basta con una jugada tranquila. Si el rival ve que su avance sale mal, cambia de plan.', hacer: [{ limpiar: true }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's34-e1', tipo: 'toca', modo: 'ajedrez', fen: INICIO,
        objetivo: 'toca', acepta: { lista: ['e7'] }, solucion: ['e7'],
        enunciado: 'Toca el peón negro que quiere avanzar para romper el centro.',
        explicacion: 'El peón de e7 quiere pasar a e5. Hay que verlo antes de que ocurra.',
        pistas: { 'toca-otra': 'Es un peón de la columna e. Búscalo en la séptima fila.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's34-e2', tipo: 'toca', modo: 'ajedrez', fen: INICIO,
        objetivo: 'toca', acepta: { lista: ['e5'] }, solucion: ['e5'],
        enunciado: 'Toca la casilla donde el rival quiere poner su peón.',
        explicacion: 'e5 es la casilla de la ruptura. Si la vigilas, el avance se vuelve incómodo.',
        pistas: { 'toca-otra': 'Es la casilla justo al lado de d5, en la quinta fila de la columna e.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's34-e3', tipo: 'mueve', modo: 'ajedrez', fen: INICIO,
        objetivo: 'llega', pieza: 'c1', destino: 'd2', solucion: ['c1d2'],
        enunciado: 'Juega una jugada tranquila con tu alfil de c1 que quita las ganas de ...e5.',
        explicacion: 'Bd2 es tranquila, pero hace incómodo el avance e5. Las negras cambian de plan.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el alfil que está en c1.',
          'no-cumple-objetivo': 'El alfil da un paso en diagonal, a d2.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's34-e4', tipo: 'toca', modo: 'ajedrez',
        fen: '2rr2k1/pp2ppb1/2n2n2/1q3bpp/2NP4/1N2P1P1/P3QPBP/R2RB1K1 w - - 2 18',
        objetivo: 'toca', acepta: { lista: ['g5', 'h5'] }, solucion: ['g5', 'h5'],
        enunciado: 'Las negras se quedaron sin ruptura y avanzaron peones. Toca uno de los peones que se debilitaron.',
        explicacion: 'Los peones de g5 y h5 quedaron sin protección: son objetivos fáciles.',
        pistas: { 'toca-otra': 'Busca peones negros muy avanzados, en la quinta fila, cerca del rey.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's34-e5', tipo: 'mueve', modo: 'ajedrez',
        fen: '2rr2k1/pp3pb1/2n2n2/1q2pbpp/2NP4/1N2P1P1/P3QPBP/2RRB1K1 w - - 0 19',
        objetivo: 'llega', pieza: 'd4', destino: 'e5', solucion: ['d4e5'],
        enunciado: 'Las negras por fin jugaron e5. Come ese peón.',
        explicacion: 'dxe5: ahora las piezas blancas están listas para la lucha.',
        pistas: {
          'pieza-no-corresponde': 'Usa el peón de d4.',
          'no-cumple-objetivo': 'El peón de d4 come en diagonal, en la columna e.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Aprovecha el desorden',
      ejercicios: [
        {
          id: 's34-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: '3r2k1/pp3pb1/5n2/1q2nbpp/2N5/1N2P1P1/P3QPBP/2R1B1K1 w - - 0 21',
          objetivo: 'llega', pieza: 'b3', destino: 'd4', solucion: ['b3d4'],
          enunciado: 'Ataca con un solo caballo la dama y el alfil negros.',
          explicacion: 'Nd4 ataca la dama de b5 y el alfil de f5 a la vez: es un ataque doble.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el caballo de b3.',
            'no-cumple-objetivo': 'El caballo salta a d4, en el centro, y mira dos piezas.',
          },
        },
        {
          id: 's34-e7', tipo: 'mueve', modo: 'ajedrez',
          fen: '3r2k1/pp3pb1/q7/4n1pp/2NNn3/3bP1P1/P4PBP/2RQB1K1 w - - 6 24',
          objetivo: 'llega', pieza: 'c4', destino: 'e5', solucion: ['c4e5'],
          enunciado: 'Cambia tu caballo de c4 por el caballo negro de e5.',
          explicacion: 'Nxe5 quita al caballo negro más activo. El alfil de g7 recapturará.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el caballo de c4.',
            'no-cumple-objetivo': 'El caballo de c4 salta a e5 y come un caballo.',
          },
        },
        {
          id: 's34-e8', tipo: 'mueve', modo: 'ajedrez',
          fen: '3r2k1/pp3p2/q7/4b1pp/3Nn3/3bP1P1/P4PBP/2RQB1K1 w - - 0 25',
          objetivo: 'llega', pieza: 'd1', destino: 'h5', solucion: ['d1h5'],
          enunciado: 'Come el peón que quedó sin protección en h5.',
          explicacion: 'Qxh5 gana un peón. Esos peones avanzados quedaron débiles.',
          pistas: {
            'pieza-no-corresponde': 'Mueve la dama, que está en d1.',
            'no-cumple-objetivo': 'La dama sube en diagonal, hasta el borde del tablero.',
          },
        },
      ],
    },
    {
      tipo: 'linea',
      id: 's34-linea',
      titulo: 'La jugada tranquila de Karpov',
      cabecera: 'Karpov – Illescas · Lanzarote, 2003',
      fen: INICIO,
      lado: 'w',
      intro: 'Anatoly Karpov (blancas) jugó contra Miguel Illescas en Lanzarote, 2003, y ganó. Illescas quería romper con e5 y Karpov hizo una jugada tranquila para frenarlo. Vemos de la jugada 15 a la 25.',
      pasos: [
        {
          san: 'Bd2 h5',
          di: 'Karpov juega Bd2, una jugada tranquila. Según el libro, así el avance e5 se vuelve incómodo. Las negras buscan otro plan: avanzar el peón de h.',
          hacer: [{ flecha: ['c1', 'd2'] }, { marcar: ['e5'], tipo: 'x' }],
        },
        {
          san: 'Be1 g5',
          di: 'El alfil va a e1: así la torre de d1 guarda el peón de d4 y las blancas pueden pensar en e4 y d5. Las negras empujan otro peón, el de g, y se debilitan.',
          hacer: [{ marcar: ['g5', 'h5'], tipo: 'x' }],
        },
        {
          san: 'Nc4 Qb5',
          di: 'El caballo de a3 llega a c4, una casilla activa. La dama negra se pone en b5 y ataca ese caballo.',
          hacer: [{ flecha: ['a3', 'c4'] }],
        },
        {
          san: 'Rac1 e5',
          di: 'La torre protege al caballo de c4. Ahora las negras sí juegan e5, pero ya con los peones de g5 y h5 flojos.',
          hacer: [{ flecha: ['e7', 'e5'] }, { marcar: ['g5', 'h5'], tipo: 'x' }],
        },
        {
          san: 'dxe5 Nxe5',
          di: 'El peón blanco come en e5. El caballo negro recaptura y se pone muy activo en el centro.',
          hacer: [{ flecha: ['d4', 'e5'] }],
        },
        {
          san: 'Rxd8+ Rxd8',
          di: 'Las torres se cambian en la columna d. Las negras recapturan con la otra torre.',
        },
        {
          san: 'Nd4 Bd3',
          di: 'El caballo de b3 salta a d4 y ataca la dama de b5 y el alfil de f5. El alfil negro se escapa con ataque a la dama blanca.',
          hacer: [{ flecha: ['b3', 'd4'] }, { marcar: ['b5', 'f5'], tipo: 'x' }],
        },
        {
          san: 'Qd2 Ne4',
          di: 'La dama blanca escapa a d2. El caballo negro se pone en e4 y la ataca.',
          hacer: [{ flecha: ['e2', 'd2'] }],
        },
        {
          san: 'Qd1 Qa6',
          di: 'La dama vuelve a d1, desde donde ataca el peón de h5. La dama negra se va a a6, pues el caballo de d4 la atacaba.',
          hacer: [{ flecha: ['d1', 'h5'] }],
        },
        {
          san: 'Nxe5 Bxe5',
          di: 'Karpov cambia caballos: el de c4 come en e5 y el alfil negro recaptura.',
          hacer: [{ flecha: ['c4', 'e5'] }],
        },
        {
          san: 'Qxh5',
          di: 'La dama come el peón de h5, que no tenía protección. Los peones que las negras avanzaron por no poder jugar e5 a tiempo quedaron débiles. La partida sigue hasta la jugada 39 y gana Karpov.',
          hacer: [{ flecha: ['d1', 'h5'] }, { marcar: ['g5'], tipo: 'x' }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes frenar una ruptura: ve el avance antes de que ocurra!' },
  ],
};
