// Apertura avanzada 14: Siciliana Scheveningen (con negras · peones centrales). 1.e4 c5 2.Nf3 e6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 d6 ...
// Línea 1 (columna principal, 6.Be2): 6.Be2 Be7 7.O-O O-O 8.f4 Nc6 9.Be3 a6 10.a4 Qc7 11.Kh1 Re8 12.Bf3 Rb8 13.Qd2 Bd7 14.Nb3 b6.
//   Variantes: 9…Bd7 10.Qe1 Nxd4 11.Bxd4; 9…a6 10.Qe1 Nxd4 11.Bxd4 b5 12.a3 Bb7; 11.Kh1 Bd7 12.Nb3; 12.Bf3 Bd7 13.Nb3; 13.g4 Nxd4 14.Bxd4 e5 15.fxe5.
// Línea 2 (Ataque Keres, 6.g4): 6.g4 h6 7.h4 Nc6 8.Rg1 h5 9.gxh5 Nxh5 10.Bg5 Nf6 11.Qd2 Qb6 12.Nb3 a6 13.O-O-O Bd7 14.Rg3 Qc7 15.Bg2 Nh5 16.Rh3 Rc8.
//   Variantes: 6…Nc6 7.g5 Nd7 8.Be3; 6…e5 7.Nf5 h5; 7.h4 Be7 8.Rg1 d5; 8…h5 9.g5 Ng4; 14.Be2 Qc7.
// Línea 3 (Ataque Inglés, 6.Be3): 6.Be3 Be7 7.f3 O-O 8.Qd2 Nc6 9.O-O-O a6 10.g4 Nxd4 11.Bxd4 b5 12.g5 Nd7 13.h4 Qa5 14.Kb1 b4 15.Ne2 e5 16.Be3 Nc5.
//   Variantes: 6.f4 Nc6 7.Be3 Be7 8.Qf3 O-O 9.O-O-O Qc7; 6.Bc4 Be7 7.Bb3; 6…a6 7.f3 Be7 8.Qd2 O-O 9.O-O-O Nc6; 9…d5 10.Be2 dxe4 11.Nxc6 bxc6 12.Qxd8 Rxd8.
// Fuentes PGN (cursos de Eric): "Understanding Before Moving 3: Sicilian Structures, Najdorf & Scheveningen" (Grooten; capítulos 6.Be2, 6.g4, 6.Be3 y 6.Bc4) y
//   "Play the Open Sicilian Part 2" (Santos; capítulo Scheveningen, 6.g4). Cada jugada, principal y de variantes, se buscó con tools/explorar-apertura.mjs
//   (rutas Scheveningen, Sicilian y Najdorf); las líneas largas de 6.g4 y 6.Be3 se apoyan en pocas partidas modelo de esos cursos (de 6 a 27 líneas según la jugada).
// Stockfish (prof. 18): línea 1 +0,7 (casi pareja); línea 2 +0,9 y línea 3 +0,8: las blancas están algo más cómodas, por eso el texto lo dice. Variantes: las de 6.Be2 quedan entre +0,1 y +0,4;
//   6…Nc6 7.g5 Nd7 8.Be3 (+1,3), 6…e5 7.Nf5 h5 (+1,1) y 14.Be2 Qc7 (+1,7) favorecen a las blancas; 6.f4 …Qc7 (+1,1); 6.Bc4 Be7 7.Bb3 y 9…d5 quedan en +0,2 y +0,8.
// Lado del niño: negras ('b'). Los ejercicios usan el tablero "girado" (tú abajo, como si fueras blancas). Las explicaciones de Capi son originales (CC BY 4.0).

