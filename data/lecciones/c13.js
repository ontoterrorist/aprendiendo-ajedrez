// Partida clásica 13: Botvinnik – Capablanca, torneo AVRO (Países Bajos) 1938 (1-0, 41 jugadas). Defensa Nimzoindia.
// Fuente de las jugadas: "Chess Strategy - Move by Move" (Adam Hunt, Everyman 2013, PGN; cabecera: AVRO, Holland, 1938, 1-0), buscada con
// tools/buscar-partida.mjs. La combinación final (30.Ba3 ... 34.e7) coincide con "1000 Most Famous Chess Combinations" (Sukhin).
// Se muestran las primeras 29 jugadas; la combinación se resuelve en los ejercicios. Un motor (Stockfish) confirma 30.Ba3 como mejor jugada.
// Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c13',
  numero: 13,
  titulo: 'Botvinnik – Capablanca',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Botvinnik – Capablanca',
      texto: 'Torneo AVRO, Países Bajos, 1938. Un caballo que se sacrifica y una dama que no llega a tiempo.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c13-linea',
      titulo: 'El golpe de Botvinnik',
      cabecera: 'Botvinnik – Capablanca · AVRO, 1938',
      lado: 'w',
      intro: 'Botvinnik lleva las blancas contra el gran Capablanca. La partida completa duró 41 jugadas y ganó él. Aquí ves las primeras 29, hasta la posición del golpe decisivo, que resolverás tú después.',
      pasos: [
        {
          san: 'd4 Nf6',
          di: 'Botvinnik abre con el peón de dama. Capablanca saca el caballo a f6: sale a jugar y vigila las casillas e4 y d5.',
        },
        {
          san: 'c4 e6',
          di: 'Las blancas ganan espacio con c4. Con e6, las negras abren camino a su alfil de f8 y se preparan para jugar bien en el centro.',
        },
        {
          san: 'Nc3 Bb4',
          di: 'El caballo vigila e4 y d5. Capablanca clava el caballo con Bb4: así empieza la Defensa Nimzoindia.',
          hacer: [{ flecha: ['b4', 'c3'] }],
        },
        {
          san: 'e3 d5',
          di: 'e3 abre el camino al alfil de f1 y prepara el enroque. Las negras reclaman su parte del centro con d5.',
        },
        {
          san: 'a3 Bxc3+',
          di: 'a3 le pregunta al alfil: ¿te cambias? Capablanca cambia su alfil por el caballo y da jaque.',
        },
        {
          san: 'bxc3 c5',
          di: 'Las blancas quedan con peones doblados en la columna c: parece un defecto, pero tienen el par de alfiles y un centro fuerte. c5 ataca ese centro.',
        },
        {
          san: 'cxd5 exd5',
          di: 'Se cambian peones y el centro se abre. Las negras tienen peones en c5 y d5; las blancas preparan sus piezas para atacar ese centro.',
        },
        {
          san: 'Bd3 O-O',
          di: 'El alfil sale a d3 y apunta hacia el flanco del rey negro. Las negras enrocan para poner su rey a salvo.',
        },
        {
          san: 'Ne2 b6',
          di: 'El caballo va a e2: no tapa al alfil y protege c3 y d4. Las negras preparan Ba6 para cambiar el alfil de d3.',
        },
        {
          san: 'O-O Ba6',
          di: 'Las blancas enrocan. Ba6 ataca al alfil de d3: Capablanca quiere cambiarlo, porque es el que más molesta a su rey.',
          hacer: [{ flecha: ['a6', 'd3'] }],
        },
        {
          san: 'Bxa6 Nxa6',
          di: 'Se cambian los alfiles. El caballo negro queda en a6, al borde del tablero y lejos del rey.',
        },
        {
          san: 'Bb2 Qd7',
          di: 'El otro alfil sale a b2 y mira la gran diagonal. La dama negra va a d7 para enlazar sus torres.',
        },
        {
          san: 'a4 Rfe8',
          di: 'El peón a4 gana espacio en el flanco de dama. Las negras ponen una torre en e8, frente al peón de e3.',
        },
        {
          san: 'Qd3 c4',
          di: 'Las negras avanzan c4 y atacan a la dama. Ganan espacio, pero le dan a las blancas un plan claro: romper en el centro con e4.',
        },
        {
          san: 'Qc2 Nb8',
          di: 'La dama se retira a c2. Capablanca reagrupa su caballo: Nb8 lo lleva a c6, un puesto mejor. A veces hay que retroceder para avanzar.',
        },
        {
          san: 'Rae1 Nc6',
          di: 'La torre de a1 va a e1 y apoya la ruptura e4. El caballo negro llega a c6, aunque perdió varias jugadas en el viaje.',
        },
        {
          san: 'Ng3 Na5',
          di: 'El caballo blanco pasa a g3 y mira hacia el rey negro. El caballo negro se va a a5, al borde: ¡lejos del rey, que lo va a necesitar!',
        },
        {
          san: 'f3 Nb3',
          di: 'f3 prepara e4. El caballo negro salta a b3, muy lejos del rey blanco. Guarda ese dato: las piezas negras andan por el flanco de dama.',
          hacer: [{ marcar: ['b3'], tipo: 'zona' }],
        },
        {
          san: 'e4 Qxa4',
          di: 'e4 es la gran ruptura: Botvinnik abre el centro mientras las piezas negras andan lejos. Capablanca gana un peón con la dama, pero se aleja del rey.',
          hacer: [{ marcar: ['e4'], tipo: 'objetivo' }],
        },
        {
          san: 'e5 Nd7',
          di: 'El peón e5 empuja al caballo de f6, que se va a d7. Las blancas ganan espacio y sus piezas apuntan al flanco del rey.',
        },
        {
          san: 'Qf2 g6',
          di: 'La dama va a f2, lista para apoyar el avance f4-f5. Las negras juegan g6: cubren f5 y h5, pero aflojan su enroque.',
        },
        {
          san: 'f4 f5',
          di: 'f4 apoya al peón de e5. Capablanca frena el avance con f5 y salta dos casillas, justo al lado del peón blanco. ¿Qué puede pasar ahora?',
        },
        {
          san: 'exf6 Nxf6',
          di: '¡Captura al paso! El peón de e5 come al peón negro que acaba de saltar, como si hubiera dado solo un paso. Las negras recapturan con el caballo.',
          hacer: [{ flecha: ['e5', 'f6'] }],
        },
        {
          san: 'f5 Rxe1',
          di: 'f5 ataca a g6 y abre más la columna e. Las torres se cambian: la de e8 toma a la blanca de e1.',
        },
        {
          san: 'Rxe1 Re8',
          di: 'Las blancas recapturan y la otra torre negra vuelve a e8, para pelear por la columna e.',
        },
        {
          san: 'Re6 Rxe6',
          di: 'Re6 ofrece el cambio de torres. Si las negras aceptan, un peón blanco llegará a e6 como una cuña que encierra al rey negro.',
          hacer: [{ marcar: ['e6'], tipo: 'objetivo' }],
        },
        {
          san: 'fxe6 Kg7',
          di: 'El peón de e6 está listo para avanzar a e7. El rey negro se pone en g7, cerca del caballo de f6 al que debe defender.',
        },
        {
          san: 'Qf4 Qe8',
          di: 'La dama blanca sube a f4 y presiona al caballo de f6. Las negras llevan su dama a e8 para vigilar la casilla e7.',
        },
        {
          san: 'Qe5 Qe7',
          di: 'Qe5 domina el centro y amenaza a f6. Qe7 defiende, pero mira: el caballo de b3 está lejos de su rey, y el alfil de b2 tiene un golpe preparado.',
          hacer: [{ marcar: ['e7', 'g7'], tipo: 'zona' }],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c13-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '8/p3q1kp/1p2Pnp1/3pQ3/2pP4/1nP3N1/1B4PP/6K1 w - - 5 30',
        objetivo: 'llega', pieza: 'b2', destino: 'a3', solucion: ['b2a3'],
        enunciado: 'Desvía a la dama negra: ¡ataca a la dama con el alfil!',
        explicacion: 'Ba3 ataca a la dama de e7. Si captura, abandona la defensa de su rey.',
        pistas: { 'no-cumple-objetivo': 'El alfil de b2 va a a3 y mira la diagonal hasta e7.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c13-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '8/p5kp/1p2Pnp1/3pQ3/2pP4/qnP3N1/6PP/6K1 w - - 0 31',
        objetivo: 'llega', pieza: 'g3', destino: 'h5', solucion: ['g3h5'],
        enunciado: 'La dama negra se fue a a3. ¡Sacrifica el caballo con jaque!',
        explicacion: 'Nh5+ abre la columna g: tras gxh5, Qg5+ y Qxf6+ ganan.',
        pistas: { 'no-cumple-objetivo': 'El caballo de g3 salta a h5 dando jaque.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c13-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '5k2/p6p/1p2Pn2/3p2Qp/2pP4/qnP5/6PP/6K1 w - - 2 33',
        objetivo: 'captura', destino: 'f6', solucion: ['g5f6'],
        enunciado: 'El rey negro está en f8. ¡Gana el caballo con jaque!',
        explicacion: 'Qxf6+ y luego e7: el peón de e6 amenaza a todo. Ganaron las blancas.',
        pistas: { 'no-cumple-objetivo': 'Tu dama de g5 puede capturar el caballo de f6.' },
      },
    },
    { tipo: 'premio', texto: '¡Hiciste el golpe de Botvinnik! Un sacrificio a tiempo vale más que un peón.' },
  ],
};
