// Trampas 12: Trampas de Holandesa, India de Rey y Benoni. Cuatro trampas, todas las ponen las blancas:
// 1) Holandesa, 1.d4 f5 2.Bg5 h6 3.Bh4 g5 4.Bg3 f4 5.e3 fxg3? 6.Qh5# (mate en la diagonal de la dama).
// 2) Holandesa, 1.d4 f5 2.Nc3 Nf6 3.Bg5 d5 4.Bxf6 exf6 5.e3 c6 6.Bd3 Qb6 7.a3 Qxb2? 8.Na4 (la dama queda atrapada).
// 3) India de Rey, 1.d4 Nf6 2.c4 g6 3.Nc3 Bg7 4.e4 d6 5.Nf3 O-O 6.h3 b6 7.Bd3 c5? 8.e5 dxe5 9.dxe5 Nfd7? 10.Be4 (cae la torre de a8).
// 4) Benoni, 1.d4 Nf6 2.c4 c5 3.d5 e6 4.Nc3 exd5 5.cxd5 Bd6 6.e4 Bc7? 7.d6! Ba5 8.e5 O-O 9.exf6 Qxf6 10.Be2 (el peón de d6 deja al rival sin aire).
// Fuentes PGN (cursos de Eric, solo jugadas, los textos son de Capi), consultadas con tools/explorar-apertura.mjs en el árbol de trampas (Mega Training Pack/Tactics/Traps):
//   - "700 Opening Traps by Bill Wall": Holandesa 2.Nc3 Nf6 3.Bg5 d5 4.Bxf6 exf6 5.e3 c6 6.Bd3 Qb6 7.a3 Qxb2 8.Na4; Holandesa 2.Bg5 h6 3.Bh4 g5 4.Bg3 f4 5.e3 h5 6.Bd3 Rh6;
//     India de Rey 6.h3 b6 7.Bd3 c5 8.e5 dxe5 9.dxe5 Nfd7 10.Be4; Benoni 5.cxd5 Bd6 6.e4 Bc7 7.d6 Ba5 (y 6.g3 Bc7 7.d6 Ba5).
//   - Gary Lane, "The Greatest Ever Chess Tricks and Traps": Holandesa 5.e3 e5 6.exf4 exf4 7.Bxf4 gxf4 8.Qh5+ Ke7 9.Qe5+ Kf7 10.Bc4+.
// Comprobado con Stockfish (prof. 16 a 18, una línea): trampa 1: 5…fxg3 6.Qh5# es mate en 1; 5…d6 6.exf4 deja ≈+2,7 (las blancas mejor, sin mate) y 5…e5 6.exf4 exf4 7.Bxf4 gxf4 8.Qh5+ Ke7 9.Qe5+ ≈+6,3.
// Trampa 2: 7…Qxb2 8.Na4 queda ≈+6,6 (la dama cae por torre y alfil como mucho); 7…g6 8.Nf3 Bd6 9.Ne2 Qc7 deja ≈+0,6.
// Trampa 3: 7…c5 8.e5 ≈+2,8; 8…dxe5 9.dxe5 Nfd7 10.Be4 queda ≈+6,1 y 9…Ne8 10.Be4 deja ≈+2,8 (mejor para las blancas, pero sin ganar material); 7…Nbd7 deja ≈+0,8.
// Trampa 4: 6…O-O 7.Bd3 Re8 8.Nf3 deja ≈+1,1; 6…Bc7 7.d6 ≈+4,5 (7…Ba5 8.e5 O-O 9.exf6 Qxf6 10.Be2 ≈+4,6); como 5…Bd6 es jugable, es una trampa que falla si el rival sabe.
// Lo que no sale de los PGN lo respalda solo Stockfish: 5…fxg3 6.Qh5#, 5…d6 6.exf4 y lo siguiente, 7…g6 8.Nf3, 9…Ne8 10.Be4, 7…Nbd7 8.Bc2, 6…O-O 7.Bd3, y de 7…Ba5 en adelante (8.e5 O-O 9.exf6 Qxf6 10.Be2).
// Las explicaciones de Capi son originales (CC BY 4.0). Los ejercicios al espejo (colores cambiados) lo dicen en su enunciado.

