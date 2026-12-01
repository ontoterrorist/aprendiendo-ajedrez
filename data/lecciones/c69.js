// Partida clásica 69: Mijaíl Tal – Bent Larsen, match de semifinales del Torneo de Candidatos, Bled 1965, décima partida del match, 1-0 en 37 jugadas. Defensa Siciliana (variante con ...Be7 y ...b5).
// Elección documentada: de las tres victorias de Tal con blancas en el índice (6.ª partida, la 10.ª y una Española de 73 semijugadas) se eligió la de la Siciliana porque tiene una idea de ataque clara (peón g, sacrificio en d5, torre en e7)
// y un final con un jaque en e8 que gana. Nota: la 6.ª (Alekhine, 67 semijugadas) y la Española quedan sin usar.
// Fuente de las jugadas: "7 Ways to Smash the Sicilian" (Everyman 2009, Lapshun y Conticello), cabecera "10th matchgame, Bled", fecha 1965.??.??, 1-0 en 37 jugadas. Las mismas jugadas 16...-27 (Nd5 ... Rxe7 ... Qxf3) aparecen
// en un fragmento de la colección (serie "Mikhail Nekhemevich the Eighth"). Otros PGN de la colección rotulan el match de 1965 como "Candidates - 1st semi final".
// La línea empieza en la jugada 14 (tras 13...b5), con fen, y llega hasta 37.Qf7 (24 pasos); acaba ahí porque en el PGN el resultado es 1-0 después de esa jugada. Lleva el color del ganador: las blancas (lado 'w').
// Valoraciones con Stockfish (prof. 16): 14.g5 mejor (+1,13); 16.Nd5 es un sacrificio casi igualado (tras 16...exd5 17.exd5 las negras tienen -0,38); 18...Rf7 es menos exacta que 18...Bd8 (+2,38 contra -0,40);
// 21.Rxe7 mejor (+2,10 frente a -3,79 de la segunda); 35.Re8+ mejor (+7,90 frente a 0,15 de la segunda).
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c69',
  numero: 69,
  titulo: 'Tal – Larsen',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Tal – Larsen',
      texto: 'Bled, 1965. Un ataque de peones, un caballo regalado y una torre que da jaque al final.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c69-linea',
      titulo: 'El ataque de Tal',
      cabecera: 'Tal – Larsen · Bled, 1965 (Candidatos)',
      fen: 'rqb2rk1/4bppp/p2ppn2/1p6/3BPPP1/2N2Q2/PPP4P/2KR1B1R w - - 0 14',
      lado: 'w',
      final: 'abandono',
      intro: 'Bled, 1965: Mijaíl Tal jugó con blancas contra Bent Larsen en el Torneo de Candidatos, en la décima partida del match. Vemos desde la jugada 14: Tal lanza sus peones contra el rey negro y no se detiene.',
      pasos: [
        {
          san: 'g5 Nd7',
          di: 'El peón de g ataca al caballo de f6 y lo obliga a moverse. Es el primer golpe del ataque contra el rey. El caballo negro se va a d7.',
          hacer: [{ flecha: ['g4', 'g5'] }],
        },
        {
          san: 'Bd3 b4',
          di: 'El alfil sale a d3 y apunta hacia el rey negro por la diagonal. Larsen también ataca: su peón de b4 amenaza al caballo de c3.',
        },
        {
          san: 'Nd5 exd5',
          di: 'Tal regala su caballo en d5. Es una apuesta: regala una pieza para abrir la columna e. El motor ve la posición casi igualada. Larsen lo toma.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'exd5 f5',
          di: 'El peón recupera en d5 y abre la columna e para las torres. Larsen empuja f5 para cerrar la diagonal del alfil de d3.',
        },
        {
          san: 'Rde1 Rf7',
          di: 'Una torre ocupa la columna e, donde está el alfil negro de e7. Rf7 parece natural, pero Stockfish prefiere Bd8, que defiende mejor.',
          hacer: [{ marcar: ['e7'], tipo: 'objetivo' }],
        },
        {
          san: 'h4 Bb7',
          di: 'El peón de h4 refuerza el peón de g5 y prepara más ataque. El alfil negro sale a b7 para presionar el peón de d5.',
        },
        {
          san: 'Bxf5 Rxf5',
          di: 'Tal captura el peón de f5 con el alfil. Larsen captura el alfil con la torre. Ahora la torre negra está en f5, y e7 sigue frágil.',
        },
        {
          san: 'Rxe7 Ne5',
          di: '¡Rxe7! La torre captura el alfil, y deja una torre blanca dentro del campo contrario. El motor dice que es la mejor jugada, por mucho. El caballo negro salta a e5 para defenderse.',
          hacer: [{ marcar: ['e7'], tipo: 'sol' }],
        },
        {
          san: 'Qe4 Qf8',
          di: 'La dama ataca al caballo de e5 y a la torre de f5. Larsen sube la dama a f8 para amenazar la torre de e7.',
        },
        {
          san: 'fxe5 Rf4',
          di: 'El peón de f4 toma el caballo. La torre negra se pone en f4 y ataca a la dama blanca.',
        },
        {
          san: 'Qe3 Rf3',
          di: 'La dama se retira a e3. La torre negra baja a f3 y la ataca otra vez.',
        },
        {
          san: 'Qe2 Qxe7',
          di: 'La dama blanca se pone a salvo en e2 y ataca la torre. Larsen toma primero la torre de e7 con su dama.',
        },
        {
          san: 'Qxf3 dxe5',
          di: 'La dama blanca toma la torre de f3. El peón negro de d6 recupera el peón de e5.',
        },
        {
          san: 'Re1 Rd8',
          di: 'La torre de h1 llega a e1 y presiona e5. Larsen pone su torre en la columna d.',
        },
        {
          san: 'Rxe5 Qd6',
          di: 'La torre captura el peón de e5. La dama negra ataca esa torre desde d6.',
          hacer: [{ marcar: ['e5'], tipo: 'sol' }],
        },
        {
          san: 'Qf4 Rf8',
          di: 'La dama blanca sube a f4 y protege la torre. Larsen pone su torre en f8 y ataca la dama.',
        },
        {
          san: 'Qe4 b3',
          di: 'La dama vuelve al centro, a e4, y protege la torre de e5. Larsen avanza el peón a b3 para abrir líneas contra el rey blanco.',
        },
        {
          san: 'axb3 Rf1+',
          di: 'El peón de a2 toma el peón de b3. La torre negra da jaque desde f1.',
        },
        {
          san: 'Kd2 Qb4+',
          di: 'El rey blanco sube a d2 para escapar del jaque. La dama negra da jaque desde b4.',
        },
        {
          san: 'c3 Qd6',
          di: 'El peón de c3 bloquea el jaque. La dama negra vuelve a d6.',
        },
        {
          san: 'Bc5 Qxc5',
          di: 'El alfil de d4 ataca la dama desde c5. Larsen toma el alfil, pero su dama se aleja de su rey.',
        },
        {
          san: 'Re8+ Rf8',
          di: '¡Re8+! La torre da jaque en la fila 8. La torre negra vuelve a f8 y bloquea. El motor da esta como la mejor jugada, con mucha ventaja.',
          hacer: [{ marcar: ['e8'], tipo: 'sol' }],
        },
        {
          san: 'Qe6+ Kh8',
          di: 'La dama blanca da jaque desde e6. El rey negro se esconde en h8.',
        },
        {
          san: 'Qf7',
          di: '¡Qf7! La dama y la torre atacan juntas la torre de f8, y el rey negro está en la esquina. Las negras se rindieron.',
          hacer: [{ marcar: ['f7'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c69-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rqb2rk1/4bppp/p2ppn2/1p6/3BPPP1/2N2Q2/PPP4P/2KR1B1R w - - 0 14',
        objetivo: 'llega', pieza: 'g4', destino: 'g5', solucion: ['g4g5'],
        enunciado: 'Eres Tal. Ataca al caballo de f6 con un peón: ¡avanza el peón de g4!',
        explicacion: 'g5: el peón obliga al caballo a irse y empieza el ataque al rey. Es la mejor jugada.',
        pistas: { 'no-cumple-objetivo': 'Mueve el peón de g4 una casilla hacia adelante.', 'pieza-no-corresponde': 'Usa el peón de la columna g.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c69-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rq4k1/1b1nb1pp/p2p4/3P1rP1/1p1B1P1P/5Q2/PPP5/2K1R2R w - - 0 21',
        objetivo: 'captura', destino: 'e7', solucion: ['e1e7'],
        enunciado: 'Tu torre de la columna e mira al alfil negro de e7. ¡Captúralo!',
        explicacion: 'Rxe7: la torre toma el alfil y amenaza al caballo de d7. Es la mejor jugada, por mucho.',
        pistas: { 'no-cumple-objetivo': 'Captura el alfil de e7 con la torre de e1.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c69-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '6k1/1b4pp/p7/2qPR1P1/4Q2P/1PP5/1P1K4/5r2 w - - 0 35',
        objetivo: 'llega', pieza: 'e5', destino: 'e8', solucion: ['e5e8'],
        enunciado: 'El rey negro está en g8 y la columna e está abierta. ¡Da jaque con la torre de e5!',
        explicacion: 'Re8+: la torre da jaque y la dama sigue con Qe6+. Es la mejor jugada.',
        pistas: { 'no-cumple-objetivo': 'Sube la torre de e5 a e8 por la columna e.', 'pieza-no-corresponde': 'Usa la torre de e5.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Tal y Larsen!' },
  ],
};
