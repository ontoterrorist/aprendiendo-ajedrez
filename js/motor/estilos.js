// Estilos de juego de los primos: reordenan las jugadas que Maia ya considera plausibles.
// Código puro (chess.js y nada más). Maia decide qué jugadas haría una persona; el estilo solo inclina la balanza
// entre ellas, así nunca se inventa una jugada que ningún humano de ese nivel haría.
//   natural:    sin sesgo, tal cual juega Maia.
//   dinamico:   captura, da jaque, acerca las piezas al rey rival y empuja peones de ataque.
//   posicional: enroca, desarrolla, ocupa el centro y las columnas abiertas, y cuida su estructura de peones.
import { Chess } from '../vendor/chess.js';

const COLUMNAS = 'abcdefgh';
const FILAS_CASA = { w: '1', b: '8' };
const CENTRO = new Set(['d4', 'e4', 'd5', 'e5']);

const distancia = (a, b) => Math.max(Math.abs(COLUMNAS.indexOf(a[0]) - COLUMNAS.indexOf(b[0])), Math.abs(a[1] - b[1]));

function casillaDelRey(chess, color) {
  for (const fila of chess.board()) for (const p of fila) if (p && p.type === 'k' && p.color === color) return p.square;
  return null;
}

const peonesEnColumna = (chess, columna, color = null) => chess.board().flat()
  .filter((p) => p && p.type === 'p' && p.square[0] === columna && (color === null || p.color === color)).length;

/**
 * Rasgos de una jugada (uci) en una posición. Todos son true/false.
 * @returns {Record<string, boolean>|null}  null si la jugada es ilegal
 */
export function rasgosDeJugada(fen, uci) {
  const chess = new Chess(fen);
  let m;
  try { m = chess.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] }); } catch { return null; }
  const rival = m.color === 'w' ? 'b' : 'w';
  const reyRival = casillaDelRey(chess, rival);
  const esPeon = m.piece === 'p';
  const esMenor = m.piece === 'n' || m.piece === 'b';
  return {
    captura: !!m.captured,
    jaque: m.san.includes('+') || m.san.includes('#'),
    // una pieza (no peón ni rey) que se acerca al rey rival
    acercaRey: !esPeon && m.piece !== 'k' && !!reyRival && distancia(m.to, reyRival) < distancia(m.from, reyRival),
    // un peón de las columnas del rey rival (o de al lado) que avanza: ataque con peones
    peonDeAtaque: esPeon && !m.captured && !!reyRival && Math.abs(COLUMNAS.indexOf(m.to[0]) - COLUMNAS.indexOf(reyRival[0])) <= 2,
    cambioDeDamas: m.piece === 'q' && m.captured === 'q',
    enroque: m.flags.includes('k') || m.flags.includes('q'),
    desarrollo: esMenor && m.from[1] === FILAS_CASA[m.color],
    centro: (esPeon && CENTRO.has(m.to)) || (esMenor && CENTRO.has(m.to)),
    columnaAbierta: m.piece === 'r' && peonesEnColumna(chess, m.to[0]) === 0,
    peonDoblado: esPeon && m.from[0] !== m.to[0] && peonesEnColumna(chess, m.to[0], m.color) > 1,
    caballoAlBorde: m.piece === 'n' && (m.to[0] === 'a' || m.to[0] === 'h'),
  };
}

/** Cuánto le gusta cada rasgo a cada estilo (logaritmo de cuánto más probable se vuelve la jugada). */
export const PESOS = {
  natural: {},
  dinamico: { captura: 0.5, jaque: 0.7, acercaRey: 0.4, peonDeAtaque: 0.5, cambioDeDamas: -0.5 },
  posicional: { enroque: 0.9, desarrollo: 0.6, centro: 0.5, columnaAbierta: 0.6, peonDoblado: -0.8, caballoAlBorde: -0.6, jaque: -0.2, cambioDeDamas: 0.2 },
};

export const puntajeDeEstilo = (estilo, rasgos) => Object.entries(PESOS[estilo] ?? {}).reduce((s, [r, peso]) => s + (rasgos[r] ? peso : 0), 0);

/** Elige un índice según pesos (no hace falta que sumen 1). `azar` devuelve un número en [0, 1). */
export function muestrear(pesos, azar = Math.random) {
  const total = pesos.reduce((a, b) => a + b, 0);
  let punto = azar() * total;
  for (let i = 0; i < pesos.length; i += 1) { punto -= pesos[i]; if (punto < 0) return i; }
  return pesos.length - 1;
}

/**
 * Las jugadas que una persona de ese nivel consideraría: las más probables hasta cubrir `cobertura` de la
 * probabilidad (como mucho `maximo`), y siempre la mejor aunque sola ya pase la cobertura.
 */
export function plausibles(politica, { cobertura = 0.9, maximo = 6 } = {}) {
  const elegidas = [];
  let suma = 0;
  for (const c of politica) {
    if (elegidas.length >= maximo || (elegidas.length > 0 && suma >= cobertura)) break;
    elegidas.push(c);
    suma += c.p;
  }
  return elegidas;
}

/**
 * Pesos finales de las jugadas plausibles: su probabilidad según Maia, ajustada por temperatura (menos de 1 = más
 * seguro, más de 1 = más suelto) y por el estilo. Con estilo "natural" no se miran los rasgos.
 * @param {{uci:string, p:number}[]} candidatas
 * @returns {{uci:string, peso:number}[]}
 */
export function pesarCandidatas(candidatas, fen, { estilo = 'natural', temperatura = 1, fuerzaEstilo = 1 } = {}) {
  return candidatas.map(({ uci, p }) => {
    const rasgos = estilo === 'natural' ? null : rasgosDeJugada(fen, uci);
    const sesgo = rasgos ? fuerzaEstilo * puntajeDeEstilo(estilo, rasgos) : 0;
    return { uci, peso: p ** (1 / temperatura) * Math.exp(sesgo) };
  });
}

/** Elige una jugada de la política de Maia según estilo y temperatura. */
export function elegirConEstilo(politica, fen, { estilo = 'natural', temperatura = 1, fuerzaEstilo = 1, azar = Math.random, ...tope } = {}) {
  const pesadas = pesarCandidatas(plausibles(politica, tope), fen, { estilo, temperatura, fuerzaEstilo });
  return pesadas[muestrear(pesadas.map((c) => c.peso), azar)].uci;
}
