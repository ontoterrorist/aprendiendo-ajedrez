// Apertura básica 16: Apertura Réti con blancas. 1.Nf3 d5 2.c4 c6 3.b3 Bf5 4.Bb2 e6 5.g3 Nf6 6.Bg2 Nbd7 7.O-O h6 8.d3 Be7 9.Nbd2 O-O 10.Rc1
// Fuentes PGN (cursos de Eric): "Short & Sweet: The Réti" y "Fight Like Kramnik: Play 1. Nf3! - The Réti" (Alkhatib), "Starting Out - The Réti" (McDonald) y "The Dynamic Réti" (Davies).
// Línea principal: estructura de Eslava (2…c6 3.b3 Bf5 4.Bb2 e6 5.g3 Nf6 6.Bg2 Nbd7 7.O-O h6 8.d3 Be7 9.Nbd2 O-O 10.Rc1), 20 líneas coinciden hasta 9…O-O.
// Variantes: 2…d4 3.b4 g6 4.g3 Bg7 5.d3 e5 6.Bg2 Ne7 7.O-O O-O 8.a4 (79 líneas); 2…dxc4 3.Na3 g6 4.e4 Bg7 5.Bxc4 c5 6.Qb3 e6; 3…Nf6 4.Bb2 Bg4 5.e3 Nbd7 6.Be2 e6 7.h3.
// Cada jugada se buscó con tools/explorar-apertura.mjs. Comprobado con Stockfish (prof. 18, una línea): línea principal en -0,2 (igualdad);
// 2…d4 queda en +0,6 y 2…dxc4 3.Na3 en +0,7 para las blancas; 3…Nf6 queda en +0,1. Ninguna jugada gana material por fuerza: los textos hablan de plan, no de trampas.
// A diferencia de i10 (Inglesa, 1.c4), aquí se empieza con el caballo y se juega c4 después. Estilo: fianchetto (alfiles en b2 y g2). Las explicaciones de Capi son originales (CC BY 4.0).

const FEN_ANTES_BB2 = 'rn1qkbnr/pp2pppp/2p5/3p1b2/2P5/1P3N2/P2PPPPP/RNBQKB1R w KQkq - 1 4'; // tras 3…Bf5
const FEN_ANTES_BG2 = 'rn1qkb1r/pp3ppp/2p1pn2/3p1b2/2P5/1P3NP1/PB1PPP1P/RN1QKB1R w KQkq - 1 6'; // tras 5…Nf6

