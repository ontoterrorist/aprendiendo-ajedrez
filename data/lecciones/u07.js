// Unidad 7: El peón. Avanza, no come de frente, come en diagonal y al llegar al final corona a dama.
// La coronación se escribe en `solucion` con la pieza: 'e7e8q'. Sin captura al paso (unidad 12).
// Minijuego "carrera de peones": objetivo 'recoge', `solucion` es un camino de ejemplo.

const PEON_E3 = '8/8/8/8/8/4P3/8/8 w - - 0 1';
const PEON_D2 = '8/8/8/8/8/8/3P4/8 w - - 0 1';
const PEON_E2 = '8/8/8/8/8/8/4P3/8 w - - 0 1';
const PEON_E7 = '8/4P3/8/8/8/8/8/8 w - - 0 1';

export default {
  id: 'u07',
  numero: 7,
  titulo: 'El peón',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'El peón',
      texto: 'Hoy conocerás al peón. ¡Es pequeño, pero puede llegar a ser reina!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: PEON_E3,
      modo: 'suelta',
      pasos: [
        { di: 'Este es el peón. Camina hacia adelante.', hacer: [{ marcar: 'e4', tipo: 'luz' }, { flecha: ['e3', 'e4'] }] },
        { di: 'Da un solo paso cada vez.', hacer: [{ limpiar: true }, { mover: ['e3', 'e4'] }, { mover: ['e4', 'e5'] }] },
        { di: 'Y nunca camina hacia atrás.', hacer: [{ marcar: ['e4', 'e3'], tipo: 'x', cada: 100 }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u07-e1', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/8/2P5/8/8 w - - 0 1',
        objetivo: 'llega', destino: 'c4', solucion: ['c3c4'],
        enunciado: 'Lleva el peón a la estrella.',
        explicacion: 'El peón da un paso hacia adelante.',
      },
    },
    {
      tipo: 'explicacion',
      fen: PEON_D2,
      modo: 'suelta',
      pasos: [
        { di: 'Este peón está en su casilla de salida.', hacer: [{ marcar: 'd2', tipo: 'pista' }] },
        { di: 'Solo la primera vez, puede dar dos pasos.', hacer: [{ limpiar: true }, { marcar: ['d3', 'd4'], tipo: 'luz', cada: 120 }, { flecha: ['d2', 'd4'] }] },
        { di: '¡Zas! Dos pasos de una vez.', hacer: [{ limpiar: true }, { mover: ['d2', 'd4'] }] },
        { di: 'Ahora ya no puede. Un solo paso.', hacer: [{ marcar: 'd6', tipo: 'x' }, { marcar: 'd5', tipo: 'luz' }, { mover: ['d4', 'd5'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u07-e2', tipo: 'mueve', modo: 'suelta', fen: PEON_D2,
        objetivo: 'llega', destino: 'd4', solucion: ['d2d4'],
        enunciado: 'Lleva el peón a la estrella con un doble paso.',
        explicacion: 'Desde su casilla de salida, el peón salta dos casillas.',
      },
    },
    {
      tipo: 'explicacion',
      fen: '8/8/8/3p4/3P4/8/8/8 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Mira: hay un peón rival justo delante.', hacer: [{ marcar: 'd5', tipo: 'pista' }] },
        { di: 'El peón no come de frente.', hacer: [{ marcar: 'd5', tipo: 'x' }] },
        { di: 'Si algo le tapa el camino, se queda quieto.', hacer: [{ flecha: ['d4', 'd5'] }] },
      ],
    },
    {
      tipo: 'explicacion',
      fen: '8/8/8/2p1p3/3P4/8/8/8 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Entonces, ¿cómo come el peón?', hacer: [{ marcar: ['c5', 'e5'], tipo: 'pista' }] },
        { di: 'En diagonal, un paso hacia adelante.', hacer: [{ limpiar: true }, { marcar: ['c5', 'e5'], tipo: 'luz' }, { flecha: ['d4', 'c5'] }, { flecha: ['d4', 'e5'] }] },
        { di: '¡Se come al peón rival!', hacer: [{ limpiar: true }, { mover: ['d4', 'e5'] }] },
        { di: 'Hacia atrás, nunca.', hacer: [{ reiniciar: true }, { marcar: ['c3', 'e3'], tipo: 'x' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u07-e3', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/3pp3/3P4/8/8/8 w - - 0 1',
        objetivo: 'captura', solucion: ['d4e5'],
        enunciado: 'Come el peón negro que se puede comer.',
        pistas: { 'peon-frente': 'El peón no come de frente. ¡Come en diagonal!' },
        explicacion: 'El peón de adelante lo tapa, pero el de la diagonal se puede comer.',
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u07-e4', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/2p1p3/3P4/8/8/8 w - - 0 1',
        objetivo: 'captura', solucion: ['d4c5', 'd4e5'],
        enunciado: 'Come un peón negro. ¡Puedes elegir!',
        pistas: { 'no-cumple-objetivo': 'Avanzar es válido, pero ahora hay que comer. ¡Mira las diagonales!' },
        explicacion: 'Cualquiera de los dos queda en su diagonal.',
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u07-e5', tipo: 'mueve', modo: 'ajedrez', fen: '4k3/8/8/3p4/4P3/8/8/4K3 w - - 0 1',
        objetivo: 'captura', solucion: ['e4d5'],
        enunciado: 'Come el peón negro.',
        pistas: { 'no-cumple-objetivo': 'Avanzar es válido, pero ahora hay que comer. ¡Mira la diagonal!' },
        explicacion: 'Tu peón se come al peón negro en diagonal.',
      },
    },
    {
      tipo: 'explicacion',
      fen: PEON_E7,
      modo: 'suelta',
      pasos: [
        { di: 'Este peón está a un paso del final.', hacer: [{ marcar: 'e8', tipo: 'sol' }] },
        { di: 'Cuando llega a la última fila...', hacer: [{ limpiar: true }, { mover: ['e7', 'e8'] }] },
        { di: '¡Corona! Se convierte en dama.', hacer: [{ marcar: 'e8', tipo: 'sol' }] },
        { di: 'Y la dama es muy poderosa.', hacer: [{ marcar: ['linea:e7-e1', 'linea:d8-a8'], tipo: 'luz', cada: 60 }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u07-e6', tipo: 'mueve', modo: 'suelta', fen: PEON_E7,
        objetivo: 'corona', solucion: ['e7e8q'],
        enunciado: 'Lleva el peón a la última fila y corónalo.',
        explicacion: 'Un paso más y el peón se convierte en dama.',
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u07-e7', tipo: 'mueve', modo: 'ajedrez', fen: '8/6P1/8/8/8/8/k7/4K3 w - - 0 1',
        objetivo: 'corona', solucion: ['g7g8q'],
        enunciado: 'Corona al peón.',
        explicacion: 'El peón llega a la última fila y se vuelve dama.',
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u07-e8', tipo: 'mueve', modo: 'suelta', fen: '2r5/3P4/8/8/8/8/8/8 w - - 0 1',
        objetivo: 'corona', solucion: ['d7d8q', 'd7c8q'],
        enunciado: 'Corona al peón. ¡Puedes elegir cómo!',
        explicacion: 'Avanzando o comiendo la torre, ¡también se corona!',
      },
    },
    {
      tipo: 'explicacion',
      fen: PEON_E2,
      modo: 'suelta',
      estrellas: ['e8'],
      pasos: [
        { di: 'Ahora, la carrera de peones.', hacer: [] },
        { di: 'Hay que llegar a la estrella del final.', hacer: [{ marcar: 'e8', tipo: 'sol' }] },
        { di: 'Primero, un doble paso.', hacer: [{ limpiar: true }, { mover: ['e2', 'e4'] }] },
        { di: 'Después, paso a paso. ¡Y a coronar!', hacer: [{ mover: ['e4', 'e5'] }, { mover: ['e5', 'e6'] }, { mover: ['e6', 'e7'] }, { mover: ['e7', 'e8'] }, { reiniciar: true }] },
      ],
    },
    {
      tipo: 'desafio',
      titulo: 'Carrera de peones',
      ejercicios: [
        {
          id: 'u07-d1', tipo: 'mueve', modo: 'suelta', fen: PEON_E2,
          objetivo: 'recoge', estrellas: ['e8'], maxJugadas: 5, solucion: ['e2e4', 'e4e5', 'e5e6', 'e6e7', 'e7e8q'],
          enunciado: 'Gana la carrera: llega a la estrella en 5 jugadas.',
          pistas: { 'demasiadas-jugadas': 'Empieza con un doble paso. ¡Solo se puede la primera vez!' },
          explicacion: 'Un doble paso al inicio y después un paso cada vez.',
        },
        {
          id: 'u07-d2', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/8/8/7P/8 w - - 0 1',
          objetivo: 'llega', destino: 'h4', solucion: ['h2h4'],
          enunciado: 'Lleva el peón a la estrella.',
          explicacion: 'Desde la casilla de salida, ¡doble paso!',
        },
        {
          id: 'u07-d3', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/6pp/6P1/8/8/8 w - - 0 1',
          objetivo: 'captura', solucion: ['g4h5'],
          enunciado: 'Come un peón negro.',
          pistas: { 'peon-frente': 'El peón de adelante te tapa el paso. ¡Come en diagonal!' },
          explicacion: 'De frente no se puede, pero en diagonal sí.',
        },
        {
          id: 'u07-d4', tipo: 'mueve', modo: 'ajedrez', fen: '3r4/4P3/8/8/8/8/k7/4K3 w - - 0 1',
          objetivo: 'corona', solucion: ['e7e8q', 'e7d8q'],
          enunciado: 'Corona al peón.',
          explicacion: 'Se puede coronar avanzando o comiendo la torre.',
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes mover el peón!' },
  ],
};
