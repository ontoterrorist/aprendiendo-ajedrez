// Superaventura 2: Desarrolla rápido.
// Idea: antes de atacar, saca tus piezas (caballos y alfiles), enroca y no muevas dos veces la misma pieza sin motivo.
// Si el rival se queda atrás en desarrollo, tú puedes atacar con todo.
// Línea final: Shirov – Moiseenko, liga del campeonato de Finlandia 2016-17 (partida de 2017). Las jugadas salen del PGN del curso
// "The Method of Quick Development" (E. Atalik, Chessable 2021; capítulo 3), fragmento de la jugada 5 a la 19. El fichero del curso
// no trae fecha ni resultado, así que no se afirma el resultado. Lleva el color del que enseña la idea: las blancas.
// Comprobado con Stockfish: Ne4 (jugada 14), Bg5 (17) y f4 (19) son las mejores y la ventaja blanca crece hasta más de 5 peones.
// Las explicaciones de Capi son originales (CC BY 4.0).

const ITALIANA = 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4';

export default {
  id: 's02',
  numero: 2,
  titulo: 'Desarrolla rápido',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Desarrolla rápido',
      texto: 'Primero saca tus piezas. Después, ¡ataca con todo el ejército!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: ITALIANA,
      modo: 'suelta',
      pasos: [
        { di: 'Mira mis piezas: ya salieron un caballo y un alfil.', hacer: [{ marcar: ['f3', 'c4'], tipo: 'luz' }] },
        { di: 'Faltan el caballo de b1 y el alfil de c1. ¡A sacarlos!', hacer: [{ limpiar: true }, { marcar: ['b1', 'c1'], tipo: 'pista' }] },
        { di: 'Cada pieza que sale al juego es un soldado más.', hacer: [{ limpiar: true }, { mover: ['b1', 'c3'] }] },
        { di: 'Después enroco: mi rey se esconde y la torre entra a jugar.', hacer: [{ mover: ['e1', 'g1'] }] },
        { di: 'Y no muevo dos veces la misma pieza si puedo sacar otra.', hacer: [{ limpiar: true }, { marcar: ['c4'], tipo: 'x' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's02-e1', tipo: 'toca', modo: 'ajedrez', fen: ITALIANA,
        objetivo: 'toca', acepta: { lista: ['b1', 'c1'] }, solucion: ['b1'],
        enunciado: 'Toca un caballo o un alfil blanco que sigue en casa.',
        explicacion: 'El caballo de b1 y el alfil de c1 aún no salieron a jugar.',
        pistas: { 'toca-otra': 'Busca en la primera fila un caballo o un alfil que no se haya movido.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's02-e2', tipo: 'mueve', modo: 'ajedrez', fen: ITALIANA,
        objetivo: 'llega', pieza: 'b1', destino: 'c3', solucion: ['b1c3'],
        enunciado: 'Saca el caballo que sigue en b1: llévalo a c3.',
        explicacion: 'Ahora tus dos caballos y un alfil ya están en juego.',
        pistas: {
          'pieza-no-corresponde': 'Usa el caballo de b1. Salta en L.',
          'no-cumple-objetivo': 'Desde b1, el caballo salta hasta c3, delante de tu peón de c.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's02-e3', tipo: 'toca', modo: 'ajedrez',
        fen: 'r1b1k2r/ppp1qppp/2n4n/8/1bBpP3/1Q3N2/PP1N1PPP/R1B2RK1 w kq - 7 9',
        objetivo: 'toca', acepta: { lista: ['c8'] }, solucion: ['c8'],
        enunciado: 'Toca el alfil negro que todavía no salió a jugar.',
        explicacion: 'El alfil de c8 sigue en casa mientras las blancas ya enrocaron.',
        pistas: { 'toca-otra': 'Busca un alfil negro en la fila de arriba, junto a la dama.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Saca tus piezas',
      ejercicios: [
        {
          id: 's02-e4', tipo: 'mueve', modo: 'ajedrez',
          fen: 'rnbqk1nr/ppp2ppp/8/8/1bBpP3/5N2/PP3PPP/RNBQK2R w KQkq - 1 6',
          objetivo: 'llega', pieza: 'b1', destino: 'd2', solucion: ['b1d2'],
          enunciado: 'Te dan jaque. Tapa con el caballo de b1: ¡a d2!',
          explicacion: 'Tapas el jaque y sacas una pieza nueva al mismo tiempo.',
          pistas: { 'pieza-no-corresponde': 'Usa el caballo de b1. Salta en L.', 'no-cumple-objetivo': 'El caballo tapa el jaque desde la casilla d2.' },
        },
        {
          id: 's02-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1b1k2r/ppb1qppp/7n/n1p1P3/3p4/P2Q1N2/BP1N1PPP/R1B2RK1 w kq - 1 14',
          objetivo: 'llega', pieza: 'd2', destino: 'e4', solucion: ['d2e4'],
          enunciado: 'Saca el caballo de d2 al centro y libera a tu alfil de c1.',
          explicacion: 'Ne4 centraliza el caballo y abre la diagonal del alfil.',
          pistas: { 'pieza-no-corresponde': 'Usa el caballo de d2. Salta en L.', 'no-cumple-objetivo': 'Busca la casilla central e4.' },
        },
        {
          id: 's02-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1b1k2r/ppb1qppp/8/4P3/2QpN1n1/P4N2/1P3PPP/R1B2RK1 w kq - 1 17',
          objetivo: 'llega', pieza: 'c1', destino: 'g5', solucion: ['c1g5'],
          enunciado: 'Saca tu último alfil y ataca la dama negra.',
          explicacion: 'Bg5 entra al juego y ataca la dama de e7 de una vez.',
          pistas: { 'pieza-no-corresponde': 'Usa el alfil de c1. Va en diagonal.', 'no-cumple-objetivo': 'Busca la casilla g5, desde donde mira a la dama.' },
        },
        {
          id: 's02-e7', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1b1k2r/ppb2ppp/8/4q1B1/2QpN3/P7/1P3PPP/R4RK1 w kq - 0 19',
          objetivo: 'llega', pieza: 'f2', destino: 'f4', solucion: ['f2f4'],
          enunciado: 'Con todas tus piezas fuera, ataca la dama con un peón.',
          explicacion: 'f4 ataca la dama y ella tiene que dejar el centro.',
          pistas: { 'pieza-no-corresponde': 'Usa un peón. Está en la segunda fila.', 'no-cumple-objetivo': 'El peón de f2 avanza dos pasos y ataca la dama.' },
        },
      ],
    },
    // Línea real: Shirov – Moiseenko, 2017 (jugadas 5 a 19). Fuente: PGN del curso de Atalik (ver cabecera del archivo).
    {
      tipo: 'linea',
      id: 's02-linea',
      titulo: 'Las negras se quedan atrás',
      cabecera: 'Shirov – Moiseenko · Liga del campeonato de Finlandia, 2017',
      fen: 'rnbqkbnr/ppp2ppp/8/8/2ppP3/5N2/PP3PPP/RNBQKB1R w KQkq - 0 5',
      lado: 'w',
      intro: 'Una partida real de 2017: Alexei Shirov con blancas contra Vadim Moiseenko. Las negras mueven las mismas piezas una y otra vez y no enrocan. Las blancas sacan todo su ejército. Vemos 15 jugadas desde la quinta.',
      pasos: [
        {
          san: 'Bxc4 Bb4+',
          di: 'El alfil blanco recupera el peón y apunta a f7. Las negras sacan su alfil con jaque.',
          hacer: [{ flecha: ['c4', 'f7'] }],
        },
        {
          san: 'Nbd2 Nc6',
          di: 'Las blancas tapan el jaque y sacan un caballo a la vez. Las negras sacan su caballo a c6.',
          hacer: [{ marcar: ['d2'], tipo: 'sol' }],
        },
        {
          san: 'Qb3 Qe7',
          di: 'La dama se pone detrás del alfil y las dos apuntan a f7. La dama negra defiende esa casilla.',
          hacer: [{ flecha: ['b3', 'f7'] }],
        },
        {
          san: 'O-O Nh6',
          di: 'Las blancas enrocan: rey a salvo y torre al juego. Las negras ponen un caballo en h6, en el borde, para defender f7.',
          hacer: [{ marcar: ['h6'], tipo: 'x' }],
        },
        {
          san: 'Bd5 Na5',
          di: 'El alfil blanco salta a d5 y mira al caballo de c6. El caballo negro se va a a5, al borde otra vez, y ataca la dama.',
          hacer: [{ flecha: ['a5', 'b3'] }],
        },
        {
          san: 'Qd3 c6',
          di: 'La dama se aparta a d3. Con c6 las negras atacan el alfil de d5.',
          hacer: [{ flecha: ['c6', 'd5'] }],
        },
        {
          san: 'a3 Bd6',
          di: 'a3 ataca el alfil de b4. El alfil negro se retira a d6: ya es su segunda jugada con ese mismo alfil.',
          hacer: [{ flecha: ['a3', 'b4'] }],
        },
        {
          san: 'Ba2 c5',
          di: 'El alfil blanco se pone a salvo en a2 sin perder la diagonal. El peón negro avanza a c5 y vigila b4.',
          hacer: [{ flecha: ['a2', 'f7'] }],
        },
        {
          san: 'e5 Bc7',
          di: 'e5 ataca el alfil de d6. Se va a c7: ¡la tercera jugada con ese alfil! Las blancas ya tienen casi todo en juego.',
          hacer: [{ flecha: ['e5', 'd6'] }],
        },
        {
          san: 'Ne4 c4',
          di: 'El caballo sale al centro y libera al alfil de c1. Las negras empujan c4 para atacar la dama.',
          hacer: [{ marcar: ['e4'], tipo: 'sol' }, { flecha: ['c4', 'd3'] }],
        },
        {
          san: 'Bxc4 Nxc4',
          di: 'El alfil come el peón de c4 y el caballo negro recupera en c4.',
          hacer: [{ marcar: ['c4'], tipo: 'zona' }],
        },
        {
          san: 'Qxc4 Ng4',
          di: 'La dama blanca recupera en c4. El caballo negro salta a g4 y escapa del alfil de c1.',
          hacer: [{ flecha: ['c1', 'h6'] }],
        },
        {
          san: 'Bg5 Nxe5',
          di: 'El último alfil blanco sale a g5 y ataca la dama de e7. El caballo negro come el peón de e5.',
          hacer: [{ flecha: ['g5', 'e7'] }],
        },
        {
          san: 'Nxe5 Qxe5',
          di: 'Se cambian los caballos y la dama negra come en e5. El alfil de c8 sigue en casa y el rey negro, sin enrocar.',
          hacer: [{ marcar: ['c8', 'e8'], tipo: 'x' }],
        },
        {
          san: 'f4 Qa5',
          di: 'f4 echa la dama del centro y ella se va a a5, lejos de su rey. Las blancas tienen todas las piezas fuera y mucha ventaja.',
          hacer: [{ flecha: ['f4', 'e5'] }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes sacar tus piezas y atacar con ventaja!' },
  ],
};
