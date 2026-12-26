// Unidad 9: Jaque. El rey atacado nunca se captura: hay que salvarlo.
// Tres formas de salir: mover el rey, tapar el camino o capturar a la pieza que da jaque.
// Además: no puedes poner a tu propio rey en una casilla atacada.
// Todos los ejercicios usan ajedrez real; revisaDefensa:false porque aquí lo único que importa es el jaque.

const TORRE_DA_JAQUE = '4r1k1/8/8/8/8/8/8/4K3 w - - 0 1';
const ALFIL_DA_JAQUE = '6k1/8/8/8/1b6/8/8/4K3 w - - 0 1';
const TAPAR_CON_TORRE = '4r1k1/8/8/R7/8/8/8/4K3 w - - 0 1';
const COMER_CON_CABALLO = '6k1/8/8/8/1b6/8/2N5/4K3 w - - 0 1';
const PEON_VIGILA = '6k1/8/8/8/8/3p4/8/4K3 w - - 0 1';

export default {
  id: 'u09',
  numero: 10,
  titulo: 'Jaque',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Jaque',
      texto: 'Hoy aprenderás qué hacer cuando atacan a tu rey.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: TORRE_DA_JAQUE,
      modo: 'ajedrez',
      pasos: [
        { di: 'Mira esta torre negra.', hacer: [{ marcar: 'e8', tipo: 'pista' }] },
        { di: 'Ataca a tu rey. Nada se pone en medio.', hacer: [{ flecha: ['e8', 'e1'] }] },
        { di: 'Cuando atacan al rey, se dice: ¡jaque!', hacer: [{ marcar: 'e1', tipo: 'x' }] },
        { di: 'Jaque es un aviso: tu rey está en peligro.', hacer: [] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u09-e1', tipo: 'toca', modo: 'ajedrez', fen: '6k1/8/8/8/7q/8/P7/4K3 w - - 0 1',
        objetivo: 'toca', acepta: { lista: ['h4'] }, solucion: ['h4'],
        enunciado: 'Hay jaque. Toca la pieza que ataca al rey.',
        explicacion: 'La dama negra ataca al rey por la diagonal.',
        pistas: { 'toca-otra': 'Busca la pieza negra que mira a tu rey.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u09-e2', tipo: 'toca', modo: 'ajedrez', fen: '6k1/8/8/8/1b6/8/P7/4K2R w - - 0 1',
        objetivo: 'toca', acepta: { lista: ['e1'] }, solucion: ['e1'],
        enunciado: 'Hay jaque. Toca el rey que está en peligro.',
        explicacion: 'El alfil ataca al rey blanco. ¡Hay que salvarlo!',
        pistas: { 'toca-otra': 'El rey es la pieza más importante. ¿Dónde está?' },
      },
    },
    {
      tipo: 'explicacion',
      fen: ALFIL_DA_JAQUE,
      modo: 'ajedrez',
      pasos: [
        { di: 'El rey nunca se captura.', hacer: [{ marcar: 'e1', tipo: 'sol' }] },
        { di: 'Por eso, ante un jaque, debes salvarlo ya.', hacer: [{ flecha: ['b4', 'e1'] }] },
        { di: 'No puedes hacer otra jugada.', hacer: [] },
        { di: 'Hay tres formas de salvar al rey. ¡Vamos a verlas!', hacer: [{ limpiar: true }] },
      ],
    },
    {
      tipo: 'explicacion',
      fen: ALFIL_DA_JAQUE,
      modo: 'ajedrez',
      pasos: [
        { di: 'Forma uno: mover el rey.', hacer: [{ marcar: 'e1', tipo: 'pista' }] },
        { di: 'Esta casilla sigue en la diagonal. ¡No sirve!', hacer: [{ marcar: 'd2', tipo: 'x' }] },
        { di: 'Estas casillas están a salvo.', hacer: [{ marcar: ['d1', 'e2', 'f1', 'f2'], tipo: 'sol', cada: 80 }] },
        { di: 'El rey da un paso fuera del ataque.', hacer: [{ limpiar: true }, { mover: ['e1', 'f2'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u09-e3', tipo: 'mueve', modo: 'ajedrez', fen: ALFIL_DA_JAQUE,
        objetivo: 'llega', destino: 'f2', pieza: 'e1', solucion: ['e1f2'], revisaDefensa: false,
        enunciado: 'Salva al rey: llévalo a f2.',
        explicacion: 'El rey salió de la diagonal del alfil.',
        pistas: { 'deja-rey-en-jaque': 'Esa casilla la vigila el alfil. ¡Busca otra!' },
      },
    },
    {
      tipo: 'explicacion',
      fen: TAPAR_CON_TORRE,
      modo: 'ajedrez',
      pasos: [
        { di: 'Forma dos: tapar el camino.', hacer: [{ flecha: ['e8', 'e1'] }] },
        { di: 'Pon una pieza entre el rey y la que ataca.', hacer: [{ marcar: ['e2', 'e3', 'e4', 'e5', 'e6', 'e7'], tipo: 'luz', cada: 80 }] },
        { di: 'Mi torre puede llegar a e5.', hacer: [{ limpiar: true }, { marcar: 'e5', tipo: 'sol' }, { flecha: ['a5', 'e5'] }] },
        { di: 'Ahora el rey está protegido por la torre.', hacer: [{ limpiar: true }, { mover: ['a5', 'e5'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u09-e4', tipo: 'mueve', modo: 'ajedrez', fen: TAPAR_CON_TORRE,
        objetivo: 'llega', destino: 'e5', solucion: ['a5e5'], revisaDefensa: false,
        enunciado: 'Tapa el camino con tu torre.',
        explicacion: 'La torre quedó en medio y el rey está a salvo.',
        pistas: { 'no-responde-jaque': 'Eso no salva al rey. ¡Pon la torre en el camino!' },
      },
    },
    {
      tipo: 'explicacion',
      fen: COMER_CON_CABALLO,
      modo: 'ajedrez',
      pasos: [
        { di: 'Forma tres: capturar a la que ataca.', hacer: [{ marcar: 'b4', tipo: 'objetivo' }] },
        { di: 'Si la pieza desaparece, ya no hay jaque.', hacer: [{ flecha: ['c2', 'b4'] }] },
        { di: 'El caballo se come al alfil.', hacer: [{ limpiar: true }, { mover: ['c2', 'b4'] }] },
        { di: '¡Rey a salvo!', hacer: [{ marcar: 'e1', tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u09-e5', tipo: 'mueve', modo: 'ajedrez', fen: COMER_CON_CABALLO,
        objetivo: 'captura', destino: 'b4', solucion: ['c2b4'], revisaDefensa: false,
        enunciado: 'Come la pieza que da jaque.',
        explicacion: 'El caballo se comió al alfil y se acabó el jaque.',
        pistas: { 'no-responde-jaque': 'Eso no salva al rey. ¡Come al alfil que da jaque!' },
      },
    },
    {
      tipo: 'explicacion',
      fen: PEON_VIGILA,
      modo: 'ajedrez',
      pasos: [
        { di: 'Ahora el rey no está en jaque.', hacer: [{ marcar: 'e1', tipo: 'sol' }] },
        { di: 'Pero el peón negro vigila estas casillas.', hacer: [{ marcar: ['c2', 'e2'], tipo: 'x', cada: 80 }, { flecha: ['d3', 'e2'] }] },
        { di: 'No puedes poner tu rey en una casilla atacada.', hacer: [{ limpiar: true }, { marcar: 'e2', tipo: 'x' }, { flecha: ['e1', 'e2'] }] },
        { di: 'Sería ponerlo en jaque tú mismo. ¡No se puede!', hacer: [] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u09-e6', tipo: 'mueve', modo: 'ajedrez', fen: PEON_VIGILA,
        objetivo: 'llega', destino: 'f2', solucion: ['e1f2'], revisaDefensa: false,
        enunciado: 'Lleva el rey a f2. ¡Cuidado con el peón!',
        explicacion: 'El peón negro no vigila f2. ¡Casilla segura!',
        pistas: { 'deja-rey-en-jaque': 'Esa casilla la vigila el peón. ¡Busca otra!' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Salva al rey',
      ejercicios: [
        {
          id: 'u09-d1', tipo: 'mueve', modo: 'ajedrez', fen: '6k1/8/8/8/8/5n2/8/3Q2K1 w - - 0 1',
          objetivo: 'captura', destino: 'f3', solucion: ['d1f3'], revisaDefensa: false,
          enunciado: 'El caballo da jaque. ¡Cómetelo!',
          explicacion: 'La dama se comió al caballo y salvó al rey.',
          pistas: { 'no-responde-jaque': 'Eso no salva al rey. ¡Come al caballo!' },
        },
        {
          id: 'u09-d2', tipo: 'mueve', modo: 'ajedrez', fen: '4r1k1/8/8/8/8/8/1B6/4K3 w - - 0 1',
          objetivo: 'llega', destino: 'e5', pieza: 'b2', solucion: ['b2e5'], revisaDefensa: false,
          enunciado: 'Tapa el camino de la torre con tu alfil.',
          explicacion: 'El alfil se puso en medio y protegió al rey.',
          pistas: { 'no-responde-jaque': 'Eso no salva al rey. ¡Pon el alfil en el camino!' },
        },
        {
          id: 'u09-d3', tipo: 'mueve', modo: 'ajedrez', fen: '6k1/8/8/8/8/8/3q4/4K3 w - - 0 1',
          objetivo: 'captura', destino: 'd2', solucion: ['e1d2'], revisaDefensa: false,
          enunciado: 'La dama da jaque y nadie la cuida. ¡Cómela con el rey!',
          explicacion: 'El rey también come. Y la dama estaba solita.',
          pistas: { 'no-cumple-objetivo': 'Esa salida sirve, pero ahora come a la dama.' },
        },
        {
          id: 'u09-d4', tipo: 'mueve', modo: 'ajedrez', fen: '6k1/8/8/8/8/2B5/5PPP/r5K1 w - - 0 1',
          objetivo: 'llega', destino: 'e1', pieza: 'c3', solucion: ['c3e1'], revisaDefensa: false,
          enunciado: 'El rey no puede moverse. Tapa el camino con el alfil.',
          explicacion: 'El alfil se puso en e1 y cubrió al rey.',
          pistas: {
            'no-cumple-objetivo': 'Esa jugada también sirve. Ahora tapa con el alfil.',
            'no-responde-jaque': 'Eso no salva al rey. ¡Tapa con el alfil!',
          },
        },
      ],
    },
    {
      tipo: 'premio',
      texto: '¡Ya sabes salvar a tu rey de un jaque!',
    },
  ],
};
