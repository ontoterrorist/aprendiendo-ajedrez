// Partida clásica 11: Capablanca – Tartakower, Nueva York 1924 (ronda 6, 1-0, 52 jugadas). Defensa Holandesa y un final ganado con paciencia.
// Fuente de las jugadas: base de datos de estudio "All Chess Openings a00 to a99" (a85.pgn, cabecera: New York, NY USA 1924, ronda 6, 1-0),
// buscada con tools/buscar-partida.mjs; el final (desde 35.Kg3) coincide con "Fundamental Chess Endings" (Müller y Lamprecht).
// Se muestran las primeras 30 jugadas. Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c11',
  numero: 11,
  titulo: 'Capablanca – Tartakower',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Capablanca – Tartakower',
      texto: 'Nueva York, 1924. Una partida tranquila que se gana con paciencia y una torre en la séptima fila.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c11-linea',
      titulo: 'La paciencia de Capablanca',
      cabecera: 'Capablanca – Tartakower · Nueva York, 1924',
      lado: 'w',
      intro: 'Capablanca lleva las blancas. La partida completa duró 52 jugadas y ganó él; aquí ves las primeras 30, hasta que su torre invade la séptima fila. Aquí no hay trucos: solo piezas bien puestas y mucha calma.',
      pasos: [
        {
          san: 'd4 e6',
          di: 'Capablanca abre con el peón de dama. Tartakower responde con e6, una jugada tranquila que abre camino a su alfil. Todavía nadie ataca a nadie.',
        },
        {
          san: 'Nf3 f5',
          di: 'Con f5 las negras eligen la Defensa Holandesa: el peón f vigila la casilla e4. A cambio, su rey queda con menos protección. Todo tiene su precio.',
        },
        {
          san: 'c4 Nf6',
          di: 'Las blancas suman otro peón en el centro (c4) y las negras sacan su caballo a f6. Sacar piezas pronto es la regla de oro del comienzo.',
        },
        {
          san: 'Bg5 Be7',
          di: 'El alfil sale a g5 y presiona al caballo de f6. Las negras lo protegen con Be7 y se preparan para enrocar.',
        },
        {
          san: 'Nc3 O-O',
          di: 'El caballo de b1 sale a c3 y mira el centro. Las negras enrocan: el rey se va a g8 y la torre queda lista en f8.',
        },
        {
          san: 'e3 b6',
          di: 'e3 abre el camino al alfil de f1. Con b6 las negras preparan su alfil en b7, desde donde mirará la gran diagonal hacia el rey blanco.',
        },
        {
          san: 'Bd3 Bb7',
          di: 'Bd3 presiona el peón f5 y deja listo el enroque. Bb7 pone el alfil negro en la gran diagonal: apunta a la casilla e4 y al flanco del rey blanco.',
        },
        {
          san: 'O-O Qe8',
          di: 'Los dos reyes enrocan. La dama negra se va a e8: desde ahí puede saltar a g6 o a h5 para atacar. Las blancas deben vigilar su flanco de rey.',
        },
        {
          san: 'Qe2 Ne4',
          di: 'La dama blanca se acerca al centro. El caballo negro se instala en e4, un puesto cómodo: lo apoya el peón de f5 y molesta a todas las piezas blancas.',
        },
        {
          san: 'Bxe7 Nxc3',
          di: 'El alfil blanco se come al alfil de e7. Las negras no recapturan enseguida: antes juegan Nxc3 y se llevan el caballo blanco. Una jugada intermedia.',
          hacer: [{ flecha: ['g5', 'e7'] }, { flecha: ['e4', 'c3'] }],
        },
        {
          san: 'bxc3 Qxe7',
          di: 'Se cambiaron alfiles y caballos. A las blancas les quedan dos peones en la columna c (doblados): parece un defecto, pero abren la columna b para sus torres.',
        },
        {
          san: 'a4 Bxf3',
          di: 'El peón a4 gana espacio en el flanco de dama. Las negras entregan su alfil por el caballo de f3: un cambio de piezas pequeñas.',
        },
        {
          san: 'Qxf3 Nc6',
          di: 'La dama recaptura y queda muy bien colocada, mirando el centro y la columna f. Las negras sacan el caballo a c6, que apunta a e5.',
        },
        {
          san: 'Rfb1 Rae8',
          di: 'Una torre blanca toma la columna b, que se abrió con el cambio. Las negras ponen su otra torre en e8, listas para jugar e5 y liberarse.',
        },
        {
          san: 'Qh3 Rf6',
          di: 'La dama sube a h3 y presiona el peón f5. Las negras lo defienden con la torre en f6, que además queda libre para ir a h6 a molestar a la dama.',
        },
        {
          san: 'f4 Na5',
          di: 'f4 es una jugada de control: impide para siempre el avance e5 de las negras. Su caballo se va a a5, al borde del tablero y lejos del rey. Mala señal.',
        },
        {
          san: 'Qf3 d6',
          di: 'La dama regresa a f3, un buen puesto de espera. Las negras avanzan d6 para guardar la casilla e5 y apoyar su centro.',
        },
        {
          san: 'Re1 Qd7',
          di: 'La torre va a e1 para apoyar la ruptura e4. Las negras colocan la dama en d7, desde donde cuida e6 y c7.',
        },
        {
          san: 'e4 fxe4',
          di: 'La ruptura e4 abre la columna e, donde ya están las torres. Se abre el juego cuando tus piezas están mejor puestas que las del rival.',
          hacer: [{ marcar: ['e4'], tipo: 'objetivo' }],
        },
        {
          san: 'Qxe4 g6',
          di: 'La dama recaptura en el centro y, con el alfil de d3, apunta hacia h7. Las negras juegan g6 para cerrar esa puerta.',
          hacer: [{ flecha: ['e4', 'h7'] }],
        },
        {
          san: 'g3 Kf8',
          di: 'g3 protege el peón f4 y deja al rey blanco bien resguardado. El rey negro se mueve a f8, un poco más cerca del centro y de sus torres.',
        },
        {
          san: 'Kg2 Rf7',
          di: 'El rey blanco se pone a salvo en g2. Las negras retiran su torre a f7 para defender la séptima fila.',
        },
        {
          san: 'h4 d5',
          di: 'El peón h avanza: las blancas quieren espacio en el flanco de rey y, más tarde, abrir la columna h. Las negras juegan d5 para apoyar su centro.',
        },
        {
          san: 'cxd5 exd5',
          di: 'Se cambian los peones del centro y la columna e queda abierta. La dama de e4 queda frente a la torre negra de e8.',
        },
        {
          san: 'Qxe8+ Qxe8',
          di: 'Las blancas cambian damas con jaque. En el final, el alfil blanco tendrá mucho más campo que el caballo negro de a5, que está en el borde.',
          hacer: [{ flecha: ['e4', 'e8'] }],
        },
        {
          san: 'Rxe8+ Kxe8',
          di: 'También se cambian las torres. Quedan alfil y torre contra caballo y torre. Un alfil con espacio vale más que un caballo arrinconado.',
        },
        {
          san: 'h5 Rf6',
          di: 'El peón h5 ataca a g6: las blancas quieren abrir la columna h para su torre. Las negras defienden con Rf6.',
        },
        {
          san: 'hxg6 hxg6',
          di: 'Cambio de peones en g6: la columna h queda abierta. ¡Una autopista para la torre blanca!',
          hacer: [{ marcar: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'h7'], tipo: 'zona' }],
        },
        {
          san: 'Rh1 Kf8',
          di: 'La torre blanca ocupa la columna abierta. El rey negro se acerca a f8, pero ya no puede evitar que la torre entre a su campo.',
        },
        {
          san: 'Rh7',
          di: 'Rh7: la torre se mete en la séptima fila y ataca los peones de a7 y c7. Una torre en la séptima es temible. Capablanca terminó ganando en la jugada 52.',
          hacer: [{ flecha: ['h7', 'c7'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c11-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '4r1k1/p1pq2pp/1p1ppr2/n4p2/P1PP1P2/2PBPQ2/6PP/R3R1K1 w - - 2 19',
        objetivo: 'llega', pieza: 'e3', destino: 'e4', solucion: ['e3e4'],
        enunciado: 'Tus torres están listas. ¡Rompe el centro con el peón de la columna e!',
        explicacion: 'e4 abre la columna e. Si toman, la dama recaptura en el centro.',
        pistas: { 'no-cumple-objetivo': 'El peón de e3 da un paso al frente, a la casilla e4.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c11-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '4rk2/p1pq1r1p/1p4p1/n2p4/P2PQP1P/2PB2P1/6K1/R3R3 w - - 0 25',
        objetivo: 'captura', destino: 'e8', solucion: ['e4e8'],
        enunciado: 'Tu dama mira la torre negra de e8. ¡Captúrala con jaque!',
        explicacion: 'Tras los cambios, tu alfil queda activo y el caballo negro en el borde.',
        pistas: { 'no-cumple-objetivo': 'Tu dama puede capturar en e8 y dar jaque.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c11-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '5k2/p1p5/1p3rp1/n2p4/P2P1P2/2PB2P1/6K1/7R w - - 2 30',
        objetivo: 'llega', pieza: 'h1', destino: 'h7', solucion: ['h1h7'],
        enunciado: 'Tu torre manda en la columna h. ¡Invade la séptima fila!',
        explicacion: 'Rh7 ataca los peones de a7 y c7. ¡Torre en la séptima!',
        pistas: { 'no-cumple-objetivo': 'La torre sube por la columna h hasta la séptima fila.' },
      },
    },
    { tipo: 'premio', texto: '¡Ganaste como Capablanca: con paciencia y una torre en la séptima!' },
  ],
};
