// Partida clásica 42: José Raúl Capablanca – Emanuel Lasker, La Habana 1921, match por el título mundial, partida 11 (1-0, 48 jugadas). Gambito de Dama rehusado.
// Elección documentada: del match de 1921 (en el índice de PGN hay dos victorias de Capablanca con blancas: las partidas 5 y 11) me quedo con la 11 porque enseña
// ideas muy claras para niños: ganar espacio con peones (b4, a4, a5, e5), poner un caballo en una casilla fuerte (d6) y abrir líneas con el golpe b5.
// La partida 5 (Qa4/Qc6 y Ba6) es más táctica pero llega a un final largo. No afirmo cuál es "la más célebre": la elegí por lo didáctica.
// Fuente de las jugadas: PGN de la carpeta de Eric (Everyman: Lakdawala, "Capablanca - Move by Move", 2012; "11th matchgame, Havana", 1921, 1-0, 95 plies).
// Vemos las primeras 30 jugadas (la partida real dura 48). Lleva el color del ganador: las blancas (lado 'w'). Los ejercicios salen de posiciones reales (blancas al mover).
// Valoraciones con Stockfish (prof. 16): 20.e5 mejor jugada (+2,0); 23.Nd6 empata como mejor (+1,56); 25.Nxe8 casi la mejor (+1,38 frente a +1,46); tras 30...axb6 las blancas siguen algo mejor (+0,8).
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c42',
  numero: 42,
  titulo: 'Capablanca – Lasker',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Capablanca – Lasker',
      texto: 'La Habana, 1921. Un caballo en una casilla de oro y un golpe de peones.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c42-linea',
      titulo: 'El caballo de d6',
      cabecera: 'Capablanca – Lasker · La Habana, 1921 (partida 11)',
      lado: 'w',
      intro: 'En La Habana, en 1921, Capablanca y Lasker jugaron un match por el título mundial. Capablanca ganó esta partida con blancas en 48 jugadas. Aquí vemos las primeras 30: fíjate en cómo gana espacio y en su caballo de d6.',
      pasos: [
        {
          san: 'd4 d5',
          di: 'Los dos empiezan moviendo el peón de dama dos casillas. Quieren mandar en el centro del tablero antes de sacar las piezas.',
        },
        {
          san: 'Nf3 e6',
          di: 'Capablanca saca el caballo a f3. Lasker juega e6: así abre el camino de su alfil de f8 y protege el peón de d5.',
        },
        {
          san: 'c4 Nf6',
          di: 'El peón de c4 ataca a d5, pero Lasker no lo toma: saca su caballo a f6 y defiende el centro. Es una forma sólida de jugar.',
        },
        {
          san: 'Bg5 Nbd7',
          di: 'El alfil de Capablanca sale a g5 y aprieta al caballo de f6. Lasker saca el otro caballo a d7 para cuidar f6 y d5.',
        },
        {
          san: 'e3 Be7',
          di: 'e3 abre la puerta al alfil de f1 y protege el centro. Lasker pone su alfil en e7, listo para enrocar.',
        },
        {
          san: 'Nc3 O-O',
          di: 'Cada uno saca otra pieza. Lasker enroca: su rey queda a salvo detrás de los peones.',
        },
        {
          san: 'Rc1 Re8',
          di: 'La torre blanca se pone en la columna c, donde pronto habrá acción. La torre negra se coloca en e8, detrás de su peón.',
        },
        {
          san: 'Qc2 c6',
          di: 'La dama también mira la columna c. Con c6, Lasker protege el peón de d5 y prepara cambiarlo por el peón de c4.',
        },
        {
          san: 'Bd3 dxc4',
          di: 'Lasker se lleva el peón de c4. Capablanca podrá recuperarlo enseguida, pero con el alfil bien colocado.',
        },
        {
          san: 'Bxc4 Nd5',
          di: 'El alfil blanco recupera el peón y queda apuntando hacia el rey. Lasker lleva un caballo a d5 para cambiar piezas y respirar mejor.',
        },
        {
          san: 'Bxe7 Rxe7',
          di: 'Se cambian los alfiles de casillas oscuras. Al haber menos piezas, las negras tienen más sitio, pero las blancas conservan más espacio.',
        },
        {
          san: 'O-O Nf8',
          di: 'Capablanca enroca. Lasker retira el caballo a f8: desde ahí cuida su rey, aunque queda un poco encerrado.',
        },
        {
          san: 'Rfd1 Bd7',
          di: 'La segunda torre se pone en la columna d. Lasker saca su alfil a d7 para que las piezas puedan hablarse entre sí.',
        },
        {
          san: 'e4 Nb6',
          di: 'Capablanca avanza el peón de e4: ahora tiene un centro grande. El caballo negro ataca el alfil de c4 y lo obliga a moverse.',
          hacer: [{ flecha: ['e3', 'e4'] }],
        },
        {
          san: 'Bf1 Rc8',
          di: 'El alfil retrocede a f1 sin perder tiempo. Lasker pone la torre en la columna c para vigilar a la dama blanca.',
        },
        {
          san: 'b4 Be8',
          di: 'Capablanca empieza a ganar espacio por el lado de la dama con b4. Lasker retira el alfil a e8: está muy apretado.',
        },
        {
          san: 'Qb3 Rec7',
          di: 'La dama blanca cambia de sitio y apunta al lado de la dama. Lasker pone sus dos torres en la columna c.',
        },
        {
          san: 'a4 Ng6',
          di: 'Otro peón avanza: a4. Con b4 y a4 juntos, las blancas ganan espacio y empujan al caballo de b6. Lasker lleva el otro caballo a g6.',
        },
        {
          san: 'a5 Nd7',
          di: 'El peón de a5 ataca al caballo de b6, que tiene que irse a d7. Capablanca ha ganado mucho espacio sin tocar el rey.',
          hacer: [{ flecha: ['a4', 'a5'] }],
        },
        {
          san: 'e5 b6',
          di: 'e5 cierra el camino de los caballos negros y quita la casilla f6 al caballo de d7. Lasker responde b6 para atacar al peón de a5.',
          hacer: [{ flecha: ['e4', 'e5'] }],
        },
        {
          san: 'Ne4 Rb8',
          di: 'El caballo de c3 salta a e4 y mira hacia d6, una casilla muy fuerte. Lasker mueve la torre a b8 para defender sus peones.',
          hacer: [{ flecha: ['e4', 'd6'] }],
        },
        {
          san: 'Qc3 Nf4',
          di: 'La dama blanca baja a c3 y prepara el siguiente golpe. El caballo de Lasker busca actividad en f4, pero se queda lejos de su rey.',
        },
        {
          san: 'Nd6 Nd5',
          di: '¡El caballo llega a d6! El peón de e5 lo protege y no hay peones negros que puedan echarlo. Desde ahí molesta a todas las piezas negras. Además, el caballo de Lasker vuelve a d5 y ataca a la dama.',
          hacer: [{ marcar: ['d6'], tipo: 'sol' }],
        },
        {
          san: 'Qa3 f6',
          di: 'La dama se aparta del ataque del caballo. Lasker ataca el peón de e5 con f6 para echar al caballo de d6.',
        },
        {
          san: 'Nxe8 Qxe8',
          di: 'El caballo ya hizo su trabajo: cambia por el alfil de e8. Así las negras se quedan sin su alfil y con las piezas más desordenadas.',
        },
        {
          san: 'exf6 gxf6',
          di: 'El peón de e5 captura en f6. Ahora el rey negro tiene menos peones a su alrededor y la columna g queda abierta.',
        },
        {
          san: 'b5 Rbc8',
          di: '¡El golpe b5! Capablanca ataca el peón de c6 y abre las líneas del lado de la dama. Lasker pone la torre en c8 para defender.',
          hacer: [{ flecha: ['b4', 'b5'] }, { marcar: ['c6'], tipo: 'zona' }],
        },
        {
          san: 'bxc6 Rxc6',
          di: 'El peón blanco captura en c6 y Lasker recupera con la torre. Se han abierto columnas y las piezas pueden entrar en acción.',
        },
        {
          san: 'Rxc6 Rxc6',
          di: 'Se cambian las torres de la columna c. Capablanca simplifica la posición porque tiene un poco más de espacio.',
        },
        {
          san: 'axb6 axb6',
          di: 'Se cambian también los peones de la columna a. Las blancas siguen mejor, y la partida terminará en la jugada 48 con victoria de Capablanca. Hasta aquí llegamos hoy.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c42-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '2rqb1k1/pprn1ppp/2p1p1n1/P7/1P1PP3/1QN2N2/5PPP/2RR1BK1 w - - 1 20',
        objetivo: 'llega', destino: 'e5', pieza: 'e4', solucion: ['e4e5'],
        enunciado: 'Eres Capablanca. Ya ganaste espacio por el lado de la dama. Ahora empuja el peón de e4 y cierra el centro.',
        explicacion: 'e5! quita la casilla f6 al caballo negro y prepara el caballo en d6.',
        pistas: { 'no-cumple-objetivo': 'Mueve el peón de e4 un paso adelante, a e5.', 'pieza-no-corresponde': 'Usa el peón de e4.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c42-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '1r1qb1k1/p1rn1ppp/1pp1p3/P3P3/1P1PNn2/2Q2N2/5PPP/2RR1BK1 w - - 4 23',
        objetivo: 'llega', destino: 'd6', pieza: 'e4', solucion: ['e4d6'],
        enunciado: 'Tu caballo de e4 puede saltar a una casilla de oro, protegida por tu peón de e5. ¿Cuál es?',
        explicacion: 'Nd6: ningún peón negro lo puede echar y apunta al alfil de e8.',
        pistas: { 'no-cumple-objetivo': 'Lleva el caballo a d6, justo delante de tu peón de e5.', 'pieza-no-corresponde': 'Usa el caballo de e4.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c42-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '1r1qb1k1/p1rn2pp/1ppNpp2/P2nP3/1P1P4/Q4N2/5PPP/2RR1BK1 w - - 0 25',
        objetivo: 'captura', destino: 'e8', solucion: ['d6e8'],
        enunciado: 'Tu caballo de d6 ataca al alfil de e8. ¡Cámbialo!',
        explicacion: 'Nxe8: el caballo ya cumplió y se cambia por el alfil negro.',
        pistas: { 'no-cumple-objetivo': 'Captura la pieza de e8 con tu caballo de d6.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Capablanca y Lasker!' },
  ],
};
