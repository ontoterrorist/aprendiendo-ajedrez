// Partida clásica 46: Alexander Alekhine – Edgard Colle, París 1925 (pequeño torneo a doble vuelta, febrero de 1925), 1-0 en 33 jugadas. Defensa Chigorin (1.d4 d5 2.c4 Nc6).
// AVISO sobre la cabecera: el encargo decía "Scarborough, 1925", pero en el índice de PGN la única partida Alekhine – Colle (y solo hay esa) trae el encabezado "123: Paris", fecha 1925.
// Es la partida 123 de Kasparov, "My Great Predecessors, Part 1" (Everyman 2003), cuyo comentario dice que Alekhine ganó en París un pequeño torneo a doble vuelta (6½ de 8; Colle, 1 punto).
// Por eso la lección dice París 1925, no Scarborough. (Kasparov cita a Colle en Scarborough 1926 en otro contexto; no hay ninguna partida Alekhine – Colle de Scarborough en el índice.)
// Fuente de las jugadas: PGN de la carpeta de Eric (Kasparov, "My Great Predecessors - Part 1", Everyman 2003, partida 123), 65 plies; otros PGN del índice (Edouard, Oleksiyenko) traen el mismo final
// con 30.Qxd7 Rxd7 31.Re8+ Kh7 32.Rcc8. El PGN termina en 33.Rexd8 con resultado 1-0 (las negras se rinden). La línea empieza en la jugada 4 (tras 3...Bg4), con fen, para quedar en 30 pasos.
// Lleva el color del ganador: las blancas (lado 'w').
// Valoraciones con Stockfish (prof. 18): 28...Qg5 es un error (mejor 28...h6 con igualdad, +0,03); 29...hxg6 es el golpe que pierde (30.Qxd7 da +7,5; con 29...fxg6 la ventaja blanca es solo de +2);
// 30.Qxd7 mejor (+7,5 frente a 0,0), 31.Re8+ mejor (+7,3), 32.Rcc8 mejor (+7,7).
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c46',
  numero: 46,
  titulo: 'Alekhine – Colle',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Alekhine – Colle',
      texto: 'París, 1925. Cuando las torres entran por la fila 8, no hay quien las pare.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c46-linea',
      titulo: 'Las torres en la octava fila',
      cabecera: 'Alekhine – Colle · París, 1925',
      fen: 'r2qkbnr/ppp1pppp/2n5/3p4/2PP2b1/5N2/PP2PPPP/RNBQKB1R w KQkq - 3 4',
      lado: 'w',
      final: 'abandono',
      intro: 'Alekhine jugó con blancas contra Edgard Colle en París, en 1925, y ganó en 33 jugadas. Empezamos en la jugada 4, tras 1.d4 d5 2.c4 Nc6 3.Nf3 Bg4. Fíjate en cómo sus torres terminan atacando por la fila 8.',
      pasos: [
        {
          san: 'Qa4 Bxf3',
          di: 'La dama de Alekhine sale a a4 y clava el caballo de c6 contra el rey. Colle cambia su alfil por el caballo de f3.',
        },
        {
          san: 'exf3 e6',
          di: 'El peón de e2 recupera en f3, y las blancas quedan con peones doblados pero con el centro fuerte. Colle protege el peón de d5 con e6.',
        },
        {
          san: 'Nc3 Bb4',
          di: 'El caballo sale a c3. Colle clava ese caballo con su alfil: si se mueve, el alfil queda frente al rey blanco.',
        },
        {
          san: 'a3 Bxc3+',
          di: 'El peón de a3 pregunta al alfil qué va a hacer. Colle lo cambia por el caballo, con jaque.',
        },
        {
          san: 'bxc3 Nge7',
          di: 'Alekhine recupera con el peón de b, y la columna b queda abierta para su torre. Colle saca el otro caballo a e7.',
        },
        {
          san: 'Rb1 Rb8',
          di: 'La torre blanca ataca al peón de b7. Colle defiende con la torre a b8.',
        },
        {
          san: 'cxd5 Qxd5',
          di: 'Alekhine cambia peones en d5 y la dama negra recupera en el centro.',
        },
        {
          san: 'Bd3 O-O',
          di: 'El alfil sale a d3, apuntando hacia el rey. Colle enroca para poner su rey a salvo.',
        },
        {
          san: 'O-O Qd6',
          di: 'Alekhine también enroca. La dama negra se va a d6, fuera de peligro, y protege sus piezas.',
        },
        {
          san: 'Qc2 Ng6',
          di: 'La dama y el alfil de Alekhine apuntan juntos a h7. Colle pone un caballo en g6 para cubrir esa diagonal.',
          hacer: [{ flecha: ['c2', 'h7'] }],
        },
        {
          san: 'f4 Nce7',
          di: 'El peón de f4 prepara el avance f5. Colle lleva el otro caballo a e7 para defender mejor su rey.',
        },
        {
          san: 'g3 Rfd8',
          di: 'g3 protege el peón de f4. Colle pone una torre en d8, en la columna d, frente al peón blanco.',
        },
        {
          san: 'Rd1 b6',
          di: 'La torre blanca también va a la columna d. Colle avanza el peón a b6, que queda protegido por el peón de a7.',
        },
        {
          san: 'a4 Nd5',
          di: 'El peón de a4 gana espacio. Colle coloca un caballo en d5, en el centro: ataca a f4 y a c3.',
        },
        {
          san: 'Bd2 c5',
          di: 'El alfil de d2 protege el peón de c3. Colle ataca el centro blanco con c5.',
        },
        {
          san: 'f5 exf5',
          di: '¡Alekhine abre el juego con f5! Colle toma el peón con el peón de e6.',
          hacer: [{ flecha: ['f4', 'f5'] }],
        },
        {
          san: 'Bxf5 cxd4',
          di: 'El alfil toma en f5 y ataca al caballo de g6. Colle cambia en d4.',
        },
        {
          san: 'cxd4 Nde7',
          di: 'Alekhine recupera con el peón de c. Colle ataca al alfil de f5 con el caballo de e7.',
        },
        {
          san: 'Bb4 Qf6',
          di: 'El alfil de b4 ataca a la dama negra de d6 y, detrás, al caballo de e7. Colle aparta la dama a f6 y sigue protegiendo ese caballo.',
        },
        {
          san: 'Bxe7 Qxe7',
          di: 'Se cambian el alfil y el caballo. Alekhine ha quitado un defensor al rey negro.',
        },
        {
          san: 'Rbc1 Rd5',
          di: 'La torre se pone en la columna c. Colle ataca al alfil de f5 con su torre de d5.',
        },
        {
          san: 'Be4 Rd7',
          di: 'El alfil de f5 se pone en e4, donde ataca a la torre. Colle la retira a d7.',
        },
        {
          san: 'd5 Qf6',
          di: 'El peón de d5 es un peón pasado: no hay peones negros en las columnas c, d y e para detenerlo. Colle cambia su dama de sitio, a f6.',
          hacer: [{ marcar: ['d5'], tipo: 'sol' }],
        },
        {
          san: 'Re1 Rbd8',
          di: 'Alekhine pone la torre en e1, en la columna e. Colle junta sus dos torres en la columna d.',
        },
        {
          san: 'Qc6',
          di: '¡La dama de Alekhine llega a c6! Ataca a la torre de d7 y a la dama de f6, que está protegida por el peón de g7. Las negras tienen que decidir con cuidado.',
          hacer: [{ flecha: ['c6', 'd7'] }, { flecha: ['c6', 'f6'] }],
          variantes: [
            {
              nombre: 'Lo mejor para negras: h6',
              san: 'h6 Bxg6 fxg6 Qxf6 gxf6',
              di: 'Con h6, las negras mantienen la partida igualada. Se cambian las damas y no hay ningún golpe para las blancas.',
            },
          ],
        },
        {
          san: 'Qg5 Bxg6',
          di: 'Colle mueve su dama a g5, y es un error. Alekhine captura el caballo de g6 con el alfil.',
          variantes: [
            {
              nombre: 'Con fxg6 sufrirían menos',
              san: 'fxg6 Qe6+',
              di: 'Si Colle toma con el peón de f, las blancas siguen mejor, pero la ventaja es mucho menor que en la partida.',
            },
          ],
        },
        {
          san: 'hxg6 Qxd7',
          di: 'Colle toma con el peón de h. ¡Ese es el golpe! La dama de Alekhine captura la torre de d7: la entrega por una torre para abrir la fila 8.',
          hacer: [{ marcar: ['d7'], tipo: 'objetivo' }],
        },
        {
          san: 'Rxd7 Re8+',
          di: 'La torre negra captura a la dama blanca, pero Alekhine contesta Re8+, con jaque en la última fila.',
          hacer: [{ flecha: ['e1', 'e8'] }],
        },
        {
          san: 'Kh7 Rcc8',
          di: 'El rey negro se va a h7. Alekhine pone la otra torre en c8: las dos torres juntas en la fila 8 amenazan Rh8, con mate.',
          hacer: [{ marcar: ['c8', 'e8'], tipo: 'sol' }, { marcar: ['h8'], tipo: 'objetivo' }],
        },
        {
          san: 'Rd8 Rexd8',
          di: 'Colle intenta bloquear con Rd8, pero Alekhine la toma con la torre de e8. Sigue la amenaza de mate en h8 y las negras se rinden.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c46-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '3r2k1/p2r1pp1/1pQ3p1/3P2q1/P7/6P1/5P1P/2R1R1K1 w - - 0 30',
        objetivo: 'captura', destino: 'd7', solucion: ['c6d7'],
        enunciado: 'Eres Alekhine. Tu dama de c6 puede capturar una torre aunque parezca protegida. ¡Hazlo!',
        explicacion: 'Qxd7! gana material y deja al rey negro sin ayuda. Es la mejor, según el motor.',
        pistas: { 'no-cumple-objetivo': 'Captura la torre de d7 con tu dama.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c46-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '6k1/p2r1pp1/1p4p1/3P2q1/P7/6P1/5P1P/2R1R1K1 w - - 0 31',
        objetivo: 'llega', destino: 'e8', pieza: 'e1', solucion: ['e1e8'],
        enunciado: 'Tu torre de e1 puede dar jaque en la última fila. ¡Llévala a e8!',
        explicacion: 'Re8+ da jaque y obliga al rey a moverse. Es la mejor, según el motor.',
        pistas: { 'no-cumple-objetivo': 'Sube la torre de e1 por la columna e hasta e8.', 'pieza-no-corresponde': 'Usa la torre de e1.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c46-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '4R3/p2r1ppk/1p4p1/3P2q1/P7/6P1/5P1P/2R3K1 w - - 2 32',
        objetivo: 'llega', destino: 'c8', pieza: 'c1', solucion: ['c1c8'],
        enunciado: 'Una torre ya está en e8. Lleva la otra a c8 y amenaza mate en h8.',
        explicacion: 'Rcc8: las dos torres se protegen y Rh8 será mate. Es la mejor, según el motor.',
        pistas: { 'no-cumple-objetivo': 'Sube la torre de c1 hasta c8.', 'pieza-no-corresponde': 'Usa la torre de c1.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Alekhine y Colle!' },
  ],
};
