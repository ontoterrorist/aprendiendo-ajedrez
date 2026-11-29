// Partida clásica 12: Alekhine – Nimzowitsch, Bled 1931 (1-0, 19 jugadas). Defensa Francesa, variante Winawer con 4.Ne2.
// Fuente de las jugadas: "Aaron Nimzowitsch - GameBase.pgn" (The Great Database; cabecera: Bled 1931, 1-0), buscada con tools/buscar-partida.mjs.
// Elección: existe una partida Alekhine – Nimzowitsch en Bled 1931 (la misma base trae otra, Nimzowitsch – Alekhine, que ganó Alekhine con negras);
// es corta, completa y muy clara para niños (rey en el centro y piezas sin desarrollar), así que se prefiere a la de San Remo 1930 (30+ jugadas).
// El golpe final 18.Rd8+ se comprobó con un motor (Stockfish): es la mejor jugada. No está en el explorador de maestros de Lichess.
// Las explicaciones son de Pipo (originales, CC BY 4.0).

export default {
  id: 'c12',
  numero: 12,
  titulo: 'Alekhine – Nimzowitsch',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Alekhine – Nimzowitsch',
      texto: 'Bled, 1931. Una partida corta: el rey negro se queda en el centro y paga caro.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c12-linea',
      titulo: 'Un rey en el centro',
      cabecera: 'Alekhine – Nimzowitsch · Bled, 1931',
      lado: 'w',
      final: 'abandono',
      intro: 'Alekhine, campeón del mundo, lleva las blancas. La partida dura solo 19 jugadas y acaba con las negras rindiéndose tras un golpe de torre. Fíjate en el rey negro: nunca llega a esconderse.',
      pasos: [
        {
          san: 'e4 e6',
          di: 'Alekhine abre con e4 y Nimzowitsch responde e6: es la Defensa Francesa. Es sólida, pero el alfil de c8 queda encerrado detrás del peón.',
        },
        {
          san: 'd4 d5',
          di: 'Las blancas toman el centro con dos peones. Las negras contestan d5 y desafían al peón de e4: el centro queda en tensión.',
        },
        {
          san: 'Nc3 Bb4',
          di: 'Nc3 defiende e4. Bb4 clava el caballo: si se mueve, el alfil dará jaque al rey. Esta idea se llama variante Winawer.',
          hacer: [{ flecha: ['b4', 'e1'] }],
          variantes: [
            {
              nombre: '¿Y si 4.e5?',
              san: 'e5 c5',
              di: 'Es el camino más habitual: el peón avanza y cierra el centro. Alekhine eligió algo distinto, más abierto y filoso.',
            },
          ],
        },
        {
          san: 'Ne2 dxe4',
          di: 'Ne2 evita quedar con peones doblados si las negras cambian en c3. Las negras se llevan el peón de e4.',
        },
        {
          san: 'a3 Bxc3+',
          di: 'a3 le pregunta al alfil: ¿te cambias o te vas? Las negras cambian en c3 y dan jaque.',
        },
        {
          san: 'Nxc3 f5',
          di: 'El caballo recaptura y no hay peones doblados. Las negras defienden su peón extra con f5, pero eso deja huecos alrededor de su rey.',
        },
        {
          san: 'f3 exf3',
          di: 'El peón f ataca a e4: las blancas quieren abrir líneas aunque tengan que regalar un peón. Las negras lo capturan.',
        },
        {
          san: 'Qxf3 Qxd4',
          di: 'La dama recaptura con ventaja de desarrollo. Las negras se llevan otro peón con la dama. ¿Peligroso? ¡Mucho! Las blancas tienen más piezas en juego.',
        },
        {
          san: 'Qg3 Nf6',
          di: 'La dama blanca apunta a g7 y mira hacia el rey. Las negras sacan el caballo a f6, pero dejan el peón de g7 sin protección.',
          hacer: [{ flecha: ['g3', 'g7'] }],
        },
        {
          san: 'Qxg7 Qe5+',
          di: 'Alekhine se come el peón de g7 y ahora ataca la torre de h8. Las negras dan jaque con la dama por la columna e. ¡Esto se pone filoso!',
        },
        {
          san: 'Be2 Rg8',
          di: 'El alfil tapa el jaque y, de paso, desarrolla una pieza: dos pájaros de un tiro. La torre negra ataca a la dama blanca.',
        },
        {
          san: 'Qh6 Rg6',
          di: 'La dama se aparta a h6 y la torre negra la persigue con Rg6. Una dama sola y lejos de casa debe tener cuidado.',
        },
        {
          san: 'Qh4 Bd7',
          di: 'La dama vuelve a h4 y presiona al caballo de f6. Las negras sacan el alfil a d7: quieren enrocar largo y poner su rey a salvo.',
        },
        {
          san: 'Bg5 Bc6',
          di: 'El alfil se suma contra el caballo de f6: ya son dos atacantes. Las negras ponen el alfil en c6, apuntando al peón de g2.',
        },
        {
          san: 'O-O-O Bxg2',
          di: 'Alekhine enroca largo: su rey se pone a salvo y su torre llega a la columna d, abierta. Las negras toman otro peón, pero su rey sigue en el centro.',
        },
        {
          san: 'Rhe1 Be4',
          di: 'La otra torre se une a la fiesta. Mira las piezas negras: el caballo de b8 y la torre de a8 siguen en casa, ¡sin jugar! Y el rey negro sigue en e8.',
        },
        {
          san: 'Bh5 Nxh5',
          di: 'Bh5 ataca la torre de g6. Las negras capturan el alfil con el caballo, pero así lo sacan de f6, donde tapaba la diagonal del alfil de g5 hacia d8.',
          hacer: [{ flecha: ['h5', 'g6'] }, { flecha: ['g5', 'd8'] }],
        },
        {
          san: 'Rd8+ Kf7',
          di: '¡Rd8+! El rey no puede comerla porque el alfil de g5 la protege, y la torre de a8 no puede capturarla porque el caballo de b8 le tapa el camino.',
          hacer: [{ flecha: ['d1', 'd8'] }, { marcar: ['d8'], tipo: 'objetivo' }],
        },
        {
          san: 'Qxh5',
          di: 'Qxh5 gana el caballo y clava la torre de g6 contra el rey. Las negras se rindieron: sus piezas sin jugar y su rey en el centro no tenían defensa.',
          hacer: [{ marcar: ['g6'], tipo: 'x' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c12-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rn2k3/ppp4p/4pnr1/4qpB1/4b2Q/P1N5/1PP1B2P/2KRR3 w q - 2 17',
        objetivo: 'llega', pieza: 'e2', destino: 'h5', solucion: ['e2h5'],
        enunciado: 'La torre negra de g6 está al alcance de tu alfil. ¡Atácala!',
        explicacion: 'Bh5 ataca la torre y, si el caballo la captura, se abre d8.',
        pistas: { 'no-cumple-objetivo': 'Tu alfil de e2 sube por la diagonal hasta h5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c12-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rn2k3/ppp4p/4p1r1/4qpBn/4b2Q/P1N5/1PP4P/2KRR3 w q - 0 18',
        objetivo: 'llega', pieza: 'd1', destino: 'd8', solucion: ['d1d8'],
        enunciado: 'El rey negro está en e8. ¡Da jaque con una torre que no pueden capturar!',
        explicacion: 'Rd8+: el alfil de g5 la protege y el caballo de b8 tapa a la otra torre.',
        pistas: { 'no-cumple-objetivo': 'La torre de d1 sube por la columna d hasta d8.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya sabes por qué no hay que dejar el rey en el centro!' },
  ],
};
