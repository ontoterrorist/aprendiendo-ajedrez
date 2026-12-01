// Partida clásica 98: Magnus Carlsen – Hikaru Nakamura, Wijk aan Zee 2011 (cabecera del PGN: "73rd Tata Steel GMA", 2011.01.23), 1-0, 37 jugadas (hasta 37.Re1+). Defensa Siciliana con enroques opuestos y un ataque de peones y torres contra el rey.
// Elección documentada: de las 9 partidas Carlsen–Nakamura de 2011 del índice (Monaco rápidas, Tata Steel, Kings Tournament, Final Masters, Tal Memorial, London Classic...) esta es la más didáctica: el rey blanco enroca largo, los peones g y h marchan,
// y el final trae tres golpes que un niño recuerda: Bxh6!, Qg6! y la coronación con jaque que abre la diagonal.
// Archivo fuente: carpeta "Opening Laboratory V1 to V9 / 8. Calculate Till Mate ... / Bonus-task3 / 10Carlsen / Carlsen.pgn" (cabecera "Carlsen, M. - Nakamura, Hi", 73rd Tata Steel GMA, 2011.01.23, 1-0, 73 plies).
// La línea empieza en la jugada 14 (tras 13...exf4, con fen) y llega hasta 37.Re1+ (24 pasos). No declaro 'final' porque el PGN no trae jugada de abandono. Lleva el color del ganador: las blancas ('w').
// Valoraciones con Stockfish (prof. 18): 29.Bxh6 mejor (+7,5 frente a +2,6 de la segunda); 32.Qg6 mejor (+9,9); 35.g8=Q+ (igual que g8=B+, +11,3; la tercera jugada, Rxf6+, deja solo +0,6).
// 27.Nd5 baja la ventaja de +2,1 a +1,3 pero tras 27...Bxd5 28.exd5 Qxd5 sube a +4,4; por eso la llamo valiente y no "mejor". 20.g6 es la segunda mejor (+1,8; la mejor era Qe1, +2,0): no digo que sea la mejor.
// En el ejercicio 1 uso 'llega' con pieza c1 porque Rxh6 también es legal; los otros ejercicios no tienen alternativa.

