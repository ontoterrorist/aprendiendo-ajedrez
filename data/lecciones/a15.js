// Apertura básica 15: Sistema Colle con blancas. 1.d4 d5 2.Nf3 Nf6 3.e3 e6 4.Bd3 c5 5.c3 Nc6 6.Nbd2 Bd6 7.O-O O-O 8.Qe2 b6 9.e4 dxe4 10.Nxe4 Bb7
// Fuentes PGN (cursos de Eric): "Starting Out - The Colle" (Palliser) para la línea principal (8.Qe2 b6 9.e4 dxe4 10.Nxe4 Bb7), 8…Nd7 y 6…c4 (partida Colle - Delvaux);
// "The Colle: Move by Move" (Lakdawala) para 8.dxc5 Bxc5 9.b4 Bd6 10.Bb2 e5 11.e4. Cada jugada se buscó con tools/explorar-apertura.mjs.
// Comprobado con Stockfish (prof. 18, una línea): tras 8…b6 la mejor jugada blanca es 9.e4 (+1,1); al final de la línea principal las blancas quedan mucho mejor (+3,0, prof. 20);
// 6…c4 7.Bc2 Be7 8.O-O b5 9.e4 dxe4 10.Nxe4 O-O deja a las blancas algo mejor (+1,0); 8.dxc5 línea (0,2) y 8…Nd7 (0,1) quedan parejas.
// No se repiten las trampas de x09 (regalo griego en h7, 8.dxc5 Bxc5 9.e4). Estilo: peones centrales. Las explicaciones de Capi son originales (CC BY 4.0).

const FEN_ANTES_BD3 = 'rnbqkb1r/ppp2ppp/4pn2/3p4/3P4/4PN2/PPP2PPP/RNBQKB1R w KQkq - 0 4'; // tras 3…e6
const FEN_ANTES_E4 = 'r1bq1rk1/p4ppp/1pnbpn2/2pp4/3P4/2PBPN2/PP1NQPPP/R1B2RK1 w - - 0 9'; // tras 8…b6

