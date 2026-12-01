// Partida clásica 85: Kasparov – Karpov, match por el título mundial 1984-85 (encabezado del PGN: "30th World Championship", fecha 1984.12.12, 1-0, 41 jugadas). Defensa India de dama.
// Elección: del match 1984-85 hay muchas tablas largas y varias victorias; entre las victorias de Kasparov con blancas la de 1984.12.12 es la más corta y clara (41 jugadas) y enseña el ataque con el peón de h:
// h4-h5 y hxg6 abren la columna h, y después las blancas ganan peones. No es la 11.ª partida de 1985 (esa es de otro lote). La fuente no trae el número de partida; no se dice en la lección.
// Se muestran las jugadas 15 a 41 (la línea parte de la posición tras 14...f5; las jugadas 1 a 14 son 1.d4 Nf6 2.c4 e6 3.Nf3 b6 4.Nc3 Bb7 5.a3 d5 6.cxd5 Nxd5 7.Qc2 Nd7 8.Nxd5 exd5 9.Bg5 f6 10.Bf4 c5 11.g3 g6 12.h4 Qe7 13.Bg2 Bg7 14.h5 f5).
// El PGN termina en 41.g5 (1-0): no se declara 'abandono' porque la fuente no dice cómo acabó y Stockfish ve solo +2 para las blancas en esa posición.
// Fuente: PGN de la carpeta de Eric (Mega Training Pack, World Championships Matches 1896 to 2012, "1984 World Championship.pgn"); jugadas normalizadas con buscar-partida.mjs.
// Comprobado con Stockfish (prof. 16): 22.hxg6 es la mejor (+2.90; con 22.O-O solo +0.5); 33.Qxf5 es la mejor (+1.32); 39.Qxd4 es casi la mejor (+1.20 frente a +1.27).
// Lleva el color del ganador: las blancas (lado 'w'). Todos los ejercicios son de las blancas (sin voltear).
// Las jugadas son las de la partida; las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c85',
  numero: 85,
  titulo: 'Kasparov – Karpov',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Kasparov – Karpov',
      texto: 'Moscú, 1984. Un peón de h que abre la columna y una dama que se come peones.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c85-linea',
      titulo: 'El peón de h abre la puerta',
      cabecera: 'Kasparov – Karpov · match por el título mundial, 1984-85',
      fen: 'r3k2r/pb1nq1bp/1p4p1/2pp1p1P/3P1B2/P4NP1/1PQ1PPB1/R3K2R w KQkq - 0 15',
      lado: 'w',
      intro: 'Garry Kasparov jugó con blancas contra Anatoly Karpov en el match por el título mundial de 1984-85, y ganó. Empezamos en la jugada 15 de una Defensa India de dama y vemos hasta la jugada 41. Mira el peón de h.',
      pasos: [
        {
          san: 'Qd2 Bf6',
          di: 'La dama blanca se va a d2 y protege al alfil de f4. El alfil negro sale a f6, presiona el peón de d4 y mira hacia las casillas blancas del flanco del rey.',
        },
        {
          san: 'Rc1 Rc8',
          di: 'La torre blanca se pone en la columna c, frente al peón de c5. Las negras ponen también una torre en esa columna.',
        },
        {
          san: 'Rc3 Rc6',
          di: 'La torre sube a c3 para pasar a la tercera fila. La torre negra se pone en c6 y cuida el centro.',
        },
        {
          san: 'Re3 Re6',
          di: 'La torre blanca va a e3 y ataca la dama de e7 por la columna e. La torre negra se pone en e6 para tapar el ataque.',
        },
        {
          san: 'Rxe6 Qxe6',
          di: 'Se cambian las torres. Después de este cambio las blancas tienen un caballo que puede saltar a g5.',
        },
        {
          san: 'Ng5 Qe7',
          di: 'El caballo salta a g5 y ataca a la dama negra de e6. La dama retrocede a e7. El caballo en g5 apoya el ataque contra el flanco del rey.',
          hacer: [{ flecha: ['f3', 'g5'] }],
        },
        {
          san: 'dxc5 Nxc5',
          di: 'El peón de d4 captura el peón de c5. El caballo negro recaptura. Ahora el peón blanco de h5 está listo para actuar.',
          variantes: [
            {
              nombre: 'Más tranquilo: O-O',
              san: 'O-O h6',
              di: 'Enrocar es más tranquilo. Stockfish ve que así la ventaja blanca es pequeña, mucho menor que con hxg6.',
            },
          ],
        },
        {
          san: 'hxg6 d4',
          di: '¡El peón de h5 captura en g6! Abre la columna h para las torres. Stockfish ve esta captura como la mejor. Las negras empujan d4 y ganan espacio.',
          hacer: [{ flecha: ['h5', 'g6'] }, { marcar: ['g6'], tipo: 'x' }],
        },
        {
          san: 'g7 Bxg7',
          di: 'El peón de g6 avanza a g7 y ataca la torre de h8. El alfil negro captura el peón y cuida la torre.',
        },
        {
          san: 'Bxb7 Qxb7',
          di: 'El alfil de g2 captura al alfil negro de b7. La dama negra recaptura. Ahora la dama negra mira por la diagonal larga hacia la torre de h1.',
          hacer: [{ flecha: ['b7', 'h1'] }],
        },
        {
          san: 'f3 Qd5',
          di: 'El peón de f3 cierra la diagonal y protege la torre. La dama negra se pone en d5, en el centro.',
        },
        {
          san: 'Rxh7 Rxh7',
          di: 'La torre blanca captura el peón de h7. La torre negra la recaptura.',
        },
        {
          san: 'Nxh7 Qb3',
          di: 'El caballo de g5 recaptura en h7 y las blancas ganan un peón con los cambios. La dama negra se va a b3 y presiona el peón de b2.',
          hacer: [{ marcar: ['h7'], tipo: 'x' }],
        },
        {
          san: 'Bd6 Ne6',
          di: 'El alfil blanco se pone en d6 y ataca al caballo de c5. El caballo se retira a e6.',
        },
        {
          san: 'Ng5 Bh6',
          di: 'El caballo vuelve a g5 y ataca al caballo de e6. El alfil negro va a h6 y ataca al caballo de g5, con la dama blanca detrás.',
        },
        {
          san: 'Bf4 Bxg5',
          di: 'El alfil blanco regresa a f4 y protege al caballo de g5, y tapa la diagonal del alfil negro. El alfil negro captura el caballo.',
        },
        {
          san: 'Bxg5 Nxg5',
          di: 'El alfil recaptura en g5. El caballo negro captura el alfil y se cambian las piezas menores.',
        },
        {
          san: 'Qxg5 Qxb2',
          di: 'La dama blanca recaptura en g5 y ataca el peón de f5. La dama negra captura el peón de b2.',
        },
        {
          san: 'Qxf5 Qc1+',
          di: 'La dama blanca captura el peón de f5 y se lleva otro peón. La dama negra da jaque en c1. Stockfish ve a Qxf5 como la mejor.',
          hacer: [{ marcar: ['f5'], tipo: 'x' }],
        },
        {
          san: 'Kf2 Qe3+',
          di: 'El rey blanco sale a f2. La dama negra le da otro jaque desde e3.',
        },
        {
          san: 'Kf1 Qc1+',
          di: 'El rey se va a f1. La dama negra vuelve a dar jaque en c1.',
        },
        {
          san: 'Kg2 Qxa3',
          di: 'El rey blanco llega a g2, a un lugar seguro. La dama negra captura el peón de a3. Ya no quedan más jaques.',
        },
        {
          san: 'Qh5+ Kd7',
          di: 'La dama blanca da jaque desde h5. El rey negro sale a d7.',
        },
        {
          san: 'Qg4+ Kc6',
          di: 'La dama blanca vuelve a dar jaque en g4. El rey negro se va a c6.',
        },
        {
          san: 'Qxd4 b5',
          di: 'La dama blanca captura el peón de d4. Las negras responden empujando el peón de b5.',
          hacer: [{ marcar: ['d4'], tipo: 'x' }],
        },
        {
          san: 'g4 b4',
          di: 'El peón de g3 avanza a g4. El peón negro de b5 avanza a b4. Las blancas tienen más peones juntos en el flanco del rey.',
        },
        {
          san: 'g5',
          di: 'El peón blanco sigue a g5. Stockfish ve ventaja para las blancas. La fuente termina aquí.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c85-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '4k2r/pb2q2p/1p3bp1/2np1pNP/5B2/P5P1/1P1QPPB1/4K2R w Kk - 0 22',
        objetivo: 'captura', destino: 'g6', solucion: ['h5g6'],
        enunciado: 'Tu peón de h5 puede capturar en g6 y abrir la columna h. ¡Hazlo!',
        explicacion: 'hxg6 abre la columna h. Stockfish la ve como la mejor.',
        pistas: { 'no-cumple-objetivo': 'El peón de h5 captura en diagonal, en g6.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c85-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '4k3/p7/1p6/5pQ1/3p4/P4PP1/1q2P3/4K3 w - - 0 33',
        objetivo: 'captura', destino: 'f5', solucion: ['g5f5'],
        enunciado: 'Hay un peón negro suelto en f5. ¡Cómelo con la dama!',
        explicacion: 'Qxf5 gana un peón. Stockfish la ve como la mejor jugada.',
        pistas: { 'no-cumple-objetivo': 'Tu dama de g5 captura un peón que está al lado, en f5.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c85-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '8/p7/1pk5/8/3p2Q1/q4PP1/4P1K1/8 w - - 4 39',
        objetivo: 'captura', destino: 'd4', solucion: ['g4d4'],
        enunciado: 'El peón negro de d4 está solo. ¡Cápturalo con tu dama!',
        explicacion: 'Qxd4 gana otro peón. Stockfish la ve casi tan buena como la mejor.',
        pistas: { 'no-cumple-objetivo': 'Tu dama de g4 va por la fila 4 hasta el peón de d4.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Kasparov y Karpov!' },
  ],
};
