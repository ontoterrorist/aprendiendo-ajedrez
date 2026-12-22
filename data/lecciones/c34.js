// Partida clásica 34: Akiba Rubinstein – Georg Salwe, Lodz, 1908 (encabezado del PGN: "Rubinstein, A. - Salwe, G.", Lodz, 1908.??.??), 1-0 en 38 jugadas.
// Elección documentada: partida modelo de Rubinstein con peón aislado negro en d5 y un golpe táctico claro: 27.Rxc6, que desvía a la dama y gana una torre,
// seguido de la marcha del peón de b hasta b7. Del índice (Rubinstein–Salwe 1908): esta (75 plies); hay también un fragmento de final de 13 plies y uno de 7 plies, que no son esta partida.
// Fuente de las jugadas: PGN de "Chess Strategy - Move by Move" (Adam Hunt) para el orden de jugadas 1.d4 d5 2.Nf3 c5; el PGN de "Lasker's Manual of Chess" trae las mismas 38 jugadas con otro orden en las
// primeras (1.d4 d5 2.c4 e6 3.Nc3 c5...): es la misma partida con otro orden de jugadas; usé el orden del primero. El PGN termina en 38.b7 y el resultado del encabezado es 1-0.
// Comprobado con Stockfish: 27.Rxc6 (+3.5) y 28.Qxa7 son las mejores (28.Qxa7: las otras pierden); 38.b7 es la mejor (+9). 21.Nc5 no es la primera opción del motor y no se dice que lo sea.
// Lleva el color del ganador: las blancas (lado 'w'). Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c34',
  numero: 34,
  titulo: 'Rubinstein – Salwe',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Rubinstein – Salwe',
      texto: 'Lodz, 1908. Una torre se sacrifica para desviar a la dama, y un peón de b llega hasta la séptima fila.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c34-linea',
      titulo: 'Un peón débil y un golpe en c6',
      cabecera: 'Rubinstein – Salwe · Lodz, 1908',
      lado: 'w',
      final: 'abandono',
      intro: 'En Lodz, en 1908, Akiba Rubinstein ganó con blancas a Georg Salwe en 38 jugadas. Fíjate en el peón de c6 de las negras: queda débil, y las torres blancas lo van a atacar hasta que Rubinstein encuentre un golpe.',
      pasos: [
        {
          san: 'd4 d5 Nf3 c5',
          di: 'Rubinstein abre con el peón de dama y saca el caballo. Salwe contesta con d5 y lanza su peón a c5 para pelear por el centro.',
        },
        {
          san: 'c4 e6 cxd5 exd5',
          di: 'Las blancas cambian en d5 y las negras recapturan con el peón de e. Las negras quedan con un peón en d5, en el centro: Rubinstein lo mirará con su alfil.',
          hacer: [{ marcar: ['d5'], tipo: 'objetivo' }],
        },
        {
          san: 'Nc3 Nf6 g3 Nc6',
          di: 'Cada uno saca sus caballos. Rubinstein juega g3 para poner su alfil en g2, una diagonal larga que mira hacia d5.',
        },
        {
          san: 'Bg2 cxd4 Nxd4 Qb6',
          di: 'Después de los cambios de peones en d4, la dama negra sale a b6 y ataca al caballo de d4, que ya no tiene un peón que lo proteja.',
        },
        {
          san: 'Nxc6 bxc6 O-O Be7',
          di: 'El caballo blanco cambia por el caballo de c6. Salwe recapturó con el peón de b, y su peón queda en c6: será el blanco de las blancas. Después enrocan y el alfil sale a e7.',
          hacer: [{ marcar: ['c6'], tipo: 'objetivo' }],
        },
        {
          san: 'Na4 Qb5 Be3 O-O',
          di: 'El caballo ataca a la dama negra desde a4, que se va a b5. El alfil sale a e3 y las negras enrocan: los dos reyes están a salvo.',
        },
        {
          san: 'Rc1 Bg4 f3 Be6',
          di: 'La torre llega a c1: apunta a la columna c y al peón de c6. El alfil negro sale a g4 y f3 lo obliga a irse a e6.',
          hacer: [{ flecha: ['c1', 'c6'] }],
        },
        {
          san: 'Bc5 Rfe8 Rf2 Nd7',
          di: 'El alfil blanco ataca al alfil negro de e7. La otra torre blanca baja a f2: se prepara para colocarse en la columna c, junto a la otra torre.',
        },
        {
          san: 'Bxe7 Rxe7 Qd4 Ree8',
          di: 'Cambio de alfiles. La dama blanca va a d4, un puesto central, y las negras retiran la torre a e8.',
        },
        {
          san: 'Bf1 Rec8 e3 Qb7',
          di: 'El alfil blanco se retira a f1, y e3 refuerza el centro. Las negras ponen una torre en c8 para defender el peón de c6, y la dama en b7.',
        },
        {
          san: 'Nc5 Nxc5 Rxc5 Rc7',
          di: 'El caballo de a4 salta a c5 y se cambia por el caballo negro. La torre blanca recaptura en c5 y apunta directo al peón de c6. Las negras lo protegen con la torre en c7.',
          hacer: [{ flecha: ['c5', 'c6'] }],
        },
        {
          san: 'Rfc2 Qb6 b4 a6',
          di: 'Las torres blancas se doblan en la columna c. Las negras ponen la dama en b6, y el peón de b4 protege a la torre de c5. Las negras juegan a6.',
        },
        {
          san: 'Ra5 Rb8 a3 Ra7',
          di: 'La torre se va a a5 y ataca al peón de a6. Las negras lo protegen con la torre de a7, pero esa torre ya no protege a c6. Mira dónde queda la torre: justo en la diagonal de la dama blanca.',
          hacer: [{ flecha: ['d4', 'a7'] }],
        },
        {
          san: 'Rxc6 Qxc6 Qxa7 Ra8',
          di: '¡El golpe! La torre se come el peón de c6. Si la dama negra recaptura, deja sin protección a la torre de a7, y la dama blanca se la lleva. La torre de a8 amenaza a la dama.',
          hacer: [{ flecha: ['c2', 'c6'] }, { flecha: ['d4', 'a7'] }],
        },
        {
          san: 'Qc5 Qb7',
          di: 'La dama blanca se va a c5, lejos del peligro. Las blancas tienen un peón de más y las piezas mejor colocadas.',
        },
        {
          san: 'Kf2 h5',
          di: 'El rey blanco se acerca al centro. Las negras juegan h5.',
        },
        {
          san: 'Be2 g6',
          di: 'El alfil blanco sale a e2 y las negras juegan g6, que refuerza al peón de h5.',
        },
        {
          san: 'Qd6 Qc8',
          di: 'La dama blanca va a d6 y las negras llevan la suya a c8 para estorbar a las torres blancas.',
        },
        {
          san: 'Rc5 Qb7',
          di: 'La torre vuelve a subir a c5 y la dama negra regresa a b7. Rubinstein sigue presionando.',
        },
        {
          san: 'h4 a5',
          di: 'Rubinstein juega h4, y el peón negro de a avanza hasta a5 para atacar al peón de b4.',
        },
        {
          san: 'Rc7 Qb8',
          di: 'La torre blanca se escapa a la séptima fila, la de los peones negros. La dama negra se retira a b8.',
        },
        {
          san: 'b5 a4',
          di: 'El peón blanco de b avanza a b5. Las negras empujan su peón a a4, pero está lejos de hacer daño.',
        },
        {
          san: 'b6 Ra5 b7',
          di: 'El peón sigue a b6 y luego a b7, a un paso de coronar. Las blancas amenazan convertirlo en dama, y Stockfish ve ya una ventaja enorme.',
          hacer: [{ flecha: ['b6', 'b8'] }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c34-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '1r4k1/r4ppp/pqp1b3/R2p4/1P1Q4/P3PPP1/2R4P/5BK1 w - - 1 27',
        objetivo: 'llega', pieza: 'c2', destino: 'c6', solucion: ['c2c6'],
        enunciado: 'Eres Rubinstein. El peón de c6 es débil. Si lo capturas con la torre, la dama negra tendrá un problema.',
        explicacion: 'Rxc6: la torre toma el peón. Si la dama recaptura, queda sin defensa la torre de a7.',
        pistas: { 'no-cumple-objetivo': 'Tu torre de c2 sube por la columna c hasta el peón de c6.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c34-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '1r4k1/r4ppp/p1q1b3/R2p4/1P1Q4/P3PPP1/7P/5BK1 w - - 0 28',
        objetivo: 'llega', pieza: 'd4', destino: 'a7', solucion: ['d4a7'],
        enunciado: 'Eres Rubinstein. Una torre negra no está protegida. ¡Tu dama puede ir a buscarla!',
        explicacion: 'Qxa7: la dama se lleva la torre. Es casi la única jugada buena: las otras pierden.',
        pistas: { 'no-cumple-objetivo': 'Tu dama de d4 mira una diagonal larga hasta la torre de a7.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c34-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '1q4k1/2R2p2/1P1Qb1p1/r2p3p/p6P/P3PPP1/4BK2/8 w - - 1 38',
        objetivo: 'llega', pieza: 'b6', destino: 'b7', solucion: ['b6b7'],
        enunciado: 'Eres Rubinstein. Tu peón de b6 está a dos pasos de coronar. ¡Avánzalo!',
        explicacion: 'b7: el peón queda a un paso de coronar y la ventaja es enorme.',
        pistas: { 'no-cumple-objetivo': 'Mueve el peón de b6 una casilla hacia delante.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Rubinstein y Salwe!' },
  ],
};
