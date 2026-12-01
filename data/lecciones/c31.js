// Partida clásica 31: Harry Nelson Pillsbury – Siegbert Tarrasch, Hastings 1895 (encabezado del PGN: "054.Hastings (E.V.)", 1895.??.??), 1-0 en 52 jugadas, con mate (52.Qxh7#).
// Elección documentada: es la partida pedida. Es muy larga (52 jugadas), así que se muestra solo su TRAMO DECISIVO desde la jugada 35 (35.g4), con `fen` (posición tras 34...a4), 18 jugadas hasta el mate.
// La combinación final (Qg3+, Kh1, Rg1, Qh4+, Qf4+, Rxg5, Qd6+, Qxd7 y Qxh7#) está también en "Sukhin - 1000 Most Famous Chess Combinations" con encabezado "Pillsbury - Tarrasch, Hastings 1895".
// Fuente de las jugadas: PGN "054.Hastings (E.V.)" dentro de "Annotated Games - Mix Pack\perle.pgn" (103 plies, última jugada 52.Qxh7#).
// Stockfish (prof. 20): en la posición inicial del tramo las negras estaban algo mejor (c3 y b4 muy avanzados): por eso Capi no dice que Pillsbury ganara "desde antes". 40...gxf6 fue un error (Nxf6 daba solo +1,4 a las blancas;
// gxf6 deja +6,7) y 42.Nh6 es la mejor jugada (+6,6 frente a +0,2). 47.Qh4+ es la única jugada ganadora (las demás pierden). Lleva el color del ganador: las blancas (lado 'w'); los ejercicios no necesitan voltearse.
// Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c31',
  numero: 31,
  titulo: 'Pillsbury – Tarrasch',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Pillsbury – Tarrasch',
      texto: 'Hastings, 1895. Un caballo que salta junto al rey, una cadena de jaques y un mate.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c31-linea',
      titulo: 'La cadena de jaques',
      cabecera: 'Pillsbury – Tarrasch · Hastings, 1895',
      fen: '4r1k1/3nr1pp/2q2p2/3b1P2/pp1Pp2Q/1Pp1P2P/P4RPN/2N2RK1 w - - 0 35',
      lado: 'w',
      final: 'mate',
      intro: 'En el torneo de Hastings de 1895, Harry Pillsbury ganó con blancas a Siegbert Tarrasch en 52 jugadas. Vemos desde la jugada 35. Las negras tienen peones en c3 y b4 muy avanzados, pero Pillsbury ataca al rey primero.',
      pasos: [
        {
          san: 'g4 axb3',
          di: 'Pillsbury lanza el peón de g contra el rey negro. Las negras toman en b3. Ojo con su peón de c3: está a dos pasos de coronar.',
          hacer: [{ marcar: ['c3'], tipo: 'zona' }],
        },
        {
          san: 'axb3 Ra8',
          di: 'Las blancas recapturan con el peón de a. Las negras llevan una torre a la columna a, que quedó libre.',
        },
        {
          san: 'g5 Ra3',
          di: 'g5 ataca el peón de f6, que protege al rey negro. La torre negra ataca el peón de b3.',
        },
        {
          san: 'Ng4 Bxb3',
          di: 'El caballo de h2 llega a g4 y también ataca f6. Las negras se llevan el peón de b3 con el alfil.',
        },
        {
          san: 'Rg2 Kh8',
          di: 'La torre de f2 pasa a la columna g, donde está el rey negro. El rey se aparta a h8.',
        },
        {
          san: 'gxf6',
          di: 'gxf6: el peón blanco toma en f6 y abre la columna g. Las negras pueden recapturar de dos maneras.',
          variantes: [
            {
              nombre: 'Recapturar con el caballo',
              san: 'Nxf6 Ne5',
              di: 'Con Nxf6 la ventaja blanca era mucho menor. Tomar con el peón de g deja la columna g abierta para el ataque.',
            },
          ],
        },
        {
          san: 'gxf6 Nxb3 Rxb3',
          di: 'Las negras recapturan con el peón de g, y eso abre la columna g del todo. El caballo de c1 toma el alfil de b3 y la torre negra toma el caballo.',
        },
        {
          san: 'Nh6 Rg7',
          di: '¡Nh6! El caballo salta junto al rey negro. Protege la casilla g8 y prepara la entrada de la dama y la torre por la columna g. Las negras tapan con la torre en g7.',
          hacer: [{ marcar: ['h6'], tipo: 'sol' }, { marcar: ['g8'], tipo: 'zona' }],
        },
        {
          san: 'Rxg7 Kxg7',
          di: 'Se cambian las torres en g7.',
        },
        {
          san: 'Qg3+',
          di: 'La dama da jaque desde g3. El rey negro tiene tres salidas y todas pierden: tomar el caballo en h6, ir a f8 o ir a h8.',
          variantes: [
            {
              nombre: 'Si el rey va a h8',
              san: 'Kh8 Qg8#',
              di: 'Con Kh8 llega Qg8 mate: el caballo de h6 protege a la dama en g8 y el rey no puede tomarla.',
            },
          ],
        },
        {
          san: 'Kxh6 Kh1',
          di: 'El rey negro toma el caballo. Pillsbury responde con una jugada tranquila, Kh1, para dejar su rey más seguro antes de seguir el ataque.',
        },
        {
          san: 'Qd5 Rg1',
          di: 'La dama negra va a d5. La torre blanca sube a g1 y se apodera de la columna g.',
          hacer: [{ flecha: ['f1', 'g1'] }],
        },
        {
          san: 'Qxf5 Qh4+ Qh5',
          di: 'Las negras toman el peón de f5. Qh4+ da jaque y la dama negra se interpone en h5.',
          hacer: [{ flecha: ['g3', 'h4'] }],
        },
        {
          san: 'Qf4+ Qg5 Rxg5 fxg5',
          di: 'Qf4+ vuelve a dar jaque y la dama negra se interpone otra vez, en g5. Pero Rxg5 la captura: la torre gana la dama. El peón recaptura.',
          hacer: [{ marcar: ['g5'], tipo: 'x' }],
        },
        {
          san: 'Qd6+ Kh5 Qxd7',
          di: 'La dama da jaque otra vez desde d6. El rey sube a h5 y la dama se come el caballo de d7: ahora también amenaza h7.',
          hacer: [{ flecha: ['d7', 'h7'] }],
        },
        {
          san: 'c2 Qxh7#',
          di: 'El peón negro llega a c2, a un paso de coronar, pero es tarde: Qxh7 es mate. El rey no tiene ninguna casilla libre.',
          hacer: [{ marcar: ['h5'], tipo: 'objetivo' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c31-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '7k/3nr2p/2q2p2/5P2/1p1Pp1NQ/1rp1P2P/6R1/5RK1 w - - 0 42',
        objetivo: 'llega', pieza: 'g4', destino: 'h6', solucion: ['g4h6'],
        enunciado: 'Eres Pillsbury. Tu caballo de g4 puede saltar junto al rey negro y preparar el ataque decisivo.',
        explicacion: 'Nh6: el caballo protege g8 y prepara la entrada por la columna g.',
        pistas: { 'no-cumple-objetivo': 'El caballo de g4 salta hacia el borde del tablero, a h6.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c31-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '8/3n3p/5p1k/5q2/1p1Pp3/1rp1P1QP/8/6RK w - - 0 47',
        objetivo: 'llega', pieza: 'g3', destino: 'h4', solucion: ['g3h4'],
        enunciado: 'Eres Pillsbury. El rey negro está en h6. Da jaque con tu dama por la columna h.',
        explicacion: 'Qh4+: abre una cadena de jaques que gana la dama negra y lleva al mate.',
        pistas: { 'no-cumple-objetivo': 'La dama de g3 sube en diagonal hasta h4 y da jaque.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c31-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '8/3Q3p/8/6pk/1p1Pp3/1r2P2P/2p5/7K w - - 0 52',
        objetivo: 'mate1', solucion: ['d7h7'],
        enunciado: 'Eres Pillsbury. El rey negro está en h5 y su peón de c2 ya casi corona. ¡Da mate ahora!',
        explicacion: 'Qxh7#: la dama toma el peón de h7 y el rey no tiene escapatoria.',
        pistas: { 'no-cumple-objetivo': 'La dama de d7 recorre la séptima fila hasta capturar en h7.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Pillsbury y Tarrasch!' },
  ],
};
