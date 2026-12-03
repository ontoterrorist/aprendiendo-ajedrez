// Trampas 6: Trampas de Caro, Francesa y Escandinava.
// Trampa 1 (blancas, Caro-Kann): 1.e4 c6 2.d4 d5 3.Nc3 dxe4 4.Nxe4 Nd7 5.Qe2 Ngf6?? 6.Nd6# (mate con el rey encerrado).
// Trampa 2 (blancas, Caro-Kann): 5.Ng5 h6 6.Ne6! fxe6?? 7.Qh5+ g6 8.Qxg6# (el "ataque del caballo"; 5…h6 es jugable: la trampa solo cae si las negras comen en e6).
// Trampa 3 (blancas, Francesa del Cambio): 1.e4 e6 2.d4 d5 3.exd5 exd5 4.Nf3 Bd6 5.c4 Ne7? 6.c5 (el alfil queda atrapado).
// Trampa 4 (blancas, Escandinava): 1.e4 d5 2.exd5 Qxd5 3.Nc3 Qd8 4.Bc4 Nf6 5.Nf3 Bg4? 6.Ne5 Bxd1?? 7.Bxf7# (mate).
// Fuentes PGN (cursos de Eric): "11 Opening Traps with 1.e4" (Bartholomew: "Smothered King" y "Knight Raid" de la Caro-Kann), árbol "Traps" (traps1-3 y "Common Opening Traps and Blunders 1.e4"
// de Toth) para la Francesa del Cambio (5.c4 Ne7 6.c5) y la Escandinava (4.Bc4 Nf6 5.Nf3 Bg4 6.Ne5). Cada jugada de las líneas principales salió del explorador.
// Comprobado con Stockfish (prof. 16): trampa 1: 5…Ngf6 6.Nd6# es mate y 5…Ndf6 6.Nxf6+ Nxf6 7.Nf3 queda igualado (−0,0). Trampa 2: 6.Ne6 fxe6 7.Qh5+ g6 8.Qxg6# es mate forzado (la mejor defensa
// 6…Qb6 deja la partida igualada, +0,3); 5…Ngf6 6.Bc4 e6 queda igualado (+0,3). Trampa 3: 6.c5 gana una pieza (+5,8, incluso con 6…Bxc5 7.dxc5); la defensa 5…c6 queda igualada (+0,1). Trampa 4:
// 6…Bxd1 7.Bxf7# es mate; 5…Bg4 6.Ne5 ya da +3,4 con la mejor defensa (6…Be6) y 5…Bf5 queda igualado (+0,3). Las jugadas de defensa que no figuran en los PGN (5…Bf5 6.d4 e6, 6…Be6 7.Bxe6 …,
// 6…Qb6 7.Nxf8 …) se usan porque Stockfish las respalda. Recorte: no se incluye ninguna trampa de la Francesa "Alekhine-Chatard" ni del Winawer: Stockfish no halló en ellas una trampa limpia que gane
// material o dé mate. Las explicaciones de Capi son originales (CC BY 4.0).

const FEN_TRAS_5NG5H6 = 'r1bqkbnr/pp1nppp1/2p4p/6N1/3P4/8/PPP2PPP/R1BQKBNR w KQkq - 0 6';
const FEN_TRAS_4ND7 = 'r1bqkbnr/pp1npppp/2p5/8/3PN3/8/PPP2PPP/R1BQKBNR w KQkq - 1 5';
const FEN_TRAS_4BD6 = 'rnbqk1nr/ppp2ppp/3b4/3p4/3P4/5N2/PPP2PPP/RNBQKB1R w KQkq - 2 5';
const FEN_TRAS_5BG4 = 'rn1qkb1r/ppp1pppp/5n2/8/2B3b1/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 6 6';

