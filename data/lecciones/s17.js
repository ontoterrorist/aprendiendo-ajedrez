// Superaventura 17: El peón pasado.
// Idea: un peón pasado no tiene peones rivales delante ni en las columnas vecinas. Hay que empujarlo, apoyarlo desde atrás y evitar que lo bloqueen.
// Línea: Fischer – Olafsson, Torneo Interzonal de Estocolmo, 20-02-1962 (Fischer lleva las blancas y gana). Fragmento: jugadas 24 a 33.
// Fuente de las jugadas: "1962a Interzonal Tournament - Stockholm.pgn" (Mega Training Pack / World Championships - Database, ciclo 1961-63).
// Los ejercicios 5 a 7 salen de posiciones reales de esa partida (comprobadas con evaluar.mjs); los cuatro primeros usan tableros de enseñanza.
// Las explicaciones de Capi son originales (CC BY 4.0).

const PASADO = '1n4k1/pp3p1p/8/3P4/8/8/PP4PP/4K3 w - - 0 1';

export default {
  id: 's17',
  numero: 17,
  titulo: 'El peón pasado',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'El peón pasado',
      texto: 'Un peón con el camino libre hacia la corona. ¡Aprende a empujarlo!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: PASADO,
      modo: 'suelta',
      pasos: [
        { di: 'Mira el peón blanco de d5. En su columna y en las de al lado no hay peones negros delante.', hacer: [{ marcar: ['c6', 'd6', 'e6', 'c7', 'd7', 'e7', 'c8', 'd8', 'e8'], tipo: 'zona' }, { marcar: 'd5', tipo: 'sol' }] },
        { di: 'Ningún peón rival puede pararlo ni comerlo. Eso es un peón pasado.', hacer: [{ limpiar: true }, { marcar: 'd5', tipo: 'sol' }, { flecha: ['d5', 'd8'] }] },
        { di: 'Hay que empujarlo: cada paso lo acerca a la corona.', hacer: [{ limpiar: true }, { mover: ['d5', 'd6'] }] },
        { di: 'Pero las piezas rivales intentan bloquearlo. El caballo salta a d7, justo delante.', hacer: [{ mover: ['b8', 'd7'] }, { marcar: 'd7', tipo: 'x' }] },
        { di: 'Un peón bloqueado no avanza. Por eso hay que apoyarlo con tus piezas.', hacer: [{ limpiar: true }, { marcar: ['d6', 'd7'], tipo: 'pista' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's17-e1', tipo: 'toca', modo: 'ajedrez',
        fen: '4k3/pp3p1p/8/3P4/8/2P5/PP4PP/4K3 w - - 0 1',
        objetivo: 'toca', acepta: { lista: ['d5', 'c3', 'b2', 'g2'] }, solucion: ['d5'],
        enunciado: 'Toca el peón blanco que es pasado.',
        explicacion: 'El de d5: no hay peones negros ni delante ni en c y e.',
        pistas: { 'toca-otra': 'Busca el peón al que ningún peón negro puede cerrar el paso ni comer.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's17-e2', tipo: 'toca', modo: 'ajedrez',
        fen: '6k1/pp3p1p/3n4/3P4/8/8/PP4PP/4K3 w - - 0 1',
        objetivo: 'toca', acepta: { lista: ['d6', 'd5', 'b7'] }, solucion: ['d6'],
        enunciado: 'Un caballo negro bloquea el peón pasado. Tócalo.',
        explicacion: 'El caballo de d6 está justo delante del peón y le cierra el paso.',
        pistas: { 'toca-otra': 'El bloqueador está delante de tu peón, en su misma columna.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's17-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: '6k1/pp3p1p/8/3P4/8/8/PP4PP/4K3 w - - 0 1',
        objetivo: 'llega', pieza: 'd5', destino: 'd6', solucion: ['d5d6'],
        enunciado: 'Empuja tu peón pasado un paso.',
        explicacion: 'Cada paso lo acerca a la corona. Nadie lo puede parar con peones.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el peón que tiene el camino libre: el de d5.',
          'no-cumple-objetivo': 'El peón avanza recto, una casilla.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's17-e4', tipo: 'mueve', modo: 'ajedrez',
        fen: '6k1/p4ppp/8/8/3p1N2/8/PP3PPP/4K3 w - - 0 1',
        objetivo: 'llega', pieza: 'f4', destino: 'd3', solucion: ['f4d3'],
        enunciado: 'Los negros tienen un peón pasado en d4. ¡Bloquéalo con el caballo!',
        explicacion: 'Nd3 se pone delante del peón y le cierra el paso.',
        pistas: {
          'pieza-no-corresponde': 'Usa el caballo. Salta en forma de L.',
          'no-cumple-objetivo': 'Pon el caballo justo delante del peón negro, en la casilla por donde avanzaría.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Empuja el peón pasado',
      ejercicios: [
        {
          id: 's17-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r2r2k1/5ppp/p2P4/5R2/1p1p4/1P6/1PP3PP/3R2K1 w - - 1 24',
          objetivo: 'captura', destino: 'd4', solucion: ['d1d4'],
          enunciado: 'Tu peón de d6 es pasado. Pon la torre detrás de él, comiendo en d4.',
          explicacion: 'Rxd4: la torre queda detrás del peón pasado y lo empuja desde atrás.',
          pistas: {
            'pieza-no-corresponde': 'Usa la torre que está en la columna d.',
            'no-cumple-objetivo': 'Come el peón negro que está en la columna d.',
          },
        },
        {
          id: 's17-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: '2rr4/5kpp/3P1p2/p7/1pR5/1P6/1PPR2PP/6K1 w - - 2 28',
          objetivo: 'llega', pieza: 'c4', destino: 'c7', solucion: ['c4c7'],
          enunciado: 'Sube la torre de c4 hasta la fila 7 dando jaque.',
          explicacion: 'Rc7+: la torre ataca al rey y a los peones, mientras el peón pasado espera.',
          pistas: {
            'pieza-no-corresponde': 'Mueve la torre de c4: sube recto por su columna.',
            'no-cumple-objetivo': 'Sube la torre hasta la fila 7, la penúltima del tablero.',
          },
        },
        {
          id: 's17-e7', tipo: 'mueve', modo: 'ajedrez',
          fen: '2rr4/4R1p1/3P1pk1/p6p/1p6/1P6/1PPR2PP/6K1 w - - 0 30',
          objetivo: 'llega', pieza: 'd6', destino: 'd7', solucion: ['d6d7'],
          enunciado: 'Tus torres lo apoyan. ¡Empuja el peón pasado a la fila 7!',
          explicacion: 'd7: el peón está a un paso de coronar y ata a las torres negras.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el peón pasado, el de d6.',
            'no-cumple-objetivo': 'El peón sube una casilla, justo delante de las torres blancas.',
          },
        },
      ],
    },
    // Fragmento de Fischer – Olafsson (Interzonal de Estocolmo, 1962). Posición inicial: tras 23...Rfd8, mueven blancas (jugada 24).
    {
      tipo: 'linea',
      id: 's17-linea',
      titulo: 'Fischer empuja el peón pasado',
      cabecera: 'Fischer – Olafsson · Torneo Interzonal, Estocolmo, 1962',
      fen: 'r2r2k1/5ppp/p2P4/5R2/1p1p4/1P6/1PP3PP/3R2K1 w - - 1 24',
      lado: 'w',
      final: 'abandono',
      intro: 'Una partida real: Robert Fischer (blancas) contra Friðrik Ólafsson, en el Interzonal de Estocolmo de 1962. Las blancas tienen un peón pasado en d6. Mira cómo lo apoya Fischer con las torres hasta que las negras se rinden.',
      pasos: [
        {
          san: 'Rxd4 Rac8',
          di: 'Las blancas tienen un peón pasado en d6: ningún peón negro lo puede parar. La torre come el peón de d4 y queda detrás del peón pasado, empujándolo.',
          hacer: [{ marcar: 'd6', tipo: 'sol' }, { flecha: ['d1', 'd4'] }],
        },
        {
          san: 'Rf2 a5',
          di: 'La otra torre blanca se va a f2, desde donde podrá volver a la columna d. Las negras avanzan su peón de a.',
          hacer: [{ flecha: ['f5', 'f2'] }],
        },
        {
          san: 'Rfd2 f6',
          di: 'Ahora las dos torres blancas están en la columna d, detrás del peón pasado. Las negras mueven el peón de f.',
          hacer: [{ flecha: ['f2', 'd2'] }, { marcar: 'columna:d', tipo: 'pista' }],
        },
        {
          san: 'Rc4 Kf7',
          di: 'La torre de d4 se va a c4, a la columna c, donde no hay peones negros. El rey negro sube a f7.',
          hacer: [{ flecha: ['d4', 'c4'] }],
        },
        {
          san: 'Rc7+ Kg6',
          di: 'La torre entra en la fila 7 con jaque. El rey negro se va a g6. El peón de d6 sigue en pie y no se puede comer.',
          hacer: [{ flecha: ['c4', 'c7'] }, { marcar: 'c7', tipo: 'sol' }],
        },
        {
          san: 'Re7 h5',
          di: 'La torre de c7 pasa a e7, para apoyar el empujón del peón. Las negras avanzan su peón de h.',
          hacer: [{ flecha: ['c7', 'e7'] }],
        },
        {
          san: 'd7 Rc7',
          di: 'El peón pasado llega a d7, a un paso de coronar. La torre negra de d8 le cierra el camino, y la otra torre negra se mueve a c7.',
          hacer: [{ flecha: ['d6', 'd7'] }, { marcar: 'd8', tipo: 'x' }],
        },
        {
          san: 'c4 Kh7',
          di: 'Las blancas avanzan el peón de c y las negras mueven su rey. El peón de d7 sigue apoyado por las torres.',
          hacer: [{ flecha: ['c2', 'c4'] }],
        },
        {
          san: 'h4 Kg6',
          di: 'Las blancas mueven el peón de h. Las negras llevan el rey otra vez a g6.',
        },
        {
          san: 'Rd5',
          di: 'La torre de d2 sube a d5 y apoya el peón desde atrás. Las negras se rinden: el peón pasado de d7, apoyado por las torres, es demasiado fuerte.',
          hacer: [{ flecha: ['d2', 'd5'] }, { marcar: 'd7', tipo: 'sol' }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes qué es un peón pasado y cómo empujarlo!' },
  ],
};
