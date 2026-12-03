// Trampas 8: Trampas del Gambito de Dama. Cuatro trampas: Elefante (QGD, la ponen las negras), Lasker (Gambito Albin, negras; incluye la subpromoción a caballo),
// Englund (1.d4 e5, negras; mate en c1) y Gambito Aceptado (3.e3 b5? 4.a4, blancas; dama contra la torre de a8). Una segunda trampa del Aceptado (…dxe3?) va como variante.
// Fuentes PGN (cursos de Eric): árbol de trampas "traps3.pgn" (Mega Training Pack/Tactics/Traps: Elefante, Albin-Lasker, QGA b5 y QGA …dxe3),
// "IndrekR - Ending the Englund Gambit" (4.Bf4 Qb4+ 5.Bd2 Qxb2 6.Bc3 Bb4 7.Qd2 Bxc3 8.Qxc3 Qc1).
// Comprobado con Stockfish (prof. 18): Elefante 6.Nxd5? (−5,6), 6.e3 deja ≈+0,3; Lasker 6.Bxb4? (−7,6; con 7…fxg1=N+ sigue ≈−7) y 6.fxe3 deja ≈−0,1;
// Englund 6.Bc3? (−7,0) y 6.Nc3 deja +2,7 para las blancas (el gambito solo funciona si las blancas se equivocan); QGA 5…cxb5 6.Qf3 (+5,7) y 4…bxa4 deja +1,0 a las blancas;
// QGA …dxe3 6.Bxf7+ (+8,7). Las defensas 6.e3 (Elefante), 6.fxe3 (Lasker), 6.Nc3 (Englund) y 4…bxa4 (Aceptado) las respalda solo Stockfish.
// Las explicaciones de Capi son originales (CC BY 4.0). Los ejercicios "al espejo" (colores cambiados) lo dicen en su enunciado.
// Recorte: la línea de Lasker termina en 7.Ke2 porque el validador no admite coronar en caballo (…fxg1=N+); se explica en el último paso. Stockfish: 7…fxg1=N+ deja ≈−7 para las blancas.