// Los cuatro primeros pares de jugadas de la Caro-Kann con 3.Nc3 (comunes a las trampas 1 y 2).
const CARO = [
  { san: 'e4 c6', di: 'Las negras responden con ...c6: es la Defensa Caro-Kann. Prepara ...d5 apoyando el peón del centro con otro peón, y por eso es una defensa muy sólida.', hacer: [{ marcar: ['c6'], tipo: 'zona' }] },
  { san: 'd4 d5', di: 'Tomas el centro con dos peones. Las negras plantan el suyo en d5 y atacan a tu peón de e4.', hacer: [{ marcar: ['d4', 'e4'], tipo: 'zona' }] },
  { san: 'Nc3 dxe4', di: 'Nc3 defiende al peón de e4 con una pieza. Las negras lo toman igual: es la jugada principal de esta defensa.', hacer: [{ marcar: ['e4'], tipo: 'pista' }] },
  { san: 'Nxe4 Nd7', di: 'Recuperas el peón con el caballo. Las negras sacan el caballo de b8 a d7 para poder sacar después el otro a f6. Es natural, pero deja casillas débiles, como d6.', hacer: [{ marcar: ['d6'], tipo: 'objetivo' }] },
];

export default {
  id: 'x06',
  numero: 6,
  titulo: 'Trampas de Caro, Francesa y Escandinava',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Trampas de Caro, Francesa y Escandinava',
      texto: 'Mates con caballo, un alfil atrapado y un mate de alfil en f7: cuatro trampas contra defensas sólidas.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'x06-caro-nd6',
      titulo: 'Caro-Kann: el rey encerrado',
      cabecera: 'Caro-Kann · 3.Nc3 dxe4 4.Nxe4 Nd7 · con blancas · peones centrales',
      lado: 'w',
      final: 'mate',
      intro: 'En la Caro-Kann un caballo en d7 le quita casillas a su propio rey. Si las negras no lo notan, un salto a d6 y, de pronto, ¡mate! Es una trampa muy rápida. Llevas las blancas.',
      pasos: [
        ...CARO,
        {
          san: 'Qe2',
          di: '¡Qe2! Una jugada tranquila, pero con trampa: tu dama queda detrás del caballo de e4 y mira al rey por la columna e. Una respuesta natural pierde de inmediato.',
          hacer: [{ marcar: ['e7'], tipo: 'x' }, { flecha: ['e2', 'e8'] }],
          variantes: [{
            nombre: 'Cómo evitarla: 5…Ndf6',
            san: 'Ndf6 Nxf6+ Nxf6 Nf3',
            di: 'Con ...Ndf6 el caballo sale de d7 y deja casillas libres al rey, así que no hay mate. Tras cambiar caballos, la partida está igualada.',
          }],
        },
        {
          san: 'Ngf6 Nd6#',
          di: 'Las negras sacan el otro caballo y... ¡mate! Nd6 da jaque y destapa tu dama: el peón de e7 queda clavado y no puede comer. El rey no tiene casillas.',
          hacer: [{ marcar: ['d6'], tipo: 'sol' }, { marcar: ['e8'], tipo: 'x' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x06-e1', tipo: 'mueve', modo: 'ajedrez', fen: 'r1bqkb1r/pp1npppp/2p2n2/8/3PN3/8/PPP1QPPP/R1B1KBNR w KQkq - 3 6',
        objetivo: 'mate1', solucion: ['e4d6'],
        enunciado: '¡Aprovecha la trampa! Las negras sacaron su otro caballo. Da mate con tu caballo.',
        explicacion: 'Nd6#: el peón de e7 está clavado por tu dama y el rey no tiene casillas.',
        pistas: { 'no-cumple-objetivo': 'Tu caballo de e4 salta a una casilla que da jaque al rey en e8.' },
      },
    },
    {
      tipo: 'linea',
      id: 'x06-caro-ng5',
      titulo: 'Caro-Kann: el ataque del caballo',
      cabecera: 'Caro-Kann · 5.Ng5 h6 6.Ne6 · con blancas · peones centrales',
      lado: 'w',
      final: 'mate',
      intro: 'Otra trampa de la Caro-Kann: tu caballo va a g5 y, si las negras lo atacan con ...h6, lo sacrificas en e6 para abrir el camino a tu dama. Es un sacrificio con mate al final. Llevas las blancas.',
      pasos: [
        ...CARO,
        {
          san: 'Ng5',
          di: 'El caballo salta a g5 y mira a f7, h7 y e6. Las negras tienen que elegir con cuidado: lo más tranquilo es sacar el caballo a f6.',
          hacer: [{ flecha: ['g5', 'f7'] }],
          variantes: [{
            nombre: 'Cómo evitarla: 5…Ngf6',
            san: 'Ngf6 Bc4 e6 Qe2 Nb6 Bd3',
            di: 'Con ...Ngf6 las negras desarrollan una pieza y evitan la trampa. Tras Bc4 e6 la partida queda equilibrada (Stockfish: +0,3).',
          }],
        },
        {
          san: 'h6 Ne6',
          di: 'Las negras atacan al caballo con ...h6. Tú no retrocedes: ¡Ne6! Ofreces el caballo: si el peón de f lo toma, se abre la diagonal de h5 al rey negro.',
          hacer: [{ marcar: ['e6'], tipo: 'sol' }, { marcar: ['g5'], tipo: 'pista' }],
          variantes: [{
            nombre: '¿Y si no cae? 6…Qb6',
            san: 'Qb6 Nxf8 Nxf8 c3 Bf5',
            di: 'Si las negras no toman el caballo, tú lo cambias por el alfil de f8. La partida queda equilibrada: no pierdes nada.',
          }],
        },
        {
          san: 'fxe6 Qh5+',
          di: 'El peón de f cayó en la trampa y comió el caballo. Ahora la diagonal de h5 a e8 está abierta y tu dama da jaque; al rey lo rodean sus propias piezas.',
          hacer: [{ flecha: ['h5', 'e8'] }],
        },
        {
          san: 'g6 Qxg6#',
          di: 'El peón de g6 tapa el jaque, pero tu dama lo toma: es mate. El rey no tiene casillas y nada puede capturar a tu dama en g6.',
          hacer: [{ marcar: ['g6'], tipo: 'sol' }, { marcar: ['e8'], tipo: 'x' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x06-e2', tipo: 'mueve', modo: 'ajedrez', fen: 'r1bqkbnr/pp1np3/2p1p1pp/7Q/3P4/8/PPP2PPP/R1B1KBNR w KQkq - 0 8',
        objetivo: 'mate1', solucion: ['h5g6'],
        enunciado: '¡Aprovecha la trampa! El peón de g6 tapa el jaque de tu dama. ¡Dale mate!',
        explicacion: 'Qxg6#: la dama come el peón con jaque y el rey no tiene escape.',
        pistas: { 'no-cumple-objetivo': 'Tu dama de h5 puede comer un peón negro con jaque.' },
      },
    },
    {
      tipo: 'linea',
      id: 'x06-francesa-c5',
      titulo: 'Francesa del Cambio: el alfil sin salida',
      cabecera: 'Francesa · variante del Cambio · con blancas · peones centrales',
      lado: 'w',
      intro: 'En la variante del Cambio, el alfil negro sale a d6 y el caballo a e7 le cierra una de sus casillas. Entonces un peón blanco en c5 lo ataca y el alfil no tiene a dónde ir. Llevas las blancas.',
      pasos: [
        { san: 'e4 e6', di: 'Las negras responden con ...e6, preparando ...d5: es la Defensa Francesa. Es sólida, pero su alfil de c8 queda encerrado detrás del peón de e6.', hacer: [{ marcar: ['e6'], tipo: 'zona' }] },
        { san: 'd4 d5', di: 'Ocupas el centro con peones y las negras plantan el suyo en d5. Ahora puedes cambiar peones o avanzar a e5; elegimos cambiar.', hacer: [{ marcar: ['d4', 'e4'], tipo: 'zona' }] },
        { san: 'exd5 exd5', di: 'Cambias peones: es la variante del Cambio. Queda una estructura simétrica y las negras liberan el alfil de c8, aunque ya no tienen el centro en tensión.', hacer: [{ marcar: ['d5'], tipo: 'pista' }] },
        { san: 'Nf3 Bd6', di: 'Sacas el caballo y las negras ponen el alfil en d6, mirando tu flanco de rey. Parece activo, pero tiene pocas casillas si lo atacan.', hacer: [{ marcar: ['d6'], tipo: 'objetivo' }] },
        {
          san: 'c4',
          di: '¡c4! El peón ataca el centro y prepara c5. Si las negras responden mal, el alfil de d6 queda en peligro. Hay una respuesta que evita todo.',
          hacer: [{ flecha: ['c4', 'd5'] }],
          variantes: [{
            nombre: 'Cómo evitarla: 5…c6',
            san: 'c6 c5 Bc7 Bd3 h6 O-O',
            di: 'Con ...c6 las negras dejan libre la casilla c7 para el alfil. Tras c5 y Bc7, el alfil está a salvo y la partida queda igualada.',
          }],
        },
        {
          san: 'Ne7 c5',
          di: 'Las negras sacan el caballo a e7 sin ver el peligro: el alfil ya no puede ir a e7. ¡c5! El peón ataca al alfil y le tapa el camino hacia b4.',
          hacer: [{ flecha: ['c5', 'd6'] }, { marcar: ['e7'], tipo: 'x' }, { marcar: ['b4'], tipo: 'x' }],
        },
        {
          san: 'Bxc5 dxc5',
          di: 'El alfil no tiene casillas seguras: se come el peón de c5 y tú recapturas con el peón de d. Ganaste un alfil por un peón.',
          hacer: [{ marcar: ['c5'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x06-e3', tipo: 'mueve', modo: 'ajedrez', fen: 'rnbqk2r/ppp1nppp/3b4/3p4/2PP4/5N2/PP3PPP/RNBQKB1R w KQkq - 1 6',
        objetivo: 'llega', pieza: 'c4', destino: 'c5', solucion: ['c4c5'],
        enunciado: '¡Aprovecha la trampa! El alfil de d6 no tiene casillas. ¡Atácalo con un peón!',
        explicacion: 'c5 ataca al alfil y le tapa el camino a b4: no tiene a dónde ir.',
        pistas: { 'pieza-no-corresponde': 'Usa el peón de c4.', 'no-cumple-objetivo': 'El peón avanza una casilla y ataca al alfil de d6.' },
      },
    },
    {
      tipo: 'linea',
      id: 'x06-escandinava-bxf7',
      titulo: 'Escandinava: el mate de alfil en f7',
      cabecera: 'Escandinava · 4.Bc4 Nf6 5.Nf3 Bg4? · con blancas · peones centrales',
      lado: 'w',
      final: 'mate',
      intro: 'En la Escandinava las negras sacan la dama muy pronto. Si luego clavan tu caballo con ...Bg4, tú puedes dejar tu dama en el aire como cebo: si la toman, tu alfil da mate en f7. Llevas las blancas.',
      pasos: [
        { san: 'e4 d5', di: 'Las negras atacan tu peón de e4 con el de d5 desde la primera jugada: es la Defensa Escandinava. Es directa y simple de aprender.', hacer: [{ flecha: ['d5', 'e4'] }] },
        { san: 'exd5 Qxd5', di: 'Tomas el peón de d5 y las negras lo recuperan con la dama, que sale muy pronto. Eso te da tiempo para desarrollar tus piezas.', hacer: [{ marcar: ['d5'], tipo: 'pista' }] },
        { san: 'Nc3 Qd8', di: 'Tu caballo ataca a la dama y ganas un tiempo. Ella retrocede a d8, que es lo más seguro, y tú ya tienes una pieza desarrollada.', hacer: [{ flecha: ['c3', 'd5'] }] },
        { san: 'Bc4 Nf6', di: 'Tu alfil apunta a f7, que solo defiende el rey. Las negras sacan el caballo a f6 para ayudar a su centro.', hacer: [{ flecha: ['c4', 'f7'] }, { marcar: ['f7'], tipo: 'objetivo' }] },
        {
          san: 'Nf3',
          di: 'Sacas tu caballo y preparas el enroque. Las negras ahora tienen que elegir bien: sacar el alfil a g4 les parece activo, pero abre la puerta a la trampa.',
          hacer: [{ marcar: ['f3'], tipo: 'luz' }],
          variantes: [{
            nombre: 'Cómo evitarla: 5…Bf5',
            san: 'Bf5 d4 e6 O-O',
            di: 'Con ...Bf5 el alfil sale antes de jugar ...e6 y no clava nada. Tras d4 e6 y el enroque, las dos partes tienen buen juego (Stockfish: +0,3).',
          }],
        },
        {
          san: 'Bg4 Ne5',
          di: '¡Ne5! Tu caballo deja de estar clavado y tu dama queda en el aire. Si las negras la toman, el caballo de e5 apoya a tu alfil, y f7 se vuelve un punto de mate.',
          hacer: [{ marcar: ['d1'], tipo: 'x' }, { flecha: ['e5', 'f7'] }],
          variantes: [{
            nombre: '¿Y si no cae? 6…Be6',
            san: 'Be6 Bxe6 fxe6 O-O g6 Qf3',
            di: 'Si las negras retroceden con ...Be6, no hay mate, pero ya quedan peor: cambias los alfiles y sus peones quedan doblados (Stockfish: +3,4 para ti).',
          }],
        },
        {
          san: 'Bxd1 Bxf7#',
          di: 'Las negras se comen la dama. ¡Bxf7# es mate! El caballo de e5 cubre d7 y protege al alfil; al rey le tapan el paso sus propias piezas.',
          hacer: [{ marcar: ['f7'], tipo: 'sol' }, { marcar: ['d7'], tipo: 'x' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x06-e4', tipo: 'mueve', modo: 'ajedrez', fen: 'rn1qkb1r/ppp1pppp/5n2/4N3/2B5/2N5/PPPP1PPP/R1BbK2R w KQkq - 0 7',
        objetivo: 'mate1', solucion: ['c4f7'],
        enunciado: '¡Aprovecha la trampa! Las negras tomaron tu dama. Da mate con el alfil.',
        explicacion: 'Bxf7#: el caballo de e5 lo protege y vigila d7; el rey no escapa.',
        pistas: { 'no-cumple-objetivo': 'Tu alfil de c4 come un peón con jaque al rey.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: '¿Caes o no caes?',
      ejercicios: [
        {
          id: 'x06-e5', tipo: 'mueve', modo: 'ajedrez', fen: FEN_TRAS_5NG5H6,
          objetivo: 'llega', pieza: 'g5', destino: 'e6', solucion: ['g5e6'],
          enunciado: 'Las negras atacaron a tu caballo con ...h6. ¡No retrocedas: sacrifícalo en e6!',
          explicacion: 'Ne6 abre el camino de tu dama: si fxe6, Qh5+ y Qxg6# es mate.',
          pistas: { 'pieza-no-corresponde': 'Usa el caballo de g5.', 'no-cumple-objetivo': 'El caballo salta a una casilla al lado del rey, en la columna e.' },
        },
        {
          id: 'x06-e6', tipo: 'mueve', modo: 'ajedrez', fen: FEN_TRAS_4ND7,
          objetivo: 'llega', pieza: 'd1', destino: 'e2', solucion: ['d1e2'],
          enunciado: 'Las negras sacaron un caballo a d7. Prepara la trampa de Nd6# con tu dama.',
          explicacion: 'Qe2 mira al rey por la columna e: si sacan el otro caballo, Nd6# es mate.',
          pistas: { 'pieza-no-corresponde': 'Usa la dama.', 'no-cumple-objetivo': 'La dama baja una casilla, a la columna del rey negro.' },
        },
        {
          id: 'x06-e7', tipo: 'mueve', modo: 'ajedrez', fen: FEN_TRAS_4BD6,
          objetivo: 'llega', pieza: 'c2', destino: 'c4', solucion: ['c2c4'],
          enunciado: 'El alfil negro está en d6 y tiene pocas casillas. Empuja tu peón de c.',
          explicacion: 'c4 prepara c5: si las negras sacan el caballo a e7, el alfil queda atrapado.',
          pistas: { 'pieza-no-corresponde': 'Usa el peón de c2.', 'no-cumple-objetivo': 'El peón da dos pasos y mira al centro.' },
        },
        {
          id: 'x06-e8', tipo: 'mueve', modo: 'ajedrez', fen: FEN_TRAS_5BG4,
          objetivo: 'llega', pieza: 'f3', destino: 'e5', solucion: ['f3e5'],
          enunciado: 'Las negras clavaron tu caballo con ...Bg4. ¡Ofrece tu dama como cebo!',
          explicacion: 'Ne5: si el alfil toma la dama, Bxf7# es mate.',
          pistas: { 'pieza-no-corresponde': 'Usa el caballo de f3.', 'no-cumple-objetivo': 'El caballo salta al centro, a una casilla que protege a f7.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces cuatro trampas contra defensas sólidas! Fíjate siempre en el rey sin casillas y en f7.' },
  ],
};