const FEN_ESPEJO_HOLANDESA_E3 = 'rn1qkbnr/ppp2ppp/4p1b1/3p1P2/6P1/7P/PPPPP3/RNBQKBNR w KQkq - 0 5'; // tras 5.e3, con colores cambiados
const FEN_ESPEJO_HOLANDESA_A3 = 'r2qk1nr/1pp2ppp/p1nbp3/3p4/3P1P2/1QP2P2/PP4PP/RNB1KB1R w KQkq - 0 7'; // tras 7.a3, con colores cambiados
const FEN_ESPEJO_INDIA_BD3 = 'r1bqk2r/pp3pp1/2nb1n1p/2ppp3/8/1P1P1NP1/P1P1PPBP/RNBQ1RK1 w kq - 1 7'; // tras 7.Bd3, con colores cambiados
const FEN_ESPEJO_BENONI_E4 = 'r1bqkbnr/pp3ppp/2n5/4p3/2Pp4/3B1N2/PP1P1PPP/RNBQK2R w KQkq - 0 6'; // tras 6.e4, con colores cambiados

export default {
  id: 'x12',
  numero: 12,
  titulo: 'Trampas de Holandesa, India de Rey y Benoni',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Trampas de Holandesa, India de Rey y Benoni',
      texto: 'Estas defensas dejan a las negras con peones adelantados y casillas débiles. Aprende cuatro golpes para castigarlas, y cómo evitarlos cuando te toque defender.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'x12-holandesa-mate',
      titulo: 'Holandesa: mate en h5',
      cabecera: 'Defensa Holandesa · trampa de las blancas · con blancas · peones centrales',
      lado: 'w',
      intro: 'En la Holandesa las negras juegan f5 y avanzan peones junto a su rey. Si te ofrecen cazar tu alfil, tú lo dejas caer: al capturarlo se abre la diagonal de tu dama y llega un mate. Llevas las blancas.',
      pasos: [
        {
          san: 'd4 f5',
          di: 'Las negras juegan f5: es la Defensa Holandesa. Quieren controlar la casilla e4, pero su rey queda con una diagonal abierta.',
          hacer: [{ marcar: ['f5'], tipo: 'zona' }],
        },
        {
          san: 'Bg5 h6',
          di: 'Tu alfil sale a g5, sin peones que lo estorben. Las negras lo atacan con h6 y quieren ahuyentarlo.',
          hacer: [{ flecha: ['h6', 'g5'] }],
        },
        {
          san: 'Bh4 g5',
          di: 'Retiras el alfil a h4. Las negras avanzan g5 para atraparlo, pero así debilitan a su propio rey: h5 y la diagonal quedan sin protección.',
          hacer: [{ marcar: ['g6', 'h5'], tipo: 'zona' }],
        },
        {
          san: 'Bg3 f4',
          di: 'Te vas a g3 y las negras atacan el alfil con f4. Con ese avance dejan abierta la diagonal que va de h5 al rey negro.',
          hacer: [{ flecha: ['f4', 'g3'] }, { marcar: ['f7', 'g6'], tipo: 'luz' }],
        },
        {
          san: 'e3',
          di: 'e3 deja el alfil en el aire y abre la diagonal de tu dama hacia h5. Si lo capturan, tienes un mate. Es un cebo.',
          hacer: [{ flecha: ['d1', 'h5'] }, { marcar: ['g3'], tipo: 'x' }],
          variantes: [
            {
              nombre: '¿Y si no cae? 5…d6',
              san: 'd6 exf4 Bf5 Bb5+ c6 Bd3 e6',
              di: 'Si las negras no capturan, tú comes el peón de f4 y quedas con un peón de más. No hay mate, pero su rey está muy debilitado.',
            },
            {
              nombre: '¿Y si 5…e5?',
              san: 'e5 exf4 exf4 Bxf4 gxf4 Qh5+ Ke7 Qe5+ Kf7 Bc4+',
              di: 'Es otra manera de perder: tras Bxf4 y gxf4, tu dama da jaque en h5 y luego en e5. El rey negro queda perseguido por todo el tablero.',
            },
          ],
        },
        {
          san: 'fxg3 Qh5#',
          di: 'Las negras capturan el alfil y tu dama da mate en h5. El rey no puede escapar: sus propios peones y piezas le tapan las casillas.',
          hacer: [{ marcar: ['h5'], tipo: 'sol' }, { flecha: ['h5', 'e8'] }],
        },
      ],
      final: 'mate',
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x12-e1', tipo: 'mueve', modo: 'ajedrez', fen: 'rnbqkbnr/ppppp3/7p/6p1/3P4/4P1p1/PPP2PPP/RN1QKBNR w KQkq - 0 6',
        objetivo: 'mate1', solucion: ['d1h5'],
        enunciado: '¡Aprovecha la trampa! Las negras capturaron tu alfil: da mate con la dama.',
        explicacion: 'Qh5#: nadie puede tapar ni capturar, y el rey no tiene casillas libres.',
        pistas: { 'no-cumple-objetivo': 'Tu dama sube por la diagonal abierta hasta h5.' },
      },
    },
    {
      tipo: 'linea',
      id: 'x12-holandesa-dama',
      titulo: 'Holandesa: dama atrapada',
      cabecera: 'Defensa Holandesa · trampa de las blancas · con blancas · peones centrales',
      lado: 'w',
      intro: 'En esta Holandesa cambias tu alfil por un caballo y luego dejas un peón sin protección. Si la dama negra se lo come, un salto de caballo la deja sin casillas seguras. Llevas las blancas.',
      pasos: [
        {
          san: 'd4 f5',
          di: 'Las negras juegan f5 y quieren controlar e4. Tú ocupas el centro con tu peón de dama.',
          hacer: [{ marcar: ['f5'], tipo: 'zona' }],
        },
        {
          san: 'Nc3 Nf6',
          di: 'Sacas el caballo de dama y las negras sacan el suyo. Los dos caballos miran hacia el centro.',
          hacer: [{ marcar: ['c3', 'f6'], tipo: 'luz' }],
        },
        {
          san: 'Bg5 d5',
          di: 'Tu alfil sale a g5 y presiona el caballo de f6. Las negras ocupan el centro con d5.',
          hacer: [{ flecha: ['g5', 'f6'] }],
        },
        {
          san: 'Bxf6 exf6',
          di: 'Cambias el alfil por el caballo. Las negras recapturan con el peón de e: sus peones quedan en f6 y f5, y su estructura pierde flexibilidad.',
          hacer: [{ marcar: ['f5', 'f6'], tipo: 'zona' }],
        },
        {
          san: 'e3 c6',
          di: 'e3 abre la diagonal de tu alfil de rey. Las negras juegan c6 y preparan la salida de su dama.',
          hacer: [{ marcar: ['e3'], tipo: 'sol' }],
        },
        {
          san: 'Bd3 Qb6',
          di: 'Tu alfil se coloca en d3. La dama negra sale a b6 y ataca el peón de b2, que no tiene ninguna protección.',
          hacer: [{ flecha: ['b6', 'b2'] }],
        },
        {
          san: 'a3',
          di: 'Dejas el peón de b2 como cebo. Si la dama lo captura, tu caballo salta a a4 y la ataca: parece un regalo, pero es una trampa.',
          hacer: [{ marcar: ['b2'], tipo: 'x' }, { marcar: ['a4'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '¿Y si no cae? 7…g6',
              san: 'g6 Nf3 Bd6 Ne2 Qc7',
              di: 'Si las negras no toman el peón y siguen jugando con calma, la partida queda pareja. La trampa falla si el rival no es goloso.',
            },
          ],
        },
        {
          san: 'Qxb2 Na4',
          di: 'La dama se come el peón y tu caballo salta a a4: ataca la dama y vigila sus escapes. En todas las casillas pierde la dama o la cambia por mucho menos.',
          hacer: [{ marcar: ['b2'], tipo: 'x' }, { flecha: ['a4', 'b2'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x12-e2', tipo: 'mueve', modo: 'ajedrez', fen: 'rnb1kb1r/pp4pp/2p2p2/3p1p2/3P4/P1NBP3/1qP2PPP/R2QK1NR w KQkq - 0 8',
        objetivo: 'llega', pieza: 'c3', destino: 'a4', solucion: ['c3a4'],
        enunciado: '¡Aprovecha la trampa! La dama se comió el peón: atácala con el caballo.',
        explicacion: 'Na4 ataca la dama y deja sin escapes seguros a la dama negra: ganas mucho material.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el caballo que está en c3.',
          'no-cumple-objetivo': 'Tu caballo salta a la casilla a4, al borde del tablero.',
        },
      },
    },
    {
      tipo: 'linea',
      id: 'x12-india-rey',
      titulo: 'India de Rey: golpe a la torre',
      cabecera: 'Defensa India de Rey, Variante Clásica · trampa de las blancas · con blancas · peones centrales',
      lado: 'w',
      intro: 'En la India de Rey las negras esperan con su alfil en g7. Si juegan b6 y c5 sin cuidado, el peón de e5 y tu alfil en e4 les cuestan la torre de a8. Llevas las blancas.',
      pasos: [
        {
          san: 'd4 Nf6',
          di: 'Ocupas el centro con d4 y las negras sacan el caballo de rey. Quieren atacar tu centro después, con calma.',
          hacer: [{ marcar: ['d4'], tipo: 'sol' }],
        },
        {
          san: 'c4 g6',
          di: 'Con c4 construyes un centro más grande. Las negras abren la casilla g7 para su alfil: es el fianchetto de la India de Rey.',
          hacer: [{ marcar: ['g7'], tipo: 'zona' }],
        },
        {
          san: 'Nc3 Bg7',
          di: 'Sacas el caballo de dama. El alfil negro se instala en g7, desde donde mirará la diagonal larga hacia tu torre de a1.',
          hacer: [{ flecha: ['g7', 'a1'] }],
        },
        {
          san: 'e4 d6',
          di: 'Con e4 tienes un centro enorme: peones en c4, d4 y e4. Las negras se preparan con d6 y esperan el momento de atacarlo.',
          hacer: [{ marcar: ['c4', 'd4', 'e4'], tipo: 'zona' }],
        },
        {
          san: 'Nf3 O-O',
          di: 'Sacas el caballo de rey, que también protege el centro. Las negras enrocan y su rey queda detrás del alfil de g7.',
          hacer: [{ marcar: ['g8', 'f8'], tipo: 'luz' }],
        },
        {
          san: 'h3 b6',
          di: 'h3 quita la casilla g4 al alfil negro. Las negras juegan b6 para sacar el alfil a b7, pero la torre de a8 queda con menos ayuda.',
          hacer: [{ marcar: ['b6', 'a8'], tipo: 'zona' }],
        },
        {
          san: 'Bd3',
          di: 'Tu alfil sale a d3 y protege el peón de e4. Si ese peón avanza, tu alfil quedará mirando hacia la torre de a8.',
          hacer: [{ flecha: ['d3', 'e4'] }],
          variantes: [
            {
              nombre: '¿Y si no cae? 7…Nbd7',
              san: 'Nbd7 Bc2 e5 d5 a5',
              di: 'Si las negras desarrollan el caballo de dama en vez de empujar c5, no hay trampa. Tú sigues con calma: la partida está casi igualada.',
            },
          ],
        },
        {
          san: 'c5 e5',
          di: 'Las negras empujan c5 y tú contestas con e5: ataca el caballo de f6 y abre una línea para tu alfil. ¡Es el golpe!',
          hacer: [{ marcar: ['e5'], tipo: 'sol' }, { flecha: ['e5', 'f6'] }],
        },
        {
          san: 'dxe5 dxe5',
          di: 'Las negras capturan en e5 y tú recapturas con el peón de d. El caballo de f6 sigue atacado, y tus piezas ya miran el centro.',
          hacer: [{ marcar: ['e5'], tipo: 'x' }],
          variantes: [
            {
              nombre: '¿Y si no cae? 9…Ne8',
              san: 'Ne8 Be4 Qxd1+ Kxd1 Nc7 Bg5',
              di: 'Si el caballo retrocede a e8, cambian las damas y no pierden material. Tú quedas mejor, pero no hay golpe ganador.',
            },
          ],
        },
        {
          san: 'Nfd7 Be4',
          di: 'El caballo salta a d7 para evitar la captura. ¡Be4! Ahora tu alfil ataca la torre de a8 y las negras no pueden salvar todo.',
          hacer: [{ flecha: ['e4', 'a8'] }, { marcar: ['a8'], tipo: 'x' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x12-e3', tipo: 'mueve', modo: 'ajedrez', fen: 'rnbq1rk1/p2nppbp/1p4p1/2p1P3/2P5/2NB1N1P/PP3PP1/R1BQK2R w KQ - 1 10',
        objetivo: 'llega', pieza: 'd3', destino: 'e4', solucion: ['d3e4'],
        enunciado: '¡Aprovecha la trampa! Lleva tu alfil a la casilla desde donde ataca la torre de a8.',
        explicacion: 'Be4 ataca la torre de a8 sin que nadie la proteja bien: las negras pierden material.',
        pistas: {
          'pieza-no-corresponde': 'Mueve tu alfil de d3.',
          'no-cumple-objetivo': 'El alfil de d3 avanza un paso hacia la derecha por la diagonal.',
        },
      },
    },
    {
      tipo: 'linea',
      id: 'x12-benoni',
      titulo: 'Benoni: el peón en d6',
      cabecera: 'Defensa Benoni · trampa de las blancas · con blancas · peones centrales',
      lado: 'w',
      intro: 'En la Benoni las negras aceptan un peón avanzado tuyo en d5. Si colocan el alfil en c7, tu peón salta a d6 y las deja sin aire: tienen que defender y tú ganas una pieza. Llevas las blancas.',
      pasos: [
        {
          san: 'd4 Nf6',
          di: 'Ocupas el centro con d4 y las negras sacan el caballo de rey. Quieren ir atacando tu centro poco a poco.',
          hacer: [{ marcar: ['d4'], tipo: 'sol' }],
        },
        {
          san: 'c4 c5',
          di: 'Sumas c4 y las negras contestan c5, golpeando tu peón de d4. Es el comienzo de la Defensa Benoni.',
          hacer: [{ flecha: ['c5', 'd4'] }],
        },
        {
          san: 'd5 e6',
          di: 'Empujas d5 y ganas espacio. Las negras atacan ese peón con e6: quieren cambiarlo para abrir el juego.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }, { flecha: ['e6', 'd5'] }],
        },
        {
          san: 'Nc3 exd5',
          di: 'Sacas el caballo y las negras capturan el peón. Si recapturas con el peón de c, tu peón de d5 seguirá lejos y ocupará mucho espacio.',
          hacer: [{ marcar: ['d5'], tipo: 'x' }],
        },
        {
          san: 'cxd5 Bd6',
          di: 'Recapturas con el peón de c. El alfil negro sale a d6: parece cómodo y no está mal, pero a veces acaba en una trampa.',
          hacer: [{ marcar: ['d6'], tipo: 'zona' }],
        },
        {
          san: 'e4',
          di: 'Con e4 armas un centro de dos peones. El alfil negro todavía tiene dos opciones: enrocar con calma o irse a c7, que es el error.',
          hacer: [{ marcar: ['d5', 'e4'], tipo: 'zona' }],
          variantes: [
            {
              nombre: '¿Y si no cae? 6…O-O',
              san: 'O-O Bd3 Re8 Nf3',
              di: 'Si las negras enrocan, el alfil sigue en d6 y no hay trampa. Tú te desarrollas y quedas con un poco más de espacio.',
            },
          ],
        },
        {
          san: 'Bc7 d6',
          di: 'El alfil negro se retira a c7 y tu peón salta a d6: ataca el alfil y mete una cuña muy incómoda en el campo rival.',
          hacer: [{ marcar: ['d6'], tipo: 'sol' }, { flecha: ['d6', 'c7'] }],
        },
        {
          san: 'Ba5 e5',
          di: 'El alfil huye a a5 y clava tu caballo. Tú empujas e5: ataca el caballo de f6 y gana tiempo.',
          hacer: [{ flecha: ['e5', 'f6'] }, { marcar: ['a5'], tipo: 'x' }],
        },
        {
          san: 'O-O exf6',
          di: 'Las negras enrocan y tú capturas el caballo de f6 con el peón. Estás ganando una pieza, y el peón de d6 sigue molestando.',
          hacer: [{ marcar: ['f6'], tipo: 'sol' }],
        },
        {
          san: 'Qxf6 Be2',
          di: 'La dama negra recupera un peón, pero tienes una pieza de más. Be2 prepara Nf3 y el enroque: desarrollas con calma y quedas mejor.',
          hacer: [{ marcar: ['e2'], tipo: 'luz' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x12-e4', tipo: 'mueve', modo: 'ajedrez', fen: 'rnbqk2r/ppbp1ppp/5n2/2pP4/4P3/2N5/PP3PPP/R1BQKBNR w KQkq - 1 7',
        objetivo: 'llega', pieza: 'd5', destino: 'd6', solucion: ['d5d6'],
        enunciado: '¡Aprovecha la trampa! Avanza el peón de d para atacar el alfil de c7.',
        explicacion: 'd6 ataca el alfil y mete una cuña que deja al rival muy incómodo.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el peón que está en d5.',
          'no-cumple-objetivo': 'El peón de d5 avanza una casilla.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: '¿Caes o no caes?',
      ejercicios: [
        {
          id: 'x12-e5', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ESPEJO_HOLANDESA_E3,
          objetivo: 'llega', pieza: 'd2', destino: 'd3', solucion: ['d2d3'],
          enunciado: '¿Caes? Al espejo: tú llevas las blancas. Capturar en g6 es mate: juega un paso de d.',
          explicacion: 'd3 es sólida. Con fxg6?, la dama rival da mate en h4.',
          pistas: { 'no-cumple-objetivo': 'El peón de d2 avanza una sola casilla.' },
        },
        {
          id: 'x12-e6', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ESPEJO_HOLANDESA_A3,
          objetivo: 'llega', pieza: 'g2', destino: 'g3', solucion: ['g2g3'],
          enunciado: '¿Caes? Al espejo: tú llevas las blancas. No captures en b7 con la dama: juega g3.',
          explicacion: 'g3 deja la partida pareja. Con Qxb7?, Na5 atrapa tu dama.',
          pistas: { 'no-cumple-objetivo': 'El peón de g2 avanza una sola casilla.' },
        },
        {
          id: 'x12-e7', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ESPEJO_INDIA_BD3,
          objetivo: 'llega', pieza: 'b1', destino: 'd2', solucion: ['b1d2'],
          enunciado: '¿Caes? Al espejo: tú llevas las blancas. c4 parece activo; saca el caballo a d2.',
          explicacion: 'Nbd2 es sólido. Con c4?, el rival rompe con e4 y su alfil ataca tu torre de a1.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el caballo de dama, el que está en b1.',
            'no-cumple-objetivo': 'El caballo de b1 salta a d2.',
          },
        },
        {
          id: 'x12-e8', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ESPEJO_BENONI_E4,
          objetivo: 'llega', pieza: 'e1', destino: 'g1', solucion: ['e1g1'],
          enunciado: '¿Caes? Al espejo: tú llevas las blancas. No retires el alfil a c2: enroca.',
          explicacion: 'O-O deja la partida pareja. Con Bc2?, el rival juega d3 y queda muy incómodo.',
          pistas: {
            'pieza-no-corresponde': 'Mueve tu rey, el que está en e1.',
            'no-cumple-objetivo': 'El rey se mueve dos casillas hacia la derecha: es el enroque corto.',
          },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Conoces cuatro trampas de Holandesa, India de Rey y Benoni! Pones la trampa y también sabes esquivarla.' },
  ],
};
