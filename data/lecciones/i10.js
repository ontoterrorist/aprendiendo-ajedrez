// Apertura intermedia 10: Apertura Inglesa (blancas, 1.c4). Estilo de las dos líneas: fianchetto (alfil en g2).
// Línea 1, contra 1…e5 (Siciliana invertida): 1.c4 e5 2.Nc3 Nf6 3.Nf3 Nc6 4.g3 d5 5.cxd5 Nxd5 6.Bg2 Nb6 7.O-O Be7 8.a3 O-O 9.b4 Be6 10.Rb1 f6 11.d3.
// Línea 2, contra 1…c5 (Inglesa simétrica): 1.c4 c5 2.Nc3 Nc6 3.g3 g6 4.Bg2 Bg7 5.Nf3 e5 6.O-O d6 7.d3 Nge7 8.a3 O-O 9.Rb1 a5 10.Ne1 Be6 11.Nd5.
// Fuentes PGN de Eric (solo jugadas, los textos son de Capi), consultadas con tools/explorar-apertura.mjs:
//   - Craig Pritchett, "Play the English" (4.g3 d5 5.cxd5 Nxd5 6.Bg2 Nb6 7.O-O Be7 8.a3 O-O 9.b4 Be6 10.Rb1 f6 11.d3; 8.Rb1 g5 9.d3 h5 de Kobalia–Karpatchev).
//   - Dejan Bojkov, "Beating the English" (6…Bc5 7.O-O O-O 8.d3 Re8).
//   - Curso "LTR Symmetrical English" (5.Nf3 e5 6.O-O d6 7.d3 Nge7 8.a3 O-O 9.Rb1 a5 10.Ne1 Be6 11.Nd5 / 11.Nc2 d5 12.cxd5 Nxd5).
// La idea inicial 5…e6 6.O-O Nge7 7.d4 no aparece en los PGN (0 líneas); la simétrica real que enseñan los cursos es 5.Nf3 e5.
// Stockfish (prof. 14): línea 1 queda en 0,0 (igualdad); línea 2 entre 0,0 y +0,4; las variantes entre -0,2 y +1,0 (8.Rb1 g5 9.d3 h5: +1,0).
// No hay ninguna jugada que pierda material; por eso los textos hablan de plan y de maniobras, no de ventajas decisivas.
// Los ejercicios son jugadas de la partida real (las blancas llevan el turno en todos).

const FEN_ANTES_G3 = 'r1bqkb1r/pppp1ppp/2n2n2/4p3/2P5/2N2N2/PP1PPPPP/R1BQKB1R w KQkq - 4 4';
const FEN_ANTES_BG2 = 'r1bqkb1r/ppp2ppp/2n5/3np3/8/2N2NP1/PP1PPP1P/R1BQKB1R w KQkq - 0 6';
const FEN_ANTES_B4 = 'r1bq1rk1/ppp1bppp/1nn5/4p3/8/P1N2NP1/1P1PPPBP/R1BQ1RK1 w - - 1 9'; // tras 8…O-O
const FEN_ANTES_RB1 = 'r1bq1rk1/pp2npbp/2np2p1/2p1p3/2P5/P1NP1NP1/1P2PPBP/R1BQ1RK1 w - - 1 9'; // línea simétrica tras 8…O-O

