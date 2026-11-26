// Unidad 14: Primeras tácticas.
// 1) Ataque doble (horquilla): una pieza ataca a dos rivales a la vez; el rival salva una y tú comes la otra.
// 2) Clavada: una pieza rival no puede (o no le conviene) moverse porque detrás hay otra más valiosa o el rey.
// Los ejercicios de horquilla y clavada son 'llega' con `pieza` (la casilla de origen) y `destino`.
// "¿Qué pieza está clavada?" y "¿qué ataca el caballo?" son 'toca' con `acepta.lista`.

const HORQUILLA_CABALLO = '3q3r/8/8/4N3/8/8/8/8 w - - 0 1';
const CABALLO_EN_C7 = 'r3r1k1/p1N5/8/8/8/8/8/6K1 w - - 0 1';
const HORQUILLA_PEON = 'k7/8/3r1n2/8/4P3/8/8/6K1 w - - 0 1';
const CLAVADA_REY = 'r3k3/pp3ppp/2n5/1B6/8/8/8/6K1 w - - 0 1';
const CLAVADA_DAMA = '3q2k1/5ppp/5n2/6B1/8/8/8/6K1 w - - 0 1';

export default {
  id: 'u14',
  numero: 14,
  titulo: 'Primeras tácticas',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Primeras tácticas',
      texto: 'Hoy aprenderás dos trucos de héroe: el ataque doble y la clavada.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: HORQUILLA_CABALLO,
      modo: 'suelta',
      pasos: [
        { di: 'Mira la dama y la torre negras.', hacer: [{ marcar: 'd8', tipo: 'v9' }, { marcar: 'h8', tipo: 'v5' }] },
        { di: 'Tu caballo puede saltar a f7.', hacer: [{ flecha: ['e5', 'f7'] }] },
        { di: 'Desde f7 el caballo ataca a las dos.', hacer: [{ limpiar: true }, { mover: ['e5', 'f7'] }, { flecha: ['f7', 'd8'] }, { flecha: ['f7', 'h8'] }] },
        { di: 'Esto se llama ataque doble. ¡O horquilla!', hacer: [{ marcar: ['d8', 'h8'], tipo: 'objetivo' }] },
        { di: 'El rival solo puede salvar una. Salva la dama.', hacer: [{ limpiar: true }, { mover: ['d8', 'a5'] }] },
        { di: '¡Y tu caballo se come la torre!', hacer: [{ flecha: ['f7', 'h8'] }, { mover: ['f7', 'h8'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u14-e1', tipo: 'toca', modo: 'ajedrez', fen: CABALLO_EN_C7,
        objetivo: 'toca', acepta: { lista: ['a8', 'e8'] }, solucion: ['a8'],
        enunciado: 'Toca una torre negra que ataca el caballo.',
        explicacion: 'Desde c7 el caballo ataca las dos torres: a8 y e8.',
        pistas: { 'toca-otra': 'Cuenta dos casillas y una al lado desde el caballo. ¡Busca las torres!' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u14-e2', tipo: 'mueve', modo: 'ajedrez', fen: 'r3r1k1/8/8/1N6/8/8/8/6K1 w - - 0 1',
        objetivo: 'llega', pieza: 'b5', destino: 'c7', solucion: ['b5c7'],
        enunciado: 'Haz una horquilla: salta con el caballo y ataca las dos torres.',
        explicacion: 'En c7 el caballo ataca las dos torres. ¡Una se cae!',
        pistas: {
          'pieza-no-corresponde': 'El caballo salta en L. Busca la casilla que ve las dos torres.',
          'no-cumple-objetivo': 'Ese salto no ataca a las dos torres a la vez. ¡Busca otro!',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u14-e3', tipo: 'mueve', modo: 'ajedrez', fen: 'r5k1/2N5/8/8/8/8/4r3/6K1 w - - 0 1',
        objetivo: 'captura', destino: 'a8', solucion: ['c7a8'],
        enunciado: 'El rival salvó una torre. ¡Come la otra!',
        explicacion: 'La torre de a8 se quedó sin salvar. El caballo se la come.',
        pistas: { 'pieza-no-corresponde': 'El caballo come donde termina su L. ¡Busca la torre que quedó!' },
      },
    },
    {
      tipo: 'explicacion',
      fen: HORQUILLA_PEON,
      modo: 'suelta',
      pasos: [
        { di: 'Hasta un peón puede hacer una horquilla.', hacer: [{ marcar: 'e4', tipo: 'luz' }] },
        { di: 'Mira la torre y el caballo negros.', hacer: [{ limpiar: true }, { marcar: 'd6', tipo: 'v5' }, { marcar: 'f6', tipo: 'v3' }] },
        { di: 'El peón avanza a e5.', hacer: [{ mover: ['e4', 'e5'] }] },
        { di: 'Desde e5 ataca en diagonal a las dos.', hacer: [{ flecha: ['e5', 'd6'] }, { flecha: ['e5', 'f6'] }] },
        { di: 'El rival salva la torre. El peón se come al caballo.', hacer: [{ limpiar: true }, { mover: ['d6', 'd7'] }, { mover: ['e5', 'f6'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u14-e4', tipo: 'mueve', modo: 'ajedrez', fen: HORQUILLA_PEON,
        objetivo: 'llega', pieza: 'e4', destino: 'e5', solucion: ['e4e5'],
        enunciado: 'Haz una horquilla con el peón.',
        explicacion: 'El peón en e5 ataca la torre y el caballo a la vez.',
        pistas: { 'no-cumple-objetivo': 'El peón ataca en diagonal. ¿Dónde ataca a las dos piezas?' },
      },
    },
    {
      tipo: 'explicacion',
      fen: CLAVADA_REY,
      modo: 'suelta',
      pasos: [
        { di: 'Ahora, la clavada. Mira el alfil blanco.', hacer: [{ marcar: 'b5', tipo: 'sol' }] },
        { di: 'Su diagonal pasa por un caballo negro.', hacer: [{ marcar: 'linea:b5-e8', tipo: 'pista' }, { marcar: 'c6', tipo: 'objetivo' }] },
        { di: 'Y detrás del caballo está el rey.', hacer: [{ marcar: 'e8', tipo: 'sol' }, { flecha: ['b5', 'e8'] }] },
        { di: 'Si el caballo se mueve, el rey quedaría en jaque.', hacer: [{ limpiar: true }, { marcar: 'c6', tipo: 'x' }, { marcar: 'e8', tipo: 'sol' }] },
        { di: '¡No puede! El caballo está clavado.', hacer: [{ marcar: 'c6', tipo: 'x' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u14-e5', tipo: 'toca', modo: 'ajedrez', fen: CLAVADA_REY,
        objetivo: 'toca', acepta: { lista: ['c6'] }, solucion: ['c6'],
        enunciado: 'Toca la pieza negra que está clavada.',
        explicacion: 'El caballo de c6 no puede moverse: el alfil clava al rey.',
        pistas: { 'toca-otra': 'Sigue la diagonal del alfil. ¿Qué pieza hay antes del rey?' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u14-e6', tipo: 'mueve', modo: 'ajedrez', fen: 'r3k3/pp3ppp/2n5/8/8/8/8/5BK1 w - - 0 1',
        objetivo: 'llega', pieza: 'f1', destino: 'b5', solucion: ['f1b5'],
        enunciado: 'Clava el caballo negro con tu alfil.',
        explicacion: 'Desde b5 el alfil mira al caballo y, detrás, al rey.',
        pistas: {
          'pieza-no-corresponde': 'El alfil va en diagonal. Busca la casilla que mira al caballo y al rey.',
          'no-cumple-objetivo': 'Desde ahí no clavas nada. ¡Busca la diagonal del caballo y el rey!',
        },
      },
    },
    {
      tipo: 'explicacion',
      fen: CLAVADA_DAMA,
      modo: 'suelta',
      pasos: [
        { di: 'A veces detrás no hay rey, hay otra pieza valiosa.', hacer: [{ marcar: 'd8', tipo: 'v9' }, { marcar: 'f6', tipo: 'v3' }] },
        { di: 'El alfil mira al caballo y, detrás, a la dama.', hacer: [{ marcar: 'linea:g5-d8', tipo: 'pista' }, { flecha: ['g5', 'd8'] }] },
        { di: 'El caballo sí podría moverse...', hacer: [{ limpiar: true }, { mover: ['f6', 'e4'] }] },
        { di: '¡Pero entonces el alfil se come la dama!', hacer: [{ flecha: ['g5', 'd8'] }, { mover: ['g5', 'd8'] }] },
        { di: 'Por eso no le conviene moverse. También está clavado.', hacer: [{ reiniciar: true }, { marcar: 'f6', tipo: 'x' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u14-e7', tipo: 'toca', modo: 'ajedrez', fen: '1n1q2k1/5ppp/5n2/6B1/8/8/8/6K1 w - - 0 1',
        objetivo: 'toca', acepta: { lista: ['f6'] }, solucion: ['f6'],
        enunciado: '¿Qué caballo no conviene que se mueva? Tócalo.',
        explicacion: 'El caballo de f6 protege a la dama del alfil. ¡Si se va, la pierde!',
        pistas: { 'toca-otra': 'Busca el caballo que está en la diagonal del alfil, delante de la dama.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u14-e8', tipo: 'mueve', modo: 'ajedrez', fen: '4k3/pppp1ppp/8/4n3/3P4/8/8/4R1K1 w - - 0 1',
        objetivo: 'captura', destino: 'e5', solucion: ['d4e5', 'e1e5'],
        enunciado: 'El caballo está clavado y no puede huir. ¡Cómelo!',
        explicacion: 'La torre clava al caballo contra el rey. Está atrapado.',
        pistas: { 'pieza-no-corresponde': 'Busca una pieza tuya que llegue a la casilla del caballo.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Horquillas y clavadas',
      ejercicios: [
        {
          id: 'u14-d1', tipo: 'mueve', modo: 'ajedrez', fen: '6k1/8/2q5/5N2/8/8/8/6K1 w - - 0 1',
          objetivo: 'llega', pieza: 'f5', destino: 'e7', solucion: ['f5e7'],
          enunciado: 'Salta con el caballo: ataca al rey y a la dama.',
          explicacion: 'Desde e7 el caballo da jaque y ataca la dama. ¡La ganas!',
          pistas: { 'no-cumple-objetivo': 'Ese salto no ataca a las dos. Busca la casilla del rey y la dama.' },
        },
        {
          id: 'u14-d2', tipo: 'mueve', modo: 'ajedrez', fen: '6k1/8/r7/8/8/8/8/2Q3K1 w - - 0 1',
          objetivo: 'llega', pieza: 'c1', destino: 'c4', solucion: ['c1c4'],
          enunciado: 'Haz una horquilla con la dama: rey y torre a la vez.',
          explicacion: 'Desde c4 la dama da jaque y ataca la torre de a6.',
          pistas: { 'no-cumple-objetivo': 'Busca una casilla donde la dama vea al rey y a la torre.' },
        },
        {
          id: 'u14-d3', tipo: 'mueve', modo: 'ajedrez', fen: '4k3/pppp1ppp/8/4n3/8/8/8/R5K1 w - - 0 1',
          objetivo: 'llega', pieza: 'a1', destino: 'e1', solucion: ['a1e1'],
          enunciado: 'Clava el caballo con tu torre.',
          explicacion: 'Desde e1 la torre mira al caballo y, detrás, al rey.',
          pistas: { 'no-cumple-objetivo': 'La torre va recta. Busca la columna del caballo y el rey.' },
        },
        {
          id: 'u14-d4', tipo: 'toca', modo: 'ajedrez', fen: 'r3k3/pppp1ppp/4n3/8/8/8/8/4R1K1 w - - 0 1',
          objetivo: 'toca', acepta: { lista: ['e6'] }, solucion: ['e6'],
          enunciado: 'Toca la pieza negra que está clavada.',
          explicacion: 'La torre clava al caballo de e6 contra el rey.',
          pistas: { 'toca-otra': 'Sigue la columna de la torre. ¿Qué pieza hay antes del rey?' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes dar un ataque doble y clavar piezas!' },
  ],
};
