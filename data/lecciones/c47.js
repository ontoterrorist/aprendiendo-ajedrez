// Partida clásica 47: Richard Réti – Alexander Alekhine, Baden-Baden 1925 (PGN: "Reti, R. - Alekhine, A.", evento "Baden Baden", 1925.??.??), 0-1 en 40 jugadas.
// Elección documentada: partida famosa del torneo de Baden-Baden. Tiene una idea clara para niños: las negras ocupan el centro, las blancas dejan un caballo lejos
// (b7) y los caballos negros hacen jaques que ganan material.
// Fuente de las jugadas: PGN "Winning Chess Tactics - Seirawan.pgn" (40 jugadas). La misma partida, con 42 jugadas por una repetición más, está en
// "All Chess Openings a00 to a99 - Study Database" (a00.PGN), fecha 1925.04.??; las jugadas coinciden.
// La línea cubre toda la partida en 19 pasos (de dos jugadas cada uno). El PGN no dice cómo termina; se omite `final`.
// Ejercicios de posiciones reales, volteados (juega negras en la partida). Stockfish (prof. 18): 28...Nc3 (-2.82), 31...Ne4 (-3.47) y 36...Rxf3 (-4.95, empatada con otra) son lo mejor.
// Lleva el color del ganador: las negras (lado 'b'). Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c47',
  numero: 47,
  titulo: 'Réti – Alekhine',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Réti – Alekhine',
      texto: 'Baden-Baden, 1925. Un centro firme, un caballo perdido en b7 y muchos jaques de caballo.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c47-linea',
      titulo: 'Los caballos de Alekhine',
      cabecera: 'Réti – Alekhine · Baden-Baden, 1925',
      lado: 'b',
      intro: 'En Baden-Baden, en 1925, Alexander Alekhine ganó con negras a Richard Réti en 40 jugadas. Las blancas empiezan con una apertura tranquila. Fíjate cómo las negras se quedan con el centro y luego sus caballos dan mucha guerra.',
      pasos: [
        {
          san: 'g3 e5 Nf3 e4',
          di: 'Réti empieza con g3 y saca el caballo, sin tocar el centro. Alekhine contesta con el peón de e5 y luego con e4: así gana espacio y echa al caballo de f3.',
        },
        {
          san: 'Nd4 d5 d3 exd3',
          di: 'El caballo salta a d4, al medio del tablero. Las negras ponen otro peón en el centro, d5. Después las blancas atacan con d3 y las negras capturan.',
        },
        {
          san: 'Qxd3 Nf6 Bg2 Bb4+',
          di: 'La dama blanca recupera el peón. Las negras sacan el caballo a f6 y, cuando el alfil blanco va a g2, el alfil negro da jaque desde b4.',
        },
        {
          san: 'Bd2 Bxd2+ Nxd2 O-O',
          di: 'Se cambian los alfiles de casillas negras: uno por uno, nadie pierde nada. Las negras enrocan y ponen a su rey a salvo.',
        },
        {
          san: 'c4 Na6 cxd5 Nb4',
          di: 'Las blancas atacan el centro con c4 y capturan en d5. El caballo negro va a a6 y luego a b4, desde donde ataca a la dama blanca de d3.',
        },
        {
          san: 'Qc4 Nbxd5 N2b3 c6',
          di: 'La dama se aparta a c4, y el caballo negro captura en d5: el peón vuelve a ser negro, está todo igualado. Con c6 las negras cuidan bien a ese caballo.',
        },
        {
          san: 'O-O Re8 Rfd1 Bg4',
          di: 'Las blancas enrocan y ponen una torre en la columna d. Las negras ponen una torre en e8 y el alfil en g4, que apunta al peón de e2.',
        },
        {
          san: 'Rd2 Qc8 Nc5 Bh3',
          di: 'La torre baja a d2 para proteger el peón de e2. El caballo blanco salta a c5, y el alfil negro se va a h3 para atacar al alfil de g2.',
        },
        {
          san: 'Bf3 Bg4 Bg2 Bh3',
          di: 'Mira: el alfil blanco va a f3, el negro vuelve a g4, el blanco regresa a g2 y el negro a h3. Las dos partes se repiten por un rato.',
        },
        {
          san: 'Bf3 Bg4 Bh1 h5',
          di: 'Réti no quiere seguir repitiendo, así que esta vez retira el alfil a h1. Alekhine sigue con su plan y avanza el peón de h: quiere abrir líneas contra el rey blanco.',
        },
        {
          san: 'b4 a6 Rc1 h4',
          di: 'Las blancas atacan por el otro lado con b4 y una torre a c1. Las negras siguen con su plan: h4, para romper el escudo de peones delante del rey blanco.',
        },
        {
          san: 'a4 hxg3 hxg3 Qc7',
          di: 'El peón negro captura en g3 y las blancas recapturan. La columna h queda abierta. La dama negra va a c7 y se prepara para la lucha por la columna c.',
        },
        {
          san: 'b5 axb5 axb5 Re3',
          di: 'Las blancas abren la columna a con b5. Y entonces Alekhine hace una jugada valiente: la torre se mete en e3, muy cerca del rey blanco, y el caballo de d5 la protege.',
        },
        {
          san: 'Nf3 cxb5 Qxb5 Nc3',
          di: 'La dama blanca captura el peón de b5. Pero el caballo negro salta a c3 y ataca a la dama, y también al peón de e2. ¡Dos amenazas con una sola jugada!',
          hacer: [{ flecha: ['d5', 'c3'] }, { marcar: ['b5', 'e2'], tipo: 'objetivo' }],
        },
        {
          san: 'Qxb7 Qxb7 Nxb7 Nxe2+',
          di: 'Las blancas cambian damas y se llevan el peón de b7. Pero el caballo toma en e2 con jaque, y desde ahí también ataca a la torre de c1. El caballo blanco de b7 queda lejos de la acción.',
        },
        {
          san: 'Kh2 Ne4 Rc4 Nxf2',
          di: 'El rey se aparta y Ne4 ataca a la torre de d2, mientras el otro caballo sigue mirando la torre de c1. Las blancas mueven una torre y el caballo negro se come el peón de f2.',
        },
        {
          san: 'Bg2 Be6 Rcc2 Ng4+',
          di: 'El alfil negro va a e6 y ataca a la torre de c4. Las blancas juntan las torres en c2 y d2. Entonces el caballo da jaque en g4 y tapa a su propio alfil.',
        },
        {
          san: 'Kh3 Ne5+ Kh2 Rxf3',
          di: 'Ne5 descubre el alfil de e6, que da jaque al rey en h3. El rey vuelve a h2 y la torre negra captura el caballo de f3. Las negras tienen todas las piezas muy activas.',
        },
        {
          san: 'Rxe2 Ng4+ Kh3 Ne3+',
          di: 'Las blancas capturan el caballo de e2. El caballo negro vuelve a hacer jaque con Ng4, y el rey va a h3. Entonces Ne3 abre otra vez el alfil de e6 y es otro jaque.',
        },
        {
          san: 'Kh2 Nxc2 Bxf3 Nd4',
          di: 'El caballo negro captura la torre de c2, las blancas toman la torre de f3 con el alfil y el caballo salta a d4 atacando al alfil. La partida acaba aquí en el PGN y ganaron las negras.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c47-e1',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '2r3kb/3rpp2/4Rnp1/6B1/1qnN4/5N2/1PQ2PP1/R5K1 w - - 0 28',
        objetivo: 'llega',
        pieza: 'd4',
        destino: 'c6',
        solucion: ['d4c6'],
        enunciado: 'Colores cambiados: tú eres Alekhine y juegas con blancas. Tu caballo de d4 puede atacar a dos cosas a la vez.',
        explicacion: 'Caballo a c6: ataca a la dama enemiga y deja al peón de e7 en peligro. ¡Dos amenazas!',
        pistas: { 'no-cumple-objetivo': 'Lleva el caballo de d4 a c6: desde ahí ataca a la dama.', 'pieza-no-corresponde': 'Usa el caballo que está en d4.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c47-e2',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '2r4b/3rNp1k/4Rnp1/6B1/8/5N2/1n3PP1/R5K1 w - - 1 31',
        objetivo: 'llega',
        pieza: 'f3',
        destino: 'e5',
        solucion: ['f3e5'],
        enunciado: 'Colores cambiados: juegas con blancas. Tu caballo de f3 puede atacar a una torre rival. ¿Adónde va?',
        explicacion: 'Ne4 en la partida: el caballo ataca a una torre rival mientras el otro sigue atacando a la otra.',
        pistas: { 'no-cumple-objetivo': 'Lleva el caballo de f3 a e5: desde ahí mira a una torre.', 'pieza-no-corresponde': 'Usa el caballo que está en f3.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c47-e3',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: '8/2rrN1bk/4Rnp1/8/4N3/4B3/1n3PP1/R5K1 w - - 7 36',
        objetivo: 'llega',
        pieza: 'e6',
        destino: 'f6',
        solucion: ['e6f6'],
        enunciado: 'Colores cambiados: juegas con blancas. Hay un caballo rival en f6 y tu torre puede capturarlo. ¿Lo haces?',
        explicacion: 'Torre captura en f6: es lo que jugó Alekhine con Rxf3 y deja a las blancas en apuros.',
        pistas: { 'no-cumple-objetivo': 'Captura el caballo de f6 con la torre de e6.', 'pieza-no-corresponde': 'Usa la torre de e6.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Réti y Alekhine!' },
  ],
};
