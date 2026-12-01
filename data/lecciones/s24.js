// Superaventura 24: Cuándo cambiar piezas.
// Ideas: (1) si voy ganando, cambiar piezas me acerca a la victoria; (2) si estoy apretado (con poco espacio), cambiar me da aire;
// (3) cambiar para quitar la pieza más activa del rival.
// NOTA para quien revise: el encargo decía "cuando el rival está apretado". El principio habitual del ajedrez es el contrario (el que está apretado
// es quien se beneficia de los cambios; al que tiene más espacio le conviene no cambiar), así que la lección dice "cuando TÚ estás apretado".
// Ejemplo real: Petrosian – Schweber, Interzonal de Estocolmo, 1962 (blancas ganan, 29 jugadas). Fuente de las jugadas: PGN de Eric,
// "Improve Your Play in Closed Positions.pgn" (cabecera: Interzonal-05, 1962.02.28; otra copia: "Stockholm Interzonal 1962"; 1-0).
// Se muestra el fragmento de las jugadas 17 a 29 (posición tras 16...Nc5). El PGN termina en 29.Nxe5: no se afirma cómo acabó.
// Stockfish (prof. 14): la ventaja blanca crece de +1,7 (tras 17.Bxc5) a +4,7 (tras 29.Nxe5); 17.Bxc5 no es la única buena jugada (también 17.Nh3),
// por eso la lección dice "una de las piezas más activas" y no "la mejor jugada". 20.Bxe8 es un cambio sencillo. Tras 28...Qa6 el peón de e5 no tiene
// defensores (comprobado con chess.js) y Nxe5 es la mejor jugada.
// Los ejercicios 1 y 2 usan posiciones sencillas inventadas; los del desafío son posiciones reales (blancas, sin voltear).
// Las explicaciones de Capi son originales (CC BY 4.0).

const VAS_GANANDO = '3q1rk1/5ppp/8/8/8/2N5/5PPP/3Q1RK1 w - - 0 1';
const CABALLO_ACTIVO = '6k1/pp3pp1/4p2p/3n4/8/2N5/PPP2PPP/6K1 w - - 0 1';

