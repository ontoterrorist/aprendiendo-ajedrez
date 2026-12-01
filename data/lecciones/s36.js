// Superaventura 36: La oposición.
// Idea: los dos reyes frente a frente, con una casilla en medio. Quien NO tiene que mover tiene la oposición y gana el paso.
// Ejemplo real: Lautier – Anand, Monaco (partida rápida a ciegas), 2000, jugadas 61 a 72 de un final de reyes y peones.
// Fuente de las jugadas: PGN de Eric, "Starting Out - The Slav and Semi-Slav [Everyman 2005]" (Glenn Flear), partida de 144 plies, resultado 0-1.
// El fragmento empieza tras 60...Kf3 (fen del PGN) y llega hasta 72...Kd4, donde acaba la partida en el PGN (el PGN no dice cómo).
// Comprobado con Stockfish (prof. 24): en la posición de partida las blancas están perdidas (-16); tras 72...Kd4 toda jugada blanca pierde.
// Ejercicios: posiciones reales de esa partida con los colores cambiados (Anand llevaba las negras), más una posición sencilla de reyes y peón
// ('8/8/8/3k4/8/3K4/3P4/8': con el turno de las negras ganan las blancas, con el turno de las blancas son tablas, según Stockfish).
// Las explicaciones de Capi son originales (CC BY 4.0).

const BASICA = '8/8/8/3k4/8/3K4/3P4/8 w - - 0 1';

