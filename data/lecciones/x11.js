// Trampas 11: Trampas del Gambito de Rey y Danés. Cuatro trampas:
// 1) Gambito de Rey rechazado (la ponen las negras): 1.e4 e5 2.f4 d5 3.fxe5? Qh4+ 4.g3 Qxe4+ 5.Qe2 Qxh1 (gana la torre de h1).
// 2) Gambito de Rey rechazado (la ponen las blancas): 2.f4 d5 3.Nf3 dxe4 4.Nxe5 Nf6 5.Bc4 Nd5? 6.Nxf7! Kxf7 7.Qh5+ Ke7 8.Bxd5 Qe8 9.Qxe8+ Kxe8 10.Bxe4.
// 3) Gambito de Rey aceptado (la ponen las blancas): 2…exf4 3.Nf3 d5 4.exd5 Qxd5 5.Nc3 Qc6? 6.Bb5 (la dama clavada se pierde por un alfil).
// 4) Gambito Danés (la ponen las blancas): 1.e4 e5 2.d4 exd4 3.c3 dxc3 4.Bc4 cxb2 5.Bxb2 Qg5 6.Nf3 Qxg2? 7.Bxf7+ Kxf7 8.Rg1 Qh3 9.Ng5+ (se pierde la dama).
// Fuentes PGN (cursos de Eric, solo jugadas, los textos son de Capi): "700 Opening Traps by Bill Wall" (árbol de trampas de Mega Training Pack/Tactics/Traps),
// consultado con tools/explorar-apertura.mjs: trampa 1 hasta 4…Qxe4+ 5.Kf2 Bc5+; trampa 2 hasta 7.Qh5 (la partida cita 6.Nxf7 Kxf7 7.Qh5+);
// trampa 3 hasta 6.Bb5; trampa 4 hasta 9.Ng5. La defensa 3.exd5 e4 4.d3 Nf6 5.dxe4 Nxe4 6.Nf3 Bc5 7.Bd3 f5 también sale de ese curso.
// Los cursos Trappy Repertoire y 11 Opening Traps no traen 2.f4 ni 2.d4, así que no se usaron.
// Comprobado con Stockfish (prof. 16 a 18, una línea): trampa 1: 5.Qe2 Qxh1 deja ≈-7,4 (con 4.Ke2 Qxe4+ 5.Kf2 Bc5+ tampoco hay salvación); la defensa 3.exd5 deja ≈+0,1.
// Trampa 2: 6.Nxf7 Kxf7 7.Qh5+ Ke7 8.Bxd5 queda ≈+5,1 (además cae el peón de e4); 5…Be6 6.Bxe6 fxe6 7.Qe2 deja ≈+0,4 (el defensor se salva).
// Trampa 3: 6.Bb5 queda ≈+7,6 y 6…Bd7 7.Bxc6 Nxc6 8.d4 ≈+7,4; la defensa 5…Qe6+ 6.Be2 Bd6 deja ≈+0,5. Trampa 4: 7.Bxf7+ Kxf7 8.Rg1 Qh3 9.Ng5+ queda ≈+8,9 (la dama cae);
// ya 5…Qg5 deja ≈+1,5 y la defensa 6…Bb4+ 7.Nc3 Qh5 8.O-O Ne7 deja ≈+1,5 (el defensor sufre pero sigue en juego: es una trampa que falla si el rival sabe).
// Las jugadas que no salen de los PGN (5.Qe2 Qxh1, 7…Ke7 8.Bxd5 y lo siguiente, 5…Be6 6.Bxe6, 5…Qe6+ 6.Be2, 6…Bb4+ 7.Nc3, 6…Bd7 7.Bxc6) las respalda solo Stockfish.
// Las explicaciones de Capi son originales (CC BY 4.0). Los ejercicios al espejo (colores cambiados) lo dicen en su enunciado.