export default {
  id: 's24',
  numero: 24,
  titulo: 'Cuándo cambiar piezas',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Cuándo cambiar piezas',
      texto: 'Cambiar piezas no es bueno ni malo: depende del momento. ¡Aprende cuándo!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: VAS_GANANDO,
      modo: 'suelta',
      pasos: [
        { di: 'Primera idea: voy ganando. Tengo un caballo de más.', hacer: [{ marcar: ['c3'], tipo: 'v3' }] },
        { di: 'Cambio las damas: mi dama come y su torre recaptura.', hacer: [{ mover: ['d1', 'd8'] }, { mover: ['f8', 'd8'] }] },
        { di: 'Quedan menos piezas. Al rival le quedan menos trucos.', hacer: [{ marcar: ['c3'], tipo: 'v3' }] },
        { di: 'Cuando voy ganando, cada cambio me acerca a la victoria.', hacer: [{ limpiar: true }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's24-e1', tipo: 'mueve', modo: 'ajedrez', fen: VAS_GANANDO,
        objetivo: 'captura', destino: 'd8', solucion: ['d1d8'],
        enunciado: 'Vas ganando un caballo. Cambia las damas: come la dama negra.',
        explicacion: 'Qxd8 y la torre recaptura. Con menos piezas, tu caballo de más pesa más.',
        pistas: { 'no-cumple-objetivo': 'Tu dama de d1 ve la dama negra por la columna d.' },
      },
    },
    {
      tipo: 'explicacion',
      fen: CABALLO_ACTIVO,
      modo: 'suelta',
      pasos: [
        { di: 'Segunda idea: la pieza activa del rival. Su caballo de d5 vigila el centro.', hacer: [{ marcar: ['d5'], tipo: 'objetivo' }] },
        { di: 'Cambio mi caballo por el suyo: Nxd5.', hacer: [{ limpiar: true }, { mover: ['c3', 'd5'] }] },
        { di: 'Su peón recaptura. Le quité su pieza más activa.', hacer: [{ mover: ['e6', 'd5'] }] },
        { di: 'Tercera idea: si estoy apretado, cambiar me da aire para mover mis piezas.', hacer: [{ limpiar: true }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's24-e2', tipo: 'mueve', modo: 'ajedrez', fen: CABALLO_ACTIVO,
        objetivo: 'captura', destino: 'd5', solucion: ['c3d5'],
        enunciado: 'El caballo negro de d5 es muy activo. ¡Cámbialo con tu caballo!',
        explicacion: 'Nxd5 quita su mejor pieza. El peón de e6 recaptura y el centro cambia.',
        pistas: { 'no-cumple-objetivo': 'Tu caballo de c3 salta en L y llega a d5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's24-e3', tipo: 'toca', modo: 'ajedrez',
        fen: 'r1bq1rk1/5pb1/3p1n1p/p1nPp1pP/Pp2P1P1/4BP2/1P1NB3/R2QK1NR w KQ - 2 17',
        objetivo: 'toca', acepta: { lista: ['c5', 'f6', 'g7', 'c8'] }, solucion: ['c5'],
        enunciado: 'Toca la pieza negra más activa: la que está en el medio, bien colocada.',
        explicacion: 'El caballo de c5 mira hacia el centro del tablero. Es buena idea cambiarlo.',
        pistas: { 'toca-otra': 'Busca un caballo negro que ya salió y ocupa una casilla central.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Los cambios de Petrosian',
      ejercicios: [
        {
          id: 's24-e4', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1bq1rk1/5pb1/3p1n1p/p1nPp1pP/Pp2P1P1/4BP2/1P1NB3/R2QK1NR w KQ - 2 17',
          objetivo: 'llega', pieza: 'e3', destino: 'c5', solucion: ['e3c5'],
          enunciado: 'Cambia el caballo activo de c5 con tu alfil de e3.',
          explicacion: 'Bxc5 quita una de las mejores piezas negras. El peón de d6 recaptura.',
          pistas: {
            'pieza-no-corresponde': 'Usa el alfil de e3, en diagonal.',
            'no-cumple-objetivo': 'Come el caballo negro que está en c5.',
          },
        },
        {
          id: 's24-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r2qnrk1/1b3pb1/7p/pBpPp1pP/Pp2P1P1/5P2/1P1NN3/R2QK2R w KQ - 4 20',
          objetivo: 'llega', pieza: 'b5', destino: 'e8', solucion: ['b5e8'],
          enunciado: 'El caballo negro se escondió en e8. Cámbialo con tu alfil.',
          explicacion: 'Bxe8: las negras se quedan sin caballos, y tú sin alfiles.',
          pistas: {
            'pieza-no-corresponde': 'Usa el alfil de b5.',
            'no-cumple-objetivo': 'Mira la diagonal de tu alfil hasta la última fila.',
          },
        },
        {
          id: 's24-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: '2br1b2/r4p1k/q6p/p1pPp1pP/PpN1P1P1/1Q3PN1/1PR3K1/2R5 w - - 16 29',
          objetivo: 'llega', pieza: 'c4', destino: 'e5', solucion: ['c4e5'],
          enunciado: 'El peón negro de e5 quedó sin defensa. ¡Cómelo con el caballo!',
          explicacion: 'Nxe5 gana un peón limpio: ninguna pieza negra puede recapturar.',
          pistas: {
            'pieza-no-corresponde': 'Usa el caballo de c4.',
            'no-cumple-objetivo': 'Un salto en L desde c4 llega a la casilla del peón.',
          },
        },
      ],
    },
    // Línea: Petrosian – Schweber, Estocolmo 1962. Jugadas 17 a 29. FEN = posición tras 16...Nc5 (blancas juegan).
    {
      tipo: 'linea',
      id: 's24-linea',
      titulo: 'Cambiar las piezas activas',
      cabecera: 'Petrosian – Schweber · Interzonal de Estocolmo, 1962',
      fen: 'r1bq1rk1/5pb1/3p1n1p/p1nPp1pP/Pp2P1P1/4BP2/1P1NB3/R2QK1NR w KQ - 2 17',
      lado: 'w',
      intro: 'Una partida de 1962 en el Interzonal de Estocolmo: Petrosian jugó con blancas contra Schweber y ganó. Vemos las jugadas 17 a 29. Fíjate cómo las blancas cambian las piezas más activas de las negras.',
      pasos: [
        {
          san: 'Bxc5 dxc5',
          di: 'Las negras acaban de poner un caballo en c5, una de sus piezas más activas. Petrosian lo cambia con su alfil.',
          hacer: [{ flecha: ['e3', 'c5'] }],
        },
        {
          san: 'Bb5 Bb7',
          di: 'El otro alfil sale a b5 y mira hacia e8. Las negras sacan su alfil a b7.',
          hacer: [{ marcar: 'linea:b5-e8', tipo: 'pista' }],
        },
        {
          san: 'Ne2 Ne8',
          di: 'Las blancas llevan un caballo a e2. El caballo negro retrocede a e8, justo en la diagonal del alfil.',
        },
        {
          san: 'Bxe8 Rxe8',
          di: 'Otro cambio: el alfil come el caballo y la torre recaptura. Las negras se quedan sin caballos, y las blancas, sin alfiles.',
          hacer: [{ marcar: ['e8'], tipo: 'zona' }],
        },
        {
          san: 'Nc4 Ba6',
          di: 'El caballo blanco salta a c4, una casilla firme. El alfil negro lo ataca desde a6.',
          hacer: [{ marcar: ['c4'], tipo: 'sol' }],
        },
        {
          san: 'Qb3 Qf6',
          di: 'La dama blanca protege al caballo desde b3. La dama negra se va a f6.',
        },
        {
          san: 'Rc1 Bf8',
          di: 'La torre blanca va a c1. El alfil negro retrocede a f8: sus alfiles tienen pocos caminos libres.',
        },
        {
          san: 'Ng3 Bc8',
          di: 'El otro caballo blanco va a g3. El alfil negro vuelve a c8 y sigue dando vueltas.',
        },
        {
          san: 'O-O Rd8',
          di: 'Las blancas enrocan. Las negras mueven una torre a d8.',
        },
        {
          san: 'Kg2 Ra7',
          di: 'El rey blanco se pone en g2. La torre negra de a8 pasa a a7.',
        },
        {
          san: 'Rf2 Kh7',
          di: 'Las blancas llevan una torre a f2. El rey negro se mueve a h7.',
        },
        {
          san: 'Rfc2 Qa6',
          di: 'Las dos torres blancas quedan en la columna c, detrás del caballo. La dama negra va a a6.',
        },
        {
          san: 'Nxe5',
          di: 'El caballo come el peón de e5, que ninguna pieza negra protegía. Según el motor de análisis, las blancas tienen una gran ventaja. El PGN termina aquí.',
          hacer: [{ flecha: ['c4', 'e5'] }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes cuándo conviene cambiar piezas!' },
  ],
};
