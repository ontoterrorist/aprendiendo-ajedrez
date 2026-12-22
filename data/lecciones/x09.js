// Trampas 9: Trampas de Londres y Colle. Cuatro trampas: Londres …Qb6 (la ponen las blancas: Nc3 y Nxd5 contra ...Qxb2), regalo griego del Colle (Bxh7+, blancas),
// la trampa de mate en c1 contra Bxb8 (la ponen las negras, con sacrificio de torre en b4) y la clavada en c6 del ataque con e3, Bd3 y c3
// (la ponen las blancas: Qb3, Qa4 y Bb5 contra ...b6; la jugada f3 no es típica del Colle, así que se llama "tipo Colle"). No se incluye una trampa del Ataque Stonewall: ninguna de las que
// aparece en los PGN de Eric se pudo confirmar con Stockfish.
// Fuentes PGN (cursos de Eric): árbol de trampas "traps" (Mega Training Pack/Tactics/Traps: …Qb6 y Nb5; 3.Bxb8 Rxb8 4.dxc5 con …Qc1),
// "Romero & De Prado - The Agile London System" (3…Qb6 4.Nc3 e6 5.Nb5), "Cyrus Lakdawala - The Colle: Move by Move" y cursos de apertura del Colle (línea 5.c3 Nc6 6.Nbd2 Bd6 7.O-O O-O 8.dxc5 Bxc5 9.e4 Qc7 10.Qe2 Re8 11.e5 Nd7 12.Nb3 Bf8 13.Bxh7),
// "700 Opening Traps by Bill Wall" (1.d4 d5 2.e3 Nf6 3.Bd3 Bg4 4.f3 Bh5 5.c3 Nc6 6.Qb3 b6 7.Qa4 Qd7 8.Bb5; el resto de la línea, desde 8…Qf5, lo respalda solo Stockfish).
// Comprobado con Stockfish (prof. 18): 5.Nc3 Qxb2 6.Nxd5 (+6,0) y 5…Qa5 deja +1,4 a las blancas; Colle 13.Bxh7+ Kxh7 14.Ng5+ (+2,7 a +3,5) y 12…Bb6 deja ≈+1,0;
// 8.c3 Rxb4 9.cxb4 Qc1+ (mate en 3) y 9.Qd1 deja a las negras mejor (−2,5). El Colle no gana material por fuerza: la ventaja es un ataque muy fuerte.
// Trampa nueva (prof. 18): 6…b6? 7.Qa4 deja ≈+4,6 (la mejor defensa negra es 7…Qd6); 7…Qd7 8.Bb5 deja ≈+8,3 y tras 8…Qf5 9.Bxc6+ Kd8 las blancas ganan un caballo (≈+8,0);
// 6…Rb8 (≈−0,2) o 6…Qc8 (≈+0,3) defienden b7 sin perder nada: esas defensas las respalda solo Stockfish.
// La defensa 5…Qa5 y las jugadas 12…Bb6 y 9.Qd1 las respalda solo Stockfish. Las explicaciones de Capi son originales (CC BY 4.0).
// Los ejercicios "al espejo" (colores cambiados) lo dicen en su enunciado.

const TRAS_7_COLLE = 'r1bq1rk1/pp3ppp/2nbpn2/2pp4/3P4/2PBPN2/PP1N1PPP/R1BQ1RK1 w - - 5 8';

