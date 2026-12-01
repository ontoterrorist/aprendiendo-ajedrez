// Superaventura 10: Peones doblados.
// Idea: dos peones del mismo color en una columna suelen ser una debilidad (no se protegen entre sí), salvo que den compensación
// (columna abierta para las torres, pareja de alfiles).
// Línea: Keres – Botvinnik, Memorial Alekhine, Moscú 1956 (1-0, 34 jugadas), jugadas 9 a 20: las negras tienen peones doblados en f
// y las blancas abren la columna f hasta ganar el peón de f6.
// Fuente: "My Great Predecessors - Part 2 [Everyman 2003] - Kasparov Garry.pgn" (encabezado "44. Alekhine Memorial, Moscow", 1956, 1-0).
// Las jugadas coinciden con el capítulo "Doubled Pawns" del curso de J. Hickl (partida de 34 jugadas, sin datos de evento).
// Stockfish (prof. 16): 9.O-O-O, 15.Rf3, 19.fxe6 y 20.Rxf6 son la primera opción; 18.f5 es una de las tres mejores (1.03 frente a 1.05).
// Tras 20.Rxf6, si el alfil negro la captura, 21.Qxd6+ da +6.7. Las explicaciones de Capi son originales (CC BY 4.0).

const DOBLADOS = '6k1/pp3ppp/3p4/8/2P5/2P5/PP3PPP/6K1 w - - 0 1';
const FEN_9 = 'r1bqkb1r/pp3p2/2nppp1p/8/3NP3/2N5/PPPQ1PPP/R3KB1R w KQkq - 0 9';
const FEN_15 = '2kr1b1r/1p1b1p2/pq1ppp2/n6p/4PP2/1NN5/PPPQB1PP/1K1R1R2 w - - 8 15';
const FEN_18 = '1k1r1b1r/qp1b1p2/p2ppp2/7p/N3PP2/1P3R2/1PPQB1PP/1K1R4 w - - 3 18';
const FEN_19 = '1k1r3r/qp1bbp2/p2ppp2/5P1p/N3P3/1P3R2/1PPQB1PP/1K1R4 w - - 1 19';
const FEN_20 = '1k1r3r/qp1bb3/p2ppp2/7p/N3P3/1P3R2/1PPQB1PP/1K1R4 w - - 0 20';

