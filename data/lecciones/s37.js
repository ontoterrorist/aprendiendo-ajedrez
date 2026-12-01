// Superaventura 37: Torre tras el peón pasado.
// Idea: la torre se coloca DETRÁS de un peón pasado (suyo o rival). Detrás empuja el peón con todo el camino libre o lo vigila desde lejos;
// delante se queda atada frenándolo.
// Ejemplo real: Ljubojevic – Hjartarson, Interzonal de Szirak, 1987, jugadas 43 a 57 (torre negra detrás del peón de c2).
// Fuente de las jugadas: PGN de Eric, "Play 1.e4 e5! [Everyman 2005]" (Nigel Davies), 114 plies, resultado 0-1; el PGN termina tras 57...a5.
// El PGN no dice cómo acabó la partida, por eso la línea no declara 'final'.
// Stockfish (prof. 22): 43.Rc1 es la mejor para las blancas (-5.9; Rf1 o Re1 dan -10.4); 43...Rc4 es la clara mejor negra al darle la vuelta
// (+5.6 contra +0.2 de Rg4); 44...Kf6 es la mejor; 49.Rxc2 Rxc2 pasa a un final de peones perdido para las blancas (-6.0); 55...Kxa5 es la única que gana.
// Ejercicios: posiciones reales de esa partida; las de Hjartarson (negras) están volteadas ("Colores cambiados").
// Las explicaciones de Capi son originales (CC BY 4.0).

const DESPUES_43 = '8/5pk1/p5pp/P7/2r5/6P1/2p2P1P/2R3K1 w - - 2 44';

