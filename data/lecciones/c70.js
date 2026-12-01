// Partida clásica 70: Tigran Petrosian – Boris Spassky, match por el Campeonato del Mundo, Moscú 1966 (PGN: "25th World Championship", fecha 1966.05.30), 1-0 en 41 jugadas. Defensa Nimzoindia (1.d4 Nf6 2.c4 e6 3.Nc3 Bb4).
// Elección documentada: Petrosian ganó con blancas dos partidas del match en el índice (30 de mayo y 3 de junio de 1966). Se eligió la del 30 de mayo porque enseña el plan completo: torres en la columna b,
// peón a5 para abrir la columna a y, al final, la dama que entra por e7 y una torre que da jaque. La del 3 de junio (1.d4 b5, 70 semijugadas) queda sin usar.
// Fuente de las jugadas: "1966 World Championship.pgn" (Mega Training Pack, World Championships Matches 1896 to 2012, ciclo 1964-66), 1-0 en 41 jugadas (acaba en 41.Qe6, así que las negras se rindieron).
// La línea empieza en la jugada 17 (tras 16...Rfe8), con fen, y llega hasta 41.Qe6 (25 pasos). Lleva el color del ganador: las blancas (lado 'w').
// Valoraciones con Stockfish (prof. 16): 21.Rb5 mejor (+0,61, la segunda +0,48); 31.Bxb6 no está entre las tres primeras (la posición estaba igualada, +0,2); 34.Qe7 mejor (+3,19 frente a +2,01); 38.Rb8+ mejor (+6,40 frente a +4,64);
// tras 41.Qe6 las negras están muy mal (+6,3).
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c70',
  numero: 70,
  titulo: 'Petrosian – Spassky',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Petrosian – Spassky',
      texto: 'Moscú, 1966. Un match por el título mundial: dos torres en la columna b y una dama que entra por e7.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c70-linea',
      titulo: 'Las torres en la columna b',
      cabecera: 'Petrosian – Spassky · Moscú, 1966 (Campeonato del Mundo)',
      fen: 'r3r1k1/pp1b1ppp/5n2/2p1q3/P7/2PBPP2/2Q3PP/R1B2RK1 w - - 1 17',
      lado: 'w',
      final: 'abandono',
      intro: 'Moscú, 1966: Tigran Petrosian jugó con blancas contra Boris Spassky en un match por el título mundial. Empezamos en la jugada 17. Fíjate cómo Petrosian pone sus torres en la columna b y espera el momento de atacar.',
      pasos: [
        {
          san: 'e4 c4',
          di: 'Petrosian pone el peón en e4 y toma el centro. Spassky avanza su peón a c4 y ataca el alfil de d3.',
          hacer: [{ marcar: ['e4'], tipo: 'sol' }],
        },
        {
          san: 'Be2 Be6',
          di: 'El alfil se retira a e2. Spassky pone su alfil en e6, una casilla activa en el centro.',
        },
        {
          san: 'Be3 Qc7',
          di: 'El alfil de c1 sale a e3. La dama negra se va a c7, a ver qué hacen las blancas.',
        },
        {
          san: 'Rab1 Nd7',
          di: 'Una torre blanca pasa a la columna b, donde ya no queda ningún peón blanco: es una ruta hacia el campo contrario. El caballo negro va a d7.',
          hacer: [{ marcar: ['b1'], tipo: 'sol' }],
        },
        {
          san: 'Rb5 b6',
          di: 'La torre entra en b5 y presiona el peón de b7. Es una jugada muy buena. Spassky avanza b6 para protegerlo.',
          hacer: [{ marcar: ['b5'], tipo: 'sol' }],
        },
        {
          san: 'Rfb1 Qc6',
          di: 'La otra torre también va a la columna b: dos torres presionan el peón de b6. La dama negra sale a c6.',
        },
        {
          san: 'Bd4 f6',
          di: 'El alfil ataca el peón de b6 desde d4. Spassky juega f6 para cerrar la diagonal grande del alfil.',
          hacer: [{ flecha: ['d4', 'b6'] }],
        },
        {
          san: 'Qa2 Kh8',
          di: 'La dama blanca se va a a2, para ayudar en el lado de la dama. Spassky mueve el rey a h8.',
        },
        {
          san: 'Bf1 h6',
          di: 'El alfil se retira a f1 y ahora ataca el peón de c4. Spassky juega h6 para dar aire a su rey.',
        },
        {
          san: 'h3 Rab8',
          di: 'El peón de h3 también le da aire al rey blanco. Spassky pone una torre en b8 para defender el peón de b7.',
        },
        {
          san: 'a5 Rb7',
          di: 'El peón de a avanza a a5 para atacar el peón de b6. Spassky protege con la torre en b7.',
          hacer: [{ flecha: ['a4', 'a5'] }],
        },
        {
          san: 'axb6 axb6',
          di: 'Petrosian cambia peones en b6. Así queda abierta la columna a, donde las torres negras se van a mover.',
        },
        {
          san: 'Qf2 Ra8',
          di: 'La dama blanca va a f2. La torre negra ocupa la columna a, que acaba de abrirse.',
        },
        {
          san: 'Qb2 Rba7',
          di: 'La dama vuelve a b2, y las torres negras se duplican en la columna a.',
        },
        {
          san: 'Bxb6 Ra2',
          di: 'El alfil captura el peón de b6, protegido por la torre de b5. La torre negra baja a a2 y ataca la dama blanca. Se vienen los golpes.',
          hacer: [{ marcar: ['b6'], tipo: 'x' }],
        },
        {
          san: 'Qb4 Rc2',
          di: 'La dama se pone a salvo en b4. La torre negra entra en c2 y ataca el peón de g2.',
        },
        {
          san: 'Bf2 Qc7',
          di: 'El alfil se retira a f2 y bloquea la fila 2, para cuidar a su rey. La dama negra va a c7.',
        },
        {
          san: 'Qe7 Bxh3',
          di: '¡Qe7! La dama entra en la fila 7 y presiona al caballo de d7. El motor la elige como mejor jugada. Spassky toma el peón de h3 con el alfil.',
          hacer: [{ marcar: ['e7'], tipo: 'sol' }],
        },
        {
          san: 'gxh3 Rxf2',
          di: 'El peón de g2 toma el alfil. La torre negra de c2 captura el alfil de f2.',
        },
        {
          san: 'Kxf2 Qh2+',
          di: 'El rey blanco toma la torre. La dama negra da jaque desde h2.',
        },
        {
          san: 'Bg2 Ne5',
          di: 'El alfil de f1 se pone en g2 y bloquea el jaque, y así protege al rey. El caballo negro salta a e5.',
          hacer: [{ marcar: ['g2'], tipo: 'sol' }],
        },
        {
          san: 'Rb8+ Rxb8',
          di: '¡Jaque con la torre! Es la mejor jugada: obliga a Spassky a cambiar torres y deja el rey negro solo.',
          hacer: [{ marcar: ['b8'], tipo: 'sol' }],
        },
        {
          san: 'Rxb8+ Kh7',
          di: 'La otra torre blanca recupera en b8, de nuevo con jaque. El rey negro va a h7.',
        },
        {
          san: 'Rd8 Ng6',
          di: 'La torre blanca pasa a d8 y mantiene encerrado al rey negro. El caballo negro va a g6.',
          hacer: [{ marcar: ['d8'], tipo: 'sol' }],
        },
        {
          san: 'Qe6',
          di: 'La dama blanca llega a e6, y el motor da una gran ventaja a las blancas. Las negras se rindieron.',
          hacer: [{ marcar: ['e6'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c70-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r3r1k1/ppqn1ppp/4b3/8/P1p1P3/2P1BP2/2Q1B1PP/1R3RK1 w - - 6 21',
        objetivo: 'llega', pieza: 'b1', destino: 'b5', solucion: ['b1b5'],
        enunciado: 'Eres Petrosian. Lleva tu torre de la columna b a b5, para presionar el peón de b7.',
        explicacion: 'Rb5: la torre entra por la columna b y presiona b7. Es una jugada muy buena.',
        pistas: { 'no-cumple-objetivo': 'Sube la torre de b1 por la columna b hasta b5.', 'pieza-no-corresponde': 'Usa la torre de b1.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c70-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r6k/2qn2p1/4bp1p/1R6/1Qp1P3/2P2P1P/2r2BP1/1R3BK1 w - - 5 34',
        objetivo: 'llega', pieza: 'b4', destino: 'e7', solucion: ['b4e7'],
        enunciado: 'Tu dama de b4 puede entrar en la fila 7 por la diagonal. ¡Llévala a e7!',
        explicacion: 'Qe7: la dama entra en la fila 7 y presiona al caballo. Es la mejor jugada.',
        pistas: { 'no-cumple-objetivo': 'Lleva la dama de b4 a e7 por la diagonal.', 'pieza-no-corresponde': 'Usa la dama.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c70-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r6k/4Q1p1/5p1p/1R2n3/2p1P3/2P2P1P/5KBq/1R6 w - - 3 38',
        objetivo: 'llega', pieza: 'b5', destino: 'b8', solucion: ['b5b8'],
        enunciado: 'El rey negro está en h8. ¡Da jaque con la torre de b5 en la fila 8!',
        explicacion: 'Rb8+: la torre da jaque y cambia torres. Es la mejor jugada.',
        pistas: { 'no-cumple-objetivo': 'Sube la torre de b5 hasta b8.', 'pieza-no-corresponde': 'Usa la torre de b5.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Petrosian y Spassky!' },
  ],
};
