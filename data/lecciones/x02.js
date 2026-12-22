// Trampas 2: Trampas de la Italiana (1.e4 e5 2.Nf3 Nc6 3.Bc4).
// Trampa 1 – Blackburne-Shilling (pone la trampa: negras): 3…Nd4 4.Nxe5? Qg5 5.Nxf7?? Qxg2 6.Rf1 Qxe4+ 7.Be2 Nf3#. Respuesta correcta: 4.Nxd4 exd4 5.O-O.
// Trampa 2 – Hígado Frito (pone la trampa: blancas): 3…Nf6 4.Ng5 d5 5.exd5 Nxd5? 6.Nxf7 Kxf7 7.Qf3+ Ke6 8.Nc3 Ncb4 9.O-O c6 10.d4. Defensa correcta: 5…Na5.
// Trampa 3 – Castigo a 4…f5? en la Italiana (blancas): 3…Bc5 4.O-O f5? 5.d4 exd4 6.e5 d6 7.exd6 Qxd6 8.Re1 Nge7 9.Ng5 Ne5 10.Bf4 N7g6 11.Bxe5 Nxe5 12.Nf7.
// Fuentes PGN (explorador): "Trappy Repertoire for Black against 1.e4 and 1.d4" (Psilohead) y "The Greatest Ever Chess Tricks and Traps" (Lane) para la Blackburne-Shilling; "Short & Sweet: The Italian Game" para 4.Nxd4;
// "Chess Strategy – Move by Move" (Hunt), "The Greatest Ever Chess Tricks and Traps" (Lane), "Tournament Ready: The Opening" y "Short & Sweet: Gustafsson's 1.e4 e5" para el Hígado Frito y su defensa 5…Na5;
// "700 Opening Traps" (Wall) para la trampa del peón de f (una partida de 1857) y para 4…d6 5.d3 Bg4.
// Stockfish (prof. 18): 4.Nxe5 Qg5 ya deja a las negras algo mejor (−0,7) y 5.Nxf7?? pierde (Qxg2, mate en 1 tras 7.Be2); 4.Nxd4 exd4 5.O-O queda +1,4 para las blancas;
// Hígado Frito 5…Nxd5 6.Nxf7 queda +0,9 para las blancas; con 5…Na5 6.Bb5 c6 las negras igualan (0,0); 4…f5? 5.d4 queda +3,2 (y +8 tras 10…N7g6 11.Bxe5 Nxe5 12.Nf7).
// Se descartó la trampa 7.Bd2 Nxe4 8.Bxb4 Nxb4 9.Bxf7+ (el Giuoco Piano) porque Stockfish la deja igualada (+0,2): no es una trampa que gane material.
// Los ejercicios al espejo (tú abajo, como si fueras blancas) se marcan en el enunciado. Textos de Capi originales (CC BY 4.0).