export default {
  id: 'c98',
  numero: 98,
  titulo: 'Carlsen – Nakamura',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Carlsen – Nakamura',
      texto: 'Wijk aan Zee, 2011. Peones que avanzan, torres que entran y un ataque que no se detiene.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c98-linea',
      titulo: 'El ataque contra el rey',
      cabecera: 'Carlsen – Nakamura · Wijk aan Zee, 2011',
      fen: 'r2q1rk1/1p1nbppp/pn1pb3/6P1/4Pp1P/1NN1B3/PPPQB3/R3K2R w KQ - 0 14',
      lado: 'w',
      intro: 'Wijk aan Zee, 2011: Magnus Carlsen jugó con blancas contra Hikaru Nakamura y ganó. Empezamos en la jugada 14 y vemos hasta la 37. Los dos reyes están en lados opuestos, así que los peones pueden marchar al ataque sin miedo.',
      pasos: [
        {
          san: 'Bxf4 Ne5',
          di: 'El alfil recupera el peón de f4. El caballo negro salta a e5, una casilla central muy cómoda.',
        },
        {
          san: 'O-O-O Rc8',
          di: 'Carlsen enroca largo: su rey va al lado de la dama y el rey negro queda en el otro lado. Así los peones blancos del lado del rey pueden avanzar a atacar.',
          hacer: [{ marcar: ['c1', 'g8'], tipo: 'zona' }],
        },
        {
          san: 'Kb1 Qc7',
          di: 'El rey blanco se esconde un paso más, en b1. La dama negra se pone en c7.',
        },
        {
          san: 'h5 Rfe8',
          di: 'El peón de h avanza hacia el rey negro. Nakamura mueve una torre a e8.',
          hacer: [{ flecha: ['h4', 'h5'] }],
        },
        {
          san: 'Ka1 Bf8',
          di: 'Otro paso de seguridad del rey: a1. El alfil negro vuelve a f8 para cuidar su casa.',
        },
        {
          san: 'Nd4 Qc5',
          di: 'El caballo salta a d4 y ataca al alfil de e6. La dama negra lo ataca a él, pero el caballo está bien protegido.',
          hacer: [{ flecha: ['d4', 'e6'] }],
        },
        {
          san: 'g6 Nec4',
          di: 'El peón de g avanza a g6, protegido por el peón de h5. Nakamura responde con un caballo a c4 que ataca a la dama blanca.',
          hacer: [{ flecha: ['c4', 'd2'] }],
        },
        {
          san: 'Bxc4 Nxc4',
          di: 'Carlsen cambia su alfil por un caballo. El otro caballo negro recupera en c4 y vuelve a atacar a la dama.',
        },
        {
          san: 'Qd3 fxg6',
          di: 'La dama blanca se va a d3. Nakamura se come el peón de g6 con el peón de f.',
        },
        {
          san: 'hxg6 h6',
          di: 'El peón de h5 recupera en g6. Nakamura mueve el peón de h para no sufrir con ese peón de g6.',
          hacer: [{ marcar: ['g6'], tipo: 'sol' }],
        },
        {
          san: 'Qg3 Qb6',
          di: 'La dama blanca baja a g3 y se une al ataque en la columna g. La dama negra se va a b6.',
        },
        {
          san: 'Bc1 Qa5',
          di: 'El alfil se pone en c1 y apunta al peón de h6. La dama negra ataca al caballo de c3.',
          hacer: [{ marcar: ['linea:c1-h6'], tipo: 'luz' }],
        },
        {
          san: 'Rdf1 Ne5',
          di: 'La torre blanca pasa a la columna f. El caballo negro vuelve a e5 y ataca al peón de g6.',
        },
        {
          san: 'Nd5 Bxd5',
          di: 'Carlsen ofrece su caballo en d5 para abrir líneas. Si el alfil lo toma, el peón de e4 podrá recapturar.',
          hacer: [{ marcar: ['d5'], tipo: 'zona' }],
        },
        {
          san: 'exd5 Qxd5',
          di: 'El peón recupera en d5 y la dama negra se come ese peón. Pero ahora el alfil de c1 apunta a h6 y el ataque está listo.',
        },
        {
          san: 'Bxh6 gxh6',
          di: '¡Bxh6! El alfil se sacrifica en h6. Si el peón lo captura, el peón blanco de g6 queda libre y puede correr hacia g7.',
          hacer: [{ marcar: ['h6'], tipo: 'x' }],
        },
        {
          san: 'g7 Be7',
          di: 'El peón llega a g7 y ataca al alfil de f8. El alfil se va a e7.',
          hacer: [{ marcar: ['g7'], tipo: 'sol' }],
        },
        {
          san: 'Rxh6 Nf7',
          di: 'La torre se come el peón de h6. Nakamura mueve el caballo a f7: ataca a la torre y cubre la casilla h8.',
        },
        {
          san: 'Qg6 Nxh6',
          di: '¡Qg6! Un golpe silencioso: la dama ataca al caballo y amenaza llevar el ataque a h8. Nakamura se lleva la torre.',
          hacer: [{ marcar: ['g6'], tipo: 'sol' }],
        },
        {
          san: 'Qxh6 Bf6',
          di: 'La dama recupera en h6 y amenaza ir a h8 con jaque. El alfil de f6 se pone en la diagonal, en el camino de la dama.',
        },
        {
          san: 'Qh8+ Kf7',
          di: 'La dama da jaque en h8. El rey negro se mueve a f7, pero el peón blanco de g7 está listo.',
        },
        {
          san: 'g8=Q+ Rxg8',
          di: '¡El peón corona con jaque! La torre negra tiene que tomarla. Pero el peón salió de g7 y la dama de h8 quedó con la diagonal libre.',
          hacer: [{ flecha: ['h8', 'f6'] }],
        },
        {
          san: 'Qxf6+ Ke8',
          di: 'La dama se come el alfil de f6 con jaque. Las blancas ganaron una pieza y el rey negro queda desprotegido.',
          hacer: [{ marcar: ['f6'], tipo: 'x' }],
        },
        {
          san: 'Re1+',
          di: 'Una torre sube a la columna e con jaque. Aquí termina la partida que tenemos: ganó Carlsen.',
          hacer: [{ marcar: ['e1'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c98-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '2r1rbk1/1p4p1/p2p2Pp/3qn3/3N4/6Q1/PPP5/K1B2R1R w - - 0 29',
        objetivo: 'llega', pieza: 'c1', destino: 'h6', solucion: ['c1h6'],
        enunciado: 'Eres Carlsen. Tu alfil de c1 puede sacrificarse en h6 para abrir el ataque. ¡Hazlo!',
        explicacion: 'Bxh6: el golpe del ataque. Es la mejor jugada para el motor, con mucha ventaja.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el alfil de c1.',
          'no-cumple-objetivo': 'Lleva el alfil de c1 a h6.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c98-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '2r1r1k1/1p2bnP1/p2p3R/3q4/3N4/6Q1/PPP5/K4R2 w - - 1 32',
        objetivo: 'llega', pieza: 'g3', destino: 'g6', solucion: ['g3g6'],
        enunciado: 'Eres Carlsen. Tu torre de h6 está atacada. ¡Sube la dama a g6, una jugada muy fuerte!',
        explicacion: 'Qg6: la dama ataca al caballo y amenaza h8. Es la mejor jugada para el motor.',
        pistas: {
          'pieza-no-corresponde': 'Mueve la dama de g3.',
          'no-cumple-objetivo': 'Lleva la dama de g3 a g6.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c98-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '2r1r2Q/1p3kP1/p2p1b2/3q4/3N4/8/PPP5/K4R2 w - - 3 35',
        objetivo: 'corona', solucion: ['g7g8q'],
        enunciado: 'Eres Carlsen. Tu peón de g7 está a un paso de coronar con jaque. ¡Corónalo!',
        explicacion: 'g8=Q+: la torre captura, y la dama de h8 gana el alfil de f6 con jaque.',
        pistas: { 'no-cumple-objetivo': 'Avanza el peón de g7 a g8 y elige dama.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces el ataque de Carlsen contra Nakamura!' },
  ],
};
