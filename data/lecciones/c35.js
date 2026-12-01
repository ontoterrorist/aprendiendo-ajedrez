// Partida clásica 35: José Raúl Capablanca – Frank Marshall, match, Nueva York, 1909 (cabeceras de los PGN: "Match" 1909 y "New York" 1909.??.??), 1-0 en 38 jugadas.
// Elección documentada: partida famosa de Capablanca con un ataque directo en la columna h y un sacrificio de torre (31.Rxh6) que acaba ganando mucho material.
// Fuente de las jugadas: PGN "Capablanca Jose Raul (CUB) - Marshall Frank J (USA)" (Match 1909, curso Grandmaster Secrets, 75 plies, tarea 3), que coincide en las jugadas 31-38 con el fragmento
// "Capablanca, Jose - Marshall, Frank, New York 1909" de Sukhin (1000 Most Famous Chess Combinations). El PGN de "Lasker's Manual of Chess" (cabecera "?", 1909) trae 33.Qg7+ Ke8 y 37...Ke8
// donde las otras dos fuentes traen 33.Qh7+ Ke8 y 37...Kc8; elegí la versión de dos fuentes sobre tres (Qh7+ y Kc8). El PGN termina en 38.Rxa7, resultado 1-0 del encabezado.
// Comprobado con Stockfish: 11.g4 (+0.6), 13.h3 (+1.5, claramente la mejor) y 28.gxf5 (+6.0) son las mejores; 31.Rxh6 es ganadora (+7.3) aunque 31.Bxh6 (+8.2) era aún más fuerte.
// Hay otras partidas Capablanca–Marshall de 1909 en el índice (Marshall ganó con blancas una; la partida 23 la ganó Capablanca con negras): no son esta.
// Lleva el color del ganador: las blancas (lado 'w'). Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c35',
  numero: 35,
  titulo: 'Capablanca – Marshall',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Capablanca – Marshall',
      texto: 'Nueva York, 1909. La columna h se abre, las torres se doblan y una de ellas se sacrifica en h6.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c35-linea',
      titulo: 'Las torres en la columna h',
      cabecera: 'Capablanca – Marshall · Match, Nueva York, 1909',
      lado: 'w',
      final: 'abandono',
      intro: 'En el match de 1909, el cubano José Raúl Capablanca ganó con blancas al estadounidense Frank Marshall en 38 jugadas. Las blancas abren la columna h, ponen allí las dos torres y rematan con un sacrificio.',
      pasos: [
        {
          san: 'e4 e5 Nf3 Nc6',
          di: 'Capablanca abre con el peón de rey y saca el caballo. Marshall copia con e5 y Nc6: las dos partes quieren desarrollar sus piezas.',
        },
        {
          san: 'Bb5 d6 c3 Bg4',
          di: 'El alfil blanco sale a b5. Marshall protege su peón de e5 con d6 y saca el alfil a g4. Capablanca juega c3 para preparar el centro con d4.',
        },
        {
          san: 'd3 Be7 Nbd2 Nf6',
          di: 'Capablanca prefiere d3, una jugada más tranquila. Las dos partes sacan sus caballos y se preparan para enrocar.',
        },
        {
          san: 'O-O O-O Re1 h6',
          di: 'Los dos reyes enrocan a un lugar seguro. Capablanca pone una torre en e1; Marshall juega h6.',
        },
        {
          san: 'Nf1 Nh7 Ne3 Bh5',
          di: 'El caballo de d2 va a f1 y después a e3: viaja hacia f5. El caballo negro va a h7 y el alfil a h5.',
          hacer: [{ flecha: ['e3', 'f5'] }],
        },
        {
          san: 'g4 Bg6 Nf5 h5',
          di: 'g4 ataca al alfil, que se va a g6. El caballo salta a f5, un puesto fuerte desde el que ataca al alfil de e7. Marshall ataca al peón de g4 con h5.',
          hacer: [{ marcar: ['f5'], tipo: 'sol' }],
        },
        {
          san: 'h3 hxg4 hxg4 Bg5',
          di: 'h3 y los cambios en g4 abren la columna h: queda libre para las torres. El alfil negro va a g5 para cambiarse por el caballo.',
          hacer: [{ marcar: ['h1', 'h8'], tipo: 'zona' }],
        },
        {
          san: 'Nxg5 Nxg5 Kg2 d5',
          di: 'Cambio de caballo por alfil. El rey blanco se va a g2, y deja libre la casilla h1 para la torre. Las negras lanzan el peón a d5 para pelear por el centro.',
        },
        {
          san: 'Qe2 Re8 Rh1 Re6',
          di: 'La dama sale a e2 y la torre blanca llega a h1: apunta a toda la columna h. Marshall lleva su torre a e6.',
          hacer: [{ flecha: ['h1', 'h8'] }],
        },
        {
          san: 'Qe3 f6 Ba4 Ne7',
          di: 'La dama blanca ataca al caballo de g5 y Marshall lo protege con f6. Capablanca lleva el alfil a a4, y las negras mueven el caballo a e7.',
        },
        {
          san: 'Bb3 c6 Qg3 a5',
          di: 'El alfil se acomoda en b3. La dama blanca va a g3 y mira hacia el rey negro por la columna g.',
        },
        {
          san: 'a4 Nf7 Be3 b6',
          di: 'Los dos hacen movimientos de peones en el lado de la dama. El alfil blanco sale a e3 y se une al ataque.',
        },
        {
          san: 'Rh4 Kf8 Rah1 Ng8',
          di: 'Las dos torres blancas se doblan en la columna h: una en h4 y otra en h1. Marshall juega Kf8 y lleva el caballo a g8.',
          hacer: [{ marcar: ['h4', 'h1'], tipo: 'sol' }],
        },
        {
          san: 'Qf3 Bxf5 gxf5 Rd6',
          di: 'Marshall toma el caballo de f5 con el alfil y el peón blanco recaptura. Ahora las blancas tienen una columna g abierta y el peón de f5 limita a las negras.',
        },
        {
          san: 'Qh5 Ra7 Qg6 Nfh6',
          di: 'La dama blanca sube a h5 y luego a g6, que está dentro del campo negro. Marshall pone la torre en a7 y el caballo en h6.',
          hacer: [{ flecha: ['g6', 'g7'] }],
        },
        {
          san: 'Rxh6 gxh6 Bxh6+ Ke7',
          di: '¡El sacrificio! La torre toma el caballo de h6. Si el peón recaptura, el alfil se come el peón con jaque y el rey negro queda al descubierto. Stockfish ve ganadora esta jugada.',
          hacer: [{ marcar: ['h6'], tipo: 'x' }],
        },
        {
          san: 'Qh7+ Ke8 Qxg8+ Kd7',
          di: 'La dama da jaque desde h7 y luego captura el caballo de g8 con jaque. El rey negro se va a d7 y queda en medio del tablero.',
        },
        {
          san: 'Qh7+ Qe7 Bf8 Qxh7',
          di: 'Otro jaque de la dama. Marshall bloquea con la dama en e7, pero el alfil va a f8 y la ataca: tiene que cambiarla.',
          hacer: [{ flecha: ['f8', 'e7'] }],
        },
        {
          san: 'Rxh7+ Kc8 Rxa7',
          di: 'La torre blanca recaptura con jaque, y después se come la torre de a7. Las blancas tienen mucho más material y la partida está decidida: gana Capablanca.',
          hacer: [{ flecha: ['h7', 'a7'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c35-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r2q1rk1/ppp1bppn/2np2b1/1B2pN1p/4P1P1/2PP1N2/PP3P1P/R1BQR1K1 w - - 0 13',
        objetivo: 'llega', pieza: 'h2', destino: 'h3', solucion: ['h2h3'],
        enunciado: 'Eres Capablanca. Prepara abrir la columna h para tus torres con un movimiento de peón.',
        explicacion: 'h3: si las negras toman en g4, tu peón recaptura y la columna h queda abierta. Stockfish la elige.',
        pistas: { 'no-cumple-objetivo': 'Mueve el peón de h2 una casilla hacia delante.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c35-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r2q1kn1/5np1/1pp1rp2/p2ppb2/P3P1PR/1BPPBQ2/1P3PK1/7R w - - 0 28',
        objetivo: 'llega', pieza: 'g4', destino: 'f5', solucion: ['g4f5'],
        enunciado: 'Eres Capablanca. El alfil negro acaba de capturar tu caballo en f5. ¡Recaptura con un peón!',
        explicacion: 'gxf5: el peón recaptura. Stockfish dice que es mucho mejor que las otras recapturas.',
        pistas: { 'no-cumple-objetivo': 'Tu peón de g4 captura en diagonal, hacia f5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c35-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '3q1kn1/r5p1/1ppr1pQn/p2ppP2/P3P2R/1BPPB3/1P3PK1/7R w - - 5 31',
        objetivo: 'llega', pieza: 'h4', destino: 'h6', solucion: ['h4h6'],
        enunciado: 'Eres Capablanca. Tienes dos torres en la columna h. ¡Sacrifica una en h6!',
        explicacion: 'Rxh6: la torre toma el caballo. Si el peón recaptura, el alfil ataca con jaque y gana.',
        pistas: { 'no-cumple-objetivo': 'Tu torre de h4 sube por la columna h hasta el caballo de h6.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces el ataque de Capablanca contra Marshall!' },
  ],
};
