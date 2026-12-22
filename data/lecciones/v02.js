// Apertura avanzada 2: Siciliana Najdorf (con negras). 1.e4 c5 2.Nf3 d6 3.d4 cxd4 4.Nxd4 Nf6 5.Nc3 a6
// Línea 1 (Ataque Inglés · peones centrales): 6.Be3 e5 7.Nb3 Be6 8.f3 Be7 9.Qd2 O-O 10.O-O-O Nbd7 11.g4 b5 12.g5 b4 13.Ne2 Ne8 14.f4 a5.
// Línea 2 (6.Bg5 · peones centrales): 6.Bg5 e6 7.f4 Be7 8.Qf3 Qc7 9.O-O-O Nbd7 10.g4 b5 11.Bxf6 Nxf6 12.g5 Nd7 13.f5 Bxg5 14.Kb1 O-O 15.fxe6 Nb6.
// Línea 3 (peón envenenado): 6.Bg5 e6 7.f4 Qb6 8.Qd2 Qxb2 9.Rb1 Qa3 10.f5 Nc6 11.fxe6 fxe6 12.Nxc6 bxc6 13.e5 dxe5 14.Bxf6 gxf6 15.Ne4 Be7.
// Línea 4 (6.Be2 · peones centrales): 6.Be2 e5 7.Nb3 Be7 8.O-O O-O 9.Be3 Be6 10.Qd2 Nbd7 11.a4 Rc8 12.a5 Qc7 13.Rfc1 Qc6 14.Bf3 Bc4 15.Ra4 Rfe8.
// Fuentes PGN (explorador): cursos "Understanding Before Moving 3 – Sicilian Structures: Najdorf & Scheveningen" (Grooten), "Starting Out: The Sicilian Najdorf" (Palliser),
// "Lifetime Repertoires: Najdorf Sicilian" (Giri), "Sicilian Najdorf 6 Bg5" (Goh), "Short & Sweet: The Najdorf Sicilian" (Colovic) y un curso de Najdorf con 6.Be2 (Cheparinov). Sin nombres de jugadores en los textos.
// Variantes: 6…Ng4, 6…e6 (dos líneas), 11…Qc7; 7…Qb6 8.Nb3, 10…h6, 11…gxf6, 13.a3; 8.Nb3, 10.e5, 15…Qxa2; 6.Bc4 e6, 6…e6, 9.Kh1, 9.a4, 10.f4, 10.Qd3.
// Stockfish (prof. 16-18): todas las posiciones finales de líneas y variantes quedan entre −0,7 y +0,9 (equilibradas, con ligera ventaja blanca o cómodas para las negras);
// 8.Qd2 Qxb2 es la jugada principal (+0,3), de modo que el peón "envenenado" se puede tomar: es arriesgado por la teoría que exige, no por perder material.
// Los ejercicios usan el tablero "girado" (tú abajo, como si fueras blancas). Las explicaciones son de Capi (originales, CC BY 4.0).

const TRAS_A6 = 'rnbqkb1r/1p2pppp/p2p1n2/8/3NP3/2N5/PPP2PPP/R1BQKB1R w KQkq - 0 6';
const PEON_ENVENENADO = 'rnb1kb1r/1p3ppp/p2ppn2/6B1/3NPP2/q1N5/P1PQ2PP/1R2KB1R w Kkq - 2 10';

