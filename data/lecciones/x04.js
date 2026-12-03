// Trampas 4: Trampas del Ruy López (1.e4 e5 2.Nf3 Nc6 3.Bb5).
// Trampa 1 (negras, Arca de Noé): 3…a6 4.Ba4 d6 5.d4 b5 6.Bb3 Nxd4 7.Nxd4 exd4 8.Qxd4? c5 9.Qd5 Be6 10.Qc6+ Bd7 11.Qd5 c4 (el alfil de b3 queda atrapado).
// Trampa 2 (blancas, horquilla de peón): 3…Nf6 4.O-O Bc5? 5.Nxe5 Nxe5 6.d4 Bd6 7.dxe5 Bxe5 8.f4 Bd6 9.e5 (gana una pieza).
// Trampa 3 (blancas, caballo clavado): 3…d5? 4.Nxe5 dxe4? 5.Nxc6 bxc6 6.Bxc6+ Bd7 7.Bxa8 Qxa8 (gana torre por alfil y un peón).
// Fuentes PGN (cursos de Eric): árbol "Traps" (traps1-3, "700 Opening Traps" de Wall y "Common Opening Traps and Blunders 1.e4" de Toth) y los cursos "Short & Sweet: The Ruy Lopez" y
// "Ruy Lopez: Masterclass Edition" (GermanMC). Todas las jugadas de las líneas principales salieron del explorador (prefijos de jugadas).
// Comprobado con Stockfish (prof. 16-18): Arca de Noé: tras 8.Qxd4 c5 las negras quedan con −4,3 (una pieza por dos peones); la defensa 8.c3 deja la partida igualada. Trampa 2: tras 5…Nxe5 6.d4 las blancas
// están mejor (+0,8) con la mejor defensa 6…c6 y ganan una pieza tras 6…Bd6? (+5). Trampa 3: 3…d5 ya da ventaja blanca (+1,5) y 4…dxe4? 5.Nxc6 gana (+4,6). Las jugadas 4…a6 5.Bxc6+ bxc6 6.d3 Ne7 (variante)
// y 6…c6 7.dxe5 Nxe4 8.Bd3 d5 las respalda Stockfish: no figuran tal cual en los PGN. Recorte: la trampa de la captura en e5 de la variante del Cambio (5.Nxe5 Qd4) queda fuera porque solo equilibra.
// Los ejercicios con tablero "al espejo" vuelven blancas al bando negro que pone la trampa. Las explicaciones de Capi son originales (CC BY 4.0).

const FEN_ANTES_C3 = 'r1bqkbnr/2p2ppp/p2p4/1p6/3pP3/1B6/PPP2PPP/RNBQK2R w KQkq - 0 8';
const FEN_ANTES_D4 = 'r1bqk2r/pppp1ppp/5n2/1Bb1n3/4P3/8/PPPP1PPP/RNBQ1RK1 w kq - 0 6';
const FEN_ANTES_NXE5 = 'r1bqkbnr/ppp2ppp/2n5/1B1pp3/4P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 4';

const APERTURA = { san: 'e4 e5 Nf3 Nc6', di: 'Peón de rey, caballo y caballo: la apertura más antigua del libro. Los dos bandos pelean por el centro y por el peón de e5.' };

