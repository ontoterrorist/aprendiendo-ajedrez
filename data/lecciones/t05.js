// Táctica 5: Mate del pasillo.
// Por qué ocurre (el rey encerrado por sus propios peones en la última fila), cómo darlo y cómo evitarlo con una ventanita (luft).
// La línea final es un ejemplo típico (no una partida famosa); las jugadas están comprobadas con el validador.
// Las explicaciones de Capi son originales (CC BY 4.0).

const PASILLO = '6k1/5ppp/8/8/8/8/5PPP/R5K1 w - - 0 1';
const VENTANITA = '6k1/5pp1/7p/8/8/8/5PPP/R5K1 w - - 0 1';
const AMENAZA = '4r1k1/5ppp/8/8/8/1Q6/5PPP/6K1 w - - 0 1';

/** Ejercicio de una jugada en modo ajedrez; `extra` trae objetivo, solucion, textos y pistas. */
const mueve = (id, fen, extra) => ({ id, tipo: 'mueve', modo: 'ajedrez', fen, ...extra });

export default {
  id: 't05',
  numero: 5,
  titulo: 'Mate del pasillo',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Mate del pasillo',
      texto: 'Un rey encerrado por sus propios peones no tiene a dónde ir. ¡Aprende a darlo y a evitarlo!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: PASILLO,
      modo: 'suelta',
      pasos: [
        { di: 'Este rey negro está en su última fila, con sus tres peones justo delante.', hacer: [{ marcar: 'g8', tipo: 'pista' }, { marcar: ['f7', 'g7', 'h7'], tipo: 'luna' }] },
        { di: 'Los peones lo protegen, pero también lo encierran. Es como un pasillo angosto.', hacer: [{ marcar: 'linea:a8-h8', tipo: 'zona' }] },
        { di: 'Tu torre llega a la última fila y da jaque.', hacer: [{ limpiar: true }, { mover: ['a1', 'a8'] }] },
        { di: 'Ante un jaque se puede huir, tapar o comer. Veamos si puede.', hacer: [{ limpiar: true }, { marcar: 'g8', tipo: 'objetivo' }] },
        { di: 'Huir: f7, g7 y h7 tienen peones. Y f8 y h8 los vigila tu torre.', hacer: [{ marcar: ['f7', 'g7', 'h7', 'f8', 'h8'], tipo: 'x' }] },
        { di: 'Tapar o comer: no tiene piezas cerca. ¡Es el mate del pasillo!', hacer: [{ limpiar: true }, { marcar: 'g8', tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: mueve('t05-e1', '6k1/5ppp/8/8/8/1R6/5PPP/6K1 w - - 0 1', {
        objetivo: 'mate1', solucion: ['b3b8'],
        enunciado: 'Da el mate del pasillo con tu torre.',
        explicacion: 'La torre llega a b8 y da jaque. Los peones le cierran todas las salidas al rey.',
        pistas: { 'no-cumple-objetivo': 'Lleva la torre a la última fila del rey negro.' },
      }),
    },
    {
      tipo: 'tuTurno',
      ejercicio: mueve('t05-e2', '6k1/p4ppp/8/8/8/8/PPP2PPP/4Q1K1 w - - 0 1', {
        objetivo: 'mate1', solucion: ['e1e8'],
        enunciado: 'La dama también da este mate. ¡Búscalo!',
        explicacion: 'En e8 la dama ataca toda la última fila. El rey no puede huir.',
        pistas: { 'no-cumple-objetivo': 'Sube la dama por la columna e hasta la última fila.' },
      }),
    },
    {
      tipo: 'explicacion',
      fen: AMENAZA,
      modo: 'suelta',
      pasos: [
        { di: 'Juegas con blancas. Las negras amenazan dar mate en e1. ¡Mate del pasillo!', hacer: [{ marcar: 'e1', tipo: 'objetivo' }, { flecha: ['e8', 'e1'] }] },
        { di: 'Tu rey está encerrado por sus peones, igual que el rey de antes.', hacer: [{ limpiar: true }, { marcar: ['f2', 'g2', 'h2'], tipo: 'luna' }] },
        { di: 'La solución es una ventanita: mueve el peón de h2 a h3.', hacer: [{ limpiar: true }, { mover: ['h2', 'h3'] }, { marcar: 'h2', tipo: 'luz' }] },
        { di: 'Esa casilla libre se llama luft, que en alemán significa aire. ¡Tu rey puede respirar!', hacer: [{ marcar: 'h2', tipo: 'sol' }] },
        { di: 'Si la torre da jaque en e1, el rey escapa a h2. Ya no hay mate.', hacer: [{ limpiar: true }, { mover: ['e8', 'e1'] }, { mover: ['g1', 'h2'] }] },
        { di: 'Otra defensa: guardar la casilla e1 con una pieza. Pero la ventanita es lo más simple.', hacer: [{ reiniciar: true }, { marcar: 'e1', tipo: 'pista' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 't05-e3', tipo: 'toca', modo: 'ajedrez', fen: VENTANITA,
        objetivo: 'toca', acepta: { lista: ['h7'] }, solucion: ['h7'],
        enunciado: 'El peón de h6 dejó una ventanita. Toca la casilla por donde escaparía el rey.',
        explicacion: 'Con h7 libre, el rey escapa cuando la torre da jaque. Ya no es mate.',
        pistas: { 'toca-otra': 'Mira los peones negros. Falta uno de los tres que estaban en la fila 7.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: mueve('t05-e4', AMENAZA, {
        objetivo: 'llega', pieza: 'h2', destino: 'h3', solucion: ['h2h3'],
        enunciado: 'Las negras amenazan mate en e1. Abre una ventanita para tu rey.',
        explicacion: 'Con h3, tu rey puede escapar a h2 si la torre da jaque.',
        pistas: {
          'pieza-no-corresponde': 'Un peón de tu rey puede dar un paso adelante y dejar una casilla libre.',
          'no-cumple-objetivo': 'Mueve un peón para que tu rey tenga a dónde ir. El de h2 sirve.',
        },
      }),
    },
    {
      tipo: 'desafio',
      titulo: 'Mate del pasillo',
      ejercicios: [
        mueve('t05-e5', '3r2k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', {
          objetivo: 'mate1', solucion: ['d1d8'],
          enunciado: 'Da jaque mate. ¡Puedes comer una torre!',
          explicacion: 'Tu torre come la torre negra y da mate. Nadie recaptura en d8.',
          pistas: { 'no-cumple-objetivo': 'Sube por la columna d y come lo que haya en la última fila.' },
        }),
        mueve('t05-e6', '6k1/5pp1/7p/8/8/8/5PPP/1B1R2K1 w - - 0 1', {
          objetivo: 'mate1', solucion: ['d1d8'],
          enunciado: 'Hay una ventanita en h7. ¿Quién la vigila? Da mate.',
          explicacion: 'Tu alfil vigila h7. El rey no puede usar su ventanita.',
          pistas: { 'no-cumple-objetivo': 'Fíjate en la diagonal de tu alfil. ¿Qué casilla vigila?' },
        }),
        mueve('t05-e7', '4r1k1/5ppp/8/8/8/8/5PPP/4Q1K1 w - - 0 1', {
          objetivo: 'mate1', solucion: ['e1e8'],
          enunciado: 'Da jaque mate. ¡La dama puede comer!',
          explicacion: 'La dama come la torre en e8 y da mate. El rey no está al lado para recapturar.',
          pistas: { 'no-cumple-objetivo': 'Tu dama y la torre negra se miran por la columna e.' },
        }),
      ],
    },
    {
      tipo: 'linea',
      id: 't05-linea',
      titulo: 'Sacrificio de dama en la última fila',
      cabecera: 'Ejemplo típico · mate del pasillo con dama y torre',
      lado: 'w',
      fen: '2r3k1/p4ppp/8/8/8/8/P3QPPP/4R1K1 w - - 0 1',
      final: 'mate',
      intro: 'No es una partida famosa, es un truco muy típico. Las negras no tienen ventanita. Con una dama y una torre en la misma columna, ¡el mate llega en tres jugadas!',
      pasos: [
        {
          san: 'Qe7',
          di: 'La dama se mete en e7 y amenaza dar jaque en e8. El rey negro está encerrado, sin ventanita.',
          hacer: [{ marcar: 'e8', tipo: 'objetivo' }, { flecha: ['e7', 'e8'] }],
          variantes: [{ nombre: '¿Y si las negras juegan h6?', san: 'h6 Qe8+ Rxe8 Rxe8+ Kh7', di: 'Con la ventanita h7, tras Qe8+ el rey escapa. Las blancas dieron su dama por una torre. ¡Una ventanita lo cambia todo!' }],
        },
        { san: 'a6 Qe8+', di: 'Las negras pierden un tiempo con a6 y no abren ventanita. Ahora, ¡sacrificio! La dama da jaque en e8.', hacer: [{ flecha: ['e7', 'e8'] }] },
        { san: 'Rxe8 Rxe8#', di: 'La torre negra se come la dama y se aleja. Tu torre recaptura en e8: los peones encierran al rey. ¡Mate del pasillo!', hacer: [{ flecha: ['e1', 'e8'] }, { marcar: 'g8', tipo: 'sol' }] },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes dar el mate del pasillo y evitarlo!' },
  ],
};
