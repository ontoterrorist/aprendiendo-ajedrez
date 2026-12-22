// Partida clásica 81: Karpov – Unzicker, Olimpiada de Niza 1974 (encabezado del PGN: "Olympiad-21 Final A", fecha 1974.06.17, resultado 1-0, 45 jugadas). Ruy López cerrada.
// Elección: partida de posición muy clara para niños: Karpov coloca sus piezas con calma, cambia las suyas de sitio y, cuando todo está listo, avanza f4-f5 y gana.
// Se muestra el tramo desde la jugada 18 (después de 17.Nf1 Bd7) hasta el final, 45.fxg6; las 17 primeras jugadas salen en la intro y en la posición inicial de la línea.
// Fuente: PGN de la carpeta de Eric (curso "Grandmaster's Planning", capítulo 22, Positional Play - Middlegame Planning, parte II); jugadas normalizadas con buscar-partida.mjs.
// Lleva el color del ganador: las blancas (lado 'w'). Todos los ejercicios son de las blancas (sin voltear).
// Comprobado con Stockfish (prof. 16): 24.Ba7, 30.f4 y 44.Nh5 son la primera opción del motor en sus posiciones; tras 45.fxg6 las blancas están muy ganadoras.
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c81',
  numero: 81,
  titulo: 'Karpov – Unzicker',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Karpov – Unzicker',
      texto: 'Niza, 1974. Piezas bien colocadas, mucha paciencia y un empujón de peón a tiempo.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c81-linea',
      titulo: 'Paciencia y f4-f5',
      cabecera: 'Karpov – Unzicker · Olimpiada de Niza, 1974',
      fen: '1r3rk1/1nqbbppp/3p1n2/1ppPp3/1P2P3/2P2N1P/2B2PP1/R1BQRNK1 w - - 3 18',
      lado: 'w',
      final: 'abandono',
      intro: 'Anatoly Karpov jugó con blancas contra Wolfgang Unzicker en la Olimpiada de 1974. Empezamos en la jugada 18 de esta Ruy López, con el centro cerrado. Mira cómo Karpov prepara todo antes de empujar.',
      pasos: [
        {
          san: 'Be3 Ra8',
          di: 'El alfil sale a e3 y apunta al peón negro de c5. La torre negra se pone en la columna a, que está abierta: las dos partes quieren usarla.',
        },
        {
          san: 'Qd2 Rfc8',
          di: 'La dama sale a d2 y cuida al alfil de e3. Las negras ponen sus dos torres en las columnas a y c.',
        },
        {
          san: 'Bd3 g6',
          di: 'El alfil blanco se va a d3 y apunta al peón de b5. Las negras mueven g6: dejan libre la casilla g7 para su alfil.',
        },
        {
          san: 'Ng3 Bf8',
          di: 'El caballo de f1 va a g3: desde ahí podrá saltar a f5 o a h5. El alfil negro retrocede a f8 para defender su peón de d6.',
        },
        {
          san: 'Ra2 c4',
          di: 'La torre se mueve a a2 y deja a la otra torre libre. El peón negro avanza a c4 y ataca al alfil de d3: las negras ganan espacio, pero el alfil tiene que irse.',
        },
        {
          san: 'Bb1 Qd8',
          di: 'El alfil retrocede a b1 y desde ahí protege a la torre de a2. Las negras llevan su dama a d8.',
        },
        {
          san: 'Ba7 Ne8',
          di: 'Mira esta jugada: ¡el alfil se mete en a7, protegido por la torre de a2! Si la torre de a8 lo captura, pierde una torre por un alfil. Así la torre negra se queda casi sin casillas.',
          hacer: [{ marcar: ['a7'], tipo: 'sol' }, { flecha: ['e3', 'a7'] }],
        },
        {
          san: 'Bc2 Nc7',
          di: 'El alfil blanco vuelve a c2. El caballo negro va a c7 y protege a su torre de a8, que no puede moverse.',
        },
        {
          san: 'Rea1 Qe7',
          di: 'Las blancas ponen sus dos torres en la columna a: toda la presión es contra la torre negra. La dama negra se va a e7, y libera la casilla d8 para un caballo.',
        },
        {
          san: 'Bb1 Be8',
          di: 'Karpov no tiene prisa: mueve el alfil de un lado a otro y espera a tener todo listo. El alfil negro se pone en e8.',
        },
        {
          san: 'Ne2 Nd8',
          di: 'El caballo de g3 va a e2. El caballo negro de b7 va a d8, desde donde cuida las casillas e6 y f7.',
        },
        {
          san: 'Nh2 Bg7',
          di: 'El otro caballo blanco sale de f3 hacia h2. Así deja libre el camino al peón de f. El alfil negro se pone en g7.',
        },
        {
          san: 'f4 f6',
          di: '¡Llegó el momento! El peón de f avanza a f4 y ataca el peón de e5. Las negras lo defienden con f6, que cierra la diagonal de su alfil de g7.',
          hacer: [{ flecha: ['f2', 'f4'] }],
        },
        {
          san: 'f5 g5',
          di: 'El peón sigue a f5 y ataca al peón de g6. Las negras lo mueven a g5. Ahora el centro queda cerrado y las blancas tienen más espacio por la derecha.',
        },
        {
          san: 'Bc2 Bf7',
          di: 'El alfil de b1 va a c2 y deja libre la casilla b1. El alfil negro se pone en f7, tras el peón de f6.',
        },
        {
          san: 'Ng3 Nb7',
          di: 'El caballo de e2 pasa a g3, desde donde puede ir a h5. El caballo negro de d8 se va a b7.',
        },
        {
          san: 'Bd1 h6',
          di: 'El alfil blanco vuelve a d1 para ir a h5, justo contra el alfil de f7. Las negras mueven h6 para cuidar a su peón de g5.',
        },
        {
          san: 'Bh5 Qe8',
          di: 'El alfil llega a h5 y ataca al alfil de f7. La dama negra va a e8 para ayudar a defender esa casilla.',
          hacer: [{ flecha: ['h5', 'f7'] }],
        },
        {
          san: 'Qd1 Nd8',
          di: 'La dama blanca va a d1 y protege a su alfil de h5. El caballo negro de b7 regresa a d8 para cuidar a f7.',
        },
        {
          san: 'Ra3 Kf8',
          di: 'Karpov mueve las torres con calma. Las negras casi no tienen jugadas útiles y mueven el rey de un lado a otro.',
        },
        {
          san: 'R1a2 Kg8',
          di: 'La torre de a1 pasa a a2: las dos torres blancas siguen juntas en la columna a. El rey negro vuelve a g8.',
        },
        {
          san: 'Ng4 Kf8',
          di: 'El caballo de h2 salta a g4 y ataca los peones de h6 y f6. El rey negro vuelve a f8.',
        },
        {
          san: 'Ne3 Kg8',
          di: 'El caballo de g4 regresa a e3, para ayudar a f5 y a g4 desde un lugar seguro. Las negras siguen esperando.',
          variantes: [
            {
              nombre: 'Otra idea fuerte: Bg6',
              san: 'Bg6 Bxg6',
              di: 'Stockfish también ve muy bueno el salto del alfil a g6: si las negras lo toman, el peón de f5 recaptura en g6 y las blancas siguen con mucha ventaja.',
            },
          ],
        },
        {
          san: 'Bxf7+ Nxf7',
          di: 'Karpov cambia su alfil por el alfil negro de f7, con jaque. Así quita a un defensor del rey. El caballo de d8 recaptura.',
        },
        {
          san: 'Qh5 Nd8',
          di: 'La dama sale a h5 y ataca al caballo de f7, que tiene que retirarse a d8.',
        },
        {
          san: 'Qg6 Kf8',
          di: 'La dama entra en g6 protegida por el peón de f5 y ataca a la dama negra. El rey negro se pone en f8.',
          hacer: [{ marcar: ['g6'], tipo: 'sol' }],
        },
        {
          san: 'Nh5 Qxg6',
          di: 'El caballo salta a h5, ataca al alfil de g7 y deja la dama de g6 con la protección del peón. Las negras cambian damas.',
          hacer: [{ flecha: ['g3', 'h5'] }],
        },
        {
          san: 'fxg6',
          di: 'El peón de f5 recaptura y queda en g6, muy incómodo para las negras. Con el caballo de h5 contra el alfil de g7, las blancas ganan: las negras abandonan.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c81-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1rq1bk1/1n1b1p1p/3p1np1/1p1Pp3/1Pp1P3/2P1BNNP/R2Q1PP1/1B2R1K1 w - - 2 24',
        objetivo: 'llega', pieza: 'e3', destino: 'a7', solucion: ['e3a7'],
        enunciado: 'Tu torre de a2 protege la casilla a7. ¡Lleva el alfil de e3 hasta allí!',
        explicacion: 'Ba7: el alfil queda protegido y la torre negra casi no puede moverse.',
        pistas: { 'no-cumple-objetivo': 'El alfil de e3 va en diagonal hasta la casilla a7.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c81-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1rnb1k1/B1n1qpbp/3p2p1/1p1Pp3/1Pp1P3/2P4P/R2QNPPN/RB4K1 w - - 14 30',
        objetivo: 'llega', pieza: 'f2', destino: 'f4', solucion: ['f2f4'],
        enunciado: 'Las piezas blancas ya están listas. Avanza el peón de f dos pasos y ataca el centro.',
        explicacion: 'f4 ataca el peón de e5 y abre el plan de Karpov por el lado del rey.',
        pistas: { 'no-cumple-objetivo': 'El peón de f2 avanza dos casillas, hasta f4.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c81-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r1rnqk2/B1n3b1/3p1pQp/1p1PpPp1/1Pp1P3/R1P1N1NP/R5P1/6K1 w - - 4 44',
        objetivo: 'llega', pieza: 'g3', destino: 'h5', solucion: ['g3h5'],
        enunciado: 'Tu dama ataca a la dama negra. Con el caballo de g3 amenaza al alfil de g7.',
        explicacion: 'Nh5 ataca al alfil de g7. Si las negras cambian damas, fxg6 y ganas.',
        pistas: { 'no-cumple-objetivo': 'El caballo de g3 salta a la casilla h5.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Karpov y Unzicker!' },
  ],
};
