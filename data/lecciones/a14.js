// Apertura básica 14: Siciliana, la idea (variante clásica, con blancas). 1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 Nc6 6.Bg5 e6 7.Qd2 a6 8.O-O-O Bd7 9.f4 Be7 10.Nf3 b5
// Fuentes PGN (cursos de Eric): "Lifetime Repertoires: Classical Sicilian" (Shankland, línea 9.f4 con 10.Nf3 y la variante 9.f3 ...Nxd4 10.Qxd4) y
// "Play the Classical Sicilian" (Kanmazalp, 6.Be2 e5 7.Nb3 Be7 8.O-O O-O 9.Be3). Cada jugada (principal y variantes) se buscó con tools/explorar-apertura.mjs.
// Variantes: 6.Be2 e5 7.Nb3 Be7 8.O-O O-O 9.Be3; 7…Be7 8.O-O-O O-O 9.f4 Nxd4 10.Qxd4 Qa5; 9.f3 Nxd4 10.Qxd4 Be7.
// Comprobado con Stockfish (prof. 18): la línea principal termina en +0,4; las tres variantes quedan entre 0,0 y +0,5, es decir, posiciones parejas con ligera ventaja de quien mueve primero.
// Evito la Najdorf (5…a6), que tiene su propia lección. Estilo: peones centrales. Las explicaciones de Capi son originales (CC BY 4.0).

const TRAS_CXD4 = 'rnbqkbnr/pp2pppp/3p4/8/3pP3/5N2/PPP2PPP/RNBQKB1R w KQkq - 0 4';
const TRAS_NC6 = 'r1bqkb1r/pp2pppp/2np1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 3 6';