// Posiciones finales de las líneas 1 y 2 (para la estructura y los errores típicos).
const FIN_CLASICA = '1r2r1k1/2qbbppp/ppnppn2/8/P3PP2/1NN1BB2/1PPQ2PP/R4R1K w - - 0 15';
const FIN_KERES = '2r1kb1r/1pqb1pp1/p1npp3/6Bn/4P2P/1NN4R/PPPQ1PB1/2KR4 w k - 8 17';
// Posiciones al espejo: el niño mueve con "blancas" lo que en la partida real juegan las negras.
const ESPEJO_TRAS_G4 = 'r1bqkb1r/ppp2p1p/2n5/3np1p1/8/3PPN2/PP3PPP/RNBQKB1R w KQkq - 0 6'; // 6.g4: ...h6 (aquí h2-h3)
const ESPEJO_ENROQUE = 'r1bq1rk1/ppp1bppp/2n5/3np3/8/3PPN2/PP2BPPP/RNBQK2R w KQ - 3 7'; // 7.O-O: ...O-O (aquí O-O)
const ESPEJO_TRAS_RG1 = 'r1bqkbr1/ppp2p2/2n5/3np1pp/8/2NPPN1P/PP3PP1/R1BQKB1R w KQq - 2 8'; // 8.Rg1: ...h5 (aquí h3-h4)
const ESPEJO_TRAS_BG5 = 'r2qkbr1/ppp2p2/2n5/3np2p/6bN/2NPP3/PP3PP1/R1BQKB1R w KQq - 1 10'; // 10.Bg5: ...Nf6 (aquí Nh4-f3)
const ESPEJO_TRAS_KB1 = '1k1r1b1r/pppq4/2n2p2/3bp2p/QP4p1/P2PP3/3NBPPP/R1B2RK1 w - - 2 14'; // 14.Kb1: ...b4 (aquí b4-b5)

