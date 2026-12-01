// Superaventura 26: Ventaja de espacio.
// Idea: tener peones avanzados que controlan casillas del campo rival. Ventajas: mis piezas se mueven bien y las del rival se estorban.
// Riesgos (dichos en la lección): los peones adelantados no pueden volver y hay que cuidarlos; el que tiene menos espacio quiere cambiar piezas para respirar.
// Partida real: Fischer – Barczay, Interzonal de Sousse, 1967 (ronda 1), 1-0 en 24 jugadas. Cabecera tomada del PGN
// (Event "Interzonal-07+", Site "Sousse", Date 1967.10.16). Jugadas de "Marin, Mihail - Learn from Fischer (2020).pgn" (carpeta de Eric).
// Se muestra desde la jugada 14 (14.e5) hasta la 21 (21...c5), cortada ahí a propósito: después viene un truco (22.Ba5) que no
// enseña nada de espacio. Las jugadas reales del fragmento comprobadas con Stockfish: e5 (mejor), Nbd2 (a 0,04 de la mejor), Bc2 (mejor),
// b3 (mejor), e6 (empata la mejor), Rxe6 (mejor). Lleva el color del ganador: blancas.
// Los ejercicios salen de posiciones de esa partida, con blancas al mover.

const ANTES_DE_E5 = 'r1bq1rk1/2p1bppp/pn3n2/1p1p4/3PP3/1B3N1P/PP3PP1/RNBQR1K1 w - - 0 14';
const DESPUES_DE_E5 = 'r1bq1rk1/2p1bppp/pn3n2/1p1pP3/3P4/1B3N1P/PP3PP1/RNBQR1K1 w - - 0 14';

