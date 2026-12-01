// Partida clásica 52: Alekhine – Bogoljubov, Wiesbaden 1929 (match por el Campeonato del Mundo), 1-0. Un ataque con peones regalados.
// Elección documentada: Alekhine regala peones para atacar el rey de Bogoljubov; el rival se come todo y, al capturar un alfil (20...Rxe3), pierde.
// Idea para niños: "no te comas todo lo que te regalan" y "un peón en f6 puede ser peligrosísimo".
// Fuente de las jugadas: PGN de Eric, Chessable PGN Collection / "Todos los PGN" / "The Best Chess Moves of All Time.pgn": entrada de referencia
// "1-0 Alexander Alekhine vs. Efim Bogoljubov, Wiesbaden, 1929" (69 semijugadas, resultado del PGN "*", sin evento ni ronda; el 1-0 y el lugar salen del título de la entrada).
// DUDA de cabecera: el PGN no trae jugadores/evento en etiquetas (están en el título); el match y el año coinciden con otras entradas (Sukhin "Wettkampf" 1929, "Wch14").
// La fuente termina en 35.Bxf7+ (sin resultado en la partida): no declaro `final` y lo digo en la intro.
// Comprobado con Stockfish (prof. 14-18): 20.f6 es la mejor (0.0); 20...Rxe3 es un error (de ~0.2 a +4); 21.Qg5 mejor por mucho (+4.3 contra +0.4);
// 17.Bxc4 es la mejor (-0.16); 35.Bxf7+ es la mejor (+7.1). 11.f5 es un sacrificio de peón (~ -0.7), no lo llamo "la mejor".
// Lleva el color del ganador: blancas (lado 'w'). Los textos de Capi son originales (CC BY 4.0).

