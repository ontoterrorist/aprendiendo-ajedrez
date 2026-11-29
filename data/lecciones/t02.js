// Táctica 2: Horquillas (ataque doble). Una pieza ataca a dos rivales a la vez y el rival solo puede salvar una.
// Caballo, peón, dama y torre.
// La línea es una posición real de una partida de Lichess (lichess.org/yhJm4840, jugada 38; datos CC0, problema PPnrk).
// Las explicaciones de Pipo son originales (CC BY 4.0).

const FORK_CABALLO = 'r3k3/8/8/3N4/8/8/8/4K3 w - - 0 1';
const FORK_PEON = '4k3/8/n1n5/8/1P6/8/8/6K1 w - - 0 1';
const FORK_DAMA = '7k/8/8/8/8/8/1r6/4Q1K1 w - - 0 1';
const FORK_TORRE = '8/1b4k1/8/8/8/8/8/3R2K1 w - - 0 1';

export default {
  id: 't02',
  numero: 2,
  titulo: 'Horquillas',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Horquillas',
      texto: 'Una jugada, dos amenazas. ¡El rival no puede salvarlo todo!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: FORK_CABALLO,
      modo: 'suelta',
      pasos: [
        { di: 'Mira el rey y la torre negros. Están lejos entre sí.', hacer: [{ marcar: 'e8', tipo: 'sol' }, { marcar: 'a8', tipo: 'v5' }] },
        { di: 'Tu caballo salta a c7. ¡Jaque!', hacer: [{ limpiar: true }, { mover: ['d5', 'c7'] }, { flecha: ['c7', 'e8'] }] },
        { di: 'Y desde c7 también ataca la torre de a8.', hacer: [{ flecha: ['c7', 'a8'] }] },
        { di: 'El rey debe salir del jaque. Entonces tu caballo se come la torre.', hacer: [{ limpiar: true }, { mover: ['e8', 'd7'] }, { mover: ['c7', 'a8'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 't02-e1', tipo: 'mueve', modo: 'ajedrez',
        fen: '3k4/q7/8/4N3/8/8/8/4K3 w - - 0 1',
        objetivo: 'llega', pieza: 'e5', destino: 'c6', solucion: ['e5c6'],
        enunciado: 'Salta con el caballo: ataca al rey y a la dama.',
        explicacion: 'Desde c6 el caballo da jaque y ataca la dama de a7.',
        pistas: {
          'pieza-no-corresponde': 'El caballo salta en L. Busca la casilla que ve al rey y a la dama.',
          'no-cumple-objetivo': 'Ese salto no ataca a las dos. ¡Busca otro!',
        },
      },
    },
    {
      tipo: 'explicacion',
      fen: FORK_PEON,
      modo: 'suelta',
      pasos: [
        { di: 'Un peón humilde también puede hacer una horquilla.', hacer: [{ marcar: 'b4', tipo: 'luz' }] },
        { di: 'Mira los dos caballos negros, en a6 y c6.', hacer: [{ limpiar: true }, { marcar: ['a6', 'c6'], tipo: 'v3' }] },
        { di: 'El peón avanza a b5 y ataca a las dos en diagonal.', hacer: [{ mover: ['b4', 'b5'] }, { flecha: ['b5', 'a6'] }, { flecha: ['b5', 'c6'] }] },
        { di: 'Un peón vale poco: el rival salva un caballo y pierde el otro.', hacer: [{ limpiar: true }, { mover: ['a6', 'b8'] }, { mover: ['b5', 'c6'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 't02-e2', tipo: 'mueve', modo: 'ajedrez', fen: FORK_PEON,
        objetivo: 'llega', pieza: 'b4', destino: 'b5', solucion: ['b4b5'],
        enunciado: 'Haz una horquilla con tu peón.',
        explicacion: 'El peón de b5 ataca los dos caballos a la vez.',
        pistas: { 'no-cumple-objetivo': 'El peón ataca en diagonal. ¿Dónde ataca a las dos piezas?' },
      },
    },
    {
      tipo: 'explicacion',
      fen: FORK_DAMA,
      modo: 'suelta',
      pasos: [
        { di: 'La dama también sabe hacer horquillas.', hacer: [{ marcar: 'e1', tipo: 'sol' }] },
        { di: 'Mira el rey de h8 y la torre de b2.', hacer: [{ limpiar: true }, { marcar: 'h8', tipo: 'sol' }, { marcar: 'b2', tipo: 'v5' }] },
        { di: 'Tu dama sube a e5. Da jaque por la diagonal.', hacer: [{ limpiar: true }, { mover: ['e1', 'e5'] }, { flecha: ['e5', 'h8'] }] },
        { di: 'Y por la otra diagonal ataca la torre.', hacer: [{ flecha: ['e5', 'b2'] }] },
        { di: 'El rey se mueve y la dama se come la torre.', hacer: [{ limpiar: true }, { mover: ['h8', 'g8'] }, { mover: ['e5', 'b2'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 't02-e3', tipo: 'mueve', modo: 'ajedrez', fen: FORK_DAMA,
        objetivo: 'llega', pieza: 'e1', destino: 'e5', solucion: ['e1e5'],
        enunciado: 'Haz una horquilla con la dama: rey y torre a la vez.',
        explicacion: 'Desde e5 la dama da jaque y ataca la torre de b2.',
        pistas: { 'no-cumple-objetivo': 'Busca una casilla donde la dama vea al rey y a la torre.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 't02-e4', tipo: 'mueve', modo: 'ajedrez',
        fen: '6k1/8/8/4Q3/8/8/1r6/6K1 w - - 0 1',
        objetivo: 'captura', destino: 'b2', solucion: ['e5b2'],
        enunciado: 'El rival salvó solo una pieza. ¡Come la torre!',
        explicacion: 'La torre de b2 se quedó sin salvar. La dama se la come.',
        pistas: { 'pieza-no-corresponde': 'Busca la pieza tuya que llega a la torre negra.' },
      },
    },
    {
      tipo: 'explicacion',
      fen: FORK_TORRE,
      modo: 'suelta',
      pasos: [
        { di: 'La torre hace horquilla si una fila une al rey y a otra pieza.', hacer: [{ marcar: 'd1', tipo: 'sol' }] },
        { di: 'Mira el rey de g7 y el alfil de b7.', hacer: [{ limpiar: true }, { marcar: 'g7', tipo: 'sol' }, { marcar: 'b7', tipo: 'v3' }] },
        { di: 'La torre sube a d7. Da jaque a la derecha...', hacer: [{ limpiar: true }, { mover: ['d1', 'd7'] }, { flecha: ['d7', 'g7'] }] },
        { di: '...y ataca el alfil a la izquierda.', hacer: [{ flecha: ['d7', 'b7'] }] },
      ],
    },
    {
      tipo: 'desafio',
      titulo: 'Horquillas variadas',
      ejercicios: [
        {
          id: 't02-e5', tipo: 'mueve', modo: 'ajedrez', fen: FORK_TORRE,
          objetivo: 'llega', pieza: 'd1', destino: 'd7', solucion: ['d1d7'],
          enunciado: 'Haz una horquilla con la torre: rey y alfil.',
          explicacion: 'En d7 la torre da jaque y ataca el alfil de b7.',
          pistas: { 'no-cumple-objetivo': 'Busca la fila donde están el rey y el alfil.' },
        },
        {
          id: 't02-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: '8/6k1/3q4/8/8/4N3/8/6K1 w - - 0 1',
          objetivo: 'llega', pieza: 'e3', destino: 'f5', solucion: ['e3f5'],
          enunciado: 'Salta con el caballo: jaque y ataque a la dama.',
          explicacion: 'Desde f5 el caballo ataca al rey de g7 y a la dama de d6.',
          pistas: {
            'pieza-no-corresponde': 'El caballo salta en L. Busca la casilla que ve al rey y a la dama.',
            'no-cumple-objetivo': 'Ese salto no ataca a las dos. Prueba otro.',
          },
        },
        {
          id: 't02-e7', tipo: 'mueve', modo: 'ajedrez',
          fen: '2k5/5r2/8/8/2N5/8/8/4K3 w - - 0 1',
          objetivo: 'llega', pieza: 'c4', destino: 'd6', solucion: ['c4d6'],
          enunciado: 'Haz una horquilla con el caballo: rey y torre.',
          explicacion: 'En d6 el caballo da jaque y ataca la torre de f7.',
          pistas: { 'no-cumple-objetivo': 'Busca la casilla que ve al rey de c8 y a la torre de f7.' },
        },
      ],
    },
    {
      tipo: 'linea',
      id: 't02-linea',
      titulo: 'Horquilla de dama y mate',
      cabecera: 'Partida real de Lichess (blitz) · desde la jugada 38',
      lado: 'w',
      final: 'mate',
      fen: '1k5r/pb3p2/1p6/2p1pB2/2P1Pp2/3Pq3/PQ4K1/8 w - - 0 38',
      intro: 'Una posición de una partida real de Lichess. Juegan las blancas, que tienen una horquilla de dama y un mate preparado. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'Qxe5+ Ka8',
          di: 'La dama come el peón de e5 con jaque y, por la otra diagonal, ataca la torre de h8. ¡Horquilla! El rey se va a a8.',
          hacer: [{ flecha: ['e5', 'b8'] }, { flecha: ['e5', 'h8'] }],
        },
        {
          san: 'Qxh8+ Bc8',
          di: 'Con el rey en a8, la dama se come la torre con jaque. El alfil negro tapa el jaque en c8.',
          hacer: [{ marcar: 'c8', tipo: 'zona' }],
        },
        {
          san: 'Qxc8#',
          di: 'La dama se come el alfil que tapaba y es mate: el peón de a7 le cierra la salida al rey. ¡Una horquilla ganó la partida!',
          hacer: [{ marcar: 'a7', tipo: 'x' }, { flecha: ['h8', 'c8'] }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes hacer horquillas con caballo, peón, dama y torre!' },
  ],
};