const FEN_ESPEJO_TRAS_FXE5 = 'rnbqkbnr/pppp2pp/8/4p3/3Pp3/8/PPP2PPP/RNBQKBNR w KQkq - 0 3'; // tras 3.fxe5, con colores cambiados
const FEN_TRAS_2_D5 = 'rnbqkbnr/ppp2ppp/8/3pp3/4PP2/8/PPPP2PP/RNBQKBNR w KQkq - 0 3'; // tras 2.f4 d5
const FEN_ESPEJO_TRAS_BC4 = 'rnbqk2r/pppp2pp/8/2b1Pp2/4n3/5N2/PPP2PPP/RNBQKB1R w KQkq - 2 5'; // trampa 2 tras 5.Bc4, colores cambiados
const FEN_ESPEJO_TRAS_NF3 = 'rn1qk2r/pb3ppp/5n2/2b1p3/6Q1/8/PPPP1PPP/RNB1KBNR w KQkq - 2 6'; // trampa 4 tras 6.Nf3, colores cambiados
const FEN_ESPEJO_TRAS_NC3 = 'r1bqkb1r/pppp2pp/2n2n2/5P2/3Q4/8/PPP2PPP/RNB1KBNR w KQkq - 1 5'; // trampa 3 tras 5.Nc3, colores cambiados