export default {
  id: 's37',
  numero: 37,
  titulo: 'Torre tras el peón pasado',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Torre tras el peón pasado',
      texto: 'La torre trabaja mejor detrás del peón. ¡Mira por qué!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: DESPUES_43,
      modo: 'suelta',
      pasos: [
        { di: 'Mira el peón negro de c2. ¡Está a un solo paso de coronar!', hacer: [{ marcar: ['c2'], tipo: 'objetivo' }, { flecha: ['c2', 'c1'] }] },
        { di: 'La torre blanca lo bloquea desde c1: está delante del peón, pegada a él.', hacer: [{ limpiar: true }, { marcar: ['c1'], tipo: 'x' }] },
        { di: 'La torre negra está detrás, en c4. Ve todo el camino del peón.', hacer: [{ limpiar: true }, { marcar: 'linea:c4-c2', tipo: 'pista' }, { marcar: ['c4'], tipo: 'sol' }] },
        { di: 'La torre blanca queda atada a c1: si se va, el peón corona.', hacer: [{ limpiar: true }, { marcar: ['c1'], tipo: 'x' }, { flecha: ['c2', 'c1'] }] },
        { di: 'Regla de Capi: pon tu torre detrás del peón pasado, sea tuyo o del rival.', hacer: [{ limpiar: true }, { marcar: ['c4'], tipo: 'sol' }, { marcar: ['c2'], tipo: 'objetivo' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's37-e1', tipo: 'toca', modo: 'ajedrez', fen: DESPUES_43,
        objetivo: 'toca', acepta: { lista: ['c4', 'c1'] }, solucion: ['c4'],
        enunciado: 'Toca la torre que está DETRÁS del peón negro de c2.',
        explicacion: 'La torre de c4 está detrás del peón. La de c1 está delante, atada.',
        pistas: { 'toca-otra': 'El peón negro va hacia abajo. Detrás de él está la torre que queda arriba.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's37-e2', tipo: 'mueve', modo: 'ajedrez', fen: '8/5pk1/p5pp/P7/6r1/6P1/2p2P1P/3R2K1 w - - 0 43',
        objetivo: 'llega', pieza: 'd1', destino: 'c1', solucion: ['d1c1'],
        enunciado: 'El peón negro de c2 va a coronar en c1. ¡Páralo con tu torre!',
        explicacion: 'Tc1 bloquea el peón, pero tu torre queda atada delante de él.',
        pistas: {
          'pieza-no-corresponde': 'Usa la torre para tapar la casilla donde el peón quiere coronar.',
          'no-cumple-objetivo': 'El peón corona en c1. Pon tu torre en esa casilla.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's37-e3', tipo: 'mueve', modo: 'ajedrez', fen: '2r3k1/2P2p1p/6p1/6R1/p7/P5PP/5PK1/8 w - - 0 1',
        objetivo: 'llega', pieza: 'g5', destino: 'c5', solucion: ['g5c5'],
        enunciado: 'Colores cambiados: tu peón de c7 va a coronar. Pon tu torre DETRÁS de él, en su columna.',
        explicacion: 'Tc5 queda detrás del peón: lo protege y mira todo su camino.',
        pistas: {
          'pieza-no-corresponde': 'Mueve la torre. Tiene que ir a la columna del peón.',
          'no-cumple-objetivo': 'El peón avanza hacia arriba. Tu torre debe quedar debajo de él, en su columna.',
        },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Con la torre bien puesta',
      ejercicios: [
        {
          id: 's37-e4', tipo: 'mueve', modo: 'ajedrez', fen: '2r2k2/2P2p1p/6p1/2R5/p7/P5PP/5PK1/8 w - - 0 1',
          objetivo: 'llega', pieza: 'g2', destino: 'f3', solucion: ['g2f3'],
          enunciado: 'Colores cambiados: tu torre ya está bien. ¡Ahora acerca tu rey al centro!',
          explicacion: 'Con la torre detrás del peón, el rey puede caminar tranquilo hacia el centro.',
          pistas: {
            'pieza-no-corresponde': 'Esta vez mueve el rey.',
            'no-cumple-objetivo': 'El rey da un paso hacia el centro del tablero, hacia arriba y a la izquierda.',
          },
        },
        {
          id: 's37-e5', tipo: 'mueve', modo: 'ajedrez', fen: '8/2r5/3k1pp1/2R4p/p2K3P/P4PP1/8/8 w - - 0 1',
          objetivo: 'captura', destino: 'c7', solucion: ['c5c7'],
          enunciado: 'Colores cambiados: las torres se miran en la columna c. ¡Cambia torres!',
          explicacion: 'Al cambiar las torres queda un final de peones que tu rey gana.',
          pistas: { 'no-cumple-objetivo': 'Tu torre de c5 puede comerse la torre rival de c7.' },
        },
        {
          id: 's37-e6', tipo: 'toca', modo: 'ajedrez', fen: '2r3k1/2P2p1p/6p1/6R1/p7/P5PP/5PK1/8 w - - 0 1',
          objetivo: 'toca', acepta: { lista: ['c8', 'g5'] }, solucion: ['c8'],
          enunciado: 'Colores cambiados: toca la torre rival que está DELANTE de tu peón de c7.',
          explicacion: 'La torre negra de c8 está delante del peón, parada para frenarlo.',
          pistas: { 'toca-otra': 'Tu peón de c7 quiere subir a c8. ¿Qué torre está justo ahí?' },
        },
      ],
    },
    // Fragmento real: Ljubojevic – Hjartarson, Interzonal de Szirak, 1987. Jugadas 43 a 57.
    {
      tipo: 'linea',
      id: 's37-linea',
      titulo: 'La torre que espera detrás',
      cabecera: 'Ljubojevic – Hjartarson · Interzonal de Szirak, 1987',
      fen: '8/5pk1/p5pp/P7/6r1/6P1/2p2P1P/3R2K1 w - - 0 43',
      lado: 'b',
      intro: 'Una partida real del Interzonal de Szirak de 1987. Las negras (Hjartarson) tienen un peón en c2, a un paso de coronar. Tú llevas las negras. Vemos las jugadas 43 a 57; el PGN termina después de la 57.',
      pasos: [
        {
          san: 'Rc1 Rc4',
          di: 'Las blancas tapan c1 con su torre: es la única forma de parar el peón. La torre negra salta a c4, detrás del peón, y mira todo su camino. La blanca queda atada.',
          hacer: [{ marcar: 'linea:c4-c2', tipo: 'pista' }, { marcar: ['c1'], tipo: 'x' }],
        },
        {
          san: 'Kf1 Kf6',
          di: 'Ahora que su torre ya hace el trabajo, las negras mueven el rey hacia el centro.',
          hacer: [{ flecha: ['g7', 'f6'] }],
        },
        {
          san: 'Ke2 Ke5',
          di: 'El rey blanco intenta acercarse al peón de c2. El rey negro sigue avanzando al centro.',
          hacer: [{ flecha: ['f6', 'e5'] }],
        },
        {
          san: 'Kd3 Kd5',
          di: 'El rey blanco ataca la torre de c4 pero el negro se coloca en d5, junto a ella, y la protege.',
          hacer: [{ marcar: ['c4'], tipo: 'sol' }],
        },
        {
          san: 'h4 h5',
          di: 'Las blancas mueven un peón del lado del rey y las negras responden con otro.',
        },
        {
          san: 'f3 f6',
          di: 'Otro par de peones. La torre blanca sigue atada a c1, mirando el peón.',
        },
        {
          san: 'Rxc2 Rxc2',
          di: 'Por fin las blancas se comen el peón con su torre, pero la torre negra de c4 recoge la de c2: ¡se cambian las torres!',
          hacer: [{ marcar: ['c2'], tipo: 'objetivo' }],
        },
        {
          san: 'Kxc2 Kc4',
          di: 'El rey blanco come la torre. Quedan solo reyes y peones, y el rey negro entra por c4, hacia el peón blanco de a5.',
          hacer: [{ flecha: ['d5', 'c4'] }],
        },
        {
          san: 'g4 f5',
          di: 'Las blancas intentan jugar por el lado del rey. Las negras responden con otro peón.',
        },
        {
          san: 'gxh5 gxh5',
          di: 'Se cambian peones. Las negras tienen un peón en h5 y otro en f5; las blancas, un peón en h4 y otro en f3.',
        },
        {
          san: 'Kd2 f4',
          di: 'El peón negro de f5 avanza a f4.',
          hacer: [{ flecha: ['f5', 'f4'] }],
        },
        {
          san: 'Kc2 Kb4',
          di: 'El rey negro va a por el peón blanco de a5.',
          hacer: [{ flecha: ['c4', 'b4'] }, { marcar: ['a5'], tipo: 'objetivo' }],
        },
        {
          san: 'Kd3 Kxa5',
          di: 'El rey negro se come el peón de a5. Es la única jugada que gana: si no, el final puede ser tablas.',
          hacer: [{ marcar: ['a5'], tipo: 'objetivo' }],
        },
        {
          san: 'Ke4 Kb4',
          di: 'El rey blanco ataca el peón de f4 y el negro vuelve a b4.',
        },
        {
          san: 'Kxf4 a5',
          di: 'Las blancas toman f4, pero el peón negro de a6 sale a a5 y es pasado: está lejos del rey blanco. Aquí termina el PGN: el final está ganado para las negras.',
          hacer: [{ marcar: ['a5'], tipo: 'sol' }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes poner la torre detrás del peón pasado!' },
  ],
};
