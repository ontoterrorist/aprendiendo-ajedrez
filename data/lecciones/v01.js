// Avanzada 1: Ruy López, Ataque Marshall (negras). 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Be7 6.Re1 b5 7.Bb3 O-O 8.c3 d5 9.exd5 Nxd5 10.Nxe5 Nxe5 11.Rxe5 c6.
// Tres líneas: 12.d4 (principal, hasta 16…Rae8), 12.d3 (hasta 16…Qg6) y Anti-Marshall 8.h3 (hasta 16…Nd4). Estilo de todas: peones centrales.
// Fuentes PGN de Eric (solo jugadas, los comentarios son de Capi): 'GermanMC - Ruy Lopez - Masterclass Edition' (Marshall Attack 1-6, 12.d3),
// 'Pavlovic - Fighting the Ruy Lopez' (12.d4 Bd6 13.Re1 Qh4 14.g3 Qh3 15.Be3 Bg4 16.Qd3 Rae8, 13.Re2, 15.Re4, 12.Bxd5, 8.h3 y 8.d4),
// 'Emms - Dangerous Weapons: The Ruy Lopez' (8.a4), 'McDonald - The Ruy Lopez Move by Move' (8.h3 d5 y 9…d5) y 'Caruana - Navigating the Ruy Lopez' (8.h3 d5).
// Stockfish (prof. 16-18): tras 11.Rxe5 c6 las blancas tienen +0.66 con un peón de más (compensación suficiente: el gambito es jugable);
// línea principal al final +0.20; 12.d3 al final +0.31; Anti-Marshall 8.h3 al final +0.01; 12.Bxd5 cxd5 13.d4 … 15…Qf4 en 0.00;
// 13.Re2 … 17.Nxd6 Qh5 en -0.88 y 15.Re4 g5 … 18…Qe6 en -0.30 (mejor para las negras: por eso se avisa que las blancas deben ir con cuidado).

const FEN_ANTES_D5 = 'rnbqr1k1/pp1p1ppp/1bp2n2/4p3/1P2P3/P1N2N2/2PPBPPP/R1BQ1RK1 w - - 0 8';
const FEN_ANTES_NXE5 = 'rnbqr1k1/pp1p1ppp/1bp5/8/1P1Nn3/P1N5/2P1BPPP/R1BQ1RK1 w - - 0 10';
const FEN_ANTES_C6 = 'rnbq2k1/pp1p1ppp/1bp5/8/1P1Nr3/P7/2P1BPPP/R1BQ1RK1 w - - 0 11';
const FEN_ANTES_BD6 = 'rnbq2k1/pp3ppp/1bp5/3p4/1P1Nr3/P1P5/4BPPP/R1BQ1RK1 w - - 0 12';
const FEN_ANTES_QH4 = 'rnbqr1k1/pp3ppp/1bp5/3p4/1P1N4/P1PB4/5PPP/R1BQ1RK1 w - - 2 13';
const FEN_ANTES_BG4 = 'rn1qr1k1/pp3p1p/1bp1b1pQ/3p4/1P1N4/P1PB4/5PPP/R1B2RK1 w - - 2 15';
const FEN_GAMBITO = 'r1bq1rk1/4bppp/p1p5/1p1nR3/8/1BP5/PP1P1PPP/RNBQ2K1 w - - 0 12';
const FEN_ATAQUE = '4rrk1/5ppp/p1pb4/1p1n4/3P2b1/1BPQB1Pq/PP3P1P/RN2R1K1 w - - 5 17';

