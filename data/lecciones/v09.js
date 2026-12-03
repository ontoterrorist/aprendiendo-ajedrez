// Apertura avanzada 9: Italiana y Gambito Evans (con blancas). 1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5
// Línea 1 (Evans, línea principal · peones centrales): 4.b4 Bxb4 5.c3 Ba5 6.d4 exd4 7.O-O Bb6 8.cxd4 d6 9.d5 Na5 10.Bb2 Ne7 11.Bd3 O-O 12.Nc3 Ng6.
// Línea 2 (Evans, 6…d6 7.Qb3 · peones centrales): 6.d4 d6 7.Qb3 Qd7 8.dxe5 Bb6 9.Nbd2 Na5 10.Qb4 Nxc4 11.Nxc4 Bc5 12.Qb3 Ne7 13.O-O O-O 14.exd6 cxd6 15.Ba3 Qc7 16.Nd4 Bxa3.
// Línea 3 (Giuoco Pianissimo · peones centrales): 4.c3 Nf6 5.d3 d6 6.O-O O-O 7.Re1 a6 8.Bb3 Ba7 9.h3 h6 10.Nbd2 Nh5 11.Nf1 Qf6 12.Be3 Be6 13.Bxe6 fxe6 14.Bxa7 Rxa7 15.Ne3 Raa8 16.a4 Nf4.
// Línea 4 (Ataque Möller · peones centrales): 4.c3 Nf6 5.d4 exd4 6.cxd4 Bb4+ 7.Nc3 Nxe4 8.O-O Bxc3 9.d5 Bf6 10.Re1 Ne7 11.Rxe4 d6 12.Bg5 Bxg5 13.Nxg5 h6 14.Qe2 hxg5 15.Re1 Be6 16.dxe6 f6.
// Fuentes PGN (explorador): cursos y libros "Italian Game and Evans Gambit" (Pinski), "Mastering Opening Strategy" (Hellsten), "Chess Strategy – Move by Move" (Hunt),
// "Morphy – Move by Move" (Franco), "The Checkmate Patterns Manual" (Bartholomew, partida de ataque con 9.d5), "Improve Your Chess Pattern Recognition" (van de Oudeweetering),
// "Italian Game: Pawn Structures…" (Modern Chess Camp), "Evans Gambit Beginner Guide" (Schut), "Lifetime Repertoires: 1.e4 e5" (Gustafsson), "My Great Predecessors" y "The Greatest Ever Chess Opening Ideas".
// Variantes: 5…d6 (línea 2, vía 6…d6); 7…Nge7, 7…dxc3, 9.Nc3 (dos formas); 8…dxe5, 9.a4, 9.Bb5, 9.exd6; 6…a6, 7.Nbd2, 7…a5; 9…Ne5 y 14.Bb5.
// Stockfish (prof. 18): líneas 1 a 3 quedan entre −0,3 y +0,3 (equilibradas); 7…dxc3 8.Qb3 y 9.Nc3 Nf6 10.e5 dxe5 11.Ba3 dan ventaja grande a las blancas (+4,7 y +7);
// 9.d5 Bf6 10.Re1 Ne7 11.Rxe4 d6 12.Bg5 queda algo mejor para las negras (−0,7): el Möller es un ataque con riesgo; 9…Ne5? 10.bxc3 Nxc4 11.Qd4! deja a las blancas muy bien (+5,5).
// Los textos de Capi son originales (CC BY 4.0). Sin nombres de jugadores en los textos.

const EVANS = 'r1bqk1nr/ppp2ppp/1bnp4/8/2BPP3/5N2/P4PPP/RNBQ1RK1 w kq - 0 9';
const PIANISSIMO = 'r1bq1rk1/bpp2ppp/p1np1n2/4p3/4P3/1BPP1N2/PP3PPP/RNBQR1K1 w - - 2 9';

