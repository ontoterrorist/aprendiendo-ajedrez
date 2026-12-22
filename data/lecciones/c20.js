// Partida clásica 20: Anand – Carlsen, Campeonato del Mundo, Chennai 2013, partida 9 (21 de noviembre). Nimzo-India con 4.f3 y un peón de b que corona.
// Elección documentada: del match de 2013 (Carlsen ganó 6½–3½ con victorias en las partidas 5, 6 y 9) me quedo con la 9
// por tres razones: (1) le dejó a Carlsen a medio punto del título (21 de noviembre de 2013; lo aseguró al día siguiente con tablas); (2) dura solo 28 jugadas, y se ve entera
// hasta el abandono; (3) enseña una idea clarísima para niños: un peón pasado que corre a coronar mientras el rival ataca el rey.
// La 5 (victoria de Carlsen con blancas, 2013.11.15) es un final de 58 jugadas, demasiado largo para memorizar.
// Fuentes: explorador de maestros de Lichess (id MXF8wCPS: "WCh 2013", Chennai IND, 2013.11.21, ronda 9, Anand 0-1 Carlsen) y PGN de la carpeta de Eric
// (Everyman/Pattern Recognition, mismas 28 jugadas, la última 28...Qe1). Lleva el color del ganador: las negras (lado 'b').
// Los ejercicios tienen los colores invertidos (blancas siempre al mover): el peón de Carlsen se ve como peón blanco.
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c20',
  numero: 20,
  titulo: 'Carlsen – Anand',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Carlsen – Anand',
      texto: 'Chennai, 2013. Un peón que corre a coronar y un título a medio punto.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c20-linea',
      titulo: 'El peón de b3',
      cabecera: 'Anand – Carlsen · Chennai, 2013 (partida 9)',
      lado: 'b',
      final: 'abandono',
      intro: 'En el Campeonato del Mundo de 2013, Magnus Carlsen jugó con negras contra Viswanathan Anand y ganó en 28 jugadas. Con esta victoria quedó a medio punto del título, que aseguró al día siguiente. ¡Fíjate en el peón de b!',
      pasos: [
        {
          san: 'd4 Nf6',
          di: 'Anand abre con el peón de dama. Carlsen saca el caballo a f6 para vigilar e4 y el centro. Es una forma flexible de empezar con las negras.',
        },
        {
          san: 'c4 e6',
          di: 'Las blancas ganan espacio con el peón de c4. Carlsen juega e6: abre el camino de su alfil de f8 y prepara una defensa muy conocida, la Nimzo-India.',
        },
        {
          san: 'Nc3 Bb4',
          di: 'El caballo sale a c3 y el alfil negro lo clava contra el rey. Esa clavada es la marca de la Defensa Nimzo-India: las negras presionan el centro sin tener peones allí.',
        },
        {
          san: 'f3 d5',
          di: 'f3 prepara el peón de e4 para tomar el centro. Carlsen responde d5 de inmediato: quiere que las blancas no puedan jugar e4 con comodidad.',
        },
        {
          san: 'a3 Bxc3+',
          di: 'a3 pregunta al alfil qué va a hacer. Carlsen lo cambia por el caballo con jaque: así rompe la estructura de peones blancos y gana pequeñas ventajas.',
        },
        {
          san: 'bxc3 c5',
          di: 'El peón recupera la pieza y las blancas quedan con dos peones en la columna c. Carlsen ataca el centro con c5 y apunta a ese peón doblado.',
        },
        {
          san: 'cxd5 exd5',
          di: 'Se cambian peones. El peón de e6 captura y las negras tienen un centro firme en d5. Los peones blancos de a3 y c3 quedan algo flojos.',
        },
        {
          san: 'e3 c4',
          di: 'e3 protege el centro con calma. Carlsen juega c4: fija los peones blancos y deja a las blancas sin un plan fácil por el lado de la dama.',
        },
        {
          san: 'Ne2 Nc6',
          di: 'El caballo blanco va a e2 y piensa en g3. Carlsen saca el otro caballo a c6, que apunta al centro y ayuda a su plan por el lado de la dama.',
        },
        {
          san: 'g4 O-O',
          di: 'g4 es un golpe valiente: Anand ataca por el flanco del rey. Carlsen enroca y se prepara para jugar en el otro lado, el del peón de b.',
        },
        {
          san: 'Bg2 Na5',
          di: 'El alfil se pone en g2. Carlsen manda el caballo a a5, al borde: parece raro, pero desde ahí puede saltar a b3, una casilla muy molesta para las blancas.',
          hacer: [{ flecha: ['a5', 'b3'] }],
        },
        {
          san: 'O-O Nb3',
          di: 'Las blancas enrocan. El caballo negro salta a b3 y ataca la torre de a1 y el alfil de c1. Nadie puede tomarlo: el peón de c4 lo protege.',
          hacer: [{ marcar: ['b3'], tipo: 'sol' }],
        },
        {
          san: 'Ra2 b5',
          di: 'La torre se aparta del ataque del caballo. Carlsen avanza el peón de b a b5: sus peones del lado de la dama empiezan a moverse.',
        },
        {
          san: 'Ng3 a5',
          di: 'El caballo blanco se prepara para atacar por el rey. Carlsen empuja otro peón, el de a5: dos peones juntos ganan espacio y preparan ...b4.',
        },
        {
          san: 'g5 Ne8',
          di: 'g5 echa al caballo de f6, que se retira a e8. Las blancas ganan espacio por el lado del rey, y hay que ver si ese ataque llega a tiempo.',
        },
        {
          san: 'e4 Nxc1',
          di: 'e4 abre el centro y ataca a d5. Carlsen aprovecha para cambiar su caballo de b3 por el alfil de c1: esa pieza era peligrosa para su rey.',
        },
        {
          san: 'Qxc1 Ra6',
          di: 'La dama recupera. Carlsen lleva la torre a a6 y piensa en protegerla del ataque: va a defender, y también a jugar por la columna a.',
        },
        {
          san: 'e5 Nc7',
          di: 'e5 cierra el centro y fija el peón negro de d5. Carlsen lleva el caballo a c7, donde protege a la torre y a b5 para empujar sus peones.',
        },
        {
          san: 'f4 b4',
          di: 'Las blancas llevan sus peones hacia el rey negro. Carlsen contesta en el otro lado: ¡b4! Ataca el peón de c3 y abre la columna a para sus torres.',
          hacer: [{ flecha: ['b5', 'b4'] }, { marcar: ['c3'], tipo: 'zona' }],
        },
        {
          san: 'axb4 axb4',
          di: 'Se cambian los peones de a y b, y ahora el peón negro de b4 amenaza al de c3. Si las blancas lo toman, las negras pueden recuperar.',
        },
        {
          san: 'Rxa6 Nxa6',
          di: 'Cambio de torres. El caballo negro vuelve a a6 y está cerca del peón de b4: sus piezas ahora trabajan juntas en el lado de la dama.',
        },
        {
          san: 'f5 b3',
          di: '¡El golpe de Carlsen! El peón de b4 salta a b3 y ya es un peón pasado: nadie lo puede frenar con peones. Está a dos pasos de coronar; las blancas atacan, pero van un poco tarde.',
          hacer: [{ flecha: ['b4', 'b3'] }, { marcar: ['b1'], tipo: 'objetivo' }],
        },
        {
          san: 'Qf4 Nc7',
          di: 'Las blancas llevan la dama al ataque. Carlsen reorganiza su caballo en c7: desde ahí cuida las casillas de e6 y d5 y su rey se defiende.',
        },
        {
          san: 'f6 g6',
          di: 'f6 amenaza al rey negro con ideas de mate sobre g7. Carlsen contesta g6 para cerrar la entrada de la dama blanca y ganar una casilla de apoyo.',
        },
        {
          san: 'Qh4 Ne8',
          di: 'La dama blanca apunta a h6. El caballo negro vuelve a e8 y ataca el peón de f6, además de proteger la casilla g7, que es la clave de su defensa.',
        },
        {
          san: 'Qh6 b2',
          di: 'Las blancas amenazan mate si el caballo se mueve de e8. Carlsen no se asusta: ¡b2! El peón queda a un paso de coronar y las blancas deben detenerlo.',
          hacer: [{ flecha: ['b3', 'b2'] }],
        },
        {
          san: 'Rf4 b1=Q+',
          di: 'Rf4 trae la torre al ataque, pero el peón llega: ¡b1=Q+! Corona dama con jaque, por la primera fila, y las blancas tienen que contestar sin tiempo para atacar.',
          hacer: [{ flecha: ['b2', 'b1'] }],
        },
        {
          san: 'Nf1 Qe1',
          di: 'El caballo bloquea el jaque y Carlsen juega Qe1, que clava el caballo y amenaza mucho. Con dos damas contra una, las blancas se rinden. Carlsen ya casi es campeón del mundo.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c20-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '2q2rk1/6bp/2p3n1/1PPp4/3Pppp1/N7/5PPP/2BQ1RK1 w - - 0 22',
        objetivo: 'llega', destino: 'b6', pieza: 'b5', solucion: ['b5b6'],
        enunciado: 'Colores cambiados: tu peón de b5 está atacado. ¡Avanza y conviértelo en un peón pasado!',
        explicacion: 'b6! escapa del ataque y queda sin peones que lo frenen: va camino de coronar.',
        pistas: { 'no-cumple-objetivo': 'El peón de b5 da un paso hacia adelante, a b6.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c20-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '5rk1/6bp/1Pp3n1/2Pp4/3Pp1p1/5pPq/5P1P/2BQNRK1 w - - 0 26',
        objetivo: 'llega', destino: 'b7', pieza: 'b6', solucion: ['b6b7'],
        enunciado: 'Colores cambiados: el rival ataca tu rey, pero tu peón está a dos pasos de coronar. ¡Avanza!',
        explicacion: 'b7: a un paso de coronar, y el ataque rival llega tarde.',
        pistas: { 'no-cumple-objetivo': 'El peón de b6 sigue avanzando, ahora a b7.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c20-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '6k1/1P4bp/2p3n1/2Pp1r2/3Pp1p1/5pPq/5P1P/2BQNRK1 w - - 0 27',
        objetivo: 'corona', solucion: ['b7b8q'],
        enunciado: 'Colores cambiados: tu peón de b7 está a un paso. ¡Corónalo en dama y da jaque!',
        explicacion: 'b8=Q+ da jaque y deja dos damas contra una: la partida está ganada.',
        pistas: { 'no-cumple-objetivo': 'El peón de b7 avanza a la última fila y se convierte en dama.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Anand y Carlsen!' },
  ],
};
