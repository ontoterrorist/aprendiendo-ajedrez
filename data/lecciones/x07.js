// Trampas 7: Trampas de la Siciliana (1.e4 c5). Cuatro trampas: Najdorf (peón envenenado con 8.a3), Dragón Acelerado (dama atrapada en d8),
// Dragón (6…Ng4? 7.Bb5+) y Gambito Morra (9.h3? Nd4! con mate en h2, la pone el bando negro).
// Fuentes PGN (cursos de Eric): "Bartholomew - 11 Opening Traps with 1.e4" (Najdorf 8.a3, Dragón Acelerado 'Smothered Queen', Dragón 'Overambitious'),
// "Psilohead - Short Games to Memorize" (Morra 8.Qe2 Ng4 9.h3 Nd4), "Short and Sweet: The Sicilian Dragon" (6.Be3 Bg7 7.f3 O-O) y el árbol de trampas (Mega Training Pack/Tactics/Traps).
// Comprobado con Stockfish (prof. 18): 8.a3 Qxb2 9.Na4 (+6,8 tras Qxa1 Qxa1) y 8…Nbd7 deja ≈0,0; 9…Ne8 10.Bxf7+ gana la dama (+6,6) y 9…Nxb3 deja +1,7 a las blancas;
// 6…Ng4 7.Bb5+ (+7,2 con 7…Bd7 8.Qxg4; +5,0 con 7…Nc6); 9.h3 Nd4 (−5,0) y 10.Nxd4 Qh2# (mate); 9.Rd1 deja ≈0,2. Algunas jugadas de defensa (8…Nbd7, 9.Rd1, 9…Nxb3) las respalda solo Stockfish.
// Las explicaciones de Capi son originales (CC BY 4.0). Los ejercicios al espejo (colores cambiados) lo dicen en su enunciado.

