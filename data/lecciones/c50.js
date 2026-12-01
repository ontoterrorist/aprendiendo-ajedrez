// Partida clásica 50: Aron Nimzowitsch – Frank Marshall, Nueva York 1927 (PGN: "Nimzowitsch, A. - Marshall, F.", evento "New York", 1927.??.??), 1-0 en 30 jugadas.
// Elección documentada: partida famosa de Nimzowitsch con una idea que un niño recuerda: una pieza tapa la diagonal de la dama (el caballo de c4) y, al moverse
// con jaque descubierto (24.Nb6+), gana material y deja al rey sin defensa.
// Fuente de las jugadas: PGN "Nimzowitsch - Move by Move" (Steve Giddins, Everyman 2014), 30 jugadas; termina en 30.Bh6 con resultado 1-0 (se declara abandono).
// Comprobado con Stockfish (prof. 18): 22.f5 (+1.8, la mejor), 24.Nb6+ (+6.9, la mejor; 24.Ne3+ es casi igual) y 30.Bh6 (mate en 4) son lo mejor en su posición.
// 21...Rxd5 deja a las negras peor (antes de esa jugada la posición estaba casi igual; 21...Nxd5 era mejor para ellas).
// Lleva el color del ganador: las blancas (lado 'w'). Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c50',
  numero: 50,
  titulo: 'Nimzowitsch – Marshall',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Nimzowitsch – Marshall',
      texto: 'Nueva York, 1927. Un caballo que tapa una diagonal y, al moverse, lanza un jaque descubierto.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c50-linea',
      titulo: 'El caballo que tapa y destapa',
      cabecera: 'Nimzowitsch – Marshall · Nueva York, 1927',
      lado: 'w',
      final: 'abandono',
      intro: 'En Nueva York, en 1927, Aron Nimzowitsch ganó con blancas a Frank Marshall en 30 jugadas. Fíjate en el caballo blanco de c4: tapa la diagonal de la dama hacia el rey negro, y cuando se mueva, ¡jaque descubierto!',
      pasos: [
        {
          san: 'c4 Nf6 d4 e6',
          di: 'Nimzowitsch empieza con el peón de c4 y lo sigue con d4: quiere el centro. Las negras sacan un caballo a f6 y juegan e6.',
        },
        {
          san: 'Nf3 c5 d5 d6',
          di: 'Las blancas sacan un caballo. Las negras atacan el centro con c5 y las blancas avanzan d5: ganan espacio y el centro queda cerrado. Con d6 las negras apoyan su peón.',
        },
        {
          san: 'Nc3 exd5 cxd5 g6',
          di: 'Las negras capturan en d5 y las blancas recapturan con el peón de c. Con g6 las negras preparan el alfil en la diagonal larga.',
        },
        {
          san: 'Nd2 Nbd7 Nc4 Nb6',
          di: 'El caballo blanco hace un viaje: f3, d2 y c4, donde ataca a d6. El caballo negro va a b6 y lo ataca. Este caballo de c4 será la estrella.',
        },
        {
          san: 'e4 Bg7 Ne3 O-O',
          di: 'El peón de e4 refuerza el centro. El caballo se retira a e3 y las negras enrocan después de poner su alfil en g7.',
        },
        {
          san: 'Bd3 Nh5 O-O Be5',
          di: 'El alfil blanco sale a d3 y las blancas enrocan. El caballo negro va a h5 para saltar luego a f4, y el alfil se centraliza en e5.',
        },
        {
          san: 'a4 Nf4 a5 Nd7',
          di: 'El peón de a avanza dos veces y echa al caballo de b6, que se retira a d7. Mientras, el caballo negro salta a f4 y ataca al alfil blanco.',
        },
        {
          san: 'Nc4 Nxd3 Qxd3 f5',
          di: 'El caballo vuelve a c4 y ataca al alfil de e5. Las negras cambian su caballo por el alfil de d3, la dama recaptura y las negras juegan f5 para atacar.',
        },
        {
          san: 'exf5 Rxf5 f4 Bd4+',
          di: 'Las blancas capturan en f5 y la torre negra recaptura. Con f4, el peón echa al alfil de e5. Este da jaque en d4.',
        },
        {
          san: 'Be3 Bxc3 Qxc3 Nf6',
          di: 'El alfil blanco bloquea el jaque desde e3. Se cambia el alfil por el caballo y la dama recaptura. El caballo negro vuelve a f6.',
        },
        {
          san: 'Qb3 Rxd5',
          di: 'La dama blanca va a b3 y mira hacia el rey por la diagonal, pero el caballo de c4 tapa el camino. La torre negra captura en d5: justo en esa diagonal.',
          hacer: [{ marcar: ['b3', 'g8'], tipo: 'zona' }, { flecha: ['b3', 'g8'] }],
        },
        {
          san: 'f5 gxf5',
          di: 'Nimzowitsch lanza el peón de f. Si las negras capturan, su rey queda con menos protección delante. Las negras aceptan.',
        },
        {
          san: 'Bg5 Rd4',
          di: 'El alfil se pone en g5 y ataca al caballo de f6. La torre negra va a d4 para atacar al caballo de c4, pero justo ahí le espera una sorpresa.',
        },
        {
          san: 'Nb6+ c4',
          di: '¡El golpe! El caballo de c4 sale con jaque descubierto: la dama de b3 da jaque al rey y además el caballo ataca a la torre de a8. Las negras tapan con el peón de c4.',
          hacer: [{ flecha: ['c4', 'b6'] }, { flecha: ['b3', 'g8'] }, { marcar: ['a8'], tipo: 'objetivo' }],
        },
        {
          san: 'Qc3 axb6',
          di: 'La dama blanca escapa del peón de c4 y ataca a la torre de d4. Las negras capturan el caballo de b6, y así su torre de d4 queda perdida.',
        },
        {
          san: 'Qxd4 Kg7',
          di: 'La dama blanca captura la torre. Ahora el caballo de f6 está clavado contra el rey por la dama, y atacado por el alfil de g5.',
        },
        {
          san: 'Rae1 bxa5',
          di: 'Nimzowitsch trae una torre a la columna e y las negras se llevan un peón de a5. Las blancas ya tienen una ventaja muy grande.',
        },
        {
          san: 'Re8 Qxe8 Qxf6+ Kg8',
          di: 'Un sacrificio de torre en e8. Si la dama la captura, la dama blanca se lleva el caballo de f6 con jaque y el rey negro tiene que ir a g8.',
        },
        {
          san: 'Bh6',
          di: 'Con Bh6, las blancas amenazan Qg7, mate. Las negras no tienen defensa y se rinden.',
          hacer: [{ flecha: ['g5', 'h6'] }, { marcar: ['g7'], tipo: 'objetivo' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c50-e1',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: 'r1bq2k1/pp5p/3p1np1/P1pr4/2N2P2/1Q2B3/1P4PP/R4RK1 w - - 0 22',
        objetivo: 'llega',
        pieza: 'f4',
        destino: 'f5',
        solucion: ['f4f5'],
        enunciado: 'Eres Nimzowitsch. Empuja tu peón de f4 para atacar el peón de g6 y abrir el camino al rey negro.',
        explicacion: 'f5: el peón ataca a g6 y deja al rey negro sin su escudo de peones.',
        pistas: { 'no-cumple-objetivo': 'Avanza el peón de f4 a f5.', 'pieza-no-corresponde': 'Usa el peón que está en f4.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c50-e2',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: 'r1bq2k1/pp5p/3p1n2/P1p2pB1/2Nr4/1Q6/1P4PP/R4RK1 w - - 2 24',
        objetivo: 'llega',
        pieza: 'c4',
        destino: 'b6',
        solucion: ['c4b6'],
        enunciado: 'Eres Nimzowitsch. Mueve el caballo de c4 con jaque descubierto y atacando a la torre de a8.',
        explicacion: 'Nb6+: tu dama da jaque al rey y el caballo ataca la torre de a8. ¡Dos cosas a la vez!',
        pistas: { 'no-cumple-objetivo': 'Lleva el caballo de c4 a b6: desde ahí ataca la torre de a8.', 'pieza-no-corresponde': 'Usa el caballo de c4.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c50-e3',
        tipo: 'mueve',
        modo: 'ajedrez',
        fen: 'r1b1q1k1/1p5p/3p1Q2/p4pB1/2p5/8/1P4PP/5RK1 w - - 1 30',
        objetivo: 'llega',
        pieza: 'g5',
        destino: 'h6',
        solucion: ['g5h6'],
        enunciado: 'Eres Nimzowitsch. Pon el alfil en la casilla desde la que amenaza el mate en g7.',
        explicacion: 'Bh6: el alfil protege g7 y amenaza Qg7, mate. Stockfish ve mate en pocas jugadas.',
        pistas: { 'no-cumple-objetivo': 'Lleva el alfil de g5 a h6.', 'pieza-no-corresponde': 'Usa el alfil que está en g5.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Nimzowitsch y Marshall!' },
  ],
};
