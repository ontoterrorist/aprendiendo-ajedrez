// Intermedia 15: Ruy López abierta (negras). Sistema 1.e4 e5 2.Nf3 Nc6 3.Bb5 a6 4.Ba4 Nf6 5.O-O Nxe4 6.d4 b5 7.Bb3 d5 8.dxe5 Be6, con tres continuaciones:
// 9.Nbd2 Nc5 10.c3 Be7 11.Bc2 d4 12.Nb3 d3; 9.c3 Be7 10.Bc2 O-O 11.Nbd2 f5 12.Nb3 Qd7; y 9.Nbd2 Nc5 10.c3 d4 11.Bxe6 Nxe6 12.cxd4 Ncxd4.
// Estilo de todas las líneas: peones centrales. Distinta de i01 (cerrada), i02 (Berlinesa) y v01 (Marshall): aquí las negras toman e4 en la jugada 5.
// Fuentes PGN de Eric (solo jugadas, los comentarios son de Capi): cursos "Marin - Play the Open Spanish - Repertoire for Black" (9.Nbd2, 9.c3, 9…Bc5, 11.Re1,
// 12.cxd4, 6.Re1), "Short & Sweet: The Ruy Lopez" (10…d4 11.Bxe6 Nxe6 12.cxd4 Ncxd4), "GermanMC - Ruy Lopez - Masterclass Edition" (Open Spanish 1, 2 y 8),
// "John Emms - Easy Guide to the Ruy Lopez" (11.Ng5 dxc3 12.Nxe6 fxe6 13.bxc3 Qd3) y "Grandelius - The Grand Ruy Lopez" (9.c3 Be7 10.Bc2 O-O 11.Nbd2 f5 12.Nb3 Qd7).
// Cada jugada de las líneas y variantes se buscó con tools/explorar-apertura.mjs.
// Stockfish (prof. 16): las tres líneas terminan entre +0,40 y 0,00 para las blancas (posiciones parejas); variantes: 6.Re1 +0,17, 11.Re1 -0,13, 12.cxd4 Nxd4 +0,10,
// 11.Ng5 +0,30, 12.Nb3 dxc3 -0,08, 9…Bc5 +0,28. Por eso el texto solo habla de posiciones parejas y no afirma que nadie "gana".
// Los ejercicios son con las blancas (regla del proyecto): se presentan al espejo (colores y filas volteados con tools/fen.mjs --volteado) de la posición real de las negras.
// Recorte: las líneas siguen en las fuentes unas jugadas más (p. ej. 13.Bb1 Nxb3 14.axb3 Bf5); aquí se cortan en la jugada 12 para no pasar de 12 por bando.

const FEN_PLANES = 'r2qk2r/2p1bppp/p1n1b3/1pnpP3/8/1BP2N2/PP1N1PPP/R1BQ1RK1 w kq - 1 11'; // tras 10…Be7

// Posiciones en espejo: el niño mueve con "blancas" lo que en la partida real juegan las negras.
const ESPEJO_ANTES_NXE4 = 'rnbq1rk1/pppp1ppp/5n2/b3p3/4P3/P1N2N2/1PPP1PPP/R1BQKB1R w KQ - 3 5'; // tras 5.O-O: Nxe4 (aquí Nf3xe5)
const ESPEJO_ANTES_D5 = 'rnbq1rk1/ppp2ppp/1b3n2/3pN3/1P2P3/P1N5/2PP1PPP/R1BQKB1R w KQ - 1 7'; // tras 7.Bb3: d5 (aquí d2-d4)
const ESPEJO_ANTES_BE6 = 'rnbq1rk1/ppp2ppp/1b3n2/4N3/1P1Pp3/P1N5/2P2PPP/R1BQKB1R w KQ - 0 8'; // tras 8.dxe5: Be6 (aquí Bc1-e3)
const ESPEJO_ANTES_D4 = 'r1bq1rk1/ppbn1ppp/2p2n2/8/1PNPp3/P1N1B3/2P1BPPP/R2QK2R w KQ - 2 11'; // tras 11.Bc2: d4 (aquí d4-d5)