export default {
  id: 'x09',
  numero: 9,
  titulo: 'Trampas de Londres y Colle',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Trampas de Londres y Colle',
      texto: 'Las aperturas tranquilas también tienen dientes. Mira cómo se muerde en el Londres y en el Colle.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'x09-londres-qb6',
      titulo: 'Londres: la dama en b2',
      cabecera: 'Sistema Londres · trampa de las blancas · con blancas · desarrollo sólido',
      lado: 'w',
      intro: 'En el Londres, las negras suelen mandar la dama a b6 para atacar b2. Si se come ese peón, tu caballo salta a d5 y la dama queda lejos de casa, perdida. Llevas las blancas: ofrece b2 y espera.',
      pasos: [
        {
          san: 'd4 d5 Nf3 c5',
          di: 'Las negras responden con ...d5 y ...c5 para pelear por el centro. Tú sacas el caballo a f3 sin apuros.',
        },
        {
          san: 'Bf4 Nc6',
          di: 'Tu alfil sale a f4, antes de cerrar con e3: es la idea del Sistema Londres. Las negras sacan el caballo a c6.',
          hacer: [{ flecha: ['c1', 'f4'] }],
        },
        {
          san: 'e3 Qb6',
          di: 'Con e3 cierras la puerta del alfil. La dama negra sale a b6: ataca el peón de b2 y parece que ganará algo.',
          hacer: [{ marcar: ['b2'], tipo: 'objetivo' }],
        },
        {
          san: 'Nc3',
          di: 'No defiendes b2: sacas el caballo a c3, que ataca d5. Es el cebo. Si la dama come, quedará lejos de casa.',
          hacer: [{ marcar: ['b2'], tipo: 'objetivo' }, { flecha: ['c3', 'd5'] }],
          variantes: [
            {
              nombre: '¿Y si no cae? 5…Qa5',
              san: 'Qa5 dxc5 Nf6 Bb5',
              di: 'Si la dama se retira a a5, las blancas siguen con dxc5 y tienen una pequeña ventaja. No es una jugada ganadora: solo funciona si el rival muerde.',
            },
          ],
        },
        {
          san: 'Qxb2 Nxd5',
          di: 'La dama come b2. Tú tomas el peón de d5 con el caballo: ahora amenazas Rb1 contra la dama y Nc7+, un jaque doble contra rey y torre.',
          hacer: [{ flecha: ['d5', 'c7'] }, { marcar: ['b2'], tipo: 'x' }],
        },
        {
          san: 'cxd4 Rb1',
          di: 'Las negras comen en d4 y tú atacas la dama con la torre, que se libera porque tu caballo ya salió de b1.',
          hacer: [{ flecha: ['a1', 'b1'] }],
        },
        {
          san: 'Qxa2 Nc7+',
          di: 'La dama come a2, pero ahora Nc7+ da jaque al rey y ataca a la vez la torre de a8: un tenedor, o sea, un ataque doble.',
          hacer: [{ flecha: ['c7', 'a8'] }, { marcar: ['a8'], tipo: 'objetivo' }],
        },
        {
          san: 'Kd8 Nxa8',
          di: 'El rey se aparta y tu caballo se come la torre. Ganaste una torre y dejaste a la dama negra atrapada lejos de su rey.',
          hacer: [{ marcar: ['a8'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x09-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1b1kbnr/pp2pppp/2n5/2pp4/3P1B2/2N1PN2/PqP2PPP/R2QKB1R w KQkq - 0 6',
        objetivo: 'captura', destino: 'd5', solucion: ['c3d5'],
        enunciado: '¡Aprovecha la trampa! La dama negra comió b2: salta con el caballo y come en d5.',
        explicacion: 'Nxd5 amenaza Rb1 y Nc7+. La dama negra queda en graves problemas.',
        pistas: { 'no-cumple-objetivo': 'Tu caballo de c3 captura el peón central de las negras, en d5.' },
      },
    },
    {
      tipo: 'linea',
      id: 'x09-colle-regalo',
      titulo: 'Colle: el regalo griego',
      cabecera: 'Sistema Colle · trampa de las blancas · con blancas · peones centrales',
      lado: 'w',
      fen: TRAS_7_COLLE,
      intro: 'Partimos del Colle tras 1.d4 d5 2.Nf3 Nf6 3.e3 e6 4.Bd3 c5 5.c3 Nc6 6.Nbd2 Bd6 7.O-O O-O. Si las negras sacan el caballo de f6 y se descuidan, el alfil se sacrifica en h7. Llevas las blancas.',
      pasos: [
        {
          san: 'dxc5 Bxc5',
          di: 'Cambias el peón de d4 por el de c5 y el alfil negro recoge el suyo. Así abres el camino para el avance e4.',
        },
        {
          san: 'e4 Qc7',
          di: 'e4 es el gran momento del Colle: ahora tus piezas tienen mucho espacio. Las negras ponen la dama en c7.',
          hacer: [{ marcar: ['e4'], tipo: 'sol' }],
        },
        {
          san: 'Qe2 Re8',
          di: 'La dama sale a e2 para apoyar el siguiente avance. La torre negra se coloca en e8, justo delante del peón de e5.',
        },
        {
          san: 'e5 Nd7',
          di: 'e5 ataca el caballo de f6, que debe irse. Pero si va a d7, deja de proteger a su propio rey: el punto h7 queda sin ayuda de caballos.',
          hacer: [{ flecha: ['e5', 'f6'] }, { flecha: ['d3', 'h7'] }],
        },
        {
          san: 'Nb3',
          di: 'Tu caballo ataca el alfil de c5. Ahora las negras deben elegir: la jugada que cae en la trampa y la que no.',
          hacer: [{ flecha: ['b3', 'c5'] }],
          variantes: [
            {
              nombre: '¿Y si no cae? 12…Bb6',
              san: 'Bb6 Bf4 Nf8 Nbd4',
              di: 'Con ...Bb6 el alfil se pone a salvo y mantiene su juego. Las blancas quedan algo mejor, pero no hay regalo griego.',
            },
          ],
        },
        {
          san: 'Bf8 Bxh7+',
          di: 'Retroceder a f8 parece prudente, pero deja el rey sin ayuda. Ahora sí: el alfil se sacrifica en h7 con jaque.',
          hacer: [{ marcar: ['f8'], tipo: 'x' }, { marcar: ['h7'], tipo: 'objetivo' }],
        },
        {
          san: 'Kxh7 Ng5+',
          di: 'El rey debe comer. Entonces Ng5+: el caballo da jaque y tu dama podrá unirse al ataque con Qh5 o Qd3. El rey negro queda expuesto.',
          hacer: [{ flecha: ['f3', 'g5'] }],
        },
        {
          san: 'Kg6',
          di: 'El rey intenta huir a g6, pero está en medio del tablero. Stockfish da una ventaja grande para las blancas (cerca de tres peones), aunque aún hay que jugar bien.',
          hacer: [{ marcar: ['g6'], tipo: 'x' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x09-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1b1rbk1/ppqn1ppp/2n1p3/3pP3/8/1NPB1N2/PP2QPPP/R1B2RK1 w - - 3 13',
        objetivo: 'captura', destino: 'h7', solucion: ['d3h7'],
        enunciado: '¡Aprovecha la trampa! Ningún caballo negro vigila h7: haz el regalo griego.',
        explicacion: 'Bxh7+ Kxh7 y luego Ng5+: el rey negro queda expuesto al ataque.',
        pistas: { 'no-cumple-objetivo': 'Tu alfil de d3 captura el peón que está delante del rey negro, en h7.' },
      },
    },
    {
      tipo: 'linea',
      id: 'x09-londres-qc1',
      titulo: 'Londres: ¡Bxb8 sale caro!',
      cabecera: 'Sistema Londres · trampa de las negras · con negras · columnas abiertas',
      lado: 'b',
      intro: 'Si las blancas del Londres se llevan el caballo de b8 con el alfil, el juego se abre. Con un sacrificio de torre en b4, tu dama baja a c1 con jaque y termina en mate. Llevas las negras.',
      pasos: [
        {
          san: 'd4 d5 Bf4 c5',
          di: 'Londres: el alfil sale a f4 antes de e3. Tú contraatacas el centro con ...c5.',
        },
        {
          san: 'Bxb8 Rxb8',
          di: 'El alfil blanco se come tu caballo de b8. Tú recapturas con la torre: cambiaste caballo por alfil, nada grave.',
          hacer: [{ marcar: ['b8'], tipo: 'zona' }],
        },
        {
          san: 'dxc5 e6',
          di: 'Las blancas toman un peón. Tú abres la diagonal de tu alfil con ...e6. La torre de b8 ya mira hacia b2.',
        },
        {
          san: 'Qd4 Qc7',
          di: 'La dama blanca sale a d4 para proteger su peón extra. Tu dama sale a c7, donde ayudará en la columna c.',
        },
        {
          san: 'b4 b6',
          di: 'Con b4 las blancas defienden c5. Tú atacas ese peón con ...b6, y se abre la columna b.',
        },
        {
          san: 'cxb6 Rxb6',
          di: 'Las blancas cambian en b6 y tú recapturas con la torre, que ahora ataca el peón de b4.',
          hacer: [{ flecha: ['b6', 'b4'] }],
        },
        {
          san: 'c3 Rxb4',
          di: 'Las blancas protegen b4 con c3, pero sueltan la columna c. Tú juegas ...Rxb4: ¡entregas una torre! Si la comen con el peón de c3, tu dama tendrá el camino libre.',
          hacer: [{ marcar: ['b4'], tipo: 'sol' }, { marcar: ['c3'], tipo: 'objetivo' }],
          variantes: [
            {
              nombre: 'Cómo evitarla: 9.Qd1',
              san: 'Qd1 Rb6 e3 Nf6',
              di: 'Las blancas deben rechazar la torre con Qd1 y quedan peor, pero sin mate. La trampa solo gana si ellas comen en b4.',
            },
          ],
        },
        {
          san: 'cxb4 Qc1+',
          di: 'Si comen la torre con el peón, tu dama baja a la primera fila con jaque: la columna c estaba libre.',
          hacer: [{ flecha: ['c7', 'c1'] }],
        },
        {
          san: 'Qd1 Bxb4+',
          di: 'La dama blanca tapa en d1. Tu alfil da jaque desde b4, con la dama blanca ya clavada contra su rey por tu dama de c1.',
          hacer: [{ flecha: ['f8', 'b4'] }, { marcar: ['d1'], tipo: 'x' }],
        },
        {
          san: 'Nd2 Bxd2#',
          di: 'El caballo tapa en d2, pero ...Bxd2# es mate: la dama blanca está clavada y no puede capturar, y el rey no tiene casillas libres.',
          hacer: [{ marcar: ['d2'], tipo: 'sol' }],
        },
      ],
      final: 'mate',
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x09-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rn2kbnr/p3pppp/8/1p1q4/3P4/4P3/P1Q2PPP/2B1KBNR w Kkq - 0 9',
        objetivo: 'llega', pieza: 'c2', destino: 'c8', solucion: ['c2c8'],
        enunciado: 'Al espejo: tú llevas las blancas. La columna c está libre: baja con la dama y da jaque.',
        explicacion: 'Qc8+ da jaque y abre un mate rápido: tu alfil de f1 terminará la tarea.',
        pistas: {
          'pieza-no-corresponde': 'Mueve tu dama, que está en c2.',
          'no-cumple-objetivo': 'La dama recorre toda la columna c hasta la última fila.',
        },
      },
    },
    {
      tipo: 'linea',
      id: 'x09-colle-clavada',
      titulo: 'Tipo Colle: clavada en c6',
      cabecera: 'Ataque tipo Colle (e3, Bd3, c3) · trampa de las blancas · con blancas · peones centrales',
      lado: 'w',
      intro: 'Contra el alfil de g4 puedes jugar con e3, Bd3 y c3, como en el Colle. Si las negras defienden b7 con ...b6, tu dama sube a a4 y clava el caballo de c6. Llevas las blancas.',
      pasos: [
        {
          san: 'd4 d5 e3 Nf6',
          di: 'Peón de dama contra peón de dama. Con e3 abres paso a tu alfil de casillas blancas, como en el Colle: juego paciente y sin prisa.',
        },
        {
          san: 'Bd3 Bg4',
          di: 'Tu alfil sale a d3, apuntando al flanco del rey. Las negras sacan su alfil de casillas blancas fuera de la cadena de peones, a g4.',
          hacer: [{ flecha: ['f1', 'd3'] }],
        },
        {
          san: 'f3 Bh5',
          di: 'f3 pregunta al alfil qué quiere hacer en g4, y él se retira a h5. Ojo: ese alfil ya no vigila b7, que quedó sin defensa.',
          hacer: [{ marcar: ['b7'], tipo: 'objetivo' }],
        },
        {
          san: 'c3 Nc6',
          di: 'c3 refuerza tu centro. El caballo negro sale a c6, justo donde vas a clavarlo en un momento.',
          hacer: [{ marcar: ['c6'], tipo: 'objetivo' }],
        },
        {
          san: 'Qb3',
          di: 'Tu dama sale a b3 y ataca el peón de b7. Las negras deben defenderlo. La jugada más natural es ...b6, y ahí cae la trampa.',
          hacer: [{ flecha: ['b3', 'b7'] }],
          variantes: [
            {
              nombre: '¿Y si no cae? 6…Rb8',
              san: 'Rb8 Bb5 e6 Ne2',
              di: 'Con ...Rb8 la torre defiende b7 sin debilitar nada. La clavada de Bb5 no hace daño y la partida queda pareja.',
            },
          ],
        },
        {
          san: 'b6 Qa4',
          di: 'Defender con ...b6 parece natural, pero tu dama sube a a4: clava el caballo de c6 contra el rey, que está en e8.',
          hacer: [{ flecha: ['a4', 'e8'] }, { marcar: ['c6'], tipo: 'objetivo' }],
        },
        {
          san: 'Qd7 Bb5',
          di: 'La dama negra se pone en d7 para romper la clavada. Entonces Bb5: el caballo de c6 tiene dos atacantes y un solo defensor.',
          hacer: [{ flecha: ['d3', 'b5'] }, { marcar: ['c6'], tipo: 'x' }],
        },
        {
          san: 'Qf5 Bxc6+',
          di: 'Si la dama se va, Bxc6+ gana el caballo con jaque. Si se queda en d7, Bxc6 y, tras Qxc6, Qxc6+ se lleva la dama.',
          hacer: [{ marcar: ['c6'], tipo: 'sol' }],
        },
        {
          san: 'Kd8',
          di: 'El rey se aparta y las blancas ya tienen un caballo de ventaja. Stockfish da cerca de ocho peones a tu favor. ¡Trampa conseguida!',
          hacer: [{ marcar: ['d8'], tipo: 'x' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'x09-e8', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r3kb1r/p1pqpppp/1pn2n2/3p3b/Q2P4/2PBPP2/PP4PP/RNB1K1NR w KQkq - 2 8',
        objetivo: 'llega', pieza: 'd3', destino: 'b5', solucion: ['d3b5'],
        enunciado: '¡Aprovecha la trampa! Las negras rompieron la clavada con la dama. Ataca c6 con tu alfil.',
        explicacion: 'Bb5 amenaza Bxc6: el caballo tiene dos atacantes y solo un defensor.',
        pistas: {
          'pieza-no-corresponde': 'Mueve tu alfil, el que está en d3.',
          'no-cumple-objetivo': 'El alfil sube por la diagonal hasta b5, frente al caballo de c6.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: '¿Caes o no caes?',
      ejercicios: [
        {
          id: 'x09-e4', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r2qkb1r/ppp2ppp/2n1pn2/3p1b2/2PP4/1QN5/PP2PPPP/R1B1KBNR w KQkq - 2 5',
          objetivo: 'llega', pieza: 'b3', destino: 'a4', solucion: ['b3a4'],
          enunciado: 'Al espejo: llevas las blancas. Comer b7 con la dama cae en la trampa. Retírala a a4.',
          explicacion: 'Qa4 es la jugada segura. Con Qxb7?, ...Nxd4 deja a tu dama en peligro y pierdes material.',
          pistas: {
            'pieza-no-corresponde': 'Mueve tu dama, que está en b3.',
            'no-cumple-objetivo': 'La dama retrocede por la diagonal hasta a4.',
          },
        },
        {
          id: 'x09-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1b2rk1/pp2qppp/1npb1n2/8/2BPp3/2N1P3/PPQN1PPP/R1B1R1K1 w - - 2 12',
          objetivo: 'llega', pieza: 'c4', destino: 'b3', solucion: ['c4b3'],
          enunciado: 'Al espejo: llevas las blancas. Tu alfil está atacado. Retíralo sin dejar a tu rey sin ayuda.',
          explicacion: 'Bb3 salva el alfil y no abre el regalo griego. Retroceder a f1 deja el rey desprotegido.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el alfil de la casilla c4.',
            'no-cumple-objetivo': 'El alfil retrocede una casilla por la diagonal larga, a b3.',
          },
        },
        {
          id: 'x09-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: '2b1kbnr/p1q2ppp/4p3/3p4/1r1Q4/2P5/P3PPPP/RN2KBNR w KQk - 0 9',
          objetivo: 'llega', pieza: 'd4', destino: 'd1', solucion: ['d4d1'],
          enunciado: '¿Caes? Una torre rival se ofrece en b4. No la comas con el peón: retira la dama.',
          explicacion: 'Qd1 evita la combinación. Con cxb4?, ...Qc1+ lleva a mate en pocas jugadas.',
          pistas: {
            'pieza-no-corresponde': 'Mueve tu dama, que está en el centro.',
            'no-cumple-objetivo': 'La dama baja por la columna d hasta d1.',
          },
        },
        {
          id: 'x09-e7', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1b1kbnr/pp2pppp/2n5/3N4/3p1B2/4PN2/q1P2PPP/1R1QKB1R w Kkq - 0 8',
          objetivo: 'llega', pieza: 'd5', destino: 'c7', solucion: ['d5c7'],
          enunciado: 'El rival cayó: su dama comió b2 y a2. ¡Muerde tú! Da jaque y ataca la torre de a8.',
          explicacion: 'Nc7+ es un tenedor: jaque al rey y ataque a la torre. Ganas una torre.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el caballo que está en d5.',
            'no-cumple-objetivo': 'El caballo salta a c7, dando jaque al rey en e8.',
          },
        },
        {
          id: 'x09-e9', tipo: 'mueve', modo: 'ajedrez',
          fen: 'rnb1k1nr/pp4pp/1qpbpp2/3p4/3P3B/2N2N2/PPP1PPPP/R2QKB1R w KQkq - 2 6',
          objetivo: 'llega', pieza: 'a1', destino: 'b1', solucion: ['a1b1'],
          enunciado: '¿Caes? Al espejo: blancas. Tu b2 está atacado. No juegues b3 (te clavan): defiéndelo con la torre.',
          explicacion: 'Rb1 defiende b2 sin debilitar nada. Con b3?, la dama rival te clava el caballo de c3.',
          pistas: {
            'pieza-no-corresponde': 'Mueve la torre de a1.',
            'no-cumple-objetivo': 'La torre da un paso al lado, a b1, y protege b2.',
          },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Conoces cuatro trampas de Londres y Colle! Ofrece b2, haz el regalo griego, clava en c6 y no comas en b4 con el peón.' },
  ],
};
