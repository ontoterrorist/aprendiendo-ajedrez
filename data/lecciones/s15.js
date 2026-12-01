// Superaventura 15: Ataque de minoría.
// Idea: en el flanco donde tengo menos peones (aquí a y b contra a, b y c) los avanzo (b4, a4, b5) para cambiar peones y dejar un peón débil al rival.
// Partida real: Karpov – Ljubojevic, Linares, 1989, ronda 7 (1-0, 45 jugadas). Karpov lleva las blancas.
// Fuente de las jugadas: PGN "FSQueensGambit - Andrew Martin.pgn" (Everyman e-books de Eric). La misma partida aparece en "Karpov - Move by Move [Everyman 2015] - Collins Sam.pgn".
// El fragmento (jugadas 13 a 25) parte de la posición tras 12...Qxe7. Se contrastó con Stockfish: 13.b4, 14.a4, 20.b5, 21.axb5, 22.bxa6 y 25.Rc5 son las mejores o de las mejores; 23...Qd7 fue una imprecisión de las negras.
// Las explicaciones de Capi son originales (CC BY 4.0).

// Posición real tras 12...Qxe7: a la izquierda tengo a2 y b2; las negras tienen a7, b7 y c6.
const MINORIA = 'r1b1rnk1/pp2qppp/2p5/3p4/3Pn3/2NBPN2/PPQ2PPP/1R3RK1 w - - 0 13';

