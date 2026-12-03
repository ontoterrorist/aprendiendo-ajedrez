// Apertura intermedia 11: Holandesa Leningrado (negras, 1.d4 f5). El niño lleva las negras (lado 'b'). Estilo de las dos líneas: fianchetto en la línea 1.
// Línea 1, Leningrado: 1.d4 f5 2.g3 Nf6 3.Bg2 g6 4.Nf3 Bg7 5.O-O O-O 6.c4 d6 7.Nc3 Qe8 8.d5 Na6 9.Nd4 Bd7 10.e4 fxe4 11.Nxe4 Nxe4 12.Bxe4 c6.
// Línea 2, Stonewall (muro de piedra): 1.d4 f5 2.g3 Nf6 3.Bg2 e6 4.Nf3 d5 5.O-O Bd6 6.c4 c6 7.b3 Qe7 8.Bb2 b6 9.Qc1 Bb7 10.Ba3 Nbd7 11.Bxd6 Qxd6 12.Qa3 c5.
// Fuentes PGN de Eric (solo jugadas, los textos son de Capi), consultadas con tools/explorar-apertura.mjs:
//   - Neil McDonald, "Starting Out: The Dutch Defence" y "Play the Dutch: Leningrad Variation" (7.Nc3 Qe8 8.d5 Na6 9.Rb1 c5 10.dxc6 bxc6 11.b4; 7…Nc6 8.d5 Na5 9.Qd3 e5 10.dxe6 Bxe6).
//   - Michiel Abeln, "Leningrad Dutch" (8.d5 Na6 9.Nd4 Bd7 10.e4 fxe4 11.Nxe4 Nxe4 12.Bxe4 c6 13.Bg2 Nc7).
//   - Curso "La defensa holandesa, Sistema Stonewall" (7.b3 Qe7 8.Bb2 b6 9.Qc1 Bb7 10.Ba3 Nbd7 11.Bxd6 Qxd6 12.Qa3 c5; 7.b3 Qe7 8.a4 a5 9.Ba3; 7.Qc2 O-O 8.Nbd2 Bd7 9.Ne5 Ne4).
// La idea inicial 7.Qc2 O-O 8.b3 Qe8 9.Ba3 de la Stonewall no figura en los PGN (0 líneas); se enseña la línea real 7.b3 Qe7.
// Stockfish (prof. 14): todas las posiciones quedan entre 0,0 y +1,2 para las blancas (la ligera ventaja blanca normal en la Holandesa),
// sin ninguna jugada que pierda material; por eso los textos hablan de plan y de contraataque, nunca de ventajas decisivas.
// Los ejercicios son con las blancas (regla del proyecto): se presentan con los colores volteados (espejo) de la posición real de las negras.

// Posiciones en espejo: el niño mueve con "blancas" lo que en la partida real juegan las negras.
const ESPEJO_ANTES_F5 = 'rnbqkbnr/ppp1pppp/8/3p4/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'; // tras 1.d4: f5 (aquí f2-f4)
const ESPEJO_ANTES_G6 = 'rnbqk1nr/ppp1ppbp/6p1/3p4/5P2/5N2/PPPPP1PP/RNBQKB1R w KQkq - 2 3'; // tras 3.Bg2: g6 (aquí g2-g3)
const ESPEJO_ANTES_QE8 = 'r1bq1rk1/pp2ppbp/2n2np1/2pp4/5P2/3P1NP1/PPP1P1BP/RNBQ1RK1 w - - 1 7'; // tras 7.Nc3: Qe8 (aquí Qd1-e1)
const ESPEJO_ANTES_C6 = 'rnbq1rk1/pp2ppbp/5np1/2pp4/3P1P2/3BPN2/PPP3PP/RNBQK2R w KQ - 0 6'; // Stonewall tras 6.c4: c6 (aquí c2-c3)

// Posición real tras 8.d5 Na6 (para la explicación del plan de cada bando).
const TRAS_8_NA6 = 'r1b1qrk1/ppp1p1bp/n2p1np1/3P1p2/2P5/2N2NP1/PP2PPBP/R1BQ1RK1 w - - 1 9';

