// Superaventura 25: Quita al defensor.
// Idea: si una pieza rival está protegida por UNA sola pieza, capturo (o cambio) a esa defensora y luego me llevo lo que protegía.
// Ejemplo real: Kasparov – Jurtaev, URSS, 1977 (blancas ganan). Fuente de las jugadas: PGN de Eric,
// "Mastering the Opening [Everyman 2003] - Jacobs Byron.pgn" (cabecera: Event "USSR", Date 1977.??.??, 1-0, 30 jugadas).
// Se muestra el fragmento de las jugadas 23 a 30 (parte de la posición tras 22...hxg6). El PGN termina en 30.Qxg5; no se afirma cómo acabó.
// Comprobado con Stockfish (prof. 15): 26.Nh5 es la mejor jugada blanca; tras 27.Nxf6+ Rxf6 28.Qxg4 la ventaja blanca es de unos 10 peones.
// El alfil de g4 solo está protegido por el caballo de f6 (comprobado con chess.js). Los ejercicios 1 a 3 usan posiciones sencillas inventadas
// solo como ejemplo de la idea; los del desafío son posiciones reales de la partida (juegan blancas, sin voltear).
// Las explicaciones de Capi son originales (CC BY 4.0).

const DEFENSOR = '5rk1/8/5n2/7N/6b1/8/4Q3/6K1 w - - 0 1';
const MATE = '4r1k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1';

