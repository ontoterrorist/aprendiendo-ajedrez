// Partida clásica 99: Levon Aronian – Viswanathan Anand, Wijk aan Zee 2013 (cabecera del PGN: "Tata Steel , Wijk aan Zee", 2013.01.15), 0-1, 23 jugadas (hasta 23...Be3). Defensa Semieslava (variante Meran) y un contraataque que atrapa un caballo.
// Elección documentada: no está en el índice la partida de Candidatos de Londres 2013 entre ambos; las partidas Aronian–Anand de 2013 del índice son esta (Tata Steel, 0-1, 46 plies, la única decisiva),
// una de Alekhine Memorial (tablas, 35 y 81 plies), una de Supreme Masters (tablas) y un registro "Wijk aan Zee 2013, 0-1, 1 ply" (inservible). Elijo la de Wijk aan Zee porque Anand gana con tres ideas claras.
// Archivo fuente: "6. Libros / Improve Your Chess Pattern Recognition.pgn" (cabecera "Aronian, Levon - Anand, Viswanathan", Tata Steel, Wijk aan Zee, 2013.01.15, 0-1, 46 plies).
// La línea es la partida completa desde la posición inicial (23 pasos, sin 'final' porque el PGN no trae el abandono). Lleva el color del ganador: las negras ('b').
// Valoraciones con Stockfish (prof. 18; negativo = mejor para negras): 16...Nde5 mejor (-2,7 frente a -1,6 de la segunda); 17...Bxd4+ mejor (-2,6); 19...f5 mejor (-4,5; Kxf8 solo -0,5); 23...Be3 mejor (-9,0).
// 13.Nxh7 deja la partida igual (-0,0); la ventaja negra aparece tras 16.Be2 (de -0,5 a -2,2). No digo que Nxh7 sea un error.
// Los ejercicios usan FEN volteado (turno de negras en la partida): el niño juega con blancas en el tablero espejo.

