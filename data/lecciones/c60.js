// Partida clásica 60: David Bronstein – Paul Keres, Torneo de Candidatos, Budapest 1950 (encabezado del PGN: "Candidates Tournament, Budapest", fecha 1950.??.??, sin ronda), 1-0 en 33 jugadas.
// Elección documentada: es la partida pedida y la que aparece completa en la carpeta de Eric (65 plies). Las otras copias de la carpeta (Bronstein – Keres, Budapest 1950) son fragmentos de 7 y 9 plies
// con la posición final como ejercicio: terminan con el mismo golpe (Qh6, Qxb1+, Kh2, Rg8, Qxh7+, Kxh7, Rh4#), lo que confirma que la partida de 65 plies es la "famosa".
// (Keres – Bronstein, 1950, de la ronda 9, es otra partida: tablas.) Tiene una idea clara para niños: el peón avanza a f6, la dama llega a g5 y h6, y la torre da el golpe final en h4.
// Fuente de las jugadas: "Chess Secrets - The Giants of Power Play [Everyman 2009] - McDonald Neil.pgn", buscada con tools/buscar-partida.mjs (65 plies; la última jugada es 33.Qh6).
// El PGN termina en 33.Qh6 con resultado 1-0 (las negras se rinden): esa es la última jugada de la línea. La variante final (Qxb1+ Kh2 Rg8 Qxh7+ Kxh7 Rh4#) la comprobé con Stockfish: mate en 4 desde 33.Qh6.
// Valoraciones con Stockfish (tools/evaluar.mjs): 29...b3 es el error decisivo (29...Rfb8 era mucho mejor); desde 31.bxc4 las blancas ganan.
// Lleva el color del ganador: las blancas (lado 'w'), así que los ejercicios no necesitan voltear el tablero. Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c60',
  numero: 60,
  titulo: 'Bronstein – Keres',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Bronstein – Keres',
      texto: 'Budapest, 1950. Un peón en f6 y una dama en h6 preparan un mate de película.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c60-linea',
      titulo: 'El peón en f6',
      cabecera: 'Bronstein – Keres · Torneo de Candidatos, Budapest, 1950',
      lado: 'w',
      final: 'abandono',
      intro: 'En el Torneo de Candidatos de Budapest, 1950, David Bronstein jugó con blancas contra Paul Keres y ganó en 33 jugadas. Las blancas ofrecen un peón al principio, pero luego sus peones y piezas se lanzan contra el rey.',
      pasos: [
        {
          san: 'e4 e5 Nf3 Nc6',
          di: 'Peones al centro y caballos que se defienden y se atacan. Los dos empiezan con las jugadas más clásicas.',
        },
        {
          san: 'Bb5 a6 Ba4 Nf6',
          di: 'Es la Apertura Española o Ruy López: el alfil presiona al caballo de c6. Keres le pregunta con a6, el alfil se retira a a4 y las negras sacan el otro caballo.',
        },
        {
          san: 'O-O Be7 Re1 b5',
          di: 'Bronstein enroca y pone la torre en e1 para apoyar el peón de e4. Keres desarrolla el alfil a e7 y con b5 ataca al alfil blanco.',
        },
        {
          san: 'Bb3 O-O d4 d6',
          di: 'El alfil se retira a b3 y Bronstein ataca el centro con d4. Keres enroca y protege su peón de e5 con d6.',
        },
        {
          san: 'c3 Bg4',
          di: 'c3 prepara un centro grande. Keres presiona el caballo de f3 con Bg4.',
        },
        {
          san: 'h3 Bxf3',
          di: 'h3 le pregunta al alfil qué piensa hacer. Keres lo cambia por el caballo.',
        },
        {
          san: 'Qxf3 exd4',
          di: 'La dama recupera y se centraliza. Keres captura el peón de d4 y abre el centro.',
        },
        {
          san: 'Qd1 dxc3',
          di: 'La dama regresa a d1 y las negras capturan otro peón, ahora el de c3. Bronstein ofrece un peón para tener sus piezas bien desarrolladas.',
        },
        {
          san: 'Nxc3 Na5',
          di: 'El caballo recupera el peón: las blancas dieron un peón, pero a cambio tienen todas sus piezas en juego. Keres manda el caballo a a5 para cambiar el alfil blanco.',
        },
        {
          san: 'Bc2 Re8',
          di: 'El alfil se retira a c2 y sigue vigilando la diagonal hacia el rey. Keres pone la torre en e8 frente al peón de e4.',
        },
        {
          san: 'f4 b4',
          di: 'f4 avanza un peón contra el rey negro, desde el lado del rey blanco. Keres contesta con b4 y ataca el caballo de c3.',
        },
        {
          san: 'Nd5 Nxd5',
          di: 'El caballo salta a d5: es una casilla muy fuerte. Keres lo cambia por el caballo de f6.',
        },
        {
          san: 'Qxd5 c6',
          di: 'La dama recupera y se centraliza. Keres le dice a la dama con c6 que debe moverse.',
        },
        {
          san: 'Qd3 g6',
          di: 'La dama se retira a d3 y apunta a h7. Keres tapa esa diagonal con g6: así protege a su rey.',
          hacer: [{ flecha: ['d3', 'h7'] }],
        },
        {
          san: 'Kh1 Bf8',
          di: 'El rey blanco se pone a salvo en h1. Keres lleva el alfil a f8, desde donde podrá ir a g7.',
        },
        {
          san: 'Rf1 Bg7',
          di: 'La torre sale de e1 para apoyar el avance de f4 a f5. El alfil negro se instala en g7, detrás del peón de g6.',
        },
        {
          san: 'Bd2 c5',
          di: 'El alfil de c1 sale a d2, y Keres avanza c5 para ganar espacio y proteger su peón de b4.',
        },
        {
          san: 'Ba4 Rf8',
          di: 'Ba4 ataca la torre de e8, que se va a f8. Las blancas tienen cada vez más espacio por el lado del rey.',
        },
        {
          san: 'Rab1 Qb6',
          di: 'La torre de a1 pasa a b1, detrás del peón de b2. Keres pone la dama en b6 para proteger su peón de b4.',
        },
        {
          san: 'f5 Bd4',
          di: '¡f5! El peón avanza y abre líneas contra el rey negro. Keres lleva el alfil a d4, y ataca el peón de b2.',
          hacer: [{ flecha: ['f4', 'f5'] }],
        },
        {
          san: 'Qg3 Nc4',
          di: 'La dama blanca se coloca en g3 y apunta al lado del rey negro. Keres lleva el caballo a c4, que ataca el alfil de d2 y el peón de b2.',
        },
        {
          san: 'Bh6 Bg7 Bxg7 Kxg7',
          di: 'El alfil blanco sale a h6 y ataca la torre de f8. Keres cambia alfiles en g7 y recaptura con el rey: ahora su rey tiene menos protección y está a la vista de la dama blanca.',
          hacer: [{ flecha: ['d2', 'h6'] }],
        },
        {
          san: 'f6+ Kh8',
          di: '¡f6+! El peón da jaque y se instala junto al rey negro: vigila las casillas g7 y e7. El rey huye a h8, pero ya está arrinconado.',
          hacer: [{ flecha: ['f5', 'f6'] }, { marcar: ['g7'], tipo: 'zona' }],
        },
        {
          san: 'Qg5',
          di: 'La dama sube a g5, apoyada por el peón de f6. Ahora amenaza ir a h6 y dar mate en g7. El rey negro no tiene dónde esconderse.',
          hacer: [{ flecha: ['g3', 'g5'] }],
          variantes: [
            {
              nombre: 'Mejor era ...Rfb8',
              san: 'Rfb8 e5',
              di: 'Con Rfb8 las negras no regalan material y siguen defendiéndose. Las blancas seguirían un poco mejor, pero nada estaría decidido.',
            },
          ],
        },
        {
          san: 'b3 axb3',
          di: 'Keres juega b3 buscando complicar, pero es un error que abre su propia posición. Las blancas capturan.',
        },
        {
          san: 'Qb4 bxc4',
          di: 'La dama negra ataca el alfil de a4, pero las blancas se llevan el caballo de c4 con el peón. Las negras perdieron un caballo.',
        },
        {
          san: 'Qxa4 Rf4',
          di: 'La dama negra captura el alfil, pero queda lejos de su rey. ¡Rf4! La torre se une al ataque: amenaza Rh4, y con f6 y la dama de g5 las negras casi no tienen defensa.',
          hacer: [{ flecha: ['f1', 'f4'] }],
        },
        {
          san: 'Qc2 Qh6',
          di: '¡Qh6! Amenaza Qg7 mate, protegida por el peón de f6. Keres no tiene defensa buena y se rinde. Mira la variante: así termina la partida si siguiera.',
          hacer: [{ flecha: ['g5', 'h6'] }, { marcar: ['g7'], tipo: 'objetivo' }],
          variantes: [
            {
              nombre: 'El mate final',
              san: 'Qxb1+ Kh2 Rg8 Qxh7+ Kxh7 Rh4#',
              di: 'Aun así, Qxb1+ no salva: Kh2 evita el jaque, Rg8 para frenar Qg7, y ¡Qxh7+! sacrifica la dama para que Rh4 dé mate.',
            },
          ],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c60-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r4r2/5pkp/pq1p2p1/2p2P2/Bpn1P3/6QP/PP4P1/1R3R1K w - - 0 28',
        objetivo: 'llega', pieza: 'f5', destino: 'f6', solucion: ['f5f6'],
        enunciado: 'Tu peón de f5 puede avanzar dando jaque al rey. ¡Hazlo, y deja al rey sin casillas!',
        explicacion: 'f6+ da jaque y tapa las casillas g7 y e7: el rey negro queda arrinconado.',
        pistas: { 'no-cumple-objetivo': 'El peón de f5 da un paso adelante, a f6.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c60-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r4r1k/5p1p/p2p1Pp1/2p3Q1/2P1PR2/7P/1Pq3P1/1R5K w - - 2 33',
        objetivo: 'llega', pieza: 'g5', destino: 'h6', solucion: ['g5h6'],
        enunciado: 'Busca la casilla desde donde tu dama amenaza Qg7 mate (el peón de f6 la protegería).',
        explicacion: 'Qh6! amenaza Qg7#, y si las negras bloquean, el sacrificio en h7 termina con Rh4#.',
        pistas: { 'no-cumple-objetivo': 'La dama de g5 sube a h6. Desde allí amenaza Qg7 mate.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c60-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r5r1/5p1k/p2p1Pp1/2p5/2P1PR2/7P/1P4PK/1q6 w - - 0 36',
        objetivo: 'mate1', solucion: ['f4h4'],
        enunciado: 'Las blancas sacrificaron la dama. El rey negro está en h7. Da mate con una torre.',
        explicacion: 'Rh4#: el rey no puede escapar: g7 lo guarda el peón de f6, y g8 y g6 están ocupadas.',
        pistas: { 'no-cumple-objetivo': 'La torre de f4 se mueve por la cuarta fila hasta h4: ¡mate!' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Bronstein y Keres!' },
  ],
};