// Los primeros ocho pasos son iguales en las tres líneas (DRY).
const P = {
  e4: {
    san: 'e4 e5',
    di: 'Las blancas abren con e4 y tú contestas e5: peleas por el centro. Hoy llevas las negras y tu plan es abrir el juego con tus piezas activas.',
    hacer: [{ marcar: ['e4', 'e5'], tipo: 'zona' }],
  },
  nf3: {
    san: 'Nf3 Nc6',
    di: 'El caballo blanco ataca tu peón de e5. Tú lo defiendes con Nc6: una pieza que defiende y se desarrolla a la vez.',
    hacer: [{ flecha: ['f3', 'e5'] }, { flecha: ['c6', 'e5'] }],
  },
  bb5: {
    san: 'Bb5 a6',
    di: 'El alfil blanco presiona al caballo que defiende e5. Con a6 le preguntas qué piensa hacer: ¿cambia o se retira?',
    hacer: [{ flecha: ['b5', 'c6'] }],
  },
  ba4: {
    san: 'Ba4 Nf6',
    di: 'El alfil se retira a a4 y tú sacas el otro caballo a f6: desde ahí apunta al peón de e4, que ahora está en tu mira.',
    hacer: [{ flecha: ['f6', 'e4'] }],
  },
  oo: {
    san: 'O-O Nxe4',
    di: 'Las blancas enrocan y tú te llevas el peón de e4 con el caballo. Esa es la Ruy López abierta: el centro se abre y las piezas se mueven mucho.',
    hacer: [{ marcar: ['e4'], tipo: 'sol' }],
    variantes: [{
      nombre: '¿Y si 6.Re1?',
      san: 'Re1 Nc5 Nc3 Be7 Nd5 O-O Bxc6 dxc6 Nxe7 Qxe7',
      di: 'Las blancas atacan tu caballo de e4 con la torre. Tú lo retiras a c5 y sigues con calma: tras varios cambios la posición queda pareja.',
    }],
  },
  d4: {
    san: 'd4 b5',
    di: 'd4 ataca tu peón de e5. Tú juegas b5 y echas al alfil de a4: ganas espacio y le quitas casillas al alfil blanco.',
    hacer: [{ flecha: ['b5', 'a4'] }],
  },
  bb3: {
    san: 'Bb3 d5',
    di: 'El alfil se va a b3. Con d5 sostienes a tu caballo de e4 y plantas un peón en el centro: es la pieza clave de este sistema.',
    hacer: [{ marcar: ['d5'], tipo: 'sol' }, { flecha: ['d5', 'e4'] }],
  },
};

// 8.dxe5 Be6: la variante depende de lo que juegue el blanco después (9.c3 o 9.Nbd2).
const dxe5 = (variante) => ({
  san: 'dxe5 Be6',
  di: 'Las blancas toman el peón de e5. Tu alfil sale a e6: protege d5, que el alfil de b3 estaba presionando, y deja libre tu enroque.',
  hacer: [{ flecha: ['b3', 'd5'] }, { marcar: ['e6'], tipo: 'luz' }],
  variantes: [variante],
});
const VAR_C3 = {
  nombre: '¿Y si 9.c3?',
  san: 'c3 Be7 Bc2 O-O Nbd2 f5',
  di: 'Con c3 las blancas se ahorran Nbd2 por ahora. Tú sigues con Be7 y enrocas pronto; f5 sostiene al caballo de e4. Verás esta línea completa más abajo.',
};
const VAR_NBD2 = {
  nombre: '¿Y si 9.Nbd2?',
  san: 'Nbd2 Nc5 c3 Be7 Bc2 d4',
  di: 'Es el sistema más usado: tu caballo se retira a c5 y el alfil blanco se va a c2. Está en la primera línea de esta lección.',
};

// 9.Nbd2 Nc5, común a las líneas principal y de 10…d4.
const NBD2 = {
  san: 'Nbd2 Nc5',
  di: 'El caballo blanco sale a d2 y ataca tu caballo de e4. Tú lo retiras a c5: desde ahí apunta al alfil de b3 y lo incomoda.',
  hacer: [{ flecha: ['d2', 'e4'] }, { flecha: ['c5', 'b3'] }],
};

