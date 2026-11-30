// Partida clásica 6: Steinitz – von Bardeleben, Hastings 1895. La cacería del rey por todo el tablero.
// Fuente de las jugadas: PGN de la carpeta de Eric (tools/buscar-partida.mjs): "Advanced Tactics & Combinations Manual" (Toufighi, TLS, capítulo 8),
// 69 semijugadas, 1-0, y "Art of Attack in Chess" (Vukovic, Everyman 2008); coinciden en todas las jugadas.
// Se recorta tras 28…Kf8; la partida completa dura 35 jugadas y termina con 35.Qd6#. Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c06',
  numero: 6,
  titulo: 'Steinitz – von Bardeleben',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Steinitz – von Bardeleben',
      texto: 'Hastings, 1895. Un rey que se queda en el centro y una cacería que no se detiene.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c06-linea',
      titulo: 'La cacería del rey',
      cabecera: 'Steinitz – von Bardeleben · Hastings, 1895',
      lado: 'w',
      intro: 'Wilhelm Steinitz, el primer campeón mundial oficial, jugó con blancas. La partida completa dura 35 jugadas y termina en mate; aquí vemos las primeras 28, hasta que el rey negro queda sin defensa. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'e4 e5 Nf3 Nc6',
          di: 'Lo clásico: peón de rey al centro, caballo que ataca e5 y caballo que lo defiende. Casi todas las partidas antiguas empiezan así.',
        },
        {
          san: 'Bc4 Bc5',
          di: 'Los dos alfiles apuntan al punto más débil del rival: f7 y f2, que solo protege el rey. Esta apertura se llama Italiana.',
          hacer: [{ flecha: ['c4', 'f7'] }, { flecha: ['c5', 'f2'] }],
        },
        {
          san: 'c3 Nf6',
          di: 'c3 prepara d4: las blancas quieren un centro grande. Las negras sacan el caballo y atacan el peón e4.',
        },
        {
          san: 'd4 exd4',
          di: 'El peón avanza a d4 y pide cambio. Las negras comen: así abren la columna e, algo que más tarde le costará caro a su rey.',
        },
        {
          san: 'cxd4 Bb4+',
          di: 'Las blancas recuperan el peón y ya tienen un centro fuerte. El alfil negro da jaque para ganar un tiempo.',
        },
        {
          san: 'Nc3 d5',
          di: 'El caballo tapa el jaque y deja el peón e4 en oferta. Las negras responden bien: contraatacan en el centro con d5.',
        },
        {
          san: 'exd5 Nxd5',
          di: 'Cambio de peones en el centro: se abre la columna e. Con la columna abierta, los reyes que no han enrocado se ponen nerviosos.',
          hacer: [{ marcar: ['e1', 'e8'], tipo: 'zona' }],
        },
        {
          san: 'O-O Be6',
          di: 'Las blancas enrocan: su rey y su torre quedan a salvo. Las negras defienden el caballo con Be6, pero su rey sigue en e8, sin enrocar. Fíjate bien en eso.',
        },
        {
          san: 'Bg5 Be7',
          di: 'El alfil de g5 ataca a la dama negra desde lejos. Las negras tapan con Be7 y quedan algo apretadas.',
          hacer: [{ flecha: ['g5', 'd8'] }],
        },
        {
          san: 'Bxd5 Bxd5',
          di: 'Cambian los alfiles. Cada cambio que hacen las blancas deja menos piezas para proteger al rey negro, que todavía no ha enrocado.',
        },
        {
          san: 'Nxd5 Qxd5',
          di: 'Otro cambio. La dama negra queda en el centro, pero muy sola: las blancas tienen más piezas listas para el ataque.',
        },
        {
          san: 'Bxe7 Nxe7',
          di: 'Último cambio de alfiles. Quedan torres, caballos y damas, y el rey negro sigue en el centro. Las blancas tienen más piezas en juego.',
        },
        {
          san: 'Re1 f6',
          di: 'La torre se pone en la columna e y clava al caballo de e7: si se mueve, queda el rey a la vista. Las negras defienden con f6.',
          hacer: [{ flecha: ['e1', 'e7'] }, { marcar: ['e8'], tipo: 'objetivo' }],
        },
        {
          san: 'Qe2 Qd7',
          di: 'La dama blanca suma presión sobre e7. Las negras defienden con la dama, que queda atada a esa tarea y no puede hacer nada más.',
        },
        {
          san: 'Rac1 c6',
          di: 'La otra torre va a la columna c, que será una autopista de ataque. Las negras tapan con c6.',
        },
        {
          san: 'd5 cxd5',
          di: 'El peón d5 rompe el centro negro y abre más líneas. Las negras lo comen y aceptan la invitación, aunque su rey está a punto de sufrir.',
        },
        {
          san: 'Nd4 Kf7',
          di: 'El caballo salta a d4 mirando e6. Las negras mueven el rey a f7 para vigilar e6, pero así lo sacan a pasear por un sitio muy peligroso.',
        },
        {
          san: 'Ne6 Rhc8',
          di: 'El caballo se instala en e6, justo al lado del rey. Las negras intentan cambiar torres, pero ya no dan abasto.',
          hacer: [{ marcar: ['e6'], tipo: 'objetivo' }],
        },
        {
          san: 'Qg4 g6',
          di: 'La dama de g4 apunta a g7 y a la dama negra, que está detrás del caballo de e6. Las negras mueven g6, pero así dejan un hueco en g7, junto a su rey.',
          hacer: [{ flecha: ['g4', 'd7'] }],
        },
        {
          san: 'Ng5+ Ke8',
          di: 'Jaque de caballo que, al irse de e6, destapa a la dama de g4 contra la dama negra. ¡Dos amenazas en una! El rey vuelve a e8 y empieza la tormenta.',
          hacer: [{ flecha: ['e6', 'g5'] }, { flecha: ['g4', 'd7'] }],
        },
        {
          san: 'Rxe7+ Kf8',
          di: 'La torre entra en e7 con jaque y se come el caballo clavado. Todas las piezas blancas apuntan al rey, que se va a f8: ya no hay quien lo defienda.',
        },
        {
          san: 'Rf7+ Kg8',
          di: 'La torre vuelve a dar jaque, ahora desde f7, protegida por el caballo de g5. El rey no puede comerla y retrocede a g8.',
          hacer: [{ flecha: ['g5', 'f7'] }],
        },
        {
          san: 'Rg7+ Kh8',
          di: 'La torre salta a g7 con otro jaque. El rey se arrincona en h8, el rincón del tablero. Fíjate cómo el caballo de g5 vigila f7 y h7 para que la torre pueda ir y venir.',
        },
        {
          san: 'Rxh7+ Kg8 Rg7+ Kh8',
          di: 'La torre se come el peón h7 con jaque y vuelve a g7, una y otra vez. Es un molino de viento: cada vuelta da jaque, y el rey queda más y más encerrado.',
          hacer: [{ marcar: ['g7', 'h7'], tipo: 'zona' }],
        },
        {
          san: 'Qh4+ Kxg7',
          di: 'Ahora entra la dama con jaque por la columna h. El rey solo puede comer la torre de g7, pero eso es lo que las blancas buscaban: lo sacan a campo abierto.',
          hacer: [{ flecha: ['g4', 'h4'] }],
        },
        {
          san: 'Qh7+ Kf8',
          di: 'La dama da jaque en h7, con apoyo del caballo. El rey huye a f8, pero ya solo quedan jaques: Qh8+, Qg7+, Qg8+, Qf7+, Qf8+ y Nf7+. Y la partida acaba en mate.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c06-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1r5/pp1qnk1p/4Npp1/3p4/6Q1/8/PP3PPP/2R1R1K1 w - - 0 21',
        objetivo: 'llega', pieza: 'e6', destino: 'g5', solucion: ['e6g5'],
        enunciado: 'El caballo de e6 está delante de la dama de g4. ¡Muévelo a g5 dando jaque!',
        explicacion: 'Ng5+ da jaque y destapa a la dama de g4: dos amenazas a la vez.',
        pistas: { 'no-cumple-objetivo': 'El caballo salta en forma de L hacia una casilla que ataca al rey en f7.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c06-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1r1k3/pp1qn2p/5pp1/3p2N1/6Q1/8/PP3PPP/2R1R1K1 w - - 2 22',
        objetivo: 'captura', destino: 'e7', solucion: ['e1e7'],
        enunciado: 'El caballo de e7 está clavado. ¡La torre se lo come con jaque!',
        explicacion: 'Rxe7+ es el golpe que lanza el ataque final: con tantas piezas cerca, el rey no tiene salvación.',
        pistas: { 'no-cumple-objetivo': 'Usa la torre de la columna e.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c06-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1r1qQ2/pp1k1N2/5pp1/3p4/8/8/PP3PPP/2R3K1 w - - 14 35',
        objetivo: 'mate1', solucion: ['f8d6'],
        enunciado: 'El final de la partida: ¡da mate al rey de d7!',
        explicacion: 'Qd6# es mate: el caballo de f7 cubre d8 y la dama controla todo lo demás.',
        pistas: { 'no-cumple-objetivo': 'La dama de f8 puede dar mate yendo por la diagonal.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la cacería de Steinitz!' },
  ],
};
