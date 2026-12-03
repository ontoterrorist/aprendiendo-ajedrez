// Apertura intermedia 12: Pirc y Alekhine (negras, contra 1.e4). El niño lleva las negras (lado 'b'). Tres líneas, todas con un estilo sólido:
// Línea 1, Pirc Clásico: 1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.Nf3 Bg7 5.Be2 O-O 6.O-O c6 7.a4 Nbd7 8.a5 Qc7 9.h3 e5 10.dxe5 dxe5 11.Be3 Re8. Estilo: fianchetto.
// Línea 2, Pirc contra el Ataque Austriaco: 1.e4 d6 2.d4 Nf6 3.Nc3 g6 4.f4 Bg7 5.Nf3 O-O 6.Bd3 Nc6 7.e5 dxe5 8.fxe5 Nh5 9.Be3 Bg4 10.Be2 f6 11.exf6 exf6 12.O-O Re8. Estilo: fianchetto.
// Línea 3, Alekhine, variante moderna: 1.e4 Nf6 2.e5 Nd5 3.d4 d6 4.Nf3 Bg4 5.Be2 e6 6.O-O Be7 7.h3 Bh5 8.c4 Nb6 9.Nc3 O-O 10.Be3 d5 11.c5 Bxf3 12.Bxf3 Nc4.
// Fuentes PGN de Eric (solo jugadas, los textos son de Capi), consultadas con tools/explorar-apertura.mjs:
//   - Joe Gallagher, "Starting Out: The Pirc" y James Vigus, "The Pirc in Black and White" / "Chess Developments: The Pirc" (6…c6 7.a4 Nbd7 8.a5 Qc7 9.h3 e5 10.dxe5 dxe5 11.Be3 Re8;
//     7.a4 Nbd7 8.Be3 Qc7 9.Nd2 e5 10.dxe5 Nxe5; 7.Bf4 Qc7 8.e5 Nh5 9.Bg5 dxe5; 4.Be3 c6 5.Qd2 b5 6.f3 Nbd7; Austriaco: 6.Bd3 Nc6 7.e5 dxe5 8.fxe5 Nh5 9.Be3 Bg4 10.Be2 f6 11.exf6 exf6 12.O-O Re8;
//     8.fxe5 Nd5 9.Nxd5 Qxd5 10.c3 Be6; 8.dxe5 Nd5 9.Nxd5 Qxd5 10.Qe2 Bg4 11.Be4; 5…c5 6.dxc5 Qa5 7.Qd4 Nc6 8.Bb5; 6…Na6 7.O-O c5 8.d5 Nc7).
//   - Cyrus Lakdawala, "The Alekhine Defence – Move by Move" y Zahar Efimenko, "Complete Repertoire against Alekhine and Scandinavian" (4.Nf3 Bg4 5.Be2 e6 6.O-O Be7 7.h3 Bh5 8.c4 Nb6 9.Nc3 O-O 10.Be3 d5 11.c5 Bxf3 12.Bxf3 Nc4;
//     4.c4 Nb6 5.f4 dxe5 6.fxe5 Nc6 7.Be3 Bf5 8.Nc3 e6; 4.Nf3 dxe5 5.Nxe5 c6 6.Be2; 7.c4 Nb6 8.Nc3 O-O).
// La idea inicial 7.a4 Nbd7 8.Re1 e5 no figura en los PGN (0 líneas); se enseña 8.a5 Qc7 9.h3 e5. El «Ataque de 150» (4.Be3 c6 5.Qd2 b5) va como variante de la línea 1.
// Stockfish (prof. 14): todas las posiciones quedan entre 0,0 y +1,0 para las blancas (la ligera ventaja blanca normal en estas defensas, el Austriaco queda en 0,0),
// sin ninguna jugada que pierda material; por eso los textos hablan de plan y de solidez, nunca de ventajas decisivas.
// Los ejercicios son con las blancas (regla del proyecto): se presentan con los colores volteados (espejo) de la posición real de las negras.

