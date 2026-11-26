// Unidad 2: La torre. Camina recto, no salta, come al llegar.
// Minijuego "come todas las estrellas": objetivo 'recoge', `solucion` es un camino de ejemplo.

const TORRE_D4 = '8/8/8/8/3R4/8/8/8 w - - 0 1';

export default {
  id: 'u02',
  numero: 2,
  titulo: 'La torre',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'La torre',
      texto: 'Hoy conocerás a la torre. ¡Es fuerte como un castillo!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: TORRE_D4,
      modo: 'suelta',
      pasos: [
        { di: 'Esta es la torre. Camina recto.', hacer: [{ marcar: 'linea:d5-d8', tipo: 'luz', cada: 120 }, { flecha: ['d4', 'd8'] }] },
        { di: 'Hacia atrás también.', hacer: [{ limpiar: true }, { marcar: 'linea:d3-d1', tipo: 'luz', cada: 120 }, { flecha: ['d4', 'd1'] }] },
        { di: 'Y hacia los lados.', hacer: [{ limpiar: true }, { marcar: ['linea:c4-a4', 'linea:e4-h4'], tipo: 'luz', cada: 90 }, { flecha: ['d4', 'a4'] }, { flecha: ['d4', 'h4'] }] },
        { di: 'Camina tan lejos como quiera.', hacer: [{ limpiar: true }, { mover: ['d4', 'd8'] }, { mover: ['d8', 'h8'] }] },
        { di: 'Pero nunca en diagonal.', hacer: [{ reiniciar: true }, { marcar: ['e5', 'f6', 'c5', 'b6', 'e3', 'c3'], tipo: 'x', cada: 100 }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u02-e1', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/8/8/8/R7 w - - 0 1',
        objetivo: 'llega', destino: 'a6', solucion: ['a1a6'],
        enunciado: 'Lleva la torre a la estrella.',
        explicacion: 'La torre sube recto hasta la estrella.',
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u02-e2', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/8/1R6/8/8 w - - 0 1',
        objetivo: 'llega', destino: 'g3', solucion: ['b3g3'],
        enunciado: 'Lleva la torre a la estrella.',
        explicacion: 'La torre también camina de lado.',
      },
    },
    {
      tipo: 'explicacion',
      fen: '8/8/3P4/8/3R4/8/8/8 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Mira: hay un peón amigo en el camino.', hacer: [{ marcar: 'd6', tipo: 'pista' }] },
        { di: 'La torre llega hasta aquí.', hacer: [{ limpiar: true }, { marcar: 'd5', tipo: 'luz' }, { flecha: ['d4', 'd5'] }] },
        { di: 'No puede saltar sobre el peón.', hacer: [{ marcar: 'linea:d6-d8', tipo: 'x', cada: 120 }] },
        { di: 'Si quiere pasar, debe dar la vuelta.', hacer: [{ limpiar: true }, { mover: ['d4', 'h4'] }, { mover: ['h4', 'h8'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u02-e3', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/8/P7/8/R7 w - - 0 1',
        objetivo: 'recoge', estrellas: ['e3'], maxJugadas: 3, solucion: ['a1e1', 'e1e3'],
        enunciado: 'Llega a la estrella dando la vuelta.',
        pistas: { bloqueada: 'El peón amigo está en el camino. ¡Da la vuelta!' },
        explicacion: 'Primero a un lado, después hacia arriba.',
      },
    },
    {
      tipo: 'explicacion',
      fen: '8/3p4/8/8/3R4/8/8/8 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Si el camino tiene una pieza rival...', hacer: [{ marcar: 'd7', tipo: 'pista' }] },
        { di: '¡La torre se la puede comer!', hacer: [{ limpiar: true }, { mover: ['d4', 'd7'] }] },
        { di: 'Y se queda en su casilla.', hacer: [{ marcar: 'd7', tipo: 'luz' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u02-e4', tipo: 'mueve', modo: 'suelta', fen: '8/8/3p4/8/8/8/8/3R4 w - - 0 1',
        objetivo: 'captura', solucion: ['d1d6'],
        enunciado: 'Come el peón negro con la torre.',
        explicacion: 'La torre llega y se come al peón.',
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u02-e5', tipo: 'mueve', modo: 'suelta', fen: '8/3p4/8/8/3R2p1/8/8/8 w - - 0 1',
        objetivo: 'captura', solucion: ['d4d7', 'd4g4'],
        enunciado: 'Come un peón negro. ¡Puedes elegir!',
        explicacion: 'Cualquiera de los dos se puede comer.',
      },
    },
    {
      tipo: 'explicacion',
      fen: TORRE_D4,
      modo: 'suelta',
      estrellas: ['d8', 'h8'],
      pasos: [
        { di: 'Ahora, el juego de las estrellas.', hacer: [] },
        { di: 'La torre se come todas las estrellas.', hacer: [{ mover: ['d4', 'd8'] }, { mover: ['d8', 'h8'] }] },
        { di: 'Mientras menos saltos, mejor.', hacer: [{ reiniciar: true }] },
      ],
    },
    {
      tipo: 'desafio',
      titulo: 'Come todas las estrellas',
      ejercicios: [
        {
          id: 'u02-d1', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/8/8/8/R7 w - - 0 1',
          objetivo: 'recoge', estrellas: ['a5', 'e5'], maxJugadas: 3, solucion: ['a1a5', 'a5e5'],
          enunciado: 'Come las dos estrellas.',
          explicacion: 'Sube, y después ve hacia el lado.',
        },
        {
          id: 'u02-d2', tipo: 'mueve', modo: 'suelta', fen: TORRE_D4,
          objetivo: 'recoge', estrellas: ['d8', 'h8', 'h1'], maxJugadas: 4, solucion: ['d4d8', 'd8h8', 'h8h1'],
          enunciado: 'Come las tres estrellas.',
          explicacion: 'Arriba, a la derecha y abajo.',
        },
        {
          id: 'u02-d3', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/P7/8/8/R7 w - - 0 1',
          objetivo: 'recoge', estrellas: ['a3', 'e3', 'e7'], maxJugadas: 4, solucion: ['a1a3', 'a3e3', 'e3e7'],
          enunciado: 'Come las tres estrellas. ¡Cuidado con el peón!',
          pistas: { bloqueada: 'El peón amigo está en el camino. No se puede saltar.' },
          explicacion: 'Primero la estrella de abajo, luego de lado y arriba.',
        },
        {
          id: 'u02-d4', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/R3p2p/8/8/8 w - - 0 1',
          objetivo: 'captura', solucion: ['a4e4'],
          enunciado: 'Come un peón negro.',
          pistas: { bloqueada: 'El otro peón está detrás del primero. ¡No se puede saltar!' },
          explicacion: 'Solo se puede comer el primer peón del camino.',
        },
        {
          id: 'u02-d5', tipo: 'mueve', modo: 'ajedrez', fen: '4k3/8/8/r7/8/8/8/R3K3 w - - 0 1',
          objetivo: 'captura', solucion: ['a1a5'],
          enunciado: 'Come la torre negra.',
          explicacion: 'Tu torre sube recto y se come a la torre negra.',
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes mover la torre!' },
  ],
};
