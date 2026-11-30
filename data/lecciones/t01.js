// Táctica 1: Clavadas.
// Clavada absoluta (la pieza de atrás es el rey: no puede moverse) y relativa (detrás hay algo valioso: moverse sale caro).
// Cómo aprovecharla: atacar la pieza clavada, o usar que no puede defender ni capturar.
// Las explicaciones de Capi son originales (CC BY 4.0).

const ABSOLUTA = '4k3/ppp2ppp/2n5/1B6/8/8/PPP2PPP/4K3 w - - 0 1';
const RELATIVA = '3qk3/ppp2ppp/5n2/6B1/8/8/PPP2PPP/4K3 w - - 0 1';
const ATACAR_CLAVADA = '4k3/ppp2ppp/2n5/1B6/3P4/8/PPP2PPP/4K3 w - - 0 1';

export default {
  id: 't01',
  numero: 1,
  titulo: 'Clavadas',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Clavadas',
      texto: 'Una pieza pegada a su rey como con pegamento. ¡Aprende a clavar!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: ABSOLUTA,
      modo: 'suelta',
      pasos: [
        { di: 'Mira tu alfil. Apunta a un caballo negro.', hacer: [{ marcar: 'b5', tipo: 'sol' }, { flecha: ['b5', 'c6'] }] },
        { di: 'Detrás del caballo, en la misma diagonal, está el rey.', hacer: [{ limpiar: true }, { marcar: 'linea:b5-e8', tipo: 'pista' }, { marcar: 'e8', tipo: 'sol' }] },
        { di: 'Si el caballo salta, tu alfil daría jaque. ¡No se puede!', hacer: [{ mover: ['c6', 'e5'] }, { flecha: ['b5', 'e8'] }] },
        { di: 'El caballo queda pegado al rey. Es una clavada absoluta.', hacer: [{ reiniciar: true }, { marcar: 'c6', tipo: 'x' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 't01-e1', tipo: 'toca', modo: 'ajedrez', fen: ABSOLUTA,
        objetivo: 'toca', acepta: { lista: ['c6'] }, solucion: ['c6'],
        enunciado: 'Toca la pieza negra que está clavada.',
        explicacion: 'El caballo de c6 no puede moverse: el rey queda en jaque.',
        pistas: { 'toca-otra': 'Sigue la diagonal del alfil. ¿Qué hay antes del rey?' },
      },
    },
    {
      tipo: 'explicacion',
      fen: RELATIVA,
      modo: 'suelta',
      pasos: [
        { di: 'Ahora el alfil mira al caballo y, detrás, a la dama.', hacer: [{ marcar: 'linea:g5-d8', tipo: 'pista' }, { marcar: 'd8', tipo: 'v9' }] },
        { di: 'Esta vez el caballo sí puede saltar, la regla lo permite.', hacer: [{ mover: ['f6', 'e4'] }] },
        { di: '¡Pero tu alfil se comería la dama! Mal negocio.', hacer: [{ flecha: ['g5', 'd8'] }, { mover: ['g5', 'd8'] }] },
        { di: 'Eso es una clavada relativa: se puede mover, pero sale caro.', hacer: [{ reiniciar: true }, { marcar: 'f6', tipo: 'x' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 't01-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r3k2r/pppn1ppp/8/8/8/8/PPP2PPP/R3KB1R w KQkq - 0 1',
        objetivo: 'llega', pieza: 'f1', destino: 'b5', solucion: ['f1b5'],
        enunciado: 'Clava el caballo de d7 con tu alfil.',
        explicacion: 'Desde b5 el alfil mira al caballo y, detrás, al rey.',
        pistas: {
          'pieza-no-corresponde': 'El alfil va en diagonal. Busca la que pasa por el caballo y el rey.',
          'no-cumple-objetivo': 'Desde ahí no clavas nada. Busca la diagonal que llega al rey.',
        },
      },
    },
    {
      tipo: 'explicacion',
      fen: ATACAR_CLAVADA,
      modo: 'suelta',
      pasos: [
        { di: 'Una pieza clavada es presa fácil. ¡Hay que atacarla!', hacer: [{ marcar: 'c6', tipo: 'objetivo' }] },
        { di: 'Tu peón avanza a d5 y amenaza al caballo.', hacer: [{ limpiar: true }, { mover: ['d4', 'd5'] }, { flecha: ['d5', 'c6'] }] },
        { di: 'El caballo no puede huir: está clavado.', hacer: [{ marcar: 'c6', tipo: 'x' }] },
        { di: 'El peón se lo come. Aunque lo recapturen, ganas un caballo por un peón.', hacer: [{ limpiar: true }, { mover: ['d5', 'c6'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 't01-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '4k3/pppn1p1p/4P3/1B6/8/8/PPP2PPP/4K3 w - - 0 1',
        objetivo: 'llega', pieza: 'e6', destino: 'd7', solucion: ['e6d7'],
        enunciado: 'El caballo de d7 está clavado. ¡Cómelo con tu peón!',
        explicacion: 'El caballo no pudo huir. El peón lo come y da jaque.',
        pistas: {
          'pieza-no-corresponde': 'Un peón come en diagonal, un paso adelante.',
          'no-cumple-objetivo': 'Busca al caballo clavado. ¿Qué peón tuyo lo ataca?',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 't01-e4', tipo: 'toca', modo: 'ajedrez',
        fen: '4k3/pppp1ppp/8/8/1b6/2N5/PPP2PPP/4K3 w - - 0 1',
        objetivo: 'toca', acepta: { lista: ['c3'] }, solucion: ['c3'],
        enunciado: '¡Ojo! A veces te clavan a ti. Toca tu pieza clavada.',
        explicacion: 'El alfil negro clava tu caballo contra tu rey.',
        pistas: { 'toca-otra': 'Busca una pieza blanca entre el alfil negro y tu rey.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Usa la clavada',
      ejercicios: [
        {
          id: 't01-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: '4k3/ppp2ppp/2n5/8/8/8/PP3PPP/3Q2K1 w - - 0 1',
          objetivo: 'llega', pieza: 'd1', destino: 'a4', solucion: ['d1a4'],
          enunciado: 'Clava el caballo de c6 con tu dama.',
          explicacion: 'La dama en a4 mira al caballo y, detrás, al rey.',
          pistas: {
            'pieza-no-corresponde': 'La dama se mueve recto o en diagonal. Busca la diagonal del rey.',
            'no-cumple-objetivo': 'Desde ahí no clavas nada. Sigue la diagonal que pasa por el caballo.',
          },
        },
        {
          id: 't01-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: '3qk3/ppp2ppp/5n2/6B1/4P3/8/PPP2PPP/4K3 w - - 0 1',
          objetivo: 'llega', pieza: 'e4', destino: 'e5', solucion: ['e4e5'],
          enunciado: 'Tu alfil clava el caballo contra la dama. ¡Ataca al caballo!',
          explicacion: 'Si el caballo se va, el alfil se come la dama.',
          pistas: { 'no-cumple-objetivo': 'Un peón tuyo puede atacar al caballo de f6.' },
        },
        {
          id: 't01-e7', tipo: 'mueve', modo: 'ajedrez',
          fen: '4kr2/pppn1ppp/8/1B6/8/8/PPP2PPP/3Q2K1 w - - 0 1',
          objetivo: 'mate1', solucion: ['d1d7'],
          enunciado: 'Da jaque mate en una jugada. El caballo está clavado.',
          explicacion: 'El caballo clavado no puede comerte y el alfil guarda tu dama.',
          pistas: { 'no-cumple-objetivo': 'Come al caballo de d7. El alfil guarda esa casilla.' },
        },
      ],
    },
    // Línea final: Jayson – Taylor, Los Ángeles (partida rápida), 2005. Fuente: PGN de la carpeta de Eric
    // ("The Budapest Gambit", T. Taylor, Everyman 2009). Jugadas comprobadas con el validador.
    {
      tipo: 'linea',
      id: 't01-linea',
      titulo: 'Una trampa con dos clavadas',
      cabecera: 'Jayson – Taylor · Los Ángeles (partida rápida), 2005',
      lado: 'b',
      final: 'mate',
      intro: 'Una partida real de 2005 que dura solo 8 jugadas. Tú llevas las negras y ganas con la ayuda de dos clavadas. Ofreces un peón para sacar rápido tus piezas: es el Gambito Budapest. ¡Dale a Siguiente!',
      pasos: [
        {
          san: 'd4 Nf6',
          di: 'Las blancas mueven el peón de la dama. Tú sacas el caballo a f6 para vigilar el centro.',
        },
        {
          san: 'c4 e5',
          di: 'Las blancas ponen otro peón en el centro. Tú ofreces el peón de e5 a cambio de piezas activas. Regalar un peón así se llama gambito.',
          hacer: [{ marcar: 'e5', tipo: 'zona' }],
        },
        {
          san: 'dxe5 Ng4',
          di: 'Las blancas aceptan el peón. Tu caballo salta a g4 y mira a e5 para recuperarlo.',
          hacer: [{ flecha: ['g4', 'e5'] }],
        },
        {
          san: 'Bf4 Nc6',
          di: 'El alfil blanco defiende el peón. Tú sacas el otro caballo: dos de tus caballos atacan a e5.',
          hacer: [{ flecha: ['g4', 'e5'] }, { flecha: ['c6', 'e5'] }],
        },
        {
          san: 'Nf3 Bb4+',
          di: 'Las blancas defienden con un caballo. Tu alfil da jaque desde b4: esa diagonal llega derecho al rey blanco.',
          hacer: [{ marcar: 'linea:b4-e1', tipo: 'pista' }],
        },
        {
          san: 'Nbd2 Qe7',
          di: 'El caballo tapa el jaque, pero queda clavado al rey: es una clavada absoluta y no puede moverse. Tu dama sale a e7 y mira la columna e.',
          hacer: [{ marcar: 'd2', tipo: 'x' }, { marcar: 'linea:b4-e1', tipo: 'pista' }],
        },
        {
          san: 'a3 Ngxe5',
          di: 'Las blancas atacan tu alfil, pero tú comes en e5. En la columna e quedan en fila: tu dama, tu caballo, el peón de e2 y el rey blanco. ¡Atento!',
          hacer: [{ marcar: 'linea:e7-e1', tipo: 'pista' }],
        },
        {
          san: 'axb4 Nd3#',
          di: 'Las blancas comen tu alfil. ¡Era la trampa! Tu caballo salta a d3 con jaque y destapa a la dama: el peón de e2 queda clavado y no puede comerlo. Jaque mate.',
          hacer: [{ marcar: 'e2', tipo: 'x' }, { flecha: ['e7', 'e2'] }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes clavar piezas y aprovecharlo!' },
  ],
};
