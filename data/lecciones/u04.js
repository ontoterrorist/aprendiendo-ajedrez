// Unidad 4: La dama. Es torre + alfil: camina recto y en diagonal, no salta, come al llegar.
// Repasa en espiral lo de u02 (recto) y u03 (diagonal). 'recoge': `solucion` es un camino de ejemplo.

const DAMA_D4 = '8/8/8/8/3Q4/8/8/8 w - - 0 1';

export default {
  id: 'u04',
  numero: 4,
  titulo: 'La dama',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'La dama',
      texto: 'Hoy conocerás a la dama. ¡Es la pieza más poderosa!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: DAMA_D4,
      modo: 'suelta',
      pasos: [
        { di: 'Esta es la dama. Camina recto, como la torre.', hacer: [{ marcar: ['linea:d5-d8', 'linea:d3-d1', 'linea:c4-a4', 'linea:e4-h4'], tipo: 'luz', cada: 60 }, { flecha: ['d4', 'd8'] }, { flecha: ['d4', 'd1'] }, { flecha: ['d4', 'a4'] }, { flecha: ['d4', 'h4'] }] },
        { di: 'Y también en diagonal, como el alfil.', hacer: [{ limpiar: true }, { marcar: ['linea:e5-h8', 'linea:c5-a7', 'linea:c3-a1', 'linea:e3-g1'], tipo: 'luz', cada: 60 }, { flecha: ['d4', 'h8'] }, { flecha: ['d4', 'a7'] }, { flecha: ['d4', 'a1'] }, { flecha: ['d4', 'g1'] }] },
        { di: 'La dama es torre y alfil, todo en una.', hacer: [{ limpiar: true }, { marcar: ['linea:d5-d8', 'linea:d3-d1', 'linea:c4-a4', 'linea:e4-h4', 'linea:e5-h8', 'linea:c5-a7', 'linea:c3-a1', 'linea:e3-g1'], tipo: 'luz', cada: 40 }] },
        { di: 'Camina tan lejos como quiera.', hacer: [{ limpiar: true }, { mover: ['d4', 'd8'] }, { mover: ['d8', 'h4'] }] },
        { di: 'Pero nunca da saltos de caballo.', hacer: [{ reiniciar: true }, { marcar: ['e6', 'f5', 'c6', 'b5', 'e2', 'c2'], tipo: 'x', cada: 100 }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u04-e1', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/8/8/8/Q7 w - - 0 1',
        objetivo: 'llega', destino: 'a6', solucion: ['a1a6'],
        enunciado: 'Lleva la dama a la estrella.',
        explicacion: 'La dama sube recto, como una torre.',
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u04-e2', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/8/8/8/2Q5 w - - 0 1',
        objetivo: 'llega', destino: 'h6', solucion: ['c1h6'],
        enunciado: 'Lleva la dama a la estrella.',
        explicacion: 'La dama sube en diagonal, como un alfil.',
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u04-e3', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/8/8/8/Q7 w - - 0 1',
        objetivo: 'recoge', estrellas: ['a4', 'd7'], maxJugadas: 3, solucion: ['a1a4', 'a4d7'],
        enunciado: 'Come las dos estrellas.',
        explicacion: 'Primero recto, después en diagonal.',
      },
    },
    {
      tipo: 'explicacion',
      fen: '8/8/8/8/8/8/3P4/2Q5 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Mira: hay un peón amigo en el camino.', hacer: [{ marcar: 'd2', tipo: 'pista' }] },
        { di: 'La dama no puede saltar por encima.', hacer: [{ marcar: 'linea:e3-h6', tipo: 'x', cada: 100 }] },
        { di: 'Pero tiene muchos otros caminos.', hacer: [{ limpiar: true }, { marcar: 'linea:c2-c8', tipo: 'luz', cada: 80 }, { mover: ['c1', 'c5'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u04-e4', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/8/P7/8/Q7 w - - 0 1',
        objetivo: 'recoge', estrellas: ['a5'], maxJugadas: 3, solucion: ['a1e5', 'e5a5'],
        enunciado: 'Llega a la estrella dando la vuelta.',
        pistas: { bloqueada: 'El peón amigo está en el camino. ¡Da la vuelta!' },
        explicacion: 'Primero en diagonal, después de lado.',
      },
    },
    {
      tipo: 'explicacion',
      fen: '8/8/5p2/8/3Q4/8/8/8 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Si en su camino hay una pieza rival...', hacer: [{ marcar: 'f6', tipo: 'pista' }] },
        { di: '¡La dama se la puede comer!', hacer: [{ limpiar: true }, { mover: ['d4', 'f6'] }] },
        { di: 'Y se queda en su casilla.', hacer: [{ marcar: 'f6', tipo: 'luz' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u04-e5', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/5p2/8/8/2Q5 w - - 0 1',
        objetivo: 'captura', solucion: ['c1f4'],
        enunciado: 'Come el peón negro con la dama.',
        explicacion: 'La dama sube en diagonal y se come al peón.',
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u04-e6', tipo: 'mueve', modo: 'suelta', fen: '8/3p2p1/8/8/3Q4/8/8/8 w - - 0 1',
        objetivo: 'captura', solucion: ['d4d7', 'd4g7'],
        enunciado: 'Come un peón negro. ¡Puedes elegir!',
        explicacion: 'Uno está en línea recta y el otro en diagonal.',
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u04-e7', tipo: 'mueve', modo: 'suelta', fen: DAMA_D4,
        objetivo: 'recoge', estrellas: ['a7', 'g7'], maxJugadas: 3, solucion: ['d4a7', 'a7g7'],
        enunciado: 'Come las dos estrellas.',
        explicacion: 'Una diagonal hasta la esquina, y luego de lado.',
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Come todas las estrellas',
      ejercicios: [
        {
          id: 'u04-d1', tipo: 'mueve', modo: 'suelta', fen: DAMA_D4,
          objetivo: 'recoge', estrellas: ['h8', 'h1', 'a1'], maxJugadas: 4, solucion: ['d4h8', 'h8h1', 'h1a1'],
          enunciado: 'Come las tres estrellas.',
          explicacion: 'Una diagonal y después dos caminos rectos.',
        },
        {
          id: 'u04-d2', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/8/8/3P4/3Q4 w - - 0 1',
          objetivo: 'recoge', estrellas: ['d5', 'h5'], maxJugadas: 3, solucion: ['d1h5', 'h5d5'],
          enunciado: 'Come las dos estrellas. ¡Cuidado con el peón!',
          pistas: { bloqueada: 'El peón amigo está en el camino. ¡Usa la diagonal!' },
          explicacion: 'Se va por la diagonal y luego se vuelve de lado.',
        },
        {
          id: 'u04-d3', tipo: 'mueve', modo: 'suelta', fen: '8/6p1/8/8/3p4/8/8/Q7 w - - 0 1',
          objetivo: 'captura', solucion: ['a1d4'],
          enunciado: 'Come un peón negro.',
          pistas: { bloqueada: 'El otro peón está detrás del primero. ¡No se puede saltar!' },
          explicacion: 'Solo se puede comer el primer peón del camino.',
        },
        {
          id: 'u04-d4', tipo: 'mueve', modo: 'ajedrez', fen: '4k3/8/r7/8/8/8/8/Q5K1 w - - 0 1',
          objetivo: 'captura', solucion: ['a1a6'],
          enunciado: 'Come la torre negra.',
          explicacion: 'Tu dama sube recto y se come a la torre negra.',
        },
        {
          id: 'u04-d5', tipo: 'mueve', modo: 'ajedrez', fen: '4k3/8/8/8/3b4/8/8/Q5K1 w - - 0 1',
          objetivo: 'captura', solucion: ['a1d4'],
          enunciado: 'Come el alfil negro.',
          explicacion: 'Tu dama sube en diagonal y se come al alfil.',
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes mover la dama!' },
  ],
};