export default {
  id: 'a15',
  numero: 15,
  titulo: 'Sistema Colle',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Sistema Colle',
      texto: 'Primero armas tu centro con calma y, cuando todo está listo, lanzas el golpe: e4. Un plan tranquilo con un final explosivo.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'a15-colle',
      titulo: 'Sistema Colle',
      cabecera: 'Sistema Colle · con blancas · peones centrales',
      lado: 'w',
      intro: 'El Colle es un sistema de paciencia: peones en d4, e3 y c3, alfil en d3 y caballos en f3 y d2. Cuando todo está en su sitio, rompes el centro con e4. Llevas las blancas. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'd4 d5',
          di: 'Las blancas abren con el peón de dama y las negras contestan igual. Los dos bandos pelean por el centro del tablero.',
          hacer: [{ marcar: ['d4', 'd5'], tipo: 'zona' }],
        },
        {
          san: 'Nf3 Nf6',
          di: 'Cada bando saca un caballo. El tuyo vigila e5 y protege a d4. Los caballos salen primero porque son piezas que necesitan casillas del centro.',
          hacer: [{ flecha: ['f3', 'e5'] }],
        },
        {
          san: 'e3 e6',
          di: 'e3 protege a d4 y abre el camino al alfil de f1. Las negras también cierran su centro con e6. Es un juego tranquilo y sólido.',
          hacer: [{ marcar: ['e3'], tipo: 'sol' }],
        },
        {
          san: 'Bd3 c5',
          di: 'El alfil sale a d3 y apunta hacia el rey negro, escondido detrás de tus peones. Las negras atacan a d4 con c5.',
          hacer: [{ flecha: ['d3', 'h7'] }, { flecha: ['c5', 'd4'] }],
        },
        {
          san: 'c3 Nc6',
          di: 'c3 defiende a d4 con un peón: tu centro queda firme. Las negras presionan otra vez a d4 con el caballo de c6.',
          hacer: [{ marcar: ['c3', 'd4'], tipo: 'zona' }],
        },
        {
          san: 'Nbd2',
          di: 'El caballo de b1 sale a d2. Desde ahí apoya el golpe de e4 que viene y no estorba a la dama ni al alfil.',
          hacer: [{ flecha: ['b1', 'd2'] }],
          variantes: [
            {
              nombre: '6…c4: ganar espacio',
              san: 'c4 Bc2 Be7 O-O b5 e4 dxe4 Nxe4 O-O',
              di: 'Las negras empujan c4 y echan al alfil de d3. Tú lo retiras a c2, enrocas y, igual que siempre, rompes con e4. Las blancas quedan algo mejor.',
            },
          ],
        },
        {
          san: 'Bd6 O-O',
          di: 'Bd6 apunta a tu rey. Tú enrocas: el rey se pone a salvo y la torre de h1 se acerca al centro. Primero seguridad, después ataque.',
          hacer: [{ marcar: ['g1', 'f1'], tipo: 'luz' }],
        },
        {
          san: 'O-O',
          di: 'Las negras también enrocan. Los dos reyes están a salvo y empieza la parte importante: ¿cuándo lanzas e4? Primero hay que preparar el golpe.',
          hacer: [{ marcar: ['g8'], tipo: 'luz' }],
          variantes: [
            {
              nombre: '8.dxc5: otro plan',
              san: 'dxc5 Bxc5 b4 Bd6 Bb2 e5 e4',
              di: 'Si cambias en c5, las negras recapturan con el alfil. Tú ganas espacio con b4, sacas el alfil a b2 y también juegas e4. La posición queda pareja.',
            },
          ],
        },
        {
          san: 'Qe2',
          di: 'La dama sube a e2: protege a e4 antes de que lo juegues y deja libre a la torre de f1. Es el último ajuste antes del golpe.',
          hacer: [{ marcar: ['e2'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '8…Nd7: caballo a la defensa',
              san: 'Nd7 e4 cxd4 cxd4 Nb4 Bb1 b6',
              di: 'Con Nd7 las negras preparan ideas en el centro. Tú juegas e4 igual, el alfil retrocede a b1 y la partida queda pareja y llena de juego.',
            },
          ],
        },
        {
          san: 'b6 e4',
          di: 'Las negras preparan el alfil en b7. Pero ya es la hora: e4 es el gran golpe del Colle. Atacas a d5, abres líneas y despiertas a todas tus piezas.',
          hacer: [{ flecha: ['e3', 'e4'] }, { marcar: ['d5'], tipo: 'x' }],
        },
        {
          san: 'dxe4 Nxe4',
          di: 'Las negras se comen el peón y tú recapturas con el caballo. Ahora tu caballo está en el centro, muy activo, y apunta a f6 y a c5.',
          hacer: [{ marcar: ['e4'], tipo: 'sol' }, { flecha: ['e4', 'f6'] }],
        },
        {
          san: 'Bb7',
          di: 'Las negras desarrollan el alfil, pero no ven el peligro: tu caballo puede cambiarse en f6 y debilitar su rey. Stockfish da una ventaja clara a las blancas.',
          hacer: [{ marcar: ['f6'], tipo: 'objetivo' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a15-e1', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_BD3,
        objetivo: 'llega', pieza: 'f1', destino: 'd3', solucion: ['f1d3'],
        enunciado: 'Con e3 ya jugado, saca el alfil de rey a su casilla del Colle: d3.',
        explicacion: 'Bd3 apunta al rey negro y deja a tu rey listo para enrocar.',
        pistas: {
          'pieza-no-corresponde': 'Usa el alfil de casillas blancas que está en f1.',
          'no-cumple-objetivo': 'El alfil se mueve en diagonal, dos casillas, hasta d3.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a15-e2', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_E4,
        objetivo: 'llega', pieza: 'e3', destino: 'e4', solucion: ['e3e4'],
        enunciado: 'Todo está listo: lanza el golpe central del Colle con el peón de e.',
        explicacion: 'e4 abre el centro: ataca a d5 y libera a tus piezas.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el peón de la columna e, el que protege a d4.',
          'no-cumple-objetivo': 'El peón avanza una casilla, de e3 a e4.',
        },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces el Sistema Colle! Peones en d4, e3 y c3, alfil en d3, caballos en f3 y d2, y cuando todo esté listo, e4.' },
  ],
};
