// Partida clásica 2: Morphy – Duque de Brunswick y Conde Isouard, París 1858 ("La Ópera de Morphy").
// Fuente de las jugadas: colección PGN de Eric (tools/buscar-partida.mjs morphy isouard), partida "Philidor: Paul Morphy vs. Count Isouard"
// (Everyman, "1.e4 - A Comprehensive White Repertoire"), 17 jugadas; coincide con "The Best Chess Moves of All Time" (Chessable) y con la línea habitual.
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c02',
  numero: 2,
  titulo: 'La Ópera de Morphy',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'La Ópera de Morphy',
      texto: 'París, 1858. Un joven de Nueva Orleans contra dos nobles que pensaban juntos. Dicen que jugaron en un palco de la ópera.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c02-linea',
      titulo: 'La Ópera de Morphy',
      cabecera: 'Morphy – Duque de Brunswick y Conde Isouard · París, 1858',
      lado: 'w',
      final: 'mate',
      intro: 'Paul Morphy llevaba las blancas contra dos aficionados que consultaban cada jugada. La partida dura solo 17 jugadas y termina en mate. ¡Mira cómo saca todas sus piezas a jugar!',
      pasos: [
        {
          san: 'e4 e5',
          di: 'Las dos partes abren con el peón del rey para tomar el centro. Así empiezan muchísimas partidas.',
        },
        {
          san: 'Nf3 d6',
          di: 'El caballo ataca el peón de e5 y las negras lo defienden con d6. Es una defensa sólida, pero un poco encogida: deja poco espacio a sus piezas.',
        },
        {
          san: 'd4 Bg4',
          di: 'Las blancas llevan otro peón al centro. El alfil negro clava el caballo de f3: si se mueve, la dama queda a tiro. Una clavada es como un hilo que ata una pieza.',
          hacer: [{ flecha: ['g4', 'd1'] }],
        },
        {
          san: 'dxe5 Bxf3',
          di: 'Morphy come un peón y su dama de d1 ya mira el peón de d6. Las negras cambian su alfil por el caballo que tenían clavado.',
          hacer: [{ flecha: ['d1', 'd6'] }],
        },
        {
          san: 'Qxf3 dxe5',
          di: 'La dama recupera y de paso mira hacia f7. Las negras también recuperan su peón. Todo parece igualado, pero las blancas tienen más piezas activas.',
        },
        {
          san: 'Bc4 Nf6',
          di: 'Alfil a c4, apuntando a f7: la casilla más débil de las negras. Fíjate que cada jugada de Morphy saca una pieza nueva a jugar. Eso se llama desarrollo.',
          hacer: [{ flecha: ['c4', 'f7'] }],
        },
        {
          san: 'Qb3 Qe7',
          di: 'La dama apoya al alfil contra f7 y además ataca b7. Las negras defienden f7 con la dama. Morphy no se deja tentar por el peón de b7: prefiere seguir sacando piezas.',
          hacer: [{ flecha: ['b3', 'b7'] }, { flecha: ['c4', 'f7'] }],
        },
        {
          san: 'Nc3 c6',
          di: 'Otro caballo a jugar. Las negras juegan c6 para preparar b5 y echar al alfil. Pero su rey sigue en el centro y su caballo de b8 y sus torres aún no salieron.',
        },
        {
          san: 'Bg5 b5',
          di: 'Bg5 clava el caballo de f6 contra la dama. Las negras empujan b5 para echar al alfil de c4, pero se les olvida que su rey sigue en el centro, sin enrocar.',
          hacer: [{ flecha: ['g5', 'e7'] }],
        },
        {
          san: 'Nxb5 cxb5',
          di: '¡Morphy regala un caballo! No es un error: es un sacrificio. Con cxb5 las negras abren la diagonal que va de b5 al rey. Ahora viene el jaque.',
          hacer: [{ flecha: ['c3', 'b5'] }],
        },
        {
          san: 'Bxb5+ Nbd7',
          di: 'Jaque con el alfil. Las negras lo tapan con el caballo en d7, pero así queda clavado: si se mueve, el alfil ve directamente al rey.',
          hacer: [{ marcar: ['b5', 'e8'], tipo: 'zona' }],
        },
        {
          san: 'O-O-O Rd8',
          di: 'Morphy enroca largo: de un golpe esconde al rey y pone la torre en la columna d. Todo su ejército ya juega. Las negras sacan una torre a d8 para defender a d7.',
          hacer: [{ marcar: ['d1', 'd7'], tipo: 'luz' }],
        },
        {
          san: 'Rxd7 Rxd7',
          di: 'Otro sacrificio: la torre come el caballo clavado. Las negras recuperan con su torre, pero esa torre queda clavada en d7 por el alfil.',
          hacer: [{ flecha: ['d1', 'd7'] }],
        },
        {
          san: 'Rd1 Qe6',
          di: 'La segunda torre entra a la columna d y ataca otra vez a d7. Las negras ofrecen cambiar damas con Qe6, pero a Morphy no le interesa: va por algo mucho mejor.',
          hacer: [{ flecha: ['d1', 'd7'] }],
        },
        {
          san: 'Bxd7+ Nxd7',
          di: 'El alfil come la torre con jaque y el caballo de f6 recaptura yendo a d7. Ese caballo es el único que tapa la columna d. ¡Fíjate bien en él!',
          hacer: [{ marcar: ['d7'], tipo: 'objetivo' }],
        },
        {
          san: 'Qb8+ Nxb8',
          di: '¡La dama se entrega con jaque! Solo el caballo de d7 puede comerla, y al hacerlo abandona la columna d. Las negras ganan una dama, pero la torre de d1 queda libre.',
          hacer: [{ flecha: ['b3', 'b8'] }],
        },
        {
          san: 'Rd8#',
          di: 'Torre a d8: ¡jaque mate! El alfil de g5 protege la torre y vigila e7; el alfil de f8 y el peón de f7 le tapan el paso al propio rey. Una torre y un alfil bastan.',
          hacer: [{ flecha: ['d1', 'd8'] }, { flecha: ['g5', 'd8'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c02-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 0 16',
        objetivo: 'llega', destino: 'b8', pieza: 'b3', solucion: ['b3b8'],
        enunciado: 'Morphy va a regalar su dama con jaque. Lleva la dama de b3 hasta b8.',
        explicacion: 'Qb8+ obliga al caballo de d7 a comerla. Así la torre de d1 queda libre y el mate no se detiene.',
        pistas: { 'no-cumple-objetivo': 'La dama baja por la columna b y llega a la última fila, donde da jaque.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c02-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '1n2kb1r/p4ppp/4q3/4p1B1/4P3/8/PPP2PPP/2KR4 w k - 0 17',
        objetivo: 'mate1', solucion: ['d1d8'],
        enunciado: 'El caballo se comió la dama. ¿Con qué pieza das mate ahora?',
        explicacion: 'Rd8 es mate: el alfil de g5 protege la torre y el rey no tiene casillas.',
        pistas: { 'no-cumple-objetivo': 'La torre de d1 tiene la columna libre hasta la última fila.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la Ópera de Morphy! Desarrollar, sacrificar y dar mate.' },
  ],
};