// Posiciones en espejo: el niño mueve con "blancas" lo que en la partida real juegan las negras.
const ESPEJO_ANTES_G6 = 'r1bqkbnr/ppp2ppp/2n5/3pp3/8/3P1N2/PPP1PPPP/RNBQKB1R w KQkq - 2 3'; // Pirc tras 3.Nc3: g6 (aquí g2-g3)
const ESPEJO_ANTES_C6 = 'r1bq1rk1/ppp1bppp/2n2n2/3pp3/8/3P1NP1/PPP1PPBP/RNBQ1RK1 w - - 5 6'; // Pirc tras 6.O-O: c6 (aquí c2-c3)
const ESPEJO_ANTES_ND5 = 'rnbqkbnr/pppp1ppp/8/8/4p3/5N2/PPPPPPPP/RNBQKB1R w KQkq - 0 2'; // Alekhine tras 2.e5: Nd5 (aquí Nf3-d4)
const ESPEJO_ANTES_BG4 = 'rnbqkb1r/ppp2ppp/5n2/3p4/3Np3/3P4/PPP1PPPP/RNBQKB1R w KQkq - 1 4'; // Alekhine tras 4.Nf3: Bg4 (aquí Bc1-g5)

// Posiciones reales para las explicaciones.
const PIRC_TRAS_E5 = 'r1b2rk1/ppqn1pbp/2pp1np1/P3p3/3PP3/2N2N1P/1PP1BPP1/R1BQ1RK1 w - - 0 10'; // tras 9…e5
const ALEKHINE_TRAS_NB6 = 'rn1qk2r/ppp1bppp/1n1pp3/4P2b/2PP4/5N1P/PP2BPP1/RNBQ1RK1 w kq - 1 9'; // tras 8…Nb6

// Los primeros pasos del Pirc son iguales en las dos líneas: se definen una vez (DRY).
const PIRC_E4 = {
  san: 'e4 d6',
  di: 'Las blancas ocupan el centro con e4. Tú no copias: juegas d6 y esperas. Dejas que ellas construyan el centro para atacarlo después.',
  hacer: [{ marcar: ['d6'], tipo: 'sol' }],
};
const PIRC_D4 = {
  san: 'd4 Nf6',
  di: 'Las blancas arman un centro enorme con e4 y d4. Tú sacas el caballo a f6: ataca el peón de e4 y empieza a poner a prueba ese centro.',
  hacer: [{ flecha: ['f6', 'e4'] }],
};
const PIRC_NC3 = {
  san: 'Nc3 g6',
  di: 'Nc3 defiende e4. Tú juegas g6 y abres la casilla g7 a tu alfil: es el fianchetto, que dejará a tu alfil mirando la diagonal larga.',
  hacer: [{ marcar: ['g7'], tipo: 'zona' }],
};

