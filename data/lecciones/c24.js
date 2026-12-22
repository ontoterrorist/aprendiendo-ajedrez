// Partida clásica 24: Morphy – Harrwitz, París 1858, 1-0 en 35 jugadas. Defensa sólida de las negras y final con sacrificio de torre y jaques de caballo.
// Elección documentada: de las partidas de Morphy contra Harrwitz en 1858 es la del famoso sacrificio de torre 31.Rxh7+ (aparece como combinación
// célebre en "The Best Chess Moves of All Time", en Sukhin "1000 Most Famous Chess Combinations" y en "Magical Morphy"). Se ve entera (35 jugadas).
// Fuente de las jugadas: Chessable PGN de Eric, "The Best Chess Moves of All Time.pgn": "References - 1-0 Paul Morphy vs. Daniel Harrwitz, Paris, 1858" (69 plies).
// DUDA de cabecera: ese PGN no trae ronda ni fecha exacta; Sukhin la marca "Paris m1" (solo el final, mismas jugadas). Por eso la lección dice "París, 1858"
// y no da el número de partida del match. Las otras partidas Morphy–Harrwitz de la colección son distintas (0-1, tablas o 1-0 largas de 95 y 117 plies).
// La partida termina en 35.Nxd6 (resultado 1-0: Harrwitz se rinde). Lleva el color del ganador: las blancas (lado 'w'). Ejercicios sin voltear.
// Comprobado con Stockfish (prof. 20): 31.Rxh7+ gana (+9.6; las demás, +1.8), 32.Qh5+ es la única que gana (las otras, -4.5), 33.Nxe7+ empata con Nh6+ como mejor;
// 30...Rd7 era mejor que 30...Rxc5; 16...Re8 era mejor que 16...Rg7.
// Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c24',
  numero: 24,
  titulo: 'Morphy – Harrwitz',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Morphy – Harrwitz',
      texto: 'París, 1858. Una defensa sólida, un sacrificio de torre y un caballo que da jaque tras jaque.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c24-linea',
      titulo: 'El sacrificio de torre en h7',
      cabecera: 'Morphy – Harrwitz · París, 1858',
      lado: 'w',
      final: 'abandono',
      intro: 'En 1858, en París, Paul Morphy jugó contra Daniel Harrwitz. Vemos la partida entera: 35 jugadas. Morphy va ganando espacio poco a poco y al final sacrifica una torre para llegar al rey.',
      pasos: [
        {
          san: 'e4 e5 Nf3 d6',
          di: 'Morphy abre con e4 y Harrwitz responde e5. El caballo blanco ataca e5 y Harrwitz lo protege con d6: una defensa muy sólida, aunque algo encogida.',
        },
        {
          san: 'd4 exd4 Qxd4 Nc6',
          di: 'Morphy abre el centro con d4 y, tras los cambios, su dama queda en el medio del tablero. Harrwitz la ataca con el caballo.',
        },
        {
          san: 'Bb5 Bd7 Bxc6 Bxc6',
          di: 'El alfil presiona al caballo y Harrwitz lo protege con el alfil de d7. Morphy cambia su alfil por el caballo y Harrwitz recupera con el alfil.',
        },
        {
          san: 'Bg5 f6',
          di: 'El otro alfil blanco sale a g5 y ataca la dama de d8. Harrwitz lo echa con f6, pero ese peón debilita la diagonal de su rey.',
        },
        {
          san: 'Bh4 Nh6',
          di: 'El alfil se retira a h4 sin perder la diagonal. Harrwitz saca su caballo a h6.',
        },
        {
          san: 'Nc3 Qd7 O-O Be7',
          di: 'Las dos partes terminan de sacar las piezas: Morphy desarrolla el caballo y enroca; Harrwitz saca la dama y el alfil.',
        },
        {
          san: 'Rad1 O-O',
          di: 'Morphy pone una torre en la columna d, donde está su dama. Harrwitz enroca para poner el rey a salvo.',
        },
        {
          san: 'Qc4+ Rf7',
          di: 'La dama blanca da jaque por la diagonal. Harrwitz tapa con la torre en f7, que queda clavada: no se puede mover sin dejar el rey en jaque.',
          hacer: [{ flecha: ['c4', 'g8'] }],
        },
        {
          san: 'Nd4 Ng4',
          di: 'El caballo blanco salta a d4 y mira a c6 y f5. Harrwitz mueve su caballo a g4, que amenaza el peón de f2.',
        },
        {
          san: 'h3 Ne5',
          di: 'h3 echa al caballo de g4. Harrwitz lo lleva a e5, que ataca la dama blanca de c4.',
        },
        {
          san: 'Qe2 g5',
          di: 'La dama se retira a e2. Harrwitz empuja g5 y ataca el alfil de h4.',
        },
        {
          san: 'Bg3 Rg7',
          di: 'El alfil se salva en g3. Harrwitz mueve la torre a g7, pero Stockfish prefería Re8: con la torre en g7 las blancas ganan un tiempo.',
        },
        {
          san: 'Nf5 Rg6',
          di: '¡Nf5! El caballo ataca la torre de g7 y el alfil de e7 a la vez. La torre negra se va a g6.',
          hacer: [{ flecha: ['f5', 'g7'] }, { flecha: ['f5', 'e7'] }],
        },
        {
          san: 'f4 gxf4',
          di: 'Morphy empuja f4 para echar al caballo de e5 y abrir la columna f. Harrwitz toma el peón.',
        },
        {
          san: 'Rxf4 Kh8',
          di: 'La torre toma en f4. Harrwitz esconde el rey en h8.',
        },
        {
          san: 'Rh4 Bf8',
          di: 'La torre blanca va a h4 y apunta al peón de h7, justo al lado del rey. Harrwitz retira el alfil a f8 para proteger h6 y g7.',
          hacer: [{ flecha: ['h4', 'h7'] }],
        },
        {
          san: 'Bxe5 fxe5',
          di: 'Morphy cambia su alfil por el caballo de e5, que molestaba mucho. Harrwitz recupera con el peón.',
        },
        {
          san: 'Rf1 Qe6',
          di: 'La otra torre blanca llega a f1. Harrwitz pone la dama en e6, en el centro, para defenderse.',
        },
        {
          san: 'Nb5 Qg8',
          di: 'El caballo salta a b5 y mira a c7 y d6. Harrwitz mueve la dama a g8.',
        },
        {
          san: 'Rf2 a6',
          di: 'La torre se protege en f2. Harrwitz echa al caballo con a6.',
        },
        {
          san: 'Nxc7 Rc8',
          di: 'El caballo se come el peón de c7 y ataca la torre de a8. Harrwitz la lleva a c8, atacando el caballo.',
        },
        {
          san: 'Nd5 Bxd5',
          di: 'El caballo salta a d5, protegido por el peón. Harrwitz cambia su alfil por el caballo.',
        },
        {
          san: 'exd5 Rc7',
          di: 'El peón recupera en d5. Harrwitz pone la torre en c7 para vigilar la columna c.',
        },
        {
          san: 'c4 Be7',
          di: 'Morphy avanza el peón de c: gana espacio. Harrwitz pone el alfil en e7.',
        },
        {
          san: 'Rh5 Qe8',
          di: 'La torre blanca sube a h5 y apunta otra vez a h7. Harrwitz ataca la torre con la dama, pero está protegida por la dama blanca.',
          hacer: [{ flecha: ['e8', 'h5'] }],
        },
        {
          san: 'c5',
          di: 'c5 ataca el peón de d6. Las negras pueden defenderse con Rd7; pero si toman con la torre, ¡llega Rxh7+ y el ataque es decisivo!',
          hacer: [{ flecha: ['c5', 'd6'] }, { marcar: ['h7'], tipo: 'zona' }],
          variantes: [
            {
              nombre: 'Mejor defensa: Rd7',
              san: 'Rd7 Kh1 Bf8 Nxd6',
              di: 'Con Rd7 las negras se defendían mejor, según Stockfish, aunque las blancas seguían mejor. Harrwitz tomó el peón con la torre y cayó en el golpe.',
            },
          ],
        },
        {
          san: 'Rxc5 Rxh7+',
          di: 'Harrwitz toma el peón de c5. ¡Y Morphy sacrifica la torre: Rxh7+! Es la jugada que gana, según Stockfish.',
          hacer: [{ flecha: ['h5', 'h7'] }],
        },
        {
          san: 'Kxh7 Qh5+',
          di: 'El rey toma la torre. Ahora Qh5+: ¡es la única jugada que gana! El rey negro queda atrapado entre las piezas blancas.',
          hacer: [{ flecha: ['e2', 'h5'] }],
        },
        {
          san: 'Kg8 Nxe7+ Kg7 Nf5+ Kg8 Nxd6',
          di: 'El caballo da un jaque tras otro: Nxe7+, Nf5+ y, por fin, Nxd6, que ataca la dama de e8. Las negras no pueden defenderse y Harrwitz se rinde.',
          hacer: [{ flecha: ['d6', 'e8'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c24-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '4q2k/1p2b2p/p2p2r1/2rPpN1R/8/7P/PP2QRP1/6K1 w - - 0 31',
        objetivo: 'llega', pieza: 'h5', destino: 'h7', solucion: ['h5h7'],
        enunciado: 'El peón de h7 está solo junto al rey. ¡Sacrifica la torre en h7 con jaque!',
        explicacion: 'Rxh7+ abre el rey: después de Kxh7, Qh5+ ataca sin descanso.',
        pistas: { 'no-cumple-objetivo': 'La torre de h5 baja por la columna h hasta h7.', 'pieza-no-corresponde': 'Usa la torre de h5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c24-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '4q3/1p2b2k/p2p2r1/2rPpN2/8/7P/PP2QRP1/6K1 w - - 0 32',
        objetivo: 'llega', pieza: 'e2', destino: 'h5', solucion: ['e2h5'],
        enunciado: 'El rey negro se comió tu torre y quedó en h7. ¡Dale jaque con la dama!',
        explicacion: 'Qh5+ es la única jugada que gana: con cualquier otra, las blancas quedan peor.',
        pistas: { 'no-cumple-objetivo': 'La dama de e2 sube por la diagonal hasta h5.', 'pieza-no-corresponde': 'Usa la dama de e2.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c24-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '4q1k1/1p2b3/p2p2r1/2rPpN1Q/8/7P/PP3RP1/6K1 w - - 2 33',
        objetivo: 'llega', pieza: 'f5', destino: 'e7', solucion: ['f5e7'],
        enunciado: 'Tu caballo puede comerse el alfil de e7 y dar jaque al rey. ¿Lo ves?',
        explicacion: 'Nxe7+ da jaque, y si la dama toma, Qxg6+ gana material.',
        pistas: { 'no-cumple-objetivo': 'El caballo de f5 toma el alfil de e7 con jaque.', 'pieza-no-corresponde': 'Usa el caballo de f5.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Morphy y Harrwitz!' },
  ],
};
