// Partida clásica 45: Ernst Grünfeld – Alexander Alekhine, Karlsbad 1923, 0-1 en 34 jugadas. Gambito de Dama rehusado y una combinación con sacrificio de torre (30...Rxd4).
// Elección documentada: entre los Grünfeld – Alekhine del índice (Viena 1922 es otra partida de 55 jugadas) la de Karlsbad 1923 es la de la combinación famosa:
// el caballo de d3, la torre que se sacrifica en d4 y el final con jaque de alfil. Son 34 jugadas con un plan claro (peones b5 y c5, caballos activos y el golpe final).
// Fuente de las jugadas: PGN de la carpeta de Eric: "immortal_games.pgn" (Annotated Games - Mix Pack), "Gruenfeld - Alekhine", 1923, 0-1, 68 plies (cabecera sin evento).
// Karlsbad lo confirman otros PGN del índice con la misma combinación (Sukhin, "1000 Most Famous Chess Combinations": "Gruenfeld, Ernst - Alekhine, Alexander, Karlsbad, 1923";
// Ashley, "The Secrets of Chess Geometry": "Gruenfeld - Alekhine, Karlsbad 1923"): 30...Rxd4 31.fxe4 Nf4 32.exf4 Qc4 33.Qxc4 Rxd1+ 34.Qf1 Bd4+, igual que en la partida completa.
// El PGN termina en 34...Bd4+ con resultado 0-1: las blancas se rinden (tras 35.Kh1 vendría 35...Rxf1#). La línea empieza en la jugada 7 (tras 6...O-O), con fen, para quedar en 28 pasos. Lleva el color del ganador: las negras (lado 'b').
// Los ejercicios tienen los colores invertidos (blancas siempre al mover).
// Valoraciones con Stockfish (prof. 18): 30...Rxd4 mejor (-6,2 frente a -4,7); 31...Nf4 mejor (-6,4 frente a -3,0); 32...Qc4 mejor (-6,6 frente a -4,8); tras 34...Bd4+ todo pierde (mate en 1 tras 35.Kh1 Rxf1#).
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c45',
  numero: 45,
  titulo: 'Grünfeld – Alekhine',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Grünfeld – Alekhine',
      texto: 'Karlsbad, 1923. Un caballo en d3 y un sacrificio de torre que lo cambia todo.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c45-linea',
      titulo: 'La torre en d4',
      cabecera: 'Grünfeld – Alekhine · Karlsbad, 1923',
      fen: 'r1bq1rk1/pppnbppp/4pn2/3p2B1/2PP4/2N1PN2/PP3PPP/R2QKB1R w KQ - 1 7',
      lado: 'b',
      final: 'abandono',
      intro: 'En Karlsbad, en 1923, Alexander Alekhine jugó con negras contra Ernst Grünfeld y ganó en 34 jugadas. Empezamos en la jugada 7. Fíjate en cómo su caballo llega a d3 y en el sacrificio de torre que decide la partida.',
      pasos: [
        {
          san: 'Rc1 c6',
          di: 'Grünfeld pone la torre en la columna c. Alekhine juega c6: protege el peón de d5 y prepara su plan por el lado de la dama.',
        },
        {
          san: 'Qc2 a6',
          di: 'La dama blanca se coloca delante de la torre. Alekhine juega a6 para preparar el avance del peón de b.',
        },
        {
          san: 'a3 h6',
          di: 'Grünfeld juega a3 y le quita la casilla b4 a las negras. Alekhine le pregunta al alfil de g5 qué quiere hacer con h6.',
        },
        {
          san: 'Bh4 Re8',
          di: 'El alfil se retira a h4 y sigue apretando a f6. Alekhine pone la torre en e8, detrás de su peón de e6.',
        },
        {
          san: 'Bd3 dxc4',
          di: 'El alfil blanco sale a d3. Alekhine toma el peón de c4: así su peón de c6 queda libre para avanzar.',
        },
        {
          san: 'Bxc4 b5',
          di: 'El alfil recupera el peón, pero Alekhine lo ataca con b5. El alfil tendrá que mover otra vez, y las negras ganan tiempo y espacio.',
          hacer: [{ flecha: ['b6', 'b5'] }],
        },
        {
          san: 'Ba2 c5',
          di: 'El alfil se retira a a2. Alekhine abre el centro con c5: ahora sus piezas tendrán líneas libres.',
        },
        {
          san: 'Rd1 cxd4',
          di: 'La torre blanca va a d1 y presiona a d4. Alekhine cambia peones con cxd4.',
        },
        {
          san: 'Nxd4 Qb6',
          di: 'El caballo recupera el peón en d4. Alekhine pone la dama en b6, que ataca al caballo de d4.',
        },
        {
          san: 'Bb1 Bb7',
          di: 'El alfil blanco se pone en b1 para mirar hacia el lado del rey. Alekhine saca el alfil a b7 y apunta al centro.',
        },
        {
          san: 'O-O Rac8',
          di: 'Grünfeld enroca. Alekhine coloca la torre en la columna c, frente a la dama blanca.',
        },
        {
          san: 'Qd2 Ne5',
          di: 'La dama blanca se va a d2. Alekhine mete el caballo en e5, una casilla central muy buena. Allí ataca a varias casillas importantes.',
          hacer: [{ marcar: ['e5'], tipo: 'sol' }],
        },
        {
          san: 'Bxf6 Bxf6',
          di: 'Se cambian el alfil y el caballo. Alekhine se queda con una pareja de alfiles que mira hacia el centro.',
        },
        {
          san: 'Qc2 g6',
          di: 'La dama vuelve a c2. Alekhine juega g6 y cierra la diagonal del alfil blanco que mira hacia su rey.',
        },
        {
          san: 'Qe2 Nc4',
          di: 'Grünfeld mueve la dama a e2. El caballo negro salta a c4 y molesta a varios peones blancos a la vez.',
        },
        {
          san: 'Be4 Bg7',
          di: 'El alfil blanco ataca al alfil de b7 y ofrece cambiar. Alekhine retira su otro alfil a g7 y deja que lo cambien.',
        },
        {
          san: 'Bxb7 Qxb7',
          di: 'Se cambian los alfiles y la dama negra recupera en b7. Ahora su dama mira a lo largo de la gran diagonal.',
        },
        {
          san: 'Rc1 e5',
          di: 'La torre blanca vuelve a la columna c. Alekhine avanza el peón de e a e5 para atacar al caballo de d4 y ganar espacio.',
        },
        {
          san: 'Nb3 e4',
          di: 'El caballo retrocede a b3. Alekhine avanza otra vez: e4. Ese peón protege la casilla d3, ¡que pronto será de su caballo!',
          hacer: [{ marcar: ['d3'], tipo: 'zona' }],
        },
        {
          san: 'Nd4 Red8',
          di: 'El caballo vuelve a d4, y Alekhine pone la otra torre en d8 para presionarlo.',
        },
        {
          san: 'Rfd1 Ne5',
          di: 'La torre blanca defiende el caballo. El caballo negro vuelve a e5: desde ahí mira a d3 y a f3.',
        },
        {
          san: 'Na2 Nd3',
          di: '¡El caballo llega a d3! Está protegido por su peón de e4, y desde ahí ataca a la torre de c1. Las blancas casi no se pueden mover.',
          hacer: [{ marcar: ['d3'], tipo: 'sol' }, { flecha: ['e5', 'd3'] }],
        },
        {
          san: 'Rxc8 Qxc8',
          di: 'Grünfeld cambia las torres de la columna c. Alekhine recupera con la dama, que queda muy activa en la columna c.',
        },
        {
          san: 'f3 Rxd4',
          di: '¡El golpe! Alekhine captura el caballo de d4 con su torre. Un peón puede tomarla, pero el alfil de g7 la protege y el caballo de d3 no deja respirar a las blancas.',
          hacer: [{ marcar: ['d4'], tipo: 'objetivo' }],
          variantes: [
            {
              nombre: 'Si toman con el peón de e3',
              san: 'exd4 Bxd4+',
              di: 'El alfil captura el peón con jaque y las negras siguen presionando: la torre de d8 sacrificada abre el camino del alfil.',
            },
          ],
        },
        {
          san: 'fxe4 Nf4',
          di: 'Las blancas toman el peón de e4. El caballo negro salta a f4 y ataca a la dama de e2.',
          hacer: [{ flecha: ['d3', 'f4'] }],
        },
        {
          san: 'exf4 Qc4',
          di: 'Las blancas toman el caballo con el peón. Pero Alekhine juega Qc4: ataca a la dama de e2 y, con la torre de d4, también a la torre de d1.',
          hacer: [{ flecha: ['c8', 'c4'] }],
        },
        {
          san: 'Qxc4 Rxd1+',
          di: 'La dama blanca toma a la negra, y Alekhine captura la torre de d1 con jaque. Las negras ganan una torre con jaque.',
        },
        {
          san: 'Qf1 Bd4+',
          di: 'La dama bloquea el jaque en f1. Alekhine da otro jaque con el alfil: si el rey blanco va a h1, la torre toma en f1 con mate. Las blancas se rinden.',
          hacer: [{ marcar: ['f1'], tipo: 'objetivo' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c45-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '3r2k1/np2q1pp/p2Npp2/3nP3/1P6/P5PP/5PB1/2QR2K1 w - - 0 30',
        objetivo: 'llega', destino: 'd5', pieza: 'd1', solucion: ['d1d5'],
        enunciado: 'Colores cambiados: tu torre de d1 puede capturar un caballo, aunque un peón la pueda tomar. ¡Hazlo!',
        explicacion: 'Rxd5! abre el ataque y es la mejor jugada, según el motor.',
        pistas: { 'no-cumple-objetivo': 'Captura el caballo de d5 con tu torre de d1.', 'pieza-no-corresponde': 'Usa la torre de d1.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c45-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '3r2k1/np2q1pp/p2Np3/3Rp3/1P6/P5PP/5PB1/2Q3K1 w - - 0 31',
        objetivo: 'llega', destino: 'f5', pieza: 'd6', solucion: ['d6f5'],
        enunciado: 'Colores cambiados: tu caballo de d6 puede atacar a la dama rival. ¡Llévalo a f5!',
        explicacion: 'Nf5 ataca a la dama y la obliga a actuar. Es la mejor, según el motor.',
        pistas: { 'no-cumple-objetivo': 'Salta con el caballo de d6 a la casilla f5.', 'pieza-no-corresponde': 'Usa el caballo de d6.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c45-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '3r2k1/np2q1pp/p7/3Rpp2/1P6/P5PP/5PB1/2Q3K1 w - - 0 32',
        objetivo: 'llega', destino: 'c5', pieza: 'c1', solucion: ['c1c5'],
        enunciado: 'Colores cambiados: tu dama puede atacar a la dama rival, y tu torre ya apunta a su torre. ¡Llévala a c5!',
        explicacion: 'Qc5 ataca a la dama; si la cambian, tu torre captura con jaque. Es la mejor, según el motor.',
        pistas: { 'no-cumple-objetivo': 'Sube la dama por la columna c hasta c5.', 'pieza-no-corresponde': 'Usa la dama de c1.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Grünfeld y Alekhine!' },
  ],
};
