// Partida clásica 18: Deep Blue – Kasparov, Nueva York, mayo de 1997 (partida 6 del match, la última). Caro-Kann con 7...h6? 8.Nxe6!
// Fuente: PGN de la carpeta de Eric (Gary Lane, "The Greatest Ever Chess Tricks and Traps", Everyman 2008; cabecera "New York (6th matchgame)", 1-0, 19 jugadas).
// Las partidas contra computadoras no están en el explorador de maestros de Lichess, así que no hay segunda fuente allí; la partida es muy conocida.
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).
// Como siempre en el proyecto, el niño lleva el color del ganador (las blancas, o sea Deep Blue).

export default {
  id: 'c18',
  numero: 18,
  titulo: 'Kasparov – Deep Blue',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Kasparov – Deep Blue',
      texto: 'Nueva York, 1997. Una computadora le gana el match al mejor jugador del mundo.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c18-linea',
      titulo: 'Un caballo regalado en e6',
      cabecera: 'Deep Blue – Kasparov · Nueva York, 1997 (partida 6)',
      lado: 'w',
      final: 'abandono',
      intro: 'Esta fue la última partida del match: Garry Kasparov, con negras, contra la computadora Deep Blue. Duró solo 19 jugadas y Kasparov se rindió. Lo bueno: ¡es corta y completa!',
      pasos: [
        {
          san: 'e4 c6',
          di: 'La computadora abre con el peón del rey. Kasparov juega c6: esta defensa se llama Caro-Kann y prepara d5 para pelear el centro con un peón bien protegido.',
        },
        {
          san: 'd4 d5',
          di: 'Las blancas ocupan el centro con dos peones. Las negras responden d5 y atacan el peón de e4. Es una pelea de peones por el centro del tablero.',
        },
        {
          san: 'Nc3 dxe4',
          di: 'El caballo protege e4, pero las negras toman el peón de todas formas. Es un cambio: ahora las blancas van a recuperar el peón con una pieza.',
        },
        {
          san: 'Nxe4 Nd7',
          di: 'El caballo recupera el peón y queda en el centro. Con Nd7 las negras preparan a su otro caballo en f6, sin que los peones queden mal después de un cambio.',
        },
        {
          san: 'Ng5 Ngf6',
          di: 'El caballo salta a g5 y apunta a f7 y a h7, junto con el alfil que vendrá. Las negras sacan su caballo a f6 para vigilar las casillas de ataque.',
          hacer: [{ marcar: ['f7', 'h7'], tipo: 'zona' }],
        },
        {
          san: 'Bd3 e6',
          di: 'El alfil de d3 mira hacia el rey negro y la casilla h7. Las negras juegan e6 para dejar salir a su alfil y proteger su centro.',
        },
        {
          san: 'N1f3 h6',
          di: 'Sale el otro caballo. Con h6 las negras atacan el caballo de g5. Parece que ganan una pieza, pero las blancas tenían preparada una sorpresa.',
        },
        {
          san: 'Nxe6 Qe7',
          di: '¡El golpe! El caballo toma el peón de e6 aunque se lo puedan comer. Ataca a la dama negra y a casillas importantes. La dama se aparta a e7.',
          hacer: [{ flecha: ['g5', 'e6'] }],
        },
        {
          san: 'O-O fxe6',
          di: 'Las blancas enrocan con calma: su pieza está regalada. Las negras la toman con el peón de f7, y esa casilla queda vacía: por ahí entrará el alfil con jaque.',
          hacer: [{ marcar: ['f7'], tipo: 'zona' }],
        },
        {
          san: 'Bg6+ Kd8',
          di: 'El alfil da jaque desde g6. El rey negro no puede enrocar y tiene que ir a d8: su rey queda atascado en el centro, sin poder esconderse.',
          hacer: [{ flecha: ['d3', 'g6'] }],
        },
        {
          san: 'Bf4 b5',
          di: 'El otro alfil sale a una casilla activa, f4. Las negras juegan b5 para ganar espacio y sacar su alfil de c8 por el lado de la dama.',
        },
        {
          san: 'a4 Bb7',
          di: 'a4 ataca el peón de b5 para abrir líneas por ese lado. El alfil negro sale a b7, y apunta hacia el centro por la diagonal larga.',
        },
        {
          san: 'Re1 Nd5',
          di: 'La torre se pone en la columna e, frente a la dama negra (con un peón en medio). Las negras atacan el alfil de f4 con el caballo de d5.',
        },
        {
          san: 'Bg3 Kc8',
          di: 'El alfil se retira a g3 y sigue vigilando la diagonal. El rey negro se va a c8, buscando un rincón más tranquilo.',
        },
        {
          san: 'axb5 cxb5',
          di: 'Cambio de peones en la columna b: se abren líneas, y las blancas tienen más piezas listas para aprovecharlas.',
        },
        {
          san: 'Qd3 Bc6',
          di: 'La dama sale a d3 y apunta al peón de b5. Las negras lo defienden con el alfil en c6. Sus piezas están ocupadas defendiendo, sin poder atacar.',
        },
        {
          san: 'Bf5 exf5',
          di: '¡Otro regalo! Bf5 ofrece el alfil: si las negras lo toman con el peón de e6, la columna e se abre y la torre ataca de golpe a la dama.',
          hacer: [{ flecha: ['g6', 'f5'] }],
        },
        {
          san: 'Rxe7 Bxe7',
          di: 'La torre toma la dama negra y las negras recuperan con el alfil: cambiaron dama por torre. Para Kasparov esto ya es una posición muy difícil.',
          hacer: [{ flecha: ['e1', 'e7'] }],
        },
        {
          san: 'c4',
          di: 'c4 amenaza el caballo de d5 y el peón de b5 a la vez. Las negras no tienen buena respuesta. Kasparov se rindió aquí, en la jugada 19.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c18-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bqkb1r/pp1n1pp1/2p1pn1p/6N1/3P4/3B1N2/PPP2PPP/R1BQK2R w KQkq - 0 8',
        objetivo: 'llega', destino: 'e6', pieza: 'g5', solucion: ['g5e6'],
        enunciado: 'El caballo de g5 está atacado por un peón. ¡Regálalo en e6 con un golpe!',
        explicacion: 'Nxe6! ataca a la dama y rompe el enroque negro. Es un sacrificio con idea.',
        pistas: { 'no-cumple-objetivo': 'El caballo de g5 puede saltar a e6 y comer un peón.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c18-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1b1kb1r/pp1nq1p1/2p1pn1p/8/3P4/3B1N2/PPP2PPP/R1BQ1RK1 w kq - 0 10',
        objetivo: 'llega', destino: 'g6', pieza: 'd3', solucion: ['d3g6'],
        enunciado: 'El rey negro está en e8. Da jaque con el alfil de d3 y no lo dejes enrocar.',
        explicacion: 'Bg6+ da jaque y el rey no puede enrocar: se queda atrapado en el centro.',
        pistas: { 'no-cumple-objetivo': 'El alfil de d3 tiene la diagonal libre hasta g6.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c18-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1k2b1r/p2nq1p1/2b1p1Bp/1p1n4/3P4/3Q1NB1/1PP2PPP/R3R1K1 w - - 2 17',
        objetivo: 'llega', destino: 'f5', pieza: 'g6', solucion: ['g6f5'],
        enunciado: 'Un alfil de g6 puede abrir la columna e con un regalo. ¡Llévalo a f5!',
        explicacion: 'Bf5! abre la columna e: tras exf5 y Rxe7, las blancas cambian torre por dama.',
        pistas: { 'no-cumple-objetivo': 'El alfil de g6 baja una casilla en diagonal hasta f5.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Deep Blue y Kasparov!' },
  ],
};
