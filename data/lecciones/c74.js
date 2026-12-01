// Partida clásica 74: Tigran Petrosian – Yakov Estrin, 1968, 1-0 en 26 jugadas. Apertura Inglesa que termina en un ataque directo contra el rey: la torre y el alfil se sacrifican en la columna h.
// Elección documentada: es la única partida Petrosian – Estrin del índice. Fuente de las jugadas: archivo immortal_games.pgn (carpeta "Annotated Games - Mix Pack"), cabecera Event "?", White "Petrosian", Black "Estrin",
// Date 1968.??.??, Result 1-0, 51 medias jugadas. La cabecera es pobre (sin lugar, sin ronda, sin nombres de pila), así que en la lección solo se dice "1968" y no se afirma dónde se jugó.
// Los comentarios del PGN no se copian; las explicaciones son de Capi (originales, CC BY 4.0). La línea empieza en la jugada 9 (tras 8...Bg7), con fen, y llega a 26.Qh4, la última jugada del PGN (1-0).
// Lleva el color del ganador: las blancas (lado 'w'), así que los ejercicios no necesitan voltear el tablero.
// Valoraciones con Stockfish (prof. 14-16, desde el punto de vista de las blancas): 9.Ng5 es la primera opción (+0,9); 15...gxh5 es algo menos exacta que 15...h6 (+2,1 frente a +1,1); 18.Rxh7 es una de las dos mejores (+2,8);
// 19.Bxh7+ es claramente la mejor (+5,0 frente a +1,9); 25.Qxh6 es la única buena (+6,1; las demás dejan -5,9 o peor); 26.Qh4 es la mejor (+5,9). Al final las blancas están por encima de +5.

