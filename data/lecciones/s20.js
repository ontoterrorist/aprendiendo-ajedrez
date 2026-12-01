// Superaventura 20: Torre en séptima.
// Idea: una torre en la fila 7 (la 2 para las negras) ataca peones desde atrás y deja al rey rival encerrado en la última fila.
// Línea: Fischer – Petrosian, final de Candidatos (partida 7), Buenos Aires, 19-10-1971. Fragmento desde la jugada 23 hasta la 34.
// Fuente de las jugadas: "1971 Candidates Matches.pgn" (Mega Training Pack / World Championships - Database, ciclo 1970-72).
// Los FEN de los ejercicios salen de esa misma partida (comprobados con evaluar.mjs); los dos ejercicios de reconocimiento
// con tableros sencillos son posiciones de enseñanza. Las explicaciones de Capi son originales (CC BY 4.0).

const REY_ENCERRADO = '4k3/1R3ppp/8/8/8/8/5PPP/6K1 w - - 0 1';
const COME_EN_7 = '6k1/1p3ppp/8/8/8/8/5PPP/1R4K1 w - - 0 1';
const PEONES_EN_7 = '5k2/1R3p1p/8/8/8/8/5PPP/6K1 w - - 0 1';

export default {
  id: 's20',
  numero: 20,
  titulo: 'Torre en séptima',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Torre en séptima',
      texto: 'Una torre en la fila 7 es como un lobo en el corral de los peones. ¡Aprende a mandarla allí!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: REY_ENCERRADO,
      modo: 'suelta',
      pasos: [
        { di: 'Mira la fila 7. Es donde los negros guardan sus peones.', hacer: [{ marcar: 'fila:7', tipo: 'zona' }] },
        { di: 'Tu torre llega a b7 y vigila toda la fila.', hacer: [{ limpiar: true }, { marcar: 'b7', tipo: 'sol' }, { flecha: ['b7', 'f7'] }] },
        { di: 'Ataca los peones por detrás. Los peones no se cuidan entre ellos si están lado a lado.', hacer: [{ marcar: ['f7', 'g7', 'h7'], tipo: 'objetivo' }] },
        { di: 'Y el rey negro no puede subir a d7 ni a e7: la torre las vigila.', hacer: [{ limpiar: true }, { marcar: ['d7', 'e7'], tipo: 'x' }, { marcar: 'e8', tipo: 'sol' }] },
        { di: 'Rey encerrado y peones en peligro. ¡Por eso la séptima es tan buena!', hacer: [{ limpiar: true }, { marcar: 'fila:7', tipo: 'pista' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's20-e1', tipo: 'toca', modo: 'ajedrez', fen: PEONES_EN_7,
        objetivo: 'toca', acepta: { lista: ['f7', 'h7'] }, solucion: ['f7'],
        enunciado: 'Toca el peón negro que tu torre de b7 ataca primero.',
        explicacion: 'La torre ve la fila 7. El primer peón que se encuentra es el de f7.',
        pistas: { 'toca-otra': 'Sigue la fila 7 desde tu torre hacia la derecha. ¿Qué peón aparece primero?' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's20-e2', tipo: 'mueve', modo: 'ajedrez', fen: COME_EN_7,
        objetivo: 'captura', destino: 'b7', solucion: ['b1b7'],
        enunciado: 'Tu torre puede ir a la fila 7 comiendo un peón. ¡Cómelo!',
        explicacion: 'El rey está lejos y nadie defiende ese peón. La torre queda en séptima.',
        pistas: {
          'pieza-no-corresponde': 'Tu torre sube por la columna b. ¿Qué peón negro está al final?',
          'no-cumple-objetivo': 'Busca el peón negro que está en tu misma columna.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's20-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r4k2/5ppp/p2r1n2/3pR3/1P6/3B1P2/P5PP/2R3K1 w - - 2 24',
        objetivo: 'llega', pieza: 'c1', destino: 'c7', solucion: ['c1c7'],
        enunciado: 'La columna c está libre. Sube tu torre hasta la fila 7.',
        explicacion: 'Rc7: así jugó Fischer. La torre ataca el peón de f7.',
        pistas: {
          'pieza-no-corresponde': 'Usa la torre de c1: sube recto por la columna c.',
          'no-cumple-objetivo': 'Sube la torre hasta la fila 7, la penúltima del tablero.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's20-e4', tipo: 'toca', modo: 'ajedrez',
        fen: 'r4k2/2R1R3/p2r2p1/3n1p2/1P1p1P1p/3B4/P2K2PP/8 w - - 4 32',
        objetivo: 'toca', acepta: { lista: ['c7', 'e7'] }, solucion: ['c7'],
        enunciado: 'Dos torres blancas están en la fila 7. Toca la de la izquierda.',
        explicacion: 'Las torres de c7 y e7 vigilan toda la fila. Se protegen entre ellas.',
        pistas: { 'toca-otra': 'Busca las torres blancas en la fila 7, la penúltima. Una es de la columna c.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Torres en la fila 7',
      ejercicios: [
        {
          id: 's20-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r4k2/2R5/pn1r2p1/5p2/1P1p1P1p/3B4/P2KR1PP/8 w - - 2 31',
          objetivo: 'llega', pieza: 'e2', destino: 'e7', solucion: ['e2e7'],
          enunciado: 'Ya tienes una torre en séptima. Lleva la otra con ella.',
          explicacion: 'Dos torres juntas en la fila 7 son muy difíciles de parar.',
          pistas: {
            'pieza-no-corresponde': 'Mueve la torre que aún no está en la fila 7.',
            'no-cumple-objetivo': 'Sube la torre de e2 por su columna hasta la fila 7.',
          },
        },
        {
          id: 's20-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r4k2/2R1R3/p2r2p1/3n1p2/1P1p1P1p/3B4/P2K2PP/8 w - - 4 32',
          objetivo: 'llega', pieza: 'e7', destino: 'f7', solucion: ['e7f7'],
          enunciado: 'Da jaque al rey negro con una torre, sin salir de la fila 7.',
          explicacion: 'Rf7+ amenaza al rey y la otra torre guarda a la de f7.',
          pistas: {
            'pieza-no-corresponde': 'Mueve la torre de e7 a un lado, por la misma fila.',
            'no-cumple-objetivo': 'El rey negro está en f8. Pon la torre en su columna, pero en la fila 7.',
          },
        },
        {
          id: 's20-e7', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r3k3/2R2R2/p2r2p1/3n1p2/1P1p1P1p/3B4/P2K2PP/8 w - - 6 33',
          objetivo: 'llega', pieza: 'c7', destino: 'b7', solucion: ['c7b7'],
          enunciado: 'El rey está encerrado en la última fila. Mueve la torre de c7 a b7.',
          explicacion: 'La torre cambia de casilla sin dejar la fila 7. El rey sigue encerrado.',
          pistas: {
            'pieza-no-corresponde': 'Mueve la torre de c7, una casilla a la izquierda.',
            'no-cumple-objetivo': 'Sigue en la fila 7: ve a la casilla b7.',
          },
        },
      ],
    },
    // Fragmento de la partida 7 de la final de Candidatos 1971 (Buenos Aires). Posición inicial: tras 22...Rd7 (jugada 23 de las blancas).
    {
      tipo: 'linea',
      id: 's20-linea',
      titulo: 'Fischer manda la torre a la séptima',
      cabecera: 'Fischer – Petrosian · final de Candidatos (partida 7), Buenos Aires, 1971',
      fen: 'r4k2/3r1ppp/p4n2/3pR3/1P6/3B1P2/P5PP/R5K1 w - - 0 23',
      lado: 'w',
      final: 'abandono',
      intro: 'Una partida real: Robert Fischer (blancas) contra Tigran Petrosian, octubre de 1971 en Buenos Aires. Empezamos en la jugada 23 y vemos cómo las torres blancas se instalan en la fila 7 hasta que las negras se rinden.',
      pasos: [
        {
          san: 'Rc1 Rd6',
          di: 'Fischer lleva su torre de a1 a c1. La columna c no tiene ningún peón, ¡es una autopista libre!',
          hacer: [{ marcar: 'columna:c', tipo: 'pista' }, { flecha: ['a1', 'c1'] }],
        },
        {
          san: 'Rc7 Nd7',
          di: 'La torre sube por la columna c hasta la fila 7. Desde allí vigila los peones negros de f7, g7 y h7. El caballo negro se mete en d7 para estorbarla.',
          hacer: [{ flecha: ['c1', 'c7'] }, { marcar: 'c7', tipo: 'sol' }],
        },
        {
          san: 'Re2 g6',
          di: 'La otra torre blanca se va a e2: pronto se unirá a la primera. Las negras mueven el peón de g.',
          hacer: [{ flecha: ['e5', 'e2'] }],
        },
        {
          san: 'Kf2 h5',
          di: 'El rey blanco se acerca al centro. Las negras avanzan el peón de h, pero la torre blanca sigue en su séptima.',
        },
        {
          san: 'f4 h4',
          di: 'Las blancas avanzan el peón de f. Las negras siguen con su peón de h.',
        },
        {
          san: 'Kf3 f5',
          di: 'El rey blanco sigue avanzando hacia el centro. Las negras ponen un peón en f5, frente al peón blanco de f4.',
        },
        {
          san: 'Ke3 d4+',
          di: 'El rey blanco llega a e3. El peón negro da jaque al avanzar a d4.',
          hacer: [{ flecha: ['d5', 'd4'] }],
        },
        {
          san: 'Kd2 Nb6',
          di: 'El rey se aparta a d2. El caballo negro se va a b6 y deja libre la casilla d7.',
          hacer: [{ flecha: ['d7', 'b6'] }, { marcar: 'd7', tipo: 'luz' }],
        },
        {
          san: 'Ree7 Nd5',
          di: 'Ahora sí: la segunda torre sube a e7. Dos torres juntas en la fila 7, una guarda a la otra.',
          hacer: [{ flecha: ['e2', 'e7'] }, { marcar: 'linea:c7-e7', tipo: 'pista' }],
        },
        {
          san: 'Rf7+ Ke8',
          di: 'Jaque desde f7. El rey negro corre a e8: sigue encerrado en la última fila.',
          hacer: [{ flecha: ['e7', 'f7'] }, { marcar: 'e8', tipo: 'x' }],
        },
        {
          san: 'Rb7 Nxb4',
          di: 'La torre de c7 pasa a b7, sin salir de la fila 7. El caballo negro come el peón de b4.',
          hacer: [{ flecha: ['c7', 'b7'] }],
        },
        {
          san: 'Bc4',
          di: 'El alfil blanco sale a c4. Las negras se rinden: las torres de la fila 7 pesan demasiado. Ya sabes cómo se usa una torre en séptima.',
          hacer: [{ flecha: ['d3', 'c4'] }, { marcar: 'fila:7', tipo: 'pista' }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes mandar la torre a la séptima!' },
  ],
};
