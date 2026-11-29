// Partida clásica 8: Réti – Tartakower, Viena 1910 (1-0). Sacrificio de dama y mate con piezas menores.
// Fuente de las jugadas: tools/buscar-partida.mjs sobre los PGN de la carpeta de Eric. Coinciden la versión completa de
// "Art of Attack in Chess" (V. Vuković, Everyman 2008) y la de combinations14.pgn (cabecera "Wien, 1910") hasta Qd8+ Kxd8 Bg5+;
// la secuencia entera se comprobó jugada a jugada con chess.js (el mate en d8 es legal). La Caro-Kann de las primeras jugadas
// sale solo de la versión de Vuković. Las explicaciones son de Pipo (originales, CC BY 4.0).

export default {
  id: 'c08',
  numero: 8,
  titulo: 'Réti – Tartakower',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Réti – Tartakower',
      texto: 'Viena, 1910. Una dama regalada y un mate con alfil y torre.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c08-linea',
      titulo: 'La dama que se regala',
      cabecera: 'Réti – Tartakower · Viena, 1910',
      lado: 'w',
      final: 'mate',
      intro: 'Partida corta y completa: 11 jugadas y termina en mate. Tú llevas las blancas, las de Réti. Verás cómo regalar la dama puede ser el mejor negocio. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'e4 c6',
          di: 'Las blancas toman espacio en el centro con e4. Las negras contestan c6, la defensa Caro-Kann: prepara d5 con un peón bien protegido por detrás.',
        },
        {
          san: 'd4 d5',
          di: 'Las blancas suman otro peón al centro con d4. Las negras lo desafían con d5: ahora los peones del centro se miran cara a cara.',
        },
        {
          san: 'Nc3 dxe4',
          di: 'El caballo defiende el peón de e4, pero las negras lo comen igual. No pasa nada: las blancas lo recuperan enseguida.',
        },
        {
          san: 'Nxe4 Nf6',
          di: 'El caballo recupera el peón y queda muy bien puesto en el centro. Las negras sacan su caballo a f6 para atacarlo.',
          hacer: [{ flecha: ['f6', 'e4'] }],
        },
        {
          san: 'Qd3 e5',
          di: 'La dama defiende al caballo de e4 sin estorbar a ningún peón. Las negras empujan e5 para abrir el juego. Ojo: las columnas abiertas también sirven a la dama blanca.',
        },
        {
          san: 'dxe5 Qa5+',
          di: 'Las blancas se comen el peón de e5. La dama negra responde con un jaque desde a5, que apunta directo al rey.',
          hacer: [{ flecha: ['a5', 'e1'] }],
        },
        {
          san: 'Bd2 Qxe5',
          di: 'El alfil se interpone y tapa el jaque. La dama negra come e5 y, junto con el caballo de f6, aprieta al caballo de e4. Parece que las negras van mejor.',
        },
        {
          san: 'O-O-O Nxe4',
          di: 'Enroque largo: la torre llega a d1 y mira la columna d. Las negras se comen el caballo de e4, pero abrieron la columna d y su rey sigue en el centro. ¡Ahora viene la sorpresa!',
          hacer: [{ flecha: ['d1', 'd8'] }],
        },
        {
          san: 'Qd8+ Kxd8',
          di: '¡La dama se regala! Qd8+ es jaque y la protege la torre de d1. El rey negro tiene que comerla: ninguna otra pieza negra llega a d8.',
          hacer: [{ flecha: ['d3', 'd8'] }, { marcar: ['d1'], tipo: 'luz' }],
        },
        {
          san: 'Bg5+',
          di: '¡Jaque doble! El alfil ataca al rey y, al salir de d2, destapa la torre de d1, que también lo ataca. Con dos jaques a la vez, solo el rey puede moverse.',
          hacer: [{ flecha: ['g5', 'd8'] }, { flecha: ['d1', 'd8'] }],
          variantes: [
            {
              nombre: '¿Y si 10…Ke8?',
              san: 'Ke8 Rd8#',
              di: 'Con el rey en e8, Rd8 es mate: el alfil de g5 protege la torre y las piezas negras tapan las demás casillas.',
            },
          ],
        },
        {
          san: 'Kc7 Bd8#',
          di: 'Kc7 era la otra salida. Bd8 es mate: la torre protege al alfil y vigila d7 y d6, y el caballo y el alfil negros tapan b8 y c8. ¡Sus propias piezas lo encerraron!',
          hacer: [{ flecha: ['g5', 'd8'] }, { marcar: ['b8', 'c8'], tipo: 'zona' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c08-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rnb1kb1r/pp3ppp/2p5/4q3/4n3/3Q4/PPPB1PPP/2KR1BNR w kq - 0 9',
        objetivo: 'llega', destino: 'd8', solucion: ['d3d8'],
        enunciado: 'Las negras se comieron tu caballo. Mira la columna d: ¡regala la dama con jaque!',
        explicacion: 'Qd8+ es jaque, la torre de d1 la protege y el rey tiene que comérsela. Así empieza el mate.',
        pistas: { 'no-cumple-objetivo': 'Lleva la dama al final de la columna d, hasta d8.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c08-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rnbk1b1r/pp3ppp/2p5/4q3/4n3/8/PPPB1PPP/2KR1BNR w - - 0 10',
        objetivo: 'llega', destino: 'g5', solucion: ['d2g5'],
        enunciado: 'El rey negro se comió tu dama. Tu alfil de d2 tapa a la torre: muévelo con jaque.',
        explicacion: 'Bg5+ es jaque doble: el alfil y la torre de d1 atacan al rey a la vez.',
        pistas: { 'no-cumple-objetivo': 'Sube el alfil por la diagonal hasta g5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c08-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rnb2b1r/ppk2ppp/2p5/4q1B1/4n3/8/PPP2PPP/2KR1BNR w - - 2 11',
        objetivo: 'mate1', solucion: ['g5d8'],
        enunciado: 'El rey huyó a c7. ¡Da el mate con una pieza pequeña!',
        explicacion: 'Bd8 es mate: la torre lo protege y el rey no tiene casillas libres.',
        pistas: { 'no-cumple-objetivo': 'El alfil puede dar el mate yendo a la última fila.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Réti! Dama regalada, jaque doble y mate.' },
  ],
};
