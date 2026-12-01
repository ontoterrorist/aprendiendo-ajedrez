// Partida clásica 29: Wilhelm Steinitz – Mijaíl Chigorin, match por el título mundial, La Habana 1892 (encabezado del PGN: "World Championship 04th", 1892.01.07), 1-0 en 28 jugadas.
// Elección documentada: ningún PGN dice cuál es "la más célebre" del match; elegí esta por ser completa y corta (28 jugadas) y por una idea que un niño recuerda:
// Steinitz sacrifica las dos torres (Rxd4 y Rxh7+) y la dama y el alfil persiguen al rey negro hasta el centro del tablero, con mate forzado (Stockfish: mate en 7 tras 24.Rxh7+).
// Fuente de las jugadas: PGN "Chapter 10. Dynamic Middlegame Plans (part II)" del curso de Toufighi (Advanced Tactics & Combinations Manual). Termina en 28.Qxd4+ con resultado 1-0.
// (buscar-partida.mjs lista una sola copia de partidas con las mismas jugadas, así que no sé si el PGN del match también la trae). "La Habana" viene de los encabezados "Havana Wch-m" del mismo match en el PGN de Sukhin.
// Lleva el color del ganador: las blancas (lado 'w'); los ejercicios no necesitan voltearse.
// Comprobados con Stockfish (prof. 20): 23.Rxd4 (+3,7; la recaptura Bxd4+ da solo +0,3), 24.Rxh7+ y 27.Qh4+ son la mejor jugada en su posición.
// Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c29',
  numero: 29,
  titulo: 'Steinitz – Chigorin',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Steinitz – Chigorin',
      texto: 'La Habana, 1892. Dos torres que se sacrifican y un rey perseguido hasta el centro.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c29-linea',
      titulo: 'Las dos torres que se sacrifican',
      cabecera: 'Steinitz – Chigorin · Match por el título mundial, La Habana, 1892',
      lado: 'w',
      final: 'abandono',
      intro: 'En el match por el título mundial de 1892, Wilhelm Steinitz ganó con blancas a Mijaíl Chigorin en 28 jugadas. Fíjate cómo lanza el peón h, sacrifica dos torres y persigue al rey negro por el tablero.',
      pasos: [
        {
          san: 'e4 e5 Nf3 Nc6',
          di: 'Los dos sacan un peón y un caballo al centro. Steinitz juega con blancas.',
        },
        {
          san: 'Bb5 Nf6 d3 d6',
          di: 'El alfil presiona al caballo de c6: es la apertura Ruy López. Las negras sacan el otro caballo y Steinitz juega d3, una jugada tranquila que prepara su centro.',
        },
        {
          san: 'c3 g6 Nbd2 Bg7',
          di: 'c3 prepara el empujón d4. Las negras ponen el alfil en g7, con el peón de g6 delante, para mirar la diagonal larga. El caballo de b1 sale a d2.',
        },
        {
          san: 'Nf1 O-O Ba4 Nd7',
          di: 'El caballo sigue hacia f1 y las negras enrocan. El alfil se retira a a4 y el caballo negro va a d7, para ir a c5.',
        },
        {
          san: 'Ne3 Nc5 Bc2 Ne6',
          di: 'El caballo llega a e3. El caballo negro salta a c5 y ataca el alfil de a4, que se retira a c2. Después el caballo negro se coloca en e6.',
        },
        {
          san: 'h4 Ne7 h5 d5',
          di: '¡El peón de h se lanza! Con h4 y h5 Steinitz ataca al rey negro enrocado. Las negras responden en el centro con d5.',
          hacer: [{ flecha: ['h2', 'h5'] }],
        },
        {
          san: 'hxg6 fxg6 exd5 Nxd5',
          di: 'hxg6 abre la columna h para la torre blanca. Las negras recuperan con el peón de f. Steinitz captura en d5 y el caballo negro recupera.',
        },
        {
          san: 'Nxd5 Qxd5 Bb3 Qc6',
          di: 'Se cambian los caballos. Bb3 ataca la dama negra por la diagonal y la dama se va a c6.',
        },
        {
          san: 'Qe2 Bd7 Be3 Kh8',
          di: 'Steinitz desarrolla la dama a e2 y el alfil a e3. Las negras sacan el alfil de c8 y llevan el rey a h8, justo en la columna h, donde ya no hay peones blancos.',
          hacer: [{ marcar: ['h8'], tipo: 'objetivo' }],
        },
        {
          san: 'O-O-O Rae8 Qf1 a5',
          di: 'Steinitz enroca largo: sus torres quedan en d1 y en h1, sobre la columna h. La dama pasa a f1, desde donde podrá llegar a la columna h. Las negras juegan a5.',
          hacer: [{ flecha: ['h1', 'h7'] }],
        },
        {
          san: 'd4 exd4',
          di: 'd4 es el golpe en el centro: abre la partida cuando las piezas blancas ya están listas. Las negras toman el peón.',
        },
        {
          san: 'Nxd4 Bxd4',
          di: 'Nxd4 ataca a la vez la dama de c6 y el caballo de e6. Las negras toman el caballo con el alfil.',
          variantes: [
            {
              nombre: 'Recapturar con el alfil',
              san: 'Bxd4+ Nxd4 Rxd4 Re7',
              di: 'Si Steinitz recaptura con el alfil, se cambian las piezas y el ataque se apaga: la partida queda casi igualada.',
            },
          ],
        },
        {
          san: 'Rxd4',
          di: '¡Rxd4! Steinitz ofrece una torre. Si el caballo de e6 la toma, se aleja de su rey y llega un ataque imparable.',
          hacer: [{ marcar: ['d4'], tipo: 'sol' }],
        },
        {
          san: 'Nxd4 Rxh7+ Kxh7 Qh1+ Kg7',
          di: 'El caballo toma la torre. ¡Entonces Rxh7+! La otra torre también se sacrifica: el rey la toma y la dama entra con jaque a h1. El rey escapa a g7.',
          hacer: [{ flecha: ['h1', 'h7'] }],
        },
        {
          san: 'Bh6+ Kf6 Qh4+ Ke5',
          di: 'El alfil da jaque desde h6 y la dama desde h4. Los dos jaques empujan al rey negro hasta e5, en medio del tablero y sin ayuda.',
          hacer: [{ marcar: ['e5'], tipo: 'objetivo' }],
        },
        {
          san: 'Qxd4+',
          di: 'La dama se come el caballo con jaque. El rey negro no tiene defensa: el mate llega en la jugada siguiente. El PGN termina aquí con 1-0: ganó Steinitz.',
          hacer: [{ flecha: ['h4', 'd4'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c29-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '4rr1k/1ppb3p/2q1n1p1/p7/3b4/1BP1B3/PP3PP1/2KR1Q1R w - - 0 23',
        objetivo: 'llega', pieza: 'd1', destino: 'd4', solucion: ['d1d4'],
        enunciado: 'Eres Steinitz. Captura el alfil de d4 con tu torre, aunque el caballo la tome. ¡Es un sacrificio!',
        explicacion: 'Rxd4: si el caballo la toma, se aleja del rey y Rxh7+ da un ataque imparable.',
        pistas: { 'no-cumple-objetivo': 'La torre de d1 sube por la columna y captura el alfil de d4.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c29-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '4rr1k/1ppb3p/2q3p1/p7/3n4/1BP1B3/PP3PP1/2K2Q1R w - - 0 24',
        objetivo: 'llega', pieza: 'h1', destino: 'h7', solucion: ['h1h7'],
        enunciado: 'Eres Steinitz. El rey negro está en h8. Sacrifica tu torre de h1 en h7 para abrir la entrada a tu dama.',
        explicacion: 'Rxh7+: el rey toma la torre y Qh1+ entra con jaque. Hay un mate forzado.',
        pistas: { 'no-cumple-objetivo': 'La torre de h1 sube por la columna h y captura el peón de h7.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c29-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '4rr2/1ppb4/2q2kpB/p7/3n4/1BP5/PP3PP1/2K4Q w - - 4 27',
        objetivo: 'llega', pieza: 'h1', destino: 'h4', solucion: ['h1h4'],
        enunciado: 'Eres Steinitz. El rey negro está en f6. Da jaque con la dama y llévalo al centro del tablero.',
        explicacion: 'Qh4+: el rey va a e5 y Qxd4+ lleva al mate.',
        pistas: { 'no-cumple-objetivo': 'La dama de h1 sube por la columna h hasta h4 y da jaque.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Steinitz y Chigorin!' },
  ],
};
