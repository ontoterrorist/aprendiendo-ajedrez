// Intermedia 3: Defensa Petroff (negras). Principal 1.e4 e5 2.Nf3 Nf6 3.Nxe5 d6 4.Nf3 Nxe4 5.d4 d5 6.Bd3 Be7 7.O-O Nc6 8.Re1 Bg4 9.c4 Nf6 10.Nc3 dxc4 11.Bxc4 O-O 12.Be3 Bxf3
// y la respuesta 3.d4 (Nxe4 4.Bd3 d5). Estilo de las dos líneas: peones centrales.
// Fuentes PGN de Eric (solo jugadas, los comentarios son de Capi): cursos 'Raetsky & Chetverik - The Petroff Defence' (8.Re1 Bg4 9.c4 y 9.c3),
// 'Kasparov on Modern Chess' (Kasparov-Karpov 1985: 10.Nc3 dxc4 11.Bxc4 O-O 12.Be3 Bxf3), 'Short & Sweet - The Petroff' (3.d4 y 3.Nc3),
// 'Short & Sweet - The Italian Game' (5.Nc3 Nxc3), 'Psilohead - Short Games to Memorize' (3.d4), 'Gary Lane - Greatest Ever Chess Tricks and Traps'
// y 'Beat the Petroff' (3…Nxe4 4.Qe2 Nf6 5.Nc6+) y 'Secret Blitz Weapons - The Damiano Petroff' (3.Nc3 Nc6 4.Bb5 Nd4).
// Stockfish (prof. 16-18): la línea principal termina en +0.02 (igualdad) y la de 3.d4 en +0.17; en la trampa 4.Qe2 Nf6?? 5.Nc6+ las blancas ganan
// la dama (+8.3); tras 3…Nxe4 4.Qe2 Qe7 el juego es posible pero las blancas quedan algo mejor (+0.6), por eso se advierte; 3.Nc3 … 8.dxc3 Bc5 en +0.07.

const FEN_ANTES_NXE4 = 'rnbqkb1r/pppp1ppp/5n2/4p3/8/3P1N2/PPP2PPP/RNBQKB1R w KQkq - 1 4';
const FEN_ANTES_D5 = 'rnbqkb1r/ppp2ppp/5n2/3pN3/8/3P4/PPP2PPP/RNBQKB1R w KQkq - 0 5';
const FEN_TRAMPA = 'rnbqkb1r/pppp1ppp/5n2/4N3/8/8/PPPPQPPP/RNB1KB1R w KQkq - 2 5';
const FEN_PLANES = 'r2qk2r/ppp1bppp/2n5/3p4/3Pn1b1/3B1N2/PPP2PPP/RNBQR1K1 w kq - 6 9';
const FEN_ANTES_BG4 = 'rnbqr1k1/ppp2ppp/3b1n2/3pN3/3P4/2N5/PPP1BPPP/R1BQK2R w KQ - 5 8';

const P = {
  e4: {
    san: 'e4 e5',
    di: 'Las blancas abren con e4 y tú contestas e5: el centro también es tuyo. Hasta aquí, todo como siempre.',
    hacer: [{ marcar: ['e4', 'e5'], tipo: 'zona' }],
  },
};