export default {
  id: 'x08',
  numero: 8,
  titulo: 'Trampas del Gambito de Dama',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Trampas del Gambito de Dama',
      texto: '1.d4 y c4 están llenas de cebos. Descubre cuatro trampas clásicas: ponlas y evítalas.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'x08-elefante',
      titulo: 'La Trampa del Elefante',
      cabecera: 'Gambito de Dama Declinado · trampa de las negras · con negras · peones centrales',
      lado: 'b',
      intro: 'En el Gambito de Dama, las blancas pueden ceder a una tentación: comer el peón de d5 con el caballo. Es la Trampa del Elefante. Llevas las negras: deja el peón al alcance y espera.',
      pasos: [
        {
          san: 'd4 d5 c4 e6',
          di: 'Gambito de Dama: las blancas atacan d5 con el peón de c4. Tú lo proteges con ...e6, un peón sólido.',
          hacer: [{ flecha: ['c4', 'd5'] }],
        },
        {
          san: 'Nc3 Nf6',
          di: 'El caballo blanco también presiona d5. Tu caballo de f6 lo defiende: todo sigue en equilibrio.',
          hacer: [{ flecha: ['c3', 'd5'] }],
        },
        {
          san: 'Bg5 Nbd7',
          di: 'El alfil clava tu caballo de f6 contra la dama. Con ...Nbd7 sacas la otra pieza: f6 y d5 siguen bien defendidos y todo queda listo.',
          hacer: [{ flecha: ['g5', 'f6'] }],
        },
        {
          san: 'cxd5 exd5',
          di: 'Las blancas cambian en d5 y tú recapturas con el peón. Ahora d5 parece "colgado" ante el caballo blanco: ¡es el cebo!',
          hacer: [{ marcar: ['d5'], tipo: 'objetivo' }],
          variantes: [
            {
              nombre: 'Cómo evitarla: 6.e3',
              san: 'e3 c6 Bd3 Be7',
              di: 'Las blancas prudentes juegan e3 y desarrollan sus piezas. La partida sigue pareja. La trampa solo funciona si ellas comen en d5.',
            },
          ],
        },
        {
          san: 'Nxd5 Nxd5',
          di: 'Nxd5 parece ganar un peón. Pero tu caballo de f6 recaptura, y el alfil blanco de g5 queda mirando tu dama sin estorbos.',
          hacer: [{ flecha: ['g5', 'd8'] }],
        },
        {
          san: 'Bxd8 Bb4+',
          di: 'Las blancas se comen tu dama. Tú contestas con un golpe: ...Bb4+, un jaque que no se puede ignorar.',
          hacer: [{ flecha: ['f8', 'b4'] }],
        },
        {
          san: 'Qd2 Bxd2+',
          di: 'Las blancas tapan el jaque con la dama. Pero ...Bxd2+ se la come, otra vez con jaque.',
          hacer: [{ marcar: ['d2'], tipo: 'sol' }],
        },
        {
          san: 'Kxd2 Kxd8',
          di: 'El rey blanco recoge el alfil y tú recoges el alfil de d8 con tu rey. Cambiaste damas y quedaste con una pieza de más a cambio de un peón.',
          hacer: [{ marcar: ['d8'], tipo: 'luz' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x08-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r2qkbnr/pp2pppp/8/3p4/3N4/8/PPPN1PPP/R1BbKB1R w KQkq - 0 7',
        objetivo: 'llega', pieza: 'f1', destino: 'b5', solucion: ['f1b5'],
        enunciado: 'Al espejo: tú llevas las blancas. ¡Aprovecha la trampa y da el jaque con tu alfil!',
        explicacion: 'Bb5+ obliga a tapar el jaque. Tras el cambio de damas, ganas una pieza por un peón.',
        pistas: {
          'pieza-no-corresponde': 'Usa el alfil que está junto a tu rey, en f1.',
          'no-cumple-objetivo': 'El alfil de f1 sube por la diagonal hasta b5 y da jaque.',
        },
      },
    },
    {
      tipo: 'linea',
      id: 'x08-lasker',
      titulo: 'La Trampa de Lasker (Gambito Albin)',
      cabecera: 'Gambito Albin · trampa de las negras · con negras · peones centrales',
      lado: 'b',
      intro: 'El Gambito Albin es una respuesta atrevida al Gambito de Dama. En una de sus trampas, un peón llega al final del tablero y se convierte en caballo en lugar de dama. Llevas las negras.',
      pasos: [
        {
          san: 'd4 d5 c4 e5',
          di: 'Contra el Gambito de Dama, las negras responden con ...e5: es el Gambito Albin, un ataque directo al centro.',
          hacer: [{ marcar: ['e5'], tipo: 'zona' }],
        },
        {
          san: 'dxe5 d4',
          di: 'Las blancas se llevan el peón. Tú empujas ...d4: ese peón quita casillas a las piezas blancas y es muy molesto.',
          hacer: [{ marcar: ['d4'], tipo: 'sol' }],
        },
        {
          san: 'e3 Bb4+',
          di: 'Las blancas atacan tu peón de d4 con e3. Tú das jaque con el alfil: eso las obliga a reaccionar.',
          hacer: [{ flecha: ['f8', 'b4'] }],
        },
        {
          san: 'Bd2 dxe3',
          di: 'Las blancas tapan con el alfil. Tú capturas ...dxe3 y abres un camino hacia f2, el punto flojo junto al rey.',
          hacer: [{ flecha: ['e3', 'f2'] }],
          variantes: [
            {
              nombre: 'Cómo evitarla: 6.fxe3',
              san: 'fxe3 Qh4+ g3 Qe4 Nf3',
              di: 'Las blancas recapturan con el peón de f. Tú das jaque con ...Qh4+, pero la partida sigue pareja y no hay trampa.',
            },
          ],
        },
        {
          san: 'Bxb4 exf2+',
          di: 'Las blancas se comen tu alfil: ¡error! Tu peón captura en f2 con jaque, camino de la última fila.',
          hacer: [{ marcar: ['f2'], tipo: 'objetivo' }],
        },
        {
          san: 'Ke2',
          di: 'El rey huye a e2. Tu peón captura en g1 y corona de CABALLO (fxg1=N+): da jaque y las negras ganan. Con dama, Qxd8+ lo arruinaría. Esa jugada solo se cuenta: aquí no se puede jugar.',
          hacer: [{ flecha: ['f2', 'g1'] }, { marcar: ['g1'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x08-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rn1qkbnr/pp3ppp/4P3/1bp5/4p3/8/PPP2PPP/RNBQK1NR w KQkq - 0 6',
        objetivo: 'captura', destino: 'f7', solucion: ['e6f7'],
        enunciado: 'Al espejo: tú llevas las blancas. ¡Aprovecha la trampa! Come en f7 con jaque.',
        explicacion: 'exf7+ da jaque y deja un peón a un paso de coronar (en la trampa, de caballo).',
        pistas: { 'no-cumple-objetivo': 'Tu peón de e6 captura en diagonal el peón de f7.' },
      },
    },
    {
      tipo: 'linea',
      id: 'x08-englund',
      titulo: 'Englund: mate en c1',
      cabecera: 'Gambito Englund (1.d4 e5) · trampa de las negras · con negras · desarrollo rápido',
      lado: 'b',
      intro: 'El Gambito Englund regala un peón desde la primera jugada: 1.d4 e5. No es del Gambito de Dama, pero también castiga a quien sigue sin cuidado: una dama que come b2 y un mate en c1. Llevas las negras.',
      pasos: [
        {
          san: 'd4 e5',
          di: 'Las negras ofrecen un peón de entrada con ...e5. Es el Gambito Englund: arriesgado, pero lleno de trampas.',
          hacer: [{ marcar: ['e5'], tipo: 'zona' }],
        },
        {
          san: 'dxe5 Nc6',
          di: 'Las blancas aceptan el regalo. Tu caballo ataca el peón de e5 y prepara la salida de la dama.',
          hacer: [{ flecha: ['c6', 'e5'] }],
        },
        {
          san: 'Nf3 Qe7',
          di: 'Las blancas defienden e5 con el caballo. Tu dama sale a e7, desde donde apunta a e5 y a la diagonal de b4.',
          hacer: [{ flecha: ['e7', 'b4'] }],
        },
        {
          san: 'Bf4 Qb4+',
          di: 'El alfil blanco defiende e5 otra vez. Tu dama da jaque desde b4 y mira el peón de b2.',
          hacer: [{ marcar: ['b2'], tipo: 'objetivo' }],
        },
        {
          san: 'Bd2 Qxb2',
          di: 'Las blancas tapan el jaque y atacan tu dama, pero tú te comes b2: ahora tu dama también amenaza la torre de a1.',
          hacer: [{ flecha: ['b2', 'a1'] }],
          variantes: [
            {
              nombre: 'Cómo evitarla: 6.Nc3',
              san: 'Nc3 Bb4 Rb1 Qa3 Nd5',
              di: 'Las blancas deben sacar el caballo a c3. Con eso quedan mejor (Stockfish: +2,2) y tu gambito no funciona. La trampa solo sirve si el rival se equivoca.',
            },
          ],
        },
        {
          san: 'Bc3 Bb4',
          di: 'Bc3 parece natural, pero ...Bb4 clava ese alfil contra el rey: no puede salirse de la diagonal y tu dama presiona a1 y c3.',
          hacer: [{ marcar: ['c3'], tipo: 'x' }, { flecha: ['b4', 'e1'] }],
        },
        {
          san: 'Qd2 Bxc3',
          di: 'Qd2 defiende el alfil. Pero ...Bxc3 se lo come y clava a la dama blanca contra su propio rey.',
          hacer: [{ marcar: ['d2'], tipo: 'x' }],
        },
        {
          san: 'Qxc3 Qc1#',
          di: 'Qxc3 recaptura el alfil, pero ...Qc1#: mate en la primera fila. El rey no tiene casillas y nadie puede capturar tu dama.',
          hacer: [{ marcar: ['c1'], tipo: 'sol' }],
        },
      ],
      final: 'mate',
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x08-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rn2kb1r/pQp1pppp/2q2n2/8/4p3/2N5/PPPP1PPP/R1B1K1NR w KQkq - 0 8',
        objetivo: 'mate1', solucion: ['b7c8'],
        enunciado: 'Al espejo: tú llevas las blancas. ¡Aprovecha la trampa y da mate con la dama!',
        explicacion: 'Qc8#: el rey rival no tiene casillas libres y nadie puede capturar la dama.',
        pistas: { 'no-cumple-objetivo': 'Tu dama de b7 da un paso en diagonal hacia la fila del rey rival.' },
      },
    },
    {
      tipo: 'linea',
      id: 'x08-aceptado',
      titulo: 'Gambito Aceptado: dama contra torre',
      cabecera: 'Gambito de Dama Aceptado · trampa de las blancas · con blancas · peones centrales',
      lado: 'w',
      intro: 'En el Gambito de Dama Aceptado, si las negras quieren guardar su peón extra con ...b5, un golpe de dama gana una pieza. Llevas las blancas: deja que se agranden y ataca la torre.',
      pasos: [
        {
          san: 'd4 d5 c4 dxc4',
          di: 'Las negras aceptan el peón de gambito. No tengas miedo: lo recuperarás sin problemas.',
          hacer: [{ marcar: ['c4'], tipo: 'zona' }],
          variantes: [
            {
              nombre: 'Otra trampa: 3.Nf3 c5 4.e3',
              san: 'Nf3 c5 e3 cxd4 Bxc4 dxe3 Bxf7+ Kxf7 Qxd8',
              di: 'Si las negras toman con ...cxd4 y luego ...dxe3?, Bxf7+ y Qxd8 ganan la dama: la columna d queda abierta sin que nadie la proteja.',
            },
          ],
        },
        {
          san: 'e3 b5',
          di: 'Tú preparas Bxc4. Las negras quieren proteger el peón con ...b5: una jugada ambiciosa que deja muchas casillas débiles.',
          hacer: [{ marcar: ['b5'], tipo: 'x' }],
        },
        {
          san: 'a4',
          di: 'Atacas el peón de b5 con a4. Las negras necesitan sostenerlo. Ahora tienen la defensa buena y la que cae en la trampa.',
          hacer: [{ flecha: ['a4', 'b5'] }],
          variantes: [
            {
              nombre: 'Cómo evitarla: 4…bxa4',
              san: 'bxa4 Qxa4+ Bd7 Qxc4 e6',
              di: 'Las negras deben comer en a4. Después de Qxa4+ y Qxc4 las blancas recuperan el peón y quedan algo mejor, pero no hay trampa.',
            },
          ],
        },
        {
          san: 'c6 axb5',
          di: 'Si defienden con ...c6, cambias en b5. Ahora el peón de c6 es lo único que tapa la diagonal que llega a la torre de a8.',
          hacer: [{ marcar: ['c6'], tipo: 'zona' }],
        },
        {
          san: 'cxb5 Qf3',
          di: 'Si recapturan con el peón de c, la diagonal queda libre. Qf3 ataca la torre de a8, que nadie protege: las negras deben taparla.',
          hacer: [{ flecha: ['f3', 'a8'] }, { marcar: ['a8'], tipo: 'objetivo' }],
        },
        {
          san: 'Bb7 Qxb7',
          di: 'El alfil tapa el ataque, pero nada lo protege: Qxb7 se lo lleva y vuelve a mirar la torre. Ganaste una pieza y sigues atacando.',
          hacer: [{ marcar: ['b7'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x08-e4', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rnbqkbnr/p3pppp/8/1p6/2pP4/4P3/1P3PPP/RNBQKBNR w KQkq - 0 6',
        objetivo: 'llega', pieza: 'd1', destino: 'f3', solucion: ['d1f3'],
        enunciado: '¡Aprovecha la trampa! La diagonal está libre: ataca con tu dama la torre de a8.',
        explicacion: 'Qf3 ataca la torre de a8. Si ...Bb7 la tapa, Qxb7 gana el alfil.',
        pistas: {
          'pieza-no-corresponde': 'Mueve tu dama.',
          'no-cumple-objetivo': 'La dama baja dos casillas en diagonal hasta f3.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: '¿Caes o no caes?',
      ejercicios: [
        {
          id: 'x08-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1bqkb1r/pppn1ppp/5n2/3p2B1/3P4/2N5/PP2PPPP/R2QKBNR w KQkq - 0 6',
          objetivo: 'llega', pieza: 'e2', destino: 'e3', solucion: ['e2e3'],
          enunciado: '¿Caes? Tu caballo puede comer en d5, pero es la Trampa del Elefante. Juega el peón de e.',
          explicacion: 'e3 desarrolla tu alfil de rey y todo queda seguro. Nxd5? te cuesta una pieza.',
          pistas: {
            'pieza-no-corresponde': 'Usa el peón de la columna e, junto a tu rey.',
            'no-cumple-objetivo': 'El peón de e2 avanza una casilla.',
          },
        },
        {
          id: 'x08-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: 'rnbqk1nr/ppp2ppp/8/4P3/1bP5/4p3/PP1B1PPP/RN1QKBNR w KQkq - 0 6',
          objetivo: 'llega', pieza: 'f2', destino: 'e3', solucion: ['f2e3'],
          enunciado: '¿Caes? Tu alfil puede comer en b4, pero es la Trampa de Lasker. Recaptura con el peón de f.',
          explicacion: 'fxe3 deja la partida pareja. Bxb4? permite exf2+ y un peón que corona de caballo.',
          pistas: {
            'pieza-no-corresponde': 'Usa el peón que está junto a tu rey, en f2.',
            'no-cumple-objetivo': 'El peón de f2 captura en diagonal el peón de e3.',
          },
        },
        {
          id: 'x08-e7', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1b1kbnr/pppp1ppp/2n5/4P3/8/5N2/PqPBPPPP/RN1QKB1R w KQkq - 0 6',
          objetivo: 'llega', pieza: 'b1', destino: 'c3', solucion: ['b1c3'],
          enunciado: '¿Caes? Bc3 parece natural, pero ...Bb4 la clava. Defiéndete con un caballo.',
          explicacion: 'Nc3 deja mejor a las blancas. Bc3? pierde: ...Bb4 clava el alfil y puede acabar en ...Qc1#.',
          pistas: {
            'pieza-no-corresponde': 'El caballo que aún está en b1.',
            'no-cumple-objetivo': 'El caballo de b1 sale a c3, delante de tus peones.',
          },
        },
        {
          id: 'x08-e8', tipo: 'mueve', modo: 'ajedrez',
          fen: 'rnbqkbnr/pp2pppp/8/8/2B5/4pN2/PP3PPP/RNBQK2R w KQkq - 0 6',
          objetivo: 'captura', destino: 'f7', solucion: ['c4f7'],
          enunciado: 'Las negras comieron en e3 y descuidaron su dama. Come en f7 con jaque.',
          explicacion: 'Bxf7+ y, tras Kxf7, Qxd8: la columna d está abierta y la dama negra queda sin protección.',
          pistas: { 'no-cumple-objetivo': 'Tu alfil de c4 captura el peón que defiende al rey negro.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Conoces cuatro trampas del Gambito de Dama! No comas en d5, no comas en b4 y deja que ...b5 se pase de ambicioso.' },
  ],
};
