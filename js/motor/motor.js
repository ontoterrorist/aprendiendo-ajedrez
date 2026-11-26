// El rival: minimax con poda alfa-beta a poca profundidad. Sencillo a propósito: ni libros ni tablas de transposición.
// Es lógica pura (recibe un FEN, devuelve una jugada), así se prueba con Node.
import { Chess } from '../vendor/chess.js';
import { VALOR, evaluar } from './evaluacion.js';
import { aJugadaSimple, deshacer, hacer, jugadasLegales } from './chess-rapido.js';

const INFINITO = 1e9;
const MATE = 100000;
const TOPE_CAPTURAS = 2; // cuántas capturas seguidas se miran al final de la búsqueda (para no dejarse engañar a medias)

/** Datos de la última búsqueda, para medirla y probarla: cuántas posiciones miró y hasta qué profundidad llegó. */
export const ultimaBusqueda = { nodos: 0, profundidad: 0 };

/** Se lanza cuando una profundidad no cabe en el presupuesto de posiciones del nivel. */
class PresupuestoAgotado extends Error {}

/** Cuenta una posición más y corta la búsqueda si ya se pasó del presupuesto. */
function contar(ctx) {
  ctx.nodos += 1;
  if (ctx.nodos > ctx.tope) throw new PresupuestoAgotado();
}

// Para niños, coronar siempre es en dama: el rival tampoco usa las otras tres.
const soloDama = (m) => !m.promotion || m.promotion === 'q';
const legales = (chess) => jugadasLegales(chess).filter(soloDama);

/** Las capturas buenas primero (la más valiosa con la pieza más barata) y las coronaciones: la poda se luce. */
function ordenar(jugadas) {
  const nota = (m) => (m.captured ? 10 * VALOR[m.captured] - VALOR[m.piece] : 0) + (m.promotion ? 800 : 0);
  return jugadas.sort((a, b) => nota(b) - nota(a));
}

/** Evaluación vista por el que tiene el turno (lo que pide negamax). */
const relativa = (chess) => (chess.turn() === 'w' ? 1 : -1) * evaluar(chess);

/** Al llegar al final de la búsqueda, sigue solo con capturas hasta que la cosa se calme. */
function quietud(chess, alfa, beta, tope, ctx) {
  contar(ctx);
  const estatica = relativa(chess);
  if (tope === 0 || estatica >= beta) return estatica;
  let mejor = Math.max(alfa, estatica);
  for (const m of ordenar(legales(chess).filter((x) => x.captured))) {
    hacer(chess, m);
    const p = -quietud(chess, -beta, -mejor, tope - 1, ctx);
    deshacer(chess);
    if (p > mejor) mejor = p;
    if (mejor >= beta) break;
  }
  return mejor;
}

function negamax(chess, profundidad, alfa, beta, ply, ctx) {
  contar(ctx);
  const jugadas = legales(chess);
  if (!jugadas.length) return chess.isCheck() ? -MATE + ply : 0; // mate (cuanto antes, mejor) o ahogado
  if (profundidad === 0) return ctx.conQuietud ? quietud(chess, alfa, beta, TOPE_CAPTURAS, ctx) : relativa(chess);

  let mejor = -INFINITO;
  for (const m of ordenar(jugadas)) {
    hacer(chess, m);
    const p = -negamax(chess, profundidad - 1, -beta, -alfa, ply + 1, ctx);
    deshacer(chess);
    if (p > mejor) mejor = p;
    if (mejor > alfa) alfa = mejor;
    if (alfa >= beta) break;
  }
  return mejor;
}

/** Mide cada jugada de la raíz a esa profundidad: [{ m, p }]. `jugadas` viene ordenada (la mejor de antes, primero). */
function buscarEnLaRaiz(chess, jugadas, profundidad, margen, ctx) {
  const puntuadas = [];
  let mejor = -INFINITO;
  for (const m of jugadas) {
    hacer(chess, m);
    // Ventana estrecha: lo que queda más lejos que `margen` de la mejor no hace falta medirlo con exactitud.
    // (Si el presupuesto se agota aquí dentro, el tablero queda revuelto, pero esa búsqueda se descarta entera.)
    const p = -negamax(chess, profundidad - 1, -INFINITO, -(mejor - margen - 1), 1, ctx);
    deshacer(chess);
    puntuadas.push({ m, p });
    if (p > mejor) mejor = p;
  }
  return puntuadas;
}

const alAzar = (lista, azar) => lista[Math.floor(azar() * lista.length)];
const porNota = (puntuadas) => [...puntuadas].sort((a, b) => b.p - a.p).map((x) => x.m);

/**
 * Elige la jugada del que tiene el turno en `fen`.
 * @param {string} fen
 * @param {{profundidad:number, descuido:number, margen:number, nodos?:number}} nivel  ver niveles.js
 * @param {() => number} [azar]  devuelve un número en [0, 1) (se puede inyectar para probar)
 * @returns {{from:string, to:string, promotion?:string}|null}  null si no hay jugadas (mate o ahogado)
 */
export function elegirJugada(fen, nivel, azar = Math.random) {
  const chess = new Chess(fen);
  const todas = legales(chess);
  if (!todas.length) return null;
  if (azar() < nivel.descuido) return aJugadaSimple(alAzar(todas, azar)); // jugada floja a propósito

  // Profundización iterativa: se mira a 1 jugada, luego a 2, luego a 3... Si una profundidad no cabe en el
  // presupuesto de posiciones, se queda con la anterior. Así responde rápido hasta en una tablet lenta.
  const ctx = { nodos: 0, tope: nivel.nodos ?? Infinity, conQuietud: nivel.profundidad >= 2 }; // el fácil ni mira las recapturas
  let puntuadas = ordenar(todas).map((m) => ({ m, p: 0 }));
  ultimaBusqueda.profundidad = 0;
  for (let profundidad = 1; profundidad <= nivel.profundidad; profundidad++) {
    try {
      puntuadas = buscarEnLaRaiz(chess, porNota(puntuadas), profundidad, nivel.margen, ctx);
      ultimaBusqueda.profundidad = profundidad;
    } catch (e) {
      if (!(e instanceof PresupuestoAgotado) || profundidad === 1) throw e;
      break;
    }
  }
  ultimaBusqueda.nodos = ctx.nodos;

  const mejor = Math.max(...puntuadas.map((x) => x.p));
  const margen = mejor > MATE - 1000 ? 0 : nivel.margen; // un mate se juega siempre, sin "casi igual de bueno"
  return aJugadaSimple(alAzar(puntuadas.filter((x) => x.p >= mejor - margen).map((x) => x.m), azar));
}
