// Apertura avanzada 10: Caro-Kann a fondo (con negras). 1.e4 c6 2.d4 d5
// Línea 1 (Clásica 4…Bf5 con 6.h4): 3.Nc3 dxe4 4.Nxe4 Bf5 5.Ng3 Bg6 6.h4 h6 7.Nf3 Nd7 8.h5 Bh7 9.Bd3 Bxd3 10.Qxd3 e6 11.Bf4 Qa5+ 12.Bd2 Bb4 13.c3 Be7 14.c4 Qc7 15.O-O-O Ngf6 16.Kb1 O-O.
// Línea 2 (Avance · ...c5): 3.e5 Bf5 4.Nf3 e6 5.Be2 c5 6.Be3 cxd4 7.Nxd4 Ne7 8.Nd2 Nbc6 9.N2f3 Be4 10.O-O a6 11.Rc1 Rc8 12.c3 h6 13.Nd2 Nxe5 14.Nxe4 dxe4 15.Qc2 Nd3 16.Rcd1 Nd5.
// Línea 3 (Panov-Botvinnik con ...Bb4): 3.exd5 cxd5 4.c4 Nf6 5.Nc3 e6 6.Nf3 Bb4 7.cxd5 Nxd5 8.Bd2 Nc6 9.Bd3 Be7 10.O-O O-O 11.Qe2 Nf6 12.Ne4 Qb6 13.a3 Bd7 14.Rfd1 Rad8 15.Nxf6+ Bxf6 16.Qe4 g6.
// Fuentes PGN (explorador): "Starting Out: The Caro-Kann" (Gallagher), "Lakdawala & Kiewra: Opening Repertoire C6", "Thinking Inside the Box" (Aagaard), "Recognizing Your Opponent's Resources" (Dvoretsky),
// "Lifetime Repertoires: Wesley So's 1.e4" y "Efimenko: Ambitious Repertoire against the Caro-Kann", "Thematic Tactics – Caro-Kann", "The Caro-Kann – Move by Move" (Lakdawala),
// "The Caro-Kann Starter Kit" (Theoryhack), "The Panov-Botvinnik Attack" (D'Costa), "Karpov – Move by Move" y "Fighting the Caro-Kann".
// Variantes: 8.Bd3, 11…Ngf6, 12…Qc7, 13.Ne4; 8.O-O, 8.Bg5; 5…Nc6, 6…Be7, 9…O-O.
// Stockfish (prof. 18): todas las posiciones finales de líneas y variantes quedan entre −0,3 y +0,7 (equilibradas); el Avance con 8.Nd2 queda en +0,2 tras 16…Nd5.
// Los ejercicios usan el tablero "girado" (tú abajo, como si fueras blancas). Textos de Capi originales (CC BY 4.0), sin nombres de jugadores.

const ESTRUCTURA_AVANCE = 'rn1qkb1r/pp2nppp/4p3/3pPb2/3N4/4B3/PPP1BPPP/RN1QK2R w KQkq - 1 8';
const CLASICA_BF4 = 'r2qkbnr/pp1n1pp1/2p1p2p/7P/3P1B2/3Q1NN1/PPP2PP1/R3K2R b KQkq - 1 11';
const PANOV_BD3 = 'r1bqk2r/pp3ppp/2n1p3/3n4/1b1P4/2NB1N2/PP1B1PPP/R2QK2R b KQkq - 3 9';

