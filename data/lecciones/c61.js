// Partida clásica 61: Vasily Smyslov – Samuel Reshevsky, Torneo de Candidatos, Zúrich 1953 (cabecera del PGN: 1953.10.14), 1-0 en 56 jugadas. Apertura inglesa; gana el peón pasado en la columna e.
// Elección documentada: de los tres duelos del índice, el de 1953.09.15 es tablas (Reshevsky – Smyslov, 19 jugadas) y otro es un fragmento sin cabecera completa (Opening Laboratory, 28 jugadas, con las mismas jugadas finales).
// La partida elegida es la de 56 jugadas, del archivo "1953 Candidates Tournament - Zuerich.pgn" (carpeta 1952-54 World Championship cycle de Eric). Las jugadas 33 a 56 coinciden con el fragmento de Opening Laboratory.
// La línea empieza en la jugada 33 (tras 32...Nh5), con fen, y llega a 56.Bg6 (24 pasos). Lleva el color del ganador: las blancas (lado 'w'). Final 'abandono': la cabecera marca 1-0 y la última jugada del PGN es 56.Bg6.
// Valoraciones con Stockfish (prof. 16): 35.g4 mejor (+1,99 frente a +0,99); 37.Qh4+ mejor (+1,97 frente a +1,04); 46.Rg6 mejor (+2,32); 51.e7+ mejor (+7,51 frente a +4,63). En la jugada 43 el motor prefiere Qg4 (+3,23), pero Qxf4 también deja ventaja clara.
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c61',
  numero: 61,
  titulo: 'Smyslov – Reshevsky',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Smyslov – Reshevsky',
      texto: 'Zúrich, 1953. Un ataque al rey, peones de más y un peón que llega a la séptima fila.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c61-linea',
      titulo: 'Un peón que llega a la séptima',
      cabecera: 'Smyslov – Reshevsky · Torneo de Candidatos, Zúrich 1953',
      fen: '3rr3/2q2ppk/1p1p2p1/p1n1p2n/2P1P3/1P2BPP1/P3RQBP/3R2K1 w - - 19 33',
      lado: 'w',
      final: 'abandono',
      intro: 'Zúrich, 1953: Vasily Smyslov llevó las blancas contra Samuel Reshevsky y ganó. La partida duró 56 jugadas; nosotros vemos desde la 33 hasta el final. Fíjate en cómo abre el rey negro y cómo gana peones.',
      pasos: [
        {
          san: 'Rc2 f5',
          di: 'Smyslov coloca la torre en c2, lista para ir a donde haga falta. Reshevsky avanza el peón de f para abrir el juego y dar vida a sus piezas.',
        },
        {
          san: 'exf5 gxf5',
          di: 'Las blancas capturan y las negras recapturan con el peón de g. Ahora los peones delante del rey negro están rotos, y eso es una debilidad.',
          hacer: [{ marcar: ['g7', 'h7'], tipo: 'zona' }],
        },
        {
          san: 'g4 Nf4',
          di: '¡g4! El peón ataca a la vez al peón de f5 y al caballo de h5. El caballo salta a f4, una casilla fuerte, pero ahora está lejos de su rey.',
          hacer: [{ flecha: ['g3', 'g4'] }, { marcar: ['f4'], tipo: 'objetivo' }],
        },
        {
          san: 'Bxf4 exf4',
          di: 'Smyslov cambia su alfil por el caballo. Así quita a un defensor del rey negro. Las negras recuperan con el peón de e, y se abre la columna e.',
        },
        {
          san: 'Qh4+ Kg8',
          di: 'Jaque a lo largo de la columna h: el caballo que protegía esa zona ya no está. El rey negro se va a g8, pero sigue muy expuesto.',
          hacer: [{ flecha: ['f2', 'h4'] }],
        },
        {
          san: 'gxf5 d5',
          di: 'El peón de g toma en f5 y las blancas ya tienen un peón de más. Reshevsky contraataca en el centro con d5.',
          hacer: [{ marcar: ['f5'], tipo: 'sol' }],
        },
        {
          san: 'cxd5 Qe5',
          di: 'Smyslov se lleva otro peón: ya tiene dos de más. La dama negra salta al centro y apunta a los peones blancos de d5 y f5.',
          hacer: [{ marcar: ['d5', 'f5'], tipo: 'objetivo' }],
        },
        {
          san: 'Rcd2 Rd6',
          di: 'Las dos torres blancas se ponen en la columna d para proteger el peón de d5. La torre negra viene a d6 y también lo ataca.',
        },
        {
          san: 'Rd4 Qe3+',
          di: 'La torre en d4 protege a d5 y de paso ataca el peón de f4. La dama negra da jaque en e3 para ganar tiempo.',
          hacer: [{ marcar: ['d4'], tipo: 'sol' }],
        },
        {
          san: 'Kh1 Re5',
          di: 'El rey blanco se esconde en h1, fuera del jaque. La otra torre negra va a e5 para apretar los peones de d5 y f5.',
        },
        {
          san: 'Qxf4 Qxf4',
          di: 'Smyslov toma el peón de f4 y ofrece cambiar damas. Con menos piezas grandes en el tablero, sus peones de más pesarán mucho.',
        },
        {
          san: 'Rxf4 Re2',
          di: 'Con las damas fuera, las blancas tienen tres peones más. Reshevsky busca actividad: su torre entra en la fila 2 y ataca el alfil y los peones blancos.',
          hacer: [{ marcar: ['e2'], tipo: 'zona' }],
        },
        {
          san: 'Rg4 Kf8',
          di: 'La torre en g4 protege al alfil de g2 y se pone en la columna g. El rey negro se acerca al centro: en el final el rey también es una pieza activa.',
        },
        {
          san: 'Rg6 Nb7',
          di: 'Rg6 ataca la torre de d6, y el caballo negro se retira a b7 justo para protegerla. Las negras solo pueden defenderse.',
          hacer: [{ flecha: ['g4', 'g6'] }],
        },
        {
          san: 'Re6 Rxa2',
          di: 'La torre se pone en e6, delante de los peones, y propone cambiar una torre. Reshevsky toma el peón de a2 para no quedarse solo defendiendo.',
        },
        {
          san: 'f4 Rb2',
          di: 'El peón avanza a f4 y vigila las casillas e5 y g5. La torre negra sigue buscando peones, pero las blancas tienen otro plan: la columna e.',
        },
        {
          san: 'Rde1 Rxe6',
          di: 'Las dos torres blancas se ponen en la columna e. Las negras cambian torres en e6.',
        },
        {
          san: 'dxe6 Nd6',
          di: 'El peón de d5 captura y queda en e6: ahora es un peón pasado, sin peones negros que lo detengan. El caballo se pone en d6 para vigilarlo.',
          hacer: [{ marcar: ['e6'], tipo: 'sol' }],
        },
        {
          san: 'e7+ Kf7',
          di: '¡e7! El peón da jaque al rey en f8. Las negras no pueden capturarlo porque la torre de e1 lo protege. El rey se mueve a f7.',
          hacer: [{ flecha: ['e6', 'e7'] }, { marcar: ['e7'], tipo: 'sol' }],
        },
        {
          san: 'Bd5+ Ke8',
          di: 'El alfil sale de su rincón y da jaque. El rey negro se va a e8, junto al peón, que sigue protegido por la torre.',
        },
        {
          san: 'Bc6+ Kf7',
          di: 'Otro jaque, ahora desde c6. Cada jaque obliga al rey a moverse y deja libre el camino del peón hacia la octava fila.',
          hacer: [{ flecha: ['d5', 'c6'] }],
        },
        {
          san: 'e8=Q+ Nxe8',
          di: '¡Corona el peón! El caballo captura a la dama nueva y queda en e8, justo en la mira del alfil.',
          hacer: [{ marcar: ['e8'], tipo: 'objetivo' }],
        },
        {
          san: 'Bxe8+ Kf6',
          di: 'El alfil captura el caballo y da jaque. La torre de e1 lo protege, así que el rey no puede tomarlo. Las blancas ganaron una pieza.',
          hacer: [{ marcar: ['e8'], tipo: 'sol' }],
        },
        {
          san: 'Bg6',
          di: 'El alfil va a g6 y protege el peón de f5. Las blancas tienen torre y alfil contra solo una torre. La partida terminó 1-0.',
          hacer: [{ marcar: ['g6'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c61-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '3rr3/2q3pk/1p1p4/p1n1pp1n/2P5/1P2BPP1/P1R2QBP/3R2K1 w - - 0 35',
        objetivo: 'llega', pieza: 'g3', destino: 'g4', solucion: ['g3g4'],
        enunciado: 'Eres Smyslov. Empuja el peón de g3 para atacar a la vez el peón de f5 y el caballo.',
        explicacion: 'g4: ataca el peón de f5 y el caballo de h5 al mismo tiempo.',
        pistas: { 'no-cumple-objetivo': 'Mueve el peón de g3 una casilla hacia delante.', 'pieza-no-corresponde': 'Usa el peón de la columna g.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c61-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '3rr3/2q3pk/1p1p4/p1n2p2/2P2pP1/1P3P2/P1R2QBP/3R2K1 w - - 0 37',
        objetivo: 'llega', pieza: 'f2', destino: 'h4', solucion: ['f2h4'],
        enunciado: 'El caballo que protegía al rey negro ya no está. ¡Da jaque con la dama en h4!',
        explicacion: 'Qh4+: el rey negro está sin escudo y la dama lo persigue.',
        pistas: { 'no-cumple-objetivo': 'Lleva la dama de f2 a h4.', 'pieza-no-corresponde': 'Usa la dama.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c61-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '5k2/6p1/1p1nP3/p4P2/5P2/1P6/1r4BP/4R2K w - - 1 51',
        objetivo: 'llega', pieza: 'e6', destino: 'e7', solucion: ['e6e7'],
        enunciado: 'Tu peón de e6 está libre y la torre lo protege. ¡Avanza con jaque!',
        explicacion: 'e7+: el peón da jaque, la torre lo protege y ya mira a la octava fila.',
        pistas: { 'no-cumple-objetivo': 'Empuja el peón de e6 una casilla.', 'pieza-no-corresponde': 'Usa el peón de e6.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Smyslov y Reshevsky!' },
  ],
};