export default {
  id: 'v14',
  numero: 14,
  titulo: 'Siciliana Scheveningen',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Siciliana Scheveningen',
      texto: 'Peones en d6 y e6, piezas detrás y un contragolpe preparado: una Siciliana sólida frente a los ataques más fuertes.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'v14-clasica',
      titulo: 'Scheveningen: la columna principal',
      cabecera: 'Siciliana Scheveningen · 6.Be2 · con negras · peones centrales',
      lado: 'b',
      intro: 'En la Scheveningen levantas una barrera de peones en d6 y e6 y colocas tus piezas detrás. Contra 6.Be2 sigues la columna principal: ...Be7, ...O-O, ...Nc6 y un plan tranquilo en el flanco de dama.',
      pasos: [
        {
          san: 'e4 c5',
          di: 'Las blancas abren con e4 y tú contestas c5, vigilando la casilla d4. Así empieza toda la familia de las Sicilianas.',
          hacer: [{ flecha: ['c5', 'd4'] }, { marcar: ['d4'], tipo: 'objetivo' }],
        },
        {
          san: 'Nf3 e6',
          di: 'El caballo blanco apunta a d4. Con ...e6 empiezas a levantar tu muro de peones y abres la salida de tu alfil de f8.',
          hacer: [{ marcar: ['e6'], tipo: 'sol' }, { marcar: ['f8'], tipo: 'luz' }],
        },
        {
          san: 'd4 cxd4',
          di: 'Cambias tu peón de c por el peón central blanco: así ganas una columna c abierta para tus torres.',
          hacer: [{ marcar: ['c8', 'c7'], tipo: 'zona' }],
        },
        {
          san: 'Nxd4 Nf6',
          di: 'El caballo blanco recupera en d4. Tu caballo sale a f6 y ataca el peón de e4: obligas a las blancas a defenderlo.',
          hacer: [{ flecha: ['f6', 'e4'] }],
        },
        {
          san: 'Nc3 d6',
          di: 'Las blancas protegen e4 con el otro caballo. Con ...d6 completas la estructura Scheveningen: peones en d6 y e6, una barrera central compacta.',
          hacer: [{ marcar: ['d6', 'e6'], tipo: 'sol' }],
        },
        {
          san: 'Be2 Be7',
          di: 'Con Be2 las blancas se preparan para enrocar. Tu alfil va a e7: protege tu futuro enroque y deja libre la casilla de la torre.',
          hacer: [{ marcar: ['e7'], tipo: 'sol' }, { marcar: ['f8'], tipo: 'luz' }],
        },
        {
          san: 'O-O O-O',
          di: 'Los dos enrocan corto. Cada rey queda a salvo y empieza la lucha por el centro y por las bandas.',
          hacer: [{ marcar: ['g1', 'g8'], tipo: 'luz' }],
        },
        {
          san: 'f4 Nc6',
          di: 'f4 gana espacio y prepara e5 contra tu caballo de f6. Tu caballo sale a c6 y presiona al caballo de d4: tus piezas ya están en su sitio.',
          hacer: [{ flecha: ['c6', 'd4'] }, { marcar: ['f4'], tipo: 'x' }],
        },
        {
          san: 'Be3',
          di: 'El alfil se coloca en e3 y apoya al caballo de d4. Ahora tú eliges un plan: el más usual es ...a6 para preparar ...Qc7 y ...b5.',
          hacer: [{ marcar: ['e3'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '9…Bd7: más prudente',
              san: 'Bd7 Qe1 Nxd4 Bxd4',
              di: 'Con ...Bd7 sacas primero el alfil de c8. Las blancas juegan Qe1, cambias caballos y recapturan con el alfil. La posición queda pareja.',
            },
          ],
        },
        {
          san: 'a6',
          di: 'Con ...a6 vigilas la casilla b5 y te preparas para avanzar ...b5. Es un plan lento pero muy sólido: así piensa la Scheveningen.',
          hacer: [{ marcar: ['a6'], tipo: 'sol' }, { marcar: ['b5'], tipo: 'pista' }],
          variantes: [
            {
              nombre: '10.Qe1: dama al ataque',
              san: 'Qe1 Nxd4 Bxd4 b5 a3 Bb7',
              di: 'Si las blancas juegan Qe1 en vez de a4, cambias caballos y avanzas ...b5. Tu alfil sale a b7 y la posición está pareja.',
            },
          ],
        },
        {
          san: 'a4 Qc7',
          di: 'Con a4 las blancas frenan tu avance ...b5. Tu dama va a c7: protege tu caballo de c6, vigila la columna c y deja libre tu casilla d8.',
          hacer: [{ marcar: ['a4'], tipo: 'x' }, { flecha: ['c7', 'c6'] }],
        },
        {
          san: 'Kh1',
          di: 'Las blancas ponen el rey en h1, lejos de la diagonal a7-g1, donde podría haber clavadas. Es una jugada típica de espera.',
          hacer: [{ marcar: ['h1'], tipo: 'luz' }],
          variantes: [
            {
              nombre: '11…Bd7: sin ...Re8',
              san: 'Bd7 Nb3',
              di: 'Puedes sacar tu alfil de c8 antes que la torre. Las blancas retiran el caballo a b3 y la posición sigue pareja y sólida.',
            },
          ],
        },
        {
          san: 'Re8 Bf3',
          di: 'Tu torre va a e8 y apoya un futuro ...e5. El alfil blanco se coloca en f3 y protege el peón de e4.',
          hacer: [{ marcar: ['e8'], tipo: 'sol' }, { marcar: ['e4'], tipo: 'pista' }],
          variantes: [
            {
              nombre: '12…Bd7: otra idea',
              san: 'Bd7 Nb3',
              di: 'En lugar de ...Rb8 puedes jugar ...Bd7 enseguida. Las blancas retiran el caballo a b3 y tu juego sigue siendo cómodo.',
            },
          ],
        },
        {
          san: 'Rb8',
          di: 'Tu torre sale de a8 a b8: apoya el avance ...b5 y deja libre la esquina. Todo tu juego está en el flanco de dama.',
          hacer: [{ marcar: ['b8'], tipo: 'sol' }, { flecha: ['b8', 'b5'] }],
          variantes: [
            {
              nombre: '13.g4: empujar peones',
              san: 'g4 Nxd4 Bxd4 e5 fxe5',
              di: 'Las blancas empujan g4 para atacar tu rey. Tú cambias caballos y golpeas en el centro con ...e5: la posición queda pareja.',
            },
          ],
        },
        {
          san: 'Qd2 Bd7',
          di: 'La dama blanca va a d2 y conecta sus torres. Tu alfil de c8 sale por fin a d7 y protege al caballo de c6.',
          hacer: [{ marcar: ['d7'], tipo: 'sol' }],
        },
        {
          san: 'Nb3 b6',
          di: 'El caballo se retira a b3 y cede el centro. Tú juegas ...b6 y vigilas c5 y a5. Las blancas están algo más cómodas, pero tu estructura es firme.',
          hacer: [{ marcar: ['b6'], tipo: 'sol' }, { marcar: ['b3'], tipo: 'x' }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'v14-keres',
      titulo: 'Ataque Keres: 6.g4',
      cabecera: 'Siciliana Scheveningen · Ataque Keres 6.g4 · con negras · peones centrales',
      lado: 'b',
      intro: 'El Ataque Keres es el más afilado: las blancas lanzan el peón de g sin enrocar. Tu respuesta es contragolpear con ...h6 y ...h5 antes de que sus peones lleguen a tu rey. ¡No te quedes quieto!',
      pasos: [
        {
          san: 'e4 c5 Nf3 e6',
          di: 'Empiezas igual: e4 y c5, Nf3 y e6. Con ...e6 levantas tu muro de peones y preparas la salida de tu alfil de f8.',
          hacer: [{ marcar: ['e6'], tipo: 'sol' }],
        },
        {
          san: 'd4 cxd4 Nxd4 Nf6',
          di: 'Cambias el peón de c por el peón central y tu caballo sale a f6 atacando e4. Las blancas pueden elegir entre varios sistemas.',
          hacer: [{ flecha: ['f6', 'e4'] }],
        },
        {
          san: 'Nc3 d6',
          di: 'Con ...d6 llegas a la Scheveningen: peones en d6 y e6. Ahora las blancas pueden elegir; veamos el sistema más agresivo.',
          hacer: [{ marcar: ['d6', 'e6'], tipo: 'sol' }],
        },
        {
          san: 'g4',
          di: '6.g4 es el Ataque Keres: las blancas lanzan el peón de g para echar a tu caballo de f6 y quedarse con el espacio.',
          hacer: [{ flecha: ['g4', 'g5'] }, { marcar: ['f6'], tipo: 'objetivo' }],
          variantes: [
            {
              nombre: '6…Nc6: más arriesgado',
              san: 'Nc6 g5 Nd7 Be3',
              di: 'Con ...Nc6 permites g5 y tu caballo debe retirarse a d7. Las blancas quedan con más espacio y algo mejor: es un camino más difícil.',
            },
            {
              nombre: '6…e5: echar al caballo',
              san: 'e5 Nf5 h5',
              di: 'Con ...e5 atacas al caballo, que salta a f5. Tú sigues con ...h5 contra g4, pero el caballo en f5 incomoda: las blancas están algo mejor.',
            },
          ],
        },
        {
          san: 'h6',
          di: 'Con ...h6 evitas que g5 eche a tu caballo de f6. Es la respuesta más usual al Ataque Keres.',
          hacer: [{ marcar: ['h6'], tipo: 'sol' }],
        },
        {
          san: 'h4',
          di: 'h4 prepara g5 otra vez. Los peones blancos avanzan hacia tu rey: ¡hay que reaccionar rápido!',
          hacer: [{ flecha: ['h4', 'h5'] }, { marcar: ['g4'], tipo: 'x' }],
          variantes: [
            {
              nombre: '7…Be7: sin sacar el caballo',
              san: 'Be7 Rg1 d5',
              di: 'Puedes sacar el alfil primero. Tras Rg1 golpeas con ...d5 en el centro: abres las líneas antes de que sus peones lleguen.',
            },
          ],
        },
        {
          san: 'Nc6 Rg1',
          di: 'Sacas el caballo a c6 y vigilas d4. La torre blanca se pone en g1, detrás de sus peones, lista para apoyar g5.',
          hacer: [{ flecha: ['c6', 'd4'] }, { marcar: ['g1'], tipo: 'pista' }],
        },
        {
          san: 'h5',
          di: '¡Contragolpe! Con ...h5 atacas el peón de g4 y rompes la cadena de peones blancos. La idea central: no esperar a ser atacado.',
          hacer: [{ flecha: ['h6', 'h5'] }, { marcar: ['g4'], tipo: 'objetivo' }],
          variantes: [
            {
              nombre: '9.g5: cerrar la banda',
              san: 'g5 Ng4',
              di: 'Si las blancas empujan g5, tu caballo salta a g4: ocupa una casilla activa y apunta al peón de f2. La posición sigue pareja.',
            },
          ],
        },
        {
          san: 'gxh5 Nxh5',
          di: 'Las blancas capturan y tu caballo recupera el peón en h5. La columna g queda abierta para la torre blanca.',
          hacer: [{ marcar: ['h5'], tipo: 'sol' }, { marcar: ['g1', 'g2', 'g3'], tipo: 'zona' }],
        },
        {
          san: 'Bg5 Nf6',
          di: 'El alfil blanco ataca tu dama por la diagonal. Tu caballo vuelve a f6 y tapa el camino: así la protege.',
          hacer: [{ flecha: ['g5', 'd8'] }, { marcar: ['f6'], tipo: 'sol' }],
        },
        {
          san: 'Qd2 Qb6',
          di: 'La dama blanca sale a d2 para enrocar largo. Tu dama va a b6: ataca el caballo de d4 y el peón de b2.',
          hacer: [{ flecha: ['b6', 'd4'] }, { flecha: ['b6', 'b2'] }],
        },
        {
          san: 'Nb3 a6',
          di: 'El caballo se retira a b3 para no ser atacado. Tú juegas ...a6 y vigilas la casilla b5, mientras tu dama sigue activa.',
          hacer: [{ marcar: ['a6'], tipo: 'sol' }, { marcar: ['b5'], tipo: 'pista' }],
        },
        {
          san: 'O-O-O Bd7',
          di: 'Las blancas enrocan largo: ahora los reyes están en bandas opuestas. Tu alfil sale a d7 y protege al caballo de c6.',
          hacer: [{ marcar: ['c1'], tipo: 'objetivo' }, { marcar: ['d7'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '14.Be2: preparar h5',
              san: 'Be2 Qc7',
              di: 'Las blancas retiran el alfil a e2 y dejan la torre libre. Tu dama va a c7, pero las blancas tienen más iniciativa: hay que defender con cuidado.',
            },
          ],
        },
        {
          san: 'Rg3 Qc7',
          di: 'La torre blanca pasa a g3 para llegar a h3. Tu dama va a c7: protege tu centro y vigila la columna c, tu zona de ataque.',
          hacer: [{ marcar: ['g3'], tipo: 'x' }, { marcar: ['c7'], tipo: 'sol' }],
        },
        {
          san: 'Bg2 Nh5',
          di: 'El alfil se coloca en g2 y tu caballo salta a h5: ataca la torre de g3 y la obliga a moverse.',
          hacer: [{ flecha: ['h5', 'g3'] }],
        },
        {
          san: 'Rh3 Rc8',
          di: 'La torre se retira a h3 y apoya el avance del peón de h. Tú pones la torre en c8, en la columna c, frente al rey blanco. Las blancas están algo mejor; hay que jugar con precisión.',
          hacer: [{ marcar: ['c8', 'c1'], tipo: 'zona' }, { marcar: ['h3'], tipo: 'x' }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'v14-ingles',
      titulo: 'Ataque Inglés: 6.Be3',
      cabecera: 'Siciliana Scheveningen · Ataque Inglés 6.Be3 · con negras · peones centrales',
      lado: 'b',
      intro: 'Con 6.Be3 las blancas arman el Ataque Inglés: f3, Qd2, enroque largo y g4. Tú contestas con ...Be7, ...O-O y ...Nc6, y lanzas tu propio ataque con ...a6, ...b5 y ...Qa5 contra su rey.',
      pasos: [
        {
          san: 'e4 c5 Nf3 e6',
          di: 'Empiezas igual: e4 y c5, Nf3 y e6. Tu muro de peones ya está en marcha.',
          hacer: [{ marcar: ['e6'], tipo: 'sol' }],
        },
        {
          san: 'd4 cxd4 Nxd4 Nf6',
          di: 'Cambias el peón de c por el peón de d, y tu caballo sale a f6 para atacar e4.',
          hacer: [{ flecha: ['f6', 'e4'] }],
        },
        {
          san: 'Nc3 d6',
          di: 'Con ...d6 completas la Scheveningen. Ahora las blancas escogen su sistema: aquí tienes otras dos ideas que verás a menudo.',
          hacer: [{ marcar: ['d6', 'e6'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '6.f4: espacio y dama a f3',
              san: 'f4 Nc6 Be3 Be7 Qf3 O-O O-O-O Qc7',
              di: 'Con f4 y la dama en f3 las blancas ganan espacio y enrocan largo. Tu dama va a c7, pero ellas quedan algo mejor: es un sistema serio.',
            },
            {
              nombre: '6.Bc4: el alfil activo',
              san: 'Bc4 Be7 Bb3',
              di: 'El alfil blanco apunta a f7 desde c4. Tu alfil sale a e7 y las blancas lo retiran a b3. Tú sigues con tu plan: la posición es pareja.',
            },
          ],
        },
        {
          san: 'Be3',
          di: 'Aquí está el Ataque Inglés: el alfil sale a e3, la dama irá a d2 y las blancas enrocarán largo para lanzar un ataque de peones.',
          hacer: [{ marcar: ['e3'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '6…a6: otro orden',
              san: 'a6 f3 Be7 Qd2 O-O O-O-O Nc6',
              di: 'Si juegas ...a6 primero y ...Be7 después, llegas a una posición muy parecida, con ...a6 ya jugado. Es otra forma de llegar al mismo plan.',
            },
          ],
        },
        {
          san: 'Be7 f3',
          di: 'Tu alfil sale a e7. f3 protege e4 y prepara g4: las blancas ya piensan en atacar tu rey.',
          hacer: [{ marcar: ['f3'], tipo: 'sol' }],
        },
        {
          san: 'O-O Qd2',
          di: 'Tú enrocas corto. La dama blanca va a d2 y prepara el enroque largo, con los reyes en bandas opuestas.',
          hacer: [{ marcar: ['g8'], tipo: 'luz' }, { marcar: ['d2'], tipo: 'sol' }],
        },
        {
          san: 'Nc6 O-O-O',
          di: 'Tu caballo sale a c6 y presiona al de d4. Las blancas enrocan largo: ¡empieza la carrera de ataques!',
          hacer: [{ flecha: ['c6', 'd4'] }, { marcar: ['c1'], tipo: 'objetivo' }],
          variantes: [
            {
              nombre: '9…d5: golpe en el centro',
              san: 'd5 Be2 dxe4 Nxc6 bxc6 Qxd8 Rxd8',
              di: 'Con ...d5 abres el centro de golpe. Tras los cambios de caballos y de damas queda un final tranquilo, con una ligera ventaja blanca.',
            },
          ],
        },
        {
          san: 'a6 g4',
          di: 'Con ...a6 preparas ...b5. Las blancas lanzan g4: sus peones avanzarán hacia tu rey.',
          hacer: [{ marcar: ['a6'], tipo: 'sol' }, { flecha: ['g4', 'g5'] }],
        },
        {
          san: 'Nxd4 Bxd4',
          di: 'Cambias caballos para aliviar la presión. Las blancas recapturan con el alfil, que queda muy fuerte en el centro.',
          hacer: [{ marcar: ['d4'], tipo: 'x' }],
        },
        {
          san: 'b5 g5',
          di: 'Avanzas ...b5: es tu ataque contra el rey blanco. g5 echa a tu caballo de f6.',
          hacer: [{ flecha: ['b5', 'b4'] }, { marcar: ['f6'], tipo: 'objetivo' }],
        },
        {
          san: 'Nd7 h4',
          di: 'Tu caballo se retira a d7. Las blancas siguen con h4: los peones de g y h son su ariete contra tu rey.',
          hacer: [{ marcar: ['d7'], tipo: 'sol' }, { marcar: ['g5', 'h4'], tipo: 'x' }],
        },
        {
          san: 'Qa5 Kb1',
          di: 'Tu dama va a a5 y mira a la dama blanca de d2. Las blancas ponen su rey en b1, fuera de la línea de fuego.',
          hacer: [{ flecha: ['a5', 'd2'] }, { marcar: ['b1'], tipo: 'luz' }],
        },
        {
          san: 'b4 Ne2',
          di: 'Tu peón llega a b4 y echa al caballo de c3. El caballo se va a e2: así empieza tu ataque en el flanco de dama.',
          hacer: [{ marcar: ['b4'], tipo: 'sol' }, { marcar: ['c3'], tipo: 'x' }],
        },
        {
          san: 'e5 Be3',
          di: 'Con ...e5 atacas al alfil de d4 y te quedas con el centro. El alfil retrocede a e3.',
          hacer: [{ flecha: ['e5', 'd4'] }],
        },
        {
          san: 'Nc5',
          di: 'Tu caballo llega a c5, una casilla excelente: desde allí ataca e4 y d3. Las blancas están algo más cómodas, pero tienes juego.',
          hacer: [{ marcar: ['c5'], tipo: 'sol' }, { flecha: ['c5', 'e4'] }],
        },
      ],
    },
    {
      tipo: 'explicacion',
      fen: FIN_CLASICA,
      modo: 'suelta',
      pasos: [
        { di: 'Tus peones en d6 y e6 forman una barrera compacta frente a tu rey.', hacer: [{ marcar: ['d6', 'e6'], tipo: 'sol' }] },
        { di: 'Los peones de a6 y b6 vigilan las casillas b5, a5 y c5.', hacer: [{ limpiar: true }, { marcar: ['a6', 'b6'], tipo: 'sol' }] },
        { di: 'Tus torres en b8 y e8 se preparan para los avances ...b5 y ...e5.', hacer: [{ limpiar: true }, { marcar: ['b8', 'e8'], tipo: 'luz' }] },
        { di: 'Tu plan: ...e5 o ...d5 para abrir el centro cuando estés listo.', hacer: [{ limpiar: true }, { flecha: ['e6', 'e5'] }, { flecha: ['d6', 'd5'] }] },
        { di: 'Las blancas tienen más espacio con f4 y a4, pero puedes esperar con calma.', hacer: [{ limpiar: true }, { marcar: ['f4', 'a4'], tipo: 'x' }] },
      ],
    },
    {
      tipo: 'explicacion',
      fen: FIN_KERES,
      modo: 'suelta',
      pasos: [
        { di: 'Los reyes están en bandas opuestas: el blanco en c1 y el tuyo, todavía en e8.', hacer: [{ marcar: ['c1'], tipo: 'objetivo' }, { marcar: ['e8'], tipo: 'luz' }] },
        { di: 'Error típico: dejar mucho tiempo al rey en el centro mientras el rival ataca.', hacer: [{ limpiar: true }, { marcar: ['e8'], tipo: 'x' }] },
        { di: 'Otro error: no contragolpear con ...h6 y ...h5; sin ellos, g5 te echa el caballo.', hacer: [{ limpiar: true }, { marcar: ['h5'], tipo: 'sol' }] },
        { di: 'Tu contrajuego está en la columna c: dama en c7, torre en c8 y ...b5.', hacer: [{ limpiar: true }, { marcar: ['c7', 'c8'], tipo: 'zona' }, { flecha: ['b7', 'b5'] }] },
        { di: 'Las blancas están algo mejor aquí: defiéndete con calma y busca tu momento.', hacer: [{ limpiar: true }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'v14-e1', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_TRAS_G4,
        objetivo: 'llega', pieza: 'h2', destino: 'h3', solucion: ['h2h3'],
        enunciado: 'Al espejo (tú abajo): las negras lanzaron g5. Responde con el peón de h, un paso.',
        explicacion: 'h6 en la partida real: evita que g5 eche a tu caballo.',
        pistas: { 'pieza-no-corresponde': 'Usa el peón de la columna h, junto a tu torre.', 'no-cumple-objetivo': 'El peón avanza solo una casilla.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'La Scheveningen en acción (al espejo)',
      ejercicios: [
        {
          id: 'v14-e2', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ENROQUE,
          objetivo: 'llega', pieza: 'e1', destino: 'g1', solucion: ['e1g1'],
          enunciado: 'Al espejo (tú abajo): las negras ya enrocaron. Pon a tu rey a salvo con el enroque corto.',
          explicacion: 'O-O en la partida real: rey seguro y torre activa antes de la lucha.',
          pistas: { 'pieza-no-corresponde': 'Mueve el rey: se va a la banda y la torre salta a su lado.', 'no-cumple-objetivo': 'El rey se desplaza dos casillas hacia la torre del flanco de rey.' },
        },
        {
          id: 'v14-e3', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_TRAS_RG1,
          objetivo: 'llega', pieza: 'h3', destino: 'h4', solucion: ['h3h4'],
          enunciado: 'Al espejo (tú abajo): el contragolpe típico contra el Ataque Keres. Avanza el peón de h.',
          explicacion: 'h5 en la partida real: ataca el peón de g4 y rompe su cadena.',
          pistas: { 'pieza-no-corresponde': 'Usa el peón de h, el que está en la tercera fila.', 'no-cumple-objetivo': 'El peón avanza una casilla y ataca al peón enemigo.' },
        },
        {
          id: 'v14-e4', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_TRAS_BG5,
          objetivo: 'llega', pieza: 'h4', destino: 'f3', solucion: ['h4f3'],
          enunciado: 'Al espejo (tú abajo): el alfil enemigo ataca a tu dama. Tapa la diagonal con tu caballo.',
          explicacion: 'Nf6 en la partida real: el caballo vuelve y protege a la dama.',
          pistas: { 'pieza-no-corresponde': 'Usa el caballo de h4.', 'no-cumple-objetivo': 'El caballo salta a la casilla que está entre el alfil y tu dama.' },
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'v14-e5', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_TRAS_KB1,
        objetivo: 'llega', pieza: 'b4', destino: 'b5', solucion: ['b4b5'],
        enunciado: 'Al espejo (tú abajo): en el Ataque Inglés, tu peón de b ataca al caballo rival. ¡Avánzalo!',
        explicacion: 'b4 en la partida real: echa al caballo de c3 y abre tu ataque.',
        pistas: { 'pieza-no-corresponde': 'Usa el peón de b, el que está en la cuarta fila.', 'no-cumple-objetivo': 'El peón avanza una casilla.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la Scheveningen! Peones en d6 y e6, contragolpe en h5 contra Keres y ataque con ...b5 contra el Inglés.' },
  ],
};