export default {
  id: 's25',
  numero: 25,
  titulo: 'Quita al defensor',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Quita al defensor',
      texto: 'Si una pieza está protegida por un solo amigo, ¡quita al amigo y la pieza cae!',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: DEFENSOR,
      modo: 'suelta',
      pasos: [
        { di: 'Mira el alfil negro de g4. Lo protege el caballo de f6.', hacer: [{ marcar: ['g4'], tipo: 'objetivo' }, { flecha: ['f6', 'g4'] }] },
        { di: 'Mi dama quiere comerlo, pero el caballo lo cuida. Si lo como, me recapturan.', hacer: [{ limpiar: true }, { flecha: ['e2', 'g4'] }, { marcar: ['f6'], tipo: 'zona' }] },
        { di: 'Truco: primero quito al defensor. Mi caballo come en f6 y da jaque.', hacer: [{ limpiar: true }, { mover: ['h5', 'f6'] }] },
        { di: 'La torre recupera el caballo, pero el alfil se quedó solo.', hacer: [{ mover: ['f8', 'f6'] }, { marcar: ['g4'], tipo: 'x' }] },
        { di: 'Ahora mi dama come el alfil sin que nadie la recapture. ¡Gané una pieza!', hacer: [{ limpiar: true }, { mover: ['e2', 'g4'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's25-e1', tipo: 'toca', modo: 'ajedrez', fen: DEFENSOR,
        objetivo: 'toca', acepta: { lista: ['f6', 'f8', 'g4', 'g8'] }, solucion: ['f6'],
        enunciado: 'Toca la pieza negra que protege al alfil de g4.',
        explicacion: 'El caballo de f6 protege a g4. Si lo quito, el alfil queda solo.',
        pistas: { 'toca-otra': 'Busca la pieza negra que podría recapturar en g4. Un caballo salta en forma de L.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's25-e2', tipo: 'mueve', modo: 'ajedrez', fen: DEFENSOR,
        objetivo: 'llega', pieza: 'h5', destino: 'f6', solucion: ['h5f6'],
        enunciado: 'Quita al defensor: come el caballo de f6 con tu caballo.',
        explicacion: 'Nxf6 da jaque. Después, la dama puede comerse el alfil de g4.',
        pistas: {
          'pieza-no-corresponde': 'Usa el caballo de h5. Salta en L hacia la casilla del defensor.',
          'no-cumple-objetivo': 'El defensor está en f6. Tu caballo de h5 puede llegar ahí.',
        },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 's25-e3', tipo: 'mueve', modo: 'ajedrez', fen: MATE,
        objetivo: 'mate1', solucion: ['e1e8'],
        enunciado: 'La torre negra de e8 defiende su fila. ¡Quítala y da mate!',
        explicacion: 'Con Rxe8 el rey no puede escapar: sus propios peones lo tapan.',
        pistas: { 'no-cumple-objetivo': 'Mira la columna e. Tu torre puede comerse a la defensora.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'La partida de Kasparov',
      ejercicios: [
        {
          id: 's25-e4', tipo: 'mueve', modo: 'ajedrez',
          fen: '1qb2rk1/r5b1/p2p1nB1/2pp2B1/p7/6N1/1P2Q1PP/4RR1K w - - 0 26',
          objetivo: 'llega', pieza: 'g3', destino: 'h5', solucion: ['g3h5'],
          enunciado: 'Ataca al caballo de f6, que protege a su rey. Usa tu caballo.',
          explicacion: 'Desde h5 el caballo apunta a f6, el gran defensor negro.',
          pistas: {
            'pieza-no-corresponde': 'Usa el caballo de g3. Salta en L.',
            'no-cumple-objetivo': 'Busca una casilla desde donde el caballo mire a f6.',
          },
        },
        {
          id: 's25-e5', tipo: 'mueve', modo: 'ajedrez',
          fen: '1q3rk1/r5b1/p2p1nB1/2pp2BN/p5b1/8/1P2Q1PP/4RR1K w - - 2 27',
          objetivo: 'llega', pieza: 'h5', destino: 'f6', solucion: ['h5f6'],
          enunciado: 'El alfil de g4 está protegido por el caballo de f6. ¡Quita al defensor!',
          explicacion: 'Nxf6+ da jaque y deja sin protección al alfil de g4.',
          pistas: {
            'pieza-no-corresponde': 'El caballo de h5 es el que puede comer en f6.',
            'no-cumple-objetivo': 'Come al caballo que protege a g4. Además da jaque.',
          },
        },
        {
          id: 's25-e6', tipo: 'mueve', modo: 'ajedrez',
          fen: '1q4k1/r5b1/p2p1rB1/2pp2B1/p5b1/8/1P2Q1PP/4RR1K w - - 0 28',
          objetivo: 'llega', pieza: 'e2', destino: 'g4', solucion: ['e2g4'],
          enunciado: 'Ya no hay defensor. ¡Come el alfil de g4 con tu dama!',
          explicacion: 'El alfil estaba sin protección: Qxg4 gana una pieza.',
          pistas: {
            'pieza-no-corresponde': 'Tu dama de e2 mira esa diagonal.',
            'no-cumple-objetivo': 'Busca el alfil negro que quedó solo.',
          },
        },
      ],
    },
    // Línea: Kasparov – Jurtaev, URSS, 1977. Jugadas 23 a 30. FEN = posición tras 22...hxg6 (blancas juegan).
    {
      tipo: 'linea',
      id: 's25-linea',
      titulo: 'Quitar al defensor en acción',
      cabecera: 'Kasparov – Jurtaev · URSS, 1977',
      fen: '1qb1nrk1/r5b1/pn1pp1p1/2pP4/p7/2NBB1N1/1P2Q1PP/4RR1K w - - 0 23',
      lado: 'w',
      intro: 'Una partida de 1977 en la URSS: Kasparov jugó con blancas contra Jurtaev y ganó. Vemos las jugadas 23 a 30. Fíjate cómo las blancas quitan al caballo que protegía al alfil y al rey negro.',
      pasos: [
        {
          san: 'Bxg6 Nf6',
          di: 'El alfil blanco come en g6 y mira al caballo de e8. El caballo huye a f6, donde protege a su rey.',
          hacer: [{ flecha: ['g6', 'e8'] }],
        },
        {
          san: 'Bg5 Nbxd5',
          di: 'El otro alfil sale a g5 y ataca al caballo de f6. Las negras comen el peón de d5 con su otro caballo.',
          hacer: [{ flecha: ['g5', 'f6'] }],
        },
        {
          san: 'Nxd5 exd5',
          di: 'Se cambian los caballos en d5. Mira que el caballo de f6 sigue ahí: es el gran defensor del rey negro.',
          hacer: [{ marcar: ['f6'], tipo: 'zona' }],
        },
        {
          san: 'Nh5 Bg4',
          di: 'Mi caballo salta a h5 y también ataca a f6. Las negras sacan el alfil a g4 y atacan mi dama. Ese alfil lo protege el caballo de f6.',
          hacer: [{ flecha: ['h5', 'f6'] }, { flecha: ['f6', 'g4'] }],
        },
        {
          san: 'Nxf6+ Rxf6',
          di: '¡Quito al defensor! El caballo come en f6 con jaque y la torre negra tiene que recapturar. El alfil de g4 se queda solo.',
          hacer: [{ marcar: ['g4'], tipo: 'x' }],
        },
        {
          san: 'Qxg4 Rxg6',
          di: 'Mi dama come el alfil sin que nadie lo proteja. Las negras se llevan el alfil de g6 con la torre.',
          hacer: [{ flecha: ['e2', 'g4'] }],
        },
        {
          san: 'Qh5 Rxg5',
          di: 'La dama ataca la torre de g6, pero las negras comen el alfil de g5.',
          hacer: [{ flecha: ['h5', 'g6'] }],
        },
        {
          san: 'Qxg5',
          di: 'La dama recupera en g5. Según el motor de análisis, las blancas quedan ganando con mucha ventaja. Quitar al defensor funcionó.',
          hacer: [{ marcar: ['g5'], tipo: 'sol' }],
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes quitar al defensor! Busca quién protege a la pieza y quítalo.' },
  ],
};