export default {
  id: 'x07',
  numero: 7,
  titulo: 'Trampas de la Siciliana',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Trampas de la Siciliana',
      texto: 'La Siciliana (1.e4 c5) esconde golpes muy rápidos. Aprende a ponerlos... ¡y a no caer en ellos!',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'x07-najdorf',
      titulo: 'Najdorf: el peón envenenado',
      cabecera: 'Siciliana Najdorf · trampa de las blancas · con blancas · peones centrales',
      lado: 'w',
      intro: 'Las blancas dejan el peón de b2 "colgando" a propósito. Si la dama negra se lo come, un salto de caballo la deja casi sin salidas y acaba perdida. Llevas las blancas: ofrece el peón y espera.',
      pasos: [
        {
          san: 'e4 c5 Nf3 d6',
          di: 'Empieza la Siciliana: las negras contestan a e4 con ...c5 y ...d6, para cambiar su peón de c por el peón blanco de d.',
          hacer: [{ marcar: ['c5', 'd6'], tipo: 'zona' }],
        },
        {
          san: 'd4 cxd4 Nxd4 Nf6',
          di: 'Se abre el centro y tu caballo queda muy activo en d4. El caballo negro sale a f6 y ataca tu peón de e4.',
          hacer: [{ flecha: ['f6', 'e4'] }],
        },
        {
          san: 'Nc3 a6',
          di: 'Defiendes e4 con el otro caballo. ...a6 es la entrada a la Najdorf, una de las defensas más famosas. Fíjate bien en la dama negra: más tarde irá a la caza de un peón.',
        },
        {
          san: 'Bg5 e6 f4',
          di: 'Tu alfil clava el caballo de f6 (lo deja pegado a la dama) y el peón de f4 refuerza el centro. Las negras tienen ahora una tentación: la dama a b6.',
          hacer: [{ marcar: ['b2'], tipo: 'objetivo' }],
        },
        {
          san: 'Qb6 a3',
          di: 'La dama negra mira tu peón de b2. Tú juegas a3, que parece un descuido: el peón de a3 vigila b4 y, si la dama come en b2, le quita una casilla de escape.',
          hacer: [{ marcar: ['b2'], tipo: 'objetivo' }, { marcar: ['b4'], tipo: 'x' }],
          variantes: [
            {
              nombre: '¿Y si no cae? 8…Nbd7',
              san: 'Nbd7 Bc4 Be7 Qd2 Nc5',
              di: 'Si las negras desarrollan en vez de comer b2, no pasa nada: la partida sigue pareja. Por eso es una trampa y no una jugada ganadora: solo funciona si el rival muerde.',
            },
          ],
        },
        {
          san: 'Qxb2 Na4',
          di: 'La dama come el peón y tu caballo salta a a4, atacándola. Las casillas b4 y b3 están vigiladas y casi no le quedan salidas: lo mejor que puede hacer es comerse una torre.',
          hacer: [{ flecha: ['c3', 'a4'] }, { marcar: ['b3', 'b4'], tipo: 'x' }],
        },
        {
          san: 'Qxa1 Qxa1',
          di: 'Las negras cambian su dama por una torre. Tu dama recupera en a1 y quedas con mucha ventaja (Stockfish: +7). Eso es un peón envenenado.',
          hacer: [{ marcar: ['a1'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x07-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/P1N5/1qP3PP/R2QKB1R w KQkq - 0 9',
        objetivo: 'llega', pieza: 'c3', destino: 'a4', solucion: ['c3a4'],
        enunciado: '¡Aprovecha la trampa! La dama negra comió b2: salta con el caballo para atraparla.',
        explicacion: 'Na4 ataca la dama y casi no le deja salidas: solo puede comerse la torre de a1.',
        pistas: {
          'pieza-no-corresponde': 'El que salta es el caballo que está en c3.',
          'no-cumple-objetivo': 'El caballo de c3 va a la columna a, dos casillas hacia arriba.',
        },
      },
    },
    {
      tipo: 'linea',
      id: 'x07-dragon-acelerado',
      titulo: 'Dragón Acelerado: la dama atrapada',
      cabecera: 'Siciliana Dragón Acelerado · trampa de las blancas · con blancas · peones centrales',
      lado: 'w',
      intro: 'Si las negras esquivan e5 con el caballo a e8, tapan a su propia dama y a su torre. Entonces el alfil se come f7 con jaque y un salto de caballo atrapa a la dama en d8. Llevas las blancas.',
      pasos: [
        {
          san: 'e4 c5 Nf3 Nc6',
          di: 'Las negras defienden con ...c5 y sacan el caballo a c6, que vigila la casilla d4.',
        },
        {
          san: 'd4 cxd4 Nxd4 g6',
          di: 'Se cambia en d4. Con ...g6 las negras preparan el alfil en g7: es el Dragón Acelerado.',
          hacer: [{ marcar: ['g6', 'g7'], tipo: 'zona' }],
        },
        {
          san: 'Nc3 Bg7',
          di: 'Caballo a c3 y el alfil negro se instala en g7, sobre la diagonal larga del tablero.',
        },
        {
          san: 'Be3 Nf6',
          di: 'Tu alfil protege el caballo de d4. El caballo negro sale a f6 y ataca tu peón de e4.',
          hacer: [{ flecha: ['f6', 'e4'] }],
        },
        {
          san: 'Bc4 O-O',
          di: 'Tu alfil apunta a f7, el punto más débil de las negras. Ellas enrocan para poner el rey a salvo.',
          hacer: [{ flecha: ['c4', 'f7'] }],
        },
        {
          san: 'Bb3 Na5',
          di: 'Tu alfil se retira a b3, pero sigue mirando a f7. El caballo negro salta a a5 para atacarlo.',
          hacer: [{ flecha: ['b3', 'f7'] }, { flecha: ['a5', 'b3'] }],
        },
        {
          san: 'e5',
          di: 'Atacas el caballo de f6 con tu peón, aunque el caballo de a5 sigue atacando tu alfil. A las negras les cuesta elegir.',
          hacer: [{ flecha: ['e5', 'f6'] }],
          variantes: [
            {
              nombre: '¿Y si no cae? 9…Nxb3',
              san: 'Nxb3 exf6 Nxa1 fxg7 Re8',
              di: 'Con ...Nxb3 las negras evitan la trampa, aunque tras exf6 las blancas siguen mejor (Stockfish: +1,7). Aquí el ataque ya no es tan claro.',
            },
          ],
        },
        {
          san: 'Ne8 Bxf7+',
          di: 'Ne8 esquiva el ataque, pero es el error: el caballo tapa a la torre y a la dama. Tu alfil se come f7 con jaque.',
          hacer: [{ marcar: ['e8'], tipo: 'x' }, { marcar: ['f7'], tipo: 'objetivo' }],
          variantes: [
            {
              nombre: '¿Y si 10…Rxf7?',
              san: 'Rxf7 Ne6 Qc7 Nxc7',
              di: 'Con la torre tampoco hay salvación: Ne6 ataca la dama, que se queda sin casillas buenas, y las blancas ganan material.',
            },
          ],
        },
        {
          san: 'Kxf7 Ne6',
          di: 'El rey recoge el alfil y entonces: Ne6. El caballo ataca la dama; c7 y b6 están vigiladas y e7 tiene un peón propio. La dama no puede huir.',
          hacer: [{ flecha: ['d4', 'e6'] }, { marcar: ['d8', 'c7'], tipo: 'x' }],
        },
        {
          san: 'dxe6 Qxd8',
          di: 'Si las negras comen el caballo, se abre la columna d y tu dama captura la suya. Nadie recaptura en d8: su caballo y su alfil tapan a las torres.',
          hacer: [{ marcar: ['d8'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x07-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bqnr2/pp1ppkbp/6p1/n3P3/3N4/2N1B3/PPP2PPP/R2QK2R w KQ - 0 11',
        objetivo: 'llega', pieza: 'd4', destino: 'e6', solucion: ['d4e6'],
        enunciado: '¡Aprovecha la trampa! La dama negra está encerrada: ataca con tu caballo de d4.',
        explicacion: 'Ne6 ataca la dama y c7 está vigilada. Si come el caballo, Qxd8 gana la dama.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el caballo que está en el centro, en d4.',
          'no-cumple-objetivo': 'El caballo salta a la casilla e6, delante del peón negro de d7.',
        },
      },
    },
    {
      tipo: 'linea',
      id: 'x07-dragon-ng4',
      titulo: 'Dragón: ¡no ataques el alfil!',
      cabecera: 'Siciliana Dragón · trampa de las blancas · con blancas · fianchetto del rival',
      lado: 'w',
      intro: 'En la Dragón, el salto ...Ng4 parece atacar tu alfil de e3. Pero tu otro alfil da jaque desde b5 y tu dama se come el caballo. Llevas las blancas: pon el alfil en e3 y espera.',
      pasos: [
        {
          san: 'e4 c5 Nf3 d6',
          di: 'Siciliana otra vez: las negras vigilan e5 con ...d6 y preparan el cambio en d4.',
        },
        {
          san: 'd4 cxd4 Nxd4 Nf6',
          di: 'Se abre el centro. El caballo negro sale a f6 y ataca tu peón de e4.',
          hacer: [{ flecha: ['f6', 'e4'] }],
        },
        {
          san: 'Nc3 g6',
          di: 'Con ...g6 las negras preparan el alfil en g7. Es la Defensa Dragón, por el dibujo de sus peones.',
          hacer: [{ marcar: ['g6'], tipo: 'zona' }],
        },
        {
          san: 'Be3',
          di: 'Tu alfil sale a e3 y vigila el caballo de d4. Las negras ahora tienen una jugada normal y otra muy tentadora.',
          hacer: [{ marcar: ['e3'], tipo: 'luz' }],
          variantes: [
            {
              nombre: '¿Y si no cae? 6…Bg7',
              san: 'Bg7 f3 O-O',
              di: 'La jugada normal: ...Bg7 y enrocar. De ahí sale el Ataque Yugoslavo, una línea muy afilada pero sin trampas tan simples.',
            },
          ],
        },
        {
          san: 'Ng4 Bb5+',
          di: 'El caballo ataca tu alfil. Tú contestas con jaque: Bb5+. Las negras deben atender el jaque, y no pueden salvar el caballo de g4 a la vez.',
          hacer: [{ flecha: ['f1', 'b5'] }, { marcar: ['g4'], tipo: 'objetivo' }],
          variantes: [
            {
              nombre: '¿Y si 7…Nc6?',
              san: 'Nc6 Nxc6 bxc6 Bxc6+ Bd7 Bxa8 Nxe3 fxe3 Qxa8',
              di: 'Interponer el caballo tampoco salva: tras los cambios, las blancas ganan material y quedan con mucha ventaja (Stockfish: +5,0).',
            },
          ],
        },
        {
          san: 'Bd7 Qxg4',
          di: 'Si interponen el alfil, Qxg4: tu dama se come el caballo. El alfil de d7 está clavado (si se mueve, el rey queda en jaque) y no puede capturar tu dama.',
          hacer: [{ flecha: ['d1', 'g4'] }, { marcar: ['d7'], tipo: 'x' }],
        },
        {
          san: 'Bxb5 Ndxb5',
          di: 'Las negras cambian alfiles, pero ya perdieron una pieza entera. Tu caballo de b5 incluso amenaza Nc7+. Una jugada ingenua costó un caballo.',
          hacer: [{ marcar: ['c7'], tipo: 'objetivo' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x07-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rnbqkb1r/pp2pp1p/3p2p1/8/3NP1n1/2N1B3/PPP2PPP/R2QKB1R w KQkq - 2 7',
        objetivo: 'llega', pieza: 'f1', destino: 'b5', solucion: ['f1b5'],
        enunciado: '¡Aprovecha la trampa! Las negras atacaron tu alfil con ...Ng4. Da jaque con el otro alfil.',
        explicacion: 'Bb5+ obliga a atender el jaque y deja el caballo de g4 a merced de tu dama.',
        pistas: {
          'pieza-no-corresponde': 'Usa el alfil que todavía está en su casilla inicial, f1.',
          'no-cumple-objetivo': 'El alfil de f1 sube por la diagonal hasta la casilla b5 y da jaque.',
        },
      },
    },
    {
      tipo: 'linea',
      id: 'x07-morra',
      titulo: 'Gambito Morra: ¡h3 es un error!',
      cabecera: 'Siciliana Gambito Morra · trampa de las negras · con negras · desarrollo rápido',
      lado: 'b',
      intro: 'En el Gambito Morra, las blancas regalan peones para sacar sus piezas rápido. Si juegan h3 contra tu caballo en g4, ...Nd4 amenaza su dama y el mate en h2 a la vez. Llevas las negras.',
      pasos: [
        {
          san: 'e4 c5 d4 cxd4',
          di: 'Las blancas ofrecen su peón de d4 para abrir el juego. Tú lo tomas: un peón de más, pero ellas tendrán piezas activas.',
        },
        {
          san: 'c3 dxc3',
          di: 'Segundo regalo: el peón de c3. Si lo comes, las blancas sacarán piezas con mucha rapidez. Tú tienes dos peones extra.',
        },
        {
          san: 'Nxc3 e6',
          di: 'El caballo recupera la casilla c3. Tú te defiendes con ...e6, una jugada sólida que protege a f7 antes de que llegue el alfil blanco.',
        },
        {
          san: 'Bc4 Nc6',
          di: 'El alfil apunta a f7. Tú sacas el caballo de dama a c6 y sigues desarrollando con calma.',
          hacer: [{ flecha: ['c4', 'f7'] }],
        },
        {
          san: 'Nf3 Qc7',
          di: 'Ahora ...Qc7, una jugada clave: tu dama se pone en la diagonal c7-h2 y apunta al peón de h2 del rey blanco.',
          hacer: [{ flecha: ['c7', 'h2'] }],
        },
        {
          san: 'O-O Nf6',
          di: 'Las blancas enrocan: su rey queda en g1, justo donde tu dama apunta. Tú sacas el caballo de rey a f6.',
        },
        {
          san: 'Qe2 Ng4',
          di: 'Con ...Ng4 tu caballo también apunta a h2: ahora son dos las piezas que miran ese peón. La dama blanca está en e2.',
          hacer: [{ flecha: ['g4', 'h2'] }, { flecha: ['c7', 'h2'] }],
          variantes: [
            {
              nombre: 'Cómo evitarla: 9.Rd1',
              san: 'Rd1 Bc5',
              di: 'La defensa correcta para las blancas es Rd1, y el juego queda parejo. El error es empujar el peón con h3.',
            },
          ],
        },
        {
          san: 'h3 Nd4',
          di: '¡h3 era el error! Con ...Nd4 tu caballo ataca la dama en e2 y, además, la diagonal hacia h2 sigue abierta: hay dos amenazas a la vez.',
          hacer: [{ flecha: ['d4', 'e2'] }, { flecha: ['c7', 'h2'] }],
          variantes: [
            {
              nombre: '¿Y si 10.hxg4?',
              san: 'hxg4 Nxe2+ Bxe2',
              di: 'Si las blancas se comen el caballo, ...Nxe2+ se lleva su dama: cambias dos caballos por una dama y queda ventaja para ti.',
            },
          ],
        },
        {
          san: 'Nxd4 Qh2#',
          di: 'Si las blancas toman el caballo de d4, ...Qh2 es mate: tu dama está protegida por el caballo de g4 y el rey no tiene casillas libres.',
          hacer: [{ marcar: ['h2'], tipo: 'sol' }],
        },
      ],
      final: 'mate',
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x07-e4', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1b2rk1/pp2qpp1/2n4p/2bnp1N1/8/4P3/PPQP1PPP/R1B1KB1R w KQ - 0 10',
        objetivo: 'mate1', solucion: ['c2h7'],
        enunciado: 'Al espejo: tú llevas las blancas. ¡Aprovecha la trampa y da mate con la dama!',
        explicacion: 'Qh7 está protegida por el caballo de g5 y el rey no tiene casillas libres.',
        pistas: { 'no-cumple-objetivo': 'Tu dama recorre la diagonal larga hasta la casilla de la torre del rey rival.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: '¿Caes o no caes?',
      ejercicios: [
        {
          id: 'x07-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1b1kb1r/ppqp1ppp/2n1p3/8/2B1P1n1/2N2N2/PP2QPPP/R1B2RK1 w kq - 8 9',
          objetivo: 'llega', pieza: 'f1', destino: 'd1', solucion: ['f1d1'],
          enunciado: '¿Caes? Hay un caballo negro en g4. No lo ataques con h3: activa mejor una torre.',
          explicacion: 'Rd1 deja el juego parejo. Con h3?, ...Nd4 amenaza dama y mate en h2.',
          pistas: {
            'pieza-no-corresponde': 'La jugada segura la hace tu torre de f1.',
            'no-cumple-objetivo': 'La torre de f1 se va a la columna d, junto a tu dama.',
          },
        },
        {
          id: 'x07-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r2qkb1r/ppp2ppp/2n1b3/3np3/8/3P1NP1/PP2PP1P/RNBQKB1R w KQkq - 1 6',
          objetivo: 'llega', pieza: 'f1', destino: 'g2', solucion: ['f1g2'],
          enunciado: 'Al espejo: llevas las blancas. No ataques con el caballo: pon el alfil en su diagonal larga.',
          explicacion: 'Bg2 es la jugada normal. Atacar el alfil rival con el caballo pierde material.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el alfil que está junto al rey, en f1.',
            'no-cumple-objetivo': 'El alfil de f1 baja a g2, la casilla que dejó libre el peón.',
          },
        },
        {
          id: 'x07-e7', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r2qkb1r/1pp3pp/p1n5/3npp2/6b1/PQ1PPN2/1P3PPP/RNB1KB1R w KQkq - 0 8',
          objetivo: 'llega', pieza: 'b1', destino: 'd2', solucion: ['b1d2'],
          enunciado: 'Al espejo: puedes comer b7 con la dama, pero es veneno. Desarrolla tu caballo de dama.',
          explicacion: 'Nd2 es seguro. Con Qxb7?, el caballo rival salta a a5 y atrapa tu dama.',
          pistas: {
            'pieza-no-corresponde': 'El caballo que aún está en su casilla inicial de la dama, b1.',
            'no-cumple-objetivo': 'El caballo de b1 sale a d2, por detrás de tus peones.',
          },
        },
        {
          id: 'x07-e8', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1bqnrk1/pp1pppbp/6p1/n3P3/3N4/1BN1B3/PPP2PPP/R2QK2R w KQ - 1 10',
          objetivo: 'captura', destino: 'f7', solucion: ['b3f7'],
          enunciado: 'El rival cayó: jugó ...Ne8, que tapa a su propia dama. Come en f7 con jaque.',
          explicacion: 'Bxf7+ y después Ne6: la dama negra queda atrapada en d8.',
          pistas: { 'no-cumple-objetivo': 'Tu alfil de b3 captura el peón que defiende el rey negro, con jaque.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Conoces cuatro trampas de la Siciliana! Ofrece el peón envenenado, no ataques el alfil y no te apures con h3.' },
  ],
};
