// Intermedia 16: Gambito de Rey (blancas). 1.e4 e5 2.f4, con tres líneas:
// aceptado con 3…d6: 2…exf4 3.Nf3 d6 4.Bc4 h6 5.h4 Be6 6.Qe2 Nc6 7.Nc3 Bg4 8.Qf2 Nf6 9.d4 Qe7 10.O-O Bxf3 11.Nd5 Nxd5 12.exd5;
// aceptado con 3…Be7: 2…exf4 3.Nf3 Be7 4.Bc4 Bh4+ 5.Kf1 d5 6.Bxd5 Nf6 7.Nxh4 Nxd5 8.exd5 Qxh4 9.Qe2+ Kd8 10.Qf2 Qxf2 11.Kxf2;
// rehusado con 2…Bc5: 3.Nf3 d6 4.c3 Nf6 5.d4 exd4 6.cxd4 Bb6 7.Nc3 O-O 8.e5 dxe5 9.fxe5 Nd5 10.Bc4 Be6 11.Qb3 c6 12.O-O. Estilo: peones centrales.
// Fuentes PGN de Eric (solo jugadas, los comentarios son de Capi): curso "Long Live the King's Gambit" (Nepo), capítulos del gambito aceptado (3…d6 4.Bc4 h6 5.h4 Be6/Be7/Nf6,
// 4.d4, 3…Be7 4.Bc4 Bh4+) y de 2…Bc5 (3…d6 4.c3 con Nf6, Nc6, Bb6, Bg4, Qe7). Cada jugada de líneas y variantes se buscó con tools/explorar-apertura.mjs.
// Stockfish (prof. 14 a 18, puntos de vista de las blancas): final de la línea 1 -0,40 (negras algo mejor: por eso solo se habla de posición pareja); línea 2 +0,95 y línea 3 +0,92
// (ventaja pequeña blanca). Variantes: 4.d4 -0,44; 5…Be7 +0,06; 5…Nf6 -0,31; 6…Nf6 -0,02; 6…Nd7 -0,16; 5…d6 (Be7) +0,85; 5…Be7 +0,03; 5…c6 +0,18; 4…Nc6 +0,24; 4…Bb6 +0,24;
// 4…Bg4 +0,46; 6…Bb4 +0,73; 4…Qe7 con 6…Qxe4 7.Kf2 da +5,2 (prof. 18, 1 línea): las blancas quedan mucho mejor; es la única afirmación fuerte del texto.
// Recorte: las líneas siguen en las fuentes; se cortan en la jugada 11 o 12 para no pasar de 12 por bando.

const FEN_TRAS_E5 = 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2';
const FEN_TRAS_EXF4 = 'rnbqkbnr/pppp1ppp/8/8/4Pp2/8/PPPP2PP/RNBQKBNR w KQkq - 0 3';
const FEN_TRAS_D6 = 'rnbqkbnr/ppp2ppp/3p4/8/4Pp2/5N2/PPPP2PP/RNBQKB1R w KQkq - 0 4';
const FEN_ANTES_BXF4 = 'rn1qk1nr/ppp2ppp/3p4/8/2BPPpbb/5N2/PPP3PP/RNBQ1K1R w kq - 1 7';
const FEN_PLANES = 'r2qkb1r/ppp2pp1/2np1n1p/8/2BPPpbP/2N2N2/PPP2QP1/R1B1K2R b KQkq - 0 9'; // tras 9.d4

// Los primeros pasos son iguales en las líneas aceptadas (DRY).
const P = {
  e4: {
    san: 'e4 e5',
    di: 'Abres con e4 y las negras contestan e5. Hoy llevas las blancas y jugarás un gambito: ofrecer un peón a cambio de juego rápido y ataque.',
    hacer: [{ marcar: ['e4', 'e5'], tipo: 'zona' }],
  },
  f4: {
    san: 'f4 exf4',
    di: 'f4 es la jugada del gambito: ofreces el peón de f, el de tu rey. Si las negras lo comen, tú sacas piezas rápido y abres la columna f.',
    hacer: [{ marcar: ['f4'], tipo: 'objetivo' }, { flecha: ['f2', 'f4'] }],
  },
};

