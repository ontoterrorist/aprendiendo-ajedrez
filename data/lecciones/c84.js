// Partida clásica 84: Korchnoi – Karpov, match por el título mundial, 1978 (encabezado del PGN: "World ch match", fecha 1978.06.??, resultado 0-1, 41 jugadas). Apertura Inglesa.
// El encabezado de esta copia no trae ciudad ni número de partida; otras copias del mismo match en la colección dicen "Baguio City" (por eso la cabecera dice solo "match por el título mundial, 1978").
// Elección: del match de 1978 la colección tiene varias partidas, casi todas muy largas (de 70 a 79 jugadas). Esta tiene solo 41 jugadas, es una victoria de Karpov con negras y enseña una idea muy clara:
// los peones del flanco de dama (a y b) avanzan juntos, protegidos por la dama y la torre. Se descartan las otras de Korchnoi con blancas por largas (Game 29: 79 jugadas; Game 31: 71) y la Bird de 50 (PGN dudoso).
// Se muestran las jugadas 15 a 41 (la línea parte de la posición tras 14...Bc5). El PGN termina en 41...Rd3 (0-1); no se declara 'abandono' porque la fuente no dice cómo acabó.
// Fuente: PGN de la carpeta de Eric (Mega Training Pack, Openings - Learning, a29.pgn); jugadas normalizadas con buscar-partida.mjs.
// Comprobado con Stockfish (prof. 16): tras 25.Qxg4 la mejor es 25...Rxd5 (las otras dos de las tres primeras, +6 para las blancas); la posición era igual hasta 31...Rb4, donde 32.Qc6 (-0.24) era mejor que 32.Re8+ (-1.17); tras 35.f3 las negras ya ganan (-3).
// Lleva el color del ganador: las negras (lado 'b'). Los ejercicios tienen los colores invertidos (blancas siempre al mover): las piezas de Karpov se ven como blancas.
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c84',
  numero: 84,
  titulo: 'Korchnoi – Karpov',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Korchnoi – Karpov',
      texto: 'Match por el título mundial, 1978. Dos peones que avanzan juntos y una torre que los cuida.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c84-linea',
      titulo: 'Los peones de a y b',
      cabecera: 'Korchnoi – Karpov · match por el título mundial, 1978',
      fen: 'r1b2rk1/1pppqppp/8/p1bP4/P7/4P1P1/1PQB1PBP/R4RK1 w - - 2 15',
      lado: 'b',
      intro: 'Anatoly Karpov jugó con negras contra Viktor Korchnoi en el match por el título mundial de 1978, y ganó. Empezamos en la jugada 15 de una Apertura Inglesa y vemos hasta la jugada 41. Mira cómo avanzan los peones de Karpov.',
      pasos: [
        {
          san: 'Bc3 d6',
          di: 'El alfil blanco se pone en c3 y apunta al peón de g7 por la diagonal larga. Karpov mueve el peón de d6: abre el camino de su alfil de c8.',
        },
        {
          san: 'Qd2 b6',
          di: 'La dama se mueve a d2 para ayudar al centro. Las negras defienden el peón de a5 con b6 y dejan al alfil de c5 bien cuidado.',
        },
        {
          san: 'Rfe1 Bd7',
          di: 'La torre blanca va a la columna e, frente a la dama negra. Karpov saca el alfil a d7 y conecta sus dos torres.',
        },
        {
          san: 'e4 Rfe8',
          di: 'El peón de e3 avanza a e4 y gana espacio en el centro. La torre negra va a e8, detrás de su dama, en la columna e.',
        },
        {
          san: 'Kh1 c6',
          di: 'El rey se va a h1, lejos de la diagonal del alfil negro de c5. Karpov ataca el peón de d5 con c6 para abrir el juego.',
        },
        {
          san: 'e5 cxd5',
          di: 'e5 ataca al peón de d6 y abre la diagonal del alfil de g2. El peón negro captura en d5 y se lleva el peón central.',
        },
        {
          san: 'Bxd5 Rad8',
          di: 'El alfil de g2 captura en d5 y queda muy bien en el centro. La torre negra sube a d8 y defiende su peón de d6, atacado por e5.',
        },
        {
          san: 'Qf4 Qf8',
          di: 'La dama blanca va a f4 y apoya al peón de e5. La dama negra baja a f8 para defender a d6 y a f7.',
        },
        {
          san: 'Qf3 dxe5',
          di: 'La dama vuelve a f3 y protege al alfil de d5. Las negras capturan el peón de e5.',
        },
        {
          san: 'Bxe5 Bg4',
          di: 'El alfil blanco recaptura en e5. El alfil negro sale a g4 y ataca a la dama de f3, para obligarla a capturar.',
          hacer: [{ flecha: ['d7', 'g4'] }],
        },
        {
          san: 'Qxg4 Rxd5',
          di: 'La dama blanca captura el alfil de g4. Y la torre negra captura el alfil de d5: así Karpov recupera la pieza y las cosas quedan igualadas. Stockfish ve esta jugada como la mejor.',
          hacer: [{ marcar: ['d5'], tipo: 'x' }],
        },
        {
          san: 'Bc3 Red8',
          di: 'El alfil blanco se retira a c3. Karpov pone sus dos torres juntas en la columna d.',
        },
        {
          san: 'Kg2 Bd4',
          di: 'El rey va a g2. El alfil negro se pone en d4, en el centro, y ataca al alfil de c3.',
        },
        {
          san: 'Rac1 g6',
          di: 'La torre se va a la columna c. Karpov mueve g6, que cierra la columna g a la dama blanca y da aire a su rey.',
        },
        {
          san: 'Qe2 Qd6',
          di: 'La dama blanca se va a e2. La dama negra se pone en d6, en el centro, junto a sus torres.',
        },
        {
          san: 'Bxd4 Rxd4',
          di: 'Se cambian los alfiles. La torre de Karpov queda muy bien en d4 y mira al peón blanco de a4.',
        },
        {
          san: 'Qb5 Rb4',
          di: 'La dama blanca va a b5 y ataca al peón de a5. La torre negra se pone en b4 y ataca a la dama, protegida por el peón de a5.',
          variantes: [
            {
              nombre: 'Mejor: Qc6',
              san: 'Qc6 Qd5+',
              di: 'En lugar de Re8+, Stockfish prefería Qc6 para cambiar damas. Con esa jugada la posición sigue casi igual.',
            },
          ],
        },
        {
          san: 'Re8+ Kg7',
          di: 'La torre blanca da jaque en e8. El rey negro se va a g7, a un lugar seguro. Stockfish ve esta jugada peor que Qc6.',
        },
        {
          san: 'Rxd8 Qxd8',
          di: 'La torre blanca captura la torre de d8 y la dama negra recaptura. Se cambia un par de torres.',
        },
        {
          san: 'Qe2 Qd5+',
          di: 'La dama blanca se va a e2. La dama negra da jaque desde d5, en el centro del tablero.',
        },
        {
          san: 'f3 Rxa4',
          di: 'El peón de f3 tapa el jaque. ¡Karpov gana el peón de a4 con la torre! Ahora tiene dos peones del flanco de dama contra uno.',
          hacer: [{ marcar: ['a4'], tipo: 'x' }],
        },
        {
          san: 'Rc2 Rd4',
          di: 'La torre blanca se va a c2. La torre negra vuelve a d4, otra vez al centro, apoyada por su dama.',
        },
        {
          san: 'Qe3 b5',
          di: 'La dama blanca se pone en e3. Los dos peones de Karpov, el de a y el de b, empiezan a avanzar juntos.',
          hacer: [{ flecha: ['b6', 'b5'] }],
        },
        {
          san: 'h4 h5',
          di: 'El peón de h4 avanza y Karpov contesta h5. Mientras tanto sus peones del flanco de dama no se detienen.',
        },
        {
          san: 'Qe2 a4',
          di: 'La dama blanca se retira a e2. El peón de a avanza a a4: ahora los dos peones están en columnas vecinas y el de b5 protege al de a4.',
        },
        {
          san: 'Qe3 b4',
          di: 'El peón de b avanza a b4 y se queda al lado del peón de a. Las blancas ya no los pueden detener fácilmente.',
          hacer: [{ flecha: ['b5', 'b4'] }],
        },
        {
          san: 'Rf2 Rd3',
          di: 'La torre blanca se va a f2. La torre negra se pone en d3 y ataca a la dama de e3. Las negras tienen una gran ventaja: Stockfish ve ventaja enorme para Karpov. La fuente termina aquí.',
          hacer: [{ flecha: ['d4', 'd3'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c84-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r3r2k/1p3p1p/6p1/p5q1/P1Bbb3/1P6/5PPP/3RRQK1 w - - 0 25',
        objetivo: 'captura', destino: 'd4', solucion: ['d1d4'],
        enunciado: 'Colores cambiados: el alfil rival de d4 está al alcance de tu torre. ¡Cápturalo!',
        explicacion: 'Rxd4 recupera la pieza. Stockfish la ve como la mejor.',
        pistas: { 'no-cumple-objetivo': 'Tu torre de d1 sube por la columna d y captura un alfil.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c84-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '2r5/1p2q1kp/5pp1/pR6/P2Q4/1P4P1/5PKP/8 w - - 0 35',
        objetivo: 'captura', destino: 'a5', solucion: ['b5a5'],
        enunciado: 'Colores cambiados: el peón de a5 no tiene ayuda. ¡Cómelo con la torre de b5!',
        explicacion: 'Rxa5 gana un peón y deja a tus peones del flanco de dama muy fuertes.',
        pistas: { 'no-cumple-objetivo': 'La torre de b5 da un paso al lado y captura un peón.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c84-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '8/1pr3k1/4qpp1/P2R3p/1P1Q3P/6P1/5PK1/8 w - - 1 40',
        objetivo: 'llega', pieza: 'b4', destino: 'b5', solucion: ['b4b5'],
        enunciado: 'Colores cambiados: tus peones de a y b van juntos. ¡Avanza el peón de b!',
        explicacion: 'b5 deja a los dos peones lado a lado. Stockfish la ve como una de las mejores.',
        pistas: { 'no-cumple-objetivo': 'El peón de b4 avanza un paso, a b5.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Korchnoi y Karpov!' },
  ],
};