export default {
  id: 'i10',
  numero: 10,
  titulo: 'Apertura Inglesa',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Apertura Inglesa',
      texto: 'Con c4 y un alfil en g2 juegas una Siciliana al revés: tú eres quien lleva las ideas de las negras... y además tienes una jugada de ventaja.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'i10-e5',
      titulo: 'Contra 1…e5',
      cabecera: 'Inglesa, Cuatro Caballos con 4.g3 · Blancas · fianchetto',
      lado: 'w',
      intro: 'Las negras ocupan el centro con e5. Tú no discutes ese peón: sacas caballos, haces el fianchetto y avanzas por el flanco de dama. Es una Siciliana al revés. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'c4 e5',
          di: 'c4 toma espacio en el flanco de dama y vigila la casilla d5. Las negras ocupan el centro con e5. Fíjate: es como una Siciliana con los colores cambiados.',
          hacer: [{ marcar: ['c4'], tipo: 'zona' }, { marcar: ['d5'], tipo: 'pista' }],
        },
        {
          san: 'Nc3 Nf6',
          di: 'Sacas el caballo de b1 a c3: vigila d5 y e4. Las negras desarrollan el suyo a f6.',
          hacer: [{ flecha: ['c3', 'd5'] }, { flecha: ['c3', 'e4'] }],
        },
        {
          san: 'Nf3 Nc6',
          di: 'Tu otro caballo sale a f3 y ataca el peón de e5; las negras lo defienden con Nc6. Ya están en juego los cuatro caballos.',
          hacer: [{ flecha: ['f3', 'e5'] }],
        },
        {
          san: 'g3 d5',
          di: 'g3 prepara el fianchetto de tu alfil. Las negras no esperan y pelean el centro con d5: su jugada más activa.',
          hacer: [{ marcar: ['g3'], tipo: 'zona' }, { marcar: ['d5'], tipo: 'x' }],
        },
        {
          san: 'cxd5 Nxd5',
          di: 'Cambias el peón de c4 por el de d5 y las negras recapturan con el caballo. Ese caballo central será el blanco de tu alfil.',
          hacer: [{ marcar: ['d5'], tipo: 'x' }],
        },
        {
          san: 'Bg2',
          di: 'Ahora sí: Bg2 completa tu fianchetto. El caballo de f3 tapa un poco la diagonal larga, pero tu alfil ya está listo para cuando se despeje.',
          hacer: [{ marcar: ['g2'], tipo: 'sol' }, { marcar: ['f3'], tipo: 'zona' }],
          variantes: [
            {
              nombre: '¿Y si 6…Bc5?',
              san: 'Bc5 O-O O-O d3 Re8',
              di: 'Con Bc5 las negras desarrollan rápido. Tú enrocas, apoyas tu centro con d3 y esperas: la posición queda igualada y se juega con maniobras.',
            },
          ],
        },
        {
          san: 'Nb6 O-O Be7',
          di: 'El caballo negro retrocede a b6 y los dos bandos terminan de desarrollarse: tú enrocas y las negras sacan el alfil a e7. Todo está tranquilo y claro.',
          hacer: [{ marcar: ['g1', 'g2'], tipo: 'luz' }],
          variantes: [
            {
              nombre: '¿Y si 8.Rb1?',
              san: 'Rb1 g5 d3 h5',
              di: 'Rb1 prepara b4. Si las negras lanzan g5 y h5 contra tu rey, tú sigues con tu plan: Stockfish prefiere a las blancas.',
            },
          ],
        },
        {
          san: 'a3 O-O',
          di: 'a3 prepara el avance de b4 y quita la casilla b4 a las piezas negras. Las negras enrocan y todo queda listo para el plan.',
          hacer: [{ marcar: ['a3'], tipo: 'sol' }],
        },
        {
          san: 'b4 Be6',
          di: 'b4: tu plan es ganar espacio por el flanco de dama con los peones a y b. Las negras desarrollan el alfil a e6.',
          hacer: [{ flecha: ['b2', 'b4'] }],
        },
        {
          san: 'Rb1 f6',
          di: 'La torre sube a b1 para apoyar el avance de tu peón de b. Con f6 las negras refuerzan e5 y dejan su estructura firme.',
          hacer: [{ marcar: ['b1'], tipo: 'luz' }],
        },
        {
          san: 'd3',
          di: 'd3 apoya el centro y deja salir al alfil de c1. La posición está pareja: tienes más espacio en el flanco de dama y un alfil de g2 bien colocado.',
          hacer: [{ marcar: ['d3'], tipo: 'zona' }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'i10-c5',
      titulo: 'Contra 1…c5: simétrica',
      cabecera: 'Inglesa Simétrica · Blancas · fianchetto',
      lado: 'w',
      intro: 'Si las negras copian tu c4 con c5, el juego es simétrico: cada bando hace el fianchetto. Gana quien use mejor su espacio y sus caballos. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'c4 c5',
          di: 'Las negras responden con la misma jugada. Ahora nadie tiene ventaja de peones y la lucha se decide por las piezas.',
          hacer: [{ marcar: ['c4', 'c5'], tipo: 'zona' }],
        },
        {
          san: 'Nc3 Nc6',
          di: 'Cada uno saca el caballo de b a c. Tu caballo vigila d5; el de las negras, d4.',
          hacer: [{ flecha: ['c3', 'd5'] }],
        },
        {
          san: 'g3 g6',
          di: 'g3 y g6: los dos bandos preparan el fianchetto. Es una partida de maniobras, sin cambios rápidos.',
          hacer: [{ marcar: ['g3', 'g6'], tipo: 'zona' }],
        },
        {
          san: 'Bg2 Bg7',
          di: 'Los alfiles se instalan en g2 y g7, cada uno en su diagonal larga. Los dos reyes tendrán detrás un buen escudo.',
          hacer: [{ marcar: ['g2', 'g7'], tipo: 'luz' }],
        },
        {
          san: 'Nf3 e5',
          di: 'Sacas el caballo a f3 y las negras ocupan el centro con e5. Fíjate que la casilla d5 queda libre de peones negros: ahí querrás poner un caballo.',
          hacer: [{ marcar: ['d5'], tipo: 'pista' }],
        },
        {
          san: 'O-O d6',
          di: 'Enrocas y las negras apoyan e5 con d6. Tu rey queda seguro; ahora toca preparar el plan en el flanco de dama.',
          hacer: [{ marcar: ['g1'], tipo: 'luz' }],
        },
        {
          san: 'd3 Nge7',
          di: 'd3 refuerza tu centro y libera el alfil de c1. Las negras llevan el caballo a e7 para jugar f5 más adelante.',
          hacer: [{ flecha: ['e7', 'f5'] }],
        },
        {
          san: 'a3 O-O',
          di: 'a3 prepara el empuje b4 y las negras enrocan. Las dos partes han terminado el desarrollo.',
          hacer: [{ marcar: ['a3'], tipo: 'sol' }],
        },
        {
          san: 'Rb1 a5',
          di: 'La torre va a b1 para apoyar b4. Con a5 las negras frenan tu avance de peones: ahora hay que encontrar otra idea.',
          hacer: [{ marcar: ['b1'], tipo: 'luz' }, { marcar: ['a5'], tipo: 'x' }],
        },
        {
          san: 'Ne1 Be6',
          di: 'Tu caballo va a e1, camino de c2 o d3. Con Be6 las negras desarrollan su alfil y vigilan las casillas del flanco de dama.',
          hacer: [{ flecha: ['f3', 'e1'] }],
          variantes: [
            {
              nombre: '¿Y si 11.Nc2?',
              san: 'Nc2 d5 cxd5 Nxd5',
              di: 'Nc2 va hacia e3. Las negras golpean con d5 y cambian en d5: el centro se abre y el juego queda equilibrado.',
            },
          ],
        },
        {
          san: 'Nd5',
          di: 'Nd5: tu caballo se instala en el centro y ningún peón negro puede echarlo: los de c5 y e5 ya avanzaron y no vuelven. Solo pueden cambiarlo por una pieza.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'explicacion',
      fen: FEN_ANTES_B4,
      modo: 'suelta',
      pasos: [
        { di: 'Tu alfil de g2 apunta a la diagonal larga, tapada por ahora por el caballo de f3.', hacer: [{ flecha: ['g2', 'b7'] }] },
        { di: 'Tu plan: empujar los peones de a y b por el flanco de dama.', hacer: [{ limpiar: true }, { flecha: ['b2', 'b4'] }, { marcar: ['a3'], tipo: 'sol' }] },
        { di: 'Los caballos de c3 y f3 vigilan d5 y e5, las casillas del centro.', hacer: [{ limpiar: true }, { flecha: ['c3', 'd5'] }, { flecha: ['f3', 'e5'] }] },
        { di: 'El peón negro de e5 es la base de las negras en el centro.', hacer: [{ limpiar: true }, { marcar: ['e5'], tipo: 'x' }] },
        { di: 'Como en una Siciliana invertida: tienes una jugada de ventaja.', hacer: [{ limpiar: true }, { marcar: ['g2'], tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'i10-e1', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_G3,
        objetivo: 'llega', pieza: 'g2', destino: 'g3', solucion: ['g2g3'],
        enunciado: 'Prepara el fianchetto: avanza el peón de g una casilla.',
        explicacion: 'g3 deja libre la casilla g2 para el alfil.',
        pistas: { 'no-cumple-objetivo': 'El peón de la columna g da un paso para abrir camino al alfil.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'El plan de la Inglesa',
      ejercicios: [
        {
          id: 'i10-e2', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_BG2,
          objetivo: 'llega', pieza: 'f1', destino: 'g2', solucion: ['f1g2'],
          enunciado: 'Completa el fianchetto: saca el alfil de rey a su casilla de la diagonal larga.',
          explicacion: 'Bg2 completa el fianchetto; el caballo de f3 tapa un poco la diagonal.',
          pistas: { 'no-cumple-objetivo': 'Tu alfil de casillas blancas sale por detrás del peón de g.' },
        },
        {
          id: 'i10-e3', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_B4,
          objetivo: 'llega', pieza: 'b2', destino: 'b4', solucion: ['b2b4'],
          enunciado: 'Gana espacio por el flanco de dama: avanza el peón de b dos casillas.',
          explicacion: 'b4 es la jugada típica del plan; a3 la había preparado.',
          pistas: { 'no-cumple-objetivo': 'El peón de la columna b ya tiene el apoyo de a3.' },
        },
        {
          id: 'i10-e4', tipo: 'mueve', modo: 'ajedrez', fen: FEN_ANTES_RB1,
          objetivo: 'llega', pieza: 'a1', destino: 'b1', solucion: ['a1b1'],
          enunciado: 'Prepara b4: lleva la torre de la esquina a la columna b.',
          explicacion: 'Rb1 apoya el avance del peón de b en la línea simétrica.',
          pistas: { 'no-cumple-objetivo': 'La torre de dama da un paso al lado, hacia el centro.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces la Apertura Inglesa! Sabes jugar con el alfil en g2 y con peones por el flanco de dama, contra e5 y contra c5.' },
  ],
};