export default {
  id: 'c52',
  numero: 52,
  titulo: 'Alekhine – Bogoljubov',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Alekhine – Bogoljubov',
      texto: 'Wiesbaden, 1929. Un peón en f6 y un rival que se comió todo.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c52-linea',
      titulo: 'El peón de f6',
      cabecera: 'Alekhine – Bogoljubov · Wiesbaden, 1929 (match)',
      lado: 'w',
      intro: 'En el match de 1929, Alekhine jugó con blancas contra Bogoljubov y ganó. Regaló peones para atacar, y el rival se comió todo. Vemos las 35 jugadas que trae la fuente.',
      pasos: [
        {
          san: 'd4 Nf6 c4 g6',
          di: 'Alekhine abre con el peón de dama y empuja c4 para mandar en el centro. Bogoljubov saca el caballo y juega g6: prepara su alfil en una diagonal larga.',
        },
        {
          san: 'g3 c6 Bg2 d5',
          di: 'Las blancas preparan su alfil en g2. Las negras levantan su peón de d5, apoyado por c6. Los dos se acomodan: todavía nadie ataca.',
        },
        {
          san: 'Nf3 Bg7 O-O O-O',
          di: 'Cada bando saca caballo y alfil, y los dos enrocan: los reyes quedan en su rincón. Ahora empieza la lucha.',
        },
        {
          san: 'Nc3 dxc4',
          di: 'Alekhine desarrolla su caballo y Bogoljubov se come el peón de c4. Las blancas van un peón abajo, pero eso les da ganas de atacar.',
          hacer: [{ marcar: ['c4'], tipo: 'x' }],
        },
        {
          san: 'Ne5 Be6',
          di: 'El caballo salta al centro, a e5. El alfil negro va a e6 para proteger el peón de c4: Bogoljubov quiere quedarse con su peón.',
        },
        {
          san: 'e4 Nbd7',
          di: 'e4 completa el gran centro blanco. El caballo negro de d7 ataca al de e5 y quiere echarlo de allí.',
        },
        {
          san: 'f4 Qb6',
          di: 'f4 protege al caballo de e5 con un peón y abre el camino al ataque. La dama negra ataca desde b6 el peón de d4.',
          hacer: [{ flecha: ['f4', 'e5'] }],
        },
        {
          san: 'f5 gxf5',
          di: '¡Al ataque! f5 amenaza al alfil de e6. Bogoljubov toma el peón, pero así abre las casillas frente a su propio rey.',
          hacer: [{ marcar: ['g8'], tipo: 'zona' }],
        },
        {
          san: 'exf5 Bd5',
          di: 'El peón de e4 recupera en f5 y ataca otra vez al alfil, que se va a d5, una casilla muy activa.',
        },
        {
          san: 'Nxd5 cxd5 Nxd7 Nxd7',
          di: 'Se cambian dos caballos por el alfil y el caballo rivales. Quedan menos piezas, pero al rey negro le falta su peón de g.',
        },
        {
          san: 'Bxd5 Rad8',
          di: 'El alfil toma el peón de d5. Bogoljubov pone la torre detrás de su caballo: si el caballo se mueve, la torre ataca al alfil.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'Be3 Qxb2',
          di: 'Be3 protege el peón de d4. La dama negra se come el de b2 y ataca la torre: ¡Bogoljubov se pone a comer peones!',
          hacer: [{ marcar: ['b2'], tipo: 'x' }],
        },
        {
          san: 'Bxc4 Nb6',
          di: 'El alfil blanco recupera el peón de c4. El caballo negro lo ataca desde b6, y el alfil tiene que moverse.',
        },
        {
          san: 'Bb3 Rxd4',
          di: 'El alfil se retira a b3 y mira hacia el rey negro. La torre negra se come el peón de d4: las negras van un peón arriba, pero sus piezas están lejos de su rey.',
        },
        {
          san: 'Qh5 Re4',
          di: 'Alekhine pone la dama junto al rey enemigo. La torre negra escapa del alfil de e3 y lo ataca desde e4: ¡el alfil queda colgado!',
          hacer: [{ marcar: ['e3'], tipo: 'pista' }],
        },
        {
          san: 'f6',
          di: '¡f6! Alekhine deja su alfil colgado y empuja un peón: ahora ataca al alfil de g7 y prepara un golpe en la casilla g7.',
          hacer: [{ flecha: ['f5', 'f6'] }, { marcar: ['g7'], tipo: 'objetivo' }],
          variantes: [
            {
              nombre: 'Si las negras toman el peón',
              san: 'exf6 Bf4',
              di: 'Si Bogoljubov solo captura el peón con exf6, Stockfish ve la partida casi igual (0,2). Pero él quiso tomar también el alfil...',
            },
          ],
        },
        {
          san: 'Rxe3 Qg5',
          di: 'Bogoljubov se come el alfil, pero fue un error. Qg5 amenaza Qxg7, mate: el peón de f6 protege esa casilla. Stockfish ya ve más de cuatro peones de ventaja.',
          hacer: [{ flecha: ['h5', 'g5'] }, { marcar: ['g7'], tipo: 'x' }],
        },
        {
          san: 'Rxg3+ Qxg3',
          di: 'La torre toma un peón con jaque, pero la dama blanca la captura. Bogoljubov ha dado una torre por un peón.',
        },
        {
          san: 'exf6 Rad1',
          di: 'Las negras toman el peón de f6 para librarse de la amenaza. Alekhine pone la otra torre en la columna d, que está abierta.',
        },
        {
          san: 'Kh8 Kh1',
          di: 'Bogoljubov aparta su rey de la diagonal del alfil de b3. Alekhine también lo guarda, en h1, lejos de los jaques.',
        },
        {
          san: 'Bh6 Qd6',
          di: 'El alfil negro sale a h6. La dama blanca va a d6 y ataca dos piezas a la vez: la torre de f8 y el caballo de b6.',
          hacer: [{ flecha: ['d6', 'f8'] }, { flecha: ['d6', 'b6'] }],
        },
        {
          san: 'Bg7 Qe7',
          di: 'El alfil vuelve a g7 para defender la torre. Qe7 se mete en la séptima fila: desde allí ataca peones y la torre.',
        },
        {
          san: 'Qe5 Qxb7',
          di: 'La dama negra ofrece cambiar damas. Alekhine no acepta: se come el peón de b7 y mantiene una ventaja grande.',
        },
        {
          san: 'f5 Rde1',
          di: 'Las negras avanzan su peón a f5. La torre blanca va a e1 y ataca la dama de e5 por la columna e.',
          hacer: [{ flecha: ['e1', 'e5'] }],
        },
        {
          san: 'Qf6 Qf3',
          di: 'La dama negra se retira a f6. Alekhine acerca su dama a f3 para tomar el peón de f5.',
        },
        {
          san: 'Qc3 Qxf5',
          di: 'La dama negra ataca a la blanca desde c3, pero Alekhine toma el peón de f5 y su ventaja sigue creciendo.',
        },
        {
          san: 'Nc8 Bc2 Qc6+ Rf3',
          di: 'El caballo negro vuelve a c8 y el alfil blanco a c2. La dama negra da jaque por la diagonal larga, y la torre de Alekhine se pone en f3 y tapa el jaque.',
          hacer: [{ marcar: ['f3'], tipo: 'luz' }],
        },
        {
          san: 'Qg6 Qxg6',
          di: 'Las negras ofrecen cambiar damas y Alekhine acepta: sigue ganando por mucho (Stockfish ve más de cinco peones de ventaja).',
        },
        {
          san: 'hxg6 Bxg6',
          di: 'El peón negro recupera en g6, pero el alfil blanco lo toma. Las blancas siguen muy por delante.',
        },
        {
          san: 'Kg8 Bxf7+',
          di: 'Jaque con captura: el alfil toma el peón de f7 y las blancas ganan otro peón. Esta es la última jugada de la fuente.',
          hacer: [{ marcar: ['f7'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c52-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '3r1rk1/pp1nppbp/8/3B1P2/2pP4/4B1P1/Pq5P/R2Q1RK1 w - - 0 17',
        objetivo: 'captura', pieza: 'd5', destino: 'c4', solucion: ['d5c4'],
        enunciado: 'Eres Alekhine. Te falta un peón: ¡recupera el de c4 con tu alfil!',
        explicacion: 'Bxc4 recupera el peón y el alfil sigue mirando al rey negro.',
        pistas: { 'no-cumple-objetivo': 'El alfil de d5 puede capturar el peón negro de c4.', 'pieza-no-corresponde': 'Usa el alfil de d5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c52-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '5rk1/pp2ppbp/1n3P2/7Q/8/1B2r1P1/Pq5P/R4RK1 w - - 0 21',
        objetivo: 'llega', pieza: 'h5', destino: 'g5', solucion: ['h5g5'],
        enunciado: 'Las negras se comieron tu alfil. ¡Amenaza mate en g7! Lleva tu dama a g5.',
        explicacion: 'Qg5 amenaza Qxg7 mate, porque el peón de f6 protege g7.',
        pistas: { 'no-cumple-objetivo': 'Desde g5 la dama mira a g7, con el peón de f6 de apoyo.', 'pieza-no-corresponde': 'Mueve la dama.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c52-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '2n2rk1/p4pb1/6B1/8/8/5R2/P6P/4R2K w - - 1 35',
        objetivo: 'llega', pieza: 'g6', destino: 'f7', solucion: ['g6f7'],
        enunciado: 'Tu alfil de g6 puede tomar un peón con jaque. ¡Llévalo a f7!',
        explicacion: 'Bxf7+ gana un peón con jaque y mantiene la ventaja.',
        pistas: { 'no-cumple-objetivo': 'El alfil de g6 captura en f7, que está en diagonal.', 'pieza-no-corresponde': 'Usa el alfil de g6.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Alekhine y Bogoljubov!' },
  ],
};