export default {
  id: 'c74',
  numero: 74,
  titulo: 'Petrosian – Estrin',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Petrosian – Estrin',
      texto: '1968. Una torre y un alfil se sacrifican para atacar al rey.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c74-linea',
      titulo: 'Ataque por la columna h',
      cabecera: 'Petrosian – Estrin · 1968',
      fen: 'r2nk1nr/pppq1pbp/3pb1p1/1P2p3/2P5/2NP1NP1/P3PPBP/R1BQK2R w KQkq - 3 9',
      lado: 'w',
      final: 'abandono',
      intro: '1968: Tigran Petrosian, con blancas, ganó a Yakov Estrin en 26 jugadas. Empezamos en la jugada 9, de una Apertura Inglesa. Fíjate cómo las blancas abren la columna h y entregan una torre y un alfil para atacar al rey.',
      pasos: [
        {
          san: 'Ng5 e4',
          di: 'Petrosian lleva el caballo a g5, apuntando al alfil de e6. Las negras avanzan el peón de e4 para atacar el peón de d3.',
          hacer: [{ flecha: ['g5', 'e6'] }],
        },
        {
          san: 'Bb2 exd3',
          di: 'El alfil blanco se coloca en b2, en una diagonal larga. Las negras capturan el peón de d3.',
        },
        {
          san: 'Qxd3 a6',
          di: 'La dama recaptura en d3. Las negras atacan el peón de b5 con a6.',
        },
        {
          san: 'h4 axb5',
          di: 'El peón de h avanza: Petrosian ya piensa en atacar por la columna h. Las negras capturan el peón de b5.',
          hacer: [{ flecha: ['h2', 'h4'] }],
        },
        {
          san: 'cxb5 Ne7',
          di: 'Petrosian recaptura con el peón de c. El caballo negro sale a e7.',
        },
        {
          san: 'Qd2 O-O',
          di: 'La dama se pone en d2, desde donde mira el flanco del rey. Las negras enrocan, justo donde viene el ataque.',
          hacer: [{ flecha: ['d2', 'h6'] }],
        },
        {
          san: 'h5 gxh5',
          di: '¡El peón de h5 pide abrir la columna! Las negras lo capturan, pero Stockfish prefería h6, que era más segura.',
          hacer: [{ marcar: ['h5'], tipo: 'zona' }],
        },
        {
          san: 'Rxh5 Bf5',
          di: 'La torre captura en h5 y ya apunta a h7, el punto débil. Las negras defienden h7 con el alfil en f5.',
          hacer: [{ flecha: ['h5', 'h7'] }],
        },
        {
          san: 'Be4 Bg6',
          di: 'El alfil blanco va a e4 y ataca al alfil de f5. Las negras lo retiran a g6, justo delante de h7.',
        },
        {
          san: 'Rxh7 Bxh7',
          di: '¡Sacrificio de torre! La torre captura en h7. Si el alfil negro la toma, se quita de en medio y abre el camino al alfil blanco. Stockfish lo ve entre las mejores jugadas.',
          hacer: [{ marcar: ['h7'], tipo: 'objetivo' }],
        },
        {
          san: 'Bxh7+ Kh8',
          di: 'El alfil captura en h7 con jaque. El rey no puede tomarlo, porque el caballo de g5 lo protege. Esta jugada era claramente la mejor. El rey se va a h8.',
          hacer: [{ marcar: ['h7', 'g5'], tipo: 'sol' }],
        },
        {
          san: 'O-O-O Ng8',
          di: 'Petrosian enroca largo y su torre de a1 pasa a d1. Las negras devuelven el caballo a g8 para defender casillas del rey.',
        },
        {
          san: 'Rh1 Nh6',
          di: 'La otra torre llega a la columna h. Las negras colocan el caballo en h6 para cerrarle el paso.',
          hacer: [{ flecha: ['h1', 'h6'] }],
        },
        {
          san: 'Nd5 f6',
          di: 'El caballo de c3 salta a d5, una casilla muy fuerte. Las negras empujan el peón de f6 para atacar al caballo de g5.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'Ne4 Rxa2',
          di: 'El caballo de g5 se retira a e4, bien centrado. Las negras toman el peón de a2 con la torre y atacan al alfil de b2.',
        },
        {
          san: 'Rxh6 Bxh6',
          di: 'Otro sacrificio de torre: Rxh6 elimina al caballo que defendía. El alfil negro toma la torre.',
          hacer: [{ marcar: ['h6'], tipo: 'objetivo' }],
        },
        {
          san: 'Qxh6 Qg7',
          di: 'La dama recaptura en h6. Es la única jugada buena: las demás dejan a las blancas perdidas. Las negras ofrecen cambiar damas con Qg7.',
          hacer: [{ marcar: ['h6'], tipo: 'sol' }],
        },
        {
          san: 'Qh4',
          di: 'La dama se retira a h4 y, junto con el alfil de b2, apunta al peón de f6. Las blancas amenazan Bxf6+ y tienen ventaja decisiva. La partida terminó aquí con victoria de Petrosian: 1-0.',
          hacer: [{ flecha: ['h4', 'f6'] }, { flecha: ['b2', 'f6'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c74-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r2n1rk1/1ppqnpbp/3p2b1/1P4NR/4B3/2N3P1/PB1QPP2/R3K3 w Q - 3 18',
        objetivo: 'llega', pieza: 'h5', destino: 'h7', solucion: ['h5h7'],
        enunciado: 'Eres Petrosian. ¡Sacrifica la torre! Captura el peón de h7 con tu torre de h5.',
        explicacion: 'Rxh7: abre el camino al alfil. Stockfish lo ve entre las mejores.',
        pistas: { 'pieza-no-corresponde': 'Mueve la torre de h5.', 'no-cumple-objetivo': 'Lleva la torre de h5 a h7.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c74-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r2n1rk1/1ppqnpbb/3p4/1P4N1/4B3/2N3P1/PB1QPP2/R3K3 w Q - 0 19',
        objetivo: 'llega', pieza: 'e4', destino: 'h7', solucion: ['e4h7'],
        enunciado: 'Ahora captura el alfil de h7 con tu alfil de e4, ¡y da jaque!',
        explicacion: 'Bxh7+: el caballo de g5 lo protege. Es claramente la mejor jugada.',
        pistas: { 'pieza-no-corresponde': 'Mueve el alfil de e4.', 'no-cumple-objetivo': 'Lleva el alfil de e4 a h7.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c74-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '3n1r1k/1ppq3B/3p1p1b/1P1N4/4N3/6P1/rB1QPP2/2K5 w - - 0 25',
        objetivo: 'captura', destino: 'h6', solucion: ['d2h6'],
        enunciado: 'Captura el alfil de h6 con tu dama: es la única buena jugada.',
        explicacion: 'Qxh6: recapturas y mantienes el ataque. Cualquier otra deja a las blancas perdidas.',
        pistas: { 'no-cumple-objetivo': 'Tu dama de d2 puede capturar en h6.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Petrosian y Estrin!' },
  ],
};
