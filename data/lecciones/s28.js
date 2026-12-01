// Superaventura 28: Cambia de flanco.
// Idea: cuando un lado del tablero está bloqueado (peones frente a frente), lleva tus piezas al otro lado con un alfil o una torre.
// Partida real: Karpov – Unzicker, Olimpiada de Niza, 1974 (ronda 3, 17 de junio), 1-0 en 45 jugadas. Cabecera tomada del PGN
// (Event "Olympiad-21 Final A", Site "Nice", Date 1974.06.17, Round 3). Jugadas de "Chapter 22. Positional Play - Middlegame Planning
// (part II).pgn" del curso de Sanikidze (carpeta Cursos de Eric); coinciden con la misma partida en otros PGN del indice.
// Se muestra de la jugada 32 a la 41 (el viaje del alfil de c2 a d1 y h5). Con Stockfish: Bc2, Ng3 y Bd1 son de lo mejor;
// Bh5 y Bxf7+ estan a menos de medio peon de la mejor; la posicion es muy buena para las blancas (mas de +4). Por eso el texto
// no dice "la mejor jugada" salvo donde esta comprobado. Lleva el color del ganador: blancas. La linea se corta en 41...Nxf7.
// Ejercicios: posiciones reales de la partida (blancas al mover) y una posicion sencilla inventada para la torre (e2), que se dice en el enunciado.

const F32 = 'r1rnb1k1/B1n1q1bp/3p1p2/1p1PpPp1/1Pp1P3/2P4P/R2QN1PN/RB4K1 w - - 0 32';
const F33 = 'r1rn2k1/B1n1qbbp/3p1p2/1p1PpPp1/1Pp1P3/2P4P/R1BQN1PN/R5K1 w - - 2 33';
const F34 = 'r1r3k1/Bnn1qbbp/3p1p2/1p1PpPp1/1Pp1P3/2P3NP/R1BQ2PN/R5K1 w - - 4 34';
const F35 = 'r1r3k1/Bnn1qbb1/3p1p1p/1p1PpPp1/1Pp1P3/2P3NP/R2Q2PN/R2B2K1 w - - 0 35';
const F41 = 'r1rnq1k1/B1n2bb1/3p1p1p/1p1PpPpB/1Pp1P3/R1P1N1NP/R5P1/3Q2K1 w - - 12 41';
const TORRE = '6k1/5ppp/8/8/8/R7/5PPP/6K1 w - - 0 1';

