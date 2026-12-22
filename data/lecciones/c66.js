// Partida clásica 66: Mijaíl Tal – Mijaíl Botvinnik, match por el Campeonato del Mundo, Moscú 1960 (PGN: "22nd World Championship", fecha 1960.04.07), 1-0 en 72 jugadas. Apertura de flanco con fianchetto (1.Nf3).
// Elección documentada: Tal – Botvinnik 1960 tiene varias partidas ganadas por Tal con blancas. Se eligió la del 7 de abril porque tiene una idea que un niño recuerda:
// las torres y la dama atacan el rey, y una torre negra, que era la única guardiana de un caballo, es "desviada" con un sacrificio de alfil.
// Cuidado: en la colección hay otra partida Tal – Botvinnik con 1.e4 e6 y 9.Qxg7 con la cabecera "Game 1" (Raetsky, Everyman 2004); esa es en realidad del match de revancha de 1961 (fecha 1961.04.14), por eso NO se usó.
// Fuente de las jugadas: "1960 World Championship.pgn" (carpeta World Championships Matches 1896 to 2012, ciclo 1958-60), con las mismas jugadas en otros dos archivos de la colección (entre ellos "Solution 58 - Tal-Botvinnik", Game 11, 143 plies).
// La línea empieza en la jugada 22 (tras 21...Re8), con fen, y llega hasta la 50 (29 pasos); la partida sigue hasta la jugada 72. Lleva el color del ganador: las blancas (lado 'w').
// Valoraciones con Stockfish (prof. 16): 33.h5 mejor (+0,86); 43.Rxf7 mejor (+2,59 frente a -0,38 de Bxh7+); 46.Bxh7+ mejor (+3,41; 46.Rxh7? deja la posición igualada, 0,00).
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c66',
  numero: 66,
  titulo: 'Tal – Botvinnik',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Tal – Botvinnik',
      texto: 'Moscú, 1960. Un match por el título mundial y un ataque que termina con una torre desviada.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c66-linea',
      titulo: 'Un ataque contra el rey',
      cabecera: 'Tal – Botvinnik · Moscú, 1960',
      fen: 'q1r1r1k1/ppn2pbp/2p1p1p1/6B1/2RPP3/1P4PB/P4P1P/3RQ1K1 w - - 4 22',
      lado: 'w',
      intro: 'Moscú, 1960: Mijaíl Tal jugó con blancas contra el campeón Mijaíl Botvinnik, en un match por el título mundial. Vemos desde la jugada 22 hasta la 50: Tal ataca el rey negro y gana un caballo.',
      pasos: [
        {
          san: 'Qd2 f5',
          di: 'Tal pone la dama en d2. Botvinnik avanza su peón a f5 para ganar espacio, pero así deja más casillas débiles cerca de su rey.',
        },
        {
          san: 'Bh6 Bxh6',
          di: 'El alfil blanco ofrece cambio. El alfil de g7 es el mejor guardián del rey negro: si desaparece, el rey queda con menos ayuda.',
          hacer: [{ flecha: ['g5', 'h6'] }],
        },
        {
          san: 'Qxh6 Re7',
          di: 'La dama blanca recupera en h6, muy cerca del rey negro. Botvinnik mueve una torre a e7 para protegerse por la séptima fila.',
          hacer: [{ marcar: ['h6'], tipo: 'sol' }],
        },
        {
          san: 'Re1 Rf8',
          di: 'Tal pone una torre en la columna e. Botvinnik acomoda su otra torre en f8 y se prepara para defender.',
        },
        {
          san: 'Rc5 Qd8',
          di: 'La torre de c4 sube a c5. La dama negra retrocede a d8 para cuidar mejor a su rey.',
        },
        {
          san: 'Re5 Ref7',
          di: 'La otra torre ocupa e5, el centro del tablero. Botvinnik duplica sus torres en la columna f, frente a su rey.',
          hacer: [{ marcar: ['e5'], tipo: 'sol' }],
        },
        {
          san: 'Qd2 Qd6',
          di: 'Tal regresa la dama a d2 para hacer otro plan. Botvinnik centraliza su dama en d6, desde donde vigila varias casillas.',
        },
        {
          san: 'Bf1 Rd7',
          di: 'El alfil retrocede a f1 para salir luego a otra diagonal, más activo. La torre negra se pasa a d7, a defender la séptima fila.',
        },
        {
          san: 'exf5 Rxf5',
          di: 'El peón de e4 captura en f5 y abre la columna e y la diagonal del alfil. Botvinnik recupera con la torre.',
        },
        {
          san: 'R5e4 Rf6',
          di: 'Una torre blanca vuelve a e4, lista para ir a la columna h. Botvinnik pone su torre en f6, donde defiende el flanco del rey.',
        },
        {
          san: 'h4 Kg7',
          di: 'El peón de h avanza: Tal quiere abrir la columna h contra el rey. Botvinnik mueve el rey a g7, protegido por sus piezas.',
          hacer: [{ marcar: ['h4'], tipo: 'sol' }],
        },
        {
          san: 'h5 gxh5',
          di: 'El peón sigue a h5 y pide al rey negro que abra la columna. Si las negras capturan, la torre blanca podrá entrar por la columna h.',
          hacer: [{ flecha: ['h4', 'h5'] }],
        },
        {
          san: 'Rh4 Kg8',
          di: 'La torre ataca el peón de h5 y apunta al rey. Botvinnik lleva el rey a g8, buscando un lugar más seguro.',
        },
        {
          san: 'Bd3 Rg7',
          di: 'El alfil de d3 mira a h7, justo delante del rey. Botvinnik pone la torre en g7 para defender ese punto.',
          hacer: [{ marcar: ['h7'], tipo: 'objetivo' }],
        },
        {
          san: 'Re5 Rff7',
          di: 'La torre de e1 aparece en e5 para ayudar en el ataque. Botvinnik duplica sus torres en la séptima fila, todo para defender h7.',
        },
        {
          san: 'Qh6 Qe7',
          di: 'La dama blanca vuelve a h6, otra vez junto al rey. Botvinnik acerca su dama a e7 para tener más defensa.',
        },
        {
          san: 'Rexh5 Nd5',
          di: 'Tal recupera el peón de h5 y ahora tiene dos torres y la dama en la columna h. Botvinnik pone el caballo en d5, en el centro.',
          hacer: [{ marcar: ['h5'], tipo: 'sol' }],
        },
        {
          san: 'Qd2 Nf6',
          di: 'La dama deja h6 un momento; el caballo negro vuelve a f6 y bloquea la columna f. Es una buena defensa.',
        },
        {
          san: 'Rh6 Qd6',
          di: 'La torre llega a h6 y ataca al caballo de f6, que está defendido por la torre de f7. Botvinnik mueve la dama a d6.',
        },
        {
          san: 'Rf4 Qf8',
          di: 'Ahora dos torres blancas presionan al caballo de f6: una desde f4 y otra desde h6. Las negras mueven la dama a f8 para ayudar.',
          hacer: [{ marcar: ['f6'], tipo: 'objetivo' }],
        },
        {
          san: 'Qe3 Nd5',
          di: 'La dama blanca se acerca por e3. El caballo negro se va de f6 a d5, y desde ahí la torre de f4 queda frente a la de f7.',
        },
        {
          san: 'Rxf7 Qxf7',
          di: '¡Cambio de torres! Tal elimina a un defensor del rey negro. El motor la elige como mejor jugada, y las blancas quedan con más ventaja.',
          hacer: [{ marcar: ['f7'], tipo: 'objetivo' }],
          variantes: [
            {
              nombre: 'Un jaque que no sirve',
              san: 'Bxh7+ Rxh7',
              di: 'Bxh7+ parece fuerte, pero aquí la torre de g7 captura el alfil y las blancas no consiguen ventaja. Hay que cambiar torres primero.',
            },
          ],
        },
        {
          san: 'Qe5 Nc7',
          di: 'La dama blanca se instala en e5, en el centro, y ataca al caballo de d5. El caballo se retira a c7.',
          hacer: [{ marcar: ['e5'], tipo: 'sol' }],
        },
        {
          san: 'Qc5 Qf3',
          di: 'Tal lleva la dama a c5: desde ahí amenaza dar jaque en g5. El caballo de c7 solo está defendido por la torre de g7. Botvinnik contraataca con la dama y amenaza el alfil de d3.',
          hacer: [{ marcar: ['c7'], tipo: 'objetivo' }],
          variantes: [
            {
              nombre: 'Tomar con la torre no basta',
              san: 'Rxh7 Rxg3+',
              di: 'Si las blancas toman con la torre, las negras sacrifican su torre en g3 y se defienden. La posición queda igualada.',
            },
          ],
        },
        {
          san: 'Bxh7+ Rxh7',
          di: '¡Sacrificio de alfil! El rey no puede tomarlo. La torre de g7 lo captura, y Tal va a ir a por esa torre para dejar solo al caballo de c7.',
          hacer: [{ marcar: ['h7'], tipo: 'sol' }],
        },
        {
          san: 'Qg5+ Kh8',
          di: 'La dama da jaque desde g5. El rey negro se va a la esquina, a h8.',
        },
        {
          san: 'Qd8+ Kg7',
          di: 'Otro jaque con la dama, esta vez desde d8. Ahora el caballo de c7 y la torre de h7 están en la misma fila.',
        },
        {
          san: 'Rxh7+ Kxh7',
          di: 'La torre de h6 captura la torre de h7 con jaque. El rey negro la toma, pero ya no puede defender el caballo.',
          hacer: [{ marcar: ['h7'], tipo: 'sol' }],
        },
        {
          san: 'Qxc7+ Kg6',
          di: '¡La dama toma el caballo con jaque! Tal queda con un peón más, y el ataque ya dio fruto. Vemos la partida hasta aquí.',
          hacer: [{ marcar: ['c7'], tipo: 'x' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c66-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '8/ppnr2kp/2pqprp1/8/3PR2P/1P4P1/P2Q1P2/4RBK1 w - - 1 33',
        objetivo: 'llega', pieza: 'h4', destino: 'h5', solucion: ['h4h5'],
        enunciado: 'Eres Tal. Quieres abrir la columna h contra el rey. ¡Avanza tu peón de h4!',
        explicacion: 'h5: el peón pide abrir la columna h. Si lo capturan, la torre blanca entra por ahí.',
        pistas: { 'no-cumple-objetivo': 'Mueve el peón de h4 una casilla hacia adelante.', 'pieza-no-corresponde': 'Usa el peón de la columna h.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c66-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '5qk1/pp3rrp/2p1p2R/3n4/3P1R2/1P1BQ1P1/P4P2/6K1 w - - 9 43',
        objetivo: 'captura', destino: 'f7', solucion: ['f4f7'],
        enunciado: 'Tu torre de f4 mira a la torre negra de f7. ¡Captúrala!',
        explicacion: 'Rxf7: cambia torres y quita un defensor del rey negro. Es la mejor jugada.',
        pistas: { 'no-cumple-objetivo': 'Captura la torre de f7 con tu torre de f4.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c66-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '6k1/ppn3rp/2p1p2R/2Q5/3P4/1P1B1qP1/P4P2/6K1 w - - 4 46',
        objetivo: 'llega', pieza: 'd3', destino: 'h7', solucion: ['d3h7'],
        enunciado: '¡Sacrifica el alfil! Llévalo a h7 con jaque y desvía a la torre que protege al caballo.',
        explicacion: 'Bxh7+: la torre de g7 lo captura y, tras los jaques que vienen, el caballo de c7 se queda sin defensa.',
        pistas: { 'no-cumple-objetivo': 'Lleva el alfil de d3 a h7 por la diagonal.', 'pieza-no-corresponde': 'Usa el alfil de casillas claras.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Tal y Botvinnik!' },
  ],
};