export default {
  id: 'i12',
  numero: 12,
  titulo: 'Pirc y Alekhine',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Pirc y Alekhine',
      texto: 'Dos formas de recibir a 1.e4 sin copiar a las blancas: con el alfil en g7 en la Pirc, o con el caballo en d5 en la Alekhine. Las dejas avanzar... y luego atacas su centro.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'i12-pirc',
      titulo: 'Pirc Clásica: 4.Nf3',
      cabecera: 'Defensa Pirc, Variante Clásica · Negras · fianchetto',
      lado: 'b',
      intro: 'Tu alfil se esconde en g7 y dejas que las blancas armen un gran centro. Tu plan: preparar c6 y atacarlo con e5. Hay una variante famosa más agresiva (4.Be3). ¡Dale a Siguiente!',
      pasos: [
        PIRC_E4,
        PIRC_D4,
        {
          ...PIRC_NC3,
          variantes: [
            {
              nombre: '¿Y si 4.Be3? (ataque de 150)',
              san: 'Be3 c6 Qd2 b5 f3 Nbd7',
              di: 'Be3 y Qd2 buscan enroque largo y un ataque con h4. Tú juegas c6 y b5: ganas espacio en el flanco de dama y contraatacas rápido.',
            },
          ],
        },
        {
          san: 'Nf3 Bg7',
          di: 'Caballo a f3 y tu alfil se instala en g7, protegido por el peón de g6. Desde allí presiona el centro blanco y vigila la diagonal larga.',
          hacer: [{ flecha: ['g7', 'a1'] }],
        },
        {
          san: 'Be2 O-O',
          di: 'Las blancas desarrollan el alfil de f1 y tú enrocas pronto: el rey queda detrás del fianchetto, seguro, y la torre ya mira al centro.',
          hacer: [{ marcar: ['g8', 'f8'], tipo: 'luz' }],
        },
        {
          san: 'O-O c6',
          di: 'Las blancas enrocan y tú juegas c6: prepara la dama en c7 y el golpe central e5, y quita a las blancas la idea de jugar e5 con tempo.',
          hacer: [{ marcar: ['c6'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '¿Y si 7.Bf4?',
              san: 'Bf4 Qc7 e5 Nh5 Bg5 dxe5',
              di: 'Bf4 presiona d6. Tú Qc7 y, si e5, el caballo sale a h5 y tú capturas dxe5. El juego queda tenso pero tu posición es sólida.',
            },
          ],
        },
        {
          san: 'a4 Nbd7',
          di: 'a4 gana espacio y frena el avance b5. Tú sacas el caballo de b8 a d7: apoya e5 y no estorba a tu alfil de c8.',
          hacer: [{ flecha: ['d7', 'e5'] }],
          variantes: [
            {
              nombre: '¿Y si 8.Be3?',
              san: 'Be3 Qc7 Nd2 e5 dxe5 Nxe5',
              di: 'Be3 apoya d4. Tú sigues tu plan: Qc7 y e5. Tras dxe5 Nxe5 tu caballo queda en el centro y tus piezas están activas.',
            },
          ],
        },
        {
          san: 'a5 Qc7',
          di: 'a5 frena tu avance en el flanco de dama. Tu dama sale a c7 para apoyar el golpe e5 desde la columna c.',
          hacer: [{ marcar: ['c7'], tipo: 'luz' }],
        },
        {
          san: 'h3 e5',
          di: 'h3 quita la casilla g4 a tus piezas. Es el momento: e5, el golpe central. Tu peón ataca d4 y tu caballo de d7 lo apoya.',
          hacer: [{ marcar: ['e5'], tipo: 'sol' }, { flecha: ['e5', 'd4'] }],
        },
        {
          san: 'dxe5 dxe5',
          di: 'Las blancas cambian en e5 y tú recapturas con el peón: tu centro queda firme, tu alfil de g7 sigue protegido y tus piezas se activan.',
          hacer: [{ marcar: ['e5'], tipo: 'sol' }],
        },
        {
          san: 'Be3 Re8',
          di: 'Las blancas desarrollan el alfil y tú pones la torre en e8, apoyando e5. La posición queda pareja y tienes planes claros: Nf8 y Be6.',
          hacer: [{ marcar: ['e8'], tipo: 'luz' }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'i12-austriaco',
      titulo: 'Contra el Ataque Austriaco: 4.f4',
      cabecera: 'Defensa Pirc, Ataque Austriaco · Negras · fianchetto',
      lado: 'b',
      intro: 'Con f4 las blancas arman tres peones en el centro. Se ve peligroso, pero deja huecos. Tu respuesta: enrocar, atacar con Nc6 y romper con dxe5. ¡Dale a Siguiente!',
      pasos: [
        PIRC_E4,
        PIRC_D4,
        PIRC_NC3,
        {
          san: 'f4 Bg7',
          di: 'f4 es el Ataque Austriaco: tres peones centrales, un puño fuerte pero con casillas débiles detrás. Tú instalas el alfil en g7 y esperas el momento.',
          hacer: [{ marcar: ['e4', 'd4', 'f4'], tipo: 'zona' }],
        },
        {
          san: 'Nf3',
          di: 'Las blancas desarrollan el caballo y vigilan e5. Tú sigues con calma: enrocar y esperar el momento de atacar el centro.',
          hacer: [{ flecha: ['f3', 'e5'] }],
          variantes: [
            {
              nombre: '¿Y si 5…c5?',
              san: 'c5 dxc5 Qa5 Qd4 Nc6 Bb5',
              di: 'Un contragolpe inmediato: c5 y Qa5 buscan recuperar el peón. Es más complicado y pide mucha precisión, porque las blancas se adelantan en desarrollo.',
            },
          ],
        },
        {
          san: 'O-O Bd3',
          di: 'Enrocas para poner a salvo el rey. Las blancas colocan el alfil en d3: apoya e4 y prepara el empuje e5.',
          hacer: [{ marcar: ['d3'], tipo: 'zona' }],
          variantes: [
            {
              nombre: '¿Y si 6…Na6?',
              san: 'Na6 O-O c5 d5 Nc7',
              di: 'Una idea más tranquila: el caballo va a c7 y tú juegas c5. Las blancas quedan algo mejor, pero tu posición es firme.',
            },
          ],
        },
        {
          san: 'Nc6 e5',
          di: 'Nc6 presiona d4 desde el flanco. Las blancas empujan e5 para ganar espacio y atacar el caballo de f6.',
          hacer: [{ flecha: ['c6', 'd4'] }, { marcar: ['e5'], tipo: 'zona' }],
        },
        {
          san: 'dxe5 fxe5',
          di: 'Capturas en e5 y las blancas recapturan con el peón de f, atacando el caballo de f6. Ahora hay que mover ese caballo a una casilla activa.',
          hacer: [{ marcar: ['e5'], tipo: 'x' }],
          variantes: [
            {
              nombre: '¿Y si 8…Nd5?',
              san: 'Nd5 Nxd5 Qxd5 c3 Be6',
              di: 'Otra opción: el caballo salta al centro y se cambia por el de c3. Las blancas conservan algo más de espacio, pero tu juego es sano.',
            },
          ],
        },
        {
          san: 'Nh5 Be3',
          di: 'El caballo sale del ataque del peón y se va a h5, desde donde vigila f4 y g3. Las blancas desarrollan el alfil a e3.',
          hacer: [{ flecha: ['h5', 'f4'] }],
        },
        {
          san: 'Bg4 Be2',
          di: 'Con Bg4 presionas el caballo de f3, que sostiene el centro blanco. Las blancas retiran el alfil a e2 para desclavarlo.',
          hacer: [{ flecha: ['g4', 'f3'] }],
        },
        {
          san: 'f6 exf6',
          di: 'f6 es el golpe: ataca el peón de e5 y deshace la cadena blanca. Las blancas capturan en f6 y el centro se abre para tus piezas.',
          hacer: [{ marcar: ['f6'], tipo: 'sol' }],
        },
        {
          san: 'exf6 O-O',
          di: 'Recapturas con el peón de e y las blancas enrocan. Los peones del centro han desaparecido, y tus piezas quedan activas y bien colocadas.',
          hacer: [{ marcar: ['f6'], tipo: 'sol' }],
        },
        {
          san: 'Re8',
          di: 'Tu torre ocupa la columna e. La partida está equilibrada: tienes piezas activas y ningún peligro para tu rey. El Ataque Austriaco no asusta si sabes responder.',
          hacer: [{ marcar: ['e8'], tipo: 'luz' }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'i12-alekhine',
      titulo: 'Alekhine moderna: 4.Nf3',
      cabecera: 'Defensa Alekhine, Variante Moderna · Negras',
      lado: 'b',
      intro: 'Con el caballo en d5 provocas a las blancas para que avancen sus peones. Después los atacas: el peón de e5 queda muy adelantado y tú buscas debilidades. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'e4 Nf6',
          di: 'Las blancas abren con e4 y tú sacas el caballo a f6, atacando ese peón. Lo haces para provocar: quieres que las blancas avancen.',
          hacer: [{ flecha: ['f6', 'e4'] }],
        },
        {
          san: 'e5 Nd5',
          di: 'Las blancas atacan el caballo con e5 y tú lo llevas al centro, a d5. Ahora el peón de e5 está muy adelantado: será tu blanco durante toda la partida.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }, { marcar: ['e5'], tipo: 'x' }],
        },
        {
          san: 'd4 d6',
          di: 'Las blancas arman un centro grande con d4. Tú atacas el peón de e5 con d6: quieres cambiarlo y deshacer esa cadena de peones avanzados.',
          hacer: [{ flecha: ['d6', 'e5'] }],
          variantes: [
            {
              nombre: '¿Y si 4.c4? (cuatro peones)',
              san: 'c4 Nb6 f4 dxe5 fxe5 Nc6 Be3 Bf5 Nc3 e6',
              di: 'Con c4 y f4 las blancas avanzan cuatro peones y ganan mucho espacio. Tú juegas Nb6, cambias en e5 y desarrollas piezas con Nc6, Bf5 y e6.',
            },
          ],
        },
        {
          san: 'Nf3',
          di: 'Las blancas defienden el peón de e5 con el caballo, y la posición queda tensa. Ahora tú desarrollas el alfil con una clavada.',
          hacer: [{ flecha: ['f3', 'e5'] }],
          variantes: [
            {
              nombre: '¿Y si 4…dxe5?',
              san: 'dxe5 Nxe5 c6 Be2',
              di: 'Cambias el peón enseguida: tras Nxe5 juegas c6 y tu posición es sólida. Las blancas tienen un poco más de espacio, pero tú no tienes debilidades.',
            },
          ],
        },
        {
          san: 'Bg4 Be2',
          di: 'Bg4 presiona el caballo de f3, que sostiene el centro blanco. Las blancas retiran el alfil de f1 a e2 y quedan listas para enrocar.',
          hacer: [{ flecha: ['g4', 'f3'] }],
        },
        {
          san: 'e6 O-O',
          di: 'e6 prepara Be7 y protege la casilla d5 de tu caballo. Es una jugada de espera: las blancas enrocan y todo sigue tenso.',
          hacer: [{ marcar: ['e6'], tipo: 'sol' }],
        },
        {
          san: 'Be7',
          di: 'Tu alfil de f8 sale a e7: prepara el enroque y deja a tu alfil de g4 presionando el caballo de f3. Todas tus piezas se van sumando.',
          hacer: [{ marcar: ['e7'], tipo: 'luz' }],
          variantes: [
            {
              nombre: '¿Y si 7.c4?',
              san: 'c4 Nb6 Nc3 O-O',
              di: 'c4 echa tu caballo de d5 sin perder tiempo. Tú vas a b6 y enrocas: la posición es muy parecida a la línea principal.',
            },
          ],
        },
        {
          san: 'h3 Bh5',
          di: 'h3 le pregunta a tu alfil de g4 si cambia o se retira. Tú mantienes la clavada con Bh5: el caballo de f3 sigue bajo presión.',
          hacer: [{ marcar: ['h3'], tipo: 'zona' }, { flecha: ['h5', 'f3'] }],
        },
        {
          san: 'c4 Nb6',
          di: 'Con c4 las blancas echan a tu caballo del centro: su peón lo ataca en d5. El caballo retrocede a b6 y desde allí vigila la casilla c4.',
          hacer: [{ flecha: ['c4', 'd5'] }, { flecha: ['b6', 'c4'] }],
        },
        {
          san: 'Nc3 O-O',
          di: 'Las blancas tienen mucho espacio, pero su centro ahora es un blanco: llegó el momento de golpearlo. Tú enrocas con tranquilidad.',
          hacer: [{ marcar: ['g8', 'f8'], tipo: 'luz' }],
        },
        {
          san: 'Be3 d5',
          di: 'Las blancas desarrollan el alfil a e3. Es tu momento: d5 golpea el centro blanco y abre el juego para tus piezas.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'c5 Bxf3',
          di: 'Con c5 las blancas atacan el caballo de b6, pero tienes un recurso: cambiar el alfil de h5 por el caballo de f3, que defendía el centro blanco.',
          hacer: [{ flecha: ['c5', 'b6'] }, { marcar: ['f3'], tipo: 'x' }],
        },
        {
          san: 'Bxf3 Nc4',
          di: 'Las blancas recapturan con el alfil y tu caballo salta a c4: ataca el alfil de e3 desde una casilla activa. Siguen algo mejor, pero tu posición es sólida.',
          hacer: [{ flecha: ['c4', 'e3'] }],
        },
      ],
    },
    {
      tipo: 'explicacion',
      fen: PIRC_TRAS_E5,
      modo: 'suelta',
      pasos: [
        { di: 'Tu alfil de g7 está tapado, pero se liberará cuando se abra el centro.', hacer: [{ marcar: ['g7'], tipo: 'sol' }] },
        { di: 'Tu golpe central e5 presiona d4: las blancas deben decidir qué hacen.', hacer: [{ limpiar: true }, { marcar: ['e5'], tipo: 'sol' }, { flecha: ['e5', 'd4'] }] },
        { di: 'c6 y Qc7 apoyan e5, y el caballo de d7 también.', hacer: [{ limpiar: true }, { marcar: ['c6', 'c7', 'd7'], tipo: 'luz' }] },
        { di: 'Las blancas tienen más espacio, pero su centro es ahora un blanco.', hacer: [{ limpiar: true }, { marcar: ['d4', 'e4'], tipo: 'zona' }] },
        { di: 'Tu plan: cambiar en e5 y mover tus piezas a casillas activas.', hacer: [{ limpiar: true }, { flecha: ['d7', 'f8'] }] },
      ],
    },
    {
      tipo: 'explicacion',
      fen: ALEKHINE_TRAS_NB6,
      modo: 'suelta',
      pasos: [
        { di: 'El peón de e5 está muy adelantado: es tu blanco principal.', hacer: [{ marcar: ['e5'], tipo: 'x' }] },
        { di: 'Las blancas tienen mucho espacio: c4, d4 y e5.', hacer: [{ limpiar: true }, { marcar: ['c4', 'd4', 'e5'], tipo: 'zona' }] },
        { di: 'Tu plan: golpear con d5 y cambiar tu alfil por el caballo de f3.', hacer: [{ limpiar: true }, { flecha: ['h5', 'f3'] }, { marcar: ['d5'], tipo: 'sol' }] },
        { di: 'Tu caballo de b6 vigila c4 y d5, casillas muy activas.', hacer: [{ limpiar: true }, { flecha: ['b6', 'c4'] }, { flecha: ['b6', 'd5'] }] },
        { di: 'Con menos piezas, sus peones adelantados se vuelven una debilidad.', hacer: [{ limpiar: true }, { marcar: ['e5'], tipo: 'x' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'i12-e1', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ANTES_G6,
        objetivo: 'llega', pieza: 'g2', destino: 'g3', solucion: ['g2g3'],
        enunciado: 'Al espejo, tú eres las negras. Prepara el fianchetto: peón de g una casilla.',
        explicacion: 'g6 en la partida real: deja libre g7 para el alfil de la Pirc.',
        pistas: { 'no-cumple-objetivo': 'El peón de la columna g da un solo paso para abrir camino al alfil.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Las ideas de la Pirc y la Alekhine',
      ejercicios: [
        {
          id: 'i12-e2', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ANTES_C6,
          objetivo: 'llega', pieza: 'c2', destino: 'c3', solucion: ['c2c3'],
          enunciado: 'Al espejo, Pirc: prepara e5 con un paso del peón de c.',
          explicacion: 'c6 en la partida real: apoya e5 y libera c7 para la dama.',
          pistas: { 'no-cumple-objetivo': 'Un paso del peón de c apoya el centro y deja libre la casilla de la dama.' },
        },
        {
          id: 'i12-e3', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ANTES_ND5,
          objetivo: 'llega', pieza: 'f3', destino: 'd4', solucion: ['f3d4'],
          enunciado: 'Al espejo, Alekhine: lleva el caballo al centro y provoca el avance.',
          explicacion: 'Nd5 en la partida real: el caballo se planta en el centro.',
          pistas: { 'no-cumple-objetivo': 'El caballo de la columna g, ya en f3, salta hacia el centro del tablero.' },
        },
        {
          id: 'i12-e4', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ANTES_BG4,
          objetivo: 'llega', pieza: 'c1', destino: 'g5', solucion: ['c1g5'],
          enunciado: 'Al espejo, Alekhine: clava el caballo con tu alfil de dama.',
          explicacion: 'Bg4 en la partida real: presiona el caballo que defiende el centro.',
          pistas: { 'no-cumple-objetivo': 'El alfil de c1 recorre su diagonal hasta clavar al caballo de f6.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces la Pirc y la Alekhine! Sabes dejar que las blancas avancen y atacar su centro con calma.' },
  ],
};