export default {
  id: 's28',
  numero: 28,
  titulo: 'Cambia de flanco',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Cambia de flanco',
      texto: 'Si un lado está atascado, ¡juega en el otro! Un alfil o una torre cruzan el tablero.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: F32,
      modo: 'suelta',
      pasos: [
        { di: 'Mira el lado de la dama: mis peones y los suyos están frente a frente.', hacer: [{ marcar: ['b4', 'b5', 'c3', 'c4'], tipo: 'zona' }] },
        { di: 'Mi peón de b4 no puede avanzar: el peón negro de b5 lo bloquea.', hacer: [{ limpiar: true }, { marcar: ['b4'], tipo: 'sol' }, { marcar: ['b5'], tipo: 'x' }] },
        { di: 'Por ahí ya no hay camino. ¡Hay que jugar donde hay espacio!', hacer: [{ limpiar: true }, { marcar: ['f5', 'g4', 'h5'], tipo: 'zona' }] },
        { di: 'Mi alfil viaja de b1 a c2, a d1 y a h5. ¡Cruza todo el tablero!', hacer: [{ flecha: ['b1', 'c2'] }, { flecha: ['c2', 'd1'] }, { flecha: ['d1', 'h5'] }] },
        { di: 'Una torre también cruza: sube a una fila libre y salta al otro lado.', hacer: [{ limpiar: true }, { marcar: ['a2'], tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's28-e1', tipo: 'toca', modo: 'ajedrez', fen: F32,
        objetivo: 'toca', acepta: { lista: ['b5', 'c4', 'd6'] }, solucion: ['b5'],
        enunciado: 'El lado de la dama está cerrado. Toca el peón negro que bloquea a tu peón de b4.',
        explicacion: 'El peón de b5 está justo delante de b4: nadie avanza por ahí.',
        pistas: { 'toca-otra': 'Busca el peón negro que está justo delante de tu peón de b4.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's28-e2', tipo: 'mueve', modo: 'ajedrez', fen: TORRE,
        objetivo: 'llega', pieza: 'a3', destino: 'h3', solucion: ['a3h3'],
        enunciado: 'Posición sencilla: tu torre está lejos del rey negro. ¡Cruza al otro lado con una sola jugada, a h3!',
        explicacion: 'La fila 3 estaba libre: la torre llegó al otro flanco y mira el peón de h7.',
        pistas: {
          'pieza-no-corresponde': 'Usa la torre. Se mueve recto por la fila hasta el otro lado.',
          'no-cumple-objetivo': 'La torre cruza toda la fila 3 hasta la columna h.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'El viaje del alfil',
      ejercicios: [
        {
          id: 's28-e3', tipo: 'mueve', modo: 'ajedrez', fen: F32,
          objetivo: 'llega', pieza: 'b1', destino: 'c2', solucion: ['b1c2'],
          enunciado: 'Empieza el viaje: saca el alfil de b1 a c2.',
          explicacion: 'Desde c2 el alfil puede seguir hacia d1 y el lado del rey.',
          pistas: {
            'pieza-no-corresponde': 'El alfil de b1 se mueve en diagonal.',
            'no-cumple-objetivo': 'Un paso en diagonal: de b1 a c2.',
          },
        },
        {
          id: 's28-e4', tipo: 'mueve', modo: 'ajedrez', fen: F34,
          objetivo: 'llega', pieza: 'c2', destino: 'd1', solucion: ['c2d1'],
          enunciado: 'Sigue el viaje: lleva el alfil de c2 a d1.',
          explicacion: 'Desde d1 el alfil mira la diagonal que llega hasta h5.',
          pistas: {
            'pieza-no-corresponde': 'Usa el alfil que está en c2.',
            'no-cumple-objetivo': 'El alfil retrocede una casilla en diagonal, a d1.',
          },
        },
        {
          id: 's28-e5', tipo: 'mueve', modo: 'ajedrez', fen: F35,
          objetivo: 'llega', pieza: 'd1', destino: 'h5', solucion: ['d1h5'],
          enunciado: '¡Cruza el tablero! Lleva el alfil de d1 hasta h5.',
          explicacion: 'Desde h5 el alfil mira al alfil negro de f7, al lado del rey.',
          pistas: {
            'pieza-no-corresponde': 'El alfil de d1 corre por una diagonal larga.',
            'no-cumple-objetivo': 'Sigue la diagonal d1, e2, f3, g4... hasta h5.',
          },
        },
        {
          id: 's28-e6', tipo: 'mueve', modo: 'ajedrez', fen: F41,
          objetivo: 'llega', pieza: 'h5', destino: 'f7', solucion: ['h5f7'],
          enunciado: 'Tu alfil ya llegó. ¡Cambia con el alfil negro de f7, dando jaque!',
          explicacion: 'Bxf7+ cambia el alfil que defendía al rey negro.',
          pistas: {
            'pieza-no-corresponde': 'Usa el alfil de h5.',
            'no-cumple-objetivo': 'Come al alfil negro de f7: queda jaque al rey.',
          },
        },
      ],
    },
    {
      tipo: 'linea',
      id: 's28-linea',
      titulo: 'El alfil de Karpov cruza el tablero',
      cabecera: 'Karpov – Unzicker · Olimpiada de Niza, 1974',
      fen: F32,
      lado: 'w',
      intro: 'Una partida real de Anatoly Karpov con blancas contra Wolfgang Unzicker, en la Olimpiada de Niza, 1974. Karpov ganó en 45 jugadas. Vemos las jugadas 32 a 41: el lado de la dama está cerrado y Karpov juega en el otro lado.',
      pasos: [
        {
          san: 'Bc2 Bf7',
          di: 'El alfil sale de b1 a c2. Las negras ponen su alfil en f7, cerca de su rey.',
          hacer: [{ flecha: ['b1', 'c2'] }],
        },
        {
          san: 'Ng3 Nb7',
          di: 'El caballo de e2 va a g3: otra pieza que pasa al lado del rey. El caballo negro de d8 va a b7.',
          hacer: [{ flecha: ['e2', 'g3'] }],
        },
        {
          san: 'Bd1 h6',
          di: 'El alfil sigue a d1: la diagonal hasta h5 está libre. Las negras juegan h6.',
          hacer: [{ flecha: ['c2', 'd1'] }, { marcar: ['linea:d1-h5'], tipo: 'pista' }],
        },
        {
          san: 'Bh5 Qe8',
          di: '¡Llegó! El alfil de h5 mira al alfil negro de f7. La dama negra va a e8 para cuidarlo.',
          hacer: [{ flecha: ['d1', 'h5'] }, { marcar: ['f7'], tipo: 'objetivo' }],
        },
        {
          san: 'Qd1 Nd8',
          di: 'La dama blanca va a d1, detrás del alfil, en la misma diagonal. Así se ayudan.',
          hacer: [{ marcar: ['linea:d1-h5'], tipo: 'pista' }],
        },
        {
          san: 'Ra3 Kf8',
          di: 'Las torres blancas se acomodan sin prisa. El rey negro da una vuelta: va a f8.',
        },
        {
          san: 'R1a2 Kg8',
          di: 'La otra torre va a a2. El rey negro vuelve a g8: va y viene mientras tanto.',
        },
        {
          san: 'Ng4 Kf8',
          di: 'El caballo de h2 salta a g4 y mira h6 y f6. ¡Cada vez hay más piezas blancas en el lado del rey!',
          hacer: [{ flecha: ['g4', 'h6'] }, { flecha: ['g4', 'f6'] }],
        },
        {
          san: 'Ne3 Kg8',
          di: 'El caballo baja a e3 y vigila f5 y g4. El rey negro vuelve otra vez a g8.',
          hacer: [{ marcar: ['f5', 'g4'], tipo: 'zona' }],
        },
        {
          san: 'Bxf7+ Nxf7',
          di: 'El alfil cambia con el alfil de f7, con jaque. Se va la pieza que defendía el rey negro. Karpov siguió atacando y ganó la partida.',
          hacer: [{ flecha: ['h5', 'f7'] }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes jugar en el otro lado del tablero!' },
  ],
};