export default {
  id: 's10',
  numero: 10,
  titulo: 'Peones doblados',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Peones doblados',
      texto: 'Dos peones apilados en la misma columna... ¿problema o ventaja? ¡Depende!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: DOBLADOS,
      modo: 'suelta',
      pasos: [
        { di: 'Dos peones del mismo color en la misma columna son peones doblados. Mira c3 y c4.', hacer: [{ marcar: ['c3', 'c4'], tipo: 'sol' }] },
        { di: 'No pueden protegerse entre sí: un peón protege en diagonal. Y el de atrás no puede pasar al de delante.', hacer: [{ flecha: ['c3', 'c4'] }, { marcar: ['c3', 'c4'], tipo: 'zona' }] },
        { di: 'El peón de c4 queda sin ayuda de otros peones: solo lo pueden defender las piezas.', hacer: [{ limpiar: true }, { marcar: ['c4'], tipo: 'objetivo' }] },
        { di: 'Por eso suelen ser una debilidad. Pero a veces dan algo a cambio. ¡Mira un ejemplo real!', hacer: [{ limpiar: true }] },
      ],
    },
    {
      tipo: 'explicacion',
      fen: FEN_9,
      pasos: [
        { di: 'Aquí las negras tienen peones doblados en f: f6 y f7. Recapturaron en f6 con el peón de g.', hacer: [{ marcar: ['f6', 'f7'], tipo: 'objetivo' }] },
        { di: 'Compensación 1: conservan los dos alfiles. Las blancas dieron un alfil por un caballo.', hacer: [{ limpiar: true }, { marcar: ['c8', 'f8'], tipo: 'sol' }] },
        { di: 'Compensación 2: sin peón en g, la columna g queda abierta para sus torres, hasta el peón de g2.', hacer: [{ limpiar: true }, { marcar: ['g7', 'g6', 'g5', 'g4', 'g3'], tipo: 'zona' }] },
        { di: 'Si esas ayudas no alcanzan, los doblados son un blanco. ¡Mira cómo lo logra Keres en la partida!', hacer: [{ limpiar: true }, { marcar: ['f6'], tipo: 'objetivo' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's10-e1', tipo: 'toca', modo: 'ajedrez', fen: FEN_9,
        objetivo: 'toca', acepta: { lista: ['f6', 'f7'] }, solucion: ['f6', 'f7'],
        enunciado: 'Toca uno de los peones doblados de las negras.',
        explicacion: 'Los peones de f6 y f7 están los dos en la columna f.',
        pistas: { 'toca-otra': 'Busca dos peones negros en la misma columna.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's10-e2', tipo: 'toca', modo: 'ajedrez', fen: DOBLADOS,
        objetivo: 'toca', acepta: { lista: ['c4'] }, solucion: ['c4'],
        enunciado: 'Tienes peones doblados en c. Toca el que ningún peón protege.',
        explicacion: 'El de c3 lo protege el peón de b2. El de c4 no tiene peón que lo proteja.',
        pistas: { 'toca-otra': 'Un peón protege en diagonal, hacia adelante. ¿Cuál se queda sin esa ayuda?' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's10-e3', tipo: 'toca', modo: 'ajedrez', fen: FEN_9,
        objetivo: 'toca', acepta: { lista: ['c8', 'f8'] }, solucion: ['c8', 'f8'],
        enunciado: 'Los doblados traen una ayuda: toca uno de los dos alfiles negros.',
        explicacion: 'Las negras conservan la pareja de alfiles: una buena compensación.',
        pistas: { 'toca-otra': 'Busca las piezas negras que van en diagonal.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Ataca los peones doblados',
      ejercicios: [
        {
          id: 's10-e4', tipo: 'mueve', modo: 'ajedrez', fen: FEN_15,
          objetivo: 'llega', pieza: 'f1', destino: 'f3', solucion: ['f1f3'],
          enunciado: 'Lleva tu torre de f1 a f3, detrás de tu peón, para apuntar a la columna f.',
          explicacion: 'La torre se prepara para cuando se abra la columna f.',
          pistas: {
            'pieza-no-corresponde': 'Mueve la torre blanca que está en f1.',
            'no-cumple-objetivo': 'La torre sube por la columna f, dos casillas.',
          },
        },
        {
          id: 's10-e5', tipo: 'mueve', modo: 'ajedrez', fen: FEN_18,
          objetivo: 'llega', pieza: 'f4', destino: 'f5', solucion: ['f4f5'],
          enunciado: 'Avanza tu peón de f4 a f5: ataca el peón negro de e6.',
          explicacion: 'Si se cambian los peones en e6, la columna f se abre.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el peón de la columna f.',
            'no-cumple-objetivo': 'El peón avanza una casilla.',
          },
        },
        {
          id: 's10-e6', tipo: 'mueve', modo: 'ajedrez', fen: FEN_19,
          objetivo: 'captura', pieza: 'f5', destino: 'e6', solucion: ['f5e6'],
          enunciado: 'Captura el peón negro de e6 con tu peón de f5.',
          explicacion: 'Si recapturan con el peón de f7, la columna f queda abierta.',
          pistas: {
            'pieza-no-corresponde': 'Usa el peón blanco de f5.',
            'no-cumple-objetivo': 'El peón captura en diagonal, hacia adelante.',
          },
        },
        {
          id: 's10-e7', tipo: 'mueve', modo: 'ajedrez', fen: FEN_20,
          objetivo: 'captura', pieza: 'f3', destino: 'f6', solucion: ['f3f6'],
          enunciado: 'La columna f está abierta. Captura el peón de f6 con tu torre.',
          explicacion: 'Ganas un peón: si el alfil negro la captura, tu dama toma en d6 con jaque.',
          pistas: {
            'pieza-no-corresponde': 'Mueve la torre blanca que está en f3.',
            'no-cumple-objetivo': 'La torre sube por la columna f y come el peón de f6.',
          },
        },
      ],
    },
    // Línea: Keres – Botvinnik, Memorial Alekhine, Moscú 1956.
    {
      tipo: 'linea',
      id: 's10-linea',
      titulo: 'Los doblados se vuelven un blanco',
      cabecera: 'Keres – Botvinnik · Memorial Alekhine, Moscú, 1956',
      fen: FEN_9,
      lado: 'w',
      intro: 'Keres (blancas) jugó contra Botvinnik (negras) en el Memorial Alekhine, en Moscú, en 1956. Ganó Keres. Vemos 12 jugadas, desde la 9. Las negras tienen peones doblados en la columna f. ¿Les alcanzará la pareja de alfiles?',
      pasos: [
        {
          san: 'O-O-O a6',
          di: 'Las blancas enrocan largo y las negras juegan a6. Fíjate: las negras tienen los peones doblados f6 y f7, pero conservan los dos alfiles.',
          hacer: [{ marcar: ['f6', 'f7'], tipo: 'objetivo' }, { marcar: ['c8', 'f8'], tipo: 'sol' }],
        },
        {
          san: 'f4 h5',
          di: 'El peón blanco avanza a f4, hacia los peones doblados. Las negras responden con h5.',
          hacer: [{ flecha: ['f2', 'f4'] }],
        },
        {
          san: 'Kb1 Bd7',
          di: 'El rey blanco se pone a salvo en b1 y las negras sacan su alfil de c8 a d7.',
        },
        {
          san: 'Be2 Qb6',
          di: 'El alfil blanco sale a e2 y la dama negra se coloca en b6.',
        },
        {
          san: 'Nb3 O-O-O',
          di: 'El caballo blanco va a b3 y las negras enrocan largo.',
        },
        {
          san: 'Rhf1 Na5',
          di: 'La torre blanca llega a f1, a la columna f. El caballo negro va a a5 y ataca el caballo de b3.',
          hacer: [{ flecha: ['a5', 'b3'] }],
        },
        {
          san: 'Rf3 Nxb3',
          di: 'La torre sube a f3, detrás del peón de f4, apuntando a la columna f. Las negras cambian caballos en b3.',
          hacer: [{ marcar: ['f3'], tipo: 'sol' }],
        },
        {
          san: 'axb3 Kb8',
          di: 'Las blancas recapturan con el peón de a y las negras ponen el rey en b8.',
        },
        {
          san: 'Na4 Qa7',
          di: 'El caballo blanco va a a4 y la dama negra se coloca en a7.',
        },
        {
          san: 'f5 Be7',
          di: 'El peón de f avanza a f5 y ataca el peón negro de e6. El alfil negro se coloca en e7, protegiendo f6.',
          hacer: [{ flecha: ['f5', 'e6'] }, { flecha: ['e7', 'f6'] }],
        },
        {
          san: 'fxe6 fxe6',
          di: 'Cambian peones en e6 y la columna f queda abierta. Ahora la torre blanca mira de frente al peón de f6.',
          hacer: [{ marcar: ['f4', 'f5'], tipo: 'zona' }, { flecha: ['f3', 'f6'] }],
        },
        {
          san: 'Rxf6 Rh7',
          di: 'La torre se come el peón de f6. Si el alfil negro la capturara, la dama blanca tomaría en d6 con jaque y ganaría mucho. Los peones doblados fueron una debilidad.',
          hacer: [{ marcar: ['f6'], tipo: 'sol' }, { flecha: ['d2', 'd6'] }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes cuándo los peones doblados son una debilidad y cuándo no!' },
  ],
};
