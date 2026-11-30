// Partida clásica 10: Levitsky – Marshall, Breslau 1912 (0-1). La "lluvia de monedas de oro": 23...Qg3!!
// Fuente de las jugadas: tools/buscar-partida.mjs sobre los PGN de la carpeta de Eric. La partida completa (46 jugadas sueltas = 23 por bando,
// hasta 23...Qg3) viene de hayes.pgn (Annotated Games, cabecera "Breslau, 1912"); "1000 Most Famous Chess Combinations" (Sukhin) confirma la jugada 23...Qg3
// y que la partida fue de Breslau 1912. Las respuestas a 24.hxg3 (Ne2#) y 24.fxg3 (Ne2+ Kh1 Rxf1#) se comprobaron con chess.js.
// La historia de las monedas de oro es una leyenda: en el texto se cuenta como tal. Las explicaciones son de Capi (originales, CC BY 4.0).

export default {
  id: 'c10',
  numero: 10,
  titulo: 'Levitsky – Marshall',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Levitsky – Marshall',
      texto: 'Breslau, 1912. La jugada más famosa de Marshall: poner la dama donde se la pueden comer.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c10-linea',
      titulo: 'La lluvia de monedas de oro',
      cabecera: 'Levitsky – Marshall · Breslau, 1912',
      lado: 'b',
      final: 'abandono',
      intro: 'Partida completa: 23 jugadas por bando y termina cuando Levitsky se rinde. Tú llevas las negras, las de Marshall. La leyenda cuenta que el público lanzó monedas de oro al tablero al ver su última jugada. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'd4 e6',
          di: 'Levitsky abre con el peón de dama. Marshall contesta e6, que prepara d5 para pelear por el centro.',
        },
        {
          san: 'e4 d5',
          di: 'Dos peones blancos ocupan el centro. Marshall los desafía con d5 y la tensión empieza.',
        },
        {
          san: 'Nc3 c5',
          di: 'Nc3 defiende e4 y presiona d5. Marshall ataca el peón de d4 con c5: pelea por el centro con los peones.',
          hacer: [{ flecha: ['c5', 'd4'] }],
        },
        {
          san: 'Nf3 Nc6',
          di: 'Sacan caballos los dos: sacar piezas pronto es una regla de oro. El caballo de c6 también presiona d4.',
        },
        {
          san: 'exd5 exd5',
          di: 'Se cambian peones y se abre la columna e. Marshall queda con un peón en d5 que tendrá que cuidar.',
        },
        {
          san: 'Be2 Nf6',
          di: 'El alfil blanco sale para poder enrocar. Marshall desarrolla su otro caballo a f6.',
        },
        {
          san: 'O-O Be7',
          di: 'Las blancas enrocan. Las negras sacan el alfil a e7 para enrocar también: los dos reyes buscan su casita.',
        },
        {
          san: 'Bg5 O-O',
          di: 'El alfil de g5 presiona al caballo de f6. Marshall enroca y pone su rey a salvo.',
        },
        {
          san: 'dxc5 Be6',
          di: 'Las blancas ganan un peón con dxc5. Marshall juega Be6, que desarrolla otra pieza y prepara recuperar el peón.',
        },
        {
          san: 'Nd4 Bxc5',
          di: 'El caballo va a d4 para cambiarse por el alfil de e6. Marshall recupera su peón con Bxc5 y su alfil mira hacia g1.',
          hacer: [{ flecha: ['c5', 'g1'] }],
        },
        {
          san: 'Nxe6 fxe6',
          di: 'El caballo se cambia por el alfil. Marshall come con el peón de f: así abre la columna f para sus torres.',
        },
        {
          san: 'Bg4 Qd6',
          di: 'El alfil ataca el peón de e6. Marshall pone la dama en d6, desde donde apunta a h2.',
          hacer: [{ flecha: ['d6', 'h2'] }],
        },
        {
          san: 'Bh3 Rae8',
          di: 'El alfil retrocede a h3 y sigue atacando e6. La torre a e8 defiende ese peón y se une a la partida.',
        },
        {
          san: 'Qd2 Bb4',
          di: 'La dama blanca va a d2. Marshall clava el caballo de c3: si se mueve, el alfil ataca a la dama.',
          hacer: [{ flecha: ['b4', 'd2'] }],
        },
        {
          san: 'Bxf6 Rxf6',
          di: 'El alfil se cambia por el caballo de f6 y Marshall recoge con la torre. Ahora varias piezas negras miran hacia el rey blanco.',
        },
        {
          san: 'Rad1 Qc5',
          di: 'La torre llega a d1 para presionar d5. Marshall mueve la dama a c5: desde ahí ve c3 y también g1, la casa del rey blanco.',
          hacer: [{ flecha: ['c5', 'g1'] }],
        },
        {
          san: 'Qe2 Bxc3',
          di: 'La dama blanca se aparta a e2. Marshall elimina al caballo de c3 con su alfil.',
        },
        {
          san: 'bxc3 Qxc3',
          di: 'Las blancas recapturan y la dama negra se come el peón de c3. Pero ojo: el peón de d5 se quedó sin defensa.',
        },
        {
          san: 'Rxd5 Nd4',
          di: 'Levitsky gana el peón de d5. Marshall salta con Nd4, que ataca la dama de e2 y vigila f3 y e2.',
          hacer: [{ flecha: ['d4', 'e2'] }],
        },
        {
          san: 'Qh5 Ref8',
          di: 'La dama blanca se va a h5. Marshall trae su otra torre a la columna f: dos torres apuntan a f2.',
          hacer: [{ flecha: ['f6', 'f2'] }],
        },
        {
          san: 'Re5 Rh6',
          di: 'Levitsky trae la torre a e5 para defenderse. Marshall responde Rh6, que ataca a la dama blanca.',
        },
        {
          san: 'Qg5 Rxh3',
          di: 'La dama escapa a g5 y Marshall se come el alfil de h3 con la torre. Quedan unas pocas jugadas para la gran sorpresa.',
        },
        {
          san: 'Rc5',
          di: 'Rc5 ataca la dama negra. Y la torre de h3 está atacada por el peón de g2. Parece que Marshall tendrá que perder material...',
          hacer: [{ flecha: ['c5', 'c3'] }, { flecha: ['g2', 'h3'] }],
        },
        {
          san: 'Qg3',
          di: '¡Qg3!! Marshall pone la dama donde la pueden comer tres piezas. Si hxg3, Ne2 es mate. Si fxg3, Ne2+ obliga a Kh1 y Rxf1 es mate. Levitsky se rindió.',
          hacer: [{ flecha: ['c3', 'g3'] }, { flecha: ['d4', 'e2'] }],
          variantes: [
            {
              nombre: '¿Y si 24.hxg3?',
              san: 'hxg3 Ne2#',
              di: 'La torre de h3 cierra la columna h y el caballo da jaque desde e2. El rey no tiene a dónde ir: mate.',
            },
          ],
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c10-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '5rk1/p1p2ppp/2Q4R/3N4/2r3q1/4P3/PP4PP/5RK1 w - - 0 1',
        objetivo: 'llega', destino: 'g6', pieza: 'c6', solucion: ['c6g6'],
        enunciado: 'Eres Marshall (aquí con blancas). Tu dama y tu torre están atacadas. ¡Pon la dama en g6!',
        explicacion: 'Si h7xg6, Ne7 es mate. Si f7xg6, Ne7+ y mate después. Nadie puede comer la dama sin perder.',
        pistas: { 'no-cumple-objetivo': 'Mueve la dama a g6, en la misma fila donde está.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c10-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '5rk1/p1p2pp1/6pR/3N4/2r3q1/4P3/PP4PP/5RK1 w - - 0 1',
        objetivo: 'mate1', solucion: ['d5e7'],
        enunciado: 'Levitsky comió la dama con el peón. Tu torre cierra la columna h. ¡Da el mate con el caballo!',
        explicacion: 'Ne7 es jaque y mate: la torre de h6 vigila h8 y h7, y el rey no tiene casillas.',
        pistas: { 'no-cumple-objetivo': 'El caballo de d5 puede dar jaque desde e7.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la jugada de las monedas de oro! A veces una dama regalada vale más que mil monedas.' },
  ],
};
