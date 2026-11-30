// Partida clásica 9: Edward Lasker – Sir George Thomas, Londres 1912 (1-0). Sacrificio de dama y mate con el rey a pie.
// Fuente de las jugadas: tools/buscar-partida.mjs sobre los PGN de la carpeta de Eric (tres versiones, todas de 18 jugadas y todas
// terminan 18.Kd2#): "Starting Out: The Dutch Defence" (N. McDonald, Everyman 2005), "Advanced Tactics & Combinations" (Toufighi, cap. 17)
// y perle.pgn (cabecera "London (E.V), 1912"). Las versiones difieren solo en el orden de las primeras jugadas (llegan a la misma posición);
// aquí va el de perle.pgn, que coincide con McDonald en 2.e4 fxe4 y con Toufighi en 7.Nf3 b6 8.Ne5 O-O 9.Bd3.
// Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c09',
  numero: 9,
  titulo: 'Lasker – Thomas',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Lasker – Thomas',
      texto: 'Londres, 1912. Edward Lasker contra Sir George Thomas: una dama regalada y un rey negro que cruza medio tablero.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c09-linea',
      titulo: 'El viaje del rey',
      cabecera: 'Edward Lasker – Sir George Thomas · Londres, 1912',
      lado: 'w',
      final: 'mate',
      intro: 'Partida completa: 18 jugadas por bando y termina en mate. Tú llevas las blancas, las de Lasker. Mira cómo una dama regalada manda al rey negro a dar un larguísimo paseo. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'd4 f5',
          di: 'Las blancas abren con el peón de dama. Las negras contestan f5, la defensa Holandesa: vigila la casilla e4, pero deja un poco abierta la casa de su rey.',
        },
        {
          san: 'e4 fxe4',
          di: 'Las blancas ofrecen un peón: eso se llama gambito, regalar algo pequeño para ganar piezas activas. Las negras lo aceptan.',
        },
        {
          san: 'Nc3 Nf6',
          di: 'El caballo apunta a e4 para recuperar el peón. Las negras lo defienden sacando su caballo a f6.',
          hacer: [{ flecha: ['c3', 'e4'] }],
        },
        {
          san: 'Bg5 e6',
          di: 'El alfil clava el caballo de f6: si se mueve, el alfil ataca la dama. Las negras juegan e6 para abrirle camino a su alfil de f8.',
          hacer: [{ flecha: ['g5', 'd8'] }],
        },
        {
          san: 'Nxe4 Be7',
          di: 'Las blancas recuperan el peón y el caballo queda fuerte en e4. El alfil de e7 defiende al caballo de f6.',
        },
        {
          san: 'Bxf6 Bxf6',
          di: 'El alfil se cambia por el caballo de f6, un buen defensor del rey negro. Quitar defensores es parte del plan.',
        },
        {
          san: 'Nf3 b6',
          di: 'Sale el caballo de g1. Las negras preparan b6 para colocar su alfil en la diagonal larga.',
        },
        {
          san: 'Ne5 O-O',
          di: 'El caballo salta a e5: ningún peón negro puede echarlo de ahí. Las negras enrocan y creen que su rey ya está a salvo.',
          hacer: [{ flecha: ['f3', 'e5'] }],
        },
        {
          san: 'Bd3 Bb7',
          di: 'El alfil de d3 apunta a h7, pero el caballo de e4 le tapa el camino. Esa pieza tapando es un arma escondida: cuando se mueva, ¡se destapa el ataque!',
          hacer: [{ flecha: ['d3', 'h7'] }, { marcar: ['h7'], tipo: 'objetivo' }],
        },
        {
          san: 'Qh5 Qe7',
          di: 'La dama llega a h5 y apunta a h7, un peón que solo defiende el rey. Las negras llevan la dama a e7 sin ver lo que viene.',
          hacer: [{ flecha: ['h5', 'h7'] }],
        },
        {
          san: 'Qxh7+ Kxh7',
          di: '¡Dama al sacrificio! Qxh7+ es jaque y el rey se la come. Pero así queda en h7, justo en la mira del alfil, listo para un golpe doble.',
          hacer: [{ flecha: ['h5', 'h7'] }],
        },
        {
          san: 'Nxf6+',
          di: '¡Jaque doble! El caballo ataca desde f6 y, al salir de e4, destapa el alfil de d3, que también da jaque. Además se come el alfil de f6.',
          hacer: [{ flecha: ['e4', 'f6'] }, { flecha: ['d3', 'h7'] }],
        },
        {
          san: 'Kh6 Neg4+',
          di: 'El rey se va a h6. Neg4+ lo ataca con el otro caballo (el de e5): ahora solo le queda una casilla, g5. Y empieza su viaje.',
          hacer: [{ flecha: ['e5', 'g4'] }],
        },
        {
          san: 'Kg5 h4+',
          di: 'El rey avanza a g5. El peón h4 da jaque: ¡los peones también atacan! Otra vez solo hay una salida, f4.',
          hacer: [{ flecha: ['h3', 'h4'] }],
        },
        {
          san: 'Kf4 g3+',
          di: 'El rey ya está en medio del tablero, en f4. Otro peón da jaque con g3 y lo empuja a f3, la única casilla libre.',
        },
        {
          san: 'Kf3 Be2+',
          di: 'El rey negro llegó a f3, ¡muy lejos de casa! El alfil retrocede a e2 con jaque y solo deja libre la casilla g2.',
          hacer: [{ flecha: ['d3', 'e2'] }],
        },
        {
          san: 'Kg2 Rh2+',
          di: 'El rey entra en g2 y la torre da jaque desde h2, protegida por el caballo de g4. La única salida es g1, la esquina.',
          hacer: [{ flecha: ['h1', 'h2'] }],
        },
        {
          san: 'Kg1 Kd2#',
          di: 'Kd2 mueve al rey blanco y destapa la torre de a1: jaque. Las casillas f1, f2, g2 y h1 están vigiladas y la torre de h2 está protegida. ¡Mate!',
          hacer: [{ flecha: ['a1', 'g1'] }, { marcar: ['f1', 'f2', 'g2', 'h1'], tipo: 'zona' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c09-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rn3rk1/pbppq1pp/1p2pb2/4N2Q/3PN3/3B4/PPP2PPP/R3K2R w KQ - 6 11',
        objetivo: 'captura', destino: 'h7', solucion: ['h5h7'],
        enunciado: 'Tu alfil de d3 apunta a h7 por detrás de tu caballo de e4. ¡Regala la dama en h7 con jaque!',
        explicacion: 'Qxh7+ y el rey la come. Después Nxf6+ será un jaque doble.',
        pistas: { 'no-cumple-objetivo': 'La dama de h5 puede comerse un peón negro que solo defiende el rey.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c09-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rn3r2/pbppq1p1/1p2pN2/8/3P2NP/6P1/PPP1BP1R/R3K1k1 w Q - 5 18',
        objetivo: 'mate1', solucion: ['e1d2', 'e1c1'],
        enunciado: 'El rey negro llegó hasta g1. ¡Da el mate con tu propio rey!',
        explicacion: 'Kd2 destapa la torre de a1: jaque y mate. Enrocar largo también vale: la torre llega a d1.',
        pistas: { 'no-cumple-objetivo': 'Mueve el rey para que la torre de a1 pueda ver g1.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Lasker! Dama regalada, jaque doble y mate con el rey.' },
  ],
};
