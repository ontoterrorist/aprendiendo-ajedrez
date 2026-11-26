// Evaluación de una posición: material y un poco de posición. Positivo = mejor para las blancas.
// Valores en centésimas de peón. Sin tablas enormes: la posición se calcula con una fórmula corta.
import { recorrerPiezas } from './chess-rapido.js';

export const VALOR = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
const FINAL = 2600; // con menos material que esto (sin contar peones ni reyes) ya es un final de partida

/** Qué tan al centro está una casilla: 0 en la esquina, 3 en el medio. `col` y `fila` van de 0 a 7. */
const centro = (col, fila) => 3.5 - Math.max(Math.abs(col - 3.5), Math.abs(fila - 3.5));

function valorDePieza(t, col, avance, fila, final) {
  const c = centro(col, fila);
  switch (t) {
    case 'p': return VALOR.p + 7 * avance + 3 * (3.5 - Math.abs(col - 3.5)); // avanzar y, mejor, por el centro
    case 'n': return VALOR.n + 12 * c;
    case 'b': return VALOR.b + 6 * c;
    case 'r': return VALOR.r + (avance === 6 ? 15 : 0); // una torre en la séptima molesta
    case 'q': return VALOR.q + 2 * c;
    default: return final ? 8 * c : -8 * avance; // el rey: en el final al centro, antes en casa
  }
}

/** @param {import('../vendor/chess.js').Chess} chess */
export function evaluar(chess) {
  let material = 0;
  recorrerPiezas(chess, (t) => { if (t !== 'k' && t !== 'p') material += VALOR[t]; });
  const final = material < FINAL;

  let total = 0;
  recorrerPiezas(chess, (t, color, col, fila) => {
    const blanca = color === 'w';
    const avance = blanca ? fila : 7 - fila; // cuánto avanzó desde su lado
    const v = valorDePieza(t, col, avance, fila, final);
    total += blanca ? v : -v;
  });
  return total;
}