export default {
  id: 's36',
  numero: 36,
  titulo: 'La oposición',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'La oposición',
      texto: 'Dos reyes frente a frente. ¡Gana el que NO tiene que mover!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: BASICA,
      modo: 'suelta',
      pasos: [
        { di: 'Mira los dos reyes: uno frente al otro, con una casilla en medio.', hacer: [{ marcar: 'd4', tipo: 'zona' }, { flecha: ['d3', 'd4'] }, { flecha: ['d5', 'd4'] }] },
        { di: 'Los reyes no pueden tocarse. La casilla del medio está prohibida para los dos.', hacer: [{ limpiar: true }, { marcar: 'd4', tipo: 'x' }] },
        { di: 'Ahora le toca mover al rey negro. Tiene que apartarse y dejar pasar.', hacer: [{ limpiar: true }, { mover: ['d5', 'e5'] }] },
        { di: 'Mi rey blanco aprovecha y avanza por el lado: ¡ya pasó!', hacer: [{ mover: ['d3', 'c4'] }, { flecha: ['d3', 'c4'] }] },
        { di: 'Quien NO tiene que mover tiene la oposición. Quien mueve, cede el paso.', hacer: [{ reiniciar: true }, { marcar: 'd3', tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's36-e1', tipo: 'toca', modo: 'ajedrez', fen: BASICA,
        objetivo: 'toca', acepta: { lista: ['d4'] }, solucion: ['d4'],
        enunciado: 'Toca la casilla que queda entre los dos reyes.',
        explicacion: 'Esa casilla es de nadie: ningún rey puede pisarla.',
        pistas: { 'toca-otra': 'Busca la casilla que está justo en medio de los dos reyes.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's36-e2', tipo: 'toca', modo: 'ajedrez', fen: '8/8/8/2p5/p1P5/P1K1k3/8/8 w - - 5 63',
        objetivo: 'toca', acepta: { lista: ['c3', 'e3'] }, solucion: ['e3'],
        enunciado: 'Les toca mover a las blancas. Toca el rey que tiene la oposición.',
        explicacion: 'El rey negro de e3 no mueve: tiene la oposición. El blanco debe ceder.',
        pistas: { 'toca-otra': 'Tiene la oposición el rey al que NO le toca mover.' },
      },
    },
    {
      tipo: 'explicacion',
      fen: BASICA,
      modo: 'suelta',
      pasos: [
        { di: 'Ojo: si el que tiene que mover soy yo, la oposición es del rival.', hacer: [{ marcar: 'd5', tipo: 'sol' }, { marcar: 'd3', tipo: 'zona' }] },
        { di: 'Mi rey se aparta y el negro avanza: ya no puedo ganar. ¡Tablas!', hacer: [{ limpiar: true }, { mover: ['d3', 'e3'] }, { mover: ['d5', 'e5'] }] },
        { di: 'Por eso en los finales hay que cuidar quién mueve. ¡Un solo paso lo cambia todo!', hacer: [{ reiniciar: true }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's36-e3', tipo: 'mueve', modo: 'ajedrez', fen: '8/8/p1k5/P1p1K3/2P5/8/8/8 w - - 0 1',
        objetivo: 'llega', pieza: 'e5', destino: 'e6', solucion: ['e5e6'],
        enunciado: 'Colores cambiados: toma la oposición. Pon tu rey frente al negro, con una casilla en medio.',
        explicacion: 'Rey en e6 frente al de c6, con d6 en medio. Ahora le toca mover al rival.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el rey. Es el que va a quedar frente al rival.',
          'no-cumple-objetivo': 'Tu rey tiene que quedar en la misma fila que el negro, con una casilla en medio.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's36-e4', tipo: 'mueve', modo: 'ajedrez', fen: '8/2k5/p3K3/P1p5/2P5/8/8/8 w - - 0 1',
        objetivo: 'llega', pieza: 'e6', destino: 'e7', solucion: ['e6e7'],
        enunciado: 'Colores cambiados: toma la oposición otra vez. Frente al rey negro, con una casilla en medio.',
        explicacion: 'Rey en e7 y rey negro en c7, con d7 en medio. Las negras tienen que ceder.',
        pistas: {
          'pieza-no-corresponde': 'Mueve el rey, no un peón.',
          'no-cumple-objetivo': 'Busca la casilla que queda en la misma fila del rey negro, a dos columnas.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Usa la oposición',
      ejercicios: [
        {
          id: 's36-e5', tipo: 'toca', modo: 'ajedrez', fen: '8/8/8/2p5/p1P5/P7/2K1k3/8 w - - 7 64',
          objetivo: 'toca', acepta: { lista: ['c2', 'e2'] }, solucion: ['e2'],
          enunciado: 'Es el turno de las blancas. Toca el rey que tiene la oposición.',
          explicacion: 'El negro de e2 está frente al blanco de c2 y no le toca mover.',
          pistas: { 'toca-otra': 'Tiene la oposición el rey al que NO le toca mover.' },
        },
        {
          id: 's36-e6', tipo: 'mueve', modo: 'ajedrez', fen: '8/4K3/p1k5/P1p5/2P5/8/8/8 w - - 0 1',
          objetivo: 'llega', pieza: 'e7', destino: 'e6', solucion: ['e7e6'],
          enunciado: 'Colores cambiados: vuelve a ponerte frente al rey negro, con una casilla en medio.',
          explicacion: 'Rey en e6 frente al de c6. Las negras no tienen buenas jugadas con el rey.',
          pistas: {
            'pieza-no-corresponde': 'Mueve el rey.',
            'no-cumple-objetivo': 'Baja un paso para quedar en la misma fila del rey negro.',
          },
        },
        {
          id: 's36-e7', tipo: 'mueve', modo: 'ajedrez', fen: '8/3k4/p7/P1pK4/2P5/8/8/8 w - - 0 1',
          objetivo: 'captura', destino: 'c5', solucion: ['d5c5'],
          enunciado: 'Colores cambiados: tu rey puede entrar a comer un peón negro. ¡Cómelo!',
          explicacion: 'El rey negro está lejos y no protege el peón de c5. Tu rey lo come.',
          pistas: { 'no-cumple-objetivo': 'Tu rey está al lado de un peón negro. Cómelo.' },
        },
      ],
    },
    // Fragmento real: Lautier – Anand, Monaco (partida rápida a ciegas), 2000. Jugadas 61 a 72.
    {
      tipo: 'linea',
      id: 's36-linea',
      titulo: 'Un rey que no cede el paso',
      cabecera: 'Lautier – Anand · Monaco (partida rápida a ciegas), 2000',
      fen: '8/8/8/2p5/p1P5/P2K1k2/8/8 w - - 1 61',
      lado: 'b',
      intro: 'Una partida real del año 2000. Es un final de reyes y peones. Tú llevas las negras (Anand). Con el rey blanco en d3 y el negro en f3, le toca mover a Lautier. ¡Fíjate cómo Anand no le deja pasar!',
      pasos: [
        {
          san: 'Kd2 Ke4',
          di: 'Los reyes estaban frente a frente (d3 y f3) y le tocaba mover a las blancas: Lautier tuvo que apartarse con Kd2. El rey negro avanza a e4.',
          hacer: [{ marcar: ['e3'], tipo: 'zona' }, { flecha: ['f3', 'e4'] }],
        },
        {
          san: 'Kc3 Ke3',
          di: 'Otra vez frente a frente: reyes en c3 y e3, con d3 en medio. Le vuelve a tocar mover a las blancas.',
          hacer: [{ marcar: ['d3'], tipo: 'zona' }],
        },
        {
          san: 'Kc2 Ke2',
          di: 'El rey blanco baja y el negro baja con él: c2 y e2, con d2 en medio. Anand siempre se queda frente a él.',
          hacer: [{ marcar: ['d2'], tipo: 'zona' }],
        },
        {
          san: 'Kc3 Ke3',
          di: 'Las blancas suben otra vez y las negras también. Se repite la posición: las blancas no consiguen quitar al rey negro de su camino.',
          hacer: [{ marcar: ['d3'], tipo: 'zona' }],
        },
        {
          san: 'Kc2 Kd4',
          di: 'Ahora Anand cambia de plan y sube a d4. Desde allí ataca el peón blanco de c4, y el rey blanco, en c2, está demasiado lejos para defenderlo.',
          hacer: [{ flecha: ['d4', 'c4'] }],
        },
        {
          san: 'Kd2 Kxc4',
          di: 'Kd2 no defiende el peón. El rey negro se lo come y ya tiene un peón de ventaja.',
          hacer: [{ marcar: ['c4'], tipo: 'objetivo' }],
        },
        {
          san: 'Kc2 Kd4',
          di: 'El rey negro vuelve a d4. Fíjate: se queda cerca del peón de c5 para protegerlo y mantiene al rey blanco encerrado cerca de su casa.',
        },
        {
          san: 'Kd2 c4',
          di: 'El peón de c5 avanza a c4. Ya no tiene peones blancos delante: es un peón pasado, y el rey lo protege.',
          hacer: [{ flecha: ['c5', 'c4'] }],
        },
        {
          san: 'Kc2 c3',
          di: 'El peón sigue a c3, siempre protegido por el rey de d4. El rey blanco no puede pasar por delante: está atrapado en las últimas filas.',
          hacer: [{ marcar: ['c3'], tipo: 'sol' }],
        },
        {
          san: 'Kc1 Kc5',
          di: 'Ahora Anand da un pequeño paseo con el rey: sale a c5, luego a d5 y vuelve. Así, cuando regrese, ¡le tocará mover a Lautier!',
        },
        {
          san: 'Kd1 Kd5',
          di: 'El rey blanco solo puede esperar moviéndose entre c1 y d1. El rey negro da su segundo paso de ida y vuelta.',
        },
        {
          san: 'Kc1 Kd4',
          di: 'Anand vuelve a d4 y es la misma posición de antes, pero ahora le toca mover a las blancas. Cualquier jugada del rey blanco pierde. El PGN termina aquí con victoria de las negras.',
          hacer: [{ marcar: ['c1'], tipo: 'x' }, { marcar: ['d4'], tipo: 'sol' }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes cómo se gana la oposición!' },
  ],
};
