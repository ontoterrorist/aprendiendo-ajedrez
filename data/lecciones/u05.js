// Unidad 5: El rey. Un solo paso en cualquier dirección, nunca a una casilla atacada,
// nunca pegado al otro rey, y puede comer si la pieza no está defendida.
// Los ejercicios en modo 'ajedrez' usan reyes reales y posiciones legales.

const REY_D4 = '8/8/8/8/3K4/8/8/8 w - - 0 1';
const ALREDEDOR_D4 = ['c3', 'd3', 'e3', 'c4', 'e4', 'c5', 'd5', 'e5'];

export default {
  id: 'u05',
  numero: 5,
  titulo: 'El rey',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'El rey',
      texto: 'Hoy conocerás al rey. ¡Es la pieza más importante!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: REY_D4,
      modo: 'suelta',
      pasos: [
        { di: 'Este es el rey. ¡Hay que cuidarlo mucho!', hacer: [{ marcar: 'd4', tipo: 'pista' }] },
        { di: 'Da un solo paso a la vez.', hacer: [{ limpiar: true }, { mover: ['d4', 'd5'] }] },
        { di: 'Pero puede ir hacia cualquier lado.', hacer: [{ reiniciar: true }, { marcar: ALREDEDOR_D4, tipo: 'luz', cada: 100 }] },
        { di: 'Recto, de lado y también en diagonal.', hacer: [{ flecha: ['d4', 'd5'] }, { flecha: ['d4', 'e4'] }, { flecha: ['d4', 'c3'] }] },
        { di: 'Son ocho casillas alrededor del rey.', hacer: [{ limpiar: true }, { marcar: ALREDEDOR_D4, tipo: 'sol', cada: 60 }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u05-e1', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/3K4/8/8/8 w - - 0 1',
        objetivo: 'llega', destino: 'd5', solucion: ['d4d5'],
        enunciado: 'Da un paso con el rey hasta la estrella.',
        explicacion: 'El rey da un paso hacia adelante.',
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u05-e2', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/8/8/8/7K w - - 0 1',
        objetivo: 'llega', destino: 'g2', solucion: ['h1g2'],
        enunciado: 'Da un paso en diagonal hasta la estrella.',
        explicacion: 'El rey también da un paso en diagonal.',
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u05-e3', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/8/8/8/3K4 w - - 0 1',
        objetivo: 'recoge', estrellas: ['d2', 'e3', 'f4'], maxJugadas: 3, solucion: ['d1d2', 'd2e3', 'e3f4'],
        enunciado: 'Recoge las tres estrellas, un paso a la vez.',
        pistas: { 'pieza-no-corresponde': 'El rey solo da un paso. ¡Ve poquito a poco!' },
        explicacion: 'Tres pasos y las tres estrellas son tuyas.',
      },
    },
    {
      tipo: 'explicacion',
      fen: '8/8/8/8/3r4/8/8/8 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Recuerda a la torre. Aquí es rival.', hacer: [{ marcar: 'd4', tipo: 'pista' }] },
        { di: 'Ella vigila hacia arriba y hacia abajo.', hacer: [{ marcar: ['linea:d5-d8', 'linea:d3-d1'], tipo: 'x', cada: 80 }] },
        { di: 'Y también hacia los lados.', hacer: [{ marcar: ['linea:c4-a4', 'linea:e4-h4'], tipo: 'x', cada: 80 }] },
        { di: 'Son casillas que la torre ataca.', hacer: [] },
        { di: 'Si una pieza llega ahí, la torre se la puede comer.', hacer: [] },
      ],
    },
    {
      tipo: 'explicacion',
      fen: '3r3k/8/8/8/8/8/8/4K3 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Ahora tu rey está abajo. Hay una torre rival.', hacer: [{ marcar: 'd8', tipo: 'pista' }] },
        { di: 'Ella ataca toda esta columna.', hacer: [{ limpiar: true }, { marcar: 'linea:d7-d1', tipo: 'x', cada: 80 }] },
        { di: 'Tu rey no puede ir a una casilla atacada.', hacer: [{ limpiar: true }, { marcar: ['d1', 'd2'], tipo: 'x' }, { flecha: ['e1', 'd1'] }] },
        { di: '¡Sería ponerse en peligro!', hacer: [] },
        { di: 'Mejor va a una casilla segura.', hacer: [{ reiniciar: true }, { mover: ['e1', 'e2'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u05-e4', tipo: 'mueve', modo: 'ajedrez', fen: '3r3k/8/8/8/8/8/8/4K3 w - - 0 1',
        objetivo: 'llega', destino: 'f2', solucion: ['e1f2'],
        enunciado: 'Lleva el rey a la estrella. ¡Cuidado con la torre!',
        pistas: { 'deja-rey-en-jaque': 'Esa casilla la vigila la torre. ¡Busca otra!' },
        explicacion: 'La estrella estaba lejos de la torre. ¡Segura!',
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u05-e5', tipo: 'mueve', modo: 'ajedrez', fen: '6k1/8/8/1b6/8/8/8/4K3 w - - 0 1',
        objetivo: 'llega', destino: 'd2', solucion: ['e1d2'],
        enunciado: 'Lleva el rey a la estrella. El alfil rival vigila en diagonal.',
        pistas: { 'deja-rey-en-jaque': 'Esa casilla la vigila el alfil. ¡Busca otra!' },
        explicacion: 'El alfil no vigila la estrella. ¡Casilla segura!',
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u05-e6', tipo: 'mueve', modo: 'ajedrez', fen: '4r2k/8/8/8/8/8/8/4K3 w - - 0 1',
        objetivo: 'salJaque', solucion: ['e1d1', 'e1d2', 'e1f1', 'e1f2'],
        enunciado: 'La torre ataca a tu rey. ¡Ponlo a salvo!',
        pistas: { 'deja-rey-en-jaque': 'Esa casilla sigue en la columna de la torre. ¡Busca otra!' },
        explicacion: 'Con un paso al lado, el rey sale del peligro.',
      },
    },
    {
      tipo: 'explicacion',
      fen: '8/8/8/3k4/8/4K3/8/8 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Este es el rey rival.', hacer: [{ marcar: 'd5', tipo: 'pista' }] },
        { di: 'Él también vigila las casillas de alrededor.', hacer: [{ marcar: ['c4', 'd4', 'e4', 'c5', 'e5', 'c6', 'd6', 'e6'], tipo: 'x', cada: 80 }] },
        { di: 'Tu rey no puede ir ni a d4 ni a e4.', hacer: [{ limpiar: true }, { marcar: ['d4', 'e4'], tipo: 'x' }, { flecha: ['e3', 'e4'] }] },
        { di: 'Dos reyes nunca pueden quedar pegados.', hacer: [{ reiniciar: true }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u05-e7', tipo: 'mueve', modo: 'ajedrez', fen: '8/8/8/3k4/8/4K3/8/8 w - - 0 1',
        objetivo: 'llega', destino: 'f4', solucion: ['e3f4'],
        enunciado: 'Lleva tu rey a la estrella, sin quedar pegado al otro rey.',
        pistas: { 'deja-rey-en-jaque': 'Los reyes nunca quedan pegados. ¡Busca otra casilla!' },
        explicacion: 'La estrella queda lejos del rey rival.',
      },
    },
    {
      tipo: 'explicacion',
      fen: '7k/8/8/8/8/8/4r3/4K3 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Una torre rival se pegó a tu rey.', hacer: [{ marcar: 'e2', tipo: 'pista' }] },
        { di: 'Nadie la cuida. Está solita.', hacer: [{ limpiar: true }, { marcar: 'e2', tipo: 'objetivo' }] },
        { di: '¡Tu rey se la puede comer!', hacer: [{ limpiar: true }, { mover: ['e1', 'e2'] }] },
        { di: 'El rey come igual que las demás piezas.', hacer: [{ marcar: 'e2', tipo: 'luz' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u05-e8', tipo: 'mueve', modo: 'ajedrez', fen: '7k/8/8/3r4/3K4/8/8/8 w - - 0 1',
        objetivo: 'captura', solucion: ['d4d5'],
        enunciado: 'Come la torre con tu rey. ¡Nadie la cuida!',
        explicacion: 'La torre estaba solita y el rey se la comió.',
      },
    },
    {
      tipo: 'explicacion',
      fen: '8/8/8/8/8/5k2/4r3/4K3 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Ahora el rey rival cuida a la torre.', hacer: [{ marcar: 'f3', tipo: 'pista' }, { flecha: ['f3', 'e2'] }] },
        { di: 'Si tu rey se la come, queda en peligro.', hacer: [{ limpiar: true }, { marcar: 'e2', tipo: 'x' }] },
        { di: 'Una pieza defendida no se puede comer con el rey.', hacer: [] },
        { di: 'Mejor busca una casilla segura.', hacer: [{ reiniciar: true }, { mover: ['e1', 'd1'] }] },
      ],
    },
    {
      tipo: 'desafio',
      titulo: 'Cuida a tu rey',
      ejercicios: [
        {
          id: 'u05-d1', tipo: 'mueve', modo: 'ajedrez', fen: '6k1/8/8/2b5/8/8/8/6K1 w - - 0 1',
          objetivo: 'salJaque', solucion: ['g1f1', 'g1g2', 'g1h1', 'g1h2'],
          enunciado: 'El alfil ataca a tu rey. ¡Ponlo a salvo!',
          pistas: { 'deja-rey-en-jaque': 'Esa casilla sigue en la diagonal del alfil. ¡Busca otra!' },
          explicacion: 'Saliste de la diagonal del alfil.',
        },
        {
          id: 'u05-d2', tipo: 'mueve', modo: 'ajedrez', fen: '7k/8/8/8/p7/1pKp4/8/8 w - - 0 1',
          objetivo: 'captura', solucion: ['c3d3'],
          enunciado: 'Come un peón negro con tu rey. ¡Elige el que está solito!',
          pistas: { 'deja-rey-en-jaque': 'A ese peón lo cuida otro peón. ¡No lo puedes comer!' },
          explicacion: 'El otro peón estaba cuidado. Este no.',
        },
        {
          id: 'u05-d3', tipo: 'mueve', modo: 'ajedrez', fen: '3r3k/8/8/8/8/8/r7/4K3 w - - 0 1',
          objetivo: 'llega', destino: 'f1', solucion: ['e1f1'],
          enunciado: 'Hay dos torres rivales. Lleva el rey a la única casilla segura.',
          pistas: { 'deja-rey-en-jaque': 'Una de las torres vigila esa casilla. ¡Busca otra!' },
          explicacion: 'Las dos torres vigilaban todo, menos f1.',
        },
        {
          id: 'u05-d4', tipo: 'mueve', modo: 'ajedrez', fen: '8/8/8/8/4k3/8/3PK3/7r w - - 0 1',
          objetivo: 'llega', destino: 'f2', solucion: ['e2f2'],
          enunciado: 'El rey rival y la torre vigilan. ¿Cuál es la casilla segura?',
          pistas: { 'deja-rey-en-jaque': 'Esa casilla está vigilada. ¡Busca otra!' },
          explicacion: 'Solo f2 era segura. ¡Bien pensado!',
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes mover al rey!' },
  ],
};