export default {
  id: 'i15',
  numero: 15,
  titulo: 'Ruy López abierta',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Ruy López abierta',
      texto: 'Tomas el peón de e4 y el juego se abre: caballos saltando, alfiles activos y un peón fuerte en d5. Con negras.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: FEN_PLANES,
      modo: 'suelta',
      pasos: [
        { di: 'Así se ve la Ruy López abierta: el centro se abre y las piezas negras están muy activas.', hacer: [] },
        { di: 'Tu caballo de c5 apunta al alfil de b3; tu peón de b5 le quita casillas.', hacer: [{ flecha: ['c5', 'b3'] }, { marcar: ['b5'], tipo: 'sol' }] },
        { di: 'Tu peón de d5 sujeta el centro. Más adelante puede avanzar a d4.', hacer: [{ limpiar: true }, { marcar: ['d5'], tipo: 'sol' }, { flecha: ['d5', 'd4'] }] },
        { di: 'Tu alfil de e6 protege d5 y el de e7 te prepara el enroque.', hacer: [{ limpiar: true }, { marcar: ['e6', 'e7'], tipo: 'luz' }] },
        { di: 'Las blancas deben cuidar su peón de e5: el caballo de f3 lo defiende.', hacer: [{ limpiar: true }, { marcar: ['e5'], tipo: 'objetivo' }, { flecha: ['f3', 'e5'] }] },
        { di: 'Su plan: retirar el alfil a c2 y llevar un caballo a b3.', hacer: [{ limpiar: true }, { flecha: ['b3', 'c2'] }, { flecha: ['d2', 'b3'] }] },
        { di: 'El juego es parejo: gana quien conozca mejor su plan.', hacer: [{ reiniciar: true }] },
      ],
    },
    {
      tipo: 'linea',
      id: 'i15-principal',
      titulo: 'Abierta: 9.Nbd2 y …d4',
      cabecera: 'Ruy López abierta · 9.Nbd2 · con negras · peones centrales',
      lado: 'b',
      intro: 'Llevas las negras. En la Ruy López abierta tomas el peón de e4 y juegas con piezas activas: caballos, alfiles y el peón de d5. Aquí verás el camino más usado. ¡Dale a Siguiente!',
      pasos: [
        P.e4, P.nf3, P.bb5, P.ba4, P.oo, P.d4, P.bb3,
        dxe5(VAR_C3),
        NBD2,
        {
          san: 'c3 Be7',
          di: 'c3 deja la casilla c2 para el alfil. Tú sacas el alfil a e7: prepara tu enroque y deja tu rey listo para ponerse a salvo.',
          hacer: [{ marcar: ['c2'], tipo: 'pista' }, { marcar: ['e7'], tipo: 'luz' }],
          variantes: [{
            nombre: '¿Y si 11.Re1?',
            san: 'Re1 d4 Bxe6 Nxe6',
            di: 'Si las blancas ponen la torre en e1, tu empuje d4 también funciona: tras cambiar los alfiles recapturas con el caballo y el juego es parejo.',
          }],
        },
        {
          san: 'Bc2 d4',
          di: 'El alfil se aparta a c2 y tú empujas d4: tu peón ataca c3 y gana espacio. Es una jugada muy típica de esta apertura.',
          hacer: [{ flecha: ['d4', 'c3'] }, { marcar: ['d4'], tipo: 'sol' }],
          variantes: [{
            nombre: '¿Y si 12.cxd4?',
            san: 'cxd4 Nxd4',
            di: 'Si las blancas capturan, recapturas con el caballo de c6 y llegas a una posición pareja, con tu caballo bien plantado en d4.',
          }],
        },
        {
          san: 'Nb3 d3',
          di: 'El caballo blanco ataca tu caballo de c5. Tú avanzas d3 y atacas al alfil de c2: tu peón se mete como una cuña en su campo.',
          hacer: [{ flecha: ['d3', 'c2'] }, { marcar: ['d3'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'i15-e1', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ANTES_NXE4,
        objetivo: 'captura', destino: 'e5', solucion: ['f3e5'],
        enunciado: 'Al espejo (tus blancas son las negras de la partida): toma el peón central con tu caballo.',
        explicacion: 'Nxe4 en la partida real: te llevas un peón central y abres el juego.',
        pistas: { 'no-cumple-objetivo': 'El caballo de f3 salta sobre el peón negro que está en e5.' },
      },
    },
    {
      tipo: 'linea',
      id: 'i15-c3',
      titulo: 'Abierta: 9.c3 y …f5',
      cabecera: 'Ruy López abierta · 9.c3 · con negras · peones centrales',
      lado: 'b',
      intro: 'La otra jugada común es 9.c3, sin sacar antes el caballo. Aquí enrocas pronto y empujas f5 para sostener a tu caballo de e4. Es un plan distinto: primero seguridad, luego acción.',
      pasos: [
        P.e4, P.nf3, P.bb5, P.ba4, P.oo, P.d4, P.bb3,
        dxe5(VAR_NBD2),
        {
          san: 'c3',
          di: 'Las blancas juegan c3 enseguida: preparan Bc2 y controlan d4, así tu peón no llega allí. Tu caballo de e4 queda firme en el centro.',
          hacer: [{ marcar: ['c3', 'd4'], tipo: 'zona' }],
          variantes: [{
            nombre: 'Otra idea: 9…Bc5',
            san: 'Bc5 Qd3 O-O Be3 Bxe3 Qxe3 f5',
            di: 'Tu alfil sale a c5 y apunta a f2. Tras Qd3 enrocas, cambias alfiles en e3 y f5 sujeta el peón blanco de e5. La posición es pareja.',
          }],
        },
        {
          san: 'Be7 Bc2',
          di: 'Con Be7 preparas el enroque. El alfil blanco se va a c2 y ataca a tu caballo de e4: tendrás que sostenerlo.',
          hacer: [{ flecha: ['c2', 'e4'] }],
        },
        {
          san: 'O-O Nbd2',
          di: 'Enrocas: rey a salvo. El caballo blanco sale a d2 y suma otro ataque contra e4, que ahora está atacado dos veces.',
          hacer: [{ marcar: ['g8', 'f8'], tipo: 'luz' }, { flecha: ['d2', 'e4'] }],
        },
        {
          san: 'f5 Nb3',
          di: 'f5 es un golpe típico: tu peón protege al caballo de e4 y sujeta el peón de e5. El caballo blanco se reubica en b3.',
          hacer: [{ flecha: ['f5', 'e4'] }, { marcar: ['f5'], tipo: 'sol' }],
        },
        {
          san: 'Qd7',
          di: 'Tu dama sale a d7: enlaza tus torres y protege al alfil de e6. Ambos bandos tienen piezas activas y la posición es pareja.',
          hacer: [{ marcar: ['d7'], tipo: 'luz' }, { flecha: ['d7', 'e6'] }],
        },
      ],
    },
    {
      tipo: 'linea',
      id: 'i15-d4',
      titulo: 'Abierta: 10…d4 al instante',
      cabecera: 'Ruy López abierta · 10…d4 · con negras · peones centrales',
      lado: 'b',
      intro: 'La tercera idea es la más afilada: tras 9.Nbd2 Nc5 10.c3, juegas d4 sin sacar el alfil. Cambias piezas, abres líneas y buscas un caballo central. ¡Atento a cada cambio!',
      pasos: [
        P.e4, P.nf3, P.bb5, P.ba4, P.oo, P.d4, P.bb3,
        dxe5(VAR_C3),
        NBD2,
        {
          san: 'c3 d4',
          di: 'Tras c3, tu peón avanza a d4 y ataca al peón de c3. Quieres abrir la posición antes de que las blancas se organicen.',
          hacer: [{ flecha: ['d4', 'c3'] }, { marcar: ['d4'], tipo: 'sol' }],
          variantes: [{
            nombre: '¿Y si 11.Ng5?',
            san: 'Ng5 dxc3 Nxe6 fxe6 bxc3 Qd3',
            di: 'El caballo blanco ataca a tu alfil de e6. Tú comes en c3, cambian en e6 y tu dama se planta en d3. La posición queda pareja.',
          }],
        },
        {
          san: 'Bxe6 Nxe6',
          di: 'El alfil blanco cambia tu alfil de e6. Recapturas con el caballo de c5, que se coloca en e6 y protege a tu peón de d4.',
          hacer: [{ marcar: ['e6'], tipo: 'sol' }, { flecha: ['e6', 'd4'] }],
          variantes: [{
            nombre: '¿Y si 12.Nb3?',
            san: 'Nb3 dxc3',
            di: 'Si el caballo blanco va a b3, comes en c3. Las blancas aún pueden recuperar el peón y el juego sigue siendo parejo.',
          }],
        },
        {
          san: 'cxd4 Ncxd4',
          di: 'Las blancas capturan d4 con el peón y tú recapturas con el caballo de c6. Tu caballo queda en el centro y la posición es pareja.',
          hacer: [{ marcar: ['d4'], tipo: 'sol' }],
        },
      ],
    },
    {
      tipo: 'desafio',
      titulo: 'Los golpes clave de la abierta (al espejo)',
      ejercicios: [
        {
          id: 'i15-e2', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ANTES_D5,
          objetivo: 'llega', pieza: 'd2', destino: 'd4', solucion: ['d2d4'],
          enunciado: 'Al espejo: planta el peón de d en el centro, dos casillas, para sostener a tu caballo.',
          explicacion: 'd5 en la partida real: el peón central que sostiene al caballo de e4.',
          pistas: { 'no-cumple-objetivo': 'El peón de d da dos pasos para plantarse en el centro.' },
        },
        {
          id: 'i15-e3', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ANTES_BE6,
          objetivo: 'llega', pieza: 'c1', destino: 'e3', solucion: ['c1e3'],
          enunciado: 'Al espejo: saca el alfil de dama a la casilla que protege tu peón central.',
          explicacion: 'Be6 en la partida real: protege d5 y deja libre el enroque.',
          pistas: { 'no-cumple-objetivo': 'El alfil de c1 sale por la diagonal que abrió el peón de d.' },
        },
        {
          id: 'i15-e4', tipo: 'mueve', modo: 'ajedrez', fen: ESPEJO_ANTES_D4,
          objetivo: 'llega', pieza: 'd4', destino: 'd5', solucion: ['d4d5'],
          enunciado: 'Al espejo: avanza un paso el peón de d y gana espacio en el centro.',
          explicacion: 'd4 en la partida real: el peón avanza y ataca al peón de c3.',
          pistas: { 'no-cumple-objetivo': 'El peón de d, ya adelantado, da un solo paso más.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya conoces la Ruy López abierta! Toma e4, apoya con d5 y mantén tus piezas activas.' },
  ],
};
