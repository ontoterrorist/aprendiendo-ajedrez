// Partida clásica 88: Kasparov – Short, match por el título mundial de la PCA, Londres 1993 (cabecera del PGN: "PCA World Championship", fecha 1993.10.09, 1-0; el PGN no trae ronda).
// Gambito de Dama con cambio en d5 (4.cxd5). Kasparov (blancas) gana con el avance central e5 y d5, y un salto de caballo.
// Elección documentada: de las victorias de Kasparov con blancas en el match (07-09, 25-09 y 09-10) elijo la del 9 de octubre porque deja ver tres ideas claras:
// el empuje e5, el empuje d5 y el caballo que salta a e4. La del 7 de septiembre la descarto: Stockfish evalúa 0,00 su posición final (el PGN termina en 39...Ke8 y no queda clara por qué se rindió Short);
// la del 25 de septiembre dura 52 jugadas. El PGN "immortal_games.pgn" trae otra "Kasparov - Short, 1993" sin evento ni fecha: no la uso por esa cabecera dudosa.
// No repite la c19 (Short – Timman, Tilburg 1991).
// Fuente de las jugadas: "1993 PCA World Championship.pgn" (carpeta "17) 1990-93 World Championship cycle & split", Mega Training Pack de Eric), 77 semijugadas, vía tools/buscar-partida.mjs.
// Se muestra desde la jugada 19 (fen: posición tras 18...Nhg7) hasta el final del PGN: 39.Rcc1 (Stockfish, prof. 18: ventaja blanca de unos +7).
// Comprobado con Stockfish: 32.e5 (+2,9), 34.d5 (+4,9 contra +1,3 de la segunda) y 35.Ne4 (+6,9) son las mejores jugadas en sus posiciones. 36.Nf6+ da +6,6 (la mejor es Nxc5, +7,4).
// Lleva el color del ganador: las blancas (lado 'w'). Los ejercicios tienen blancas al mover (posiciones reales, sin voltear).
// Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c88',
  numero: 88,
  titulo: 'Kasparov – Short',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Kasparov – Short',
      texto: 'Londres, 1993. Dos peones que avanzan juntos y un caballo que salta al ataque.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c88-linea',
      titulo: 'Los peones del centro avanzan',
      cabecera: 'Kasparov – Short · Londres, 1993 (match PCA)',
      fen: 'r2q2k1/1b2rpnp/ppp1n1p1/3p4/1P1P4/P1N1PP2/3QN1PP/1B1R1RK1 w - - 4 19',
      lado: 'w',
      final: 'abandono',
      intro: 'Garry Kasparov llevó las blancas contra Nigel Short en el match por el título de la PCA en 1993. Empezamos en la jugada 19, cuando las piezas ya están desarrolladas. Mira cómo avanzan los peones del centro.',
      pasos: [
        {
          san: 'e4 Rc8',
          di: 'Kasparov empuja el peón de e3 a e4 y ataca el peón de d5. Short pone la torre en la columna c, detrás de su peón.',
          hacer: [{ flecha: ['e3', 'e4'] }],
        },
        {
          san: 'Ba2 Rd7',
          di: 'El alfil se va a a2: desde ahí mira hacia el peón de d5. Short pone la torre en d7 para defender su peón de d5.',
          hacer: [{ flecha: ['b1', 'a2'] }],
        },
        {
          san: 'Nf4 Nxf4',
          di: 'El caballo blanco salta a f4, una casilla fuerte que mira a d5 y e6. Short lo cambia por su caballo de e6.',
        },
        {
          san: 'Qxf4 Ne6',
          di: 'La dama recupera en f4. Short saca el otro caballo a e6, para cuidar los puntos centrales.',
        },
        {
          san: 'Qe5 Re7',
          di: 'La dama blanca va al centro, a e5. Short pone la torre en e7 para protegerse a lo largo de la columna e.',
        },
        {
          san: 'Qg3 Qc7',
          di: 'La dama baja a g3 y mira hacia el lado del rey. Short pone su dama en c7, pensando en la columna c.',
        },
        {
          san: 'Qh4 Ng7',
          di: 'La dama blanca va a h4 y apunta a la torre de e7. Short cambia el caballo de sitio y lo pone en g7.',
        },
        {
          san: 'Rc1 Qd8',
          di: 'La torre blanca ocupa la columna c, la de su rival. Short retrocede la dama a d8 para defender sus torres.',
        },
        {
          san: 'Rfd1 Rcc7',
          di: 'Las dos torres blancas quedan en las columnas c y d, listas para el centro. Short coloca las suyas en la séptima fila.',
        },
        {
          san: 'Na4 dxe4',
          di: 'El caballo salta a a4 y apunta a b6 y c5. Short toma el peón de e4 con su peón de d5.',
        },
        {
          san: 'fxe4 Qe8',
          di: 'El peón de f3 recupera en e4, y ahora Kasparov tiene dos peones centrales juntos, en d4 y e4. Short mueve la dama a e8.',
          hacer: [{ marcar: ['d4', 'e4'], tipo: 'sol' }],
        },
        {
          san: 'Nc3 Rcd7',
          di: 'El caballo vuelve a c3, un buen puesto para proteger e4. Short pone una torre en d7.',
        },
        {
          san: 'Qf2 Ne6',
          di: 'La dama blanca se acomoda en f2. Short coloca su caballo en e6.',
        },
        {
          san: 'e5 c5',
          di: '¡e5! El peón de Kasparov avanza y le quita espacio a las piezas negras. Short responde con c5 para romper el centro.',
          hacer: [{ flecha: ['e4', 'e5'] }],
        },
        {
          san: 'bxc5 bxc5',
          di: 'Se cambian peones en c5. Fíjate: la columna b queda abierta y el peón de d4 está atacado por el caballo negro de e6.',
        },
        {
          san: 'd5 Nd4',
          di: '¡d5! El otro peón central también avanza, ataca al caballo de e6 y ya tiene un amigo al lado en e5. Short pone su caballo en la casilla d4.',
          hacer: [{ flecha: ['d4', 'd5'] }],
        },
        {
          san: 'Ne4 Qd8',
          di: '¡Salto de caballo! Desde e4 el caballo mira c5 y f6, dos casillas que ponen en peligro a las piezas negras. Short retira su dama a d8.',
          hacer: [{ flecha: ['c3', 'e4'] }],
        },
        {
          san: 'Nf6+ Kg7',
          di: 'El caballo da jaque desde f6 y ataca la torre de d7. El rey negro debe moverse.',
          hacer: [{ flecha: ['e4', 'f6'] }, { marcar: ['d7'], tipo: 'objetivo' }],
        },
        {
          san: 'Nxd7 Rxd7',
          di: 'El caballo toma la torre de d7 y las negras recuperan con su otra torre: Kasparov gana una torre por un caballo.',
        },
        {
          san: 'Rxc5 Ne6',
          di: 'La torre blanca toma el peón de c5. Short esconde su caballo en e6, delante de los peones blancos.',
        },
        {
          san: 'Rcc1',
          di: 'Kasparov coloca las torres en la primera fila y mantiene sus dos peones centrales. Según el motor, las blancas tienen una gran ventaja. Aquí termina la partida del PGN.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c88-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '4q1k1/1b1rrp1p/ppp1n1p1/8/1P1PP3/P1N5/B4QPP/2RR2K1 w - - 5 32',
        objetivo: 'llega', pieza: 'e4', destino: 'e5', solucion: ['e4e5'],
        enunciado: 'Tus dos peones del centro están juntos. ¡Empuja el de e4 y gana espacio!',
        explicacion: 'e5 le quita espacio al caballo y a las torres rivales.',
        pistas: { 'no-cumple-objetivo': 'Tu peón de e4 puede dar un paso adelante.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c88-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '4q1k1/1b1rrp1p/p3n1p1/2p1P3/3P4/P1N5/B4QPP/2RR2K1 w - - 0 34',
        objetivo: 'llega', pieza: 'd4', destino: 'd5', solucion: ['d4d5'],
        enunciado: 'Avanza el otro peón central y ataca al caballo de e6.',
        explicacion: 'd5 ataca al caballo y amplía la ventaja de espacio.',
        pistas: { 'no-cumple-objetivo': 'Tu peón de d4 puede avanzar un paso y atacar una pieza.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c88-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '4q1k1/1b1rrp1p/p5p1/2pPP3/3n4/P1N5/B4QPP/2RR2K1 w - - 1 35',
        objetivo: 'llega', pieza: 'c3', destino: 'e4', solucion: ['c3e4'],
        enunciado: 'Salta con tu caballo de c3 a una casilla desde la que amenaza varias cosas.',
        explicacion: 'Ne4 amenaza a c5 y a f6, y ayuda a tus peones.',
        pistas: { 'no-cumple-objetivo': 'Tu caballo de c3 puede saltar a e4.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Kasparov y Short!' },
  ],
};
