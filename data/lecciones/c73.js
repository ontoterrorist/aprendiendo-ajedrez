// Partida clásica 73: Boris Spassky – Efim Geller, Candidatos (cuartos de final), Sujumi 1968, 1-0 en 37 jugadas. Una Siciliana cerrada en la que las blancas apuntan todas sus piezas contra el rey negro y rematan con una horquilla de caballo.
// Elección documentada: entre los Spassky – Geller de 1968 del índice (la partida de 37 jugadas del match de cuartos, y dos fragmentos del libro "Master of Initiative" con otras jugadas) se elige la partida completa de 37 jugadas, con cabecera
// "Candidates Quarter-Final, Sukhumi", fecha 1968.??.?? y resultado 1-0 (sin ronda en el PGN, por lo que no se afirma el número de partida).
// Fuente de las jugadas: "Mastering the Opening" (Byron Jacobs, Everyman 2003), partida "Spassky – Geller". La línea empieza en la jugada 20 (tras 19...Nxa3), con fen, y llega a 37.Qxg1, la última jugada del PGN (1-0).
// Lleva el color del ganador: las blancas (lado 'w'), así que los ejercicios no necesitan voltear el tablero. Las explicaciones son de Capi (originales, CC BY 4.0).
// Valoraciones con Stockfish (prof. 14-16, desde el punto de vista de las blancas): 20...Bc3 y 21...Bxe1 dejan la posición casi igual (alrededor de -0,4); 23.Bh6, 30.Qxg3, 32.Bf3, 33.Bh5, 34.Ng4, 35.Qf2 y 36.Nxf6 son la primera opción del motor;
// 31...Bb7 es el error decisivo (31...Nd4 o 31...Rbb7 dejaban +0,3; tras 31...Bb7 32.Bf3 vale +2,5); 36.Nxf6 da +6,9 frente a +0,5 de 36.Kh2; en la variante, 35.Kh2 da +1,2 frente a +3,1 de 35.Qf2.

