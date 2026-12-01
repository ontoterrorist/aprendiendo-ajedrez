// Superaventura 19: Columna abierta.
// Idea: una columna sin peones es una autopista para las torres. Pon tu torre en ella y entra por la fila 7.
// Línea: Botvinnik – Szabo, Memorial Alekhine, 1955 (año y evento tal como vienen en el PGN). Fragmento: jugadas 18 a 27 de las blancas.
// Fuente de las jugadas: "a21.pgn" (Mega Training Pack / Openings - Learning / All Chess Openings a00 to a99 - Study Database).
// Los ejercicios 3 a 7 salen de posiciones reales de esa partida (comprobadas con evaluar.mjs); los dos primeros usan un tablero de enseñanza.
// Las explicaciones de Capi son originales (CC BY 4.0).

const AUTOPISTA = '6k1/ppp1pppp/8/8/8/8/PPP1PPPP/3RK3 w - - 0 1';

export default {
  id: 's19',
  numero: 19,
  titulo: 'Columna abierta',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Columna abierta',
      texto: 'Una columna sin peones es una autopista para tu torre. ¡Vamos a usarla!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: AUTOPISTA,
      modo: 'suelta',
      pasos: [
        { di: 'Mira la columna d. No tiene ningún peón, ni blanco ni negro.', hacer: [{ marcar: 'columna:d', tipo: 'zona' }] },
        { di: 'Eso se llama columna abierta. Para una torre es una autopista libre.', hacer: [{ marcar: 'd1', tipo: 'sol' }, { flecha: ['d1', 'd7'] }] },
        { di: 'La torre ya está en la columna. Ahora puede entrar hasta el otro lado.', hacer: [{ limpiar: true }, { mover: ['d1', 'd7'] }] },
        { di: 'Desde d7 ataca los peones de c7 y de e7, y nadie la puede echar.', hacer: [{ marcar: ['c7', 'e7'], tipo: 'objetivo' }, { flecha: ['d7', 'c7'] }, { flecha: ['d7', 'e7'] }] },
        { di: 'Dónde poner la torre: en una columna abierta. Si no hay, ¡se abre cambiando peones!', hacer: [{ reiniciar: true }, { marcar: 'columna:d', tipo: 'pista' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's19-e1', tipo: 'toca', modo: 'ajedrez', fen: AUTOPISTA,
        objetivo: 'toca', acepta: { columna: 'd' }, solucion: ['d4'],
        enunciado: 'Toca una casilla de la columna abierta, la que no tiene peones.',
        explicacion: 'La columna d no tiene peones. Cualquier casilla de ella vale.',
        pistas: { 'toca-otra': 'Busca la columna donde no hay ningún peón, ni blanco ni negro.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's19-e2', tipo: 'mueve', modo: 'ajedrez',
        fen: '6k1/ppp1pppp/8/8/8/8/PPP1PPPP/R3K3 w - - 0 1',
        objetivo: 'llega', pieza: 'a1', destino: 'd1', solucion: ['a1d1'],
        enunciado: 'Pon tu torre en la columna abierta.',
        explicacion: 'Desde d1 la torre ve toda la columna d.',
        pistas: {
          'pieza-no-corresponde': 'Usa la torre. Va recta por las filas y las columnas.',
          'no-cumple-objetivo': 'Lleva la torre a la columna que no tiene peones.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's19-e3', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r4rk1/1p1nnp2/2p3p1/p3b2p/P1P1P2P/2N1B1P1/R3NPK1/5R2 w - - 0 19',
        objetivo: 'llega', pieza: 'a2', destino: 'd2', solucion: ['a2d2'],
        enunciado: 'La columna d está abierta. ¡Lleva la torre de a2 allí!',
        explicacion: 'Rd2: la torre ocupa la columna y ataca al caballo de d7.',
        pistas: {
          'pieza-no-corresponde': 'Mueve la torre de a2, por su fila hacia la derecha.',
          'no-cumple-objetivo': 'Pon la torre en la columna d, la que no tiene peones.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Entra por la columna',
      ejercicios: [
        {
          id: 's19-e4', tipo: 'mueve', modo: 'ajedrez',
          fen: 'rn3rk1/1p1qnp2/2p3p1/p3b2p/P1P1P2P/2N1B1P1/R3NPK1/3Q1R2 w - - 0 18',
          objetivo: 'captura', destino: 'd7', solucion: ['d1d7'],
          enunciado: 'Las damas se miran por la columna d. ¡Cómete la negra!',
          explicacion: 'Qxd7: las damas se cambian por la columna abierta.',
          pistas: {
            'pieza-no-corresponde': 'Mueve la dama. Mira la columna d, está sin peones.',
            'no-cumple-objetivo': 'Come la dama negra que está en tu misma columna.',
          },
        },
        {
          id: 's19-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r4rk1/1p1nnp2/2p3p1/p6p/P1P1P2P/2b1B1P1/3RNPK1/5R2 w - - 0 20',
          objetivo: 'captura', destino: 'd7', solucion: ['d2d7'],
          enunciado: 'Tu torre entra por la columna d. ¡Come el caballo de d7!',
          explicacion: 'Rxd7: la torre llega a la fila 7 y ataca peones y piezas.',
          pistas: {
            'pieza-no-corresponde': 'Usa la torre de la columna d.',
            'no-cumple-objetivo': 'Sube por la columna d y come al caballo negro.',
          },
        },
        {
          id: 's19-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r3r1k1/1p1Rn3/2p3p1/p1P2p1p/Pb2P2P/4B1P1/4NPK1/3R4 w - - 0 23',
          objetivo: 'captura', destino: 'b7', solucion: ['d7b7'],
          enunciado: 'Tu torre está en la fila 7. ¡Cómete un peón!',
          explicacion: 'Rxb7: la torre come un peón sin salir de la fila 7.',
          pistas: {
            'pieza-no-corresponde': 'Mueve la torre de d7, por la fila hacia la izquierda.',
            'no-cumple-objetivo': 'En la fila 7 hay un peón negro indefenso, a la izquierda.',
          },
        },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's19-e7', tipo: 'mueve', modo: 'ajedrez',
        fen: 'r3r1k1/1p1Rnp2/2p3p1/p1P4p/Pb2P2P/4B1P1/4NPK1/5R2 w - - 1 22',
        objetivo: 'llega', pieza: 'f1', destino: 'd1', solucion: ['f1d1'],
        enunciado: 'Lleva la otra torre a la columna d. ¡Dos torres juntas!',
        explicacion: 'Rfd1: las dos torres en la columna abierta se apoyan.',
        pistas: {
          'pieza-no-corresponde': 'Mueve la torre que aún no está en la columna d.',
          'no-cumple-objetivo': 'Lleva la torre de f1 a la columna d, por la primera fila.',
        },
      },
    },
    // Fragmento de Botvinnik – Szabo (Memorial Alekhine, 1955). Posición inicial: tras 17...Bxe5, mueven blancas (jugada 18).
    {
      tipo: 'linea',
      id: 's19-linea',
      titulo: 'Botvinnik entra por la columna d',
      cabecera: 'Botvinnik – Szabo · Memorial Alekhine, 1955',
      fen: 'rn3rk1/1p1qnp2/2p3p1/p3b2p/P1P1P2P/2N1B1P1/R3NPK1/3Q1R2 w - - 0 18',
      lado: 'w',
      final: 'abandono',
      intro: 'Una partida real de Mijaíl Botvinnik (blancas) contra László Szabó, en el Memorial Alekhine de 1955. La columna d se quedó sin peones. Mira cómo las blancas la usan: damas fuera, torre dentro.',
      pasos: [
        {
          san: 'Qxd7 Nxd7',
          di: 'Las damas se miran de frente por la columna d, que está abierta. Las blancas las cambian y el caballo negro recupera en d7.',
          hacer: [{ marcar: 'columna:d', tipo: 'pista' }, { flecha: ['d1', 'd7'] }],
        },
        {
          san: 'Rd2 Bxc3',
          di: 'Ahora la torre ocupa la columna d y ataca al caballo de d7. El alfil negro aprovecha para comer el caballo de c3.',
          hacer: [{ flecha: ['a2', 'd2'] }, { flecha: ['d2', 'd7'] }],
        },
        {
          san: 'Rxd7 Bb4',
          di: 'La torre blanca entra por la columna d y come el caballo de d7. Ya está en la fila 7, donde ataca peones y piezas negras.',
          hacer: [{ flecha: ['d2', 'd7'] }, { marcar: 'd7', tipo: 'sol' }],
        },
        {
          san: 'c5 Rfe8',
          di: 'El peón blanco avanza a c5 y cierra la diagonal del alfil negro hacia el centro. Las negras llevan una torre a e8.',
          hacer: [{ flecha: ['c4', 'c5'] }],
        },
        {
          san: 'Rfd1 f5',
          di: 'La otra torre blanca viene a la columna d: dos torres en la misma columna se apoyan. Las negras empujan el peón de f.',
          hacer: [{ flecha: ['f1', 'd1'] }, { marcar: 'columna:d', tipo: 'pista' }],
        },
        {
          san: 'Rxb7 fxe4',
          di: 'La torre de d7 come el peón de b7 sin salir de la fila 7. Las negras comen un peón en e4.',
          hacer: [{ flecha: ['d7', 'b7'] }, { marcar: 'b7', tipo: 'objetivo' }],
        },
        {
          san: 'Rd6 Kf7',
          di: 'La otra torre sube a d6 y ataca el peón de c6. El rey negro se acerca al centro.',
          hacer: [{ flecha: ['d1', 'd6'] }, { marcar: 'c6', tipo: 'objetivo' }],
        },
        {
          san: 'Nf4 Reb8',
          di: 'El caballo blanco sale a f4. Las negras ponen una torre en b8, frente a la torre blanca de b7.',
          hacer: [{ flecha: ['e2', 'f4'] }],
        },
        {
          san: 'Rbd7 Ke8',
          di: 'La torre blanca vuelve a d7, y la torre de d6 la protege. El rey negro se queda en e8, junto a ellas.',
          hacer: [{ flecha: ['b7', 'd7'] }, { marcar: ['d6', 'd7'], tipo: 'sol' }],
        },
        {
          san: 'Ne6',
          di: 'El caballo llega a e6 y las dos torres siguen en la columna d. La partida termina aquí con victoria de las blancas.',
          hacer: [{ flecha: ['f4', 'e6'] }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes usar una columna abierta!' },
  ],
};
