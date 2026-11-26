// Unidad 13: Empezar la partida. Tres ideas simples:
// (1) peones al centro (d4, e4, d5, e5), (2) sacar caballos y alfiles (sin repetir pieza ni sacar la dama pronto),
// (3) enrocar para poner el rey a salvo. Todo en modo 'ajedrez' desde posiciones de apertura sencillas.

const INICIAL = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const CENTRO = ['d4', 'e4', 'd5', 'e5'];
const TRAS_E4_E5 = 'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2';
const TRAS_CABALLO = 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3';
const LISTO_ENROCAR = 'r1bqk1nr/pppp1ppp/2n5/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4';

export default {
  id: 'u13',
  numero: 13,
  titulo: 'Empezar la partida',
  diapositivas: [
    {
      tipo: 'portada',
      titulo: 'Empezar la partida',
      texto: 'Hoy aprenderás tres ideas para empezar bien una partida.',
      estado: 'contento',
    },
    {
      tipo: 'explicacion',
      fen: INICIAL,
      modo: 'ajedrez',
      pasos: [
        { di: 'Idea uno: ¡controla el centro!', hacer: [] },
        { di: 'El centro son estas cuatro casillas.', hacer: [{ marcar: CENTRO, tipo: 'zona' }] },
        { di: 'Desde el centro, tus piezas llegan a todos lados.', hacer: [] },
        { di: 'Los peones ayudan: avanza el peón del rey dos pasos.', hacer: [{ limpiar: true }, { flecha: ['e2', 'e4'] }, { mover: ['e2', 'e4'] }] },
        { di: 'O el peón de la dama.', hacer: [{ limpiar: true }, { flecha: ['d2', 'd4'] }, { mover: ['d2', 'd4'] }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u13-e1', tipo: 'toca', modo: 'ajedrez', fen: INICIAL,
        objetivo: 'toca', acepta: { lista: CENTRO }, solucion: ['e4'],
        enunciado: 'Toca una de las cuatro casillas del centro.',
        explicacion: 'El centro son d4, e4, d5 y e5.',
        pistas: { 'toca-otra': 'El centro está justo en medio del tablero.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u13-e2', tipo: 'mueve', modo: 'ajedrez', fen: INICIAL,
        objetivo: 'llega', pieza: 'e2', destino: 'e4', solucion: ['e2e4'],
        enunciado: 'Avanza el peón del rey dos pasos hasta el centro.',
        explicacion: 'Tu peón ya manda en el centro.',
        pistas: { 'no-cumple-objetivo': 'Usa el peón que está delante del rey.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u13-e3', tipo: 'mueve', modo: 'ajedrez', fen: INICIAL,
        objetivo: 'llega', pieza: 'd2', destino: 'd4', solucion: ['d2d4'],
        enunciado: 'Ahora avanza el peón de la dama dos pasos.',
        explicacion: 'Otro peón que cuida el centro.',
        pistas: { 'no-cumple-objetivo': 'Usa el peón que está delante de la dama.' },
      },
    },
    {
      tipo: 'explicacion',
      fen: TRAS_E4_E5,
      modo: 'ajedrez',
      pasos: [
        { di: 'Idea dos: ¡saca tus piezas!', hacer: [] },
        { di: 'Empieza por los caballos. Mira al centro.', hacer: [{ flecha: ['g1', 'f3'] }, { mover: ['g1', 'f3'] }] },
        { di: 'Luego los alfiles. Se abren paso en diagonal.', hacer: [{ limpiar: true }, { flecha: ['f1', 'c4'] }, { mover: ['f1', 'c4'] }] },
        { di: 'Piezas en juego, piezas que ayudan.', hacer: [{ marcar: ['f3', 'c4'], tipo: 'sol' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u13-e4', tipo: 'mueve', modo: 'ajedrez', fen: TRAS_E4_E5,
        objetivo: 'llega', pieza: 'g1', destino: 'f3', solucion: ['g1f3'],
        enunciado: 'Saca el caballo del rey hacia el centro.',
        explicacion: 'Desde f3 el caballo mira el centro.',
        pistas: { 'no-cumple-objetivo': 'Mueve el caballo que está al lado de la torre del rey.' },
      },
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u13-e5', tipo: 'mueve', modo: 'ajedrez', fen: TRAS_E4_E5,
        objetivo: 'llega', pieza: 'f1', destino: 'c4', solucion: ['f1c4'],
        enunciado: 'Saca el alfil del rey a la casilla c4.',
        explicacion: 'El peón de e4 le abrió el camino al alfil.',
        pistas: { 'no-cumple-objetivo': 'El alfil se mueve en diagonal y ya tiene el camino libre.' },
      },
    },
    {
      tipo: 'explicacion',
      fen: TRAS_CABALLO,
      modo: 'ajedrez',
      pasos: [
        { di: 'Este caballo ya salió.', hacer: [{ marcar: 'f3', tipo: 'sol' }] },
        { di: 'No lo muevas otra vez. ¡Pierdes tiempo!', hacer: [{ limpiar: true }, { flecha: ['f3', 'g5'] }, { marcar: 'g5', tipo: 'x' }] },
        { di: 'Mejor saca una pieza nueva.', hacer: [{ limpiar: true }, { marcar: ['b1', 'c1', 'f1'], tipo: 'luz' }] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u13-e6', tipo: 'mueve', modo: 'ajedrez', fen: TRAS_CABALLO,
        objetivo: 'llega', pieza: 'b1', destino: 'c3', solucion: ['b1c3'],
        enunciado: 'Saca el otro caballo. No muevas el de f3.',
        explicacion: 'Dos caballos en juego. ¡Cada uno en su lugar!',
        pistas: { 'no-cumple-objetivo': 'Ese caballo ya salió. Saca el que sigue en casa.' },
      },
    },
    {
      tipo: 'explicacion',
      fen: 'rnbqkbnr/pppp1ppp/8/4p2Q/4P3/8/PPPP1PPP/RNB1KBNR b KQkq - 1 2',
      modo: 'suelta',
      pasos: [
        { di: 'Esta dama salió muy pronto.', hacer: [{ marcar: 'h5', tipo: 'pista' }] },
        { di: 'El caballo rival la ataca.', hacer: [{ limpiar: true }, { mover: ['g8', 'f6'] }, { flecha: ['f6', 'h5'] }] },
        { di: 'La dama tiene que huir. ¡Tiempo perdido!', hacer: [{ marcar: 'h5', tipo: 'x' }] },
        { di: 'La dama espera. Sale cuando las otras ya salieron.', hacer: [] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u13-e7', tipo: 'toca', modo: 'ajedrez', fen: TRAS_CABALLO,
        objetivo: 'toca', acepta: { lista: ['d1'] }, solucion: ['d1'],
        enunciado: 'Toca la pieza que NO conviene sacar todavía.',
        explicacion: 'La dama espera. Primero salen caballos y alfiles.',
        pistas: { 'toca-otra': 'Es la pieza más valiosa. Está junto al rey.' },
      },
    },
    {
      tipo: 'explicacion',
      fen: LISTO_ENROCAR,
      modo: 'ajedrez',
      pasos: [
        { di: 'Idea tres: ¡pon a tu rey a salvo!', hacer: [{ marcar: 'e1', tipo: 'pista' }] },
        { di: 'Entre el rey y la torre ya no hay nadie.', hacer: [{ marcar: ['f1', 'g1'], tipo: 'luz' }] },
        { di: 'Se llama enroque. El rey salta dos casillas.', hacer: [{ limpiar: true }, { flecha: ['e1', 'g1'] }, { mover: ['e1', 'g1'] }] },
        { di: 'Y la torre salta al otro lado del rey.', hacer: [{ marcar: 'f1', tipo: 'sol' }] },
        { di: 'Dos piezas se mueven en una sola jugada.', hacer: [] },
      ],
    },
    {
      tipo: 'tuTurno',
      ejercicio: {
        id: 'u13-e8', tipo: 'mueve', modo: 'ajedrez', fen: LISTO_ENROCAR,
        objetivo: 'llega', pieza: 'e1', destino: 'g1', solucion: ['e1g1'],
        enunciado: 'Enroca: mueve el rey dos casillas hacia la torre.',
        explicacion: 'Rey a salvo en la esquina y torre lista para jugar.',
        pistas: { 'no-cumple-objetivo': 'Mueve el rey dos casillas hacia la torre.' },
      },
    },
    {
      tipo: 'desafio',
      titulo: 'Tu primera apertura',
      ejercicios: [
        {
          id: 'u13-d1', tipo: 'mueve', modo: 'ajedrez',
          fen: 'rnbqk2r/pppp1ppp/5n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4',
          objetivo: 'llega', pieza: 'e1', destino: 'g1', solucion: ['e1g1'],
          enunciado: 'Pon a tu rey a salvo.',
          explicacion: 'Con el enroque, el rey queda protegido.',
          pistas: { 'no-cumple-objetivo': 'Mueve el rey dos casillas hacia la torre.' },
        },
        {
          id: 'u13-d2', tipo: 'mueve', modo: 'ajedrez',
          fen: 'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR w KQkq - 0 2',
          objetivo: 'llega', pieza: 'g1', destino: 'f3', solucion: ['g1f3'],
          enunciado: 'Saca el caballo del rey hacia el centro.',
          explicacion: 'El caballo sale y vigila el centro.',
          pistas: { 'no-cumple-objetivo': 'Busca el caballo que está junto a la torre del rey.' },
        },
        {
          id: 'u13-d3', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3',
          objetivo: 'llega', pieza: 'f1', destino: 'b5', solucion: ['f1b5'],
          enunciado: 'Saca el alfil del rey hacia b5.',
          explicacion: 'El alfil sale y apunta al caballo rival.',
          pistas: { 'no-cumple-objetivo': 'Mueve el alfil que está al lado del rey.' },
        },
        {
          id: 'u13-d4', tipo: 'mueve', modo: 'ajedrez',
          fen: 'r1b1kbnr/pppp1ppp/2n5/4p1q1/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 1 4',
          objetivo: 'captura', destino: 'g5', solucion: ['f3g5'],
          enunciado: 'El rival sacó la dama muy pronto. ¡Cómela!',
          explicacion: 'Su dama estaba sola. ¡Ganas 9 puntos!',
          pistas: { 'no-cumple-objetivo': 'Hay una pieza que vale mucho y está solita.' },
        },
      ],
    },
    { tipo: 'premio', texto: '¡Ya sabes empezar una partida!' },
  ],
};