export default {
  id: 'a16',
  numero: 16,
  titulo: 'Apertura Réti',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Apertura Réti',
      texto: 'Empiezas con el caballo y dejas que los alfiles trabajen desde las esquinas. No ocupas el centro con peones: lo vigilas desde lejos.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'a16-reti',
      titulo: 'Apertura Réti',
      cabecera: 'Apertura Réti, estructura de Eslava · con blancas · fianchetto',
      lado: 'w',
      intro: 'En la Réti no corres a poner peones en el centro. Sacas el caballo, atacas con c4 y colocas los dos alfiles en las diagonales largas, b2 y g2. Llevas las blancas. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'Nf3 d5',
          di: 'Empiezas con el caballo de g1: vigila las casillas e5 y d4 sin ocupar el centro. Las negras sí ponen un peón en d5.',
          hacer: [{ flecha: ['g1', 'f3'] }, { marcar: ['d5'], tipo: 'x' }],
        },
        {
          san: 'c4',
          di: 'c4 ataca el peón de d5 desde un lado. Así discutes el centro sin ponerle peones: desde un lado, con un peón de flanco.',
          hacer: [{ flecha: ['c4', 'd5'] }],
          variantes: [
            {
              nombre: '2…d4: el peón avanza',
              san: 'd4 b4 g6 g3 Bg7 d3 e5 Bg2 Ne7 O-O O-O a4',
              di: 'Las negras ganan espacio con d4. Tú contestas con b4 y haces el fianchetto en g2. Las blancas quedan un poco mejor y juegan con peones por el flanco.',
            },
            {
              nombre: '2…dxc4: se come el peón',
              san: 'dxc4 Na3 g6 e4 Bg7 Bxc4 c5 Qb3 e6',
              di: 'Si las negras toman en c4, el caballo va a a3 para recuperar el peón. Después sacas el alfil, y tus piezas ganan buen espacio en el centro.',
            },
          ],
        },
        {
          san: 'c6 b3',
          di: 'Las negras defienden d5 con c6. Tú juegas b3 para que el alfil de c1 salga a b2 y mire la diagonal larga hacia el otro lado del tablero.',
          hacer: [{ marcar: ['b3'], tipo: 'sol' }, { flecha: ['c1', 'b2'] }],
          variantes: [
            {
              nombre: '3…Nf6: caballo primero',
              san: 'Nf6 Bb2 Bg4 e3 Nbd7 Be2 e6 h3',
              di: 'Si las negras sacan el caballo, tú sigues igual: alfil a b2. Con e3 y Be2 preparas tu rey, y la partida queda pareja.',
            },
          ],
        },
        {
          san: 'Bf5 Bb2',
          di: 'El alfil negro sale por fuera del peón. El tuyo se instala en b2 y apunta hacia el centro y el flanco de rey negro.',
          hacer: [{ marcar: ['b2'], tipo: 'sol' }, { flecha: ['b2', 'g7'] }],
        },
        {
          san: 'e6 g3',
          di: 'Las negras abren camino a su alfil de f8. Tú preparas tu propio fianchetto con g3: así el otro alfil tendrá una gran diagonal.',
          hacer: [{ marcar: ['g3'], tipo: 'zona' }],
        },
        {
          san: 'Nf6 Bg2',
          di: 'Bg2 completa la pareja de alfiles en las dos diagonales largas. Desde las esquinas vigilan el centro sin que tengas que ocuparlo.',
          hacer: [{ marcar: ['b2', 'g2'], tipo: 'luz' }],
        },
        {
          san: 'Nbd7 O-O',
          di: 'Las negras ordenan sus piezas. Tú enrocas: el rey queda detrás del fianchetto, seguro y con la torre lista en la columna f.',
          hacer: [{ marcar: ['g1', 'f1'], tipo: 'luz' }],
        },
        {
          san: 'h6 d3',
          di: 'Con h6 las negras le dejan al alfil de f5 un hueco para retirarse. d3 apoya tu centro y libera al caballo de b1, que saldrá a d2.',
          hacer: [{ marcar: ['d3'], tipo: 'zona' }],
        },
        {
          san: 'Be7 Nbd2',
          di: 'Las negras desarrollan el último alfil. Tu caballo sale a d2: vigila e4 y c4, y ya están todas tus piezas menores en juego.',
          hacer: [{ flecha: ['b1', 'd2'] }],
        },
        {
          san: 'O-O Rc1',
          di: 'Las negras enrocan y tú pones una torre en c1, en la columna de tu peón de c4. La posición está equilibrada: ahora se juega con maniobras.',
          hacer: [{ marcar: ['c1'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a16-e1', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_BB2,
        objetivo: 'llega', pieza: 'c1', destino: 'b2', solucion: ['c1b2'],
        enunciado: 'Con b3 ya jugado, saca el alfil de dama a su diagonal larga: b2.',
        explicacion: 'Bb2 vigila el centro y el flanco de rey negro desde la esquina.',
        pistas: {
          'pieza-no-corresponde': 'Usa el alfil de casillas oscuras, el que está en c1.',
          'no-cumple-objetivo': 'El alfil da un paso en diagonal, hacia el lado, hasta b2.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a16-e2', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_BG2,
        objetivo: 'llega', pieza: 'f1', destino: 'g2', solucion: ['f1g2'],
        enunciado: 'Ya jugaste g3: completa el fianchetto del flanco de rey con el alfil.',
        explicacion: 'Bg2 deja a los dos alfiles en las diagonales largas.',
        pistas: {
          'pieza-no-corresponde': 'Usa el alfil de casillas blancas que está en f1.',
          'no-cumple-objetivo': 'El alfil da un solo paso en diagonal, hasta g2.',
        },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la Apertura Réti! Caballo a f3, ataque con c4, y los dos alfiles en b2 y g2 mirando el centro.' },
  ],
};