export default {
  id: 's26',
  numero: 26,
  titulo: 'Ventaja de espacio',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Ventaja de espacio',
      texto: 'Más casillas para mis piezas y menos para las del rival. ¡Aprende a ganar espacio!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: DESPUES_DE_E5,
      modo: 'suelta',
      pasos: [
        { di: 'Mira mis peones blancos de d4 y e5. Ya pasaron la mitad del tablero.', hacer: [{ marcar: ['d4', 'e5'], tipo: 'sol' }] },
        { di: 'Mi peón de e5 vigila d6 y f6. Las piezas negras no pueden pisar ahí.', hacer: [{ limpiar: true }, { marcar: ['d6', 'f6'], tipo: 'zona' }, { flecha: ['e5', 'd6'] }, { flecha: ['e5', 'f6'] }] },
        { di: 'Su caballo de f6 ya está atacado. Con poco espacio, no tiene dónde estar tranquilo.', hacer: [{ limpiar: true }, { marcar: ['f6'], tipo: 'x' }, { flecha: ['e5', 'f6'] }] },
        { di: 'Eso es una ventaja de espacio: mis piezas se mueven bien y las suyas se estorban.', hacer: [{ limpiar: true }] },
        { di: 'Ojo: mis peones adelantados no pueden volver atrás. Si los atacan, hay que cuidarlos.', hacer: [{ marcar: ['e5'], tipo: 'pista' }] },
        { di: 'Y el que tiene menos espacio querrá cambiar piezas para respirar. ¡Tú no lo ayudes!', hacer: [{ limpiar: true }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's26-e1', tipo: 'mueve', modo: 'ajedrez', fen: ANTES_DE_E5,
        objetivo: 'llega', pieza: 'e4', destino: 'e5', solucion: ['e4e5'],
        enunciado: '¡Gana espacio! Avanza tu peón de e4 hasta e5.',
        explicacion: 'e5 vigila d6 y f6 y ataca al caballo de f6.',
        pistas: {
          'pieza-no-corresponde': 'Busca el peón blanco de la columna e: da un paso adelante.',
          'no-cumple-objetivo': 'El peón de e4 avanza una casilla, hasta e5.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's26-e2', tipo: 'toca', modo: 'ajedrez', fen: DESPUES_DE_E5,
        objetivo: 'toca', acepta: { lista: ['f6', 'b6', 'd5'] }, solucion: ['f6'],
        enunciado: 'Tu peón de e5 ataca a una pieza negra. Tócala.',
        explicacion: 'El peón de e5 ataca al caballo de f6 y le quita su casilla.',
        pistas: { 'toca-otra': 'Un peón ataca en diagonal, hacia adelante. Mira a los lados de e5.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Usa tu espacio',
      ejercicios: [
        {
          id: 's26-e3', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1bq1rk1/2p1bppp/pn6/1p1pP3/3Pn3/1B3N1P/PP3PP1/RNBQR1K1 w - - 1 15',
          objetivo: 'llega', pieza: 'b1', destino: 'd2', solucion: ['b1d2'],
          enunciado: 'El caballo negro de e4 se metió en tu campo. ¡Atácalo con el caballo de b1!',
          explicacion: 'Nd2 ataca a e4. Las negras lo cambian para tener más aire.',
          pistas: {
            'pieza-no-corresponde': 'Usa el caballo que está en la primera fila, a la izquierda.',
            'no-cumple-objetivo': 'El caballo de b1 salta a d2 y mira a e4.',
          },
        },
        {
          id: 's26-e4', tipo: 'mueve', modo: 'ajedrez',
          fen: '2rq1rk1/2p1bppp/pn6/1p1pP3/3P4/5N1P/PPQB1PP1/R3R1K1 w - - 1 19',
          objetivo: 'llega', pieza: 'b2', destino: 'b3', solucion: ['b2b3'],
          enunciado: 'El caballo negro de b6 quiere ir a c4. ¡Quítale esa casilla con un peón!',
          explicacion: 'El peón de b3 vigila c4. Una casilla menos para el rival.',
          pistas: {
            'pieza-no-corresponde': 'Un peón de tu flanco de la dama puede vigilar c4.',
            'no-cumple-objetivo': 'El peón de b2 da un paso a b3 y ataca c4.',
          },
        },
        {
          id: 's26-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: '2rq1rk1/2pnbppp/p7/1p1pP3/3P4/1P3N1P/P1QB1PP1/R3R1K1 w - - 1 20',
          objetivo: 'llega', pieza: 'e5', destino: 'e6', solucion: ['e5e6'],
          enunciado: 'El caballo negro de d7 ataca tu peón de e5. ¡No esperes! Avanza más.',
          explicacion: 'e6 ataca a d7 y a f7 y abre el juego en el campo rival.',
          pistas: {
            'pieza-no-corresponde': 'Busca el peón que está más adelantado de tus peones.',
            'no-cumple-objetivo': 'El peón de e5 da un paso más, hasta e6.',
          },
        },
        {
          id: 's26-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: '2rq1rk1/2pnb1pp/p3p3/1p1p4/3P4/1P3N1P/P1QB1PP1/R3R1K1 w - - 0 21',
          objetivo: 'llega', pieza: 'e1', destino: 'e6', solucion: ['e1e6'],
          enunciado: 'Se abrió la columna e. ¡Come en e6 con tu torre y entra al campo rival!',
          explicacion: 'La torre en e6 está en la sexta fila, en el campo de las negras.',
          pistas: {
            'pieza-no-corresponde': 'Una torre se mueve recto. La de la columna e está lista.',
            'no-cumple-objetivo': 'Sube la torre de e1 y come el peón de e6.',
          },
        },
      ],
    },
    {
      tipo: 'linea',
      id: 's26-linea',
      titulo: 'El peón de e5',
      cabecera: 'Fischer – Barczay · Sousse (Interzonal), 1967',
      fen: ANTES_DE_E5,
      lado: 'w',
      intro: 'Una partida real de Bobby Fischer con blancas contra Laszlo Barczay, en el Interzonal de Sousse, 1967. Fischer ganó en 24 jugadas. Vemos las jugadas 14 a 21: un peón que gana espacio y un golpe para abrir el juego.',
      pasos: [
        {
          san: 'e5 Ne4',
          di: 'Fischer avanza el peón a e5 y gana espacio: ahora vigila d6 y f6. Ataca al caballo de f6, que salta a e4.',
          hacer: [{ marcar: ['d6', 'f6'], tipo: 'zona' }, { flecha: ['e5', 'f6'] }],
        },
        {
          san: 'Nbd2 Nxd2',
          di: 'El caballo de b1 ataca al de e4. Las negras lo cambian: con poco espacio, cambiar piezas ayuda a respirar.',
          hacer: [{ flecha: ['b1', 'd2'] }],
        },
        {
          san: 'Bxd2 Bf5',
          di: 'Las blancas recapturan con el alfil. El alfil negro de c8 sale por fin a f5.',
        },
        {
          san: 'Bc2 Bxc2',
          di: 'Mi alfil ofrece cambiar los alfiles y las negras aceptan. Otra pieza que se va.',
          hacer: [{ flecha: ['c2', 'f5'] }],
        },
        {
          san: 'Qxc2 Rc8',
          di: 'La dama recaptura. La torre negra se pone en la columna c.',
        },
        {
          san: 'b3 Nd7',
          di: 'El peón de b3 vigila c4: el caballo de b6 no puede ir allí. El caballo negro va a d7 y ataca mi peón de e5.',
          hacer: [{ marcar: ['c4'], tipo: 'x' }, { flecha: ['d7', 'e5'] }],
        },
        {
          san: 'e6 fxe6',
          di: '¡Fischer no espera! El peón avanza a e6 y ataca a d7 y f7. Las negras lo comen con el peón de f7.',
          hacer: [{ flecha: ['e5', 'e6'] }, { marcar: ['d7', 'f7'], tipo: 'objetivo' }],
        },
        {
          san: 'Rxe6 c5',
          di: 'La torre recaptura en e6, en la sexta fila: ya está en el campo rival. Las negras juegan c5 contra mi peón de d4.',
          hacer: [{ marcar: ['e6'], tipo: 'sol' }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes ganar espacio con tus peones!' },
  ],
};
