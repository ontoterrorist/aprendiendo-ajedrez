// Partida clásica 48: José Raúl Capablanca – Rudolf Spielmann, Nueva York 1927 (PGN: "Capablanca, J. - Spielmann, R.", evento "New York", 1927.??.??), 1-0 en 26 jugadas.
// Elección documentada: Capablanca deja a propósito un alfil colgando (18.axb5 Qxg5) y recupera todo con un peón de a muy peligroso. Es una idea que se ve y se recuerda.
// Fuente de las jugadas: PGN "Chess Secrets - The Giants of Strategy" (Neil McDonald, Everyman 2007), 26 jugadas; el PGN termina en 26.exf4 con resultado 1-0 (se declara abandono).
// Comprobado con Stockfish (prof. 18): 18.axb5 es la mejor (+3.8 para las blancas), 21.Qc7 es la mejor (+4.6), 23.Reb1 es la mejor (+7.8) y 23.Rab1 también es muy buena (+6.9).
// 18.Bf4 (variante) es jugable pero deja el juego casi igual (+0.55).
// Lleva el color del ganador: las blancas (lado 'w'). Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c48',
  numero: 48,
  titulo: 'Capablanca – Spielmann',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Capablanca – Spielmann',
      texto: 'Nueva York, 1927. Un alfil que se deja colgado y un peón que corre hacia la coronación.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c48-linea',
      titulo: 'El peón de la columna a',
      cabecera: 'Capablanca – Spielmann · Nueva York, 1927',
      lado: 'w',
      final: 'abandono',
      intro: 'En Nueva York, en 1927, José Raúl Capablanca ganó con blancas a Rudolf Spielmann en 26 jugadas. Fíjate en el golpe del medio: Capablanca deja un alfil sin proteger porque su peón de la columna a vale más.',
      pasos: [
        {
          san: 'd4 d5 Nf3 e6',
          di: 'Los dos empiezan con el peón de dama y sacan un caballo. Con e6, las negras encierran un poco a su alfil de c8, pero es una defensa muy sólida.',
        },
        {
          san: 'c4 Nd7 Nc3 Ngf6',
          di: 'Capablanca ataca el centro negro con c4 y saca su otro caballo. Las negras llevan el caballo de b8 a d7 y el de g8 a f6.',
        },
        {
          san: 'Bg5 Bb4 cxd5 exd5',
          di: 'Cada alfil clava un caballo: el blanco, al de f6 (detrás está la dama), y el negro, al de c3. Luego las blancas capturan en d5 y las negras recapturan con el peón de e.',
        },
        {
          san: 'Qa4 Bxc3+ bxc3 O-O',
          di: 'La dama blanca ataca al alfil de b4. El alfil negro captura el caballo de c3 con jaque y las blancas recapturan con el peón de b. Las negras enrocan y su rey está a salvo.',
        },
        {
          san: 'e3 c5 Bd3 c4',
          di: 'Las blancas cierran con e3 y las negras empujan c5. El alfil blanco se pone en d3, pero el peón negro avanza a c4 y lo echa de allí.',
        },
        {
          san: 'Bc2 Qe7 O-O a6',
          di: 'El alfil se retira a c2. La dama negra va a e7, las blancas enrocan y las negras juegan a6, preparando b5 para proteger al peón de c4.',
        },
        {
          san: 'Rfe1 Qe6 Nd2 b5',
          di: 'Torre a e1 y dama a e6. El caballo blanco va a d2 y mira al peón de c4, pero b5 lo protege. Ahora el peón de b5 será un blanco.',
        },
        {
          san: 'Qa5 Ne4 Nxe4 dxe4',
          di: 'La dama blanca se asoma a a5. El caballo negro va a e4 y ataca al alfil de g5. Las blancas cambian los caballos y el peón negro de e4 queda adelantado.',
        },
        {
          san: 'a4 Qd5',
          di: 'Capablanca ataca el peón de b5 con a4. La dama negra sale a d5 y mira al alfil de g5: ¡está colgando! Hay que decidir si lo salvas o juegas algo mejor.',
          hacer: [{ flecha: ['d5', 'g5'] }, { marcar: ['g5'], tipo: 'x' }],
          variantes: [
            {
              nombre: 'Salvar el alfil',
              san: 'Bf4 Bb7',
              di: 'Con Bf4 el alfil se pone a salvo y el juego sigue casi igual. Capablanca eligió una jugada más fuerte.',
            },
          ],
        },
        {
          san: 'axb5 Qxg5',
          di: 'Capablanca no salva el alfil: abre la columna a con axb5. Las negras se comen el alfil, pero el peón de a empieza a ser muy peligroso.',
          hacer: [{ flecha: ['a4', 'b5'] }, { marcar: ['a1', 'a6'], tipo: 'zona' }],
        },
        {
          san: 'Bxe4 Rb8',
          di: 'El alfil blanco recupera el peón de e4 y mira hacia h7. La torre negra va a b8 y ataca al peón de b5.',
        },
        {
          san: 'bxa6 Rb5',
          di: 'El peón de b5 captura en a6. Ahora está a solo dos pasos de coronar. La torre negra ataca a la dama blanca de a5.',
          hacer: [{ marcar: ['a6'], tipo: 'sol' }, { flecha: ['b5', 'a5'] }],
        },
        {
          san: 'Qc7 Nb6',
          di: 'La dama sale del ataque y se pone en c7, desde donde mira al alfil de c8 y al caballo de d7. El caballo negro va a b6 para vigilar la casilla de coronación, a8.',
          hacer: [{ flecha: ['a5', 'c7'] }, { marcar: ['a8'], tipo: 'objetivo' }],
        },
        {
          san: 'a7 Bh3',
          di: 'El peón llega a a7 y amenaza con coronar en a8, aunque el caballo de b6 lo vigila. El alfil negro va a h3 y mira el peón de g2, que el alfil de e4 protege.',
        },
        {
          san: 'Reb1 Rxb1+ Rxb1 f5',
          di: 'La torre de e1 ataca a la torre negra de b5. Se cambian las torres, y el peón negro de f5 ataca al alfil de e4.',
        },
        {
          san: 'Bf3 f4 exf4',
          di: 'El alfil se va a f3 y sigue defendiendo a g2. El peón negro ataca en f4, pero las blancas capturan con exf4. Las negras ya no tienen salvación y se rinden.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c48-e1',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: 'r1b2rk1/3n1ppp/p7/Qp1q2B1/P1pPp3/2P1P3/2B2PPP/R3R1K1 w - - 1 18',
        objetivo: 'llega',
        pieza: 'a4',
        destino: 'b5',
        solucion: ['a4b5'],
        enunciado: 'Eres Capablanca. Tu alfil de g5 está atacado, pero tu peón de a4 puede capturar en b5. ¿Qué haces?',
        explicacion: 'axb5: abres la columna a y tu peón se vuelve muy peligroso. El alfil se queda colgando, ¡pero vale la pena!',
        pistas: { 'no-cumple-objetivo': 'No salves el alfil: captura con el peón de a4 en b5.', 'pieza-no-corresponde': 'Usa el peón que está en a4.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c48-e2',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '2b2rk1/3n1ppp/P7/Qr4q1/2pPB3/2P1P3/5PPP/R3R1K1 w - - 1 21',
        objetivo: 'llega',
        pieza: 'a5',
        destino: 'c7',
        solucion: ['a5c7'],
        enunciado: 'Eres Capablanca. Tu dama de a5 está atacada por una torre. ¿Dónde se pone a salvo y amenaza más cosas?',
        explicacion: 'Qc7: la dama sale del ataque y mira al alfil de c8 y al caballo de d7.',
        pistas: { 'no-cumple-objetivo': 'Lleva la dama por la diagonal hasta c7.', 'pieza-no-corresponde': 'Mueve la dama de a5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c48-e3',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '5rk1/P1Q2ppp/1n6/1r4q1/2pPB3/2P1P2b/5PPP/R3R1K1 w - - 1 23',
        objetivo: 'llega',
        pieza: 'e1',
        destino: 'b1',
        solucion: ['e1b1'],
        enunciado: 'Eres Capablanca. Lleva la torre de e1 a b1 para atacar a la torre negra de b5.',
        explicacion: 'Reb1 en la partida: las torres se cambian y las blancas siguen mucho mejor.',
        pistas: { 'no-cumple-objetivo': 'Lleva la torre de e1 a la casilla b1.', 'pieza-no-corresponde': 'Usa la torre que está en e1.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Capablanca y Spielmann!' },
  ],
};