export default {
  id: 'x04',
  numero: 4,
  titulo: 'Trampas del Ruy López',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Trampas del Ruy López',
      texto: 'El alfil de b5 esconde trampas: una pieza atrapada, una horquilla de peón y un caballo clavado.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'x04-arca',
      titulo: 'El Arca de Noé',
      cabecera: 'Ruy López · Arca de Noé · con negras · peones centrales',
      lado: 'b',
      intro: 'Llevas las negras y dejas que las blancas ganen un peón... para atrapar su alfil. Parece un regalo y no lo es: el alfil de b3 se queda sin casillas y, al final, lo ganas. ¡Dale a Siguiente!',
      pasos: [
        APERTURA,
        {
          san: 'Bb5 a6',
          di: 'El alfil de b5 presiona al caballo de c6, que protege a e5. Tú le preguntas con ...a6: ¿te quedas o te vas? Es la defensa más usada contra esta apertura.',
          hacer: [{ flecha: ['b5', 'c6'] }],
        },
        {
          san: 'Ba4 d6',
          di: 'El alfil se retira a a4 y mantiene la presión. Tú refuerzas e5 con ...d6, un peón en el centro que además prepara la trampa.',
          hacer: [{ marcar: ['d6'], tipo: 'luz' }],
        },
        {
          san: 'd4 b5',
          di: 'Las blancas atacan el centro con d4. Tú echas al alfil con ...b5: la clave de la trampa, porque ahora su alfil debe retirarse a b3.',
          hacer: [{ flecha: ['b5', 'a4'] }],
        },
        {
          san: 'Bb3 Nxd4',
          di: 'El alfil se va a b3 y tú comes el peón de d4 con el caballo. Parece que regalas algo, pero en realidad estás dejando que el alfil se meta en un callejón.',
          hacer: [{ marcar: ['b3'], tipo: 'pista' }],
        },
        {
          san: 'Nxd4 exd4',
          di: 'Se cambian los caballos y tu peón recaptura en d4. Ahora las blancas pueden comerlo con la dama, y ahí está el peligro.',
          hacer: [{ marcar: ['d4'], tipo: 'objetivo' }],
          variantes: [{
            nombre: 'Cómo evitarla: 8.c3',
            san: 'c3 dxc3 Nxc3 Be6 O-O Nf6',
            di: 'Si las blancas no comen y juegan c3, recuperan el peón con el caballo y su alfil queda libre. La partida sigue igualada: así se evita la trampa.',
          }],
        },
        {
          san: 'Qxd4 c5',
          di: 'La dama blanca comió el peón. Tú juegas ...c5: ataca a la dama y prepara ...c4. El alfil de b3 está tapado por sus propios peones y no tiene escapatoria.',
          hacer: [{ flecha: ['c5', 'd4'] }, { marcar: ['b3'], tipo: 'x' }],
        },
        {
          san: 'Qd5 Be6',
          di: 'La dama huye a d5 y ataca tu torre de a8. Tú defiendes con ...Be6, que además ataca a la dama y no te hace perder tiempo.',
          hacer: [{ flecha: ['e6', 'd5'] }],
        },
        {
          san: 'Qc6+ Bd7',
          di: 'La dama da jaque en c6 pero no gana nada. Tú te cubres con ...Bd7, que ataca otra vez a la dama y la hace regresar.',
        },
        {
          san: 'Qd5 c4',
          di: '¡El golpe! El peón de c4 ataca al alfil de b3, que no tiene casillas de escape. Las aguas suben: el alfil queda perdido.',
          hacer: [{ flecha: ['c4', 'b3'] }, { marcar: ['b3'], tipo: 'x' }],
        },
        {
          san: 'Bxc4 bxc4',
          di: 'Si el alfil se cambia por el peón de c4, tú recapturas con el peón de b. Las blancas dieron una pieza por dos peones: ventaja clara para ti.',
          hacer: [{ marcar: ['c4'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x04-e1', tipo: 'mueve', modo: 'ajedrez', fen: 'rnb1k2r/ppp2ppp/1b6/4p3/1PPq4/P2P4/3B1PPP/R2QKBNR w KQkq - 5 11',
        objetivo: 'llega', pieza: 'c4', destino: 'c5', solucion: ['c4c5'],
        enunciado: 'Al espejo: juegas con blancas, pero es la trampa de las negras. ¡Atrapa al alfil con un peón!',
        explicacion: 'El peón ataca al alfil, que no tiene casillas de escape: ganas una pieza.',
        pistas: { 'pieza-no-corresponde': 'Usa el peón de c4.', 'no-cumple-objetivo': 'El peón avanza una casilla y ataca al alfil de b6.' },
      },
    },
    {
      tipo: 'linea',
      id: 'x04-horquilla',
      titulo: 'Berlinesa: la horquilla de peón en d4',
      cabecera: 'Ruy López · 3…Nf6 4.O-O Bc5? · con blancas · peones centrales',
      lado: 'w',
      intro: 'Las negras sacan el alfil a c5 y dejan el peón de e5 mal protegido. Tú comes en e5 y, después, un peón en d4 ataca a dos piezas a la vez: una horquilla de peón. Llevas las blancas. ¡Dale a Siguiente!',
      pasos: [
        APERTURA,
        {
          san: 'Bb5 Nf6',
          di: 'Atacas al caballo de c6 con el alfil. Las negras sacan el caballo de g8 a f6 y atacan a e4. Es una respuesta muy común.',
          hacer: [{ flecha: ['f6', 'e4'] }],
        },
        {
          san: 'O-O',
          di: 'Enrocas: rey a salvo y torre al centro. Ahora las negras eligen: la jugada segura es ...Nxe4, y la tentadora ...Bc5 les puede costar caro.',
          hacer: [{ marcar: ['g1', 'f1'], tipo: 'luz' }],
          variantes: [{
            nombre: 'Cómo evitarla: 4…Nxe4',
            san: 'Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8',
            di: 'Con ...Nxe4 las negras capturan e4 y llegan a una posición muy sólida donde se cambian las damas. Así se juega la Berlinesa sin trampas.',
          }],
        },
        {
          san: 'Bc5 Nxe5',
          di: 'El alfil mira a f2, pero deja a e5 sin protección extra. Comes el peón con el caballo: ahora e5 está en el aire.',
          hacer: [{ flecha: ['e5', 'c6'] }, { marcar: ['e5'], tipo: 'sol' }],
        },
        {
          san: 'Nxe5 d4',
          di: 'Las negras recapturan, pero ¡d4! El peón ataca al alfil de c5 y al caballo de e5 a la vez. No pueden salvar las dos piezas. Es la horquilla de peón.',
          hacer: [{ flecha: ['d4', 'c5'] }, { flecha: ['d4', 'e5'] }],
          variantes: [
            {
              nombre: '¿Y si no cae? 6…c6',
              san: 'c6 dxe5 Nxe4 Bd3 d5',
              di: 'Con ...c6 las negras atacan al alfil de b5 y ganan un tiempo. Tras dxe5 Nxe4 y Bd3, las blancas siguen algo mejor, pero no ganan pieza.',
            },
            {
              nombre: '¿Y si 6…Nxe4?',
              san: 'Nxe4 dxc5 Nxc5 Re1',
              di: 'Las negras comen un peón, pero tras dxc5 Nxc5 y Re1 el caballo de e5 queda clavado contra el rey. Las blancas ganan una pieza.',
            },
          ],
        },
        {
          san: 'Bd6 dxe5',
          di: 'Las negras salvan el alfil con ...Bd6 y tú tomas el caballo de e5 con el peón. Ellas recapturan, pero su alfil queda en una casilla donde puedes atacarlo otra vez.',
          hacer: [{ marcar: ['e5'], tipo: 'sol' }],
        },
        {
          san: 'Bxe5 f4',
          di: 'El alfil recaptura el peón en e5, pero f4 lo ataca. El alfil debe moverse. Además tu torre y tu alfil quedan listos para actuar.',
          hacer: [{ flecha: ['f4', 'e5'] }],
        },
        {
          san: 'Bd6 e5',
          di: '¡Otra horquilla! El peón e5 ataca al alfil de d6 y al caballo de f6 a la vez. Las negras pierden una pieza: ventaja decisiva para las blancas.',
          hacer: [{ flecha: ['e5', 'd6'] }, { flecha: ['e5', 'f6'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x04-e2', tipo: 'mueve', modo: 'ajedrez', fen: 'r1bqk2r/pppp1ppp/5n2/1B2b3/4P3/8/PPP2PPP/RNBQ1RK1 w kq - 0 8',
        objetivo: 'llega', pieza: 'f2', destino: 'f4', solucion: ['f2f4'],
        enunciado: '¡Aprovecha la trampa! El alfil negro está en e5. Atácalo con un peón.',
        explicacion: 'f4 ataca al alfil, que tendrá que retirarse; luego e5 lo hará aún más difícil.',
        pistas: { 'pieza-no-corresponde': 'Usa el peón de f2.', 'no-cumple-objetivo': 'El peón da dos pasos y ataca al alfil de e5.' },
      },
    },
    {
      tipo: 'linea',
      id: 'x04-clavada',
      titulo: 'El caballo clavado de c6',
      cabecera: 'Ruy López · 3…d5? · con blancas · peones centrales',
      lado: 'w',
      intro: 'Si las negras empujan su peón de d demasiado pronto, tu alfil de b5 clava al caballo de c6 contra el rey. Ese caballo ya no puede proteger a e5, y la trampa nace de ahí. Llevas las blancas. ¡Dale a Siguiente!',
      pasos: [
        APERTURA,
        {
          san: 'Bb5 d5',
          di: 'Las negras avanzan el peón de d. Parece natural, pero abrió la línea entre tu alfil y su rey: el caballo de c6 queda clavado.',
          hacer: [{ flecha: ['b5', 'e8'] }, { marcar: ['c6'], tipo: 'pista' }],
        },
        {
          san: 'Nxe5',
          di: 'Comes el peón de e5: el caballo de c6 no puede protegerlo, porque si se mueve su rey queda en jaque. Ahora tu caballo amenaza al de c6.',
          hacer: [{ flecha: ['e5', 'c6'] }],
          variantes: [{
            nombre: '¿Y si no cae? 4…a6',
            san: 'a6 Bxc6+ bxc6 d3 Ne7',
            di: 'Con ...a6 las negras cambian el alfil por el caballo y evitan perder pieza. Aun así, quedan peor, porque ya perdieron el peón de e5.',
          }],
        },
        {
          san: 'dxe4 Nxc6',
          di: 'Las negras comen el peón de e4 sin ver el peligro. Tu caballo toma en c6 y ataca a la dama negra: ya no hay vuelta atrás.',
          hacer: [{ marcar: ['c6'], tipo: 'sol' }, { flecha: ['c6', 'd8'] }],
        },
        {
          san: 'bxc6 Bxc6+',
          di: 'Las negras recapturan en c6, pero el alfil vuelve a tomar con jaque y deja al rey en problemas.',
          hacer: [{ flecha: ['b5', 'c6'] }],
        },
        {
          san: 'Bd7 Bxa8',
          di: 'El alfil negro se pone en d7 para tapar el jaque. Tu alfil toma la torre de a8: ya ganaste una torre.',
          hacer: [{ marcar: ['a8'], tipo: 'sol' }],
        },
        {
          san: 'Qxa8',
          di: 'La dama recaptura, pero tú ganaste torre por alfil y además un peón de más. Con la ventaja de material, el resto es sencillo.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x04-e3', tipo: 'mueve', modo: 'ajedrez', fen: 'r1bqkbnr/ppp2ppp/2n5/1B2N3/4p3/8/PPPP1PPP/RNBQK2R w KQkq - 0 5',
        objetivo: 'llega', pieza: 'e5', destino: 'c6', solucion: ['e5c6'],
        enunciado: '¡Aprovecha la trampa! Come el caballo clavado de c6 con tu caballo.',
        explicacion: 'Nxc6 ataca a la dama y gana material: el caballo de c6 estaba clavado.',
        pistas: { 'pieza-no-corresponde': 'Usa el caballo de e5.', 'no-cumple-objetivo': 'El caballo come a otro caballo y ataca a la dama.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: '¿Caes o no caes?',
      ejercicios: [
        {
          id: 'x04-e4', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_C3,
          objetivo: 'llega', pieza: 'c2', destino: 'c3', solucion: ['c2c3'],
          enunciado: '¡No caigas! Tu dama puede comer en d4, pero es la trampa del Arca de Noé. Juega c3.',
          explicacion: 'c3 libera el camino de tu alfil: sin trampa, y con la partida igualada.',
          pistas: { 'pieza-no-corresponde': 'Usa el peón de c2.', 'no-cumple-objetivo': 'Un paso de peón que da casilla al alfil de b3.' },
        },
        {
          id: 'x04-e5', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_D4,
          objetivo: 'llega', pieza: 'd2', destino: 'd4', solucion: ['d2d4'],
          enunciado: 'Las negras recapturaron en e5 con el caballo. ¡Ataca a dos piezas con un peón!',
          explicacion: 'd4 ataca al alfil de c5 y al caballo de e5 a la vez: una horquilla de peón.',
          pistas: { 'pieza-no-corresponde': 'Usa el peón de d2.', 'no-cumple-objetivo': 'El peón da dos pasos y ataca a dos piezas negras.' },
        },
        {
          id: 'x04-e6', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_NXE5,
          objetivo: 'llega', pieza: 'f3', destino: 'e5', solucion: ['f3e5'],
          enunciado: 'Las negras jugaron d5 y su caballo de c6 quedó clavado. ¡Come el peón de e5!',
          explicacion: 'El caballo de c6 no puede protegerlo, porque estaría dejando su rey en jaque.',
          pistas: { 'pieza-no-corresponde': 'Usa el caballo de f3.', 'no-cumple-objetivo': 'El caballo come un peón que quedó sin defensa.' },
        },
        {
          id: 'x04-e7', tipo: 'mueve', modo: 'ajedrez', fen: 'rnb1k2r/ppp2ppp/1b6/3qp3/1P6/P2P4/2P2PPP/R1BQKBNR w KQkq - 0 8',
          objetivo: 'llega', pieza: 'c2', destino: 'c4', solucion: ['c2c4'],
          enunciado: 'Al espejo: juegas con blancas, pero es la trampa de las negras. ¡Ataca a la dama con un peón!',
          explicacion: 'c4 ataca a la dama y prepara atrapar al alfil de b6.',
          pistas: { 'pieza-no-corresponde': 'Usa el peón de c2.', 'no-cumple-objetivo': 'El peón da dos pasos y ataca a la dama de d5.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces tres trampas del Ruy López! Cuida a tu alfil y vigila las horquillas de peón.' },
  ],
};
