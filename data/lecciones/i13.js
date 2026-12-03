// Apertura intermedia 13: India de Dama (1.d4 Nf6 2.c4 e6 3.Nf3 b6). El niño lleva las negras (lado 'b') y el alfil se fianchetta en b7.
// Fuentes (solo jugadas; los textos de Capi son originales): cursos de la carpeta de PGN de Eric, consultados con tools/explorar-apertura.mjs:
//   - John Emms, "Starting Out: The Queen's Indian" (Everyman, 2004): 4.g3 Bb7 5.Bg2 Be7 6.O-O O-O 7.Nc3 Ne4 8.Qc2 Nxc3 9.Qxc3 c5 10.Rd1 d6 11.b3 Bf6 12.Bb2 Qe7;
//     8.Nxe4 Bxe4 9.Ne1 Bxg2 10.Nxg2 d5; 8.Bd2 Bf6 9.Rc1 d5; 4.a3 Bb7 5.Nc3 d5 6.cxd5 Nxd5 7.Bd2 Nd7; 4.e3 Bb7 5.Bd3 d5 6.O-O Bd6 7.b3 O-O 8.Bb2 Nbd7 9.Nbd2 Ne4 10.Qc2 f5 11.Rad1 Nxd2 12.Nxd2 dxc4.
//   - Andrew Greet, "Play the Queen's Indian" (Everyman, 2009): la misma línea 4.e3 hasta 10.Rc1 f5 11.Ne5 Bxe5 12.dxe5 Ndc5.
//   - jdac, "The Mighty Queen's Indian Defense" (2022): 7.Nc3 d5 8.Ne5 Nbd7 9.cxd5 Nxd5 10.Nxd5 exd5 11.Nd3 Re8.
// Cada jugada de las líneas principales y de las variantes figura en esas fuentes (la línea 4.g3 tiene pocas partidas con 7…Ne4 en esos archivos: 5; la más jugada allí
// es 7…d5, que se muestra como variante; la línea 4.e3 sale de 39 líneas de esos cursos).
// Stockfish (prof. 14 a 18) recorrió las dos líneas principales y todas las variantes: todas quedan entre 0,0 y +0,8 para las blancas (la ventaja mínima normal de quien mueve primero)
// salvo la variante 10.Qc2 f5 11.Rad1 Nxd2 12.Nxd2 dxc4 de la línea 4.e3, donde las negras quedan mejor (-1,2 a prof. 18): por eso solo ahí el texto dice que las negras salen mejor.
// Los ejercicios son con las blancas (regla del proyecto): se presentan al espejo (colores y filas volteados con tools/fen.mjs --volteado) de la posición real de las negras.

// Posiciones en espejo: el niño mueve con "blancas" lo que en la partida real juegan las negras.
const ESPEJO_ALFIL_B7 = 'rnbqkb1r/pp2pp1p/5np1/2pp4/8/1P2PN2/P1PP1PPP/RNBQKB1R w KQkq - 0 4'; // tras 4.g3: Bb7 (aquí Bc1-b2)
const ESPEJO_ANTES_NE4 = 'r1bq1rk1/pp2ppbp/2n2np1/2pp4/8/1P2PN2/PBPPBPPP/RN1Q1RK1 w - - 6 7'; // tras 7.Nc3: Ne4 (aquí Nf3-e5)
const ESPEJO_ANTES_C5 = 'r1b2rk1/pp2ppbp/2q2np1/2pp4/8/1P2P3/PBPPBPPP/RN1Q1RK1 w - - 0 9'; // tras 9.Qxc3: c5 (aquí c2-c4)
const ESPEJO_ANTES_D5 = 'rnbqk2r/pp3ppp/3bpn2/2pp4/8/1P2PN2/PBPP1PPP/RN1QKB1R w KQkq - 2 5'; // tras 5.Bd3 (línea 4.e3): d5 (aquí d2-d4)

// Posición real tras 12…Qe7 (para la explicación del plan de cada bando).
const TRAS_12_QE7 = 'rn3rk1/pb2qppp/1p1ppb2/2p5/2PP4/1PQ2NP1/PB2PPBP/R2R2K1 w - - 3 13';

