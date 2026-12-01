// Partida clásica 40: Alexander Alekhine – Siegbert Tarrasch, San Petersburgo 1914 (cabecera del PGN: "Alexander Alekhine - Siegbert Tarrasch", "St. Petersburg", 1914.??.??), 1-0 en 40 jugadas.
// Orden real de colores: en el PGN Alekhine lleva las blancas y Tarrasch las negras, así que el título es "Alekhine – Tarrasch" (no "Tarrasch – Alekhine").
// Elección documentada: es la única partida Alekhine – Tarrasch de 1914 en los PGN; es un Gambito de Rey con el Contragambito Falkbeer (1.e4 e5 2.f4 d5), una partida
// de ataque de Alekhine, con material en juego desde la apertura (un peón en d6, una dama que come un alfil y el alfil de b3 que cae después). Dura 40 jugadas y se ve entera.
// Fuente de las jugadas: "Mega Training Pack\Openings - Learning\The Expert Kings Gambit 935 Games\Expert Kings Gambit.pgn" (79 plies, última jugada 40.Qxb4+, resultado 1-0).
// Duda: la cabecera trae solo "St. Petersburg" y año 1914 (sin fecha ni ronda) y la copia viene de una base de Gambito de Rey: se usa la cabecera tal cual, sin inventar fecha.
// Valoraciones (Stockfish, profundidad 18): 10.d6 es la mejor (+2.7); 11...Nd7 12.Qxf5 no es la mejor (+1.5; 12.Bxc4 +2.5) y no se afirma que lo sea; 33...Kf8 es un error
// (mejor 33...Kh7: +0.8; con 33...Kf8 las blancas llevan +2.0); 35.Nf5 es la mejor (+2.3); 37.Qh4 es la mejor (+4.2); al final las blancas llevan +9.6.
// Lleva el color del ganador: las blancas (lado 'w'). Los ejercicios son con blancas, sin cambiar colores.
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c40',
  numero: 40,
  titulo: 'Alekhine – Tarrasch',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Alekhine – Tarrasch',
      texto: 'San Petersburgo, 1914. Un gambito de rey y una dama que come un alfil.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c40-linea',
      titulo: 'Gambito de Rey con sorpresas',
      cabecera: 'Alekhine – Tarrasch · San Petersburgo, 1914',
      lado: 'w',
      final: 'abandono',
      intro: 'En San Petersburgo, en 1914, Alexander Alekhine ganó con blancas a Siegbert Tarrasch en 40 jugadas. Empezó con un Gambito de Rey, una apertura de ataque, y su ventaja creció hacia el final.',
      pasos: [
        {
          san: 'e4 e5 f4 d5',
          di: 'Alekhine abre con el Gambito de Rey: ofrece el peón de f4 para abrir el juego. Tarrasch contesta con d5, un contraataque en el centro (se llama Contragambito Falkbeer).',
        },
        {
          san: 'exd5 e4 d3 Nf6',
          di: 'Alekhine toma el peón de d5 y Tarrasch avanza e4. Alekhine ataca ese peón con d3, y Tarrasch saca el caballo a f6 para protegerlo.',
        },
        {
          san: 'dxe4 Nxe4 Nf3 Bf5',
          di: 'Alekhine toma el peón de e4 y Tarrasch recupera con el caballo. Alekhine saca su caballo a f3, y el alfil negro va a f5, donde protege al caballo de e4.',
        },
        {
          san: 'Be3 c6 Bc4 b5',
          di: 'Alekhine coloca el alfil en e3. Tarrasch ataca el peón de d5 con c6, y el alfil blanco sale a c4 a protegerlo. Tarrasch responde b5, que ataca ese alfil.',
        },
        {
          san: 'Bb3 c5 d6 c4',
          di: 'El alfil se retira a b3. Tarrasch juega c5 y Alekhine empuja d6, metiendo su peón en el campo negro. Tarrasch contesta c4, atacando el alfil de b3.',
        },
        {
          san: 'Qd5 Nd7 Qxf5 Nxd6',
          di: 'Alekhine coloca la dama en d5 y ataca a la vez al caballo de e4 y al alfil de f5. Tarrasch juega Nd7, Alekhine se come el alfil, pero Nxd6 recupera el peón y ataca a la dama.',
          hacer: [{ flecha: ['d5', 'f5'] }],
        },
        {
          san: 'Qd5 Be7 O-O O-O',
          di: 'La dama blanca vuelve a d5. Tarrasch saca el alfil a e7 y los dos enrocan: los reyes quedan a salvo.',
        },
        {
          san: 'Nc3 Nf6 Qd2 cxb3',
          di: 'Alekhine saca el caballo a c3. Tarrasch ataca la dama con Nf6, que se retira a d2, y entonces cxb3: el peón por fin se come el alfil de b3.',
        },
        {
          san: 'axb3 b4 Nd5 Nf5',
          di: 'Alekhine recupera con el peón de a. Tarrasch ataca el caballo de c3 con b4. El caballo salta a d5 y Tarrasch juega Nf5, atacando el alfil de e3.',
        },
        {
          san: 'Nxe7+ Qxe7 Rfe1 Rfd8',
          di: 'Alekhine cambia su caballo por el alfil de e7, con jaque. Tarrasch recupera con la dama. Alekhine pone una torre en e1 y Tarrasch una en d8.',
        },
        {
          san: 'Bd4 Nxd4 Nxd4 Qc5',
          di: 'Se cambian los alfiles y caballos en d4. Tarrasch lleva la dama a c5 para atacar el caballo que quedó en d4.',
        },
        {
          san: 'Rad1 Rd5 h3 Rad8',
          di: 'Alekhine pone la otra torre en d1. Tarrasch coloca una torre en d5 y dobla torres con Rad8. Alekhine da aire a su rey con h3.',
        },
        {
          san: 'c3 h6 Qd3 Qd6',
          di: 'c3 ataca el peón de b4 y protege el caballo de d4. Tarrasch juega h6, dando aire a su rey. Las damas quedan en la misma columna, la d.',
        },
        {
          san: 'Qf3 Nh5 Re4 Nf6 Re3 Nh5 Rf1 Nf6',
          di: 'Alekhine pone la dama en f3 y las torres blancas se mueven por la columna e, mientras el caballo negro va y viene entre f6 y h5. La partida sigue con una pequeña ventaja blanca.',
        },
        {
          san: 'Rfe1 Qc5 Kh2 Rc8',
          di: 'Alekhine vuelve con la torre a e1. Tarrasch lleva la dama a c5 y Alekhine aparta su rey a h2. La torre negra pasa a c8.',
        },
        {
          san: 'R1e2',
          di: 'Alekhine dobla las torres en la columna e con R1e2. Ahora Tarrasch tiene que elegir bien su jugada de rey.',
          variantes: [
            {
              nombre: 'Mejor era Kh7',
              san: 'Kh7 Nc2',
              di: 'Con el rey en h7 las negras se defienden mejor y la ventaja blanca sigue siendo pequeña.',
            },
          ],
        },
        {
          san: 'Kf8 Re5 Rcd8 Nf5',
          di: 'Tarrasch juega Kf8, un error. Alekhine pone la torre en e5 y, tras Rcd8, salta con el caballo a f5, una casilla muy fuerte que ataca los peones de h6 y g7.',
          hacer: [{ flecha: ['d4', 'f5'] }],
        },
        {
          san: 'Qb6 Qg3 Nh5 Qh4',
          di: 'Tarrasch lleva la dama a b6. Alekhine la lleva a g3, y el caballo de h5 la ataca. Alekhine juega Qh4, que a su vez ataca ese caballo: ya tiene una gran ventaja.',
        },
        {
          san: 'Rxe5 fxe5 Rd1 Re3',
          di: 'Tarrasch cambia una torre en e5 y mete la otra en d1, buscando jaques. Alekhine responde con Re3 y mantiene todo bajo control.',
        },
        {
          san: 'Qg6 Qxb4+',
          di: 'Tarrasch juega Qg6. Alekhine gana el peón de b4 con jaque. La ventaja de las blancas es enorme, y Alekhine ganó la partida.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c40-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rn1qkb1r/p4ppp/8/1ppP1b2/4nP2/1B2BN2/PPP3PP/RN1QK2R w KQkq - 0 10',
        objetivo: 'llega', pieza: 'd5', destino: 'd6', solucion: ['d5d6'],
        enunciado: 'Eres Alekhine. Tu peón de d5 puede meterse en el campo negro. ¡Empújalo!',
        explicacion: 'd6! El peón se mete en el campo negro y molesta mucho. Es la jugada más fuerte de la posición.',
        pistas: { 'no-cumple-objetivo': 'El peón de d5 da un paso adelante, a d6.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c40-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '3r1k2/p4pp1/1q5p/3rRN1n/1p3P2/1PP3QP/1P2R1PK/8 w - - 22 37',
        objetivo: 'llega', pieza: 'g3', destino: 'h4', solucion: ['g3h4'],
        enunciado: 'Eres Alekhine. El caballo de h5 ataca tu dama. ¡Sácala de ahí y ataca a ese caballo!',
        explicacion: 'Qh4: tu dama se salva y ataca al caballo de h5. Es la mejor jugada, con ventaja grande.',
        pistas: { 'no-cumple-objetivo': 'La dama de g3 da un paso a h4: desde ahí mira al caballo de h5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c40-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '3r1k2/p4pp1/5n1p/2qrR3/1p1N1P2/1PP2Q1P/1P2R1PK/8 w - - 18 35',
        objetivo: 'llega', pieza: 'd4', destino: 'f5', solucion: ['d4f5'],
        enunciado: 'Eres Alekhine. Tu caballo de d4 puede saltar a una casilla muy activa, cerca del rey negro. ¡Llévalo a f5!',
        explicacion: 'Nf5: el caballo ataca los peones de h6 y g7 y molesta al rey negro. Es la mejor jugada.',
        pistas: { 'no-cumple-objetivo': 'El caballo de d4 salta en L hasta la casilla f5.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Alekhine y Tarrasch!' },
  ],
};
