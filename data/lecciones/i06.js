// Apertura intermedia 6: India de Rey (1.d4 Nf6 2.c4 g6). El niño lleva las negras (lado 'b') y el alfil se fianchetta en g7.
// Fuentes (solo jugadas; los textos de Capi son originales): cursos de la carpeta de PGN de Eric, consultados con tools/explorar-apertura.mjs:
//   - Theoryhack, "The King's Indian in thirty classic games" (Clásica 9.Ne1 Nd7 10.Be3 f5, Fianchetto 8.e4 c6, Sämisch 6.Be3 e5 7.d5 c6 / 7.Nge2 c6).
//   - Vigorito, "Attacking Chess: The King's Indian" (Clásica: 7.dxe5, 9.b4, 9.Nd2, 10.Nd3, cambio de damas; Sämisch 6.Nge2).
//   - Kasparov, "My Great Predecessors, parte 2" (Fianchetto: 9.h3 Qb6 10.Re1 exd4 11.Nxd4 Re8; 10.c5; 6.e3 Nbd7 7.Nge2 e5 8.b3).
// Cada jugada de las líneas principales y de las variantes figura en esas fuentes (la variante 6.Bg5 c5 7.d5 e6 sale del curso de Theoryhack).
// Stockfish (prof. 14) recorrió las 3 líneas principales y todas las variantes: las posiciones quedan entre 0,0 y +1,2 (la ligera ventaja blanca
// normal en estas aperturas, sin ninguna jugada que pierda material): por eso los textos hablan de "plan" y "carrera", nunca de ventajas decisivas.
// Los ejercicios son con las blancas (regla del proyecto): se presentan con los colores volteados (espejo) de la posición real de las negras.

// Posiciones en espejo: el niño mueve con "blancas" lo que en la partida real juegan las negras.
const ESPEJO_ALFIL_G7 = 'r1bqkbnr/pp2pppp/2n5/2pp4/8/5NP1/PPPPPP1P/RNBQKB1R w KQkq - 1 3'; // tras 3.Nc3: Bg7 (aquí Bf1-g2)
const ESPEJO_ANTES_E5 = 'r1bqk2r/pp2bppp/2n2n2/2ppp3/8/3P1NP1/PPP1PPBP/RNBQ1RK1 w kq - 3 6'; // tras 6.Be2: e5 (aquí e2-e4)
const ESPEJO_ANTES_F5 = 'r2qnrk1/pp2bppp/2n1b3/2p1p3/3pP3/3P2P1/PPPNNPBP/R1BQ1RK1 w - - 4 10'; // tras 10.Be3: f5 (aquí f2-f4)
const ESPEJO_ANTES_C6 = 'r1bq1rk1/pp3pbp/2n2np1/2ppp3/4P3/3P1NP1/PPPN1PBP/R1BQ1RK1 w - - 0 8'; // tras 8.e4 (fianchetto): c6 (aquí c2-c3)

// Posición real tras 10.Be3 f5 (para la explicación del plan de cada bando).
const TRAS_10_F5 = 'r1bq1rk1/pppnn1bp/3p2p1/3Ppp2/2P1P3/2N1B3/PP2BPPP/R2QNRK1 w - - 0 11';

