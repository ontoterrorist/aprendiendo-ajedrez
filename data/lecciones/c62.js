// Partida clásica 62: Efim Geller – Max Euwe, Torneo de Candidatos, Zúrich 1953 (cabecera del PGN: "Zurich Candidates", fecha ????), 0-1 en 26 jugadas. Defensa Nimzoindia: ataque blanco al rey y contraataque negro con torre y dama.
// Elección documentada: Geller y Euwe también jugaron en Zúrich con colores cambiados (Euwe – Geller, 1953.09.29, 0-1, 63 jugadas, partida larga). Se elige esta, corta y llena de ideas: Geller – Euwe.
// Fuente de las jugadas: archivo "Dangerous Weapons - Nimzo-Indian [Everyman 2006] - Pallser Richard & Co.pgn" (carpeta de Eric, Chess Everyman e-books), cabecera "Zurich Candidates", Geller, E. - Euwe, M., 0-1. Es la única copia de esta partida en el índice; la fecha exacta no figura.
// La línea es la partida completa (26 jugadas, desde el inicio). Lleva el color del ganador: las negras (lado 'b'). Sin 'final': el PGN acaba en 26...Qf3 sin marca de abandono.
// Valoraciones con Stockfish (prof. 16, siempre desde las blancas): 14...Nxc4 mejor (-0,24); 20...Qxe6 mejor (-0,43); 23...Rc2 mejor (+0,05; la segunda opción negra, gxh6, deja +3,38);
// 24.Rc1 es el error (tras Rxg2+ queda -9,68; la mejor era 24.d5, -0,06); tras 26...Qf3 la posición es -19,97 para las blancas.
// Los ejercicios con jugadas negras llevan FEN volteado ("Colores cambiados").
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c62',
  numero: 62,
  titulo: 'Geller – Euwe',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Geller – Euwe',
      texto: 'Zúrich, 1953. Las blancas atacan a lo grande, pero las negras tienen una torre lista para el golpe.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c62-linea',
      titulo: 'El contraataque de Euwe',
      cabecera: 'Geller – Euwe · Torneo de Candidatos, Zúrich 1953',
      lado: 'b',
      intro: 'Zúrich, 1953: Efim Geller jugó con blancas contra Max Euwe. Las blancas atacan fuerte al rey, pero Euwe, con negras, aguanta y gana en 26 jugadas. Fíjate en cómo las negras contraatacan.',
      pasos: [
        {
          san: 'd4 Nf6',
          di: 'Geller abre con el peón de dama y Euwe saca su caballo a f6. Los dos bandos van a pelear por el centro.',
        },
        {
          san: 'c4 e6',
          di: 'El peón de c4 gana más espacio. Con e6 las negras abren el camino a su alfil de f8 y preparan una defensa muy sólida.',
        },
        {
          san: 'Nc3 Bb4',
          di: 'Alfil negro a b4: clava el caballo de c3 contra el rey (si el caballo se mueve, el alfil da jaque). Así presiona el centro blanco.',
          hacer: [{ flecha: ['f8', 'b4'] }],
        },
        {
          san: 'e3 c5',
          di: 'Las blancas abren la diagonal de su alfil de f1. Las negras empujan c5 para atacar el peón de d4.',
        },
        {
          san: 'a3 Bxc3+',
          di: 'a3 pregunta al alfil qué va a hacer. Euwe lo cambia por el caballo, con jaque.',
          hacer: [{ marcar: ['c3'], tipo: 'objetivo' }],
        },
        {
          san: 'bxc3 b6',
          di: 'Ahora las blancas tienen dos peones en la columna c: peones dobles. Euwe prepara su alfil de dama en la diagonal larga.',
          hacer: [{ marcar: ['c3', 'c4'], tipo: 'zona' }],
        },
        {
          san: 'Bd3 Bb7',
          di: 'El alfil blanco sale a d3 y mira hacia el rey negro. El alfil negro a b7 apunta al centro y al lado del rey blanco.',
        },
        {
          san: 'f3 Nc6',
          di: 'f3 prepara el avance e4. El caballo negro sale a c6 y aumenta la presión sobre d4.',
        },
        {
          san: 'Ne2 O-O',
          di: 'El caballo blanco se coloca en e2 y Euwe pone su rey a salvo con el enroque corto.',
        },
        {
          san: 'O-O Na5',
          di: 'Geller también enroca. Euwe lleva el caballo a a5 para atacar el peón de c4, que ahora es débil.',
          hacer: [{ flecha: ['a5', 'c4'] }],
        },
        {
          san: 'e4 Ne8',
          di: 'Las blancas toman el centro con e4. El caballo negro retrocede a e8: allí protege a g7 y cuida el flanco del rey.',
          hacer: [{ marcar: ['g7'], tipo: 'zona' }],
        },
        {
          san: 'Ng3 cxd4',
          di: 'El caballo blanco sale hacia el rey rival. Euwe captura en d4 y abre la columna c.',
        },
        {
          san: 'cxd4 Rc8',
          di: 'Las blancas recapturan. La torre negra se pone en c8 y, junto con el caballo de a5, ataca el peón de c4.',
          hacer: [{ marcar: ['c4'], tipo: 'objetivo' }],
        },
        {
          san: 'f4 Nxc4',
          di: 'Geller ataca con f4 y no defiende c4. Euwe se lleva el peón con su caballo. Las negras ganan material, pero las blancas tienen su ataque.',
          hacer: [{ marcar: ['c4'], tipo: 'sol' }],
        },
        {
          san: 'f5 f6',
          di: 'El peón avanza a f5 y amenaza a e6. Euwe responde con f6 para cerrar el paso, aunque su rey queda un poco más abierto.',
        },
        {
          san: 'Rf4 b5',
          di: 'Una torre blanca pasa por f4 para ir al lado del rey. El peón negro de b5 protege al caballo de c4.',
        },
        {
          san: 'Rh4 Qb6',
          di: 'La torre llega a h4 y mira el peón de h7. Euwe saca la dama a b6: desde ahí vigila el peón de d4.',
          hacer: [{ flecha: ['f4', 'h4'] }, { marcar: ['h7'], tipo: 'zona' }],
        },
        {
          san: 'e5 Nxe5',
          di: 'e5 abre la columna e y ataca el peón de f6. Euwe captura el peón de e5 con su caballo.',
        },
        {
          san: 'fxe6 Nxd3',
          di: 'Las blancas capturan en e6. Euwe cambia ese caballo por el alfil de d3, una de las piezas que atacaban a su rey.',
          hacer: [{ marcar: ['d3'], tipo: 'objetivo' }],
        },
        {
          san: 'Qxd3 Qxe6',
          di: 'La dama blanca recapturó en d3. La dama negra toma el peón de e6 y se coloca en el centro. Las negras tienen dos peones de más.',
        },
        {
          san: 'Qxh7+ Kf7',
          di: 'Geller lanza el ataque: la dama captura el peón de h7 con jaque. La torre de h4 la protege, así que el rey sale a f7.',
          hacer: [{ marcar: ['h7'], tipo: 'x' }],
        },
        {
          san: 'Bh6 Rh8',
          di: 'El alfil blanco sale a h6 para amenazar a g7. Euwe pone su torre en h8 y ataca la dama blanca de frente.',
        },
        {
          san: 'Qxh8 Rc2',
          di: 'La dama captura la torre. ¡Pero Euwe ya tiene su golpe! La otra torre entra en la segunda fila y apunta a g2.',
          hacer: [{ flecha: ['c8', 'c2'] }, { marcar: ['g2'], tipo: 'objetivo' }],
          variantes: [
            {
              nombre: 'Aguantaba d5',
              san: 'd5 Bxd5',
              di: 'Con d5 las blancas podían mantenerse: el motor ve una posición casi igual. Es la jugada que tenían que encontrar.',
            },
          ],
        },
        {
          san: 'Rc1 Rxg2+',
          di: 'Rc1 ataca a la torre negra, pero Euwe no se defiende: captura en g2 con jaque. Rc1 fue el error: el motor da casi igualdad con d5 y gran ventaja negra con Rc1.',
          hacer: [{ marcar: ['g2'], tipo: 'sol' }],
        },
        {
          san: 'Kf1 Qb3',
          di: 'El rey blanco va a f1. La dama negra se acerca por b3, lista para volver al ataque por f3.',
          hacer: [{ flecha: ['e6', 'b3'] }],
        },
        {
          san: 'Ke1 Qf3',
          di: 'Otro paso del rey y otro golpe: la dama a f3 y la torre de g2 atacan al rey. Las negras ganan por amplio margen. La partida terminó 0-1.',
          hacer: [{ marcar: ['f3', 'g2'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c62-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bq1rk1/6pp/p2b2n1/2pppp2/N7/1P2P3/PB1P1PPP/2RQNRK1 w - - 0 14',
        objetivo: 'llega', pieza: 'a4', destino: 'c5', solucion: ['a4c5'],
        enunciado: 'Colores cambiados: eres Euwe y juegas con blancas. Tu caballo puede capturar un peón. ¡Tómalo!',
        explicacion: 'Nxc4 en la partida: el caballo gana un peón mientras las blancas atacan.',
        pistas: { 'no-cumple-objetivo': 'Captura el peón de c5 con tu caballo de a4.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c62-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r5k1/6pp/p5n1/3p3r/1P6/4QP1b/PB1P1KP1/2R1N2q w - - 0 23',
        objetivo: 'llega', pieza: 'c1', destino: 'c7', solucion: ['c1c7'],
        enunciado: 'Colores cambiados: eres Euwe. Te capturaron una torre, pero la otra puede entrar en la fila 7. ¡Hazlo!',
        explicacion: 'Rc2 en la partida: la torre entra en la segunda fila y amenaza el peón de g2.',
        pistas: { 'no-cumple-objetivo': 'Lleva la torre de c1 a c7.', 'pieza-no-corresponde': 'Usa la torre de la columna c.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c62-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '2r3k1/2R3pp/p5n1/3p3r/1P6/4QP1b/PB1P1KP1/4N2q w - - 2 24',
        objetivo: 'llega', pieza: 'c7', destino: 'g7', solucion: ['c7g7'],
        enunciado: 'Colores cambiados: eres Euwe. Tu torre de c7 puede capturar un peón y dar jaque. ¡Hazlo!',
        explicacion: 'Rxg2+ en la partida: jaque con la torre y las negras ganan por mucho.',
        pistas: { 'no-cumple-objetivo': 'Captura el peón de g7 con la torre de c7.', 'pieza-no-corresponde': 'Usa la torre de c7.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Geller y Euwe!' },
  ],
};