export default {
  id: 'c99',
  numero: 99,
  titulo: 'Aronian – Anand',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Aronian – Anand',
      texto: 'Wijk aan Zee, 2013. Un caballo que se come un peón y luego se queda sin salida.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c99-linea',
      titulo: 'El caballo sin salida',
      cabecera: 'Aronian – Anand · Wijk aan Zee, 2013',
      lado: 'b',
      intro: 'Wijk aan Zee, 2013: Levon Aronian jugó con blancas contra Viswanathan Anand. Ganó Anand en 23 jugadas. Mira cómo un caballo blanco entra a comer y luego se queda sin casillas seguras.',
      pasos: [
        {
          san: 'd4 d5',
          di: 'Aronian abre con el peón de dama. Anand responde igual y pone un peón en el centro.',
        },
        {
          san: 'c4 c6',
          di: 'El peón de c4 ataca al peón de d5. Anand lo protege con c6: una defensa muy sólida.',
        },
        {
          san: 'Nf3 Nf6',
          di: 'Los dos sacan el caballo de rey. Es la manera clásica de ocupar el centro.',
        },
        {
          san: 'Nc3 e6',
          di: 'Otro caballo blanco sale. Anand abre la diagonal de su alfil de c8 empujando el peón a e6.',
        },
        {
          san: 'e3 Nbd7',
          di: 'Aronian abre la diagonal de su alfil de f1. Anand saca el otro caballo, a d7.',
        },
        {
          san: 'Bd3 dxc4',
          di: 'El alfil se pone en d3. Anand captura el peón de c4 con su peón de d5.',
        },
        {
          san: 'Bxc4 b5',
          di: 'El alfil recupera el peón. Pero Anand empuja b5 y echa al alfil de allí: las negras ganan espacio.',
          hacer: [{ flecha: ['b5', 'c4'] }],
        },
        {
          san: 'Bd3 Bd6',
          di: 'El alfil blanco se retira a d3. El alfil negro sale a d6, en una diagonal que apunta al lado del rey blanco.',
          hacer: [{ marcar: ['linea:d6-h2'], tipo: 'luz' }],
        },
        {
          san: 'O-O O-O',
          di: 'Los dos enrocan y ponen a sus reyes a salvo.',
        },
        {
          san: 'Qc2 Bb7',
          di: 'La dama y el alfil blancos apuntan juntos al peón de h7. Anand pone su alfil en b7, en la diagonal larga.',
          hacer: [{ flecha: ['d3', 'h7'] }],
        },
        {
          san: 'a3 Rc8',
          di: 'Aronian hace un movimiento de preparación en el lado de la dama. Anand pone una torre en c8, lista para el avance c5.',
        },
        {
          san: 'Ng5 c5',
          di: 'El caballo salta a g5 y se une a la presión sobre h7. Anand abre el centro con el avance c5.',
        },
        {
          san: 'Nxh7 Ng4',
          di: 'Aronian se come el peón de h7 y el caballo ataca la torre de f8. Anand responde con Ng4, que ataca al peón de h2.',
          hacer: [{ marcar: ['h7'], tipo: 'x' }, { flecha: ['g4', 'h2'] }],
        },
        {
          san: 'f4 cxd4',
          di: 'El peón de f4 quita a las negras la casilla e5. Anand abre el centro y captura el peón de d4.',
        },
        {
          san: 'exd4 Bc5',
          di: 'El peón recupera en d4. El alfil negro sale a c5 y presiona a ese peón.',
          hacer: [{ flecha: ['c5', 'd4'] }],
        },
        {
          san: 'Be2 Nde5',
          di: 'El alfil de d3 se va a e2 y ataca al caballo de g4. Anand salta con el otro caballo a e5. Según el motor, las negras ya van mucho mejor.',
          hacer: [{ marcar: ['e5'], tipo: 'sol' }],
        },
        {
          san: 'Bxg4 Bxd4+',
          di: 'Aronian se lleva el caballo de g4. Anand se come el peón de d4 con el alfil y da jaque al rey.',
          hacer: [{ marcar: ['g1'], tipo: 'zona' }],
        },
        {
          san: 'Kh1 Nxg4',
          di: 'El rey se retira a h1. El caballo de e5 recupera el alfil blanco en g4.',
        },
        {
          san: 'Nxf8 f5',
          di: 'El caballo blanco se come la torre de f8. Anand no lo captura todavía: con f5 prepara la dama a f6, y el caballo blanco queda en apuros sin una casilla buena.',
          hacer: [{ marcar: ['f8'], tipo: 'x' }],
        },
        {
          san: 'Ng6 Qf6',
          di: 'El caballo intenta escapar a g6. La dama negra baja a f6 y lo ataca.',
          hacer: [{ flecha: ['f6', 'g6'] }],
        },
        {
          san: 'h3 Qxg6',
          di: 'Aronian ataca al caballo de g4 con h3, pero Anand se lleva el caballo de g6 con la dama. Las negras tienen una gran ventaja.',
          hacer: [{ marcar: ['g6'], tipo: 'x' }],
        },
        {
          san: 'Qe2 Qh5',
          di: 'La dama blanca ataca a g4. Anand mueve la dama a h5 y deja protegido al caballo.',
        },
        {
          san: 'Qd3 Be3',
          di: 'La dama blanca se pone en d3. Anand responde con Be3, que ataca al alfil de c1 y al peón de f4. El motor da una ventaja muy grande a las negras.',
          hacer: [{ flecha: ['e3', 'c1'] }, { flecha: ['e3', 'f4'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c99-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1b2rk1/1pq1b1pp/p1n5/3p1pN1/1PB5/4P3/PB1N1PPn/2RQ1RK1 w - - 2 16',
        objetivo: 'llega', pieza: 'd2', destino: 'e4', solucion: ['d2e4'],
        enunciado: 'Colores cambiados: eres Anand y juegas con blancas. ¡Salta con el caballo de d2 a e4!',
        explicacion: 'Nde5: el caballo salta al centro y crea amenazas. Es la mejor jugada para el motor.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el caballo de d2.',
          'no-cumple-objetivo': 'Lleva el caballo de d2 a e4.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c99-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1b2rk1/1pq3pp/p1n5/3p1pb1/1PB1N3/4P3/PB3PPn/2RQ1RK1 w - - 0 17',
        objetivo: 'llega', pieza: 'c4', destino: 'd5', solucion: ['c4d5'],
        enunciado: 'Colores cambiados: eres Anand. Tu alfil de c4 puede capturar en d5 y dar jaque. ¡Hazlo!',
        explicacion: 'Bxd4+: el alfil gana un peón con jaque. Es la mejor jugada para el motor.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el alfil de c4.',
          'no-cumple-objetivo': 'Lleva el alfil de c4 a d5, capturando un peón.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c99-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1b2r1k/1pq3pp/p1n5/3B1pN1/1P6/4P3/PB3PP1/2RQ1nK1 w - - 0 19',
        objetivo: 'llega', pieza: 'f2', destino: 'f4', solucion: ['f2f4'],
        enunciado: 'Colores cambiados: el caballo rival se comió tu torre. No lo captures: ¡empuja el peón de f2 a f4!',
        explicacion: 'f5: prepara la dama a f6 y deja al caballo rival en apuros. Es la mejor según el motor.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el peón de f2.',
          'no-cumple-objetivo': 'Avanza el peón de f2 dos casillas, a f4.',
        },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces el contraataque de Anand contra Aronian!' },
  ],
};