// Los primeros pasos son iguales en las dos líneas: se definen una vez (DRY).
const COMUN = [
  {
    san: 'd4 f5',
    di: 'Las blancas abren con d4 y tú respondes con f5. Ese peón controla la casilla e4 y te prepara para atacar por el flanco del rey. Es la Defensa Holandesa.',
    hacer: [{ marcar: ['f5'], tipo: 'sol' }, { flecha: ['f5', 'e4'] }],
  },
  {
    san: 'g3 Nf6',
    di: 'g3 prepara el fianchetto blanco. Tú sacas el caballo a f6, que también vigila e4. Con f5 y Nf6 la casilla e4 es tuya.',
    hacer: [{ flecha: ['f6', 'e4'] }],
  },
];

export default {
  id: 'i11',
  numero: 11,
  titulo: 'Holandesa Leningrado',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Holandesa Leningrado',
      texto: 'Con f5 controlas e4 y, con el alfil en g7, preparas un contraataque por el flanco del rey. Una defensa con muchas ganas de pelear.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'i11-leningrado',
      titulo: 'Leningrado: …g6 y …Bg7',
      cabecera: 'Holandesa, Variante Leningrado · Negras · fianchetto',
      lado: 'b',
      intro: 'Tu alfil se esconde en g7 y tu peón de f5 vigila e4. Las blancas ganarán espacio en el centro; tú las dejas y luego las atacas con tus piezas. ¡Dale a Siguiente!',
      pasos: [
        ...COMUN,
        {
          san: 'Bg2 g6',
          di: 'Las blancas ponen su alfil en g2. Tú juegas g6 para abrir la casilla g7 a tu alfil. Hacer el fianchetto en la Holandesa se llama Leningrado.',
          hacer: [{ marcar: ['g7'], tipo: 'zona' }],
        },
        {
          san: 'Nf3 Bg7',
          di: 'Caballo a f3 y tu alfil se instala en g7, protegido por el peón de g6. Desde allí vigila la diagonal larga hasta la esquina a1.',
          hacer: [{ flecha: ['g7', 'a1'] }],
        },
        {
          san: 'O-O O-O',
          di: 'Los dos enrocan. Tu rey queda detrás del fianchetto y tu torre de f8 ya apunta a la columna f, justo donde está tu peón de ataque.',
          hacer: [{ marcar: ['g8', 'f8'], tipo: 'luz' }],
        },
        {
          san: 'c4 d6',
          di: 'Las blancas toman espacio con c4. Tú juegas d6: refuerzas la casilla e5 y le das salida al alfil de c8.',
          hacer: [{ marcar: ['d6'], tipo: 'sol' }],
        },
        {
          san: 'Nc3',
          di: 'El caballo blanco sale a c3: ya quiere empujar d5. Ahora decides cómo colocar tus piezas para el contraataque.',
          hacer: [{ marcar: ['c3'], tipo: 'zona' }],
          variantes: [
            {
              nombre: '¿Y si 7…Nc6?',
              san: 'Nc6 d5 Na5 Qd3 e5 dxe6 Bxe6',
              di: 'Es otra forma de jugar: Nc6 invita a d5 y tu caballo salta a a5. Después ...e5 abre el centro y tus piezas quedan activas, aunque las blancas siguen un poco mejor.',
            },
          ],
        },
        {
          san: 'Qe8 d5',
          di: 'La dama va a e8: desde allí puede viajar a h5 y reforzar el ataque por tu flanco. Las blancas empujan d5 para echar atrás a tus piezas y ganar espacio.',
          hacer: [{ marcar: ['e8'], tipo: 'sol' }, { marcar: ['d5'], tipo: 'zona' }],
        },
        {
          san: 'Na6',
          di: 'Tu caballo de b8 se va a a6: desde allí irá a c7 y apoyará tus golpes con ...c5 y ...e5. Un rodeo que sirve para sacar la pieza del peligro.',
          hacer: [{ flecha: ['a6', 'c7'] }],
          variantes: [
            {
              nombre: '¿Y si 9.Rb1?',
              san: 'Rb1 c5 dxc6 bxc6 b4',
              di: 'La torre prepara b4. Tú contestas c5: tras dxc6 bxc6 se abren columnas y tu juego se vuelve más activo. Hay que vigilar el avance blanco en el flanco de dama.',
            },
          ],
        },
        {
          san: 'Nd4 Bd7',
          di: 'El caballo blanco salta a d4 y tú sacas el alfil a d7: así completas tu desarrollo y preparas c6 para mover tus peones sin dejar piezas encerradas.',
          hacer: [{ flecha: ['c8', 'd7'] }],
        },
        {
          san: 'e4 fxe4',
          di: 'Las blancas rompen con e4. Tú capturas con fxe4: abres la columna f para tu torre y desaparece el peón que ellas querían usar para atacar.',
          hacer: [{ marcar: ['e4'], tipo: 'x' }, { marcar: ['f8', 'f7'], tipo: 'pista' }],
        },
        {
          san: 'Nxe4 Nxe4',
          di: 'Las blancas recapturan con el caballo y tú lo cambias por el tuyo. Cuando hay menos piezas, tu rey tiene menos problemas.',
          hacer: [{ marcar: ['e4'], tipo: 'zona' }],
        },
        {
          san: 'Bxe4 c6',
          di: 'Con c6 golpeas el centro blanco y preparas a tu caballo en c7. La posición queda algo mejor para las blancas, como siempre aquí, pero tu juego es sano.',
          hacer: [{ marcar: ['c6'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'i11-stonewall',
      titulo: 'Stonewall: …e6 y …d5',
      cabecera: 'Holandesa, Sistema Stonewall · Negras',
      lado: 'b',
      intro: 'Stonewall significa muro de piedra: tus peones de f5, e6, d5 y c6 forman una muralla. Tu caballo irá a e4, la casilla fuerte. ¡Dale a Siguiente!',
      pasos: [
        ...COMUN,
        {
          san: 'Bg2 e6',
          di: 'Aquí tomas otro camino: e6 abre la diagonal de tu alfil de c8 y prepara d5. Con ese peón empieza a construirse el muro.',
          hacer: [{ marcar: ['e6'], tipo: 'sol' }],
        },
        {
          san: 'Nf3 d5',
          di: 'Con d5 el muro queda armado: peones en f5, e6 y d5. Tu caballo de f6 podrá ir a e4 sin que lo moleste ningún peón blanco.',
          hacer: [{ marcar: ['f5', 'e6', 'd5'], tipo: 'sol' }, { flecha: ['f6', 'e4'] }],
        },
        {
          san: 'O-O Bd6',
          di: 'El alfil va a d6 y vigila la diagonal hacia el rey blanco. Además apoya la casilla e5 y respalda el caballo cuando llegue a e4.',
          hacer: [{ flecha: ['d6', 'h2'] }],
        },
        {
          san: 'c4 c6',
          di: 'Las blancas atacan el centro con c4. Tú refuerzas d5 con c6 y el muro de peones queda completo, difícil de romper.',
          hacer: [{ marcar: ['c6', 'd5'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '¿Y si 7.Qc2?',
              san: 'Qc2 O-O Nbd2 Bd7 Ne5 Ne4',
              di: 'Otra manera de jugar: la dama a c2. Tú enrocas, sacas el alfil a d7 y llevas el caballo a e4, tu casilla fuerte, para que lo cambien.',
            },
          ],
        },
        {
          san: 'b3 Qe7',
          di: 'Las blancas preparan Bb2 con b3. Tú pones la dama en e7: protege el alfil de d6 y vigila e4 antes de enrocar.',
          hacer: [{ flecha: ['e7', 'd6'] }],
          variantes: [
            {
              nombre: '¿Y si 8.a4?',
              san: 'a4 a5 Ba3 Bxa3 Nxa3 O-O',
              di: 'a4 frena tu avance b6. Tú contestas a5 y, si cambian los alfiles de casillas oscuras con Ba3, enrocas con calma y sigues el plan.',
            },
          ],
        },
        {
          san: 'Bb2 b6',
          di: 'El alfil blanco sale a b2. Tú juegas b6 para sacar tu alfil de c8 hacia b7 y que no quede encerrado detrás del muro de peones.',
          hacer: [{ flecha: ['c8', 'b7'] }],
        },
        {
          san: 'Qc1 Bb7',
          di: 'La dama blanca va a c1 para apoyar Ba3. Tú sacas el alfil a b7: ya tienes casi todas tus piezas desarrolladas.',
          hacer: [{ marcar: ['b7'], tipo: 'luz' }],
        },
        {
          san: 'Ba3 Nbd7',
          di: 'Ba3 quiere cambiar tu buen alfil de d6. Tú sacas el último caballo a d7: apoya e5 y está listo para ayudar a tu caballo de f6.',
          hacer: [{ flecha: ['a3', 'd6'] }],
        },
        {
          san: 'Bxd6 Qxd6',
          di: 'Se cambian los alfiles y recapturas con la dama: ahora se ve la diagonal entre las damas. Tu muro de peones sigue intacto.',
          hacer: [{ marcar: ['d6'], tipo: 'sol' }],
        },
        {
          san: 'Qa3 c5',
          di: 'Qa3 ofrece cambiar damas por la diagonal. Con c5 cierras esa diagonal y atacas el centro blanco: así la posición queda equilibrada.',
          hacer: [{ marcar: ['c5'], tipo: 'sol' }, { flecha: ['c5', 'd4'] }],
        },
      ],
    },
    {
      tipo: 'explicacion',
      fen: TRAS_8_NA6,
      modo: 'suelta',
      pasos: [
        { di: 'Tu peón de f5 vigila e4 y frena a las blancas en el centro.', hacer: [{ marcar: ['f5'], tipo: 'sol' }, { flecha: ['f5', 'e4'] }] },
        { di: 'Tu alfil de g7 espera detrás: cuando se abra el centro, será un arma.', hacer: [{ limpiar: true }, { marcar: ['g7'], tipo: 'sol' }, { flecha: ['g7', 'a1'] }] },
        { di: 'Las blancas ganaron espacio con c4 y d5, pero ahora son un blanco.', hacer: [{ limpiar: true }, { marcar: ['c4', 'd5'], tipo: 'zona' }] },
        { di: 'Tus golpes de centro son c5 y e5: abren el juego para tus piezas.', hacer: [{ limpiar: true }, { marcar: ['c5', 'e5'], tipo: 'sol' }] },
        { di: 'El caballo de a6 irá a c7 para apoyar esos golpes.', hacer: [{ limpiar: true }, { flecha: ['a6', 'c7'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'i11-e1', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ANTES_F5,
        objetivo: 'llega', pieza: 'f2', destino: 'f4', solucion: ['f2f4'],
        enunciado: 'Al espejo, tú eres las negras. Controla e4: avanza el peón de f dos casillas.',
        explicacion: 'f5 en la partida real: vigila e4 y empieza tu plan de ataque.',
        pistas: { 'no-cumple-objetivo': 'El peón de la columna f es el que da nombre a esta defensa.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Las ideas de la Holandesa',
      ejercicios: [
        {
          id: 'i11-e2', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ANTES_G6,
          objetivo: 'llega', pieza: 'g2', destino: 'g3', solucion: ['g2g3'],
          enunciado: 'Al espejo: prepara el fianchetto con un paso del peón de g.',
          explicacion: 'g6 en la partida real: deja libre g7 para el alfil.',
          pistas: { 'no-cumple-objetivo': 'El peón de g avanza una sola casilla para abrir camino al alfil.' },
        },
        {
          id: 'i11-e3', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ANTES_QE8,
          objetivo: 'llega', pieza: 'd1', destino: 'e1', solucion: ['d1e1'],
          enunciado: 'Al espejo: lleva la dama un paso al lado, hacia el flanco del rey.',
          explicacion: 'Qe8 en la partida real: la dama viaja hacia el ataque.',
          pistas: { 'no-cumple-objetivo': 'La dama sale de su casilla un paso hacia el lado del rey.' },
        },
        {
          id: 'i11-e4', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ANTES_C6,
          objetivo: 'llega', pieza: 'c2', destino: 'c3', solucion: ['c2c3'],
          enunciado: 'Al espejo, Stonewall: completa el muro con un paso del peón de c.',
          explicacion: 'c6 en la partida real: refuerza d5 y cierra el muro.',
          pistas: { 'no-cumple-objetivo': 'Un paso del peón de c apoya el peón central.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces la Holandesa! Sabes controlar e4 con f5 y jugar tanto el Leningrado como el muro de piedra.' },
  ],
};
