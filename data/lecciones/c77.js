// Partida clásica 77: Robert J. Fischer – Mark Taimanov, Candidatos (cuartos de final), Vancouver 1971, 4.ª partida del match (25 de mayo de 1971), 1-0 en 71 jugadas. Final de alfil contra caballo.
// Elección documentada: el match Fischer – Taimanov tiene seis partidas en el índice (algunas con Taimanov de blancas) y varias fichas parciales. Se eligió la 4.ª (Fischer de blancas) porque su final de alfil contra caballo
// es de ideas simples: el rey activo, el alfil que vigila los dos lados y un sacrificio de alfil por un peón que deja al rey entrar. Se muestra solo el tramo final (jugadas 45 a 71), desde un FEN.
// Fuentes: partida completa de 71 jugadas en "Excelling at Positional Chess" (Aagaard, Everyman 2003; cabecera "Vancouver (4th matchgame) 1971"); el mismo final aparece en "Practical Endgame Play - Beyond the Basics" (Flear, Everyman 2007),
// en "Modern Chess Camp: Practical Endgame Play" (cabecera "Candidates qf3 1971.05.25") y en "Fundamental Chess Endings" (Müller y Lamprecht). Todos coinciden en las jugadas hasta 71.b6.
// La línea empieza tras 44...Kxd6 (FEN con blancas: Ke2, Bb5, peones a4 b2 c3 f4 g3 h4; negras: Kd6, Nc6, peones a5 b6 c5 f5 g6 h5) y llega hasta 71.b6 (27 pasos). Lleva el color del ganador: las blancas (lado 'w').
// Valoraciones con Stockfish (prof. 18): 57.Ka6 prácticamente igual de buena que las mejores (+3,98 frente a +4,06); 62.Bxg6 tan buena como Bb5 o Bf7 (+5,08 las tres); 63.Kxb6 mejor (+3,84 frente a 0,00 de Kb7);
// 65.b4 mejor (+5,02 frente a +2,05 de Kb6). La posición de la jugada 61 ya era muy favorable a las blancas (+5): por eso no se dice que ninguna jugada negra fuera un error.
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c77',
  numero: 77,
  titulo: 'Fischer – Taimanov',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Fischer – Taimanov',
      texto: 'Vancouver, 1971. Un alfil que da la vuelta al tablero y un rey que se mete en el campo rival.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c77-linea',
      titulo: 'Alfil contra caballo',
      cabecera: 'Fischer – Taimanov · Vancouver, 1971',
      fen: '8/8/1pnk2p1/pBp2p1p/P4P1P/2P3P1/1P2K3/8 w - - 0 45',
      lado: 'w',
      final: 'abandono',
      intro: 'Vancouver, 1971: Robert Fischer jugó con blancas contra Mark Taimanov, en la cuarta partida de su match de Candidatos. Vemos el final, desde la jugada 45: un alfil contra un caballo, con peones en los dos lados.',
      pasos: [
        {
          san: 'Kd3 Ne7',
          di: 'El rey blanco camina hacia el centro: en los finales, el rey es una pieza fuerte. El caballo negro va a e7 para vigilar d5 y proteger g6.',
          hacer: [{ flecha: ['e2', 'd3'] }],
        },
        {
          san: 'Be8 Kd5',
          di: 'El alfil blanco ataca el peón de g6 desde lejos. El rey negro sale al centro, a d5, para no quedarse atrás.',
          hacer: [{ flecha: ['e8', 'g6'] }],
        },
        {
          san: 'Bf7+ Kd6',
          di: 'El alfil da jaque desde f7 y el rey negro vuelve a d6, donde protege sus peones de c5 y b6.',
        },
        {
          san: 'Kc4 Kc6',
          di: 'El rey blanco avanza a c4 y ataca el peón de c5. El rey negro sube a c6 para seguir protegiendo sus peones del lado de la dama.',
          hacer: [{ marcar: ['c5'], tipo: 'objetivo' }],
        },
        {
          san: 'Be8+ Kb7',
          di: 'Otro jaque del alfil, ahora por la diagonal e8-c6. El rey negro se hace a un lado, a b7.',
        },
        {
          san: 'Kb5 Nc8',
          di: 'El rey blanco entra en b5, junto a los peones negros. El caballo vuelve a c8 para proteger el peón de b6.',
          hacer: [{ marcar: ['b6'], tipo: 'zona' }],
        },
        {
          san: 'Bc6+ Kc7',
          di: 'El alfil da jaque desde c6, protegido por su rey. El rey negro se acerca a c7 y también vigila a b6.',
        },
        {
          san: 'Bd5 Ne7',
          di: 'El alfil se va a d5 y el caballo lo ataca desde e7. Las negras no dejan de mover: rey y caballo tienen que cuidar los peones.',
        },
        {
          san: 'Bf7 Kb7',
          di: 'El alfil vuelve a f7, mirando el peón de g6 desde lejos. El rey negro regresa a b7.',
        },
        {
          san: 'Bb3 Ka7',
          di: 'El alfil se va al otro lado, a b3, sin perder de vista la diagonal larga. El rey negro tiene pocas casillas libres y queda en a7.',
        },
        {
          san: 'Bd1 Kb7',
          di: 'El alfil pasa a d1. Fischer cambia de casilla sin apuro: el alfil, a diferencia del caballo, cruza el tablero en una sola jugada.',
        },
        {
          san: 'Bf3+ Kc7',
          di: 'Jaque desde f3 por la diagonal larga. El rey negro vuelve a c7.',
          hacer: [{ flecha: ['f3', 'b7'] }],
        },
        {
          san: 'Ka6 Nc8',
          di: 'El rey blanco da un paso importante: a6, desde donde ataca el peón de b6. El caballo negro vuelve a c8 para protegerlo.',
          hacer: [{ marcar: ['a6'], tipo: 'sol' }, { marcar: ['b6'], tipo: 'objetivo' }],
        },
        {
          san: 'Bd5 Ne7',
          di: 'El alfil vuelve a d5 y el caballo lo ataca de nuevo desde e7. El caballo ya no puede alejarse de g6 y b6 a la vez.',
        },
        {
          san: 'Bc4 Nc6',
          di: 'El alfil se retira a c4. El caballo negro salta a c6 y protege a5 y b4.',
        },
        {
          san: 'Bf7 Ne7',
          di: 'El alfil vuelve a f7, vigilando g6. El caballo se va de nuevo a e7, a proteger ese peón.',
        },
        {
          san: 'Be8 Kd8',
          di: 'El alfil blanco ataca g6 desde e8. El rey negro se va a d8, y deja de proteger el peón de b6.',
          hacer: [{ marcar: ['b6', 'g6'], tipo: 'objetivo' }],
        },
        {
          san: 'Bxg6 Nxg6',
          di: 'Fischer da su alfil por un peón: así se lleva al caballo lejos de la zona de b6 y c5, donde su rey va a entrar.',
          hacer: [{ marcar: ['g6'], tipo: 'sol' }],
        },
        {
          san: 'Kxb6 Kd7',
          di: 'El rey blanco captura el peón de b6. Sin alfil, las blancas tienen un rey muy activo y peones libres en el lado de la dama.',
          hacer: [{ marcar: ['b6'], tipo: 'sol' }],
        },
        {
          san: 'Kxc5 Ne7',
          di: 'Otro peón menos para las negras. El rey blanco ya comió b6 y c5, y el caballo vuelve a e7 para detener a los peones.',
        },
        {
          san: 'b4 axb4',
          di: 'El peón de b avanza para abrir camino a los peones del lado de la dama. El peón negro lo captura.',
          hacer: [{ marcar: ['b4'], tipo: 'sol' }],
        },
        {
          san: 'cxb4 Nc8',
          di: 'El peón de c recupera en b4. Ahora los peones blancos de a y b son peones libres. El caballo negro baja a c8.',
        },
        {
          san: 'a5 Nd6',
          di: 'El peón de a avanza a a5. El caballo salta a d6 para vigilar b5 y c4.',
        },
        {
          san: 'b5 Ne4+',
          di: 'Un paso más de los peones. El caballo da jaque desde e4, con la idea de molestar.',
        },
        {
          san: 'Kb6 Kc8',
          di: 'El rey blanco sube a b6 para escoltar a sus peones. El rey negro se va a c8.',
        },
        {
          san: 'Kc6 Kb8',
          di: 'El rey sube a c6, y el rey negro se queda en b8.',
        },
        {
          san: 'b6',
          di: 'El peón de b avanza otra vez, protegido por su rey. Con esta jugada termina la partida: ganaron las blancas (1-0).',
          hacer: [{ marcar: ['b6'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c77-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '8/2k1n3/1p4p1/pKp2p1p/P4P1P/2P2BP1/1P6/8 w - - 24 57',
        objetivo: 'llega', pieza: 'b5', destino: 'a6', solucion: ['b5a6'],
        enunciado: 'Eres Fischer. Lleva tu rey de b5 a a6: desde allí ataca el peón de b6.',
        explicacion: 'Ka6: el rey ataca b6, y el caballo rival ya no puede alejarse.',
        pistas: { 'no-cumple-objetivo': 'Mueve el rey de b5 a a6, una casilla hacia la izquierda y arriba.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c77-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '3k4/8/Kp4n1/p1p2p1p/P4P1P/2P3P1/1P6/8 w - - 0 63',
        objetivo: 'captura', destino: 'b6', solucion: ['a6b6'],
        enunciado: 'Ya no hay alfil, pero tu rey está junto al peón de b6. ¡Captúralo!',
        explicacion: 'Kxb6: el rey se come un peón y luego irá por c5. Es lo mejor.',
        pistas: { 'no-cumple-objetivo': 'Tu rey de a6 puede capturar el peón de b6.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c77-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '8/3kn3/8/p1K2p1p/P4P1P/2P3P1/1P6/8 w - - 1 65',
        objetivo: 'llega', pieza: 'b2', destino: 'b4', solucion: ['b2b4'],
        enunciado: 'Tu rey está en c5. Ahora avanza dos casillas el peón de b para abrir camino a tus peones.',
        explicacion: 'b4: abre una columna y crea peones libres. Es la mejor jugada.',
        pistas: { 'no-cumple-objetivo': 'Empuja el peón de b2 dos casillas, hasta b4.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Fischer y Taimanov!' },
  ],
};
