// Apertura básica 5: Gambito de Dama (variante ortodoxa) con blancas. 1.d4 d5 2.c4 e6 3.Nc3 Nf6 4.Bg5 Be7 5.e3 O-O 6.Nf3 Nbd7 7.Rc1 c6 8.Bd3 dxc4 9.Bxc4 Nd5 10.Bxe7 Qxe7
// Fuentes PGN (cursos de Eric): "Starting Out: The Queen's Gambit Declined" (McDonald), "Queen's Gambit Declined" (Sadler), "FSQueensGambit" (A. Martin),
// "Mineriva - Queen's Gambit Accepted", "Noomen Short and side lines" y "Short & Sweet: The Slav". Cada jugada (principal y variantes) se buscó con tools/explorar-apertura.mjs.
// Comprobado con Stockfish (prof. 18): 2...dxc4 3.Nf3 Nf6 4.e3 e6 5.Bxc4 deja una ventaja blanca pequeña (+0,25); 2...Nf6 3.cxd5 Nxd5 4.e4 Nf6 5.Nc3 da más espacio a las blancas (+0,5 a +1,2).
// Estilo: peones centrales. Las explicaciones de Capi son originales (CC BY 4.0).

export default {
  id: 'a05',
  numero: 5,
  titulo: 'Gambito de Dama',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Gambito de Dama',
      texto: 'Tu peón de c4 ataca el centro negro. ¡Parece un regalo, pero no lo es!',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'a05-ortodoxa',
      titulo: 'Gambito de Dama: variante ortodoxa',
      cabecera: 'Gambito de Dama · Variante ortodoxa · con blancas · peones centrales',
      lado: 'w',
      intro: 'El Gambito de Dama es la gran apertura de 1.d4. Un gambito ofrece un peón a cambio de algo; aquí en realidad nadie regala nada. Llevas las blancas: presiona d5, saca tus piezas y enroca. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'd4 d5',
          di: 'Las blancas abren con el peón de dama y buscan el centro. Las negras contestan igual: los dos peones quedan frente a frente.',
          hacer: [{ marcar: ['d4', 'd5'], tipo: 'zona' }],
        },
        {
          san: 'c4',
          di: 'El peón de c4 ataca el peón de d5. Parece que ofreces un peón, pero si las negras lo comen, tú lo recuperas. Por eso no es un gambito de verdad.',
          hacer: [{ flecha: ['c4', 'd5'] }, { marcar: ['d5'], tipo: 'objetivo' }],
          variantes: [
            {
              nombre: '2…dxc4: el Gambito Aceptado',
              san: 'dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6',
              di: 'Las negras comen el peón, pero las blancas sacan piezas y lo recuperan con el alfil en c4. Quedan con algo más de espacio en el centro, una ventaja pequeña.',
            },
            {
              nombre: '2…c6: la Defensa Eslava',
              san: 'c6 Nf3 Nf6 Nc3 dxc4 a4 Bf5',
              di: 'Con c6 las negras defienden d5 con un peón y dejan libre su alfil de c8 para salir al lado de afuera. Es una defensa muy sólida. Con a4 las blancas frenan ...b5 y se preparan para recuperar el peón.',
            },
            {
              nombre: '2…Nf6: cambio en d5',
              san: 'Nf6 cxd5 Nxd5 e4 Nf6 Nc3',
              di: 'Si las negras sacan el caballo, las blancas cambian en d5 y plantan un peón en e4. Ahora tienen peones en d4 y e4: más espacio y un centro grande que las negras deberán atacar.',
            },
          ],
        },
        {
          san: 'e6 Nc3',
          di: 'Con e6 las negras protegen d5, pero encierran a su alfil de c8 detrás del peón. Las blancas sacan el caballo a c3 y vuelven a presionar d5.',
          hacer: [{ flecha: ['c3', 'd5'] }, { marcar: ['c8'], tipo: 'pista' }],
        },
        {
          san: 'Nf6 Bg5',
          di: 'El caballo negro defiende d5. El alfil blanco sale a g5 y presiona a ese caballo: si lo cambia, d5 se queda sin un defensor.',
          hacer: [{ flecha: ['g5', 'f6'] }],
        },
        {
          san: 'Be7 e3',
          di: 'El alfil negro sale a e7 y prepara el enroque. El peón de e3 apoya a d4 y abre el camino al alfil de f1, que aún no se ha movido.',
          hacer: [{ marcar: ['e3'], tipo: 'sol' }],
        },
        {
          san: 'O-O Nf3',
          di: 'Las negras enrocan: rey a salvo. Las blancas sacan el caballo a f3, que vigila el centro y acerca a tu rey al enroque.',
          hacer: [{ marcar: ['g8', 'f8'], tipo: 'luz' }],
        },
        {
          san: 'Nbd7 Rc1',
          di: 'Las negras sacan su otro caballo. La torre blanca se va a c1, a la columna de c, para ocuparla cuando el peón de c4 se cambie.',
          hacer: [{ marcar: ['c1'], tipo: 'pista' }],
        },
        {
          san: 'c6 Bd3',
          di: 'c6 refuerza d5 y prepara comer en c4. El alfil blanco se coloca en d3, bien activo, mirando hacia el lado del rey negro.',
          hacer: [{ flecha: ['d3', 'h7'] }],
        },
        {
          san: 'dxc4 Bxc4',
          di: 'Ahora las negras comen en c4 y el alfil recupera el peón. El gambito era solo un préstamo: las blancas siguen con más espacio y buen desarrollo.',
          hacer: [{ marcar: ['c4'], tipo: 'sol' }],
        },
        {
          san: 'Nd5 Bxe7 Qxe7',
          di: 'El caballo negro va a d5 para cambiar piezas y respirar. Los alfiles se cambian en e7. Las blancas enrocarán enseguida: posición cómoda y plan claro.',
          hacer: [{ flecha: ['g5', 'e7'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a05-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2',
        objetivo: 'llega', pieza: 'c2', destino: 'c4', solucion: ['c2c4'],
        enunciado: 'Ya jugaste d4 y las negras respondieron d5. ¡Haz la jugada que da nombre a la apertura!',
        explicacion: 'c4 ataca el peón de d5. Si las negras lo comen, lo recuperas enseguida.',
        pistas: {
          'pieza-no-corresponde': 'Usa el peón de la columna c, junto a tu dama.',
          'no-cumple-objetivo': 'El peón de c2 avanza dos pasos hasta c4.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a05-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bq1rk1/pp1nbppp/2p1pn2/6B1/2pP4/2NBPN2/PP3PPP/2RQK2R w K - 0 9',
        objetivo: 'captura', destino: 'c4', solucion: ['d3c4'],
        enunciado: 'Las negras se comieron tu peón de c4. ¡Recupéralo con tu alfil!',
        explicacion: 'Bxc4 recupera el peón: el gambito era solo un préstamo.',
        pistas: { 'no-cumple-objetivo': 'Tu alfil de d3 puede comer en c4 por la diagonal.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces el Gambito de Dama! Presiona d5, saca tus piezas y recupera el peón.' },
  ],
};