export default {
  id: 'i13',
  numero: 13,
  titulo: 'India de Dama',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'India de Dama',
      texto: 'Tu alfil se instala en b7 y mira al centro desde lejos. No ocupas el centro con peones: lo controlas con piezas y esperas el momento justo.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'i13-fianchetto',
      titulo: 'Fianchetto: 4.g3 Bb7',
      cabecera: 'India de Dama, 4.g3 · Negras · fianchetto',
      lado: 'b',
      intro: 'Las blancas fianchettan su alfil con g3 y tú haces lo mismo con el tuyo en b7. La idea de las negras: vigilar la casilla e4 con el caballo y el alfil, y luego atacar el centro con c5. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'd4 Nf6',
          di: 'Las blancas abren con d4. Tú sacas el caballo a f6: desde allí vigila e4 y d5, dos casillas del centro. No copias el peón; lo controlas con piezas.',
          hacer: [{ flecha: ['f6', 'e4'] }, { flecha: ['f6', 'd5'] }],
        },
        {
          san: 'c4 e6',
          di: 'c4 gana espacio. Con e6 tu peón abre camino al alfil de f8 y ayuda a que tus piezas se coloquen con calma. Ahora llega la jugada que da nombre a la apertura.',
          hacer: [{ marcar: ['e6'], tipo: 'sol' }],
        },
        {
          san: 'Nf3 b6',
          di: 'Con b6 preparas el balcón de tu alfil de dama: la casilla b7. Desde allí el alfil mirará a lo largo de toda la diagonal, hacia el centro y el flanco del rey blanco.',
          hacer: [{ marcar: ['b6', 'b7'], tipo: 'zona' }],
          variantes: [
            {
              nombre: '¿Y si 4.a3?',
              san: 'a3 Bb7 Nc3 d5 cxd5 Nxd5 Bd2 Nd7',
              di: 'Con a3 las blancas cuidan la casilla b4. Tú no cambias de plan: alfil a b7 y d5 para disputar el centro. Si cambian en d5, recapturas con el caballo y todo queda tranquilo.',
            },
          ],
        },
        {
          san: 'g3 Bb7',
          di: 'Las blancas preparan su fianchetto con g3. Tú pones el alfil en b7: ese es tu fianchetto (el alfil en la segunda fila, al costado del tablero). Desde allí vigila e4.',
          hacer: [{ flecha: ['b7', 'e4'] }, { marcar: ['b7'], tipo: 'sol' }],
        },
        {
          san: 'Bg2 Be7',
          di: 'Los dos alfiles largos se miran de lejos. El tuyo de f8 sale a e7: despeja la casilla de la torre y protege a tu rey. Sencillo y sólido.',
          hacer: [{ marcar: ['g2', 'b7'], tipo: 'luz' }],
        },
        {
          san: 'O-O O-O',
          di: 'Los dos reyes se ponen a salvo. Con tu rey enrocado detrás de sus peones, ya puedes pensar solo en el centro.',
          hacer: [{ marcar: ['g8', 'f8'], tipo: 'luz' }],
        },
        {
          san: 'Nc3',
          di: 'El caballo blanco sale a c3 y vigila e4 y d5. Ahora tú decides cómo pelear por el centro: lo más típico es ocupar e4 con tu caballo.',
          hacer: [{ marcar: ['e4', 'd5'], tipo: 'zona' }],
          variantes: [
            {
              nombre: 'Otra idea: 7…d5',
              san: 'd5 Ne5 Nbd7 cxd5 Nxd5 Nxd5 exd5 Nd3 Re8',
              di: 'En vez de ir a e4, plantas un peón en d5. Si el caballo blanco salta a e5, tú sacas el de b8 a d7, cambias en d5 y llevas la torre a e8. La posición queda muy pareja.',
            },
          ],
        },
        {
          san: 'Ne4',
          di: 'Tu caballo salta a e4, la casilla que tu alfil de b7 protege por la diagonal. Estorba mucho a las blancas: no pueden armar su centro con e4.',
          hacer: [{ marcar: ['e4'], tipo: 'sol' }, { flecha: ['b7', 'e4'] }],
          variantes: [
            {
              nombre: '¿Y si 8.Nxe4?',
              san: 'Nxe4 Bxe4 Ne1 Bxg2 Nxg2 d5',
              di: 'Si cambian caballos, recapturas con el alfil, que queda muy activo en e4. Después de cambiar los alfiles, tu peón de d5 ocupa el centro.',
            },
            {
              nombre: '¿Y si 8.Bd2?',
              san: 'Bd2 Bf6 Rc1 d5',
              di: 'Si 8.Bd2, tu alfil de e7 sale a f6 y vigila el centro. Luego empujas d5: es otra forma de pelear por la casilla e4 y el centro.',
            },
          ],
        },
        {
          san: 'Qc2 Nxc3',
          di: 'Con Qc2 las blancas atacan tu caballo por segunda vez: ya son dos atacantes contra uno que lo protege. Antes de perderlo, cambias: Nxc3.',
          hacer: [{ flecha: ['c2', 'e4'] }, { marcar: ['c3'], tipo: 'x' }],
        },
        {
          san: 'Qxc3 c5',
          di: 'La dama blanca recaptura. Ahora c5: el golpe típico contra el centro blanco. Tu alfil de b7 queda libre y mira hacia f3 y g2, el flanco del rey blanco.',
          hacer: [{ flecha: ['c5', 'd4'] }, { flecha: ['b7', 'f3'] }],
        },
        {
          san: 'Rd1 d6',
          di: 'La torre blanca se pone en d1. Con d6 apoyas tu peón de c5 y cierras la entrada a e5. Tu estructura queda firme.',
          hacer: [{ marcar: ['d6', 'c5'], tipo: 'sol' }],
        },
        {
          san: 'b3 Bf6',
          di: 'b3 prepara el alfil de las blancas en b2. Tu alfil de e7 baja a f6 y se pone a mirar el peón de d4 por la diagonal.',
          hacer: [{ flecha: ['f6', 'd4'] }],
        },
        {
          san: 'Bb2 Qe7',
          di: 'Las blancas completan su desarrollo con Bb2. Tu dama sale a e7 y apoya el peón de e6. Cada pieza ocupa su sitio y la partida está pareja.',
          hacer: [{ marcar: ['e7'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'i13-sin-g3',
      titulo: 'Sin fianchetto: 4.e3 Bb7',
      cabecera: 'India de Dama, 4.e3 · Negras · fianchetto',
      lado: 'b',
      intro: 'Aquí las blancas juegan e3 y sacan el alfil a d3, en vez de fianchettar. Tú sigues con tu alfil en b7 y organizas la jugada Ne4 con el peón de f5: así e4 será tuyo. Es una línea muy típica.',
      pasos: [
        {
          san: 'd4 Nf6 c4 e6',
          di: 'Empezamos igual que antes: caballo a f6 y peón a e6. Tus piezas ya vigilan el centro.',
          hacer: [{ flecha: ['f6', 'e4'] }],
        },
        {
          san: 'Nf3 b6',
          di: 'Otra vez b6, para dejar sitio a tu alfil de dama. Todavía no se sabe qué plan elegirán las blancas.',
          hacer: [{ marcar: ['b7'], tipo: 'zona' }],
        },
        {
          san: 'e3 Bb7',
          di: 'Con e3 las blancas abren la diagonal de su alfil de f1. Tú sigues igual: Bb7. No cambia nada de tu plan: vigilar la casilla e4.',
          hacer: [{ flecha: ['b7', 'e4'] }],
        },
        {
          san: 'Bd3 d5',
          di: 'El alfil blanco sale a d3 y mira hacia e4. Tú respondes con d5: tomas el centro con un peón apoyado por e6 y el alfil de b7 queda detrás.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'O-O Bd6',
          di: 'Las blancas enrocan. Tu alfil va a d6 (y no a e7): desde allí mira hacia el rey blanco y deja libre la casilla e7 para otras piezas.',
          hacer: [{ flecha: ['d6', 'h2'] }],
        },
        {
          san: 'b3 O-O',
          di: 'b3 prepara el alfil blanco en b2. Tú enrocas: tu rey queda a salvo y tus piezas están listas para el plan.',
          hacer: [{ marcar: ['g8'], tipo: 'luz' }],
        },
        {
          san: 'Bb2 Nbd7',
          di: 'Cada uno coloca su alfil. Tu caballo de b8 sale a d7: protege e5 y prepara el salto a e4.',
          hacer: [{ flecha: ['d7', 'e5'] }],
        },
        {
          san: 'Nbd2 Ne4',
          di: 'Las blancas sacan su caballo de b1. Tú saltas con el caballo de f6 a e4, ¡la casilla clave! Lo apoya tu alfil de b7 desde lejos.',
          hacer: [{ marcar: ['e4'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '¿Y si 10.Qc2?',
              san: 'Qc2 f5 Rad1 Nxd2 Nxd2 dxc4',
              di: 'Si la dama sale a c2, tú juegas f5 y, tras cambiar los caballos, capturas en c4: atacas el alfil de d3 y las negras quedan algo mejor.',
            },
          ],
        },
        {
          san: 'Rc1 f5',
          di: 'La torre blanca va a c1. Tú apoyas tu caballo con f5: peón y caballo juntos controlan e4 y e5.',
          hacer: [{ marcar: ['f5', 'e4'], tipo: 'sol' }],
        },
        {
          san: 'Ne5 Bxe5',
          di: 'El caballo blanco salta a e5. Tú cambias tu alfil de d6 por ese caballo: así quitas del centro una pieza blanca muy activa.',
          hacer: [{ marcar: ['e5'], tipo: 'x' }],
        },
        {
          san: 'dxe5 Ndc5',
          di: 'El peón blanco queda en e5 y tu caballo salta a c5: ataca el alfil de d3. Tienes los dos caballos activos y la posición es pareja.',
          hacer: [{ flecha: ['c5', 'd3'] }],
        },
      ],
    },
    {
      tipo: 'explicacion',
      fen: TRAS_12_QE7,
      modo: 'suelta',
      pasos: [
        { di: 'Tu alfil de b7 mira por la diagonal larga; e4 queda en tu radar.', hacer: [{ marcar: ['b7'], tipo: 'sol' }, { flecha: ['b7', 'f3'] }] },
        { di: 'El peón de c5 y el alfil de f6 presionan el peón de d4.', hacer: [{ limpiar: true }, { flecha: ['c5', 'd4'] }, { flecha: ['f6', 'd4'] }] },
        { di: 'Las blancas tienen dos alfiles largos, en b2 y g2.', hacer: [{ limpiar: true }, { marcar: ['b2', 'g2'], tipo: 'luz' }] },
        { di: 'Tu rey está seguro en g8, detrás de sus peones.', hacer: [{ limpiar: true }, { marcar: ['g8'], tipo: 'luz' }] },
        { di: 'Tu plan: caballo de b8 a d7 y atento al centro, sin prisa.', hacer: [{ limpiar: true }, { flecha: ['b8', 'd7'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'i13-e1', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ALFIL_B7,
        objetivo: 'llega', pieza: 'c1', destino: 'b2', solucion: ['c1b2'],
        enunciado: 'Ejercicio al espejo (tus blancas son las negras de la partida): haz el fianchetto del alfil de dama.',
        explicacion: 'El alfil en b2 (b7 en tu partida) mira toda la diagonal larga.',
        pistas: { 'no-cumple-objetivo': 'El alfil de dama sale a la segunda fila, justo detrás del peón de b.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'El plan de la India de Dama (al espejo)',
      ejercicios: [
        {
          id: 'i13-e2', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ANTES_NE4,
          objetivo: 'llega', pieza: 'f3', destino: 'e5', solucion: ['f3e5'],
          enunciado: 'Al espejo: lleva el caballo a la casilla que vigila tu alfil.',
          explicacion: 'Ne4 en la partida real: caballo en la casilla clave, apoyado por el alfil.',
          pistas: { 'no-cumple-objetivo': 'El caballo de f3 salta al centro, a la casilla que el alfil protege.' },
        },
        {
          id: 'i13-e3', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ANTES_C5,
          objetivo: 'llega', pieza: 'c2', destino: 'c4', solucion: ['c2c4'],
          enunciado: 'Al espejo: ataca el centro rival con el peón de c, dos casillas.',
          explicacion: 'c5 en la partida real: el golpe típico contra el peón de d4.',
          pistas: { 'no-cumple-objetivo': 'Avanza el peón de la columna c para presionar el centro.' },
        },
        {
          id: 'i13-e4', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ANTES_D5,
          objetivo: 'llega', pieza: 'd2', destino: 'd4', solucion: ['d2d4'],
          enunciado: 'Al espejo (línea 4.e3): toma el centro con un peón apoyado por e3.',
          explicacion: 'd5 en la partida real: ocupa el centro con un peón protegido.',
          pistas: { 'no-cumple-objetivo': 'El peón de d avanza dos casillas y queda protegido por el de e.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces la India de Dama! Alfil en b7, ojo en e4 y paciencia para atacar el centro en el momento justo.' },
  ],
};
