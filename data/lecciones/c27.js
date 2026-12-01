// Partida clásica 27: Wilhelm Steinitz – Joseph Henry Blackburne, Londres 1876, primera partida del match (encabezado del PGN: "London (1st matchgame)", 1876.??.??), 1-0.
// Título: "Steinitz – Blackburne" y no "Blackburne – Steinitz". Motivo: en los PGN de Eric, las únicas partidas del match de 1876 con Blackburne de blancas
// (las del 19 y el 24 de febrero) las ganó Steinitz y duran 134 y 102 plies (demasiado largas). La famosa del ataque con g4, Qh6 y Bf6 la lleva Steinitz de blancas.
// Fuente de las jugadas: PGN "Winning Chess Strategies" de Seirawan (Everyman 2005). Las mismas jugadas de la combinación (g6, Bxg7, Qxh6+) están en el
// "Sukhin - 1000 Most Famous Chess Combinations" con encabezado "Steinitz - Blackburne, London 1876". Ese PGN termina en 34.Rge1 con resultado 1-0 (sin jugada negra).
// Los ejercicios son de blancas (el ganador, lado 'w'), así que no hay posiciones volteadas. Comprobados con Stockfish: Nf5, Bf6 y Bxg7 son la mejor jugada en su posición.
// Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c27',
  numero: 27,
  titulo: 'Steinitz – Blackburne',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Steinitz – Blackburne',
      texto: 'Londres, 1876. Peones que avanzan contra el rey y un alfil que se come un caballo.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c27-linea',
      titulo: 'El ataque contra el rey enrocado',
      cabecera: 'Steinitz – Blackburne · Londres, 1876 (match, primera partida)',
      lado: 'w',
      final: 'abandono',
      intro: 'En el match de Londres de 1876, Wilhelm Steinitz ganó con blancas a Joseph Blackburne. Mira cómo lanza peones y piezas contra el rey enrocado, y cómo gana material con un golpe en g7.',
      pasos: [
        {
          san: 'e4 e5 Nf3 Nc6',
          di: 'Los dos empiezan igual: un peón al centro y un caballo a atacar o a defender. Steinitz lleva las blancas.',
        },
        {
          san: 'Bb5 a6 Ba4 Nf6',
          di: 'El alfil de Steinitz presiona al caballo de c6: es la apertura llamada Ruy López. Las negras preguntan con a6 y el alfil se retira a a4, sin soltar la presión.',
        },
        {
          san: 'd3 d6 c3 Be7',
          di: 'Steinitz juega con calma: d3 y c3 construyen un centro firme, sin prisa. Las negras también se acomodan: peón a d6 y alfil a e7.',
        },
        {
          san: 'h3 O-O Qe2 Ne8',
          di: 'Las negras enrocan. Steinitz juega h3 y saca la dama a e2: prepara un plan con los peones del lado del rey. El caballo negro va a e8.',
        },
        {
          san: 'g4 b5 Bc2 Bb7',
          di: '¡g4! Un peón avanza contra el rey enrocado y gana espacio. Las negras atacan el alfil con b5; el alfil se retira a c2 y sigue mirando hacia el rey negro por su diagonal.',
          hacer: [{ flecha: ['g2', 'g4'] }],
        },
        {
          san: 'Nbd2 Qd7 Nf1 Nd8',
          di: 'El caballo de b1 da un rodeo: d2, f1 y luego e3, para llegar a una casilla buena. Las negras mueven la dama y llevan un caballo a d8 para ir a e6.',
        },
        {
          san: 'Ne3 Ne6 Nf5 g6',
          di: 'El caballo llega a f5, una casilla muy molesta: ataca el alfil de e7. Las negras lo echan con g6, pero ese peón deja huecos en f6 y h6, junto a su rey.',
          hacer: [{ flecha: ['f5', 'e7'] }, { marcar: ['f6', 'h6'], tipo: 'zona' }],
        },
        {
          san: 'Nxe7+ Qxe7 Be3 N8g7',
          di: 'Steinitz cambia su caballo por el alfil negro y saca su alfil a e3. Las negras llevan el caballo de e8 a g7, cerca de su rey.',
        },
        {
          san: 'O-O-O c5 d4 exd4',
          di: 'Steinitz enroca largo: su rey se va lejos de los peones g y h, que seguirán avanzando. Las negras juegan c5; Steinitz abre el centro con d4 y las negras toman.',
        },
        {
          san: 'cxd4 c4 d5 Nc7',
          di: 'cxd4 recupera el peón. Las negras empujan c4 para ganar espacio, y d5 echa al caballo de e6, que se va a c7.',
        },
        {
          san: 'Qd2 a5 Bd4 f6',
          di: 'La dama sale a d2 y mira la diagonal hasta h6. El alfil va a d4 y apunta a g7 y h8, muy cerca del rey. Las negras lo tapan con el peón a f6.',
          hacer: [{ flecha: ['d2', 'h6'] }, { flecha: ['d4', 'h8'] }],
        },
        {
          san: 'Qh6 b4 g5 f5',
          di: 'La dama entra en h6, pegada al rey. Las negras contraatacan con b4 por el otro lado. g5 ataca el peón de f6 y las negras lo empujan a f5.',
          hacer: [{ marcar: ['h6'], tipo: 'sol' }],
        },
        {
          san: 'Bf6 Qf7',
          di: '¡Bf6! El alfil se mete junto al rey negro. Con la dama de h6 atacan juntos el caballo de g7. Las negras defienden con la dama a f7.',
          hacer: [{ flecha: ['f6', 'g7'] }, { flecha: ['h6', 'g7'] }],
        },
        {
          san: 'exf5 gxf5',
          di: 'exf5 abre el juego. Las negras toman con el peón de g. Tomar con el caballo, Nxf5, era mejor, pero ahora el peón de g5 tiene su momento.',
        },
        {
          san: 'g6 Qxg6',
          di: 'El peón avanza a g6 y se ofrece: abre el camino hacia el rey. Las negras lo toman con la dama. Ahora las dos damas se miran, y viene lo mejor.',
          hacer: [{ marcar: ['g6'], tipo: 'zona' }],
          variantes: [
            {
              nombre: 'Cambiar damas sin más',
              san: 'Qxg7+ Qxg7 Bxg7 Kxg7',
              di: 'Si Steinitz toma el caballo con la dama, se cambia todo y su ventaja desaparece. Por eso debe capturar con el alfil.',
            },
          ],
        },
        {
          san: 'Bxg7 Qxh6+ Bxh6 Rf6',
          di: '¡Bxg7! Steinitz no toma la dama: se lleva el caballo con el alfil, y mira la torre de f8. Si las negras cambian damas, él queda con una pieza más por un peón. La torre sale a f6 y ataca el alfil de h6.',
          hacer: [{ flecha: ['f6', 'g7'] }],
        },
        {
          san: 'Rhg1+ Rg6 Bxf5 Kf7',
          di: 'La torre entra por la columna g con jaque. La torre negra se pone en g6 para taparlo, pero queda clavada contra su rey. Bxf5 la ataca y el rey se aparta.',
          hacer: [{ flecha: ['g1', 'g8'] }],
        },
        {
          san: 'Bxg6+ hxg6 Ng5+ Kg8',
          di: 'El alfil captura la torre y el peón recaptura: las blancas ganan una torre a cambio de un alfil. El caballo da jaque desde g5 y el rey vuelve a g8.',
        },
        {
          san: 'Rge1',
          di: 'Steinitz lleva la otra torre a la columna e, que está libre. El PGN termina aquí con el resultado 1-0: ganó Steinitz, con mucho material de ventaja.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c27-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r3nrk1/1bpqbppp/p2pn3/1p2p3/4P1P1/2PPNN1P/PPB1QP2/R1B1K2R w KQ - 8 14',
        objetivo: 'llega', pieza: 'e3', destino: 'f5', solucion: ['e3f5'],
        enunciado: 'Eres Steinitz. Tu caballo de e3 puede saltar a una casilla muy molesta, desde donde ataca el alfil de e7.',
        explicacion: 'Nf5: el caballo ataca el alfil de e7 y desde ahí molesta al rey negro.',
        pistas: { 'no-cumple-objetivo': 'Lleva el caballo de e3 a la casilla f5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c27-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r4rk1/1bn1q1np/3p2pQ/p2P1pP1/1ppBP3/5N1P/PPB2P2/2KR3R w - - 0 25',
        objetivo: 'llega', pieza: 'd4', destino: 'f6', solucion: ['d4f6'],
        enunciado: 'Eres Steinitz. Tu dama ya está en h6, cerca del rey. Lleva tu alfil de d4 junto al rey negro.',
        explicacion: 'Bf6: el alfil y la dama atacan juntos el caballo de g7.',
        pistas: { 'no-cumple-objetivo': 'El alfil de d4 sube por la diagonal hasta f6.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c27-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r4rk1/1bn3np/3p1BqQ/p2P1p2/1pp5/5N1P/PPB2P2/2KR3R w - - 0 28',
        objetivo: 'llega', pieza: 'f6', destino: 'g7', solucion: ['f6g7'],
        enunciado: 'Eres Steinitz. Las dos damas se atacan. En vez de cambiarlas, gana una pieza con tu alfil de f6.',
        explicacion: 'Bxg7: el alfil se lleva el caballo. Si cambian damas, te quedas con una pieza más.',
        pistas: { 'no-cumple-objetivo': 'Tu alfil de f6 puede capturar el caballo de g7.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Steinitz y Blackburne!' },
  ],
};
