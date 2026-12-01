// Partida clásica 54: Euwe – Alekhine, match por el Campeonato del Mundo, Holanda 1935, 1-0 en 41 jugadas.
// Cabecera PGN: Event "13. World Championship Match, Holland", Round "14", Date 1935.??.??, anotada por Garry Kasparov. Defensa india de rey con 4.Bf4 Nh5.
// Elección documentada: entre las partidas del match que están en los PGN de Eric (Kasparov "My Great Predecessors 2": rondas 7, 12 y 14 con victoria de Euwe;
// McDonald "Chess Secrets": la 2ª) me quedo con esta por una idea que un niño recuerda: 10.Rxh7!, una torre "regalada" en h7 que no se puede tomar
// (si 10...Kxh7, 11.Qh5+ Kg8 12.Bxg6 y las blancas ganan, +6 según Stockfish).
// DUDA: con los datos disponibles no puedo demostrar que sea "la más célebre" del match; lo informo. La numeración de ronda del PGN (14) no la uso en el texto.
// Fuente de las jugadas: PGN de Eric, Everyman e-books / Garry Kasparov / "My Great Predecessors - Part 2 [Everyman 2003].pgn" (81 semijugadas).
// Se cortan las primeras 22 jugadas (la fuente llega a 41.Qe7); sin `final`. Comprobado con Stockfish (prof. 18): 10.Rxh7 es casi la mejor (+2,5 contra +2,8 de cxd5),
// 14.bxc3 es la única buena (+3,0; 14.Kf1 deja -4,5), 18.Rc7 es la mejor (+3,9). Al final de la línea las blancas están a +3,7.
// Lleva el color del ganador: blancas (lado 'w'). Los textos de Capi son originales (CC BY 4.0).

