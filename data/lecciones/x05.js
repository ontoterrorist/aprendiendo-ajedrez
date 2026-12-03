// Trampas 5: Trampas Petroff y Philidor.
// Trampa 1 (blancas, Petroff): 1.e4 e5 2.Nf3 Nf6 3.Nxe5 Nxe4? 4.Qe2 Nf6?? 5.Nc6+ Qe7 6.Nxe7 (jaque descubierto: gana la dama).
// Trampa 2 (blancas, Petroff): 3.Nxe5 d6 4.Nf3 Nxe4 5.Nc3 Bf5? 6.Qe2 Qe7 7.Nd5 Qd8 8.d3 (el caballo de e4 queda clavado contra el rey).
// Trampa 3 (blancas, Philidor): 1.e4 e5 2.Nf3 d6 3.Bc4 Nc6 4.Nc3 Bg4 5.h3 Bh5? 6.Nxe5 Bxd1 7.Bxf7+ Ke7 8.Nd5# (mate de Légal).
// Trampa 4 (blancas, Philidor): 3.Bc4 Nf6 4.Nc3 Nbd7 5.Ng5 Qe7? 6.Bxf7+ Qxf7 7.Nxf7 Kxf7 (gana la dama por un alfil y un caballo).
// Fuentes PGN (cursos de Eric): "11 Opening Traps with 1.e4" (Bartholomew: 4…Nf6?? 5.Nc6 y 3…d6 4.Nf3 Nxe4 5.Nc3 Bf5 6.Qe2), árbol "Traps" (traps1-3, "700 Opening Traps", Toth) y
// "Short & Sweet: Jan Gustafsson's 1.e4 e5". Cada jugada de las líneas principales salió del explorador.
// Comprobado con Stockfish (prof. 16-18): trampa 1: 4…Nf6? 5.Nc6+ da +8,5 (4…Qe7 y 4…d5 5.d3 Qe7 dejan a las blancas solo algo mejor, +0,7 a +1,7). Trampa 2: 6.Qe2 gana una pieza (+5,9) y tras
// 6…Qe7 7.Nd5 da +7,8; con 5…Nxc3 las negras igualan. Trampa 3: tras 5…Bh5 la posición ya favorece a las blancas (+2,3) y 6…Bxd1? 7.Bxf7+ Ke7 8.Nd5# es mate; la defensa 5…Bxf3 6.Qxf3 Nf6 queda
// igualada (+0,5; esa línea no figura tal cual en los PGN). Trampa 4: 5.Ng5 es +0,6 con la mejor defensa (5…d5) y 5…Qe7? 6.Bxf7+ da más de +7. La defensa 5…d5 6.exd5 h6 7.Nge4 Nxe4 8.Nxe4 la respalda
// Stockfish. Recorte: la jugada 4…Qe7 (tras 3…Nxe4 4.Qe2) no es una trampa: queda como variante. Las explicaciones de Capi son originales (CC BY 4.0).

const FEN_TRAS_NXE4 = 'rnbqkb1r/pppp1ppp/8/4N3/4n3/8/PPPP1PPP/RNBQKB1R w KQkq - 0 4';
const FEN_TRAS_BF5 = 'rn1qkb1r/ppp2ppp/3p4/5b2/4n3/2N2N2/PPPP1PPP/R1BQKB1R w KQkq - 2 6';
const FEN_TRAS_BH5 = 'r2qkbnr/ppp2ppp/2np4/4p2b/2B1P3/2N2N1P/PPPP1PP1/R1BQK2R w KQkq - 1 6';
const FEN_TRAS_NBD7 = 'r1bqkb1r/pppn1ppp/3p1n2/4p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 4 5';

const PETROFF = { san: 'e4 e5 Nf3 Nf6', di: 'Las negras no defienden e5: contraatacan a e4 con el caballo. Es la Defensa Petroff (o Rusa), una apertura sólida pero con algunas trampas.', hacer: [{ flecha: ['f6', 'e4'] }] };
const PHILIDOR = { san: 'e4 e5 Nf3 d6', di: 'Las negras protegen e5 con un peón y esperan. Es la Defensa Philidor: sólida, pero un poco pasiva, y deja a f7 con poca ayuda.', hacer: [{ marcar: ['d6', 'e5'], tipo: 'zona' }] };