export default {
  id: 'v02',
  numero: 2,
  titulo: 'Siciliana Najdorf',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Siciliana Najdorf',
      texto: 'Una de las defensas más ricas y estudiadas contra 1.e4: ...a6 lo prepara todo.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'v02-ingles',
      titulo: 'Najdorf: el Ataque Inglés',
      cabecera: 'Siciliana Najdorf · 6.Be3 (Ataque Inglés) · con negras · peones centrales',
      lado: 'b',
      intro: 'Uno de los ataques más usados contra la Najdorf: las blancas enrocan largo y lanzan los peones g y h contra tu rey. Tú contraatacas con ...b5 y ...b4. Llevas las negras: ¡gana quien llegue primero!',
      pasos: [
        { san: 'e4 c5 Nf3 d6', di: 'Así empiezan casi todas las Sicilianas: ...c5 y ...d6 preparan el cambio en d4 y vigilan la casilla e5. Las blancas sacan el caballo.', hacer: [{ marcar: ['d4'], tipo: 'objetivo' }] },
        { san: 'd4 cxd4 Nxd4 Nf6', di: 'Las blancas abren el centro; tú cambias tu peón de flanco y sacas el caballo a f6, que ataca a e4. Es la base de toda la Siciliana abierta.', hacer: [{ flecha: ['f6', 'e4'] }] },
        { san: 'Nc3 a6', di: 'Con ...a6 entras en la Najdorf. Quitas la casilla b5 a las piezas blancas y preparas tanto ...b5 como ...e5, sin temer un salto del caballo.', hacer: [{ flecha: ['a6', 'b5'] }, { marcar: ['b5'], tipo: 'x' }] },
        {
          san: 'Be3',
          di: 'El alfil sale a e3: así empieza el Ataque Inglés, con f3, Qd2 y enroque largo. Tú tienes varias respuestas; la más natural es ...e5, que gana espacio en el centro.',
          hacer: [{ marcar: ['e3'], tipo: 'luz' }],
          variantes: [
            {
              nombre: '6…Ng4: atacar el alfil',
              san: 'Ng4 Bg5 h6 Bh4 g5 Bg3 Bg7 Qd2 Nc6 Nb3 Nge5',
              di: 'Con ...Ng4 atacas el alfil y tras Bg5 h6 Bh4 g5 Bg3 ganas espacio, pero tu rey queda más expuesto. Es una línea muy afilada que exige conocer la teoría.',
            },
            {
              nombre: '6…e6: …b5 y alfil en b7',
              san: 'e6 f3 b5 Qd2 Nbd7 O-O-O Bb7 g4 Nb6 Qf2 Nfd7',
              di: 'Con ...e6 la estructura es más flexible. Aquí ...b5 sale pronto y el alfil se instala en b7. Después de g4, los caballos en b6 y d7 frenan el ataque de peones.',
            },
            {
              nombre: '6…e6: …Nc6 y …Nxd4',
              san: 'e6 f3 Be7 Qd2 Nc6 O-O-O O-O g4 Nxd4 Bxd4 b5 g5 Nd7 h4',
              di: 'Cambiar el caballo de d4 reduce las piezas de ataque de las blancas. Después ...b5 y ...Nd7 mantienen tu contrajuego. Es una forma más sobria de jugar la Najdorf.',
            },
          ],
        },
        { san: 'e5 Nb3', di: '...e5 echa al caballo de d4 y te da espacio en el centro. Pero deja un hueco en d5 y un peón atrasado en d6. El caballo se retira a b3.', hacer: [{ marcar: ['d5'], tipo: 'objetivo' }, { marcar: ['d6'], tipo: 'pista' }] },
        { san: 'Be6 f3', di: 'Tu alfil sale a e6 y vigila d5 y b3. f3 protege el peón de e4 y prepara el plan de las blancas: dama a d2 y enroque largo.', hacer: [{ flecha: ['e6', 'd5'] }, { marcar: ['f3'], tipo: 'luz' }] },
        { san: 'Be7 Qd2', di: 'Tu alfil sale a e7 y deja libre el enroque. La dama blanca llega a d2 y se conecta con el alfil de e3: ya se huele el ataque.', hacer: [{ marcar: ['d2'], tipo: 'luz' }] },
        { san: 'O-O O-O-O', di: 'Enroques opuestos: tú corto, las blancas largo. Cada bando lanza sus peones contra el rey del otro: es una carrera.', hacer: [{ marcar: ['g8', 'c1'], tipo: 'zona' }] },
        {
          san: 'Nbd7 g4',
          di: 'Tu caballo sale a d7 y las blancas empiezan su ataque: g4 y luego g5 para echar tu caballo de f6. Es hora de lanzar tu contrajuego en el otro flanco.',
          hacer: [{ marcar: ['g4'], tipo: 'x' }],
          variantes: [
            {
              nombre: '11…Qc7: apoyar el centro',
              san: 'Qc7 Kb1 b5 g5 Nh5 Nd5 Bxd5 exd5 Nb6',
              di: 'Con ...Qc7 la dama protege el centro. Después de Kb1 y ...b5, g5 manda tu caballo a h5. Nd5 se cambia por tu alfil y ...Nb6 ataca el peón de d5. La posición queda equilibrada.',
            },
          ],
        },
        { san: 'b5 g5', di: 'Tu contraataque empieza con ...b5: los peones del flanco de dama avanzan contra el rey blanco. g5 ataca tu caballo y lo obliga a moverse.', hacer: [{ marcar: ['b5'], tipo: 'sol' }, { flecha: ['g5', 'f6'] }] },
        { san: 'b4 Ne2', di: '...b4 ataca al caballo de c3 y gana tiempo: lo obliga a retirarse. El caballo se va a e2, desde donde vigila d4 y f4.', hacer: [{ flecha: ['b4', 'c3'] }] },
        { san: 'Ne8 f4', di: 'Tu caballo se retira a e8, fuera del ataque de g5. f4 ataca tu peón de e5 y sigue abriendo líneas contra tu rey.', hacer: [{ marcar: ['e8'], tipo: 'luz' }, { flecha: ['f4', 'e5'] }] },
        { san: 'a5', di: 'Tus peones del flanco de dama siguen avanzando. Las dos partes atacan al mismo tiempo: gana quien calcule mejor. Stockfish ve una ligera ventaja blanca.', hacer: [{ marcar: ['a5', 'b4'], tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'linea',
      id: 'v02-bg5',
      titulo: 'Najdorf: 6.Bg5 con ...Be7',
      cabecera: 'Siciliana Najdorf · 6.Bg5 e6 · con negras · peones centrales',
      lado: 'b',
      intro: '6.Bg5 es la línea más directa: el alfil molesta a tu caballo de f6 y las blancas atacan con f4, la dama y el enroque largo. Tú desarrollas con ...e6, ...Be7 y ...Qc7 y buscas ...b5.',
      pasos: [
        { san: 'e4 c5 Nf3 d6 d4 cxd4', di: 'Las primeras jugadas son las de siempre: peones al centro y cambio en d4. Con ...d6 vigilas e5 y preparas el desarrollo del caballo.', hacer: [{ marcar: ['d4', 'e5'], tipo: 'pista' }] },
        { san: 'Nxd4 Nf6 Nc3 a6', di: 'Tu caballo ataca a e4, las blancas lo defienden con Nc3 y tú juegas ...a6, la jugada característica de la Najdorf.', hacer: [{ marcar: ['a6'], tipo: 'sol' }] },
        { san: 'Bg5 e6', di: 'Bg5 ataca tu caballo de f6. Con ...e6 abres la diagonal de tu alfil de f8 y preparas ...Be7, que defenderá al caballo.', hacer: [{ flecha: ['g5', 'f6'] }, { marcar: ['e6'], tipo: 'sol' }] },
        {
          san: 'f4',
          di: 'f4 prepara e5 y la dama a f3. Las blancas quieren un ataque rápido. Aquí tienes dos grandes opciones: ...Be7 (principal) o ...Qb6, el peón envenenado.',
          hacer: [{ marcar: ['f4'], tipo: 'x' }],
          variantes: [
            {
              nombre: '7…Qb6 8.Nb3: la opción tranquila',
              san: 'Qb6 Nb3 Be7 Qf3 Nbd7 O-O-O Qc7 Bd3 b5 a3 Rb8',
              di: 'Si las blancas juegan 8.Nb3, el juego se vuelve más tranquilo: tú sigues con ...Be7 y ...Nbd7 y desarrollas con calma. La línea más afilada, con 8.Qd2, se estudia en la tercera línea.',
            },
          ],
        },
        { san: 'Be7 Qf3', di: 'Tu alfil se desarrolla en e7. Qf3 apoya los avances e5, f5 y g4: las blancas preparan todos sus peones para el ataque.', hacer: [{ marcar: ['f3'], tipo: 'luz' }] },
        { san: 'Qc7 O-O-O', di: 'Tu dama sale a c7: vigila la columna c y prepara ...b5. Las blancas enrocan largo: enroques opuestos.', hacer: [{ marcar: ['c7'], tipo: 'sol' }, { marcar: ['c1'], tipo: 'zona' }] },
        {
          san: 'Nbd7 g4',
          di: 'Tu caballo sale a d7 y completa el desarrollo del flanco. g4 sigue el plan: los peones blancos avanzan contra tu rey. Ahora toca decidir cómo contraatacar.',
          hacer: [{ flecha: ['g4', 'g5'] }],
          variantes: [
            {
              nombre: '10…h6: frenar a g5',
              san: 'h6 Bxf6 Bxf6 h4 Nb6 g5 Bxd4 Rxd4 Qc5 Rd2 Bd7',
              di: 'Con ...h6 preguntas al alfil. Tras Bxf6 Bxf6 y h4, tu caballo va a b6 y, con g5 y los cambios en d4, tu dama sale a c5. Es una línea más tranquila.',
            },
          ],
        },
        {
          san: 'b5 Bxf6',
          di: 'Contraataque: ...b5 avanza contra el rey blanco. Bxf6 elimina a tu caballo, un defensor de tu rey. Debes decidir con qué pieza recapturar.',
          hacer: [{ marcar: ['b5'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '11…gxf6: aceptar peones doblados',
              san: 'gxf6 a3 Bb7 h4 h6 Rh2 Nc5',
              di: '...gxf6 deja tus peones doblados, pero abre la columna g y tu caballo puede ir a c5. Es más arriesgada: Stockfish prefiere a las blancas.',
            },
          ],
        },
        { san: 'Nxf6 g5', di: 'Recapturas con el caballo, la forma habitual. g5 vuelve a atacar tu caballo y busca ganar espacio hacia tu rey.', hacer: [{ flecha: ['g5', 'f6'] }] },
        {
          san: 'Nd7',
          di: 'El caballo se retira a d7: mantiene la estructura y apunta hacia c5 y e5. Las blancas deben decidir si abren el juego con f5 o prefieren una jugada más tranquila.',
          hacer: [{ marcar: ['d7'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '13.a3: la opción tranquila',
              san: 'a3 Rb8 h4 b4 axb4 Rxb4',
              di: 'a3 prepara h4 y deja la torre blanca lista en la columna a. Tras ...Rb8, h4 y ...b4, axb4 Rxb4, la posición queda equilibrada.',
            },
          ],
        },
        { san: 'f5 Bxg5', di: 'f5 ataca el peón de e6 y abre el juego. Tu alfil se come el peón de g5 con jaque: la diagonal hasta el rey blanco quedó libre. Es el momento de máximo riesgo.', hacer: [{ flecha: ['f5', 'e6'] }, { marcar: ['g5'], tipo: 'x' }] },
        { san: 'Kb1 O-O', di: 'Las blancas salen del jaque con Kb1, lejos de las diagonales abiertas. Tú enrocas por fin: tu rey queda a salvo y, por ahora, tienes un peón extra.', hacer: [{ marcar: ['b1'], tipo: 'luz' }, { marcar: ['g8'], tipo: 'luz' }] },
        { san: 'fxe6 Nb6', di: 'fxe6 recupera el peón y abre líneas. ...Nb6 saca tu caballo a una casilla activa y apoya ...d5. Es muy afilado: Stockfish la ve algo mejor para las blancas, así que hay que estudiarla.', hacer: [{ marcar: ['b6'], tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'linea',
      id: 'v02-peon-envenenado',
      titulo: 'Najdorf: el peón envenenado',
      cabecera: 'Siciliana Najdorf · 6.Bg5 e6 7.f4 Qb6 · con negras · peones centrales',
      lado: 'b',
      intro: '¿Y si las blancas dejan el peón de b2 sin protección? ...Qb6 y ...Qxb2 lo aceptan. Es famoso porque la dama queda lejos de casa: las blancas aprovechan para atacar, pero tú tienes un peón de ventaja.',
      pasos: [
        { san: 'e4 c5 Nf3 d6 d4 cxd4', di: 'La misma entrada de siempre: cambio en d4 y desarrollo. Aquí no hay diferencia con las demás líneas hasta la sexta jugada.', hacer: [{ marcar: ['d4'], tipo: 'objetivo' }] },
        { san: 'Nxd4 Nf6 Nc3 a6', di: 'Los dos caballos al centro y tu ...a6. Todo está listo para elegir tu plan; la Najdorf te deja muchas opciones.', hacer: [{ marcar: ['a6'], tipo: 'sol' }] },
        { san: 'Bg5 e6', di: 'Bg5 y ...e6, como antes. Las blancas jugarán f4 y tú tienes una jugada muy conocida: sacar la dama a b6.', hacer: [{ flecha: ['g5', 'f6'] }] },
        {
          san: 'f4 Qb6',
          di: '...Qb6 ataca el peón de b2 y el caballo de d4. Es una invitación: si las blancas retiran el caballo a b3 el juego es tranquilo; si no, empieza el famoso peón envenenado.',
          hacer: [{ flecha: ['b6', 'b2'] }, { marcar: ['b2'], tipo: 'objetivo' }],
          variantes: [
            {
              nombre: '8.Nb3: no tomar el riesgo',
              san: 'Nb3 Be7 Qf3 Nbd7 O-O-O Qc7 Bd3 b5 a3 Rb8',
              di: 'Si las blancas retiran el caballo con Nb3 en vez de jugar Qd2, el juego es mucho más tranquilo y las dos partes se desarrollan con normalidad.',
            },
          ],
        },
        { san: 'Qd2 Qxb2', di: 'Qd2 ofrece el peón. ¡Y tú lo tomas! Es una línea profunda y respetada. Fíjate en el riesgo: tu dama queda lejos de su rey y de sus piezas.', hacer: [{ marcar: ['b2'], tipo: 'x' }] },
        {
          san: 'Rb1 Qa3',
          di: 'Rb1 ataca la dama. Debe huir: ...Qa3 es la casilla principal, ahí aguanta y presiona hacia c3. El peligro es claro: tus piezas del flanco del rey siguen sin salir.',
          hacer: [{ flecha: ['b1', 'b2'] }, { marcar: ['a3'], tipo: 'luz' }],
          variantes: [
            {
              nombre: '10.e5: abrir el centro de inmediato',
              san: 'e5 dxe5 fxe5 Nfd7 Ne4 h6 Bh4 Qxa2 Rd1 Qd5',
              di: 'Las blancas rompen con e5 para abrir líneas. Tras ...dxe5 y fxe5, tu caballo va a d7, tu dama se come otro peón en a2 y vuelve al centro con ...Qd5. Stockfish la ve pareja.',
            },
          ],
        },
        { san: 'f5 Nc6', di: 'f5 ataca el peón de e6 para abrir líneas hacia tu rey. Tu caballo sale a c6 y presiona el caballo de d4: es la reacción habitual.', hacer: [{ flecha: ['f5', 'e6'] }, { flecha: ['c6', 'd4'] }] },
        { san: 'fxe6 fxe6', di: 'Las blancas toman en e6 y tú recapturas con el peón de f, abriendo la columna f para tu torre.', hacer: [{ marcar: ['e6'], tipo: 'sol' }] },
        { san: 'Nxc6 bxc6', di: 'Se cambian los caballos y tu estructura cambia: peones en c6 y e6. Las blancas abren el centro enseguida con e5.', hacer: [{ marcar: ['c6'], tipo: 'pista' }] },
        { san: 'e5 dxe5', di: 'e5 ataca tu caballo de f6 y el peón de d6. Tú capturas con el peón de d6 y ya tienes dos peones de más.', hacer: [{ marcar: ['e5'], tipo: 'x' }] },
        { san: 'Bxf6 gxf6', di: 'El alfil toma tu caballo y recapturas con el peón de g: tus peones quedan doblados, pero se abre la columna g.', hacer: [{ marcar: ['f6'], tipo: 'x' }] },
        {
          san: 'Ne4',
          di: 'Ne4 apunta a f6 y d6 y amenaza con entrar en el campo negro. Aquí tienes dos buenas respuestas: ...Be7 y ...Qxa2. Las dos mantienen el equilibrio según Stockfish.',
          hacer: [{ flecha: ['e4', 'f6'] }, { flecha: ['e4', 'd6'] }],
          variantes: [
            {
              nombre: '15…Qxa2: otro peón',
              san: 'Qxa2',
              di: 'La dama toma un segundo peón. Es la línea más ambiciosa: la partida sigue muy aguda y se equilibra con una defensa precisa.',
            },
          ],
        },
        { san: 'Be7', di: 'Tu alfil sale a e7. Tienes dos peones de más, pero tu rey sigue en el centro y las blancas tienen mucha actividad: Stockfish ve la posición equilibrada.', hacer: [{ marcar: ['e7'], tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'linea',
      id: 'v02-be2',
      titulo: 'Najdorf: 6.Be2 y la estructura clásica',
      cabecera: 'Siciliana Najdorf · 6.Be2 e5 · con negras · peones centrales',
      lado: 'b',
      intro: '6.Be2 es la línea estratégica: las blancas enrocan corto y juegan sobre el flanco de dama. Tú tienes la estructura clásica con peones en d6 y e5; debes vigilar el hueco de d5.',
      pasos: [
        { san: 'e4 c5 Nf3 d6 d4 cxd4', di: 'Las mismas primeras jugadas: peón al centro y cambio en d4. El caballo recaptura y queda central.', hacer: [{ marcar: ['d4'], tipo: 'objetivo' }] },
        {
          san: 'Nxd4 Nf6 Nc3 a6',
          di: 'Caballos al centro y ...a6: la Najdorf de siempre. Aquí las blancas eligen su plan; Be2 y Bc4 son las jugadas más tranquilas.',
          hacer: [{ marcar: ['a6'], tipo: 'sol' }],
          variantes: [
            {
              nombre: '6.Bc4: el alfil activo',
              san: 'Bc4 e6 Bb3 Nbd7 Bg5 Nc5 O-O Be7 Re1 O-O f4 h6',
              di: 'El alfil mira a f7 y busca b3. Tú juegas ...e6, ...Nbd7 y ...Nc5, un caballo muy activo. Es una línea sólida con tu estructura intacta.',
            },
          ],
        },
        {
          san: 'Be2',
          di: 'Be2: las blancas se desarrollan sin prisa y enrocarán pronto. A esto puedes responder con ...e5, la estructura clásica, o con ...e6, más flexible.',
          hacer: [{ marcar: ['e2'], tipo: 'luz' }],
          variantes: [
            {
              nombre: '6…e6: la estructura flexible',
              san: 'e6 O-O Be7 f4 O-O Kh1 Qc7 a4 Nc6',
              di: 'Con ...e6 vuelves a una estructura más flexible, con el peón en e6 y ...d6. El plan es ...Nc6 y ...Qc7. Es una opción muy sólida que se juega mucho.',
            },
          ],
        },
        { san: 'e5 Nb3', di: '...e5 gana espacio y echa al caballo, que se retira a b3 mirando hacia a5 y c5. Esa es la estructura clásica de la Najdorf.', hacer: [{ marcar: ['e5'], tipo: 'sol' }, { marcar: ['d5'], tipo: 'objetivo' }] },
        { san: 'Be7 O-O', di: 'Tu alfil sale a e7 para preparar el enroque. Las blancas enrocan primero. Ahora las dos partes pueden elegir entre muchos planes.', hacer: [{ marcar: ['g1'], tipo: 'luz' }] },
        {
          san: 'O-O',
          di: 'Tu rey queda a salvo. Ahora las blancas deben elegir dónde colocar el alfil de c1: e3 es lo más común. Tú ya tienes tu plan: ...Be6 y ...Nbd7.',
          hacer: [{ marcar: ['g8'], tipo: 'luz' }],
          variantes: [
            {
              nombre: '9.Kh1: sacar el rey de la diagonal',
              san: 'Kh1 b6 Be3 Bb7 f3 b5 a4 b4 Nd5 Nxd5 exd5 Nd7 c4 bxc3',
              di: 'Con Kh1 el rey blanco sale de la diagonal g1-a7. Tú juegas ...b6, ...Bb7 y ...b5 para ganar espacio en el flanco de dama.',
            },
            {
              nombre: '9.a4: frenar ...b5',
              san: 'a4 Be6 Bf3 Nbd7 Re1 Qb8 Nd2 Bd8 Nf1 Ba5 Bd2 Qc7',
              di: 'a4 evita el avance de tu peón b. Tu alfil se reubica con ...Bd8 y ...Ba5 para presionar el caballo de c3. La posición queda en equilibrio.',
            },
          ],
        },
        {
          san: 'Be3 Be6',
          di: 'Be3 vigila d4 y f4. Tu alfil sale a e6: controla d5 y presiona el caballo de b3. Es la posición clave de la línea; las blancas tienen varias ideas.',
          hacer: [{ flecha: ['e6', 'd5'] }],
          variantes: [
            {
              nombre: '10.f4: abrir el juego',
              san: 'f4 exf4 Rxf4 Nbd7 Nd5 Bxd5 exd5 Rc8 Rb4 Qc7 c3 Rfe8',
              di: 'f4 abre el centro. Tras ...exf4, Rxf4 y Nd5, cambias alfil por caballo y tu torre ocupa la columna c. Stockfish ve la posición cómoda para las negras.',
            },
            {
              nombre: '10.Qd3: dama en d3',
              san: 'Qd3 Nbd7 a4 Rc8 a5 Qc7 Rfd1 Rfd8 Bf3 Nc5 Nxc5 dxc5',
              di: 'La dama en d3 apunta a d5. Tras a4 y a5, tu caballo salta a c5; recapturas con ...dxc5 y la posición queda equilibrada.',
            },
          ],
        },
        { san: 'Qd2 Nbd7', di: 'La dama se conecta con el alfil y tu caballo se desarrolla a d7: apunta a c5 y b6. Tus piezas están bien colocadas y el peón de e5 está firme.', hacer: [{ marcar: ['d7'], tipo: 'sol' }, { flecha: ['d7', 'c5'] }] },
        { san: 'a4 Rc8', di: 'a4 y a5 son el plan blanco: ganar espacio en el flanco de dama y debilitar b6. Tu torre ocupa la columna c, donde buscará contrajuego.', hacer: [{ flecha: ['c8', 'c2'] }] },
        { san: 'a5 Qc7', di: 'El peón avanza hasta a5 y fija el flanco. Tu dama sale a c7: apoya el centro y prepara ...Qc6 para presionar contra e4.', hacer: [{ marcar: ['a5'], tipo: 'x' }, { marcar: ['c7'], tipo: 'sol' }] },
        { san: 'Rfc1 Qc6', di: 'Las blancas llevan la torre a la columna c. Tu dama sale a c6: ataca a e4 y se coloca en la columna c, frente a la torre blanca.', hacer: [{ flecha: ['c6', 'e4'] }] },
        { san: 'Bf3 Bc4', di: 'Bf3 defiende e4. Tu alfil salta a c4 y ataca al caballo de b3: las blancas deben reaccionar. Tus piezas están muy activas.', hacer: [{ flecha: ['c4', 'b3'] }] },
        { san: 'Ra4 Rfe8', di: 'Ra4 ataca tu alfil, que está protegido por la dama y la torre. Tú completas el desarrollo con ...Rfe8: posición equilibrada, con juego para ambos.', hacer: [{ marcar: ['e8'], tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'explicacion',
      fen: TRAS_A6,
      modo: 'suelta',
      pasos: [
        { di: 'Con ...a6 quitas la casilla b5 a los alfiles y caballos blancos.', hacer: [{ flecha: ['a6', 'b5'] }, { marcar: ['b5'], tipo: 'x' }] },
        { di: 'También prepara ...b5: el avance de tu peón gana espacio en el flanco de dama.', hacer: [{ limpiar: true }, { flecha: ['b7', 'b5'] }] },
        { di: 'Y puedes jugar ...e5 sin miedo a un salto del caballo a b5 contra c7.', hacer: [{ limpiar: true }, { flecha: ['e7', 'e5'] }, { marcar: ['c7'], tipo: 'pista' }] },
        { di: 'Cada bando tiene su plan: ellos atacan tu rey; tú contraatacas con ...b5.', hacer: [{ limpiar: true }] },
      ],
    },
    {
      tipo: 'explicacion',
      fen: PEON_ENVENENADO,
      modo: 'suelta',
      pasos: [
        { di: 'Tu dama se comió el peón de b2: llevas un peón de ventaja.', hacer: [{ marcar: ['a3'], tipo: 'luz' }] },
        { di: 'Pero está lejos de sus piezas y de su rey: aquí está el riesgo.', hacer: [{ limpiar: true }, { marcar: ['a3'], tipo: 'x' }, { marcar: ['e8'], tipo: 'luz' }] },
        { di: 'Las blancas ganan tiempo: f5 o e5 abren líneas mientras tu dama no ayuda.', hacer: [{ limpiar: true }, { flecha: ['f4', 'f5'] }, { flecha: ['e4', 'e5'] }] },
        { di: 'Pide mucha teoría: apréndela bien antes de elegirla.', hacer: [{ limpiar: true }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'v02-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bqkb1r/ppp2ppp/2n5/3np3/8/3P1N2/PP2PPPP/RNBQKB1R w KQkq - 2 5',
        objetivo: 'llega', pieza: 'a2', destino: 'a3', solucion: ['a2a3'],
        enunciado: 'Vista al revés (tú abajo): juega la jugada característica de la Najdorf.',
        explicacion: 'El peón de la torre de dama avanza una casilla: quita la casilla b4 al rival.',
        pistas: { 'no-cumple-objetivo': 'Es un movimiento corto de peón en el borde del tablero, en tu flanco de dama.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'v02-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r2qkb1r/ppp2ppp/2n1b3/3np3/8/P2P1N2/1P2PPPP/RNBQKB1R w KQkq - 1 6',
        objetivo: 'llega', pieza: 'e2', destino: 'e4', solucion: ['e2e4'],
        enunciado: 'El rival sacó el alfil a e6. Gana espacio en el centro con tu peón de rey.',
        explicacion: 'El peón de rey avanza dos casillas: echa al caballo rival y te da espacio en el centro.',
        pistas: { 'pieza-no-corresponde': 'Usa el peón de rey, el de la columna e.', 'no-cumple-objetivo': 'El peón de rey avanza dos casillas.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Planes de la Najdorf',
      ejercicios: [
        {
          id: 'v02-e3', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r3kb1r/pppq2pp/2n5/3npp2/6b1/PQ1PPN2/1P3PPP/RNB1KB1R w KQkq - 2 8',
          objetivo: 'captura', destino: 'b7', solucion: ['b3b7'],
          enunciado: 'El peón envenenado: toma con tu dama el peón que dejó sin defensa el rival.',
          explicacion: 'Es la jugada principal. Pero tu dama queda lejos de casa: ¡riesgo!',
          pistas: { 'no-cumple-objetivo': 'Tu dama puede capturar un peón en la segunda fila rival, por el flanco de dama.' },
        },
        {
          id: 'v02-e4', tipo: 'mueve', modo: 'ajedrez',
          fen: '2kr1b1r/pppq3p/1nn1bp2/4p3/1P2P1p1/P2PBN2/3NBPPP/R2Q1RK1 w - - 0 12',
          objetivo: 'llega', pieza: 'b4', destino: 'b5', solucion: ['b4b5'],
          enunciado: 'Tu contraataque: avanza tu peón y ataca al caballo del rival.',
          explicacion: 'El peón ataca al caballo, gana tiempo y empuja el ataque en su flanco.',
          pistas: { 'pieza-no-corresponde': 'Usa el peón que ya avanzó hasta la cuarta fila.', 'no-cumple-objetivo': 'El peón avanza una casilla y ataca a un caballo.' },
        },
        {
          id: 'v02-e5', tipo: 'toca', modo: 'ajedrez',
          fen: 'r2q1rk1/ppp1bppp/1nn1b3/4p3/4P3/P2P1N2/1P2BPPP/RNBQ1RK1 w - - 5 9',
          objetivo: 'toca', acepta: { lista: ['c6'] }, solucion: ['c6'],
          enunciado: 'Estructura clásica: toca el caballo rival que quiere saltar al hueco central.',
          explicacion: 'Ese caballo quiere saltar al hueco central que tus peones ya no pueden vigilar.',
          pistas: { 'toca-otra': 'Es el caballo rival de la columna c.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Conoces los planes de la Najdorf! ...a6, ...e5 y a contraatacar.' },
  ],
};