export default {
  id: 'a14',
  numero: 14,
  titulo: 'Siciliana: la idea',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Siciliana: la idea',
      texto: 'Las negras cambian un peón del borde por tu peón del centro. ¿Quién sale ganando? ¡Vamos a verlo!',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'a14-clasica',
      titulo: 'Siciliana clásica: el peón de c por el de d',
      cabecera: 'Siciliana · Variante clásica con 6.Bg5 · con blancas · peones centrales',
      lado: 'w',
      intro: 'Contra 1.e4 las negras suelen jugar la Siciliana. La idea: cambiar su peón de c por tu peón de d, que es central. Tú respondes sacando todas tus piezas y enrocando largo para atacar.',
      pasos: [
        {
          san: 'e4 c5',
          di: 'Abres con el peón de rey. Las negras contestan c5: un peón del borde que vigila d4, una casilla en pleno centro.',
          hacer: [{ flecha: ['c5', 'd4'] }, { marcar: ['d4'], tipo: 'objetivo' }],
        },
        {
          san: 'Nf3 d6',
          di: 'Tu caballo sale a f3 y apunta a d4. Las negras juegan d6: protegen la casilla e5 y abren camino a su alfil de c8.',
          hacer: [{ flecha: ['f3', 'd4'] }, { marcar: ['e5'], tipo: 'pista' }],
        },
        {
          san: 'd4 cxd4',
          di: 'Empujas tu peón de d y las negras lo comen. ¡Esa es la idea! Cambian su peón del borde por tu peón central y tú ganas desarrollo.',
          hacer: [{ marcar: ['d4'], tipo: 'zona' }, { flecha: ['c5', 'd4'] }],
        },
        {
          san: 'Nxd4 Nf6',
          di: 'Recuperas el peón con el caballo, que queda en el centro, muy bien colocado. El caballo negro sale a f6 y ataca tu peón de e4.',
          hacer: [{ marcar: ['d4'], tipo: 'sol' }, { flecha: ['f6', 'e4'] }],
        },
        {
          san: 'Nc3 Nc6',
          di: 'Tu otro caballo protege e4. El caballo negro sale a c6 y presiona a tu caballo de d4: ahora la lucha es entre piezas.',
          hacer: [{ flecha: ['c3', 'e4'] }, { flecha: ['c6', 'd4'] }],
          variantes: [
            {
              nombre: '6.Be2: algo más tranquilo',
              san: 'Be2 e5 Nb3 Be7 O-O O-O Be3',
              di: 'Con Be2 te preparas para enrocar corto. Las negras juegan e5 y echan a tu caballo con un peón central; este se retira a b3 y tú sigues con un desarrollo sencillo.',
            },
          ],
        },
        {
          san: 'Bg5 e6',
          di: 'Tu alfil presiona al caballo de f6, que defiende el centro negro. Las negras juegan e6: sale su alfil de f8 y d5 queda vigilada.',
          hacer: [{ flecha: ['g5', 'f6'] }, { marcar: ['f8'], tipo: 'luz' }],
        },
        {
          san: 'Qd2',
          di: 'La dama sale para dejar que la torre de a1 se mueva y prepara el enroque largo. Aquí las negras tienen varias ideas.',
          hacer: [{ marcar: ['d2'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '7…Be7: enroque rápido',
              san: 'Be7 O-O-O O-O f4 Nxd4 Qxd4 Qa5',
              di: 'Las negras sacan el alfil y enrocan pronto. Tú enrocas largo y juegas f4; ellos cambian caballos en d4 y su dama mira a tu alfil de g5, que sigue protegido por el peón de f4.',
            },
          ],
        },
        {
          san: 'a6 O-O-O',
          di: 'a6 prepara b5. Tú enrocas largo: el rey se va al flanco de dama y la torre llega a d1, mirando hacia el centro. Los reyes están en lados distintos.',
          hacer: [{ marcar: ['c1', 'd1'], tipo: 'luz' }],
        },
        {
          san: 'Bd7',
          di: 'El alfil negro sale a d7, junto a su caballo de c6, y deja su torre libre para el futuro.',
          hacer: [{ marcar: ['d7'], tipo: 'pista' }],
          variantes: [
            {
              nombre: '9.f3: apoyar e4',
              san: 'f3 Nxd4 Qxd4 Be7',
              di: 'f3 protege el peón de e4 con otro peón. Las negras cambian caballos en d4 y tú recapturas con la dama, bien puesta en el centro.',
            },
          ],
        },
        {
          san: 'f4 Be7',
          di: 'f4 da más espacio a tus peones y prepara e5. El alfil negro va a e7 para enrocar corto.',
          hacer: [{ marcar: ['f4'], tipo: 'sol' }, { flecha: ['e7', 'g5'] }],
        },
        {
          san: 'Nf3 b5',
          di: 'Retiras el caballo a f3 para proteger e5 y reforzar el centro. Las negras avanzan b5: tú juegas en el centro y contra su rey; ellas, en el flanco de dama.',
          hacer: [{ marcar: ['b5'], tipo: 'pista' }, { marcar: ['e5'], tipo: 'zona' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a14-e1', tipo: 'mueve', modo: 'ajedrez', fen: TRAS_CXD4,
        objetivo: 'llega', pieza: 'f3', destino: 'd4', solucion: ['f3d4'],
        enunciado: 'Las negras comieron tu peón de d4. ¡Recupéralo con tu caballo de f3!',
        explicacion: 'Nxd4 recupera el peón y deja al caballo en el centro.',
        pistas: { 'pieza-no-corresponde': 'Usa el caballo que está en f3.', 'no-cumple-objetivo': 'El caballo salta hacia delante y a la izquierda, a la casilla del peón comido.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'a14-e2', tipo: 'mueve', modo: 'ajedrez', fen: TRAS_NC6,
        objetivo: 'llega', pieza: 'c1', destino: 'g5', solucion: ['c1g5'],
        enunciado: 'Saca tu alfil de c1 a g5 para presionar al caballo de f6.',
        explicacion: 'Bg5 ataca al caballo, que defiende el centro negro.',
        pistas: { 'pieza-no-corresponde': 'Usa el alfil de casillas oscuras.', 'no-cumple-objetivo': 'El alfil sube en diagonal por el flanco de rey, hasta la quinta fila.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la idea de la Siciliana! Las negras cambian un peón del borde por uno central, y tú sacas piezas y enrocas largo.' },
  ],
};