export default {
  id: 'x05',
  numero: 5,
  titulo: 'Trampas Petroff y Philidor',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Trampas Petroff y Philidor',
      texto: 'Una dama que cae por jaque descubierto, un caballo clavado, el mate de Légal y un sacrificio en f7.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'x05-petroff-qe2',
      titulo: 'Petroff: Qe2 y jaque descubierto',
      cabecera: 'Petroff · 3…Nxe4? 4.Qe2 · con blancas · peones centrales',
      lado: 'w',
      intro: 'En la Petroff, las negras a veces comen el peón de e4 demasiado pronto. Tu dama baja a e2 y el rey negro queda en la misma columna. Si el rival se descuida, un salto de caballo gana la dama. Llevas las blancas.',
      pasos: [
        PETROFF,
        {
          san: 'Nxe5',
          di: 'Comes el peón de e5 con el caballo. Las negras tienen una jugada correcta aquí, ...d6, para echar al caballo; la trampa nace si en lugar de eso comen en e4.',
          hacer: [{ marcar: ['e5'], tipo: 'sol' }],
          variantes: [{
            nombre: 'Cómo evitarla: 3…d6',
            san: 'd6 Nf3 Nxe4 d4 d5 Bd3 Nc6 O-O Be7',
            di: 'Con ...d6 las negras echan al caballo y solo después toman en e4. Así juegan la Petroff bien: la posición queda equilibrada y sin trampas.',
          }],
        },
        {
          san: 'Nxe4 Qe2',
          di: 'Las negras comen en e4, pero tu dama ataca ese caballo. Ojo con la columna e: tu caballo de e5 va entre tu dama y el rey negro de e8.',
          hacer: [{ flecha: ['e2', 'e4'] }, { marcar: ['e8'], tipo: 'objetivo' }],
          variantes: [{
            nombre: '¿Y si 4…Qe7?',
            san: 'Qe7 Qxe4 d6 d4 dxe5 dxe5 Nc6',
            di: 'Con ...Qe7 las negras defienden el caballo y, tras los cambios, quedan algo peor (Stockfish: +0,6), pero sin perder pieza. Es la mejor defensa.',
          }],
        },
        {
          san: 'Nf6 Nc6+',
          di: 'El caballo negro retrocede a f6 y la columna e queda libre hasta su rey. Tu caballo salta a c6: jaque de la dama al descubierto y ataque a la dama negra.',
          hacer: [{ flecha: ['e2', 'e8'] }, { flecha: ['c6', 'd8'] }],
        },
        {
          san: 'Qe7 Nxe7',
          di: 'Las negras se cubren del jaque con la dama en e7. Tu caballo se la come: ganas la dama. Si se cubrieran con el alfil, Nxd8 ganaría la dama igualmente.',
          hacer: [{ marcar: ['e7'], tipo: 'sol' }],
        },
        {
          san: 'Bxe7',
          di: 'Las negras recapturan con el alfil. Perdieron su dama por un caballo: una ventaja decisiva para las blancas.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x05-e1', tipo: 'mueve', modo: 'ajedrez', fen: 'rnbqkb1r/pppp1ppp/5n2/4N3/8/8/PPPPQPPP/RNB1KB1R w KQkq - 2 5',
        objetivo: 'llega', pieza: 'e5', destino: 'c6', solucion: ['e5c6'],
        enunciado: '¡Aprovecha la trampa! El caballo negro dejó la columna e. Salta con jaque descubierto.',
        explicacion: 'Nc6+ da jaque con la dama de e2 y ataca a la dama negra: la ganas.',
        pistas: { 'pieza-no-corresponde': 'Usa el caballo de e5.', 'no-cumple-objetivo': 'El caballo salta a una casilla desde la que ataca a la dama negra.' },
      },
    },
    {
      tipo: 'linea',
      id: 'x05-petroff-nc3',
      titulo: 'Petroff: el caballo clavado de e4',
      cabecera: 'Petroff · 3…d6 4.Nf3 Nxe4 5.Nc3 Bf5? · con blancas · peones centrales',
      lado: 'w',
      intro: 'Esta vez las negras juegan bien hasta que defienden su caballo de e4 con el alfil. Es un error: tu dama llega a e2 y el caballo queda clavado, sin poder moverse, y lo ganas. Llevas las blancas.',
      pasos: [
        PETROFF,
        {
          san: 'Nxe5 d6',
          di: 'Comes e5 y las negras echan al caballo con ...d6, que es la jugada correcta. Todo va por buen camino para ellas, por ahora.',
          hacer: [{ flecha: ['d6', 'e5'] }],
        },
        {
          san: 'Nf3 Nxe4',
          di: 'Retiras el caballo y las negras recuperan el peón en e4. Parece una igualdad tranquila, pero el caballo de e4 está muy solo.',
          hacer: [{ marcar: ['e4'], tipo: 'pista' }],
        },
        {
          san: 'Nc3',
          di: 'Nc3 ataca al caballo de e4. Ahora el negro necesita cambiarlo; si lo protege con otra pieza, se mete en el problema que viene.',
          hacer: [{ flecha: ['c3', 'e4'] }],
          variantes: [{
            nombre: 'Cómo evitarla: 5…Nxc3',
            san: 'Nxc3 dxc3 Be7 Bf4 O-O',
            di: 'Con ...Nxc3 las negras cambian el caballo: así no quedan clavadas. Tras dxc3 y el desarrollo de ambos bandos, la posición está equilibrada.',
          }],
        },
        {
          san: 'Bf5 Qe2',
          di: 'Las negras defienden el caballo con el alfil. ¡Qe2! Tu dama ataca por la columna e, y como no queda peón en e7, el caballo está clavado al rey.',
          hacer: [{ flecha: ['e2', 'e8'] }, { marcar: ['e4'], tipo: 'x' }],
        },
        {
          san: 'Qe7 Nd5',
          di: 'Las negras ponen la dama en e7 para defenderse, pero Nd5 ataca a esa dama. Tiene que moverse y ya no puede ayudar al caballo clavado.',
          hacer: [{ flecha: ['d5', 'e7'] }],
        },
        {
          san: 'Qd8 d3',
          di: 'La dama retrocede y con d3 atacas al caballo clavado de e4. No puede huir: si se mueve, deja a su rey en jaque.',
          hacer: [{ flecha: ['d3', 'e4'] }],
        },
        {
          san: 'Be7 dxe4',
          di: 'Las negras tapan la columna con el alfil, pero tu peón captura el caballo y ataca al alfil de f5. Ganaste una pieza, con ventaja decisiva.',
          hacer: [{ marcar: ['e4'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x05-e2', tipo: 'mueve', modo: 'ajedrez', fen: 'rn1qkb1r/ppp2ppp/3p4/3N1b2/4n3/5N2/PPPPQPPP/R1B1KB1R w KQkq - 6 8',
        objetivo: 'llega', pieza: 'd2', destino: 'd3', solucion: ['d2d3'],
        enunciado: '¡Aprovecha la trampa! El caballo de e4 está clavado al rey. Atácalo con un peón.',
        explicacion: 'd3 ataca al caballo, que no puede moverse sin dejar al rey en jaque.',
        pistas: { 'pieza-no-corresponde': 'Usa el peón de d2.', 'no-cumple-objetivo': 'Un paso de peón que ataque al caballo de e4.' },
      },
    },
    {
      tipo: 'linea',
      id: 'x05-legal',
      titulo: 'Philidor: el mate de Légal',
      cabecera: 'Philidor · 3.Bc4 Nc6 4.Nc3 Bg4 · con blancas · peones centrales',
      lado: 'w',
      final: 'mate',
      intro: 'Una trampa clásica, conocida como el mate de Légal: parece que dejas tu dama en el aire, pero en realidad si las negras la toman, tus piezas menores dan mate. Llevas las blancas. ¡Dale a Siguiente!',
      pasos: [
        PHILIDOR,
        {
          san: 'Bc4 Nc6',
          di: 'Tu alfil apunta a f7, el punto más débil de las negras. Ellas sacan el caballo a c6 para defender el centro.',
          hacer: [{ flecha: ['c4', 'f7'] }],
        },
        {
          san: 'Nc3 Bg4',
          di: 'Sacas el caballo de b1. Las negras clavan tu caballo de f3 contra la dama con ...Bg4: amenazan con tomarlo y dañarte.',
          hacer: [{ flecha: ['g4', 'd1'] }],
        },
        {
          san: 'h3',
          di: 'h3 pregunta al alfil: ¿te quedas o te vas? Si toma en f3, tú recapturas con la dama y no pasa nada; pero si se retira a h5, cae en la trampa.',
          hacer: [{ marcar: ['h3'], tipo: 'luz' }],
          variantes: [{
            nombre: 'Cómo evitarla: 5…Bxf3',
            san: 'Bxf3 Qxf3 Nf6 Ne2',
            di: 'Con ...Bxf3 las negras cambian el alfil por el caballo y no hay mate de Légal. Tras Qxf3 y el desarrollo, la partida queda equilibrada.',
          }],
        },
        {
          san: 'Bh5 Nxe5',
          di: '¡Nxe5! Tu caballo come el peón y deja el camino libre: el alfil de h5 puede tomar tu dama en d1. Parece un error, pero es el cebo.',
          hacer: [{ marcar: ['d1'], tipo: 'x' }, { marcar: ['e5'], tipo: 'sol' }],
          variantes: [{
            nombre: '¿Y si 6…Nxe5?',
            san: 'Nxe5 Qxh5 Nxc4 Qb5+ c6 Qxc4',
            di: 'Si las negras capturan primero el caballo, tu dama toma el alfil de h5 y, tras unos cambios, tienes un peón más y mejor posición (Stockfish: +2,0). No hay mate, pero sí ventaja.',
          }],
        },
        {
          san: 'Bxd1 Bxf7+',
          di: 'Las negras se comen tu dama. ¡Bxf7+! El alfil da jaque y el rey solo tiene una casilla: e7. Las piezas negras le tapan las demás.',
          hacer: [{ marcar: ['f7'], tipo: 'zona' }, { marcar: ['e7'], tipo: 'pista' }],
        },
        {
          san: 'Ke7 Nd5#',
          di: 'El caballo salta a d5: es mate. El rey no puede tomar en f7 (lo protege el caballo de e5) ni escapar (sus propias piezas y las tuyas le cierran el paso).',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }, { marcar: ['e7'], tipo: 'x' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x05-e3', tipo: 'mueve', modo: 'ajedrez', fen: 'r2q1bnr/ppp1kBpp/2np4/4N3/4P3/2N4P/PPPP1PP1/R1BbK2R w KQ - 1 8',
        objetivo: 'mate1', solucion: ['c3d5'],
        enunciado: '¡Aprovecha la trampa! El rey negro está en e7. Da mate con un salto de caballo.',
        explicacion: 'Nd5#: el rey no puede tomar en f7 ni escapar a ninguna otra casilla.',
        pistas: { 'no-cumple-objetivo': 'El caballo de c3 salta a una casilla que da jaque al rey en e7.' },
      },
    },
    {
      tipo: 'linea',
      id: 'x05-philidor-ng5',
      titulo: 'Philidor: sacrificio en f7',
      cabecera: 'Philidor · 3.Bc4 Nf6 4.Nc3 Nbd7 · con blancas · peones centrales',
      lado: 'w',
      intro: 'Tu alfil y tu caballo pueden atacar a f7 a la vez, donde solo el rey defiende. Si el rival se defiende mal, sacrificas dos piezas y ganas la dama. Llevas las blancas. ¡Dale a Siguiente!',
      pasos: [
        PHILIDOR,
        {
          san: 'Bc4 Nf6',
          di: 'Tu alfil apunta a f7. Las negras sacan el caballo a f6 y atacan a tu peón de e4. Todo parece normal.',
          hacer: [{ flecha: ['c4', 'f7'] }],
        },
        {
          san: 'Nc3 Nbd7',
          di: 'Sacas el otro caballo y las negras desarrollan el suyo a d7. Así protegen a e5, pero f7 sigue defendido solo por el rey.',
          hacer: [{ marcar: ['f7'], tipo: 'objetivo' }],
        },
        {
          san: 'Ng5',
          di: '¡Ng5! Ahora el alfil y el caballo atacan a f7 dos veces; el rey negro lo defiende una sola. Las negras deben responder con precisión.',
          hacer: [{ flecha: ['g5', 'f7'] }, { flecha: ['c4', 'f7'] }],
          variantes: [{
            nombre: 'Cómo evitarla: 5…d5',
            san: 'd5 exd5 h6 Nge4 Nxe4 Nxe4',
            di: 'Con ...d5 las negras atacan tu alfil y abren el centro. Tomas en d5 y, tras ...h6 y los cambios, estás algo mejor (Stockfish: +0,6), pero ya no hay ataque.',
          }],
        },
        {
          san: 'Qe7 Bxf7+',
          di: 'Las negras ponen la dama en e7 para cuidar el peón de f7. ¡Pero Bxf7+! Sacrificas el alfil con jaque: si la dama recaptura, el caballo toma la dama.',
          hacer: [{ marcar: ['f7'], tipo: 'sol' }, { flecha: ['c4', 'f7'] }],
        },
        {
          san: 'Qxf7 Nxf7',
          di: 'La dama recaptura y Nxf7 se la lleva. Diste un alfil, pero la dama negra, su pieza más valiosa, desaparece del tablero.',
          hacer: [{ marcar: ['f7'], tipo: 'zona' }],
        },
        {
          san: 'Kxf7',
          di: 'El rey recapturó al caballo. Cambiaste dos piezas menores por una dama y un peón: una ventaja grande para las blancas (Stockfish: +7,8).',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x05-e4', tipo: 'mueve', modo: 'ajedrez', fen: 'r1b1kb1r/pppnqppp/3p1n2/4p1N1/2B1P3/2N5/PPPP1PPP/R1BQK2R w KQkq - 6 6',
        objetivo: 'llega', pieza: 'c4', destino: 'f7', solucion: ['c4f7'],
        enunciado: '¡Aprovecha la trampa! La dama negra cuida f7 desde e7. Sacrifica el alfil en f7.',
        explicacion: 'Bxf7+ gana: si Qxf7, Nxf7 se lleva la dama y el rey negro queda expuesto.',
        pistas: { 'pieza-no-corresponde': 'Usa el alfil de c4.', 'no-cumple-objetivo': 'El alfil come el peón de f7 con jaque.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: '¿Caes o no caes?',
      ejercicios: [
        {
          id: 'x05-e5', tipo: 'mueve', modo: 'ajedrez', fen: FEN_TRAS_NXE4,
          objetivo: 'llega', pieza: 'd1', destino: 'e2', solucion: ['d1e2'],
          enunciado: 'Las negras comieron en e4 con el caballo. ¡Pon tu dama en la columna e y ataca!',
          explicacion: 'Qe2 ataca al caballo de e4, que está solo: la trampa del jaque descubierto.',
          pistas: { 'pieza-no-corresponde': 'Usa la dama.', 'no-cumple-objetivo': 'La dama baja una casilla, a la misma columna del rey negro.' },
        },
        {
          id: 'x05-e6', tipo: 'mueve', modo: 'ajedrez', fen: FEN_TRAS_BF5,
          objetivo: 'llega', pieza: 'd1', destino: 'e2', solucion: ['d1e2'],
          enunciado: 'El caballo negro de e4 depende de su alfil. Pon tu dama en e2 y clávalo.',
          explicacion: 'Qe2 clava al caballo contra el rey: no hay peón en e7 que lo tape.',
          pistas: { 'pieza-no-corresponde': 'Usa la dama.', 'no-cumple-objetivo': 'La dama baja una casilla, a la columna del rey negro.' },
        },
        {
          id: 'x05-e7', tipo: 'mueve', modo: 'ajedrez', fen: FEN_TRAS_BH5,
          objetivo: 'llega', pieza: 'f3', destino: 'e5', solucion: ['f3e5'],
          enunciado: 'Las negras mantienen la clavada de f3. ¡Come el peón de e5 y deja tu dama como cebo!',
          explicacion: 'Nxe5: si el alfil toma la dama, Bxf7+ y Nd5# dan mate.',
          pistas: { 'pieza-no-corresponde': 'Usa el caballo de f3.', 'no-cumple-objetivo': 'El caballo come el peón de e5.' },
        },
        {
          id: 'x05-e8', tipo: 'mueve', modo: 'ajedrez', fen: FEN_TRAS_NBD7,
          objetivo: 'llega', pieza: 'f3', destino: 'g5', solucion: ['f3g5'],
          enunciado: 'Solo el rey protege a f7. Ataca ese peón con el caballo de f3, sin comer nada.',
          explicacion: 'Ng5 y el alfil de c4 atacan a f7 dos veces: el rey negro lo defiende una sola.',
          pistas: { 'pieza-no-corresponde': 'Usa el caballo de f3.', 'no-cumple-objetivo': 'El caballo salta hacia delante, a la columna g, y mira a f7.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces cuatro trampas de la Petroff y la Philidor! Cuida tu rey en la columna e y tu peón de f7.' },
  ],
};
