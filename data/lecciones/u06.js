// Unidad 6: El caballo. Se mueve en L, es la ÚNICA pieza que salta, cambia de color al moverse y come al llegar.
// Minijuego "come todas las estrellas": objetivo 'recoge', `solucion` es un camino de ejemplo.

const CABALLO_D4 = '8/8/8/8/3N4/8/8/8 w - - 0 1';
const CABALLO_RODEADO = '8/8/8/2PPP3/2PNP3/2PPP3/8/8 w - - 0 1';
const OCHO_SALTOS_D4 = ['b3', 'b5', 'c2', 'c6', 'e2', 'e6', 'f3', 'f5'];

export default {
  id: 'u06',
  numero: 6,
  titulo: 'El caballo',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'El caballo',
      texto: 'Hoy conocerás al caballo. ¡Es como el amigo de Pipo: otro caballito saltarín!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: CABALLO_D4,
      modo: 'suelta',
      pasos: [
        { di: 'Este es el caballo. ¡Se mueve en forma de L!', hacer: [] },
        { di: 'Primero, dos casillas rectas.', hacer: [{ marcar: ['d5', 'd6'], tipo: 'luz', cada: 150 }, { flecha: ['d4', 'd6'] }] },
        { di: 'Después, una casilla al lado.', hacer: [{ marcar: 'e6', tipo: 'sol' }, { flecha: ['d6', 'e6'] }] },
        { di: '¡Y así hizo una L!', hacer: [{ limpiar: true }, { mover: ['d4', 'e6'] }] },
        { di: 'Desde aquí puede llegar a ocho casillas.', hacer: [{ reiniciar: true }, { marcar: OCHO_SALTOS_D4, tipo: 'sol', cada: 100 }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u06-e1', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/8/8/8/1N6 w - - 0 1',
        objetivo: 'llega', destino: 'c3', solucion: ['b1c3'],
        enunciado: 'Lleva el caballo a la estrella.',
        pistas: { 'pieza-no-corresponde': 'El caballo se mueve en L: dos pasos rectos y uno al lado.' },
        explicacion: 'Sube dos casillas y se va una al lado: ¡una L!',
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u06-e2', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/8/2N5/8/8 w - - 0 1',
        objetivo: 'llega', destino: 'd5', solucion: ['c3d5'],
        enunciado: 'Lleva el caballo a la estrella.',
        pistas: { 'pieza-no-corresponde': 'El caballo se mueve en L: dos pasos y uno al lado.' },
        explicacion: 'Dos casillas hacia arriba y una a la derecha.',
      },
    },
    {
      tipo: 'explicacion',
      fen: CABALLO_RODEADO,
      modo: 'suelta',
      pasos: [
        { di: 'Mira: el caballo está rodeado de peones amigos.', hacer: [{ marcar: ['c5', 'd5', 'e5', 'c4', 'e4', 'c3', 'd3', 'e3'], tipo: 'pista', cada: 60 }] },
        { di: 'Otras piezas no podrían salir de aquí.', hacer: [] },
        { di: 'Pero el caballo salta por encima de todos.', hacer: [{ limpiar: true }, { mover: ['d4', 'f5'] }] },
        { di: '¡Es la única pieza que salta!', hacer: [] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u06-e3', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/8/8/5PPP/6N1 w - - 0 1',
        objetivo: 'llega', destino: 'e2', solucion: ['g1e2'],
        enunciado: 'Salta por encima de los peones hasta la estrella.',
        pistas: { 'pieza-no-corresponde': 'El caballo se mueve en L. ¡Y los peones no lo paran!' },
        explicacion: 'El caballo salta sobre los peones y cae en e2.',
      },
    },
    {
      tipo: 'explicacion',
      fen: '8/8/8/5p2/3N4/8/8/8 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Si donde cae hay una pieza rival...', hacer: [{ marcar: 'f5', tipo: 'pista' }] },
        { di: '¡El caballo se la come!', hacer: [{ limpiar: true }, { mover: ['d4', 'f5'] }] },
        { di: 'Solo come en la casilla donde termina su L.', hacer: [] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u06-e4', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/5p2/3N4/8/8/8 w - - 0 1',
        objetivo: 'captura', solucion: ['d4f5'],
        enunciado: 'Come el peón negro con el caballo.',
        pistas: { 'pieza-no-corresponde': 'El caballo se mueve en L. ¡Busca la L que llega al peón!' },
        explicacion: 'Dos casillas a un lado, una arriba: ¡ñam!',
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u06-e5', tipo: 'mueve', modo: 'suelta', fen: '8/8/2pp4/8/3N4/8/4p3/8 w - - 0 1',
        objetivo: 'captura', solucion: ['d4c6', 'd4e2'],
        enunciado: 'Come un peón negro. ¡Puedes elegir!',
        pistas: { 'pieza-no-corresponde': 'El caballo no come recto. Come donde cae con su L.' },
        explicacion: 'Dos peones quedan en una L. El de arriba, no.',
      },
    },
    {
      tipo: 'explicacion',
      fen: '8/8/8/8/8/2N5/8/8 w - - 0 1',
      modo: 'suelta',
      pasos: [
        { di: 'Este caballo está en una casilla oscura.', hacer: [{ marcar: 'c3', tipo: 'luna' }] },
        { di: 'Cuando salta, cae en una casilla clara.', hacer: [{ marcar: ['b1', 'd1', 'a2', 'e2', 'a4', 'e4', 'b5', 'd5'], tipo: 'sol', cada: 80 }] },
        { di: '¡Siempre cambia de color!', hacer: [{ limpiar: true }, { mover: ['c3', 'e4'] }, { marcar: 'e4', tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u06-e6', tipo: 'toca', modo: 'suelta', fen: '8/8/8/8/8/2N5/8/8 w - - 0 1', objetivo: 'toca',
        enunciado: 'Toca una casilla donde este caballo pueda caer.',
        acepta: { color: 'clara' }, solucion: ['d5'], coordenadas: false,
        pistas: { 'toca-otra': 'El caballo siempre cambia de color. ¡Busca una casilla clara!' },
        explicacion: 'Estaba en una casilla oscura, así que cae en una clara.',
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u06-e7', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/8/8/8/1N6 w - - 0 1',
        objetivo: 'recoge', estrellas: ['c3', 'e4', 'd6'], maxJugadas: 4, solucion: ['b1c3', 'c3e4', 'e4d6'],
        enunciado: 'Come las tres estrellas saltando.',
        pistas: { 'pieza-no-corresponde': 'El caballo se mueve en L: dos pasos y uno al lado.' },
        explicacion: 'Tres saltos en L, uno detrás de otro.',
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Saltos de caballo',
      ejercicios: [
        {
          id: 'u06-d1', tipo: 'mueve', modo: 'suelta', fen: CABALLO_D4,
          objetivo: 'recoge', estrellas: ['e6', 'g5', 'h3'], maxJugadas: 4, solucion: ['d4e6', 'e6g5', 'g5h3'],
          enunciado: 'Come las tres estrellas.',
          explicacion: 'Tres saltos en L hacia la derecha.',
        },
        {
          id: 'u06-d2', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/8/8/PP6/N7 w - - 0 1',
          objetivo: 'recoge', estrellas: ['c2', 'e3'], maxJugadas: 3, solucion: ['a1c2', 'c2e3'],
          enunciado: 'Come las dos estrellas. ¡Salta los peones!',
          pistas: { 'pieza-no-corresponde': 'El caballo se mueve en L. ¡Puede saltar sobre los peones!' },
          explicacion: 'Salta por encima de los peones y sigue.',
        },
        {
          id: 'u06-d3', tipo: 'mueve', modo: 'suelta', fen: '8/8/4p3/3p4/2pNp3/8/8/8 w - - 0 1',
          objetivo: 'captura', solucion: ['d4e6'],
          enunciado: 'Come un peón negro. ¡Ojo con los vecinos!',
          pistas: { 'pieza-no-corresponde': 'El caballo no come a su lado. Come donde cae con su L.' },
          explicacion: 'Los peones pegados no se pueden comer: el de la L, sí.',
        },
        {
          id: 'u06-d4', tipo: 'mueve', modo: 'suelta', fen: '8/8/8/8/8/8/PP6/N7 w - - 0 1',
          objetivo: 'llega', destino: 'c2', solucion: ['a1c2'],
          enunciado: 'Lleva el caballo a la estrella.',
          pistas: { 'pieza-no-corresponde': 'El caballo se mueve en L: dos pasos y uno al lado.' },
          explicacion: 'Un salto en L por encima del peón.',
        },
        {
          id: 'u06-d5', tipo: 'mueve', modo: 'ajedrez', fen: '4k3/8/8/8/5b2/3N4/8/4K3 w - - 0 1',
          objetivo: 'captura', solucion: ['d3f4'],
          enunciado: 'Come el alfil negro con el caballo.',
          pistas: { 'pieza-no-corresponde': 'El caballo se mueve en L. ¡Busca la L que llega al alfil!' },
          explicacion: 'Tu caballo salta en L y se come al alfil.',
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes mover al caballo!' },
  ],
};