// Los primeros 11 pasos (hasta 11…c6) son iguales en las líneas 1 y 2 (DRY). La línea 3 se separa en la jugada 8.
const P = {
  e4: { san: 'e4 e5', di: 'Las blancas abren con e4 y tú contestas e5. Hoy aprenderás el gambito Marshall: dar un peón a cambio de un ataque.', hacer: [{ marcar: ['e4', 'e5'], tipo: 'zona' }] },
  nc6: { san: 'Nf3 Nc6', di: 'El caballo blanco ataca e5 y tu caballo lo defiende. Igual que siempre en la Ruy López.', hacer: [{ flecha: ['f3', 'e5'] }, { flecha: ['c6', 'e5'] }] },
  a6: { san: 'Bb5 a6', di: 'El alfil blanco presiona a tu defensor. Con a6 le preguntas qué piensa hacer: ¿cambia o se retira?', hacer: [{ flecha: ['b5', 'c6'] }] },
  nf6: { san: 'Ba4 Nf6', di: 'El alfil se retira a a4 y tú sacas el caballo a f6, que ataca e4. Ya tienes dos piezas en juego.', hacer: [{ flecha: ['f6', 'e4'] }] },
  be7: { san: 'O-O Be7', di: 'Las blancas enrocan. Tú juegas Be7 para enrocar enseguida, y de paso proteges tu caballo y la casilla f6.', hacer: [{ marcar: ['e7'], tipo: 'sol' }] },
  b5: { san: 'Re1 b5', di: 'La torre blanca protege e4 y mira hacia e5. Tú juegas b5 y echas al alfil de a4: ganas espacio en el flanco de dama.', hacer: [{ flecha: ['b5', 'a4'] }] },
  exd5: { san: 'exd5 Nxd5', di: 'Las blancas capturan el peón y tú recapturas con el caballo, que se planta en d5: desde allí apunta a muchas casillas importantes.', hacer: [{ marcar: ['d5'], tipo: 'sol' }] },
  nxe5: { san: 'Nxe5 Nxe5', di: 'Las blancas aceptan el peón y se llevan e5 con el caballo. Tú cambias caballos con tu caballo de c6, y la torre recapturará.', hacer: [{ marcar: ['e5'], tipo: 'x' }] },
  c6: {
    san: 'Rxe5 c6',
    di: 'Las blancas ganaron un peón, y su torre quedó en e5. Con c6 cierras la diagonal del alfil de b3 y proteges tu caballo de d5: ahora empieza tu compensación.',
    hacer: [{ marcar: ['c6'], tipo: 'sol' }, { flecha: ['b3', 'd5'] }],
  },
};

const ANTI_A4 = {
  nombre: '¿Y si 8.a4? (Anti-Marshall)',
  san: 'a4 Na5 Ba2 d5 d4 dxe4 Nxe5 Bb7',
  di: 'Las blancas evitan el gambito con a4. Tú atacas su alfil con Na5 y abres el juego con d5: ahí también tienes un juego activo.',
};
const ANTI_D4 = {
  nombre: '¿Y si 8.d4?',
  san: 'd4 d6 c3 Bg4 d5 Na5 Bc2 c6',
  di: 'Otra forma de evitar el gambito. Tú juegas d6 y Bg4, presionando el caballo de f3; luego Na5 y c6 atacan el centro blanco.',
};