export default {
  id: 'v10',
  numero: 10,
  titulo: 'Caro-Kann a fondo',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Caro-Kann a fondo',
      texto: 'Una defensa sólida: cada pieza a su casilla y el alfil de dama fuera antes de cerrar.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'v10-clasica',
      titulo: 'Caro-Kann Clásica con 6.h4',
      cabecera: 'Caro-Kann · Clásica 4…Bf5 5.Ng3 Bg6 6.h4 · con negras · peones centrales',
      lado: 'b',
      intro: 'Es la línea principal. Cambias tu peón de d por el de e y sacas el alfil de dama antes de jugar ...e6. Las blancas atacan con h4 y h5 para echarlo. Tú vas a refugiarlo en h7 y cerrar con ...e6.',
      pasos: [
        { san: 'e4 c6', di: 'Con ...c6 preparas ...d5 y construyes una estructura sólida. Tu alfil de dama queda libre, algo que otras defensas no logran.', hacer: [{ marcar: ['c6'], tipo: 'sol' }] },
        { san: 'd4 d5', di: 'Las blancas ocupan el centro y tú contestas con ...d5. Tu peón de c6 lo protege: aquí no hay peones débiles.', hacer: [{ marcar: ['d5'], tipo: 'sol' }, { flecha: ['c6', 'd5'] }] },
        { san: 'Nc3 dxe4', di: 'Las blancas defienden e4 con el caballo, pero tú cambias el peón de d por el de e: así abres la diagonal c8-h3 para tu alfil.', hacer: [{ marcar: ['e4'], tipo: 'x' }] },
        { san: 'Nxe4 Bf5', di: 'Tu alfil sale antes de cerrar la estructura con ...e6: esa es toda la idea de la Caro-Kann. Ataca el caballo de e4.', hacer: [{ flecha: ['f5', 'e4'] }, { marcar: ['f5'], tipo: 'sol' }] },
        { san: 'Ng3 Bg6', di: 'El caballo retrocede a g3 y tu alfil se retira a g6, desde donde sigue vigilando la gran diagonal. Es el plan principal de la defensa.', hacer: [{ marcar: ['g6'], tipo: 'sol' }] },
        { san: 'h4 h6', di: 'La jugada de moda: h4 y h5 para atrapar el alfil. Tú contestas con ...h6 para tener h7 como casilla de retirada. Ya sabes el truco.', hacer: [{ marcar: ['h4'], tipo: 'x' }, { marcar: ['h7'], tipo: 'luz' }] },
        {
          san: 'Nf3 Nd7',
          di: 'El caballo de g1 sale a f3. Tú desarrollas el caballo de b8 a d7: apoya ...Ngf6 y no estorba al alfil. Aquí las blancas tienen una elección importante.',
          hacer: [{ marcar: ['d7'], tipo: 'sol' }],
          variantes: [
            { nombre: '8.Bd3: cambiar el alfil', san: 'Bd3 Bxd3 Qxd3 Qc7 Bd2 Ngf6 O-O-O e6 Kb1 O-O-O c4 c5 Bc3 cxd4 Nxd4 a6', di: 'Aceptas el cambio del alfil y las blancas enrocan largo. Tú también, con ...O-O-O. Es una posición muy equilibrada, con los dos reyes en el flanco de dama.' },
          ],
        },
        { san: 'h5 Bh7', di: 'h5 ataca el alfil y tú lo retiras a h7, la casilla que preparaste. El alfil sigue vigilando la gran diagonal contra el caballo y las piezas blancas.', hacer: [{ marcar: ['h7'], tipo: 'sol' }, { flecha: ['h7', 'd3'] }] },
        { san: 'Bd3 Bxd3', di: 'El alfil blanco se coloca frente al tuyo. Lo cambias: es tu mejor pieza y ya cumplió su tarea. Sacar el alfil primero te dio todo este juego.', hacer: [{ marcar: ['d3'], tipo: 'x' }] },
        {
          san: 'Qxd3 e6',
          di: 'Recapturan con la dama y tú cierras con ...e6, tu peón de e protege d5 y el alfil de f8 quedará libre. Ahora las blancas sacan el alfil de c1.',
          hacer: [{ marcar: ['e6'], tipo: 'sol' }],
        },
        {
          san: 'Bf4',
          di: 'Bf4 se coloca en una diagonal activa y presiona h6. Tienes dos buenas respuestas: ...Qa5+, que molesta con jaque, o ...Ngf6, que desarrolla con calma.',
          hacer: [{ marcar: ['f4'], tipo: 'luz' }],
          variantes: [
            { nombre: '11…Ngf6: desarrollo directo', san: 'Ngf6 O-O-O Be7 Ne4 Qa5', di: 'Desarrollas el caballo y tras el enroque largo blanco sacas la dama con ...Qa5. La posición queda equilibrada; hay que calcular bien.' },
          ],
        },
        {
          san: 'Qa5 Bd2',
          di: '...Qa5+ da jaque y obliga a mover el alfil: ganas tiempo y tu dama sale a una casilla activa. El alfil blanco vuelve a d2.',
          hacer: [{ flecha: ['a5', 'e1'] }, { marcar: ['d2'], tipo: 'luz' }],
          variantes: [
            { nombre: '12…Qc7: otra forma', san: 'Qc7 O-O-O O-O-O Qe2 Ngf6 Ne5 Nb6', di: 'Con ...Qc7 y luego ...O-O-O llevas el rey al flanco de dama. Las blancas lanzan Ne5 y Qe2. Stockfish la ve ligeramente mejor para ellas.' },
          ],
        },
        {
          san: 'Bb4',
          di: 'Tu alfil de f8 sale a b4 y ofrece cambiar el alfil blanco de d2. Tu dama de a5 queda bien apoyada: las blancas deben decidir.',
          hacer: [{ marcar: ['b4'], tipo: 'sol' }, { flecha: ['b4', 'd2'] }],
          variantes: [
            { nombre: '13.Ne4: el caballo salta', san: 'Ne4 Ngf6 Nd6 Ke7 Nc4 Bxd2 Nfxd2 Qc7', di: 'Ne4 y Nd6+ meten al caballo en el campo negro. Cuando todo se cambia, tu rey queda en e7 pero a salvo. Posición equilibrada.' },
          ],
        },
        { san: 'c3 Be7', di: 'c3 echa el alfil, que se retira a e7 sin perder tiempo: desde allí defiende y pronto enrocas. Tu estructura sigue sin debilidades.', hacer: [{ marcar: ['e7'], tipo: 'luz' }] },
        { san: 'c4 Qc7', di: 'c4 ataca a tu dama y gana espacio. Tu dama se retira a c7, donde vigila la columna c y apoya ...c5 más adelante: el gran contrajuego negro.', hacer: [{ marcar: ['c7'], tipo: 'sol' }, { flecha: ['c6', 'c5'] }] },
        { san: 'O-O-O Ngf6', di: 'Las blancas enrocan largo y tú completas tu desarrollo con ...Ngf6. Tienes todas las piezas bien colocadas y una estructura firme.', hacer: [{ marcar: ['f6'], tipo: 'sol' }] },
        { san: 'Kb1 O-O', di: 'Enrocas corto y completas el desarrollo. Stockfish ve la posición igualada: tu estructura es sana y sin debilidades.', hacer: [{ marcar: ['g8'], tipo: 'luz' }] },
      ],
    },
    {
      tipo: 'linea',
      id: 'v10-avance',
      titulo: 'Caro-Kann: Variante del Avance',
      cabecera: 'Caro-Kann · Avance 3.e5 · con negras · peones centrales',
      lado: 'b',
      intro: 'Con 3.e5 las blancas ganan espacio, pero tú ya sacaste el alfil. Ahora ataca la base de la cadena de peones con ...c5 y mantén las piezas activas. Es la línea con más juego en el centro.',
      pasos: [
        { san: 'e4 c6', di: 'Empiezas igual: ...c6 prepara ...d5 y deja libre tu alfil de c8. Esta es la gran ventaja de la defensa Caro-Kann.', hacer: [{ marcar: ['c6'], tipo: 'sol' }] },
        { san: 'd4 d5', di: 'Planteas ...d5, que ataca el peón de e4. Las blancas tienen tres respuestas; la que más se juega es 3.e5.', hacer: [{ flecha: ['d5', 'e4'] }] },
        { san: 'e5 Bf5', di: 'e5 gana espacio pero encierra su alfil de c1. Tú sacas tu alfil a f5 antes de jugar ...e6: no queda encerrado dentro de la cadena.', hacer: [{ marcar: ['f5'], tipo: 'sol' }, { marcar: ['c1'], tipo: 'pista' }] },
        { san: 'Nf3 e6', di: 'Ahora sí cierras con ...e6: tu alfil de f5 está fuera de la cadena y tienes una estructura sólida. Las blancas desarrollan sus piezas.', hacer: [{ marcar: ['e6'], tipo: 'sol' }] },
        { san: 'Be2 c5', di: 'El golpe clave: ...c5 ataca la base de la cadena de peones blanca. Es la jugada que pone en duda el espacio de las blancas.', hacer: [{ flecha: ['c5', 'd4'] }, { marcar: ['d4'], tipo: 'objetivo' }] },
        { san: 'Be3 cxd4', di: 'Las blancas defienden d4 con el alfil. Tú tomas el peón y abres la columna c para tus torres y la diagonal para tu alfil de f8.', hacer: [{ marcar: ['d4'], tipo: 'x' }] },
        {
          san: 'Nxd4 Ne7',
          di: 'Las blancas recapturan. El caballo a e7 es una buena casilla: apoya ...Nbc6, no bloquea el alfil y deja libre la dama. Las blancas eligen entre varias ideas.',
          hacer: [{ marcar: ['e7'], tipo: 'sol' }],
          variantes: [
            { nombre: '8.O-O: cambiar el alfil', san: 'O-O Nbc6 Bb5 a6 Bxc6 bxc6 c4 Qd7 Nc3 dxc4 Na4 Nd5', di: 'Las blancas cambian alfil por caballo y rompen con c4. Tú quedas con un peón doblado en c6 pero con piezas activas: equilibrio.' },
            { nombre: '8.Bg5: presión en e7', san: 'Bg5 Qa5 Nc3 Bg6 Nb3 Qb6 Nb5 Nec6 Be3 Qd8 f4 a6 Nc3 Be7', di: 'Bg5 clava el caballo de e7 y tú sacas la dama a a5 con tempo. Después de varios saltos de caballo la posición queda equilibrada.' },
          ],
        },
        { san: 'Nd2 Nbc6', di: 'Nd2 prepara Nb3 y apoya el centro. Tú sacas el caballo de b8 a c6, que ataca el caballo de d4 y el peón de e5.', hacer: [{ flecha: ['c6', 'd4'] }, { flecha: ['c6', 'e5'] }] },
        { san: 'N2f3 Be4', di: 'El caballo de d2 sale a f3. Tu alfil salta a e4: una casilla central muy activa, que presiona el caballo de f3 y la diagonal b1-h7.', hacer: [{ marcar: ['e4'], tipo: 'sol' }] },
        { san: 'O-O a6', di: 'Las blancas enrocan. Tú juegas ...a6 para preparar ...b5 y ...Rc8: el plan de la columna c y del flanco de dama. Tu rey todavía está en el centro.', hacer: [{ marcar: ['a6'], tipo: 'luz' }] },
        { san: 'Rc1 Rc8', di: 'Las dos torres ocupan la columna c. Hay mucha tensión: tú esperas a enrocar y a atacar con ...Nxe5 en el momento justo.', hacer: [{ marcar: ['c1', 'c8'], tipo: 'zona' }] },
        { san: 'c3 h6', di: 'c3 apoya d4 y las blancas se preparan para romper con Nd2. Tú juegas ...h6 para dar aire a tu rey y quitar a g5 de las blancas.', hacer: [{ marcar: ['h6'], tipo: 'luz' }] },
        { san: 'Nd2 Nxe5', di: 'Nd2 cambia tu alfil de e4, pero tú ganas el peón de e5: el caballo toma y las blancas pierden el centro. Es una jugada clave del plan.', hacer: [{ marcar: ['e5'], tipo: 'x' }] },
        { san: 'Nxe4 dxe4', di: 'Las blancas toman tu alfil, tú recapturas con el peón y tienes un peón de e4 que cierra la diagonal de su alfil. Ahora tu caballo salta.', hacer: [{ marcar: ['e4'], tipo: 'sol' }] },
        { san: 'Qc2 Nd3', di: 'La dama blanca se coloca en c2. Tu caballo salta a d3, una casilla muy fuerte que ataca la torre de c1. Las blancas deben moverse con cuidado.', hacer: [{ marcar: ['d3'], tipo: 'sol' }, { flecha: ['d3', 'c1'] }] },
        { san: 'Rcd1 Nd5', di: 'Las blancas presionan con Rcd1 y tú llevas el otro caballo a d5, una casilla central donde ataca el alfil. Stockfish: posición equilibrada.', hacer: [{ marcar: ['d5'], tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'linea',
      id: 'v10-panov',
      titulo: 'Caro-Kann: Ataque Panov',
      cabecera: 'Caro-Kann · Panov-Botvinnik 4.c4 · con negras · peones centrales',
      lado: 'b',
      intro: 'En el Panov las blancas cambian peones y atacan con c4: el centro queda abierto y el peón de d4 blanco queda aislado. Tu plan es sencillo: desarrollar bien las piezas y presionar ese peón.',
      pasos: [
        { san: 'e4 c6', di: 'Empiezas igual. Las blancas ahora eligen un camino más abierto, con cambios.', hacer: [{ marcar: ['c6'], tipo: 'sol' }] },
        { san: 'd4 d5', di: 'Atacas el centro blanco. Esta vez no vas a poder jugar ...dxe4: las blancas tienen otro plan.', hacer: [{ marcar: ['d5'], tipo: 'sol' }] },
        { san: 'exd5 cxd5', di: 'Las blancas cambian peones y tú recapturas con el peón de c: ahora tienes un peón en d5 enfrente del peón blanco de d4.', hacer: [{ marcar: ['d5'], tipo: 'sol' }] },
        { san: 'c4 Nf6', di: 'c4 ataca tu peón de d5. Sacas el caballo a f6, que lo defiende y vigila e4. Es la forma más natural de continuar.', hacer: [{ flecha: ['c4', 'd5'] }, { flecha: ['f6', 'd5'] }] },
        {
          san: 'Nc3',
          di: 'Nc3 también ataca d5. Lo más sólido es defenderlo con ...e6, que además abre la diagonal de tu alfil de f8; pero hay otra idea más activa.',
          hacer: [{ flecha: ['c3', 'd5'] }],
          variantes: [
            { nombre: '5…Nc6: otra forma', san: 'Nc6 Nf3 Bg4 cxd5 Nxd5 Qb3 Bxf3 gxf3 e6', di: 'Con ...Nc6 y ...Bg4 clavas el caballo de f3. Tras Qb3 y gxf3 el juego es más afilado, con las blancas algo más activas.' },
          ],
        },
        {
          san: 'e6 Nf3',
          di: '...e6 defiende d5 con solidez. Las blancas sacan el caballo a f3. Ahora puedes clavar el caballo de c3 con ...Bb4, la jugada más activa.',
          hacer: [{ marcar: ['e6'], tipo: 'sol' }],
          variantes: [
            { nombre: '6…Be7: sin clavar', san: 'Be7 cxd5 Nxd5 Bc4 O-O O-O Nc6 Re1 Bf6 Ne4 b6', di: 'Desarrollas el alfil a e7 sin clavar nada. Las blancas ganan tiempo con Bc4 y tú juegas ...Bf6 para presionar d4. Stockfish la ve igualada.' },
          ],
        },
        { san: 'Bb4 cxd5', di: '...Bb4 clava el caballo de c3 y presiona el centro. Las blancas toman en d5: ahora recuperas el peón con el caballo.', hacer: [{ flecha: ['b4', 'e1'] }, { marcar: ['d5'], tipo: 'x' }] },
        { san: 'Nxd5', di: 'Recapturas con el caballo, que queda en el centro. Ahora tu posición es activa: caballos y alfil miran hacia el peón de d4.', hacer: [{ marcar: ['d5'], tipo: 'sol' }] },
        { san: 'Bd2 Nc6', di: 'Bd2 rompe la clavada. Tú desarrollas el caballo a c6, que presiona d4 y deja libre el camino para ...Be7 y el enroque.', hacer: [{ flecha: ['c6', 'd4'] }] },
        {
          san: 'Bd3',
          di: 'El alfil blanco va a d3, apuntando al flanco de rey. Tienes dos buenas respuestas: ...Be7 (más tranquila) y ...O-O, que prepara ...Bxc3.',
          hacer: [{ marcar: ['d3'], tipo: 'luz' }],
          variantes: [
            { nombre: '9…O-O: dejar el alfil', san: 'O-O O-O Be7 a3 Bf6 Qc2 g6 Bh6 Bg7 Bxg7 Kxg7', di: 'Enrocas de inmediato y tu alfil vuelve a e7 y f6. Después de Bh6 y los cambios, la posición queda equilibrada, con tu rey seguro.' },
          ],
        },
        { san: 'Be7 O-O', di: 'El alfil vuelve a e7 y evita que te molesten. Las blancas enrocan y las dos partes están casi desarrolladas. El peón de d4 es el centro de la lucha.', hacer: [{ marcar: ['e7'], tipo: 'luz' }] },
        { san: 'O-O Qe2', di: 'Enrocas y las blancas ponen la dama en e2. Mira la diagonal: tienes que cuidar siempre las casillas d5, e4 y la columna e.', hacer: [{ marcar: ['g8'], tipo: 'luz' }] },
        { san: 'Nf6 Ne4', di: 'Tu caballo retrocede a f6 para cambiar el caballo activo de las blancas. Ne4 es una casilla muy fuerte: apunta a d6, f6 y c5.', hacer: [{ marcar: ['e4'], tipo: 'x' }] },
        { san: 'Qb6 a3', di: '...Qb6 presiona d4 y b2 al mismo tiempo. Las blancas defienden con a3 para que tu alfil no vuelva a b4: ya hay equilibrio.', hacer: [{ flecha: ['b6', 'd4'] }] },
        { san: 'Bd7 Rfd1', di: 'El alfil sale a d7 y completa tu desarrollo. Las blancas ponen la torre en d1 para apoyar el centro y esperar tu siguiente jugada.', hacer: [{ marcar: ['d7'], tipo: 'sol' }] },
        { san: 'Rad8 Nxf6', di: 'Las dos torres presionan la columna d. Las blancas cambian el caballo de e4 por el de f6: simplifican para evitar tus ataques.', hacer: [{ marcar: ['d8'], tipo: 'sol' }] },
        { san: 'Bxf6 Qe4', di: 'Recapturas con el alfil, que ahora ataca d4. La dama se coloca en e4 y mira hacia tu rey por la diagonal de h7. Stockfish la ve igualada.', hacer: [{ flecha: ['e4', 'h7'] }] },
        { san: 'g6', di: 'Con ...g6 tu alfil de f6 domina la gran diagonal y tu rey queda seguro. Posición sólida y sin debilidades: la defensa ha cumplido.', hacer: [{ marcar: ['g6'], tipo: 'luz' }] },
      ],
    },
    {
      tipo: 'explicacion',
      fen: CLASICA_BF4,
      modo: 'suelta',
      pasos: [
        { di: 'Tu alfil de dama salió y se cambió antes de cerrar con ...e6: esa es la idea de la Caro-Kann.', hacer: [{ marcar: ['e6'], tipo: 'sol' }] },
        { di: 'Tus peones c6 y e6 no tienen debilidades. Ese es el sello de la Caro-Kann.', hacer: [{ limpiar: true }, { marcar: ['c6', 'e6'], tipo: 'sol' }] },
        { di: 'Tu plan: ...Ngf6, ...Be7 y enroque, o ...Qa5+ y ...Bb4 para ganar tiempo.', hacer: [{ limpiar: true }, { flecha: ['d7', 'f6'] }, { flecha: ['f8', 'b4'] }] },
        { di: 'Las blancas atacan por el flanco de rey con h5 y Bf4: no abras el juego allí sin motivo.', hacer: [{ limpiar: true }, { marcar: ['h5', 'f4'], tipo: 'x' }] },
      ],
    },
    {
      tipo: 'explicacion',
      fen: ESTRUCTURA_AVANCE,
      modo: 'suelta',
      pasos: [
        { di: 'El peón de e5 de las blancas es fuerte, pero su alfil de c1 ya salió: no está encerrado.', hacer: [{ marcar: ['e5', 'e3'], tipo: 'pista' }] },
        { di: 'Tu alfil de f5 está fuera de la cadena de peones: es tu pieza más activa.', hacer: [{ limpiar: true }, { marcar: ['f5'], tipo: 'sol' }] },
        { di: 'Tu plan: ...Nbc6 y ...Nxe5 en el momento justo, o ...Rc8 y ...Be4 para presionar.', hacer: [{ limpiar: true }, { flecha: ['b8', 'c6'] }, { flecha: ['c6', 'e5'] }] },
        { di: 'El peón de d5 está defendido: no hay tensión peligrosa si cuidas la casilla e4.', hacer: [{ limpiar: true }, { marcar: ['d5'], tipo: 'luz' }] },
      ],
    },
    {
      tipo: 'explicacion',
      fen: PANOV_BD3,
      modo: 'suelta',
      pasos: [
        { di: 'Tu caballo está en d5: casilla central, defendida por tu dama y por e6.', hacer: [{ marcar: ['d5'], tipo: 'sol' }] },
        { di: 'El peón de d4 blanco es aislado: ese es tu blanco natural.', hacer: [{ limpiar: true }, { marcar: ['d4'], tipo: 'objetivo' }] },
        { di: 'Presiona d4 con Nc6, ...Qb6 y torres en d8. No lo ataques con prisa: cambia piezas.', hacer: [{ limpiar: true }, { flecha: ['c6', 'd4'] }] },
        { di: 'Si las blancas atacan, cambia piezas y llega a un final cómodo.', hacer: [{ limpiar: true }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'v10-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1bqkbnr/ppp2ppp/8/3pn3/8/2P5/PP2PPPP/RNBQKBNR w KQkq - 0 4',
        objetivo: 'llega', pieza: 'c1', destino: 'f4', solucion: ['c1f4'],
        enunciado: 'Vista al revés (tú abajo): saca tu alfil de dama antes de cerrar con ...e6.',
        explicacion: 'El alfil sale a su casilla activa fuera de la cadena de peones: así es la Caro-Kann.',
        pistas: { 'pieza-no-corresponde': 'Usa el alfil de casillas oscuras de tu flanco de dama.', 'no-cumple-objetivo': 'El alfil sube en diagonal hasta la casilla f4.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'v10-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rnbqk2r/ppp1bppp/5n2/3p4/3PpB2/2P1P3/PP3PPP/RN1QKBNR w KQkq - 1 5',
        objetivo: 'llega', pieza: 'c3', destino: 'c4', solucion: ['c3c4'],
        enunciado: 'Variante del Avance (tú abajo): ataca la base de la cadena de peones.',
        explicacion: 'El peón de c avanza y ataca d5, la base de la cadena: es la jugada clave contra el Avance.',
        pistas: { 'pieza-no-corresponde': 'Usa el peón de c, el que está en c3.', 'no-cumple-objetivo': 'El peón avanza una casilla hacia el centro.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Planes de la Caro-Kann',
      ejercicios: [
        {
          id: 'v10-e3', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1bqkbnr/ppp2pp1/6n1/3p3p/8/2P3B1/PP2PPPP/RN1QKBNR w KQkq - 0 6',
          objetivo: 'llega', pieza: 'h2', destino: 'h3', solucion: ['h2h3'],
          enunciado: 'Vista al revés (tú abajo): las negras amenazan tu alfil. Prepara su retirada.',
          explicacion: 'Con h3 el alfil tiene la casilla h2: es el truco de la Clásica.',
          pistas: { 'pieza-no-corresponde': 'Usa el peón de la columna h.', 'no-cumple-objetivo': 'El peón avanza una casilla.' },
        },
        {
          id: 'v10-e4', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1bqkb1r/pp3ppp/2n2n2/1B1p4/3p4/4PN2/PP3PPP/RNBQK2R w KQkq - 0 7',
          objetivo: 'llega', pieza: 'f3', destino: 'd4', solucion: ['f3d4'],
          enunciado: 'Panov (tú abajo): las negras tomaron en d4. Recupera el peón con el caballo.',
          explicacion: 'Nxd4 recupera el material y centraliza el caballo, que apunta al centro rival.',
          pistas: { 'pieza-no-corresponde': 'Usa el caballo de la columna f.', 'no-cumple-objetivo': 'El caballo toma un peón en el centro.' },
        },
        {
          id: 'v10-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: 'rn1qk2r/ppp1bppp/4bn2/3p4/2PPpB2/4P3/PP3PPP/RN1QKBNR w KQkq - 1 6',
          objetivo: 'llega', pieza: 'c4', destino: 'd5', solucion: ['c4d5'],
          enunciado: 'Avance (tú abajo): ataca el centro negro tomando con tu peón de c.',
          explicacion: 'cxd5 abre la columna c y quita el apoyo al peón negro avanzado.',
          pistas: { 'pieza-no-corresponde': 'Usa el peón de c, el que está en c4.', 'no-cumple-objetivo': 'El peón de c toma en diagonal hacia el centro.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Dominas la Caro-Kann! Alfil fuera, estructura sólida y ...c5 en el momento justo.' },
  ],
};