export default {
  id: 'v09',
  numero: 9,
  titulo: 'Italiana y Gambito Evans',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Italiana y Gambito Evans',
      texto: 'Alfil a c4 y un centro grande con c3 y d4: el plan clásico de las blancas.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'v09-evans',
      titulo: 'Gambito Evans: la línea principal',
      cabecera: 'Gambito Evans · 7.O-O Bb6 · con blancas · peones centrales',
      lado: 'w',
      intro: 'Regalas el peón de b4 a cambio de tiempo: con c3 y d4 levantas un centro enorme y tus piezas se lanzan al ataque. Es un gambito: aceptas jugar con un peón menos para ganar actividad.',
      pasos: [
        { san: 'e4 e5 Nf3 Nc6', di: 'Peones al centro y caballo a f3, que ataca el peón de e5. El caballo negro lo defiende. Así empieza casi cualquier Italiana.', hacer: [{ flecha: ['f3', 'e5'] }] },
        { san: 'Bc4 Bc5', di: 'Tu alfil apunta a f7, el punto débil negro. Las negras copian con ...Bc5. Aquí la Italiana se divide: tranquila con c3 y d3, o con el gambito.', hacer: [{ flecha: ['c4', 'f7'] }] },
        { san: 'b4 Bxb4', di: 'Este es el gambito Evans: ofreces el peón de b4 para ganar tiempo. Si el alfil lo toma, tú sigues con c3 y atacas ese alfil.', hacer: [{ marcar: ['b4'], tipo: 'x' }] },
        { san: 'c3 Ba5', di: 'c3 ataca el alfil y prepara d4. El alfil se retira a a5, donde sigue vigilando la diagonal hacia tu rey.', hacer: [{ flecha: ['c3', 'b4'] }, { marcar: ['d4'], tipo: 'objetivo' }] },
        {
          san: 'd4',
          di: 'Ya tienes los peones en c3, d4 y e4: el centro que querías. Ahora las negras deben elegir entre tomar en d4 o apoyar e5 con ...d6.',
          hacer: [{ marcar: ['d4', 'e4'], tipo: 'luz' }],
          variantes: [
            { nombre: '6…d6: la otra respuesta', san: 'd6 Qb3 Qd7 dxe5 Bb6', di: 'Con ...d6 las negras mantienen su peón en e5. Tú atacas con Qb3, que apunta a f7 y b7. Esta línea tiene su propia lección más abajo.' },
          ],
        },
        {
          san: 'exd4 O-O',
          di: 'Las negras toman en d4 y tú enrocas sin prisa por recuperar el peón. Con la torre lista para la columna e, tu ventaja de desarrollo ya se nota.',
          hacer: [{ marcar: ['g1', 'f1'], tipo: 'luz' }],
          variantes: [
            { nombre: '7…Nge7: sin ...Bb6', san: 'Nge7 cxd4 d5 exd5 Nxd5 Qb3 Nce7 Ba3 c6 Bxe7 Kxe7', di: 'Las negras abren con ...d5 para quitarte el centro. Tras Qb3 y Ba3 el rey negro se queda en el centro. Según Stockfish la posición queda pareja.' },
            { nombre: '7…dxc3: aceptar otro peón', san: 'dxc3 Qb3 Qe7 Nxc3 Nf6 Nd5 Nxd5 exd5 Ne5 Nxe5 Qxe5 Bb2', di: 'Tomar un segundo peón es peligroso: tras Qb3 y Nd5 el alfil de b2 ataca la dama negra y las blancas tienen una ventaja grande según Stockfish.' },
          ],
        },
        { san: 'Bb6 cxd4', di: 'El alfil negro se retira a b6 para vigilar d4. Recuperas el peón de d4 y tu centro vuelve a ser enorme. Sigues con un peón menos, pero con las piezas más activas.', hacer: [{ marcar: ['d4', 'e4'], tipo: 'luz' }] },
        {
          san: 'd6',
          di: 'Las negras apoyan el centro con ...d6. Ahora tú decides cómo seguir: empujar d5 para ganar espacio, o desarrollar rápido con Nc3 para atacar.',
          hacer: [{ marcar: ['d6'], tipo: 'sol' }],
          variantes: [
            { nombre: '9.Nc3 Nf6 10.e5: el ataque', san: 'Nc3 Nf6 e5 dxe5 Ba3 Bg4 Qb3 Bh5', di: 'Un ataque famoso: abres con e5 y el alfil de a3 impide enrocar. Tras Qb3 las negras están en grandes apuros (Stockfish: ventaja muy grande blanca).' },
            { nombre: '9.Nc3 Na5: desarrollo', san: 'Nc3 Na5 Bd3 Ne7', di: 'El caballo negro ataca tu alfil de c4; lo retiras a d3 y sigues desarrollando. La posición queda equilibrada: tu centro compensa el peón.' },
          ],
        },
        { san: 'd5 Na5', di: 'd5 echa a su caballo de la casilla c6 y gana espacio. El caballo negro va a a5 para cambiar tu alfil de c4, tu pieza más peligrosa.', hacer: [{ flecha: ['a5', 'c4'] }] },
        { san: 'Bb2 Ne7', di: 'Tu alfil de dama sale a b2, la mejor diagonal, y apunta al flanco de rey. El caballo negro va a e7, camino de g6, para proteger su rey.', hacer: [{ marcar: ['b2'], tipo: 'luz' }, { flecha: ['b2', 'g7'] }] },
        { san: 'Bd3 O-O', di: 'El alfil se retira a d3 para no ser cambiado y sigue vigilando la diagonal. Las dos partes enrocan: ahora empieza la lucha por el centro.', hacer: [{ marcar: ['d3'], tipo: 'luz' }] },
        { san: 'Nc3 Ng6', di: 'Nc3 completa tu desarrollo y apoya e4. El caballo negro va a g6. Posición equilibrada y rica: tú tienes más espacio y las negras, un peón de más.', hacer: [{ marcar: ['c3', 'g6'], tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'linea',
      id: 'v09-qb3',
      titulo: 'Evans con 6…d6 y Qb3',
      cabecera: 'Gambito Evans · 6…d6 7.Qb3 · con blancas · peones centrales',
      lado: 'w',
      intro: 'Si las negras no toman en d4 sino que juegan ...d6, tu dama sale a b3: ataca f7 y b7 a la vez y obliga a una respuesta precisa. Es un camino muy usado para conseguir juego fácil.',
      pasos: [
        { san: 'e4 e5 Nf3 Nc6', di: 'Mismas primeras jugadas: peones al centro y los caballos a sus casillas. La tensión empieza por e5.', hacer: [{ flecha: ['f3', 'e5'] }] },
        { san: 'Bc4 Bc5', di: 'El alfil blanco apunta a f7 y las negras responden con su alfil. Todavía es una Italiana normal; ahora ofreces el peón.', hacer: [{ flecha: ['c4', 'f7'] }] },
        { san: 'b4 Bxb4', di: 'Tu gambito: el peón de b4. Si el alfil lo toma, tú ganas el tiempo con c3.', hacer: [{ marcar: ['b4'], tipo: 'x' }] },
        { san: 'c3 Ba5', di: 'c3 ataca el alfil, que se retira a a5. Tú ya tienes el peón en c3 listo para apoyar d4.', hacer: [{ flecha: ['c3', 'b4'] }] },
        { san: 'd4 d6', di: 'Esta vez las negras no toman en d4: defienden e5 con ...d6. Es sólido, pero cede espacio en el centro y deja su alfil de a5 lejos de casa.', hacer: [{ marcar: ['d6'], tipo: 'sol' }] },
        { san: 'Qb3 Qd7', di: 'Tu dama ataca f7 y b7. Las negras defienden con ...Qd7, que protege f7 y b7... pero deja de vigilar a su alfil de a5. Ojo con esa pieza.', hacer: [{ flecha: ['b3', 'f7'] }, { flecha: ['b3', 'b7'] }] },
        {
          san: 'dxe5',
          di: 'dxe5 abre el juego antes de que las negras se organicen. Aquí las negras tienen dos formas de recapturar: con el alfil o con el peón. La más común es ...Bb6.',
          hacer: [{ marcar: ['e5'], tipo: 'x' }],
          variantes: [
            { nombre: '8…dxe5 9.O-O', san: 'dxe5 O-O Bb6 Rd1 Qe7 a4 Bc5 a5 a6 Bd5 Nf6 Bg5 O-O Nbd2 Nd8', di: 'Recapturar con el peón es sólido. Tú enrocas, avanzas a4 y a5 y presionas a la dama con Bd5. Stockfish ve la posición pareja.' },
            { nombre: '8…dxe5 9.Ba3', san: 'dxe5 Ba3 Bb6 Nbd2 Na5 Qb4 c5 Qb2 Nxc4 Nxc4 Qe6 Nfxe5 Nf6 Qb5 Bd7', di: 'Ba3 impide que las negras enroquen. El juego se vuelve muy táctico; la posición queda pareja, pero tu rival tiene que calcular bien.' },
          ],
        },
        {
          san: 'Bb6',
          di: 'Las negras recapturan con el alfil y lo ponen a salvo en b6. Ahora el peón de e5 es tuyo y tienes varias formas de seguir: Nbd2, a4, Bb5 o exd6.',
          hacer: [{ marcar: ['b6'], tipo: 'sol' }],
          variantes: [
            { nombre: '9.a4: amenazar el alfil', san: 'a4 Na5 Qa2 Nxc4 Qxc4 Ne7 exd6 cxd6 O-O O-O', di: 'a4 prepara a5 para atrapar el alfil. Las negras cambian alfil por caballo y quedan bien. La posición queda equilibrada, sin ventaja para nadie.' },
            { nombre: '9.Bb5: el contra-alfil', san: 'Bb5 a6 Ba4 Bc5 c4 Nge7 Nc3 O-O O-O dxe5 Nxe5 Qd6 Nxc6 Nxc6', di: 'Con Bb5 y luego Ba4 ganas tiempo contra las negras. Después de c4 y O-O los cambios de piezas llevan a una posición igualada.' },
          ],
        },
        { san: 'Nbd2 Na5', di: 'Nbd2 desarrolla el caballo y apoya c4 y e4. El caballo negro salta a a5: ataca tu dama y tu alfil de c4 a la vez.', hacer: [{ flecha: ['a5', 'b3'] }, { flecha: ['a5', 'c4'] }] },
        { san: 'Qb4 Nxc4', di: 'La dama sale a b4, ataca el alfil de b6 y mantiene la presión. Las negras toman tu alfil de c4: es una jugada natural, que les saca la pieza más peligrosa.', hacer: [{ marcar: ['c4'], tipo: 'x' }] },
        { san: 'Nxc4 Bc5', di: 'Recapturas con el caballo, que ahora mira a d6 y e5. El alfil negro sale a c5 para no ser atacado y mantiene la diagonal contra f2.', hacer: [{ flecha: ['c4', 'd6'] }] },
        { san: 'Qb3 Ne7', di: 'La dama vuelve a b3, apuntando otra vez a b7 y f7. El caballo negro va a e7, desde donde defiende f7 y se prepara para enrocar.', hacer: [{ marcar: ['e7'], tipo: 'sol' }] },
        { san: 'O-O O-O', di: 'Los dos reyes están a salvo. Tienes más espacio central y las negras, ninguna debilidad grave. El plan es abrir líneas con exd6.', hacer: [{ marcar: ['g1', 'g8'], tipo: 'zona' }] },
        { san: 'exd6 cxd6', di: 'exd6 rompe el centro negro; las negras recapturan con el peón de c y se quedan con un peón de columna c débil. Ya estás mejor en estructura.', hacer: [{ marcar: ['d6'], tipo: 'pista' }] },
        { san: 'Ba3 Qc7', di: 'Tu alfil sale a a3 y ataca el peón de d6 y el alfil de c5. La dama negra sube a c7 para defender d6 y vigilar la diagonal b8-h2.', hacer: [{ flecha: ['a3', 'c5'] }] },
        { san: 'Nd4 Bxa3', di: 'Nd4 centraliza el caballo y ofrece cambios. Stockfish ve la posición pareja: es una línea sólida y fácil de jugar.', hacer: [{ marcar: ['d4'], tipo: 'luz' }] },
      ],
    },
    {
      tipo: 'linea',
      id: 'v09-pianissimo',
      titulo: 'Giuoco Pianissimo: el plan lento',
      cabecera: 'Italiana · Giuoco Pianissimo · con blancas · peones centrales',
      lado: 'w',
      intro: 'Pianissimo significa "muy suave". Aquí no hay gambito: preparas c3 y d4 con calma, con d3 y enroque. Es la forma más usada en los torneos modernos y el plan es mejorar todas tus piezas poco a poco.',
      pasos: [
        { san: 'e4 e5 Nf3 Nc6', di: 'Centro y caballos, como siempre. La Italiana empieza con la presión sobre e5.', hacer: [{ flecha: ['f3', 'e5'] }] },
        { san: 'Bc4 Bc5', di: 'Alfil a c4, apuntando a f7; las negras igualan con ...Bc5. Esta es la posición base de todo lo que sigue.', hacer: [{ flecha: ['c4', 'f7'] }] },
        { san: 'c3 Nf6', di: 'c3 prepara d4 para tomar el centro. Las negras sacan el caballo a f6, que ataca e4 y presiona tu peón.', hacer: [{ marcar: ['c3'], tipo: 'luz' }, { flecha: ['f6', 'e4'] }] },
        { san: 'd3 d6', di: 'Con d3 apoyas e4 y evitas abrir demasiado el juego: es la idea "pianissimo". Las negras refuerzan e5 con ...d6 y se acomodan.', hacer: [{ marcar: ['d3'], tipo: 'luz' }] },
        {
          san: 'O-O',
          di: 'Enrocas pronto: tu rey ya está seguro. Las negras también deben enrocar, pero tienen otra buena opción: ...a6, que prepara ...Ba7 para guardar su alfil.',
          hacer: [{ marcar: ['g1'], tipo: 'luz' }],
          variantes: [
            { nombre: '6…a6: guardar el alfil', san: 'a6 a4 Ba7 Re1 O-O h3 Be6 Bxe6 fxe6 b4 Nh5', di: 'Las negras preparan ...Ba7 y tú ganas espacio con a4 y b4. Después de cambiar alfiles queda un juego equilibrado con ventaja de espacio blanca.' },
          ],
        },
        {
          san: 'O-O',
          di: 'Los dos reyes enrocan. Ahora las blancas deben decidir dónde poner la torre de dama y cuál caballo desarrollar: aquí hay dos grandes planes, con Re1 o con Nbd2.',
          hacer: [{ marcar: ['g8'], tipo: 'luz' }],
          variantes: [
            { nombre: '7.Nbd2: caballo primero', san: 'Nbd2 a6 Bb3 Ba7 Re1 Ng4 Re2 Kh8', di: 'Desarrollar el caballo de b1 primero es muy común. Las negras amenazan Ng4 y tú ajustas con Re2. La posición está en perfecto equilibrio.' },
          ],
        },
        {
          san: 'Re1',
          di: 'La torre va a e1 para proteger el peón de e4 y apoyar un posible d4 más adelante. Las negras tienen su propio plan: cambiar el peón del flanco de dama.',
          hacer: [{ marcar: ['e1'], tipo: 'luz' }],
          variantes: [
            { nombre: '7…a5: más espacio', san: 'a5 h3 Ba7 Bb3 h6 Nbd2 Be6 Bc2 Re8 Nf1 d5 exd5 Qxd5 Ng3 b5 Nh4 a4', di: 'Con ...a5 y luego ...b5 las negras ganan espacio. Tras cambios de peón, el juego se abre en el flanco de dama. Posición igualada.' },
          ],
        },
        { san: 'a6 Bb3', di: 'Las negras juegan ...a6 para quitarte la casilla b5 y preparar ...Ba7. Tu alfil se retira a b3, donde sigue apuntando a f7 con seguridad.', hacer: [{ marcar: ['b3'], tipo: 'luz' }] },
        { san: 'Ba7 h3', di: 'Las negras guardan el alfil en a7, fuera del alcance de d4. h3 evita ...Bg4: es una jugada de espera típica de este plan.', hacer: [{ marcar: ['h3', 'g4'], tipo: 'zona' }] },
        { san: 'h6 Nbd2', di: 'Las negras quitan a g5 de tu alfil de c1. Tú desarrollas el caballo a d2, que irá a f1 y luego a g3 o e3 para entrar en el juego.', hacer: [{ flecha: ['d2', 'f1'] }] },
        { san: 'Nh5 Nf1', di: 'El caballo negro quiere ir a f4 o f6. El tuyo sale de d2 hacia f1: así despejas la diagonal de tu alfil y buscas g3 o e3.', hacer: [{ marcar: ['f1'], tipo: 'luz' }] },
        { san: 'Qf6 Be3', di: 'La dama negra presiona f2 y apoya ...Nf4. Tu alfil de c1 sale a e3 y ataca el alfil de a7, que es la pieza clave de la defensa negra.', hacer: [{ flecha: ['e3', 'a7'] }] },
        { san: 'Be6 Bxe6', di: 'El alfil negro se pone en e6 y ofrece cambiar. Aceptas: tu alfil de b3 era bueno, pero así destruyes la estructura de peones negra.', hacer: [{ marcar: ['e6'], tipo: 'x' }] },
        { san: 'fxe6 Bxa7', di: 'Las negras recapturan con el peón de f. Tú cambias también alfiles en a7: quedan peones doblados en e6 y e5 que serán el blanco.', hacer: [{ marcar: ['e6', 'e5'], tipo: 'pista' }] },
        { san: 'Rxa7 Ne3', di: 'Tu caballo se instala en e3: una excelente casilla, desde donde vigila g4, f5 y d5. Las negras tienen la torre mal colocada en a7.', hacer: [{ marcar: ['e3'], tipo: 'sol' }] },
        { san: 'Raa8 a4', di: 'La torre vuelve a a8. Tú avanzas a4 para ganar espacio en el flanco de dama. Posición muy equilibrada: gana quien la entienda mejor.', hacer: [{ marcar: ['a4'], tipo: 'luz' }] },
        { san: 'Nf4', di: 'El caballo negro se instala en f4, activo y molesto. Stockfish ve el juego completamente igualado: ahora se juega por ideas y por tiempo.', hacer: [{ marcar: ['f4'], tipo: 'x' }] },
      ],
    },
    {
      tipo: 'linea',
      id: 'v09-moller',
      titulo: 'Ataque Möller: sacrificios en el centro',
      cabecera: 'Italiana · Ataque Möller · con blancas · peones centrales',
      lado: 'w',
      intro: 'Aquí abres el centro con d4 en cuanto puedes. Las negras se quedan con un peón de más pero con el rey en el centro. Es una línea muy afilada: tienes la iniciativa, pero Stockfish la ve algo mejor para las negras.',
      pasos: [
        { san: 'e4 e5 Nf3 Nc6', di: 'La Italiana de siempre: centro y caballos. El caballo de f3 ataca e5 y obliga a las negras a defenderlo.', hacer: [{ flecha: ['f3', 'e5'] }] },
        { san: 'Bc4 Bc5', di: 'El alfil apunta a f7 y las negras responden en espejo. Todo lo importante está por venir.', hacer: [{ flecha: ['c4', 'f7'] }] },
        { san: 'c3 Nf6', di: 'c3 prepara d4. El caballo negro sale a f6 y presiona e4. Si no haces nada, te tomará el peón; pero tienes un plan activo.', hacer: [{ marcar: ['c3'], tipo: 'luz' }, { flecha: ['f6', 'e4'] }] },
        { san: 'd4 exd4', di: 'Abres el centro de inmediato: d4 ataca e5 y el alfil de c5. Las negras toman en d4 con su peón de e.', hacer: [{ marcar: ['d4'], tipo: 'luz' }] },
        { san: 'cxd4 Bb4+', di: 'Recapturas con el peón y ya tienes dos peones centrales. El alfil negro da jaque: debes interponer una pieza.', hacer: [{ flecha: ['b4', 'e1'] }] },
        { san: 'Nc3 Nxe4', di: 'Interpones el caballo y las negras toman el peón de e4. Es lo que esperas: tu rival se queda con un peón de más pero deja su alfil y su rey a tiro.', hacer: [{ marcar: ['e4'], tipo: 'x' }] },
        { san: 'O-O Bxc3', di: 'Enrocas y dejas que tomen tu caballo: si las negras juegan ...Bxc3, tú abres el centro con d5. Es la idea del ataque Möller.', hacer: [{ marcar: ['c3'], tipo: 'x' }] },
        {
          san: 'd5',
          di: 'd5 ataca el caballo de c6 y abre la diagonal de tu alfil. El alfil negro de c3 también está atacado: ...Bf6 es la respuesta principal; ojo con ...Ne5.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
          variantes: [
            { nombre: '9…Ne5?: pierde material', san: 'Ne5 bxc3 Nxc4 Qd4 Ncd6 Qxg7 Qf6 Qxf6 Nxf6 Re1+ Kf8 Bh6 Kg8 Re5', di: 'Si el caballo salta a e5, tras bxc3 y Qd4 atacas dos piezas a la vez. Las negras quedan en grandes problemas: Stockfish da ventaja clara a las blancas.' },
          ],
        },
        { san: 'Bf6 Re1', di: 'El alfil huye a f6 y tú pones la torre en la columna e: ataca el caballo de e4 y apunta al rey negro.', hacer: [{ flecha: ['e1', 'e4'] }] },
        { san: 'Ne7 Rxe4', di: 'El caballo de c6 se retira a e7 para proteger el rey. Tú recuperas el peón con la torre: ahora tienes mucha presión pero las negras están seguras.', hacer: [{ marcar: ['e4'], tipo: 'luz' }] },
        { san: 'd6 Bg5', di: 'Las negras apoyan el centro con ...d6. Tu alfil de c1 sale a g5 y clava el alfil de f6 contra la dama: amenaza cambiar la pieza que defiende el rey.', hacer: [{ flecha: ['g5', 'f6'] }] },
        { san: 'Bxg5 Nxg5', di: 'Cambias alfiles y tu caballo salta a g5, amenazando a h7 y a f7. Las negras tienen que responder con exactitud para no caer en el ataque.', hacer: [{ marcar: ['g5'], tipo: 'x' }] },
        {
          san: 'h6',
          di: 'Las negras echan al caballo con ...h6. Tienes dos ideas: Qe2, que sigue con el ataque, o Bb5 con jaque, que lleva a un juego más tranquilo.',
          hacer: [{ flecha: ['h6', 'g5'] }],
          variantes: [
            { nombre: '14.Bb5: la forma tranquila', san: 'Bb5 Bd7 Qe2 Bxb5 Qxb5 Qd7', di: 'Con jaque en b5 cambias alfiles y llegas a un juego tranquilo, algo peor para ti según Stockfish, pero sin peligro.' },
          ],
        },
        { san: 'Qe2 hxg5', di: 'Qe2 apunta a la columna e. Las negras toman el caballo y quedan con una pieza de más, pero su rey sigue en el centro.', hacer: [{ flecha: ['e2', 'e7'] }, { marcar: ['g5'], tipo: 'x' }] },
        { san: 'Re1 Be6', di: 'Re1 pone la segunda torre en la columna e: las piezas negras están clavadas y el rey, atrapado. El alfil negro se interpone en e6.', hacer: [{ marcar: ['e6'], tipo: 'x' }] },
        { san: 'dxe6 f6', di: 'Tomas en e6 con el peón y abres más líneas. Las negras defienden con ...f6. Stockfish las ve algo mejor, pero es un ataque que exige mucha precisión.', hacer: [{ marcar: ['f6'], tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'explicacion',
      fen: EVANS,
      modo: 'suelta',
      pasos: [
        { di: 'Tus peones de d4 y e4 forman un centro grande: es el premio del gambito.', hacer: [{ marcar: ['d4', 'e4'], tipo: 'luz' }] },
        { di: 'El alfil de c4 apunta a f7 y tu alfil de dama saldrá a b2 para presionar g7.', hacer: [{ limpiar: true }, { flecha: ['c4', 'f7'] }, { flecha: ['c1', 'b2'] }] },
        { di: 'El plan: Nc3, Bb2, d5 o e5 y abrir líneas antes de que las negras se organicen.', hacer: [{ limpiar: true }, { flecha: ['d4', 'd5'] }, { marcar: ['c3'], tipo: 'sol' }] },
        { di: 'Las negras tienen un peón más: su plan es defender y cambiar piezas.', hacer: [{ limpiar: true }, { marcar: ['b6', 'd6'], tipo: 'pista' }] },
      ],
    },
    {
      tipo: 'explicacion',
      fen: PIANISSIMO,
      modo: 'suelta',
      pasos: [
        { di: 'En el Pianissimo el centro se mantiene cerrado: tus peones están en c3, d3 y e4.', hacer: [{ marcar: ['c3', 'd3', 'e4'], tipo: 'luz' }] },
        { di: 'Tu plan: caballo a f1 y luego a e3 o g3, para mejorar sin abrir el juego.', hacer: [{ limpiar: true }, { flecha: ['b1', 'd2'] }, { flecha: ['d2', 'f1'] }] },
        { di: 'Después d4 en el momento justo, cuando tus piezas estén bien colocadas.', hacer: [{ limpiar: true }, { flecha: ['d3', 'd4'] }] },
        { di: 'El alfil de a7 es el bueno de las negras: cambiarlo con Be3 es un objetivo típico.', hacer: [{ limpiar: true }, { flecha: ['c1', 'e3'] }, { marcar: ['a7'], tipo: 'x' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'v09-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bqk1nr/pppp1ppp/2n5/b3p3/2B1P3/2P2N2/P2P1PPP/RNBQK2R w KQkq - 1 6',
        objetivo: 'llega', pieza: 'd2', destino: 'd4', solucion: ['d2d4'],
        enunciado: 'Gambito Evans: las negras retiraron el alfil a a5. Levanta tu gran centro.',
        explicacion: 'd4 es el peón que da sentido al gambito: ataca e5 y abre líneas para tus piezas.',
        pistas: { 'pieza-no-corresponde': 'Usa el peón de dama, el de la columna d.', 'no-cumple-objetivo': 'El peón de dama avanza dos casillas.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'v09-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bq1rk1/1pp2ppp/p1np1n2/2b1p3/2B1P3/2PP1N2/PP3PPP/RNBQR1K1 w - - 0 8',
        objetivo: 'llega', pieza: 'c4', destino: 'b3', solucion: ['c4b3'],
        enunciado: 'Pianissimo: las negras jugaron ...a6. Retira el alfil a un lugar seguro.',
        explicacion: 'Bb3 mantiene la presión sobre f7 y evita que ...b5 gane tiempo contra tu alfil.',
        pistas: { 'pieza-no-corresponde': 'Usa el alfil de casillas claras que está en c4.', 'no-cumple-objetivo': 'El alfil retrocede una casilla en diagonal hacia el flanco de dama.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Planes de las blancas',
      ejercicios: [
        {
          id: 'v09-e3', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1bqk1nr/pppp1ppp/1bn5/8/2BpP3/2P2N2/P4PPP/RNBQ1RK1 w kq - 2 8',
          objetivo: 'llega', pieza: 'c3', destino: 'd4', solucion: ['c3d4'],
          enunciado: 'Gambito Evans: recupera el peón con tu peón de c y reconstruye el centro.',
          explicacion: 'cxd4 vuelve a levantar el centro y abre la columna c para tus piezas.',
          pistas: { 'pieza-no-corresponde': 'Usa el peón de la columna c, no el caballo.', 'no-cumple-objetivo': 'El peón de c toma en diagonal una casilla hacia la derecha.' },
        },
        {
          id: 'v09-e4', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1bqk1nr/ppp2ppp/2np4/b3p3/2BPP3/2P2N2/P4PPP/RNBQK2R w KQkq - 0 7',
          objetivo: 'llega', pieza: 'd1', destino: 'b3', solucion: ['d1b3'],
          enunciado: 'Evans con ...d6: saca la dama para atacar a la vez f7 y b7.',
          explicacion: 'Qb3 amenaza f7 y b7 y obliga a las negras a defender con ...Qd7.',
          pistas: { 'pieza-no-corresponde': 'Usa la dama, que está en d1.', 'no-cumple-objetivo': 'La dama sube por la diagonal hasta la casilla b3.' },
        },
        {
          id: 'v09-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1bqk2r/pppp1ppp/2n5/8/2BPn3/2b2N2/PP3PPP/R1BQ1RK1 w kq - 0 9',
          objetivo: 'llega', pieza: 'd4', destino: 'd5', solucion: ['d4d5'],
          enunciado: 'Ataque Möller: las negras tomaron en c3. Ataca el alfil con un peón.',
          explicacion: 'd5 amenaza el alfil de c3 y abre la diagonal para tu alfil de c4 contra f7.',
          pistas: { 'pieza-no-corresponde': 'Usa el peón de d4, que ya está en el centro.', 'no-cumple-objetivo': 'El peón de d4 avanza una casilla.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya entiendes la Italiana y el Evans! Centro, ataque rápido y planes claros.' },
  ],
};
