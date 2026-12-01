// Partida clásica 76: Bent Larsen – Boris Spassky, match URSS – Resto del Mundo, Belgrado 1970, 0-1 en 19 jugadas. Un ataque relámpago de las negras que acaba en mate con dama.
// Elección documentada: en el índice hay varias fichas de esta pareja y año; todas son la misma partida (la cabecera dice "Belgrade"/"Belgrad"/"Beograd", 1970, 0-1). La versión completa y corta (19 jugadas, mate con 19...Qh1#)
// viene de "The Masters - Boris Spassky - Master of Initiative" (Everyman 2006, Raetsky y Chetverik; archivo PGN de Everyman) y del PGN de "Understanding Opening Strategy" (Sipke Ernst, cabecera "URS vs World team match", 1970).
// Las dos coinciden en todas las jugadas; la lista de Sukhin trae el mismo golpe (Rh1, g2, Qh4+, gxf1=Q+). Se muestra la partida entera: es corta y cada paso tiene una idea clara.
// Lleva el color del ganador: las negras (lado 'b'). Los ejercicios son del lado negro, así que usan FEN volteado (colores cambiados).
// Valoraciones con Stockfish (prof. 16): 14...Rh1 mejor (+7,9 frente a +6,2 de la segunda); 16...Qh4+ mejor (mate en 5); 19...Qh1# mate.
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c76',
  numero: 76,
  titulo: 'Larsen – Spassky',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Larsen – Spassky',
      texto: 'Belgrado, 1970. Un peón de h que avanza, una torre que se sacrifica y un mate muy rápido.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c76-linea',
      titulo: 'Ataque relámpago',
      cabecera: 'Larsen – Spassky · Belgrado, 1970',
      lado: 'b',
      final: 'mate',
      intro: 'Belgrado, 1970: Bent Larsen jugó con blancas contra Boris Spassky, en un match entre la URSS y el Resto del Mundo. Ganaron las negras en solo 19 jugadas. Mira cómo los peones de la columna h abren el camino.',
      pasos: [
        {
          san: 'b3 e5',
          di: 'Larsen empieza con b3: el alfil saldrá por la diagonal larga. Spassky responde con el peón de e al centro, sin complicarse.',
        },
        {
          san: 'Bb2 Nc6',
          di: 'El alfil blanco ya mira hacia el centro y hacia el lado del rey negro. Spassky desarrolla su caballo y protege el peón de e5.',
          hacer: [{ flecha: ['b2', 'e5'] }],
        },
        {
          san: 'c4 Nf6',
          di: 'El peón de c4 controla el centro. Spassky saca el otro caballo a f6: más piezas en juego.',
        },
        {
          san: 'Nf3 e4',
          di: 'El caballo blanco ataca el peón de e5, pero Spassky no lo defiende: lo empuja a e4 y ataca al caballo de f3.',
          hacer: [{ marcar: ['e4'], tipo: 'sol' }],
        },
        {
          san: 'Nd4 Bc5',
          di: 'El caballo blanco se va a d4. Spassky saca su alfil a c5 y lo apunta contra ese caballo.',
          hacer: [{ flecha: ['c5', 'd4'] }],
        },
        {
          san: 'Nxc6 dxc6',
          di: 'Larsen cambia su caballo por el de c6. Spassky recupera con el peón de d, y así abre la columna d para su dama y sus torres.',
        },
        {
          san: 'e3 Bf5',
          di: 'e3 abre la diagonal del alfil de f1 y vigila d4. Spassky pone su alfil en f5, un puesto muy activo, desde donde protege el peón de e4.',
        },
        {
          san: 'Qc2 Qe7',
          di: 'La dama blanca sale a c2 y ataca al peón de e4. Spassky la pone a e7: protege su peón de e4 y mira hacia el lado del rey blanco.',
        },
        {
          san: 'Be2 O-O-O',
          di: 'Larsen saca su alfil. Spassky enroca largo: su rey se va al lado de la dama, lejos de donde él va a atacar.',
          hacer: [{ marcar: ['c8'], tipo: 'luz' }],
        },
        {
          san: 'f4 Ng4',
          di: 'f4 protege el avance, pero deja agujeros en el lado del rey blanco. El caballo negro salta a g4 y apunta a e3 y h2.',
          hacer: [{ marcar: ['g4'], tipo: 'sol' }],
        },
        {
          san: 'g3 h5',
          di: 'g3 saca al peón de g de su casilla y deja débiles f3 y h3. Spassky empieza su plan: el peón de h avanza para atacar.',
          hacer: [{ flecha: ['h7', 'h5'] }],
        },
        {
          san: 'h3 h4',
          di: 'h3 ataca al caballo de g4, pero Spassky no lo salva: empuja h4 y ataca el peón de g3. Los peones negros abren las columnas h y g.',
          hacer: [{ marcar: ['h4', 'g3'], tipo: 'zona' }],
        },
        {
          san: 'hxg4 hxg3',
          di: 'Larsen se lleva el caballo con el peón. Spassky captura g3 con su peón de h. La columna h queda abierta, y el rey blanco aún está en el centro.',
        },
        {
          san: 'Rg1 Rh1',
          di: 'Larsen ataca el peón de g3 con su torre. Spassky juega Rh1 y ofrece un cambio de torres: ¡quiere abrir la columna para su peón!',
          hacer: [{ marcar: ['h1'], tipo: 'sol' }],
        },
        {
          san: 'Rxh1 g2',
          di: 'Larsen se lleva la torre. Entonces g2: el peón negro ataca la torre de h1 y la casilla f1. Es el golpe de la partida.',
          hacer: [{ marcar: ['g2'], tipo: 'sol' }],
        },
        {
          san: 'Rf1 Qh4+',
          di: 'La torre se va a f1 para frenar el peón, pero Spassky da jaque con la dama: llega a h4 y ataca al rey blanco por la diagonal.',
          hacer: [{ flecha: ['e7', 'h4'] }],
        },
        {
          san: 'Kd1 gxf1=Q+',
          di: 'El rey se va a d1. Y el peón captura la torre y se corona de dama, ¡con jaque! Una dama nueva en el tablero.',
          hacer: [{ marcar: ['f1'], tipo: 'sol' }],
        },
        {
          san: 'Bxf1 Bxg4+',
          di: 'El alfil blanco recupera la dama nueva. Pero el alfil negro captura g4 y da jaque al rey por la diagonal g4-d1.',
          hacer: [{ flecha: ['g4', 'd1'] }],
        },
        {
          san: 'Be2 Qh1#',
          di: 'El alfil se interpone en e2, pero ¡Qh1 mate! La dama ataca por la fila 1 y el alfil de e2 está clavado por el alfil de g4: no puede ayudar. ¡Un ataque de peón, torre y dama!',
          hacer: [{ marcar: ['d1'], tipo: 'x' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c76-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rn2k1r1/pbqpb3/1p2p1P1/2p1Ppp1/2B2B2/2P5/PPP1QPP1/2KR3R w q - 1 14',
        objetivo: 'llega', pieza: 'h1', destino: 'h8', solucion: ['h1h8'],
        enunciado: 'Colores cambiados: eres Spassky, con blancas. Tu torre puede ir a h8 y atacar la torre rival. ¡Hazlo!',
        explicacion: 'Rh1 en la partida: la torre ofrece un cambio y abre el camino al peón de g.',
        pistas: { 'no-cumple-objetivo': 'Lleva tu torre de h1 hasta h8, a lo largo de la columna h.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c76-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rn2kr2/pbqpb1P1/1p2p3/2p1Ppp1/2B2B2/2P5/PPP1QPP1/2KR4 w q - 1 16',
        objetivo: 'llega', pieza: 'e2', destino: 'h5', solucion: ['e2h5'],
        enunciado: 'Colores cambiados: eres Spassky, con blancas. Lleva tu dama a h5 y da jaque.',
        explicacion: 'Qh4+ en la partida: el jaque es el mejor y lleva a un ataque muy fuerte.',
        pistas: { 'no-cumple-objetivo': 'Mueve tu dama de e2 a h5 por la diagonal.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c76-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rn1k4/pbqpb3/1p2p3/2p1PpBQ/2B5/2P5/PPP2PP1/2KR4 w - - 1 19',
        objetivo: 'mate1', solucion: ['h5h8'],
        enunciado: 'Colores cambiados: eres Spassky, con blancas. ¡Da mate en una jugada con tu dama!',
        explicacion: 'Qh1# en la partida: el alfil clava al otro alfil y el rey no tiene escapatoria.',
        pistas: { 'no-cumple-objetivo': 'Lleva la dama de h5 hasta h8: el alfil de g5 impide el bloqueo.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Larsen y Spassky!' },
  ],
};