export default {
  id: 'i06',
  numero: 6,
  titulo: 'India de Rey',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'India de Rey',
      texto: 'Tu alfil se esconde en g7 y vigila la diagonal larga. Dejas que las blancas armen el centro... y luego lo atacas con peones.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'i06-clasica',
      titulo: 'Clásica: 6.Be2 e5',
      cabecera: 'India de Rey, Variante Clásica · Negras · fianchetto',
      lado: 'b',
      intro: 'La línea clásica es la más famosa de la India de Rey. Las blancas ocupan el centro y tú preparas un contraataque: primero e5 y después f5. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'd4 Nf6',
          di: 'Las blancas toman espacio con d4. Tú no copias el peón: sacas el caballo a f6 y vigilas e4 y d5. En esta apertura dejas que ellas armen un gran centro y lo atacas después.',
          hacer: [{ flecha: ['f6', 'e4'] }, { flecha: ['f6', 'd5'] }],
        },
        {
          san: 'c4 g6',
          di: 'Con c4 las blancas ganan más espacio. Tú juegas g6 y abres la casilla g7 para tu alfil: será el rey de la diagonal larga.',
          hacer: [{ marcar: ['g7'], tipo: 'zona' }],
        },
        {
          san: 'Nc3 Bg7',
          di: 'Tu alfil se instala en g7, en el costado del tablero y protegido por el peón de g6: eso se llama fianchetto. Desde allí mira toda la diagonal hasta la esquina a1.',
          hacer: [{ flecha: ['g7', 'a1'] }],
        },
        {
          san: 'e4 d6',
          di: 'Las blancas levantan el gran centro con e4. Tú juegas d6: aseguras la casilla e5 y abres el camino al alfil de c8.',
          hacer: [{ marcar: ['d6'], tipo: 'sol' }],
        },
        {
          san: 'Nf3 O-O',
          di: 'Las blancas sacan su otro caballo. Tú enrocas pronto: el rey queda detrás de tus peones y la torre en f8 ya apunta a la columna f, donde jugarás más adelante.',
          hacer: [{ marcar: ['g8', 'f8'], tipo: 'luz' }],
        },
        {
          san: 'Be2 e5',
          di: 'Ahora, el primer golpe al centro: e5. Tus peones de e5 y d6 se apoyan entre sí y le piden cuentas al peón blanco de d4.',
          hacer: [{ marcar: ['e5', 'd6'], tipo: 'sol' }, { flecha: ['e5', 'd4'] }],
          variantes: [
            {
              nombre: '¿Y si 7.dxe5?',
              san: 'dxe5 dxe5 Qxd8 Rxd8',
              di: 'Cambian peones y las damas. Tú recapturas con el peón y con la torre: sin damas el juego se calma y tu posición es sólida, aunque ya no hay ataque de peones.',
            },
          ],
        },
        {
          san: 'O-O Nc6',
          di: 'Las blancas enrocan. Tu caballo sale a c6: presiona d4 y refuerza e5. El centro está tenso, y esa tensión es la que tú quieres.',
          hacer: [{ flecha: ['c6', 'd4'] }, { flecha: ['c6', 'e5'] }],
        },
        {
          san: 'd5 Ne7',
          di: 'd5 rechaza a tu caballo y cierra el centro. Está bien: tu caballo va a e7 y la partida se reparte. Ellas atacarán por el lado de la dama; tú, por el lado del rey.',
          hacer: [{ marcar: ['d5', 'e5'], tipo: 'zona' }],
          variantes: [
            {
              nombre: '¿Y si 9.b4?',
              san: 'b4 Nh5',
              di: 'Las blancas empiezan su ataque enseguida. Tú sigues tu plan: el caballo va a h5 y deja libre f6, el camino de tu peón de f.',
            },
            {
              nombre: '¿Y si 9.Nd2?',
              san: 'Nd2 a5',
              di: 'Con a5 frenas el avance de las blancas por el flanco de dama. Es un movimiento pequeño pero muy útil.',
            },
          ],
        },
        {
          san: 'Ne1 Nd7',
          di: 'El caballo blanco va a e1 para preparar f3 y c5. Tu caballo de f6 se retira a d7: así deja libre el peón de f. ¡Ya viene el gran plan!',
          hacer: [{ flecha: ['f6', 'd7'] }, { marcar: ['f7'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '¿Y si 10.Nd3?',
              san: 'Nd3 f5 f3 f4 Bd2 g5',
              di: 'Otra forma de colocar el caballo. Tú haces lo mismo: f5 y f4 ganan espacio y g5 sigue la ola de peones hacia el rey blanco.',
            },
            {
              nombre: '¿Y si 10.f3?',
              san: 'f3 f5 Be3 f4 Bf2 g5',
              di: 'Las blancas juegan f3 antes. Llegas a la misma posición por otro camino: f5, f4 y g5.',
            },
          ],
        },
        {
          san: 'Be3 f5',
          di: 'Esta es la idea de la India de Rey: f5. Tus peones del flanco del rey salen a atacar mientras las blancas atacan al otro lado. Es una carrera.',
          hacer: [{ marcar: ['f5'], tipo: 'sol' }],
        },
        {
          san: 'f3 f4',
          di: 'f3 protege e4, pero tú empujas f4: ganas espacio y echas al alfil de e3. Tus peones avanzan como una ola hacia el rey blanco.',
          hacer: [{ flecha: ['f4', 'e3'] }],
        },
        {
          san: 'Bf2 g5',
          di: 'El alfil retrocede a f2 y tú sigues con g5. Mientras tanto las blancas empujarán c5 en el otro flanco. ¡Quien ataque más rápido, gana la carrera!',
          hacer: [{ marcar: ['f4', 'g5'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'i06-fianchetto',
      titulo: 'Fianchetto: 3.g3 Bg7',
      cabecera: 'India de Rey, Variante del Fianchetto · Negras · fianchetto',
      lado: 'b',
      intro: 'Aquí las blancas también esconden su alfil, en g2. Es un juego más tranquilo: tu plan es e5 y c6, y luego poner la dama en b6 para presionar d4.',
      pasos: [
        {
          san: 'd4 Nf6 c4 g6',
          di: 'Empezamos igual que antes: caballo a f6 y peón a g6. Tu alfil de g7 está listo para salir.',
          hacer: [{ marcar: ['g7'], tipo: 'zona' }],
        },
        {
          san: 'g3 Bg7',
          di: 'Las blancas preparan su propio fianchetto con g3. Tú juegas Bg7 y ya tienes tu alfil en la diagonal larga, frente a frente con el suyo.',
          hacer: [{ flecha: ['g7', 'a1'] }],
        },
        {
          san: 'Bg2 O-O',
          di: 'Su alfil se instala en g2 y tú enrocas. Tu rey ya está a salvo, y los dos alfiles largos se miran de lejos.',
          hacer: [{ marcar: ['g2', 'g7'], tipo: 'luz' }],
        },
        {
          san: 'Nc3 d6',
          di: 'Tú juegas d6, una jugada sencilla y sólida: así abres el camino al alfil de c8 y preparas e5.',
          hacer: [{ marcar: ['d6'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '¿Y si 6.e3?',
              san: 'e3 Nbd7 Nge2 e5 b3 Re8',
              di: 'Las blancas esperan con e3. Tú sigues con tu plan: caballo a d7, e5 y la torre a e8, que vigila la columna del centro.',
            },
          ],
        },
        {
          san: 'Nf3 Nbd7',
          di: 'El caballo de b8 sale a d7: protege e5 y deja libre el peón de c, que irá a c6. Así tienes cada pieza en su sitio.',
          hacer: [{ flecha: ['d7', 'e5'] }],
        },
        {
          san: 'O-O e5',
          di: 'Las blancas enrocan y tú juegas el golpe de siempre: e5. Tu peón de e5 ataca d4 y el caballo de d7 lo protege.',
          hacer: [{ marcar: ['e5'], tipo: 'sol' }, { flecha: ['e5', 'd4'] }],
        },
        {
          san: 'e4 c6',
          di: 'Las blancas arman su centro con e4. Con c6 apoyas la casilla d5 y dejas libre la casilla b6 para tu dama. Es una jugada pequeña que prepara una muy buena.',
          hacer: [{ marcar: ['c6'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '¿Y si 9.Be3?',
              san: 'Be3 Ng4 Bg5 Qb6',
              di: 'El alfil blanco sale a e3, pero tu caballo salta a g4 y lo molesta. Con Qb6 la dama presiona el flanco de dama de las blancas.',
            },
          ],
        },
        {
          san: 'h3 Qb6',
          di: 'h3 quita la casilla g4 a tu caballo. Tú sacas la dama a b6: presiona d4 y también b2. Ese peón de d4 está bajo fuego.',
          hacer: [{ flecha: ['b6', 'd4'] }, { flecha: ['b6', 'b2'] }],
          variantes: [
            {
              nombre: '¿Y si 10.c5?',
              san: 'c5 dxc5 dxe5 Ne8',
              di: 'Las blancas empujan c5 para abrir el juego. Tú capturas dxc5 y, tras dxe5, el caballo va a e8. Es la variante más incómoda: las blancas quedan algo mejor.',
            },
          ],
        },
        {
          san: 'Re1 exd4',
          di: 'La torre defiende e4. Tú cambias en d4 con exd4: abres la columna e para tu torre y obligas a las blancas a recapturar con una pieza.',
          hacer: [{ flecha: ['e5', 'd4'] }],
        },
        {
          san: 'Nxd4 Re8',
          di: 'Tu torre se va a la columna e para presionar el peón de e4. Tus piezas están activas y tu posición es sólida, aunque las blancas siguen un poco mejor.',
          hacer: [{ flecha: ['e8', 'e4'] }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'i06-samisch',
      titulo: 'Sämisch: 5.f3',
      cabecera: 'India de Rey, Sistema Sämisch · Negras · fianchetto',
      lado: 'b',
      intro: 'Con 5.f3 las blancas refuerzan e4 y se preparan para atacar con enroque largo. Tú no cambias de plan: sigues con e5, atacas el centro y juegas por el flanco del rey.',
      pasos: [
        {
          san: 'd4 Nf6 c4 g6 Nc3 Bg7',
          di: 'La apertura ya la conoces: caballo a f6, g6 y el alfil a g7. Mismo comienzo, esta vez con otra idea blanca por delante.',
          hacer: [{ flecha: ['g7', 'a1'] }],
        },
        {
          san: 'e4 d6',
          di: 'Las blancas levantan su gran centro con e4. Tú juegas d6 y preparas el golpe e5.',
          hacer: [{ marcar: ['d6'], tipo: 'sol' }],
        },
        {
          san: 'f3 O-O',
          di: 'f3 protege e4 y deja libre el alfil de c1. Tú enrocas igual: tu rey ya está a salvo mientras ellas empiezan a ordenar sus piezas.',
          hacer: [{ marcar: ['f3'], tipo: 'zona' }, { marcar: ['g8'], tipo: 'luz' }],
          variantes: [
            {
              nombre: '¿Y si 6.Bg5?',
              san: 'Bg5 c5 d5 e6',
              di: 'El alfil sale a g5. Tú contestas con c5 y, tras d5, abres el centro con e6 para cambiar peones y liberar tu juego.',
            },
            {
              nombre: '¿Y si 6.Nge2?',
              san: 'Nge2 a6',
              di: 'Las blancas esperan con el caballo. Con a6 preparas b5, un avance por el flanco de dama que da espacio a tus piezas.',
            },
          ],
        },
        {
          san: 'Be3 e5',
          di: 'El alfil sale a e3 y la dama saldrá a d2 más adelante. Tú, sin dudar, juegas e5: tu golpe al centro de toda la vida.',
          hacer: [{ marcar: ['e5'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '¿Y si 7.Nge2?',
              san: 'Nge2 c6 Qd2 Nbd7',
              di: 'Las blancas dejan el centro tenso. Tú juegas c6 y sacas el caballo a d7: cada pieza apoya e5 y estás listo para pelear.',
            },
          ],
        },
        {
          san: 'd5 c6',
          di: 'd5 cierra el centro. Tú atacas la cadena de peones con c6: quieres cambiar el peón de d5 y abrir la columna c para tu torre.',
          hacer: [{ flecha: ['c6', 'd5'] }],
        },
        {
          san: 'Qd2 cxd5',
          di: 'La dama sale a d2 y prepara el ataque. Tú capturas en d5: así abres la columna c, justo donde tu torre quiere jugar.',
          hacer: [{ marcar: ['d5'], tipo: 'x' }],
        },
        {
          san: 'cxd5 Nbd7',
          di: 'Las blancas recapturan y tú sacas el caballo a d7. Tienes la columna c abierta y el peón de e5 bien protegido.',
          hacer: [{ marcar: ['c8', 'c7', 'c6'], tipo: 'pista' }],
        },
        {
          san: 'Nge2 a6',
          di: 'Con a6 preparas b5 y un posible ataque contra el flanco de dama de las blancas. Es un plan en dos frentes: columna c y flanco del rey.',
          hacer: [{ marcar: ['a6'], tipo: 'sol' }],
        },
        {
          san: 'Nc1 Nh5',
          di: 'El caballo blanco va a c1, camino de d3. Tú sacas el tuyo a h5, para preparar el empuje de f5.',
          hacer: [{ flecha: ['h5', 'f4'] }],
        },
        {
          san: 'Bd3 f5',
          di: 'Ahora f5, como en la línea clásica: tu ola de peones sale hacia el rey blanco. Las dos partes tienen plan claro y la partida está equilibrada.',
          hacer: [{ marcar: ['f5'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'explicacion',
      fen: TRAS_10_F5,
      modo: 'suelta',
      pasos: [
        { di: 'El centro está cerrado: peones blancos en d5, e4 y c4.', hacer: [{ marcar: ['c4', 'd5', 'e4'], tipo: 'zona' }] },
        { di: 'Las blancas atacarán por su flanco de dama: peones a c5 y b4.', hacer: [{ limpiar: true }, { flecha: ['c4', 'c5'] }, { marcar: ['b4'], tipo: 'zona' }] },
        { di: 'Tú atacas por el flanco del rey: peones a f4 y g5, y luego h5.', hacer: [{ limpiar: true }, { flecha: ['f5', 'f4'] }, { flecha: ['g6', 'g5'] }] },
        { di: 'Tu alfil de g7 espera detrás: cuando el centro se abra, será un arma.', hacer: [{ limpiar: true }, { marcar: ['g7'], tipo: 'sol' }, { flecha: ['g7', 'a1'] }] },
        { di: 'Es una carrera de ataques: cada bando juega en un flanco distinto.', hacer: [{ limpiar: true }, { marcar: ['b4', 'c5', 'f4', 'g5'], tipo: 'zona' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'i06-e1', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ALFIL_G7,
        objetivo: 'llega', pieza: 'f1', destino: 'g2', solucion: ['f1g2'],
        enunciado: 'Al espejo: haz el fianchetto, con el alfil en la diagonal larga.',
        explicacion: 'El alfil en g2 (g7 en tu partida) vigila la diagonal larga.',
        pistas: { 'no-cumple-objetivo': 'Tu alfil sale por la casilla detrás del peón de g. ¡Búscala!' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'El plan de la India de Rey',
      ejercicios: [
        {
          id: 'i06-e2', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ANTES_E5,
          objetivo: 'llega', pieza: 'e2', destino: 'e4', solucion: ['e2e4'],
          enunciado: 'Al espejo: pelea por el centro y avanza el peón de e.',
          explicacion: 'e5 en la partida real: ataca el centro blanco.',
          pistas: { 'no-cumple-objetivo': 'Avanza el peón que enfrenta el centro de las blancas.' },
        },
        {
          id: 'i06-e3', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ANTES_F5,
          objetivo: 'llega', pieza: 'f2', destino: 'f4', solucion: ['f2f4'],
          enunciado: 'Al espejo: empieza la carrera y avanza el peón de f dos casillas.',
          explicacion: 'f5 en la partida real: inicia el ataque contra el rey blanco.',
          pistas: { 'no-cumple-objetivo': 'El peón de la columna f da la salida a tu ataque.' },
        },
        {
          id: 'i06-e4', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ANTES_C6,
          objetivo: 'llega', pieza: 'c2', destino: 'c3', solucion: ['c2c3'],
          enunciado: 'Al espejo: prepara la dama y avanza una casilla el peón de c.',
          explicacion: 'c6 en la partida real: deja libre b6 para la dama.',
          pistas: { 'no-cumple-objetivo': 'Un paso del peón de c apoya el centro y libera una casilla.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces la India de Rey! Ahora sabes cuándo atacar el centro y cuándo lanzar tus peones.' },
  ],
};