export default {
  id: 's15',
  numero: 15,
  titulo: 'Ataque de minoría',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Ataque de minoría',
      texto: 'Pocos peones contra muchos... ¡y aun así atacas! Así se deja un peón débil al rival.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: MINORIA,
      modo: 'suelta',
      pasos: [
        { di: 'Mira el flanco de dama (columnas a, b y c). Yo tengo dos peones: a2 y b2.', hacer: [{ marcar: ['a2', 'b2'], tipo: 'sol' }] },
        { di: 'Las negras tienen tres peones: a7, b7 y c6. Yo soy la minoría en ese lado.', hacer: [{ limpiar: true }, { marcar: ['a7', 'b7', 'c6'], tipo: 'x' }] },
        { di: 'Aun así, ataco con mis dos peones: primero b4, luego a4.', hacer: [{ limpiar: true }, { mover: ['b2', 'b4'] }, { mover: ['a2', 'a4'] }] },
        { di: 'Después avanzo b5 para cambiar peones.', hacer: [{ limpiar: true }, { mover: ['b4', 'b5'] }, { flecha: ['b5', 'c6'] }] },
        { di: 'Al cambiar, a las negras les queda un peón débil. Mis torres lo atacan por la columna abierta.', hacer: [{ limpiar: true }, { marcar: 'linea:c1-c7', tipo: 'pista' }] },
        { di: 'Es el ataque de minoría: avanzar los pocos peones para dejar un peón débil al rival.', hacer: [{ limpiar: true }, { marcar: ['a2', 'b2', 'b5'], tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's15-e1', tipo: 'toca', modo: 'ajedrez', fen: MINORIA,
        objetivo: 'toca', acepta: { lista: ['a2', 'b2'] }, solucion: ['a2', 'b2'],
        enunciado: 'Toca uno de mis dos peones del flanco de dama: los que van a atacar.',
        explicacion: 'Mis peones de a2 y b2 son la minoría: dos contra tres.',
        pistas: { 'toca-otra': 'Busca mis peones blancos en las columnas a y b.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's15-e2', tipo: 'mueve', modo: 'ajedrez', fen: MINORIA,
        objetivo: 'llega', pieza: 'b2', destino: 'b4', solucion: ['b2b4'],
        enunciado: 'Empieza el ataque de minoría: avanza el peón de b2 dos casillas.',
        explicacion: 'Karpov jugó b4. Es el primer paso del plan.',
        pistas: {
          'pieza-no-corresponde': 'Usa el peón de b2.',
          'no-cumple-objetivo': 'El peón avanza dos casillas, hasta la cuarta fila.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's15-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1b1rnk1/1p2qppp/p1p5/3p4/1P1Pn3/2NBPN2/P1Q2PPP/1R3RK1 w - - 0 14',
        objetivo: 'llega', pieza: 'a2', destino: 'a4', solucion: ['a2a4'],
        enunciado: 'Ahora trae el otro peón para apoyar a b5: avanza a2 dos casillas.',
        explicacion: 'Con a4, el peón prepara b5. Karpov jugó así.',
        pistas: {
          'pieza-no-corresponde': 'Usa el peón de a2.',
          'no-cumple-objetivo': 'El peón de a avanza dos casillas.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Con la partida de Karpov',
      ejercicios: [
        {
          id: 's15-e4', tipo: 'mueve', modo: 'ajedrez',
          fen: '3rr1k1/1p2qpp1/p1p3p1/8/PP1Pp3/4P3/2Q2PPP/1RR3K1 w - - 0 20',
          objetivo: 'llega', pieza: 'b4', destino: 'b5', solucion: ['b4b5'],
          enunciado: 'Partida real. ¡Es el momento! Avanza b5 para cambiar peones.',
          explicacion: 'b5 ataca a c6 y a a6. Karpov abrió así la columna c.',
          pistas: {
            'pieza-no-corresponde': 'Usa el peón de b4.',
            'no-cumple-objetivo': 'Un paso más con el peón de b.',
          },
        },
        {
          id: 's15-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: '3rr1k1/1p2qpp1/p5p1/1p6/P2Pp3/4P3/2Q2PPP/1RR3K1 w - - 0 21',
          objetivo: 'llega', pieza: 'a4', destino: 'b5', solucion: ['a4b5'],
          enunciado: 'Las negras tomaron en b5. Recaptura con el peón de a4.',
          explicacion: 'axb5 recupera el peón y ataca a a6. Así sigue el plan.',
          pistas: {
            'pieza-no-corresponde': 'Usa el peón de a4.',
            'no-cumple-objetivo': 'El peón de a4 captura en diagonal, en b5.',
          },
        },
        {
          id: 's15-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: '4r1k1/1p2qpp1/p2r2p1/1P6/3Pp3/4P3/2Q2PPP/1RR3K1 w - - 1 22',
          objetivo: 'llega', pieza: 'b5', destino: 'a6', solucion: ['b5a6'],
          enunciado: 'Cambia peones: captura en a6 con el peón de b5.',
          explicacion: 'Después de bxa6 bxa6, el peón negro de a6 queda aislado y débil.',
          pistas: {
            'pieza-no-corresponde': 'Usa el peón de b5.',
            'no-cumple-objetivo': 'El peón captura en diagonal, hacia a6.',
          },
        },
        {
          id: 's15-e7', tipo: 'toca', modo: 'ajedrez',
          fen: '4r1k1/4qpp1/p2r2p1/8/3Pp3/4P3/2Q2PPP/1RR3K1 w - - 0 23',
          objetivo: 'toca', acepta: { lista: ['a6'] }, solucion: ['a6'],
          enunciado: 'El plan funcionó. Toca el peón negro que quedó débil.',
          explicacion: 'El peón de a6 está solo, sin peones vecinos. ¡Es el blanco!',
          pistas: { 'toca-otra': 'Busca el peón negro que quedó aislado en el flanco de dama.' },
        },
        {
          id: 's15-e8', tipo: 'mueve', modo: 'ajedrez',
          fen: '4r1k1/3r1pp1/p5p1/8/3Pp3/4P3/5PPP/1RR3K1 w - - 0 25',
          objetivo: 'llega', pieza: 'c1', destino: 'c5', solucion: ['c1c5'],
          enunciado: 'Usa la columna c abierta: sube la torre de c1 a c5.',
          explicacion: 'Rc5 prepara Ra5 contra el peón débil. Karpov jugó así.',
          pistas: {
            'pieza-no-corresponde': 'Mueve la torre de c1.',
            'no-cumple-objetivo': 'La torre sube por la columna c hasta la quinta fila.',
          },
        },
      ],
    },
    // Línea final: Karpov – Ljubojevic, Linares 1989 (jugadas 13 a 25 de 45).
    {
      tipo: 'linea',
      id: 's15-linea',
      titulo: 'El ataque de Karpov',
      cabecera: 'Karpov – Ljubojevic · Linares, 1989',
      fen: 'r1b1rnk1/pp2qppp/2p5/3p4/3Pn3/2NBPN2/PPQ2PPP/1R3RK1 w - - 0 13',
      lado: 'w',
      intro: 'Karpov (blancas) jugó contra Ljubojevic en Linares, en 1989. Karpov tiene dos peones contra tres en el flanco de dama y los avanza. Vemos las jugadas 13 a 25 de 45. Karpov ganó.',
      pasos: [
        {
          san: 'b4 a6',
          di: 'Empieza el ataque de minoría: el peón de b2 avanza a b4. Las negras juegan a6.',
          hacer: [{ flecha: ['b2', 'b4'] }],
        },
        {
          san: 'a4 Bf5',
          di: 'El peón de a4 prepara b5. El alfil negro sale a f5.',
          hacer: [{ flecha: ['a2', 'a4'] }, { marcar: ['b5'], tipo: 'zona' }],
        },
        {
          san: 'Ne5 Rad8',
          di: 'El caballo blanco se instala en e5, en el centro. La torre negra va a d8.',
          hacer: [{ marcar: ['e5'], tipo: 'sol' }],
        },
        {
          san: 'Rfc1 Ng6',
          di: 'Las dos torres blancas se ponen en las columnas b y c, listas para cuando se abran. El caballo negro va a g6.',
          hacer: [{ marcar: ['b1', 'c1'], tipo: 'luz' }],
        },
        {
          san: 'Bxe4 Bxe4',
          di: 'Cambios: el alfil blanco toma el caballo de e4 y el alfil negro recaptura.',
        },
        {
          san: 'Nxe4 dxe4',
          di: 'El caballo de c3 toma en e4 y el peón negro de d5 recaptura.',
        },
        {
          san: 'Nxg6 hxg6',
          di: 'El caballo de e5 captura el caballo negro y el peón de h7 recaptura.',
        },
        {
          san: 'b5 cxb5',
          di: '¡Llegó el momento! El peón de b5 ataca a c6 y a a6. Las negras capturan en b5.',
          hacer: [{ flecha: ['b4', 'b5'] }, { marcar: ['c6', 'a6'], tipo: 'x' }],
        },
        {
          san: 'axb5 Rd6',
          di: 'El peón de a4 recaptura y ataca a a6. La torre negra va a d6 para proteger ese peón.',
          hacer: [{ flecha: ['b5', 'a6'] }, { flecha: ['d6', 'a6'] }],
        },
        {
          san: 'bxa6 bxa6',
          di: 'Se cambian los peones. El peón negro de a6 se queda solo y débil: ese es el resultado del ataque de minoría.',
          hacer: [{ marcar: ['a6'], tipo: 'objetivo' }],
        },
        {
          san: 'Qa4 Qd7',
          di: 'La dama blanca ataca a6. Las negras ofrecen cambiar las damas.',
          hacer: [{ flecha: ['a4', 'a6'] }],
        },
        {
          san: 'Qxd7 Rxd7',
          di: 'Se cambian las damas. Las torres blancas ocupan la columna c.',
          hacer: [{ marcar: ['b1', 'c1'], tipo: 'luz' }],
        },
        {
          san: 'Rc5 Ra7',
          di: 'La torre sube a c5 y prepara Ra5 contra el peón débil. Las negras lo defienden con la torre. Karpov ganó la partida.',
          hacer: [{ flecha: ['c5', 'a5'] }, { marcar: ['a6'], tipo: 'objetivo' }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes qué es un ataque de minoría y cómo deja un peón débil al rival!' },
  ],
};
