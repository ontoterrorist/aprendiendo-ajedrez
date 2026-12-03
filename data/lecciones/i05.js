// Apertura media 5: Alapin y Rossolimo (anti-sicilianas, con blancas).
// Línea 1 (Alapin 2…Nf6): 1.e4 c5 2.c3 Nf6 3.e5 Nd5 4.d4 cxd4 5.Nf3 Nc6 6.cxd4 d6 7.Bc4 Nb6 8.Bb3 dxe5 9.d5 Na5 10.Nc3 Nxb3 11.Qxb3 e6 12.Nxe5 Be7 · peones centrales.
//   Fuentes: curso "Understanding Chess Openings 1.e4" (lección Alapin 2.c3 …Nf6), "Dangerous Weapons: The Anti-Sicilians" (8.Bb5) y "Short & Sweet: The Taimanov Sicilian" (4.Nf3).
// Línea 2 (Alapin 2…d5): 2.c3 d5 3.exd5 Qxd5 4.d4 Nf6 5.Nf3 e6 6.Na3 Qd8 7.Nc4 Nc6 8.Be3 Nd5 9.Bd3 Be7 10.dxc5 Nxe3 11.Nxe3 Bxc5 12.Qe2 O-O · peones centrales.
//   Fuente: curso "The High Pressure Alapin Sicilian" (Christiansen), incluidas las variantes 5…Bg4, 5…Nc6 y 6…Nc6.
// Línea 3 (Rossolimo 3…g6): 2.Nf3 Nc6 3.Bb5 g6 4.Bxc6 bxc6 5.O-O Bg7 6.Re1 Nf6 7.e5 Nd5 8.c4 Nc7 9.b3 O-O 10.Bb2 d6 11.exd6 exd6 12.Bxg7 Kxg7 · fianchetto.
//   Fuentes: "How to beat the Sicilian defence" (Jones: 6…e5 y 6…Nh6), "Dangerous Weapons: The Anti-Sicilians" y "Opening Trends in Sicilian" (Avrukh: 3…e6), Marin ("Learn the Endgame with Ulf Andersson": 9.d4).
// Stockfish (prof. 16): todas las posiciones finales de las líneas y de las variantes quedan entre −0,0 y +0,8, es decir, parejas o con ligera ventaja blanca.
// Nota: la línea "3…e6 4.O-O Nge7 5.Re1 a6 6.Bf1" propuesta al encargar la lección no aparece en los PGN y se reemplazó por la línea de Avrukh 5…Nd4.
// Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'i05',
  numero: 5,
  titulo: 'Alapin y Rossolimo',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Alapin y Rossolimo',
      texto: 'Dos formas de jugar contra la Siciliana sin meterte en la teoría más pesada.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'i05-alapin-nf6',
      titulo: 'Alapin: 2.c3 contra 2…Nf6',
      cabecera: 'Siciliana Alapin · 2…Nf6 · con blancas · peones centrales',
      lado: 'w',
      intro: 'Con las blancas, tú eliges cómo enfrentar la Siciliana. Con 2.c3 preparas d4 para armar un centro firme de peones, sin entrar en la teoría más pesada. Las negras responderán solas.',
      pasos: [
        {
          san: 'e4 c5',
          di: 'Abres con el peón de rey y las negras responden con la Siciliana: ...c5 vigila la casilla d4. Tú no tienes por qué jugar el camino clásico.',
          hacer: [{ flecha: ['c5', 'd4'] }, { marcar: ['d4'], tipo: 'objetivo' }],
        },
        {
          san: 'c3 Nf6',
          di: 'Esta es la Alapin: c3 prepara d4 con un peón que lo protege. El caballo negro sale a f6 y ataca tu peón de e4.',
          hacer: [{ marcar: ['c3'], tipo: 'sol' }, { flecha: ['f6', 'e4'] }],
        },
        {
          san: 'e5 Nd5',
          di: 'Empujas e5: atacas al caballo y ganas espacio. El caballo negro salta a d5, en el centro, y ahora tú preparas d4.',
          hacer: [{ flecha: ['e5', 'f6'] }, { marcar: ['d5'], tipo: 'pista' }],
          variantes: [
            {
              nombre: '4.Nf3: sacar el caballo primero',
              san: 'Nf3 e6 d4 cxd4 cxd4 d6 Nc3 Nxc3 bxc3 Qc7 Bd2 Nd7',
              di: 'También puedes jugar Nf3 antes de d4. Si las negras cambian caballos en c3, recapturas con el peón de b y conservas un centro fuerte, con peones en c3, d4 y e5.',
            },
          ],
        },
        {
          san: 'd4 cxd4',
          di: '¡Dos peones en el centro: d4 y e5! Las negras capturan en d4 para deshacer tu centro. No te preocupes: recuperarás ese peón enseguida.',
          hacer: [{ marcar: ['d4', 'e5'], tipo: 'sol' }],
        },
        {
          san: 'Nf3 Nc6',
          di: 'Sacas el caballo y apuntas otra vez a d4. Las negras defienden con su caballo de c6; luego recuperarás el peón con cxd4.',
          hacer: [{ flecha: ['f3', 'd4'] }, { flecha: ['c6', 'd4'] }],
        },
        {
          san: 'cxd4 d6',
          di: 'El peón de c3 recupera en d4, apoyado por el caballo. Las negras atacan tu peón de e5 con ...d6 para romper tu cadena de peones.',
          hacer: [{ marcar: ['d4', 'e5'], tipo: 'sol' }, { flecha: ['d6', 'e5'] }],
        },
        {
          san: 'Bc4 Nb6',
          di: 'El alfil sale a c4 y ataca al caballo de d5: tiene que moverse. Aquí se va a b6 y, a su vez, amenaza a tu alfil. Tú ya tienes más espacio.',
          hacer: [{ flecha: ['c4', 'd5'] }],
          variantes: [
            {
              nombre: '8.Bb5: la otra jugada de alfil',
              san: 'Bb5 dxe5 Nxe5 Bd7 Nxd7 Qxd7 Nc3 e6 O-O',
              di: 'Con Bb5 clavas el caballo de c6 contra el rey. Tras ...dxe5 y Nxe5, ...Bd7 deshace la clavada y llegan los cambios en d7. Stockfish ve la posición pareja.',
            },
          ],
        },
        {
          san: 'Bb3 dxe5',
          di: 'El alfil se retira a b3 y sigue mirando hacia f7. Las negras capturan en e5. Ahora viene un golpe de peón que te dará espacio.',
          hacer: [{ flecha: ['b3', 'f7'] }],
        },
        {
          san: 'd5 Na5',
          di: 'd5 empuja al caballo de c6 y gana mucho espacio en el centro. El caballo negro salta a a5 para cambiarte el alfil de b3, la pieza más peligrosa.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }, { flecha: ['a5', 'b3'] }],
        },
        {
          san: 'Nc3',
          di: 'Desarrollas el caballo de b1: apoya el peón de d5 y vigila e4. Si las negras cambian en b3, recapturarás con la dama.',
          hacer: [{ marcar: ['c3'], tipo: 'luz' }],
          variantes: [
            {
              nombre: '10…f6: defender el peón de e5',
              san: 'f6 O-O g6 Be3 Bf5',
              di: 'Si las negras juegan ...f6 para defender el peón, tú enrocas y sigues desarrollando con Be3. Tienes algo más de espacio, aunque la partida está equilibrada.',
            },
          ],
        },
        {
          san: 'Nxb3 Qxb3',
          di: 'Las negras cambian el alfil; recapturas con la dama, que queda muy activa y presiona al caballo de b6. Aún no enrocaste, pero tienes la iniciativa.',
          hacer: [{ flecha: ['b3', 'b6'] }],
        },
        {
          san: 'e6 Nxe5',
          di: 'Las negras juegan ...e6 para atacar tu peón de d5 y liberar su alfil. Tú recuperas el peón de e5 con el caballo, que queda firme en el centro.',
          hacer: [{ marcar: ['e5'], tipo: 'sol' }],
        },
        {
          san: 'Be7',
          di: 'Las negras desarrollan su alfil y la partida queda equilibrada. Tú tienes un caballo central y mucho espacio, pero ojo: tu rey todavía no enrocó.',
          hacer: [{ marcar: ['e5'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'i05-alapin-d5',
      titulo: 'Alapin: 2.c3 contra 2…d5',
      cabecera: 'Siciliana Alapin · 2…d5 · con blancas · peones centrales',
      lado: 'w',
      intro: 'La otra respuesta común a 2.c3 es ...d5: las negras golpean tu centro de inmediato. Tú cambias peones, ganas tiempos contra la dama y mantienes un centro sano.',
      pasos: [
        {
          san: 'e4 c5',
          di: 'La misma entrada: peón de rey y respuesta siciliana. Recuerda que en la Alapin tú vas a jugar c3 para preparar d4.',
          hacer: [{ marcar: ['d4'], tipo: 'objetivo' }],
        },
        {
          san: 'c3 d5',
          di: 'Con ...d5 las negras atacan tu peón de e4 y quieren abrir el juego antes de que armes tu centro. Tú respondes cambiando peones.',
          hacer: [{ flecha: ['d5', 'e4'] }],
        },
        {
          san: 'exd5 Qxd5',
          di: 'Cambias el peón de e4 por el de d5. La dama negra sale temprano al centro: una pieza valiosa que será blanco de tus ataques.',
          hacer: [{ marcar: ['d5'], tipo: 'x' }],
        },
        {
          san: 'd4 Nf6',
          di: 'Ahora sí: d4 construye tu centro y lleva la lucha al peón de c5. El caballo sale a f6, pero la dama sigue expuesta: podrás ganar tiempos con tus piezas.',
          hacer: [{ marcar: ['d4'], tipo: 'sol' }, { flecha: ['d4', 'c5'] }],
        },
        {
          san: 'Nf3',
          di: 'Sacas el caballo hacia el centro. Las negras pueden seguir con ...e6 (la línea principal), ...Bg4 o ...Nc6. Mira las dos últimas en las variantes.',
          hacer: [{ marcar: ['f3'], tipo: 'luz' }],
          variantes: [
            {
              nombre: '5…Bg4: clavar el caballo',
              san: 'Bg4 Nbd2 Nc6 dxc5 Qxc5 h3 Bh5',
              di: 'Con ...Bg4 las negras clavan tu caballo contra la dama. Tú sacas el otro caballo a d2, capturas en c5 y luego h3 pregunta al alfil qué quiere hacer.',
            },
            {
              nombre: '5…Nc6: presionar d4',
              san: 'Nc6 dxc5 Qxc5 Na3 e5 Nb5 Qe7 Be3 a6 Qa4 Bf5 O-O-O',
              di: 'Si ...Nc6, capturas en c5 y llevas el caballo a b5 para atacar a7 y c7. Con Be3 y Qa4 sigues ganando tiempos y enrocas largo.',
            },
          ],
        },
        {
          san: 'e6 Na3',
          di: 'Esta es la idea: Na3 prepara el salto a c4 para atacar a la dama. Es un caballo en el borde, pero allí va hacia una casilla excelente.',
          hacer: [{ flecha: ['a3', 'c4'] }],
          variantes: [
            {
              nombre: '6…Nc6: cambiar en d4',
              san: 'Nc6 Be3 cxd4 Nb5 Qd8 Nbxd4 Nd5 Nxc6 bxc6 Bd2',
              di: 'Si las negras desarrollan primero, Be3 sostiene d4. Tras ...cxd4, Nb5 ataca a la dama y, con los cambios en c6, a las negras les quedan peones separados en el flanco de dama.',
            },
          ],
        },
        {
          san: 'Qd8 Nc4',
          di: 'La dama negra retrocede y tu caballo llega a c4, mirando hacia d6 y e5. Ganaste tiempos sin hacer nada complicado.',
          hacer: [{ marcar: ['c4'], tipo: 'sol' }],
        },
        {
          san: 'Nc6 Be3',
          di: 'Las negras sacan el caballo para presionar d4. Be3 defiende ese peón y desarrolla otra pieza: ya casi puedes enrocar.',
          hacer: [{ flecha: ['c6', 'd4'] }, { marcar: ['e3'], tipo: 'luz' }],
        },
        {
          san: 'Nd5 Bd3',
          di: 'El caballo negro se instala en d5, pero Bd3 desarrolla tu alfil de rey, protege tu caballo y mira hacia h7. Todo sigue fluido.',
          hacer: [{ flecha: ['d3', 'h7'] }],
        },
        {
          san: 'Be7 dxc5',
          di: 'Capturas en c5 y abres la columna d. Las negras recuperarán ese peón enseguida con el alfil.',
          hacer: [{ marcar: ['c5'], tipo: 'objetivo' }],
        },
        {
          san: 'Nxe3 Nxe3',
          di: 'Las negras cambian el caballo por tu alfil de e3. Recapturas con el caballo: así sigues centralizado y con todas tus piezas bien ubicadas.',
          hacer: [{ marcar: ['e3'], tipo: 'sol' }],
        },
        {
          san: 'Bxc5 Qe2',
          di: 'Las negras recuperan el peón con el alfil. Qe2 coloca bien la dama y prepara el enroque largo: tienes buen desarrollo.',
          hacer: [{ marcar: ['e2'], tipo: 'sol' }],
        },
        {
          san: 'O-O',
          di: 'Las negras enrocan y el centro queda equilibrado. Tú tienes piezas bien colocadas y un plan claro: enrocar largo y mover los peones del flanco.',
          hacer: [{ marcar: ['g8'], tipo: 'luz' }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'i05-rossolimo',
      titulo: 'Rossolimo: 3.Bb5',
      cabecera: 'Siciliana Rossolimo · 3…g6 · con blancas · fianchetto',
      lado: 'w',
      intro: 'La otra forma de esquivar la Siciliana abierta: Bb5 presiona al caballo de c6 y, si cambias, dejas peones doblados al rival. Tú terminarás con el alfil fianchetto en b2.',
      pasos: [
        {
          san: 'e4 c5',
          di: 'Peón de rey y respuesta siciliana. Aquí no vas a jugar d4: tu plan es otro, y evitará mucha de la teoría que se estudia contra la Siciliana abierta.',
          hacer: [{ marcar: ['c5'], tipo: 'pista' }],
        },
        {
          san: 'Nf3 Nc6',
          di: 'Sacas el caballo y las negras desarrollan el suyo a c6, que defiende e5 y presiona d4. Es el momento de la jugada propia de esta apertura.',
          hacer: [{ flecha: ['c6', 'e5'] }, { flecha: ['c6', 'd4'] }],
        },
        {
          san: 'Bb5',
          di: 'El alfil ataca al caballo de c6, que cuida el centro negro. Si lo cambias, las negras recapturan con un peón y su estructura se estropea. Esta es la Rossolimo.',
          hacer: [{ flecha: ['b5', 'c6'] }],
          variantes: [
            {
              nombre: '3…e6: la otra respuesta',
              san: 'e6 O-O Nge7 Re1 Nd4 Nxd4 cxd4 c3 a6 Bf1 Nc6 a4 Bc5 b4 Ba7 b5 Ne5 a5',
              di: 'Si ...e6, enrocas y juegas Re1. Tras cambiar en d4 y c3, tu alfil se retira a f1 y tus peones del flanco de dama avanzan. La partida queda equilibrada.',
            },
          ],
        },
        {
          san: 'g6 Bxc6',
          di: 'Las negras preparan su propio fianchetto con ...g6. Tú cambias alfil por caballo en c6: así les estropeas la estructura de peones.',
          hacer: [{ marcar: ['c6'], tipo: 'x' }],
        },
        {
          san: 'bxc6 O-O',
          di: 'Las negras recapturan con el peón de b7 y quedan con dos peones en la columna c: ¡peones doblados! Es una debilidad para el resto de la partida.',
          hacer: [{ marcar: ['c5', 'c6'], tipo: 'x' }],
        },
        {
          san: 'Bg7 Re1',
          di: 'Las negras ponen el alfil en g7 y tú enrocas y juegas Re1: la torre apoya el avance e5 y se prepara para la columna e. Un plan simple y claro.',
          hacer: [{ marcar: ['e1'], tipo: 'sol' }, { flecha: ['e1', 'e5'] }],
          variantes: [
            {
              nombre: '6…e5: romper con b4',
              san: 'e5 b4 cxb4 a3 Ne7 Bb2 d6 axb4 O-O d4 Qc7',
              di: 'Si ...e5, ofreces un peón con b4 para abrir la columna a y la diagonal de tu alfil de b2. Cuando recuperas en b4, avanzas d4 con un buen centro.',
            },
            {
              nombre: '6…Nh6: el caballo al borde',
              san: 'Nh6 c3 O-O d4 cxd4 cxd4 f6',
              di: 'Con ...Nh6 el caballo negro se aparta al borde. Tú juegas c3 y d4 para cambiar peones en el centro y quedarte con una posición firme y sencilla.',
            },
          ],
        },
        {
          san: 'Nf6 e5',
          di: 'El caballo negro sale a f6. Tú empujas e5, atacándolo, y ganas espacio. Es el mismo golpe que en la Alapin.',
          hacer: [{ flecha: ['e5', 'f6'] }],
        },
        {
          san: 'Nd5 c4',
          di: 'El caballo salta a d5, pero c4 lo echa de allí: ganas otro tiempo y más espacio en el centro. Las negras tendrán que buscarle una casilla.',
          hacer: [{ flecha: ['c4', 'd5'] }],
        },
        {
          san: 'Nc7',
          di: 'El caballo se retira a c7. Ahora tú decides: puedes avanzar d4 (ver variante) o, como en esta línea, preparar el fianchetto con b3.',
          hacer: [{ marcar: ['c7'], tipo: 'pista' }],
          variantes: [
            {
              nombre: '9.d4: ir al centro de inmediato',
              san: 'd4 cxd4 Qxd4 Ne6 Qh4 h6',
              di: 'En vez de b3 puedes jugar d4: cambias peones, la dama sale a d4 y luego a h4, y las negras contestan ...h6. Es más directo y la posición queda equilibrada.',
            },
          ],
        },
        {
          san: 'b3 O-O',
          di: 'b3 prepara el fianchetto de dama: el alfil irá a b2 y mirará hacia g7. Mientras tanto las negras enrocan y sacan a su rey del centro.',
          hacer: [{ marcar: ['b3', 'b2'], tipo: 'zona' }],
        },
        {
          san: 'Bb2 d6',
          di: 'Tu alfil queda en b2 con una diagonal larga hacia el alfil de g7. Las negras atacan tu peón de e5 con ...d6 para abrir el centro.',
          hacer: [{ flecha: ['b2', 'g7'] }],
        },
        {
          san: 'exd6 exd6',
          di: 'Cambias en d6 y las negras recapturan. Los peones centrales desaparecen y quedan abiertas las diagonales de los dos alfiles de casillas oscuras.',
          hacer: [{ marcar: ['d6'], tipo: 'x' }],
        },
        {
          san: 'Bxg7 Kxg7',
          di: 'Cambias los alfiles de casillas oscuras. La posición queda pareja: las negras siguen con peones doblados y tú tienes un juego sencillo, con plan claro y sin teoría pesada.',
          hacer: [{ marcar: ['c5', 'c6'], tipo: 'x' }],
        },
      ],
    },
    {
      tipo: 'explicacion',
      fen: 'rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
      modo: 'suelta',
      pasos: [
        { di: 'Las negras jugaron ...c5 y vigilan la casilla d4.', hacer: [{ flecha: ['c5', 'd4'] }, { marcar: ['d4'], tipo: 'objetivo' }] },
        { di: 'Alapin: juegas c3 para jugar d4 con un peón que lo protege.', hacer: [{ limpiar: true }, { mover: ['c2', 'c3'] }, { flecha: ['c3', 'd4'] }] },
        { di: 'Después de d4 tienes dos peones en el centro: d4 y e4.', hacer: [{ limpiar: true }, { mover: ['d2', 'd4'] }, { marcar: ['d4', 'e4'], tipo: 'sol' }] },
        { di: 'Rossolimo: sacas el caballo y las negras sacan el suyo a c6.', hacer: [{ reiniciar: true }, { mover: ['g1', 'f3'] }, { mover: ['b8', 'c6'] }] },
        { di: 'Con Bb5 atacas ese caballo, que defiende el centro negro.', hacer: [{ mover: ['f1', 'b5'] }, { flecha: ['b5', 'c6'] }] },
        { di: 'Si cambias alfil por caballo y recapturan con peón, quedan peones doblados.', hacer: [{ limpiar: true }, { mover: ['b5', 'c6'] }, { mover: ['b7', 'c6'] }, { marcar: ['c5', 'c6'], tipo: 'x' }] },
        { di: 'Dos ideas: un centro firme con c3, o estropear la estructura rival.', hacer: [{ limpiar: true }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'i05-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rnbqkb1r/pp1ppppp/5n2/2p5/4P3/2P5/PP1P1PPP/RNBQKBNR w KQkq - 1 3',
        objetivo: 'llega', pieza: 'e4', destino: 'e5', solucion: ['e4e5'],
        enunciado: 'Las negras atacan tu peón de e4. ¡Empújalo y echa al caballo!',
        explicacion: 'e5 ataca al caballo: lo obligas a moverse y ganas espacio.',
        pistas: { 'pieza-no-corresponde': 'Usa el peón de e4, el que está siendo atacado.', 'no-cumple-objetivo': 'El peón avanza una casilla y ataca al caballo de f6.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Centro y peones doblados',
      ejercicios: [
        {
          id: 'i05-e2', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1bqkb1r/pp1ppppp/2n5/3nP3/3p4/2P2N2/PP3PPP/RNBQKB1R w KQkq - 2 6',
          objetivo: 'llega', pieza: 'c3', destino: 'd4', solucion: ['c3d4'],
          enunciado: 'Recupera el peón de d4 con el peón de c3 y arma tu centro.',
          explicacion: 'cxd4 te devuelve el peón central, apoyado por el caballo de f3.',
          pistas: { 'pieza-no-corresponde': 'Usa el peón de c3: captura en diagonal.', 'no-cumple-objetivo': 'El peón de c3 come hacia delante y a la derecha.' },
        },
        {
          id: 'i05-e3', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1bqkbnr/pp1ppp1p/2n3p1/1Bp5/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4',
          objetivo: 'captura', destino: 'c6', solucion: ['b5c6'],
          enunciado: 'Rossolimo: cambia tu alfil por el caballo de c6 y dobla sus peones.',
          explicacion: 'Bxc6: si recapturan con bxc6, las negras quedan con peones doblados.',
          pistas: { 'no-cumple-objetivo': 'Tu alfil de b5 mira hacia un caballo negro. ¡Cómetelo!' },
        },
        {
          id: 'i05-e4', tipo: 'mueve', modo: 'ajedrez',
          fen: 'rnb1kbnr/pp2pppp/8/2pq4/8/2P5/PP1P1PPP/RNBQKBNR w KQkq - 0 4',
          objetivo: 'llega', pieza: 'd2', destino: 'd4', solucion: ['d2d4'],
          enunciado: 'Las negras sacaron la dama temprano. Arma tu centro con el peón de d2.',
          explicacion: 'd4 lucha por el centro, y ataca al peón de c5.',
          pistas: { 'pieza-no-corresponde': 'Usa el peón de d2, que ahora está apoyado por c3.', 'no-cumple-objetivo': 'El peón avanza dos casillas.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes esquivar la Siciliana abierta con Alapin y Rossolimo!' },
  ],
};
