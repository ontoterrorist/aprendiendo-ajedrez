// Partida clásica 43: Alexander Alekhine – Frederick Yates, Londres 1922 (congreso de la BCF), 1-0 en 40 jugadas. Gambito de Dama rehusado y un mate con dos torres en la séptima fila.
// Elección documentada: de los varios Alekhine – Yates del índice (La Haya 1921, Nueva York 1924, Hastings 1926, Semmering 1926...) la de Londres 1922 tiene dos ideas que un niño recuerda:
// las torres dobladas en la séptima fila y el rey blanco que "camina" hasta e5 para dar mate. Los ejercicios son tres golpes reales de esa partida.
// Fuentes: partida completa (40 jugadas, mate con 40.Rcg7#) de "The Checkmate Patterns Manual" (Bartholomew, Chessable; "Alexander Alekhine vs. Frederick Dewhurst Yates (1922)")
// y de "Master Your Chess with Judit Polgar, Part 2" (Chessable; "Alekhine vs. Yates, London 1922", mismas jugadas hasta 38.Ke5). La cabecera "London BCF Congress 1922" sale de un PGN
// de Opening Laboratory (fragmento con 1.Bxd5 ... 25.Ke5, las mismas jugadas). Lo mismo con la lista de Sukhin ("London", 1922).
// La línea empieza en la jugada 14 (tras 13...b5), con fen, y llega hasta el mate (27 pasos). Lleva el color del ganador: las blancas (lado 'w').
// Valoraciones con Stockfish (prof. 16): 14.Bxd5 mejor (+2,41 frente a +1,32 de la segunda); 27.Rc7 muy fuerte (+4,5, aunque Rc6 es algo mejor); 37.Rxg7 mejor (mate en 11); 38.Ke5 mejor (mate en 7).
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c43',
  numero: 43,
  titulo: 'Alekhine – Yates',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Alekhine – Yates',
      texto: 'Londres, 1922. Dos torres en la séptima fila y un rey que se une al ataque.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c43-linea',
      titulo: 'Las torres en la séptima',
      cabecera: 'Alekhine – Yates · Londres, 1922',
      fen: 'r1b1r1k1/p2nq1pp/2p1p3/1p1n1p2/2BP4/4PN2/PPQN1PPP/2R1K2R w K - 0 14',
      lado: 'w',
      final: 'mate',
      intro: 'Londres, 1922: Alexander Alekhine jugó con blancas contra Frederick Yates y ganó con mate en la jugada 40. Empezamos en la jugada 14. Fíjate en cómo sus torres entran por la columna c y en cómo su rey también ataca.',
      pasos: [
        {
          san: 'Bxd5 cxd5',
          di: 'Alekhine cambia su alfil por el caballo de d5. Es un cambio muy preciso: las negras quedan con un peón solito en el centro y con menos fuerza en el lado de la dama.',
        },
        {
          san: 'O-O a5',
          di: 'Alekhine enroca. Yates avanza el peón de a: quiere atacar al caballo blanco por el lado de la dama.',
        },
        {
          san: 'Nb3 a4',
          di: 'El caballo se va a b3 y mira a c5. Pero el peón de a4 lo ataca y le pregunta adónde va.',
        },
        {
          san: 'Nc5 Nxc5',
          di: 'El caballo salta a c5, una casilla muy cómoda en el centro. Yates lo cambia con su caballo.',
          hacer: [{ marcar: ['c5'], tipo: 'sol' }],
        },
        {
          san: 'Qxc5 Qxc5',
          di: 'La dama blanca recupera en c5 y ofrece cambiar damas. Yates acepta. Con menos piezas grandes, la ventaja de columna se nota más.',
        },
        {
          san: 'Rxc5 b4',
          di: 'Ahora la torre blanca ocupa la columna c: es la que manda. Yates empuja el peón de b para ganar espacio.',
        },
        {
          san: 'Rfc1 Ba6',
          di: 'Las dos torres blancas se ponen en la columna c. El alfil de Yates sale a a6, pero no tiene mucho que hacer: sus peones lo estorban.',
        },
        {
          san: 'Ne5 Reb8',
          di: 'El caballo llega a e5, en el centro, y dos torres presionan en c. Yates mueve una torre a b8 para apoyar sus peones.',
          hacer: [{ marcar: ['e5'], tipo: 'sol' }],
        },
        {
          san: 'f3 b3',
          di: 'f3 protege al caballo de e5. Yates lanza el peón a b3 para fijar los peones blancos del lado de la dama.',
        },
        {
          san: 'a3 h6',
          di: 'El peón de a3 cierra la puerta al peón de b3. Yates hace un movimiento de espera, h6, para darle aire a su rey.',
        },
        {
          san: 'Kf2 Kh7',
          di: 'Sin damas en el tablero, el rey ya no corre tanto peligro, y puede ir al ataque. Alekhine empieza a acercarlo al centro.',
        },
        {
          san: 'h4 Rf8',
          di: 'El peón de h avanza para ayudar al rey en su paseo. Yates cambia de torre a f8, sin un plan claro.',
        },
        {
          san: 'Kg3 Rfb8',
          di: 'El rey blanco sigue caminando: g3, luego f4. Yates vuelve a poner la torre en b8: va y viene sin hacer daño.',
        },
        {
          san: 'Rc7 Bb5',
          di: 'La torre llega a la séptima fila, la fila donde viven los peones rivales. Desde ahí presiona f7 y g7. El alfil de Yates sale a b5.',
          hacer: [{ marcar: ['c7'], tipo: 'sol' }],
        },
        {
          san: 'R1c5 Ba6',
          di: 'La otra torre vuelve a c5 para apoyar la ofensiva. Yates devuelve el alfil a a6.',
        },
        {
          san: 'R5c6 Re8',
          di: 'La torre ataca al alfil de a6, que está defendido por la torre de a8. Yates mueve la otra torre a e8.',
        },
        {
          san: 'Kf4 Kg8',
          di: 'El rey blanco ya está en f4, muy activo. Sin damas, un rey puede ser una pieza de ataque. El rey negro retrocede a g8.',
          hacer: [{ marcar: ['f4'], tipo: 'zona' }],
        },
        {
          san: 'h5 Bf1',
          di: 'El peón de h5 impide que las negras jueguen g6 con comodidad. Yates ataca el peón de g2 con el alfil.',
        },
        {
          san: 'g3 Ba6',
          di: 'g3 pone el peón a salvo y deja libre la casilla g2. El alfil negro vuelve otra vez a a6.',
        },
        {
          san: 'Rf7 Kh7',
          di: 'La torre de c7 pasa a f7; la otra espera en c6 para subir también. Yates mueve el rey a h7.',
          hacer: [{ marcar: ['f7', 'c6'], tipo: 'sol' }],
        },
        {
          san: 'Rcc7 Rg8',
          di: 'Las dos torres blancas quedan juntas en la séptima fila. Presionan a g7, y Yates pone la torre en g8 para defenderlo.',
        },
        {
          san: 'Nd7 Kh8',
          di: 'El caballo salta a d7 y quiere ir a f6 para atacar a la torre. Yates retira el rey a h8.',
        },
        {
          san: 'Nf6 Rgf8',
          di: 'Nf6 ataca la torre de g8 y se mete en el ataque. Yates la mueve a f8, pero la torre de f7 tapa al caballo: si se va, el caballo queda atacado.',
        },
        {
          san: 'Rxg7 Rxf6',
          di: '¡Rxg7! La torre captura el peón de g7. El rey negro no puede tomarla porque la otra torre blanca la protege. Yates se lleva el caballo de f6.',
          hacer: [{ marcar: ['g7'], tipo: 'objetivo' }],
        },
        {
          san: 'Ke5 Rff8',
          di: '¡El rey blanco se mete en e5, atacando a la torre de f6! Una torre negra tiene que retirarse a f8. Alekhine ya tiene el mate a la vista.',
          hacer: [{ flecha: ['f4', 'e5'] }],
        },
        {
          san: 'Rh7+ Kg8',
          di: 'Rh7 da jaque. El rey negro no puede tomarla, porque la torre de c7 la protege por la séptima fila. Tiene que ir a g8.',
          hacer: [{ marcar: ['h7', 'c7'], tipo: 'sol' }],
        },
        {
          san: 'Rcg7#',
          di: '¡Mate! Las dos torres en la séptima fila se protegen entre sí, y el rey negro queda sin casillas. Una combinación de las torres muy bonita.',
          hacer: [{ marcar: ['g8'], tipo: 'x' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c43-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1b1r1k1/p2nq1pp/2p1p3/1p1n1p2/2BP4/4PN2/PPQN1PPP/2R1K2R w K - 0 14',
        objetivo: 'captura', destino: 'd5', solucion: ['c4d5'],
        enunciado: 'Eres Alekhine. Tu alfil de c4 puede cambiarse por el caballo de d5. ¡Captúralo!',
        explicacion: 'Bxd5: cambia alfil por caballo y deja un peón negro solito en el centro.',
        pistas: { 'no-cumple-objetivo': 'Captura el caballo de d5 con tu alfil de c4.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c43-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r4r1k/2R2Rp1/b3pN1p/3p1p1P/p2P1K2/Pp2PPP1/1P6/8 w - - 9 37',
        objetivo: 'captura', destino: 'g7', solucion: ['f7g7'],
        enunciado: 'Tus dos torres están en la séptima fila. ¡Captura el peón de g7!',
        explicacion: 'Rxg7: la otra torre la protege, y las negras no pueden evitar el ataque.',
        pistas: { 'no-cumple-objetivo': 'Una de tus torres puede capturar el peón de g7.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c43-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r4rk1/2R4R/b3p2p/3pKp1P/p2P4/Pp2PPP1/1P6/8 w - - 4 40',
        objetivo: 'mate1', solucion: ['c7g7'],
        enunciado: 'Dos torres en la séptima fila y el rey negro en g8. ¡Da mate en una jugada!',
        explicacion: 'Rcg7#: las dos torres se protegen y el rey no tiene casillas libres.',
        pistas: { 'no-cumple-objetivo': 'Lleva la torre de c7 a g7: la torre de h7 la protege.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Alekhine y Yates!' },
  ],
};
