// Partida clásica 65: Mijaíl Tal – Vasily Smyslov, Torneo de Candidatos 1959 (cabecera del PGN: "19: Bled/Zagreb/Belgrade Candidates", fecha ????), 1-0. Enroques opuestos, un alfil regalado y la dama que se entrega en f7.
// Elección documentada: Tal y Smyslov jugaron varias partidas en ese torneo (1959.09.07 y 1959.10.03 con Smyslov de blancas; 1959.10.18 Tal – Smyslov, 81 plies, victoria de Tal). Se elige la de 51 medias jugadas (26 jugadas, la combinación 19.Qxf7),
// corta y con una idea clara; la de 1959.10.18 (41 jugadas, Siciliana) se descarta por larga y técnica.
// Fuente de las jugadas: archivo "Tal - Move by Move [Everyman 2016] - Cyrus Lakdawala.pgn" (Chess Everyman e-books), cabecera "Tal, M. - Smyslov, V.", 1-0, 51 medias jugadas, que termina en 26.Bd4.
// Sukhin ("1000 Most Famous Chess Combinations", evento "JUG ct", 1959) trae la misma combinación desde 19.Qxf7 hasta 8...Nf6 del fragmento (mismas jugadas, y añade 26...Nf6 tras 26.Bd4).
// La línea llega a 26.Bd4 (26 pasos, el último con una sola jugada), sin 'final'. Lleva el color del ganador: las blancas (lado 'w').
// Valoraciones con Stockfish: 13.Nf5 mejor (0,00 a prof. 16 y 20; la alternativa Bxf7+ queda en -2,25); 14.Qh4 y 14...bxc4 llevan a posición igual (0,00);
// 19.Qxf7 mejor, y la línea de la partida es la principal del motor (+5,66, prof. 20); 22.Rxa1 mejor (+5,51); en la jugada 23 las blancas tienen +5,46.
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c65',
  numero: 65,
  titulo: 'Tal – Smyslov',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Tal – Smyslov',
      texto: 'Candidatos, 1959. Tal regala un alfil, luego la dama, y al final se queda con más piezas.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c65-linea',
      titulo: 'La dama en f7',
      cabecera: 'Tal – Smyslov · Torneo de Candidatos, 1959',
      lado: 'w',
      intro: 'Torneo de Candidatos, 1959: Mijaíl Tal con blancas contra Vasily Smyslov. Vemos hasta la jugada 26; la partida terminó 1-0. Fíjate en cómo Tal regala material para atacar al rey.',
      pasos: [
        {
          san: 'e4 c6',
          di: 'Tal abre con el peón de rey. Smyslov responde con c6: prepara d5 para tomar parte del centro.',
        },
        {
          san: 'd3 d5',
          di: 'Una jugada tranquila de Tal: d3. Las negras empujan d5 y se quedan con espacio en el centro.',
        },
        {
          san: 'Nd2 e5',
          di: 'El caballo de b1 sale a d2 y protege el peón de e4. Smyslov empuja e5 para tener un centro grande.',
        },
        {
          san: 'Ngf3 Nd7',
          di: 'Sale el otro caballo blanco (Ngf3, porque el de d2 también podría ir a f3). Las negras sacan su caballo de b8 a d7.',
        },
        {
          san: 'd4 dxe4',
          di: 'Tal empuja d4 y abre el juego. Las negras capturan el peón de e4.',
          hacer: [{ marcar: ['d4'], tipo: 'zona' }],
        },
        {
          san: 'Nxe4 exd4',
          di: 'Las blancas recapturan con el caballo. Las negras toman el peón de d4.',
        },
        {
          san: 'Qxd4 Ngf6',
          di: 'La dama blanca recapturó en d4, en el centro. El caballo negro de g8 va a f6 y ataca al caballo de e4.',
        },
        {
          san: 'Bg5 Be7',
          di: 'El alfil blanco sale a g5 y mira al caballo de f6. El alfil negro sale a e7 para protegerlo.',
          hacer: [{ flecha: ['c1', 'g5'] }],
        },
        {
          san: 'O-O-O O-O',
          di: 'Tal enroca largo y Smyslov corto: los reyes quedan en lados distintos. Con los reyes lejos uno del otro, los dos pueden atacar con sus peones y piezas.',
          hacer: [{ marcar: ['c1', 'g8'], tipo: 'zona' }],
        },
        {
          san: 'Nd6 Qa5',
          di: 'El caballo salta a d6, una casilla muy avanzada que ataca a b7 y f7. La dama negra sale a a5 y ataca el alfil de g5.',
          hacer: [{ marcar: ['d6'], tipo: 'sol' }],
        },
        {
          san: 'Bc4 b5',
          di: 'El alfil de f1 sale a c4 y apunta a f7. Las negras atacan ese alfil con el peón de b5.',
          hacer: [{ marcar: ['f7'], tipo: 'objetivo' }],
        },
        {
          san: 'Bd2 Qa6',
          di: 'El alfil de g5 se mueve a d2 y ataca a la dama negra. La dama busca otra casilla y se va a a6.',
          variantes: [
            {
              nombre: 'Un cambio tentador',
              san: 'Bxf7+ Rxf7',
              di: 'Capturar en f7 parece fuerte, pero el motor ve mejor a las negras (-2,25). Tal tenía algo mejor preparado.',
            },
          ],
        },
        {
          san: 'Nf5 Bd8',
          di: 'El caballo de d6 salta a f5 y ataca al alfil de e7. El alfil negro se retira a d8. Esta jugada es la mejor según el motor.',
          hacer: [{ marcar: ['f5'], tipo: 'sol' }],
        },
        {
          san: 'Qh4 bxc4',
          di: 'Tal pone la dama en h4 y deja que Smyslov capture su alfil de c4. Regala material para atacar al rey. El motor ve la posición igual.',
          hacer: [{ flecha: ['d4', 'h4'] }],
        },
        {
          san: 'Qg5 Nh5',
          di: 'La dama pasa a g5 y apunta al peón de g7. El caballo de f6 estaba atacado por la dama y se va a h5.',
          hacer: [{ marcar: ['g7'], tipo: 'objetivo' }],
        },
        {
          san: 'Nh6+ Kh8',
          di: 'El caballo da jaque desde h6, apoyado por la dama de g5. Smyslov mueve su rey a h8.',
          hacer: [{ marcar: ['h6'], tipo: 'sol' }],
        },
        {
          san: 'Qxh5 Qxa2',
          di: 'La dama blanca captura el caballo de h5. La dama negra captura el peón de a2 y amenaza dar jaque en a1.',
        },
        {
          san: 'Bc3 Nf6',
          di: 'El alfil de c3 apunta hacia g7. El caballo negro vuelve a f6, tapa esa diagonal y ataca a la dama blanca.',
          hacer: [{ flecha: ['d2', 'c3'] }],
        },
        {
          san: 'Qxf7 Qa1+',
          di: '¡La gran idea! La dama captura el peón de f7 y ofrece que se la lleven. Las negras dan jaque con la dama antes de capturar.',
          hacer: [{ marcar: ['f7'], tipo: 'x' }],
        },
        {
          san: 'Kd2 Rxf7',
          di: 'El rey blanco se pone a salvo en d2. La torre negra captura la dama de Tal.',
        },
        {
          san: 'Nxf7+ Kg8',
          di: 'El caballo captura a la torre con jaque. El rey negro se va a g8.',
          hacer: [{ marcar: ['f7'], tipo: 'sol' }],
        },
        {
          san: 'Rxa1 Kxf7',
          di: 'Ahora la torre de d1 se lleva la dama negra de a1. El rey captura el caballo. Tal dio dama y caballo; recibió dama, torre y peón. Ahora tiene una torre contra un alfil.',
          hacer: [{ marcar: ['a1'], tipo: 'sol' }],
        },
        {
          san: 'Ne5+ Ke6',
          di: 'El caballo da jaque desde e5 y ataca al peón de c6. El rey negro se queda en el centro del tablero, muy expuesto.',
        },
        {
          san: 'Nxc6 Ne4+',
          di: 'El caballo captura en c6 y ataca al alfil de d8. Smyslov da jaque con su caballo, que también ataca al alfil de c3.',
          hacer: [{ marcar: ['c6'], tipo: 'sol' }],
        },
        {
          san: 'Ke3 Bb6+',
          di: 'El rey sale del jaque a e3 y ataca al caballo de e4. Smyslov da jaque con el alfil desde b6.',
        },
        {
          san: 'Bd4',
          di: 'El alfil de c3 se pone en d4: tapa el jaque y ataca al alfil de b6. El motor ve a las blancas mucho mejor, y el rey negro sigue al descubierto.',
          hacer: [{ marcar: ['d4'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c65-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bb1rk1/p2n1ppp/q1p5/5NQn/2p5/5N2/PPPB1PPP/2KR3R w - - 2 16',
        objetivo: 'llega', pieza: 'f5', destino: 'h6', solucion: ['f5h6'],
        enunciado: 'Eres Tal. Tu caballo de f5 puede dar jaque al rey desde h6. ¡Hazlo!',
        explicacion: 'Nh6+: jaque con el caballo, apoyado por la dama de g5.',
        pistas: { 'no-cumple-objetivo': 'Lleva el caballo de f5 a h6.', 'pieza-no-corresponde': 'Usa el caballo de f5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c65-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bb1r1k/p4ppp/2p2n1N/7Q/2p5/2B2N2/qPP2PPP/2KR3R w - - 2 19',
        objetivo: 'llega', pieza: 'h5', destino: 'f7', solucion: ['h5f7'],
        enunciado: 'Tu dama puede capturar el peón de f7, aunque la torre la pueda tomar. ¡Es el golpe de Tal!',
        explicacion: 'Qxf7: si la torre la captura, Nxf7+ y el ataque sigue con más material.',
        pistas: { 'no-cumple-objetivo': 'Lleva la dama de h5 a f7.', 'pieza-no-corresponde': 'Usa la dama.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c65-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bb2k1/p4Npp/2p2n2/8/2p5/2B2N2/1PPK1PPP/q2R3R w - - 1 22',
        objetivo: 'llega', pieza: 'd1', destino: 'a1', solucion: ['d1a1'],
        enunciado: 'La dama negra está en a1 y tu torre de d1 la mira. ¡Captúrala!',
        explicacion: 'Rxa1: la torre gana la dama negra y las blancas quedan con una pieza de más.',
        pistas: { 'no-cumple-objetivo': 'Lleva la torre de d1 a a1.', 'pieza-no-corresponde': 'Usa la torre de d1.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Tal y Smyslov!' },
  ],
};