export default {
  id: 'x11',
  numero: 11,
  titulo: 'Trampas del Gambito de Rey y Danés',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Trampas del Gambito de Rey y Danés',
      texto: 'En estas aperturas se regalan peones para atacar rápido, y por eso hay mucha trampa. Aprende cuatro golpes: tres para las blancas y uno para las negras.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'x11-rechazado',
      titulo: 'Rey rechazado: jaque con la dama',
      cabecera: 'Gambito de Rey rechazado · trampa de las negras · con negras · desarrollo rápido',
      lado: 'b',
      intro: 'Las blancas juegan f4 y tú respondes con d5. Si capturan en e5 sin mirar, su rey se queda sin el peón de f que lo protegía. Tu dama da jaque y se come la torre de h1. Llevas las negras.',
      pasos: [
        {
          san: 'e4 e5',
          di: 'Las dos partes ocupan el centro con un peón.',
          hacer: [{ marcar: ['e4', 'e5'], tipo: 'zona' }],
        },
        {
          san: 'f4 d5',
          di: 'f4 es el Gambito de Rey: las blancas ofrecen un peón para abrir el juego. Tú contestas con d5 y atacas el peón de e4.',
          hacer: [{ flecha: ['d5', 'e4'] }],
          variantes: [
            {
              nombre: 'Cómo evitarla: 3.exd5',
              san: 'exd5 e4 d3 Nf6 dxe4 Nxe4 Nf3 Bc5 Bd3 f5',
              di: 'Lo correcto para las blancas es capturar en d5 y seguir con calma. La partida queda pareja y no hay trampa. Ojo: no hay que capturar con el peón de f.',
            },
          ],
        },
        {
          san: 'fxe5 Qh4+',
          di: 'Las blancas capturan en e5 con el peón de f, por descuido. Ya no hay peón que tape la diagonal: tu dama da jaque desde h4.',
          hacer: [{ flecha: ['h4', 'e1'] }, { marcar: ['f2'], tipo: 'x' }],
        },
        {
          san: 'g3 Qxe4+',
          di: 'Con g3 tapan el jaque, pero ese peón dejó libre la diagonal de h1. Tu dama captura el peón de e4, da jaque otra vez y apunta a la torre.',
          hacer: [{ flecha: ['e4', 'h1'] }],
        },
        {
          san: 'Qe2 Qxh1',
          di: 'Tapan el jaque con la dama y tú te comes la torre de h1. Además tu dama ataca el caballo de g1: ganaste material de sobra.',
          hacer: [{ marcar: ['h1', 'g1'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x11-e1', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ESPEJO_TRAS_FXE5,
        objetivo: 'llega', pieza: 'd1', destino: 'h5', solucion: ['d1h5'],
        enunciado: 'Al espejo: tú llevas las blancas. ¡Aprovecha la trampa! Da jaque con la dama.',
        explicacion: 'Qh5+ da jaque por la diagonal que dejó libre el peón de f. Luego caerá la torre.',
        pistas: { 'no-cumple-objetivo': 'Tu dama sube en diagonal hasta h5, frente al rey rival.' },
      },
    },
    {
      tipo: 'linea',
      id: 'x11-caballo-f7',
      titulo: 'Rey rechazado: golpe en f7',
      cabecera: 'Gambito de Rey rechazado · trampa de las blancas · con blancas · peones centrales',
      lado: 'w',
      intro: 'Tras f4 las negras contestan d5 y se llevan el peón de e4. Pero si juegan Nd5 para cambiar alfiles, un sacrificio de caballo en f7 deja a su rey en el centro. Llevas las blancas.',
      pasos: [
        {
          san: 'e4 e5',
          di: 'Las dos partes ocupan el centro con un peón.',
          hacer: [{ marcar: ['e4', 'e5'], tipo: 'zona' }],
        },
        {
          san: 'f4 d5',
          di: 'Ofreces el Gambito de Rey con f4. Las negras no lo aceptan: contraatacan con d5 y quieren capturar tu peón de e4.',
          hacer: [{ flecha: ['d5', 'e4'] }],
        },
        {
          san: 'Nf3 dxe4',
          di: 'Sacas el caballo y dejas que las negras capturen. Con la pieza en f3 recuperarás el peón en la jugada siguiente.',
          hacer: [{ marcar: ['e4'], tipo: 'x' }],
        },
        {
          san: 'Nxe5 Nf6',
          di: 'Tu caballo captura en e5, recupera el peón y mira hacia f7. Las negras sacan el caballo para defender el peón de e4.',
          hacer: [{ marcar: ['e5'], tipo: 'sol' }, { flecha: ['e5', 'f7'] }],
        },
        {
          san: 'Bc4',
          di: 'Tu alfil se pone frente a f7. Ahora f7 está atacado dos veces, por el alfil y por el caballo, y solo lo protege el rey.',
          hacer: [{ flecha: ['c4', 'f7'] }, { flecha: ['e5', 'f7'] }],
          variantes: [
            {
              nombre: '¿Y si no cae? 5…Be6',
              san: 'Be6 Bxe6 fxe6 Qe2 Bd6',
              di: 'Si las negras cambian alfiles con Be6 y luego defienden con Bd6, el peón de f7 queda a salvo. Las blancas siguen un poco mejor, pero sin trampa.',
            },
          ],
        },
        {
          san: 'Nd5',
          di: 'El caballo negro salta a d5. Parece natural, pero no vigila la casilla f7: ahí el rey se queda solo. Es el error que esperábamos.',
          hacer: [{ marcar: ['d5'], tipo: 'x' }],
        },
        {
          san: 'Nxf7 Kxf7',
          di: 'Sacrificas el caballo en f7. Si el rey lo captura, sale al descubierto y tu dama podrá dar jaque y atacar el caballo de d5 a la vez.',
          hacer: [{ marcar: ['f7'], tipo: 'sol' }],
        },
        {
          san: 'Qh5+ Ke7',
          di: 'Jaque con la dama: ataca al rey y también al caballo de d5. El rey sube a e7: queda en el centro y ya no podrá enrocar.',
          hacer: [{ flecha: ['h5', 'e8'] }, { flecha: ['h5', 'd5'] }],
        },
        {
          san: 'Bxd5 Qe8',
          di: 'Capturas el caballo con el alfil y recuperas la pieza que diste. Las negras ofrecen cambiar damas con Qe8.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'Qxe8+ Kxe8',
          di: 'Cambias damas con jaque. Recuperaste la pieza y ganaste el peón de f7: las blancas ya están mucho mejor.',
          hacer: [{ marcar: ['e8'], tipo: 'luna' }],
        },
        {
          san: 'Bxe4',
          di: 'Tu alfil se come también el peón de e4. Terminaste con dos peones más y las piezas bien colocadas: ¡la trampa funcionó!',
          hacer: [{ marcar: ['e4'], tipo: 'x' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x11-e2', tipo: 'mueve', modo: 'ajedrez', fen: 'rnbqkb1r/ppp2ppp/8/3nN3/2B1pP2/8/PPPP2PP/RNBQK2R w KQkq - 3 6',
        objetivo: 'llega', pieza: 'e5', destino: 'f7', solucion: ['e5f7'],
        enunciado: '¡Aprovecha la trampa! Sacrifica el caballo en el peón que protege al rey.',
        explicacion: 'Nxf7 abre el juego: tras Kxf7, Qh5+ y Bxd5 recuperas la pieza y ganas peones.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el caballo que está en e5.',
          'no-cumple-objetivo': 'Tu caballo salta a la casilla f7, junto al rey rival.',
        },
      },
    },
    {
      tipo: 'linea',
      id: 'x11-dama-clavada',
      titulo: 'Rey aceptado: la dama clavada',
      cabecera: 'Gambito de Rey aceptado · trampa de las blancas · con blancas · peones centrales',
      lado: 'w',
      intro: 'En el Gambito de Rey Aceptado las negras capturan f4 y luego se llevan el peón de d5 con la dama. Cuando la dama se retira a c6, un alfil en b5 la clava y no puede escapar. Llevas las blancas.',
      pasos: [
        {
          san: 'e4 e5',
          di: 'Las dos partes ocupan el centro con un peón.',
          hacer: [{ marcar: ['e4', 'e5'], tipo: 'zona' }],
        },
        {
          san: 'f4 exf4',
          di: 'Ofreces el peón de f. Las negras lo aceptan: es el Gambito de Rey Aceptado. Tú quieres abrir líneas para tus piezas.',
          hacer: [{ marcar: ['f4'], tipo: 'x' }],
        },
        {
          san: 'Nf3 d5',
          di: 'Sacas el caballo para evitar el jaque de la dama en h4. Las negras golpean el centro con d5.',
          hacer: [{ flecha: ['d5', 'e4'] }],
        },
        {
          san: 'exd5 Qxd5',
          di: 'Capturas en d5 y las negras recapturan con la dama. Pero esa dama está en el centro, sola y fácil de atacar.',
          hacer: [{ marcar: ['d5'], tipo: 'zona' }],
        },
        {
          san: 'Nc3',
          di: 'Tu caballo ataca la dama y gana tiempo. Ella debe moverse, y si elige la casilla equivocada, caerá en una trampa.',
          hacer: [{ flecha: ['c3', 'd5'] }],
          variantes: [
            {
              nombre: '¿Y si no cae? 5…Qe6+',
              san: 'Qe6+ Be2 Bd6 O-O Ne7 d4',
              di: 'Si la dama sale con jaque a e6, no hay trampa: tú tapas con el alfil y sigues con calma. Las negras defienden bien, y quedas un poco mejor.',
            },
          ],
        },
        {
          san: 'Qc6 Bb5',
          di: 'Qc6 parece cómoda, pero Bb5 clava la dama: si se mueve, el alfil captura al rey. Solo puede capturar el alfil.',
          hacer: [{ flecha: ['b5', 'c6'] }, { marcar: ['c6'], tipo: 'x' }],
        },
        {
          san: 'Bd7 Bxc6',
          di: 'Las negras interponen el alfil para tapar el jaque. Tú capturas la dama con tu alfil: cambiaste un alfil por la dama rival.',
          hacer: [{ marcar: ['c6'], tipo: 'sol' }],
        },
        {
          san: 'Nxc6 d4',
          di: 'Las negras recuperan el alfil con el caballo, pero ya perdieron la dama. Tú juegas d4: ganaste una dama por un alfil.',
          hacer: [{ marcar: ['d4'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x11-e3', tipo: 'mueve', modo: 'ajedrez', fen: 'rnb1kbnr/ppp2ppp/2q5/8/5p2/2N2N2/PPPP2PP/R1BQKB1R w KQkq - 2 6',
        objetivo: 'llega', pieza: 'f1', destino: 'b5', solucion: ['f1b5'],
        enunciado: '¡Aprovecha la trampa! Clava la dama rival con tu alfil de rey.',
        explicacion: 'Bb5 clava la dama contra el rey: si captura, la tienes que dar por un alfil.',
        pistas: { 'no-cumple-objetivo': 'El alfil de f1 sube por la diagonal hasta b5, en línea con el rey.' },
      },
    },
    {
      tipo: 'linea',
      id: 'x11-dama-golosa',
      titulo: 'Danés: dama golosa en g2',
      cabecera: 'Gambito Danés · trampa de las blancas · con blancas · desarrollo rápido',
      lado: 'w',
      intro: 'En el Gambito Danés regalas dos peones para abrir líneas a tus alfiles. Si la dama negra sale a g5 y se come el peón de g2, un sacrificio en f7 y un jaque de caballo la capturan. Llevas las blancas.',
      pasos: [
        {
          san: 'e4 e5',
          di: 'Las dos partes ocupan el centro con un peón.',
          hacer: [{ marcar: ['e4', 'e5'], tipo: 'zona' }],
        },
        {
          san: 'd4 exd4',
          di: 'Atacas el peón de e5 con d4. Las negras capturan y tú preparas un gambito: regalar peones para ganar tiempo.',
          hacer: [{ marcar: ['d4'], tipo: 'x' }],
        },
        {
          san: 'c3 dxc3',
          di: 'Ofreces otro peón con c3. Si las negras lo capturan, tus piezas se desarrollan muy rápido hacia el rey rival.',
          hacer: [{ marcar: ['c3'], tipo: 'x' }],
        },
        {
          san: 'Bc4 cxb2',
          di: 'Tu alfil mira hacia f7, el punto débil. Las negras se comen otro peón, pero ahora tienes un alfil que apunta al rey.',
          hacer: [{ flecha: ['c4', 'f7'] }],
        },
        {
          san: 'Bxb2 Qg5',
          di: 'Recuperas el peón y tu alfil de b2 mira la diagonal larga. La dama negra sale a g5 y ataca g2: parece que gana un peón más.',
          hacer: [{ flecha: ['b2', 'g7'] }, { flecha: ['g5', 'g2'] }],
        },
        {
          san: 'Nf3',
          di: 'Atacas la dama con el caballo. Ella tiene dos caminos: retirarse con calma o ser golosa y capturar el peón de g2.',
          hacer: [{ flecha: ['f3', 'g5'] }],
          variantes: [
            {
              nombre: '¿Y si no cae? 6…Bb4+',
              san: 'Bb4+ Nc3 Qh5 O-O Ne7',
              di: 'Si las negras dan jaque y se retiran con la dama, sobreviven. Aun así, tienes más espacio y piezas activas: la trampa falla si el rival sabe.',
            },
          ],
        },
        {
          san: 'Qxg2 Bxf7+',
          di: 'La dama se come el peón de g2 y ataca tu torre. Tú sacrificas el alfil en f7 con jaque. Las negras capturan con el rey.',
          hacer: [{ marcar: ['f7'], tipo: 'sol' }],
        },
        {
          san: 'Kxf7 Rg1',
          di: 'Tu torre ataca la dama, que debe huir. El rey negro quedó al descubierto en f7, y eso es lo que vas a aprovechar.',
          hacer: [{ flecha: ['g1', 'g2'] }],
        },
        {
          san: 'Qh3 Ng5+',
          di: 'La dama se refugia en h3. ¡Jaque de caballo! Ng5 ataca al rey y a la dama a la vez: es una horquilla (un golpe doble).',
          hacer: [{ flecha: ['g5', 'f7'] }, { flecha: ['g5', 'h3'] }],
        },
        {
          san: 'Ke8 Nxh3',
          di: 'El rey se aparta y tu caballo captura la dama. Te quedas con una dama de más y un ataque enorme. ¡La trampa funcionó!',
          hacer: [{ marcar: ['h3'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x11-e4', tipo: 'mueve', modo: 'ajedrez', fen: 'rnb2bnr/pppp1kpp/8/8/4P3/5N1q/PB3P1P/RN1QK1R1 w Q - 2 9',
        objetivo: 'llega', pieza: 'f3', destino: 'g5', solucion: ['f3g5'],
        enunciado: '¡Aprovecha la trampa! Da jaque con el caballo y ataca también la dama.',
        explicacion: 'Ng5+ es una horquilla: ataca al rey y a la dama, y después se captura en h3.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el caballo que está en f3.',
          'no-cumple-objetivo': 'Tu caballo salta a la casilla g5, junto al rey rival.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: '¿Caes o no caes?',
      ejercicios: [
        {
          id: 'x11-e5', tipo: 'mueve', modo: 'ajedrez', fen: FEN_TRAS_2_D5,
          objetivo: 'captura', destino: 'd5', solucion: ['e4d5'],
          enunciado: '¿Caes? fxe5 parece natural, pero pierde una torre. Captura en d5 con tu peón.',
          explicacion: 'exd5 sigue el juego normal. Con fxe5?, Qh4+ y la dama negra gana la torre de h1.',
          pistas: { 'no-cumple-objetivo': 'El peón de e4 captura en diagonal el peón de d5.' },
        },
        {
          id: 'x11-e6', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ESPEJO_TRAS_BC4,
          objetivo: 'llega', pieza: 'c1', destino: 'e3', solucion: ['c1e3'],
          enunciado: '¿Caes? Al espejo: tú llevas las blancas. Nd4 pierde material; saca el alfil a e3.',
          explicacion: 'Be3 cambia alfiles y defiende. Con Nd4?, el sacrificio en f2 deja tu rey al descubierto.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el alfil de c1, el que mira hacia el centro.',
            'no-cumple-objetivo': 'El alfil de c1 sale por su diagonal hasta e3.',
          },
        },
        {
          id: 'x11-e7', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ESPEJO_TRAS_NC3,
          objetivo: 'llega', pieza: 'd4', destino: 'e3', solucion: ['d4e3'],
          enunciado: '¿Caes? Al espejo: tu dama está atacada. No vayas a c3; da jaque a e3.',
          explicacion: 'Qe3+ evita la clavada. Con Qc3?, Bb4 clava la dama y la pierdes por un alfil.',
          pistas: {
            'pieza-no-corresponde': 'Mueve tu dama, la que está en d4.',
            'no-cumple-objetivo': 'Tu dama baja un paso en diagonal hasta e3 y da jaque.',
          },
        },
        {
          id: 'x11-e8', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ESPEJO_TRAS_NF3,
          objetivo: 'llega', pieza: 'f1', destino: 'b5', solucion: ['f1b5'],
          enunciado: '¿Caes? Al espejo: tu dama está atacada. No captures el peón: da jaque con el alfil.',
          explicacion: 'Bb5+ salva tu dama. Con Qxg7?, las negras sacrifican en f2 y te capturan la dama.',
          pistas: { 'no-cumple-objetivo': 'El alfil de f1 sube por su diagonal hasta b5 y da jaque.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Conoces cuatro trampas del Gambito de Rey y del Danés! Ahora sabes poner la trampa y también no caer en ella.' },
  ],
};