export default {
  id: 'i03',
  numero: 3,
  titulo: 'Defensa Petroff',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Defensa Petroff',
      texto: 'En vez de defender e5, contraatacas. Es una defensa sólida y llena de trampas para quien no la conoce. Con negras.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'i03-principal',
      titulo: 'Petroff: 3.Nxe5 d6',
      cabecera: 'Defensa Petroff, línea principal · Negras · peones centrales',
      lado: 'b',
      intro: 'Tú llevas las negras. Contra 2.Nf3 no defiendes e5: lo contraatacas con Nf6. Hay una regla clave: primero d6 y luego Nxe4. Verás por qué.',
      pasos: [
        P.e4,
        {
          san: 'Nf3 Nf6 Nxe5',
          di: 'En lugar de defender e5 contraatacas con Nf6, que apunta a e4: es la defensa Petroff. Las blancas se comen e5, y ahora tú no debes tener prisa.',
          hacer: [{ flecha: ['f6', 'e4'] }],
          variantes: [{
            nombre: 'Peligro: 3…Nxe4 y 4…Nf6??',
            san: 'Nxe4 Qe2 Nf6 Nc6+ Qe7 Nxe7 Bxe7',
            di: 'Comer e4 enseguida es peligroso: tras Qe2, si retiras el caballo a f6, Nc6+ es jaque descubierto y pierdes la dama. Con 4…Qe7 sobrevives, pero las blancas quedan algo mejor.',
          }],
        },
        {
          san: 'd6 Nf3 Nxe4',
          di: 'Con d6 atacas al caballo blanco y lo obligas a retirarse. Ahora sí: tu caballo se come el peón de e4 y recuperas lo que habías dado.',
          hacer: [{ flecha: ['d6', 'e5'] }, { marcar: ['e4'], tipo: 'x' }],
          variantes: [{
            nombre: '¿Y si 5.Nc3?',
            san: 'Nc3 Nxc3 dxc3 Be7 Be3 O-O Qd2 Nc6 O-O-O',
            di: 'Las blancas buscan cambiar caballos. Tú recapturas y desarrollas con calma: Be7, enroque y Nc6. Es un juego con enroques opuestos: cada bando ataca por su lado.',
          }],
        },
        {
          san: 'd4 d5',
          di: 'Las blancas toman el centro con d4. Tú contestas d5: defiendes tu caballo de e4 y ocupas el centro con un peón firme.',
          hacer: [{ marcar: ['d5', 'e4'], tipo: 'sol' }],
        },
        {
          san: 'Bd3 Be7',
          di: 'El alfil blanco apunta a tu caballo, pero d5 lo protege. Tú sacas el alfil a e7: queda a salvo y te prepara para enrocar.',
          hacer: [{ flecha: ['d3', 'e4'] }],
        },
        {
          san: 'O-O Nc6',
          di: 'Las blancas enrocan. Tu caballo de b8 sale a c6: presiona d4 y sigue tu desarrollo. Ya casi puedes enrocar.',
          hacer: [{ flecha: ['c6', 'd4'] }],
        },
        {
          san: 'Re1 Bg4',
          di: 'La torre blanca presiona tu caballo de e4. Tu alfil sale a g4 y presiona el caballo de f3, que defiende d4: ahora también hay tensión en el flanco de rey.',
          hacer: [{ flecha: ['g4', 'f3'] }],
          variantes: [{
            nombre: '¿Y si 9.c3?',
            san: 'c3 f5 Qb3 O-O Nbd2 Na5 Qc2 Bd6',
            di: 'Con c3 las blancas refuerzan d4. Tú apoyas tu caballo con f5 y enrocas; luego Na5 y Bd6 te dan juego activo. Es otra forma de seguir.',
          }],
        },
        {
          san: 'c4 Nf6',
          di: 'c4 ataca d5, el peón que protege a tu caballo. Tú retiras el caballo a f6 y así dejas de depender de ese peón.',
          hacer: [{ flecha: ['c4', 'd5'] }, { flecha: ['e4', 'f6'] }],
        },
        {
          san: 'Nc3 dxc4',
          di: 'Las blancas suman presión sobre d5 con el caballo. Tú te comes en c4 y abres el juego. Vas un peón arriba, aunque no por mucho tiempo.',
          hacer: [{ marcar: ['c4'], tipo: 'sol' }],
        },
        {
          san: 'Bxc4 O-O',
          di: 'El alfil blanco recupera el peón. Tú enrocas: rey a salvo y todas tus piezas bien puestas. La posición está igualada.',
          hacer: [{ marcar: ['g8', 'f8'], tipo: 'luz' }],
        },
        {
          san: 'Be3 Bxf3',
          di: 'Be3 aumenta la presión. Tú cambias tu alfil por el caballo de f3: así le quitas un defensor al peón de d4 y obligas a las blancas a recapturar.',
          hacer: [{ flecha: ['g4', 'f3'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'i03-e1', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_NXE4,
        objetivo: 'captura', destino: 'e5', solucion: ['f3e5'],
        enunciado: 'Ejercicio al espejo: recupera el peón central con tu caballo.',
        explicacion: 'Nxe5 (Nxe4 en la partida): el caballo recupera el peón que se comieron.',
        pistas: { 'pieza-no-corresponde': 'Tu caballo de f3 salta en L. ¿Qué peón hay a su alcance?' },
      },
    },
    {
      tipo: 'explicacion',
      fen: FEN_PLANES,
      modo: 'suelta',
      pasos: [
        { di: 'Así luce la Petroff. Tu caballo de e4 está avanzado, pero protegido por d5.', hacer: [{ marcar: ['e4', 'd5'], tipo: 'sol' }] },
        { di: 'Las blancas lo presionan con Bd3 y Re1, y minan d5 con c4.', hacer: [{ limpiar: true }, { flecha: ['d3', 'e4'] }, { flecha: ['e1', 'e4'] }] },
        { di: 'Tu plan: Nc6 y Bg4 para presionar d4 y el caballo de f3.', hacer: [{ limpiar: true }, { flecha: ['c6', 'd4'] }, { flecha: ['g4', 'f3'] }] },
        { di: 'Y enrocar pronto: tu rey debe estar a salvo cuando se abra el centro.', hacer: [{ limpiar: true }, { marcar: ['g8', 'f8'], tipo: 'luz' }] },
        { di: 'Sin prisa, la posición es muy segura. La paciencia es tu arma.', hacer: [{ reiniciar: true }] },
      ],
    },
    {
      tipo: 'linea',
      id: 'i03-d4',
      titulo: 'Contra 3.d4: Nxe4 y d5',
      cabecera: 'Defensa Petroff, 3.d4 · Negras · peones centrales',
      lado: 'b',
      intro: 'Las blancas pueden jugar 3.d4 en lugar de comer e5. Aquí tú comes e4 y luego pones el peón en d5. Una línea sencilla de seguir.',
      pasos: [
        P.e4,
        {
          san: 'Nf3 Nf6',
          di: 'Otra vez Nf6: contraatacas el peón de e4 en lugar de defender el tuyo.',
          hacer: [{ flecha: ['f6', 'e4'] }],
          variantes: [
            {
              nombre: '¿Y si 3.Nxe5?',
              san: 'Nxe5 d6 Nf3 Nxe4',
              di: 'Es la línea principal, la de arriba. Tú lo atacas con d6 y, cuando se retira, te comes e4.',
            },
            {
              nombre: '¿Y si 3.Nc3? (Cuatro caballos)',
              san: 'Nc3 Nc6 Bb5 Nd4 Nxd4 exd4 e5 dxc3 exf6 Qxf6 dxc3 Bc5',
              di: 'Aparece una partida de Cuatro Caballos. Con Nd4 y Bc5 te quedas con piezas activas y una posición igualada.',
            },
          ],
        },
        {
          san: 'd4 Nxe4',
          di: 'Las blancas atacan el centro con d4. Tú no tocas d4: comes el peón de e4 con el caballo. Es una respuesta sencilla y segura.',
          hacer: [{ marcar: ['e4'], tipo: 'x' }],
        },
        {
          san: 'Bd3 d5',
          di: 'El alfil blanco ataca tu caballo; tú lo defiendes con d5. Pero ahora tu peón de e5 está atacado y sin defensa: ¿qué harás?',
          hacer: [{ marcar: ['e5'], tipo: 'zona' }],
        },
        {
          san: 'Nxe5 Nd7',
          di: 'Las blancas se comen e5, pero tú ya te comiste e4: el material sigue parejo. Con Nd7 atacas al caballo intruso y tendrán que cambiarlo.',
          hacer: [{ flecha: ['d7', 'e5'] }],
          variantes: [{
            nombre: '¿Y si 6.Qe2?',
            san: 'Qe2 Nxe5 Bxe4 dxe4 Qxe4 Be6 Qxe5 Qd7 O-O O-O-O',
            di: 'La dama blanca protege el caballo, pero tú cambias en e5 y en e4. Terminas con enroque largo y buena actividad: la posición queda igualada.',
          }],
        },
        {
          san: 'Nxd7 Bxd7',
          di: 'Cambian los caballos y tú recapturas con el alfil: lo sacas al juego sin perder tiempo y con material parejo.',
          hacer: [{ flecha: ['c8', 'd7'] }],
        },
        {
          san: 'O-O Bd6',
          di: 'Las blancas enrocan. Tu alfil sale a d6 y apunta a h2, pegado al rey blanco. Tienes un juego tranquilo y un centro firme.',
          hacer: [{ flecha: ['d6', 'h2'] }],
        },
        {
          san: 'Nc3 Nxc3',
          di: 'El caballo blanco ataca el tuyo, que está muy adelantado. Tú lo cambias antes de que moleste: una decisión sencilla.',
          hacer: [{ flecha: ['c3', 'e4'] }],
        },
        {
          san: 'bxc3 O-O',
          di: 'Las blancas recapturan y quedan con peones doblados en la columna c. Tú enrocas: tu rey se pone a salvo y tus piezas siguen bien.',
          hacer: [{ marcar: ['c2', 'c3'], tipo: 'zona' }],
        },
        {
          san: 'Qh5 f5',
          di: 'La dama blanca sale a h5 y presiona d5 y h7. Con f5 cortas esa mirada y proteges a tu rey: tu posición sigue siendo sólida.',
          hacer: [{ marcar: ['f5'], tipo: 'sol' }, { flecha: ['h5', 'd5'] }],
        },
      ],
    },
    {
      tipo: 'desafio',
      titulo: 'Las ideas de la Petroff',
      ejercicios: [
        {
          id: 'i03-e2', tipo: 'mueve', modo: 'ajedrez', fen: FEN_TRAMPA,
          objetivo: 'llega', pieza: 'e5', destino: 'c6', solucion: ['e5c6'],
          enunciado: 'Las negras cayeron en la trampa. ¡Gana la dama con un jaque descubierto!',
          explicacion: 'Nc6+ descubre el jaque de la dama de e2 y ataca la dama negra.',
          pistas: { 'no-cumple-objetivo': 'Mueve el caballo para abrir la columna e y atacar la dama rival.' },
        },
        {
          id: 'i03-e3', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_D5,
          objetivo: 'llega', pieza: 'd3', destino: 'd4', solucion: ['d3d4'],
          enunciado: 'Al espejo: protege tu caballo de e5 con el peón de la columna d.',
          explicacion: 'd4 protege el caballo y ocupa el centro. En la partida sería ...d5.',
          pistas: { 'no-cumple-objetivo': 'Un peón de la columna d puede proteger a tu caballo.' },
        },
        {
          id: 'i03-e4', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_BG4,
          objetivo: 'llega', pieza: 'c1', destino: 'g5', solucion: ['c1g5'],
          enunciado: 'Al espejo: saca el alfil a g5 y presiona el caballo de f6.',
          explicacion: 'Bg5 clava el caballo de f6 contra la dama rival. En la partida sería ...Bg4.',
          pistas: { 'no-cumple-objetivo': 'El alfil sale por la diagonal larga hacia el lado del rey.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces la Petroff! Contraataque, d6 antes de comer y mucho cuidado con las trampas.' },
  ],
};