export default {
  id: 'v01',
  numero: 1,
  titulo: 'Ruy López: Marshall',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Ruy López: Marshall',
      texto: 'Un gambito de peón con ataque a fondo: das un peón y lanzas todas tus piezas contra el rey. Con negras.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: FEN_GAMBITO,
      modo: 'suelta',
      pasos: [
        { di: 'Así luce el ataque Marshall. Las negras tienen un peón menos.', hacer: [] },
        { di: 'A cambio, sus piezas están muy activas. El caballo de d5 es la estrella.', hacer: [{ marcar: ['d5'], tipo: 'sol' }, { marcar: ['e7', 'c8', 'd8'], tipo: 'luz' }] },
        { di: 'La torre blanca en e5 está lejos de su propio rey.', hacer: [{ limpiar: true }, { marcar: ['e5'], tipo: 'x' }, { marcar: ['g1'], tipo: 'zona' }] },
        { di: 'El peón de c6 cierra la diagonal del alfil blanco de b3.', hacer: [{ limpiar: true }, { marcar: ['c6'], tipo: 'sol' }, { flecha: ['b3', 'd5'] }] },
        { di: 'Plan: Bd6, Qh4 y Qh3. Todas las piezas, contra el rey.', hacer: [{ limpiar: true }, { flecha: ['e7', 'd6'] }, { flecha: ['d8', 'h4'] }] },
        { di: 'Si el ataque se frena, un peón menos pesa. Prepárate bien.', hacer: [{ reiniciar: true }] },
      ],
    },
    {
      tipo: 'linea',
      id: 'v01-principal',
      titulo: 'Marshall: 12.d4 Bd6',
      cabecera: 'Ruy López, Ataque Marshall · Negras · peones centrales',
      lado: 'b',
      intro: 'Tú llevas las negras. Esta es la columna principal del gambito Marshall, con 16 jugadas por bando. Presta atención a cada paso y a las variantes.',
      pasos: [
        P.e4, P.nc6, P.a6, P.nf6, P.be7, P.b5,
        {
          san: 'Bb3 O-O',
          di: 'El alfil se retira a b3. Tú enrocas: sin jugar d6 dejas abierta la puerta al gambito, que sale con el golpe central d5.',
          hacer: [{ marcar: ['g8', 'f8'], tipo: 'luz' }],
          variantes: [ANTI_A4, ANTI_D4],
        },
        {
          san: 'c3 d5',
          di: 'c3 prepara d4 para controlar el centro. Pero tú lanzas d5: ofreces un peón para abrir el centro y activar todas tus piezas. ¡Ese es el gambito Marshall!',
          hacer: [{ flecha: ['d7', 'd5'] }, { marcar: ['d5'], tipo: 'sol' }],
        },
        P.exd5,
        P.nxe5,
        {
          ...P.c6,
          variantes: [
            {
              nombre: '¿Y si 12.d3?',
              san: 'd3 Bd6 Re1 Qh4 g3 Qh3 Re4 Qf5',
              di: 'Es la línea tranquila: las blancas no abren más el centro y preparan sus piezas con calma. Más abajo la tienes completa.',
            },
            {
              nombre: '¿Y si 12.Bxd5?',
              san: 'Bxd5 cxd5 d4 Bd6 Re3 Qh4 h3 Qf4',
              di: 'Las blancas cambian tu caballo por su alfil. Recapturas con el peón y ganas un centro fuerte; tu dama sigue activa y hay compensación.',
            },
          ],
        },
        {
          san: 'd4 Bd6',
          di: 'd4 protege la torre de e5 y toma el centro. Tú juegas Bd6, que ataca esa torre y apunta al rey blanco.',
          hacer: [{ flecha: ['d6', 'e5'] }, { flecha: ['d6', 'h2'] }],
          variantes: [{
            nombre: '¿Y si 13.Re2?',
            san: 'Re2 Qh4 g3 Qh3 Nd2 Bf5 Ne4 Bg4 Nxd6 Qh5',
            di: 'Si la torre se retira a e2, repites el plan: dama a h4 y h3, luego el alfil a f5 y g4. Las blancas tienen que ir con mucho cuidado.',
          }],
        },
        {
          san: 'Re1 Qh4',
          di: 'La torre se retira y tu dama sale a h4: apunta a h2 y aumenta la presión sobre el rey blanco, que tiene pocos defensores.',
          hacer: [{ flecha: ['h4', 'h2'] }],
        },
        {
          san: 'g3 Qh3',
          di: 'g3 ataca a tu dama, que se mete en h3: muy adelantada y muy molesta. El enroque blanco queda debilitado.',
          hacer: [{ marcar: ['h3'], tipo: 'sol' }, { marcar: ['g3', 'h2'], tipo: 'zona' }],
          variantes: [{
            nombre: '¿Y si 15.Re4?',
            san: 'Re4 g5 Qf3 Bf5 Bc2 Bxe4 Bxe4 Qe6',
            di: 'La torre salta a e4 para estorbar. Tú empujas g5 y preparas Bf5 para atacar esa torre: cambias piezas y conservas la iniciativa.',
          }],
        },
        {
          san: 'Be3 Bg4',
          di: 'Be3 saca otra pieza blanca. Tú juegas Bg4: ataca la dama blanca y trae tu última pieza al ataque. Todo tu ejército está listo.',
          hacer: [{ flecha: ['g4', 'd1'] }],
        },
        {
          san: 'Qd3 Rae8',
          di: 'La dama blanca se pone a salvo en d3. Tú juegas Rae8: la torre llega a la columna e. Las blancas tienen un peón de más, pero deben jugar con precisión.',
          hacer: [{ marcar: ['e8'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'v01-e1', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_D5,
        objetivo: 'llega', pieza: 'd2', destino: 'd4', solucion: ['d2d4'],
        enunciado: 'Al espejo: lanza el gambito con un peón en el centro.',
        explicacion: 'El golpe central es la clave: abre el juego a cambio de un peón.',
        pistas: { 'no-cumple-objetivo': 'El peón de la columna d da dos pasos y abre el centro.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'v01-e2', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_NXE5,
        objetivo: 'captura', destino: 'e4', solucion: ['c3e4'],
        enunciado: 'Al espejo: captura el caballo intruso que acaba de llegar a e4.',
        explicacion: 'Cambias caballos y la torre rival tendrá que recapturar.',
        pistas: { 'pieza-no-corresponde': 'Tu caballo de c3 puede saltar y capturar al caballo intruso.' },
      },
    },
    {
      tipo: 'explicacion',
      fen: FEN_ATAQUE,
      modo: 'suelta',
      pasos: [
        { di: 'Estructura típica: tus peones a6, b5 y c6 ganan espacio en el flanco de dama.', hacer: [{ marcar: ['a6', 'b5', 'c6'], tipo: 'zona' }] },
        { di: 'Tu caballo de d5 es la pieza clave: protégelo siempre.', hacer: [{ limpiar: true }, { marcar: ['d5'], tipo: 'sol' }, { flecha: ['b3', 'd5'] }] },
        { di: 'Error típico: atacar solo con la dama. Necesitas más piezas.', hacer: [{ limpiar: true }, { marcar: ['h3'], tipo: 'x' }, { marcar: ['g4', 'd6', 'e8'], tipo: 'luz' }] },
        { di: 'Si las blancas se defienden bien, no te apures a perder piezas.', hacer: [{ limpiar: true }, { marcar: ['d3', 'e3'], tipo: 'zona' }] },
        { di: 'Si no dominas la teoría, puedes jugar 7…d6 y evitar el gambito.', hacer: [{ reiniciar: true }] },
      ],
    },
    {
      tipo: 'linea',
      id: 'v01-tranquila',
      titulo: 'Marshall: 12.d3',
      cabecera: 'Ruy López, Ataque Marshall con 12.d3 · Negras · peones centrales',
      lado: 'b',
      intro: 'Las blancas pueden evitar d4 y jugar con calma: 12.d3. Es una forma más segura de aceptar el gambito. Tu plan es el mismo: dama, alfiles y mucha presión.',
      pasos: [
        P.e4, P.nc6, P.a6, P.nf6, P.be7, P.b5,
        {
          san: 'Bb3 O-O',
          di: 'El alfil se retira a b3 y tú enrocas. Aquí el gambito Marshall todavía está por empezar.',
          hacer: [{ marcar: ['g8', 'f8'], tipo: 'luz' }],
        },
        {
          san: 'c3 d5',
          di: 'c3 prepara d4, y tú lanzas el golpe central d5. Ofreces un peón para abrir el juego y activar tus piezas.',
          hacer: [{ flecha: ['d7', 'd5'] }],
        },
        P.exd5,
        P.nxe5,
        P.c6,
        {
          san: 'd3 Bd6 Re1',
          di: 'd3 es tranquila: abre el camino al alfil de c1 y evita abrir más el centro. Tu alfil sale a d6 y ataca la torre, que se retira a e1.',
          hacer: [{ flecha: ['d6', 'e5'] }, { flecha: ['e5', 'e1'] }],
          variantes: [{
            nombre: '¿Y si 13…Bf5?',
            san: 'Bf5 Qf3 Qh4 g3 Qh3 Bxd5 cxd5 Qxd5 Rad8',
            di: 'El alfil sale a f5 y la dama sigue atacando. Las blancas ganan otro peón en d5, pero tu actividad lo compensa: la posición queda pareja.',
          }],
        },
        {
          san: 'Qh4 g3',
          di: 'La dama sale a h4, apuntando a h2, y g3 la echa. Es el mismo juego de siempre: tu dama molesta y las blancas se debilitan.',
          hacer: [{ flecha: ['h4', 'h2'] }],
        },
        {
          san: 'Qh3 Re4',
          di: 'Qh3 aprieta el flanco del rey, y las blancas llevan la torre a e4 para defenderlo. Tienes varias opciones; la principal es ...Qf5.',
          hacer: [{ marcar: ['h3'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '¿Y si 15…Qd7?',
              san: 'Qd7 Nd2 Bb7 Re1 c5 Ne4 Be7',
              di: 'La dama vuelve a d7 y el alfil sale a b7: tus piezas quedan cerca del centro y el juego es más sólido.',
            },
            {
              nombre: '¿Y si 15…Nf6?',
              san: 'Nf6 Rh4 Qf5 Nd2 g5 Rh6 Ng4',
              di: 'El caballo ataca la torre y la echa. Luego g5 y Ng4 abren un ataque muy filoso, aunque Stockfish prefiere un poco a las blancas.',
            },
          ],
        },
        {
          san: 'Qf5 Nd2',
          di: 'La dama ataca la torre de e4 y el caballo sale a d2 para protegerla. Los dos bandos sacan sus piezas con calma.',
          hacer: [{ flecha: ['f5', 'e4'] }],
        },
        {
          san: 'Qg6',
          di: 'La dama se mantiene presionando la torre y el flanco del rey. Las blancas tienen un peón de más, pero tú tienes más actividad.',
          hacer: [{ flecha: ['g6', 'e4'] }],
          variantes: [{
            nombre: '¿Y luego 17.Re1?',
            san: 'Re1 f5 f4 Bxf4',
            di: 'Si la torre vuelve a e1, avanzas f5 y abres más tu ataque. Si f4, tomas con el alfil: la actividad sigue de tu lado.',
          }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'v01-anti',
      titulo: 'Anti-Marshall: 8.h3',
      cabecera: 'Ruy López, Anti-Marshall 8.h3 · Negras · peones centrales',
      lado: 'b',
      intro: 'Muchos rivales evitan el gambito con 8.h3. Si ocurre, no pasa nada: juegas Bb7 y d6, y entras en una posición normal de Ruy López, sin gambitos.',
      pasos: [
        P.e4, P.nc6, P.a6, P.nf6, P.be7, P.b5,
        {
          san: 'Bb3 O-O h3',
          di: 'Las blancas esquivan el gambito con h3: es la idea Anti-Marshall. Quitan tensión al centro y buscan una partida tranquila, de maniobras.',
          hacer: [{ marcar: ['h3'], tipo: 'zona' }],
          variantes: [
            {
              nombre: '¿Y si 8…d6?',
              san: 'd6 a3 Bb7 d3 Na5 Ba2 c5 Nc3',
              di: 'También puedes jugar d6 enseguida y llegar a la misma posición por otro camino. Es la posición normal de la Ruy López cerrada.',
            },
            {
              nombre: '¿Y si 8…d5?',
              san: 'd5 exd5 Nxd5 Nxe5 Nxe5 Rxe5 c6 d4 Bd6 Re1',
              di: 'Con d5 también puedes ir al gambito. Pero las blancas jugaron h3 en vez de c3: la posición cambia un poco y conviene conocer su teoría.',
            },
          ],
        },
        {
          san: 'Bb7 d3',
          di: 'El alfil de c8 sale a b7 y apunta a e4. Las blancas juegan d3: protegen e4 con un peón y se preparan para maniobrar con calma.',
          hacer: [{ flecha: ['b7', 'e4'] }],
          variantes: [{
            nombre: '¿Y si 9…d5?',
            san: 'd5 exd5 Nxd5 Nxe5 Nd4 Bd2 c5 Nc3 Nxb3 axb3 Nb4',
            di: 'Aún puedes lanzar d5. Después de cambiar el caballo por el alfil de b3, tus piezas quedan muy activas, aunque con un peón menos.',
          }],
        },
        {
          san: 'd6 a3',
          di: 'd6 protege e5 y asegura tu centro. a3 vigila b4 y deja a2 como casilla de retirada para el alfil blanco.',
          hacer: [{ marcar: ['d6'], tipo: 'sol' }],
        },
        {
          san: 'Na5 Ba2 c5',
          di: 'Na5 ataca el alfil de b3, que se retira a a2. Luego c5 ocupa más espacio en el centro: así tus piezas tienen mucho juego.',
          hacer: [{ flecha: ['a5', 'b3'] }, { marcar: ['c5'], tipo: 'sol' }],
          variantes: [{
            nombre: '¿Y si 12.Nc3?',
            san: 'Nc3 Nc6 Ne2 Bc8 Ng3 Be6 Nf5 Bxf5 exf5 Qd7 g4 h6 c3 Rfe8',
            di: 'El caballo blanco busca una casilla mejor, e2 y g3. Tú vuelves a c6 y a c8 para colocar tu alfil en e6 y mantener tus piezas bien coordinadas.',
          }],
        },
        {
          san: 'Nbd2 Nc6',
          di: 'Las blancas desarrollan el caballo de b1 y tú devuelves el caballo a c6. Ya hiciste el trabajo en el flanco de dama: ahora a mover tus piezas.',
          hacer: [{ flecha: ['a5', 'c6'] }],
        },
        {
          san: 'Nf1 Bc8',
          di: 'El caballo blanco se va hacia e3 o g3. Tú retiras el alfil a c8, de camino a e6, una casilla mucho mejor.',
          hacer: [{ flecha: ['b7', 'c8'] }],
        },
        {
          san: 'Ne3 Be6',
          di: 'Ne3 apunta a d5 y f5. Tu alfil llega a e6 y vigila las dos casillas: si el caballo blanco entra, lo cambias.',
          hacer: [{ marcar: ['e6'], tipo: 'sol' }, { marcar: ['d5', 'f5'], tipo: 'zona' }],
        },
        {
          san: 'Nd5 Bxd5',
          di: 'El caballo salta a d5, pero tú lo cambias con el alfil: así evitas que se instale en esa casilla central tan fuerte.',
          hacer: [{ flecha: ['e6', 'd5'] }],
        },
        {
          san: 'exd5 Nd4',
          di: 'Las blancas recapturan y tu caballo salta a d4, una casilla central firme. Tu posición es sólida, sin gambitos y con juego igualado.',
          hacer: [{ marcar: ['d4'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'desafio',
      titulo: 'El camino del ataque',
      ejercicios: [
        {
          id: 'v01-e3', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_C6,
          objetivo: 'llega', pieza: 'c2', destino: 'c3', solucion: ['c2c3'],
          enunciado: 'Al espejo: cierra la diagonal del alfil rival con un peón.',
          explicacion: 'Ese peón corta la diagonal del alfil y protege tu caballo.',
          pistas: { 'no-cumple-objetivo': 'Un peón de la columna c da un paso y sostiene al caballo.' },
        },
        {
          id: 'v01-e4', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_BD6,
          objetivo: 'llega', pieza: 'e2', destino: 'd3', solucion: ['e2d3'],
          enunciado: 'Al espejo: saca el alfil y ataca la torre rival.',
          explicacion: 'El alfil ataca la torre y apunta al enroque del rey rival.',
          pistas: { 'no-cumple-objetivo': 'El alfil sale por la diagonal que apunta a la torre.' },
        },
        {
          id: 'v01-e5', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_QH4,
          objetivo: 'llega', pieza: 'd1', destino: 'h5', solucion: ['d1h5'],
          enunciado: 'Al espejo: lanza la dama a la diagonal del rey rival.',
          explicacion: 'La dama sale por la diagonal que apunta al enroque rival.',
          pistas: { 'no-cumple-objetivo': 'La dama recorre una diagonal larga hasta el borde.' },
        },
        {
          id: 'v01-e6', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_BG4,
          objetivo: 'llega', pieza: 'c1', destino: 'g5', solucion: ['c1g5'],
          enunciado: 'Al espejo: trae el último alfil y ataca la dama rival.',
          explicacion: 'El alfil ataca la dama y gana tiempo para seguir atacando.',
          pistas: { 'no-cumple-objetivo': 'Tu alfil de c1 puede ir a la diagonal que apunta a la dama.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces el gambito Marshall! Un peón a cambio de iniciativa: apréndelo bien antes de jugarlo.' },
  ],
};