export default {
  id: 'c54',
  numero: 54,
  titulo: 'Euwe – Alekhine',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Euwe – Alekhine',
      texto: 'Match por el título mundial, 1935. Una torre regalada que no se puede tomar.',
      estado: 'contento',
    },
    {
      tipo: 'linea',
      id: 'c54-linea',
      titulo: 'La torre de h7',
      cabecera: 'Euwe – Alekhine · Match por el Campeonato del Mundo, Holanda, 1935',
      lado: 'w',
      intro: 'En el match de 1935, Max Euwe jugó con blancas contra Alexander Alekhine y ganó (1-0 en la fuente). Vemos las primeras 22 jugadas, de las 41 que trae la fuente. ¡Fíjate en la torre de h7!',
      pasos: [
        {
          san: 'd4 Nf6 c4 g6',
          di: 'Euwe abre con d4 y c4 para ganar espacio. Alekhine saca el caballo y prepara su alfil en g7: es una defensa muy conocida.',
        },
        {
          san: 'Nc3 d5',
          di: 'Nc3 vigila el centro y Alekhine lo desafía con d5: el peón negro presiona sobre c4.',
        },
        {
          san: 'Bf4 Nh5',
          di: 'El alfil sale por f4. Alekhine lo ataca con el caballo desde h5: quiere cambiarlo.',
          hacer: [{ flecha: ['h5', 'f4'] }],
        },
        {
          san: 'Be5 f6',
          di: 'El alfil blanco va a e5, pero el peón de f6 lo ataca. Las negras ganan espacio con esa jugada.',
        },
        {
          san: 'Bg3 Nxg3',
          di: 'Bg3 ofrece cambiar el alfil por el caballo. Alekhine acepta.',
        },
        {
          san: 'hxg3 c6',
          di: 'Euwe recaptura con el peón de h. ¡Ahora su torre de h1 ve la columna h abierta y apunta al peón de h7!',
          hacer: [{ flecha: ['h1', 'h7'] }],
        },
        {
          san: 'e3 Bg7 Bd3 O-O',
          di: 'Euwe protege su centro y saca el alfil a d3. Alekhine enroca, y su rey queda justo al lado del peón de h7.',
        },
        {
          san: 'Rxh7',
          di: '¡Torre a h7! Alekhine no puede tomarla sin problemas. Según Stockfish es casi la mejor jugada de las blancas.',
          hacer: [{ marcar: ['h7'], tipo: 'sol' }],
          variantes: [
            {
              nombre: 'Si el rey toma la torre',
              san: 'Kxh7 Qh5+ Kg8 Bxg6',
              di: 'Si el rey toma la torre, viene Qh5+ y el alfil de d3 captura en g6: las blancas quedan ganando por mucho (Stockfish ve seis peones de ventaja).',
            },
          ],
        },
        {
          san: 'f5 Rh1',
          di: 'f5 tapa la diagonal del alfil blanco: ahora sí amenaza Kxh7. Euwe retira la torre a h1 y se queda con un peón de más.',
        },
        {
          san: 'e5 dxe5',
          di: 'Las negras abren el centro con e5, y Euwe toma el peón.',
        },
        {
          san: 'Bxe5 Nf3',
          di: 'El alfil negro toma el peón de e5. Euwe saca su caballo a f3 y lo ataca.',
        },
        {
          san: 'Bxc3+',
          di: 'Alekhine cambia su alfil por el caballo de c3, con jaque.',
          variantes: [
            {
              nombre: 'Mover el rey es un error',
              san: 'Kf1 Bg7',
              di: 'Si Euwe mueve el rey en vez de recapturar, las negras quedan mucho mejor (Stockfish: más de cuatro peones). Hay que tomar el alfil.',
            },
          ],
        },
        {
          san: 'bxc3 Qf6',
          di: 'Euwe recupera con el peón de b: sus peones de c quedan doblados. La dama negra ataca ese peón desde f6.',
        },
        {
          san: 'cxd5 Qxc3+',
          di: 'Euwe toma el peón de d5 y deja el de c3 sin defensa. La dama negra se lo come con jaque.',
        },
        {
          san: 'Kf1 Qf6',
          di: 'El rey blanco va a f1: ya no podrá enrocar. La dama negra vuelve a f6.',
        },
        {
          san: 'Rc1 cxd5',
          di: 'La torre blanca se pone en c1 y ataca el peón de c6. Alekhine toma en d5 con ese peón, y la columna c queda libre para las torres.',
        },
        {
          san: 'Rc7 Nd7',
          di: '¡La torre entra a c7, a la séptima fila! Allí ataca el peón de b7. Según Stockfish es la mejor jugada. Alekhine saca el caballo a d7.',
          hacer: [{ flecha: ['c1', 'c7'] }],
        },
        {
          san: 'Bb5 Qd6',
          di: 'Bb5 ataca el caballo de d7. La dama negra se pone en d6 para atacar a la torre de c7.',
        },
        {
          san: 'Rc4 Nf6',
          di: 'La torre se aparta a c4, y el caballo negro vuelve a f6 para defender su rey.',
        },
        {
          san: 'Rch4 Qc5',
          di: '¡Dos torres en la columna h! Las dos apuntan hacia el rey negro. La dama negra ataca el alfil de b5.',
          hacer: [{ marcar: ['h1', 'h4'], tipo: 'luz' }],
        },
        {
          san: 'Ba4 Qc3',
          di: 'El alfil se pone a salvo en a4. Euwe tiene una gran ventaja: Stockfish ve más de tres peones. Cortamos aquí la línea: Euwe ganó la partida.',
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c54-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rnbq1rk1/pp2p1bp/2p2pp1/3p4/2PP4/2NBP1P1/PP3PP1/R2QK1NR w KQ - 3 10',
        objetivo: 'captura', pieza: 'h1', destino: 'h7', solucion: ['h1h7'],
        enunciado: 'Eres Euwe. Tu torre ve el peón de h7. ¡Captúralo, aunque parezca que la pierdes!',
        explicacion: 'Rxh7! Si el rey toma, Qh5+ y el alfil de d3 atacan: ganas.',
        pistas: { 'no-cumple-objetivo': 'La torre de h1 sube por la columna h hasta h7.', 'pieza-no-corresponde': 'Usa la torre de h1.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c54-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rnbq1rk1/pp6/2p3p1/3p1p2/2P5/2bBPNP1/PP3PP1/R2QK2R w Q - 0 14',
        objetivo: 'captura', pieza: 'b2', destino: 'c3', solucion: ['b2c3'],
        enunciado: 'El alfil negro dio jaque desde c3. ¡Recupera tu pieza con el peón de b2!',
        explicacion: 'bxc3 elimina al alfil. Mover el rey en vez de capturar sería un grave error.',
        pistas: { 'no-cumple-objetivo': 'El peón de b2 captura en diagonal, en c3.', 'pieza-no-corresponde': 'Usa el peón de b2.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'c54-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'rnb2rk1/pp6/5qp1/3p1p2/8/3BPNP1/P4PP1/2RQ1K1R w - - 0 18',
        objetivo: 'llega', pieza: 'c1', destino: 'c7', solucion: ['c1c7'],
        enunciado: 'La columna c está libre. ¡Lleva tu torre de c1 a la séptima fila, a c7!',
        explicacion: 'Rc7: una torre en la séptima fila ataca peones y molesta al rey.',
        pistas: { 'no-cumple-objetivo': 'La torre de c1 sube por la columna c hasta c7.', 'pieza-no-corresponde': 'Mueve la torre de c1.' },
      },
    },
    { tipo: 'premio', texto: '¡Ya conoces la partida de Euwe y Alekhine!' },
  ],
};