export default {
  id: 'x02',
  numero: 2,
  titulo: 'Trampas de la Italiana',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Trampas de la Italiana',
      texto: 'Con el alfil en c4 y un caballo en f3 hay trampas para los dos bandos. Aprende a verlas.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'x02-blackburne',
      titulo: 'Trampa Blackburne-Shilling',
      cabecera: 'Trampa · Italiana, 3…Nd4 · con negras',
      lado: 'b',
      intro: 'Con 3...Nd4 ofreces el peón de e5 como cebo. Si las blancas lo toman y luego toman f7 con el caballo, tu dama baja con jaque y tu caballo da mate en f3. Solo funciona si el rival se deja llevar por la codicia.',
      pasos: [
        { san: 'e4 e5', di: 'Las dos partes ocupan el centro. Ahora las blancas desarrollan sus piezas.', hacer: [{ marcar: ['e4', 'e5'], tipo: 'luz' }] },
        { san: 'Nf3 Nc6', di: 'El caballo ataca e5 y tú lo defiendes con el caballo de b8. Es el inicio de casi cualquier apertura abierta.', hacer: [{ flecha: ['f3', 'e5'] }] },
        {
          san: 'Bc4 Nd4',
          di: 'Las blancas atacan f7 con el alfil. Tú juegas 3...Nd4, una jugada que parece tonta porque deja e5 sin defensa. Es el cebo: las blancas tienen dos caminos.',
          hacer: [{ marcar: ['d4'], tipo: 'sol' }, { marcar: ['e5'], tipo: 'objetivo' }],
          variantes: [
            { nombre: '¿Y si no cae? 4.Nxd4', san: 'Nxd4 exd4 O-O d6 c3 dxc3 Nxc3', di: 'La respuesta correcta es cambiar caballos: tras Nxd4 exd4 y O-O las blancas desarrollan con ventaja. Es la forma de no caer: no toques e5.' },
          ],
        },
        {
          san: 'Nxe5 Qg5',
          di: 'Las blancas muerden el cebo: toman e5. Tu dama sale a g5 y ataca el caballo y el peón de g2 a la vez. Las blancas deben defender con mucho cuidado.',
          hacer: [{ flecha: ['g5', 'e5'] }, { flecha: ['g5', 'g2'] }],
          variantes: [
            { nombre: '5.O-O: la defensa tranquila', san: 'O-O Qxe5 c3 Ne6 d4 Qxe4 Re1 Qh4', di: 'Enrocar y devolver el material con c3 es lo mejor. Las negras quedan ligeramente mejor según Stockfish: las blancas deberían haber jugado 4.Nxd4.' },
            { nombre: '5.Bxf7+: el contragolpe', san: 'Bxf7 Kd8 O-O Qxe5 c3 Ne6 d3 g6', di: 'El alfil toma f7 con jaque y el rey negro va a d8. Después de enrocar, la posición es pareja con algo más de actividad para las negras.' },
          ],
        },
        { san: 'Nxf7 Qxg2', di: 'Las blancas toman f7 con el caballo: atacan la torre y la dama. Pero tu dama toma g2: ahora ataca la torre de h1 y el peón de e4.', hacer: [{ marcar: ['f7'], tipo: 'x' }, { marcar: ['g2'], tipo: 'x' }] },
        { san: 'Rf1 Qxe4', di: 'La torre escapa a f1, pero tu dama toma el peón de e4 con jaque. Las blancas deben interponer: solo hay una opción.', hacer: [{ flecha: ['e4', 'e1'] }] },
        { san: 'Be2 Nf3', di: 'El alfil interpone y tu caballo salta a f3 con jaque: el rey no tiene casillas y nadie puede capturar el caballo. ¡Mate de la Blackburne-Shilling!', hacer: [{ marcar: ['f3'], tipo: 'sol' }, { marcar: ['e1'], tipo: 'x' }] },
      ],
      final: 'mate',
    },
    {
      tipo: 'linea',
      id: 'x02-higado',
      titulo: 'Ataque del Hígado Frito',
      cabecera: 'Trampa · Italiana, Dos Caballos 5…Nxd5? · con blancas',
      lado: 'w',
      intro: 'Es un ataque, no un mate: sacrificas un caballo en f7 y el rey negro sale a medio tablero. Las negras muerden el cebo si toman con el caballo en d5. Con precisión, tu ataque no para.',
      pasos: [
        { san: 'e4 e5', di: 'Centro y centro. Las dos partes ocupan el mismo espacio y se preparan para sacar caballos.', hacer: [{ marcar: ['e4', 'e5'], tipo: 'luz' }] },
        { san: 'Nf3 Nc6', di: 'El caballo ataca e5 y el rival lo defiende. Hasta aquí es un comienzo normal de la Italiana.', hacer: [{ flecha: ['f3', 'e5'] }] },
        { san: 'Bc4 Nf6', di: 'Tu alfil apunta a f7. Las negras sacan el caballo y atacan e4: es la Defensa de los Dos Caballos. Tú tienes un golpe especial.', hacer: [{ flecha: ['c4', 'f7'] }, { flecha: ['f6', 'e4'] }] },
        { san: 'Ng5 d5', di: 'El caballo salta a g5 y apunta también a f7: ya hay dos atacantes. Las negras responden con ...d5: atacan tu alfil y abren la salida de su alfil de c8.', hacer: [{ flecha: ['g5', 'f7'] }, { marcar: ['f7'], tipo: 'objetivo' }] },
        {
          san: 'exd5',
          di: 'Tomas en d5. Las negras tienen dos formas de recapturar: con el caballo (la trampa) o con la jugada ...Na5, que es la defensa correcta.',
          hacer: [{ marcar: ['d5'], tipo: 'x' }],
          variantes: [
            { nombre: '¿Y si no cae? 5…Na5', san: 'Na5 Bb5 c6 dxc6 bxc6 Be2 h6 Nf3 e4 Ne5 Bd6', di: 'Con ...Na5 las negras amenazan tu alfil y, tras Bb5 c6, recuperan el peón con juego igual. Es la defensa más fiable: sin riesgo.' },
          ],
        },
        { san: 'Nxd5 Nxf7', di: 'Las negras recapturan con el caballo: ese es el error. Tu caballo toma f7 y amenaza la dama y la torre: ¡el famoso sacrificio!', hacer: [{ marcar: ['f7'], tipo: 'x' }, { flecha: ['f7', 'd8'] }, { flecha: ['f7', 'h8'] }] },
        { san: 'Kxf7 Qf3', di: 'El rey toma el caballo. La dama sale a f3 con jaque y atacando el caballo de d5: el rey negro tiene que moverse y su caballo está en peligro.', hacer: [{ flecha: ['f3', 'f7'] }, { flecha: ['f3', 'd5'] }] },
        { san: 'Ke6 Nc3', di: 'El rey sale a e6: está en medio del tablero. Tú desarrollas el caballo y atacas el caballo de d5 una vez más. Las negras tienen que defenderse con mucho cuidado.', hacer: [{ marcar: ['e6'], tipo: 'x' }, { flecha: ['c3', 'd5'] }] },
        { san: 'Ncb4 O-O', di: 'Las negras defienden con ...Ncb4. Tú enrocas y traes la torre al juego: tu rey está a salvo y el negro sigue en el centro.', hacer: [{ marcar: ['g1'], tipo: 'luz' }] },
        { san: 'c6 d4', di: 'Las negras defienden d5 con ...c6. Tú abres el centro con d4: tus piezas están activas y su rey, en peligro. Stockfish: ventaja práctica para las blancas.', hacer: [{ marcar: ['d4'], tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'linea',
      id: 'x02-peon-f',
      titulo: 'Castigo al peón de f',
      cabecera: 'Trampa · Italiana, 4…f5? · con blancas',
      lado: 'w',
      intro: 'Si las negras juegan ...f5 para atacar tu peón de e4, debilitan su rey. Tú respondes con d4 y e5, abres el centro y tu caballo llega a g5 y f7 con una horquilla. Una trampa de partida real.',
      pasos: [
        { san: 'e4 e5', di: 'Peones al centro. Todavía nadie ha hecho nada especial.', hacer: [{ marcar: ['e4', 'e5'], tipo: 'luz' }] },
        { san: 'Nf3 Nc6', di: 'Tu caballo ataca e5 y su caballo lo defiende.', hacer: [{ flecha: ['f3', 'e5'] }] },
        { san: 'Bc4 Bc5', di: 'Alfil a c4 y las negras copian con ...Bc5: la Italiana clásica. Los dos alfiles apuntan al rey rival.', hacer: [{ flecha: ['c4', 'f7'] }, { flecha: ['c5', 'f2'] }] },
        {
          san: 'O-O',
          di: 'Enrocas pronto. Las negras deben desarrollar sus piezas con calma. Si juegan ...f5 para atacar e4, se debilitan: es la trampa.',
          hacer: [{ marcar: ['g1'], tipo: 'luz' }],
          variantes: [
            { nombre: '¿Y si no cae? 4…d6', san: 'd6 d3 Bg4 c3', di: 'Con ...d6 el rival desarrolla con calma y no regala nada. La posición queda equilibrada: así se evita la trampa.' },
          ],
        },
        { san: 'f5 d4', di: '...f5 ataca e4, pero deja al rey negro sin la protección del peón de f. Tú respondes con d4: ataca el alfil de c5 y el peón de e5 a la vez.', hacer: [{ marcar: ['f5'], tipo: 'x' }, { flecha: ['d4', 'c5'] }] },
        { san: 'exd4 e5', di: 'Las negras toman en d4. Tú avanzas e5: abres la columna e para tu torre y el centro negro queda desorganizado.', hacer: [{ marcar: ['e5'], tipo: 'sol' }] },
        { san: 'd6 exd6', di: 'Las negras intentan aguantar con ...d6. Tomas el peón de d6 y abres más líneas: la columna e queda libre para tus piezas.', hacer: [{ marcar: ['d6'], tipo: 'x' }] },
        { san: 'Qxd6 Re1', di: 'La dama toma d6. Tu torre ocupa la columna e: el rey negro está atrapado en el centro y ya no puede enrocar fácilmente.', hacer: [{ flecha: ['e1', 'e8'] }] },
        { san: 'Nge7 Ng5', di: 'El caballo negro cubre el rey desde e7. Tu caballo salta a g5: amenaza f7 y h7, y toda la defensa negra queda en problemas.', hacer: [{ flecha: ['g5', 'f7'] }, { flecha: ['g5', 'h7'] }] },
        { san: 'Ne5 Bf4', di: 'El caballo negro llega a e5. Tu alfil sale a f4 y ataca el caballo de e5 y, detrás de él, la dama de d6: hay dos amenazas a la vez.', hacer: [{ flecha: ['f4', 'e5'] }, { flecha: ['f4', 'd6'] }] },
        { san: 'N7g6 Bxe5', di: 'Las negras defienden con N7g6, pero tu alfil toma el caballo de e5 y abre las líneas: tu torre y tu caballo apuntan a f7.', hacer: [{ marcar: ['e5'], tipo: 'x' }] },
        { san: 'Nxe5 Nf7', di: 'Tras ...Nxe5, tu caballo salta a f7 con horquilla a la dama y a la torre. Stockfish: ventaja decisiva para las blancas. ¡La trampa funciona!', hacer: [{ marcar: ['f7'], tipo: 'sol' }, { flecha: ['f7', 'd6'] }, { flecha: ['f7', 'h8'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x02-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rnbqkr2/ppppbp1p/8/3NQ3/8/8/PPPP1nPP/R1B1KBNR w KQq - 1 7',
        objetivo: 'mate1', solucion: ['d5f6'],
        enunciado: '¡Aprovecha la trampa, al espejo (tú abajo)! El rival tomó dos cebos: da mate con el caballo.',
        explicacion: 'El caballo salta a f6 con jaque; el rey está encerrado por sus propias piezas. ¡Blackburne-Shilling!',
        pistas: { 'no-cumple-objetivo': 'Un salto de caballo da el jaque y no hay nadie que lo capture.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x02-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bqkb1r/ppp2ppp/2n5/3np1N1/2B5/8/PPPP1PPP/RNBQK2R w KQkq - 0 6',
        objetivo: 'llega', pieza: 'g5', destino: 'f7', solucion: ['g5f7'],
        enunciado: '¡Aprovecha la trampa! Las negras recapturaron en d5 con el caballo: sacrifica el tuyo en f7.',
        explicacion: 'Nxf7 amenaza la dama y la torre; si el rey toma, Qf3+ gana tiempo y deja al rey en el centro.',
        pistas: { 'pieza-no-corresponde': 'Usa el caballo que está en g5.', 'no-cumple-objetivo': 'El caballo salta a la casilla de f7, junto al rey.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x02-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bqk1nr/pppp2pp/2n5/2b1pp2/2B1P3/5N2/PPPP1PPP/RNBQ1RK1 w kq - 0 5',
        objetivo: 'llega', pieza: 'd2', destino: 'd4', solucion: ['d2d4'],
        enunciado: '¡Aprovecha la trampa! Las negras jugaron ...f5 y debilitaron su rey: abre el centro.',
        explicacion: 'd4 ataca el alfil de c5 y el peón de e5: el rey negro, sin la protección del peón de f, está en peligro.',
        pistas: { 'pieza-no-corresponde': 'Usa el peón de dama, el de la columna d.', 'no-cumple-objetivo': 'El peón de dama avanza dos casillas.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: '¿Caes o no caes?',
      ejercicios: [
        {
          id: 'x02-e4', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1bqkbnr/pppp1ppp/8/4p3/2BnP3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
          objetivo: 'captura', destino: 'd4', solucion: ['f3d4'],
          enunciado: 'Las negras jugaron ...Nd4. No muerdas el cebo de e5: toma el caballo con el tuyo.',
          explicacion: 'Nxd4 evita la Blackburne-Shilling: cambias el caballo molesto y mantienes una pequeña ventaja.',
          pistas: { 'no-cumple-objetivo': 'No tomes el peón de e5: toma el caballo que acaba de saltar al centro.' },
        },
        {
          id: 'x02-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: 'rnbqk2r/pppp1ppp/8/2b5/3pP1n1/2N2N2/PPP2PPP/R1BQKB1R w KQkq - 0 5',
          objetivo: 'llega', pieza: 'c3', destino: 'a4', solucion: ['c3a4'],
          enunciado: 'Hígado Frito al espejo (tú abajo): su caballo amenaza f2. No tomes con el de f3: salta con el de c3.',
          explicacion: 'Na4 es la defensa segura: ataca el alfil rival y evita la trampa del caballo en f2.',
          pistas: { 'pieza-no-corresponde': 'Usa el caballo de la dama, el de c3.', 'no-cumple-objetivo': 'El caballo salta al borde del tablero, por el flanco de dama.' },
        },
        {
          id: 'x02-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: 'rnbq1rk1/pppp1ppp/5n2/2b1p3/2B1P3/2N5/PPPP1PPP/R1BQK1NR w KQ - 5 4',
          objetivo: 'llega', pieza: 'g1', destino: 'f3', solucion: ['g1f3'],
          enunciado: 'Al espejo (tú abajo): el rival enrocó. Desarrolla tu caballo de rey, sin jugadas arriesgadas.',
          explicacion: 'Nf3 es la jugada natural: desarrolla y ataca el peón central sin debilitar tu rey.',
          pistas: { 'pieza-no-corresponde': 'Usa el caballo de la casilla g1.', 'no-cumple-objetivo': 'El caballo sale hacia el centro, junto al peón de la columna f.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Reconoces las trampas de la Italiana! Ahora pon las tuyas y no caigas en las del rival.' },
  ],
};