export default {
  id: 'c73',
  numero: 73,
  titulo: 'Spassky – Geller',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Spassky – Geller',
      texto: 'Sujumi, 1968. Todas las piezas blancas apuntan al rey negro.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c73-linea',
      titulo: 'Todos contra el rey',
      cabecera: 'Spassky – Geller · Candidatos, Sujumi, 1968',
      fen: '1rbq1rk1/4ppbp/3p2p1/2p2PB1/1p2P3/n2P1NP1/P1PQ2BP/1R3R1K w - - 0 20',
      lado: 'w',
      final: 'abandono',
      intro: 'Sujumi, 1968, cuartos de final del torneo de Candidatos: Boris Spassky, con blancas, ganó a Efim Geller en 37 jugadas. Empezamos en la jugada 20. Fíjate cómo las blancas llevan alfil, caballos, dama y torre hacia el rey negro.',
      pasos: [
        {
          san: 'Rbe1 Bc3',
          di: 'Spassky pone una torre en e1, en la columna e. Geller ataca a la dama con el alfil de c3; si la dama se mueve, el alfil podrá tomar la torre.',
          hacer: [{ flecha: ['c3', 'd2'] }, { flecha: ['c3', 'e1'] }],
        },
        {
          san: 'Qf2 Bxe1',
          di: 'La dama se pone a salvo y Geller se lleva la torre. Spassky da una torre por un alfil, pero Stockfish ve la partida casi igual: sus piezas apuntan al rey negro.',
          hacer: [{ marcar: ['e1'], tipo: 'x' }],
        },
        {
          san: 'Rxe1 f6',
          di: 'Spassky recaptura con la otra torre. Geller empuja el peón de f6 para atacar al alfil de g5.',
          hacer: [{ flecha: ['f6', 'g5'] }],
        },
        {
          san: 'Bh6 Rf7',
          di: 'El alfil escapa a h6 y, de paso, ataca a la torre de f8. Geller la pone en f7.',
          hacer: [{ flecha: ['h6', 'f8'] }],
        },
        {
          san: 'g4 e6',
          di: 'Spassky adelanta el peón de g para sumar fuerzas al ataque. Geller ataca el peón de f5 con e6.',
        },
        {
          san: 'Nh4 g5',
          di: 'El caballo llega a h4, cerca del rey negro. Pero Geller empuja g5 y ataca al caballo.',
          hacer: [{ flecha: ['g5', 'h4'] }],
        },
        {
          san: 'Nf3 exf5',
          di: 'El caballo vuelve a f3, a salvo. Geller captura el peón de f5.',
        },
        {
          san: 'gxf5 Kh8',
          di: 'Spassky recaptura con el peón de g. Geller mueve su rey a h8.',
        },
        {
          san: 'h4 g4',
          di: 'El peón de h4 ataca al peón de g5. Geller lo adelanta a g4 y ataca al caballo de f3.',
        },
        {
          san: 'Nh2 g3',
          di: 'El caballo se va a h2. Pero el peón de g3 ataca a la dama y al caballo a la vez. ¡Una horquilla de peón!',
          hacer: [{ marcar: ['f2', 'h2'], tipo: 'x' }],
        },
        {
          san: 'Qxg3 Nxc2',
          di: 'La dama captura el peón de g3 y se acabó el problema. Geller toma el peón de c2 con su caballo, que ataca a la torre de e1.',
          hacer: [{ marcar: ['g3'], tipo: 'sol' }],
        },
        {
          san: 'Rg1 Bb7',
          di: 'La torre se va a g1 y se pone detrás de la dama, en la columna g. Geller juega Bb7, pero Stockfish prefería Nd4 o Rbb7, y a partir de aquí las blancas ganan ventaja.',
          hacer: [{ flecha: ['g1', 'g3'] }],
        },
        {
          san: 'Bf3 Qd7',
          di: '¡Bf3! El alfil sale de g2 y deja libre la columna g: dama y torre miran de frente al rey negro. Geller sube la dama a d7.',
          hacer: [{ flecha: ['g2', 'f3'] }, { marcar: ['g3', 'g1'], tipo: 'sol' }],
        },
        {
          san: 'Bh5 Re7',
          di: 'El alfil va a h5 y ataca la torre de f7. Geller la lleva a e7.',
          hacer: [{ flecha: ['h5', 'f7'] }],
        },
        {
          san: 'Ng4 Rg8',
          di: 'El caballo salta a g4 y apunta al peón de f6. Geller pone una torre en g8, frente al caballo, pero está bien protegido.',
          hacer: [{ marcar: ['g4'], tipo: 'sol' }],
          variantes: [
            {
              nombre: 'Un movimiento más flojo',
              san: 'Kh2 d5',
              di: 'Kh2 era menos fuerte: Stockfish da +1,2, contra +3,1 de Qf2, que fue la jugada de la partida.',
            },
          ],
        },
        {
          san: 'Qf2 Nd4',
          di: 'La dama se aparta de la columna g y deja a la torre blanca frente a la negra. Geller lleva el caballo a d4, para atacar el peón de f5.',
          hacer: [{ marcar: ['d4'], tipo: 'zona' }],
        },
        {
          san: 'Nxf6 Rxg1+',
          di: '¡Horquilla! El caballo captura en f6 y ataca a la vez a la dama de d7 y a la torre de g8. Geller toma la torre en g1 con jaque.',
          hacer: [{ marcar: ['f6'], tipo: 'sol' }, { flecha: ['f6', 'd7'] }, { flecha: ['f6', 'g8'] }],
        },
        {
          san: 'Qxg1',
          di: 'La dama recaptura y las negras no pueden salvar todo: la dama de d7 sigue atacada. La partida terminó aquí con victoria de Spassky: 1-0.',
          hacer: [{ marcar: ['d7'], tipo: 'x' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c73-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '1rbq1rk1/4p2p/3p1pp1/2p2PB1/1p2P3/n2P1NP1/P1P2QBP/4R2K w - - 0 23',
        objetivo: 'llega', pieza: 'g5', destino: 'h6', solucion: ['g5h6'],
        enunciado: 'Eres Spassky. Tu alfil está atacado. Llévalo a h6, atacando la torre de f8.',
        explicacion: 'Bh6: el alfil escapa y ataca la torre, que debe moverse.',
        pistas: { 'pieza-no-corresponde': 'Mueve el alfil de g5.', 'no-cumple-objetivo': 'Lleva el alfil de g5 a h6.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c73-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '1rbq3k/5r1p/3p1p1B/2p2P2/1p2P2P/n2P2p1/P1P2QBN/4R2K w - - 0 30',
        objetivo: 'captura', destino: 'g3', solucion: ['f2g3'],
        enunciado: 'El peón de g3 ataca a tu dama y a tu caballo. ¡Captúralo!',
        explicacion: 'Qxg3: la dama quita el peón y queda activa en la columna g.',
        pistas: { 'no-cumple-objetivo': 'Tu dama de f2 puede capturar en g3.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c73-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '6rk/1b1qr2p/3p1p1B/2p2P1B/1p1nP1NP/3P4/P4Q2/6RK w - - 10 36',
        objetivo: 'captura', destino: 'f6', solucion: ['g4f6'],
        enunciado: 'Un caballo puede atacar dos piezas a la vez. ¡Captura el peón de f6!',
        explicacion: 'Nxf6: horquilla a la dama de d7 y a la torre de g8.',
        pistas: { 'no-cumple-objetivo': 'Tu caballo de g4 puede capturar el peón de f6.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Spassky y Geller!' },
  ],
};