export default {
  id: 'i16',
  numero: 16,
  titulo: 'Gambito de Rey',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Gambito de Rey',
      texto: 'Regalas el peón de f para ganar juego rápido y atacar. Una apertura valiente, con blancas.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: FEN_PLANES,
      modo: 'suelta',
      pasos: [
        { di: 'Así luce el gambito aceptado: ofreciste el peón de f a cambio de un juego rápido.', hacer: [] },
        { di: 'Tu plan: un centro fuerte, con los peones de e4 y d4.', hacer: [{ marcar: ['e4', 'd4'], tipo: 'zona' }] },
        { di: 'Tu alfil de c4 apunta a f7, el punto más débil de las negras.', hacer: [{ limpiar: true }, { flecha: ['c4', 'f7'] }] },
        { di: 'Y tu alfil de c1 puede recuperar el peón de f4 cuando llegue su momento.', hacer: [{ limpiar: true }, { marcar: ['f4'], tipo: 'objetivo' }, { flecha: ['c1', 'f4'] }] },
        { di: 'Las negras tienen un peón extra: su plan es sacar las piezas y enrocar con calma.', hacer: [{ limpiar: true }, { marcar: ['g8', 'h8'], tipo: 'luz' }] },
        { di: 'El juego es parejo: gana quien juegue con más precisión.', hacer: [{ reiniciar: true }] },
      ],
    },
    {
      tipo: 'linea',
      id: 'i16-d6',
      titulo: 'Gambito aceptado: 3…d6',
      cabecera: 'Gambito de Rey aceptado · 3…d6 · con blancas · peones centrales',
      lado: 'w',
      intro: 'Tú llevas las blancas y ofreces el peón de f (eso es un gambito). Si las negras lo aceptan con exf4 y juegan d6, tú sacas piezas rápido, ocupas el centro y buscas ataque. ¡Dale a Siguiente!',
      pasos: [
        P.e4,
        P.f4,
        {
          san: 'Nf3 d6',
          di: 'Tu caballo sale a f3 y vigila h4: así la dama negra no puede darte jaque allí. Las negras contestan d6 para sostener su centro y liberar su alfil.',
          hacer: [{ flecha: ['f3', 'h4'] }],
          variantes: [{
            nombre: '¿Y si 4.d4?',
            san: 'd4 g5 g3 Bg7 Nc3 Nc6 d5 Ne5 gxf4 gxf4 Bxf4',
            di: 'Otra idea blanca: tomar el centro con d4 y recuperar el peón con g3 y gxf4. Las negras defienden con g5 y Bg7. La posición es pareja.',
          }],
        },
        {
          san: 'Bc4 h6',
          di: 'El alfil sale a c4 y apunta a f7. Con h6 las negras se preparan para jugar g5 y guardar el peón de f4.',
          hacer: [{ flecha: ['c4', 'f7'] }],
        },
        {
          san: 'h4',
          di: 'h4 es un golpe típico del gambito: frena el avance g5 de las negras. Tu peón de h4 se vuelve una pieza clave de la lucha por f4.',
          hacer: [{ marcar: ['h4', 'g5'], tipo: 'zona' }],
          variantes: [
            {
              nombre: 'Otra idea: 5…Be7',
              san: 'Be7 d4 Bg4 Bxf4 Bxh4 g3 Bf6 Qd3',
              di: 'Las negras van por el peón de h4. Tú sigues con d4 y Bxf4 y, después de g3, tu dama a d3. La posición queda equilibrada.',
            },
            {
              nombre: 'Otra idea: 5…Nf6',
              san: 'Nf6 Nc3 Nc6 d4 Nh5 Nd5',
              di: 'Con Nf6 las negras atacan e4. Tú sacas el caballo a c3, juegas d4 y saltas a d5: tus piezas salen rápido. El juego sigue siendo parejo.',
            },
          ],
        },
        {
          san: 'Be6 Qe2',
          di: 'Las negras ofrecen cambiar alfiles en e6. Tú pones la dama en e2: protege a tu alfil de c4 y vigila la columna e.',
          hacer: [{ marcar: ['e2'], tipo: 'luz' }, { flecha: ['e2', 'c4'] }],
          variantes: [
            {
              nombre: 'Otra idea: 6…Nf6',
              san: 'Nf6 Bxe6 fxe6 d4 Be7 Bxf4 O-O',
              di: 'Si las negras sacan el caballo, cambias alfiles en e6, juegas d4 y recuperas el peón con Bxf4. Las dos partes están muy parejas.',
            },
            {
              nombre: 'Otra idea: 6…Nd7',
              san: 'Nd7 d4 Bxc4 Qxc4 Ngf6 Nc3 Nh5',
              di: 'Tras d4 se cambian los alfiles en c4 y tu dama queda activa en el centro. Es una posición pareja, con juego para ambos.',
            },
          ],
        },
        {
          san: 'Nc6 Nc3',
          di: 'Las negras sacan su caballo a c6. Tú desarrollas el tuyo a c3: tus piezas van saliendo rápido, que es justo lo que busca el gambito.',
          hacer: [{ flecha: ['b1', 'c3'] }],
        },
        {
          san: 'Bg4 Qf2',
          di: 'El alfil negro clava tu caballo de f3 contra la dama. Tú llevas la dama a f2: sale de la clavada y se queda cerca de tu rey.',
          hacer: [{ flecha: ['g4', 'f3'] }, { marcar: ['f2'], tipo: 'luz' }],
        },
        {
          san: 'Nf6 d4',
          di: 'Las negras sacan el otro caballo. Tú juegas d4 y formas un centro de dos peones, e4 y d4: es una de las ideas más importantes del gambito.',
          hacer: [{ marcar: ['d4', 'e4'], tipo: 'zona' }],
        },
        {
          san: 'Qe7 O-O',
          di: 'La dama negra se pone en e7. Tú enrocas: tu rey ya está a salvo y tu torre sale de la esquina para entrar en juego.',
          hacer: [{ marcar: ['g1', 'f1'], tipo: 'luz' }],
        },
        {
          san: 'Bxf3 Nd5',
          di: 'Las negras cambian el alfil por tu caballo de f3. Tú no recapturas aún: Nd5 ataca a la vez la dama de e7 y el caballo de f6.',
          hacer: [{ flecha: ['d5', 'e7'] }, { flecha: ['d5', 'f6'] }],
        },
        {
          san: 'Nxd5 exd5',
          di: 'Las negras toman tu caballo y tú recapturas con el peón de e4: ahora el peón de d5 ataca al caballo de c6. La partida sigue pareja y llena de lucha.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }, { flecha: ['d5', 'c6'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'i16-e1', tipo: 'mueve', modo: 'ajedrez', fen: FEN_TRAS_E5,
        objetivo: 'llega', pieza: 'f2', destino: 'f4', solucion: ['f2f4'],
        enunciado: 'Las negras contestaron e5. ¡Haz la jugada que da nombre a esta apertura!',
        explicacion: 'f4 ofrece el peón de f: es el gambito del rey.',
        pistas: {
          'pieza-no-corresponde': 'Usa el peón de tu rey que está junto al alfil de f1.',
          'no-cumple-objetivo': 'El peón de f2 avanza dos pasos hasta f4.',
        },
      },
    },
    {
      tipo: 'linea',
      id: 'i16-be7',
      titulo: 'Gambito aceptado: 3…Be7',
      cabecera: 'Gambito de Rey aceptado · 3…Be7 · con blancas · peones centrales',
      lado: 'w',
      intro: 'Si las negras sacan el alfil a e7, pueden darte jaque desde h4. Tú mueves el rey a f1: pierdes el enroque, pero la partida se abre con muchos cambios. ¡Atento a cada captura!',
      pasos: [
        P.e4,
        P.f4,
        {
          san: 'Nf3 Be7',
          di: 'Tu caballo sale a f3 y vigila h4. Las negras sacan el alfil a e7, desde donde pueden dar jaque en la casilla h4.',
          hacer: [{ flecha: ['f3', 'h4'] }, { marcar: ['e7'], tipo: 'sol' }],
        },
        {
          san: 'Bc4 Bh4+',
          di: 'Tu alfil sale a c4 y apunta a f7. Las negras dan jaque con el alfil en h4: podrías capturarlo con el caballo, pero aquí lo mejor es mover el rey.',
          hacer: [{ flecha: ['h4', 'e1'] }, { marcar: ['e1'], tipo: 'x' }],
        },
        {
          san: 'Kf1',
          di: 'Tu rey se va a f1. Pierdes el enroque, pero el jaque se acaba y tu juego sigue. Es uno de los precios del gambito.',
          hacer: [{ marcar: ['f1'], tipo: 'luz' }],
          variantes: [
            {
              nombre: 'Otra idea: 5…d6',
              san: 'd6 d4 Bg4 Bxf4 Nc6 c3 Qf6 Be3 O-O-O Nd2',
              di: 'Las negras sacan alfil y caballo; tú recuperas el peón con Bxf4 y cuidas tu centro con c3. Las blancas tienen algo más de espacio.',
            },
            {
              nombre: 'Otra idea: 5…Be7',
              san: 'Be7 Nc3 Nf6 e5 Nh5 Qe2 O-O g4 fxg3 d4',
              di: 'El alfil vuelve a e7. Tú sacas el caballo, avanzas e5 y buscas ataque con g4. La posición es pareja.',
            },
            {
              nombre: 'Otra idea: 5…c6',
              san: 'c6 Nc3 Be7 d4 d5 exd5 Nf6 dxc6 O-O cxb7 Bxb7 Bxf4 Nc6 a3 Na5',
              di: 'Con c6 las negras preparan d5. Tú sacas el caballo y d4 gana el centro; tras varios cambios la posición queda pareja.',
            },
          ],
        },
        {
          san: 'd5 Bxd5',
          di: 'Las negras atacan tu alfil con d5. Tú lo cambias por el peón: Bxd5 toma y abre el centro.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'Nf6 Nxh4',
          di: 'Las negras atacan tu alfil con Nf6. Pero tu caballo se come el alfil de h4, que se había quedado sin protección.',
          hacer: [{ flecha: ['f6', 'd5'] }, { marcar: ['h4'], tipo: 'sol' }],
        },
        {
          san: 'Nxd5 exd5',
          di: 'Las negras toman tu alfil de d5 con el caballo y tú recapturas con el peón de e4. Cada bando ha perdido un alfil.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'Qxh4 Qe2+',
          di: 'La dama negra se come el caballo de h4. Tú das jaque con la dama en e2: el rey negro está en el centro.',
          hacer: [{ flecha: ['e2', 'e8'] }, { marcar: ['e8'], tipo: 'x' }],
        },
        {
          san: 'Kd8 Qf2',
          di: 'El rey negro pierde el enroque y se va a d8. Tu dama va a f2 y ataca a la dama negra de h4 por la diagonal.',
          hacer: [{ flecha: ['f2', 'h4'] }],
        },
        {
          san: 'Qxf2 Kxf2',
          di: 'Cambian las damas y tu rey recaptura. Hay el mismo material y tu rey está en el centro: las blancas tienen una pequeña ventaja, pero hay que jugar con cuidado.',
          hacer: [{ marcar: ['f2'], tipo: 'luz' }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'i16-rehusado',
      titulo: 'Gambito rehusado: 2…Bc5',
      cabecera: 'Gambito de Rey rehusado · 2…Bc5 · con blancas · peones centrales',
      lado: 'w',
      intro: 'A veces las negras no toman el peón y juegan Bc5. Eso se llama gambito rehusado ("rehusar" es decir que no). Tú construyes un centro con c3 y d4 y ganas espacio. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'e4 e5 f4 Bc5',
          di: 'Ofreces el peón con f4 y esta vez las negras no lo toman: sacan el alfil a c5. Tu peón de f4 sigue en el tablero y el alfil negro apunta a f2.',
          hacer: [{ marcar: ['f4', 'c5'], tipo: 'zona' }],
        },
        {
          san: 'Nf3 d6',
          di: 'Tu caballo sale a f3 y ataca e5. Las negras lo defienden con d6, que además abre la diagonal de su alfil de c8.',
          hacer: [{ flecha: ['f3', 'e5'] }],
        },
        {
          san: 'c3',
          di: 'c3 prepara d4 para tener dos peones en el centro y le quita al alfil negro la casilla d4.',
          hacer: [{ marcar: ['c3', 'd4'], tipo: 'zona' }],
          variantes: [
            {
              nombre: 'Otra idea: 4…Nc6',
              san: 'Nc6 b4 Bb6 a4',
              di: 'Las negras sacan el otro caballo. Tú avanzas b4 para echar al alfil y a4 para seguir ganando espacio. La posición es pareja.',
            },
            {
              nombre: 'Otra idea: 4…Bb6',
              san: 'Bb6 fxe5 dxe5 Na3 Nf6 Nc4',
              di: 'El alfil se retira enseguida. Tú tomas en e5 y llevas el caballo a c4 para atacar el peón. La posición es pareja.',
            },
            {
              nombre: 'Otra idea: 4…Bg4',
              san: 'Bg4 h3 Bxf3 Qxf3 Nd7 d3 Ne7 Be2 O-O f5',
              di: 'El alfil negro clava tu caballo. Con h3 le preguntas, y tras los cambios ganas espacio con f5. Tienes una pequeña ventaja.',
            },
            {
              nombre: '¿Y si 4…Qe7? (trampa)',
              san: 'Qe7 d4 exd4 cxd4 Qxe4 Kf2',
              di: 'Si la dama negra se lleva el peón de e4, es un error: tras Kf2 las blancas quedan mucho mejor.',
            },
          ],
        },
        {
          san: 'Nf6 d4',
          di: 'Las negras atacan tu peón de e4 con Nf6. Tú juegas d4 y pones dos peones juntos en el centro, e4 y d4. ¡Es el plan de esta línea!',
          hacer: [{ marcar: ['d4', 'e4'], tipo: 'zona' }],
        },
        {
          san: 'exd4 cxd4',
          di: 'Las negras cambian en d4 y tú recapturas con el peón de c3: el peón de d4 ataca al alfil y ya tienes un centro firme.',
          hacer: [{ flecha: ['d4', 'c5'] }],
          variantes: [{
            nombre: 'Otra idea: 6…Bb4',
            san: 'Bb4 Bd2 Bxd2 Nbxd2 O-O Bd3 c5 d5 Qe7 Qe2 Re8 O-O-O Na6',
            di: 'El alfil negro va a b4 y se cambia por el tuyo en d2. Las blancas se quedan con algo más de espacio: una ventaja pequeña.',
          }],
        },
        {
          san: 'Bb6 Nc3',
          di: 'El alfil se retira a b6. Tu caballo sale a c3: apoya el peón de e4 y vigila la casilla d5.',
          hacer: [{ flecha: ['b1', 'c3'] }],
        },
        {
          san: 'O-O e5',
          di: 'Las negras enrocan. Tú avanzas e5: atacas al caballo de f6 y ganas espacio. Tu peón se convierte en una cuña en el campo rival.',
          hacer: [{ flecha: ['e5', 'f6'] }],
        },
        {
          san: 'dxe5 fxe5',
          di: 'Las negras toman en e5 y tú recapturas con el peón de f. Tu peón de gambito llegó al centro y la columna f queda abierta para tu torre.',
          hacer: [{ marcar: ['e5'], tipo: 'sol' }],
        },
        {
          san: 'Nd5 Bc4',
          di: 'El caballo negro salta a d5. Tú sacas el alfil a c4 y presionas a ese caballo, que es una pieza muy importante para las negras.',
          hacer: [{ flecha: ['c4', 'd5'] }],
        },
        {
          san: 'Be6 Qb3',
          di: 'Las negras defienden d5 con Be6. Tu dama sale a b3, detrás del alfil: la presión sobre d5 aumenta.',
          hacer: [{ flecha: ['b3', 'd5'] }],
        },
        {
          san: 'c6 O-O',
          di: 'Con c6 las negras refuerzan d5. Tú enrocas: rey a salvo. Tienes más espacio y piezas activas: una ventaja pequeña para las blancas.',
          hacer: [{ marcar: ['g1', 'f1'], tipo: 'luz' }],
        },
      ],
    },
    {
      tipo: 'desafio',
      titulo: 'Los pasos clave del gambito',
      ejercicios: [
        {
          id: 'i16-e2', tipo: 'mueve', modo: 'ajedrez', fen: FEN_TRAS_EXF4,
          objetivo: 'llega', pieza: 'g1', destino: 'f3', solucion: ['g1f3'],
          enunciado: 'Las negras comieron en f4. Saca tu caballo de rey a la casilla que vigila h4.',
          explicacion: 'Nf3 desarrolla una pieza y vigila h4: la dama negra no puede dar jaque.',
          pistas: { 'no-cumple-objetivo': 'El caballo de g1 salta a la casilla de enfrente del peón f.' },
        },
        {
          id: 'i16-e3', tipo: 'mueve', modo: 'ajedrez', fen: FEN_TRAS_D6,
          objetivo: 'llega', pieza: 'f1', destino: 'c4', solucion: ['f1c4'],
          enunciado: 'Apunta con tu alfil de rey al punto más débil de las negras: f7.',
          explicacion: 'Bc4 mira a f7, el punto más débil del rival.',
          pistas: { 'no-cumple-objetivo': 'El alfil de f1 sale por la diagonal que apunta a f7.' },
        },
        {
          id: 'i16-e4', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_BXF4,
          objetivo: 'captura', destino: 'f4', solucion: ['c1f4'],
          enunciado: 'Es el momento de recuperar el peón del gambito. ¡Toma en f4 con tu alfil!',
          explicacion: 'Bxf4 recupera el peón y saca tu alfil al juego.',
          pistas: { 'no-cumple-objetivo': 'Tu alfil de c1 llega a f4 por la diagonal libre.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces el Gambito de Rey! Ofreces un peón, ganas juego rápido y buscas el centro.' },
  ],
};
