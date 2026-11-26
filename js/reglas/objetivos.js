// ¿Cumple una jugada el objetivo del ejercicio? Una sola fuente de verdad:
// la usan el juego (para aceptar o no) y el validador (para comprobar `solucion`).
import { TODAS, filaDe, esOscura, diagonalesDe } from './casillas.js';

/** Casillas que acepta un ejercicio de tipo "toca". */
export function casillasAceptadas(acepta) {
  if (acepta.lista) return new Set(acepta.lista);
  if (acepta.color) return new Set(TODAS.filter((s) => esOscura(s) === (acepta.color === 'oscura')));
  if (acepta.fila) return new Set(TODAS.filter((s) => filaDe(s) === acepta.fila));
  if (acepta.columna) return new Set(TODAS.filter((s) => s[0] === acepta.columna));
  if (acepta.diagonalDe) return new Set(diagonalesDe(acepta.diagonalDe));
  throw new Error('Regla "acepta" desconocida: ' + JSON.stringify(acepta));
}

/** ¿Esta jugada (ya legal) cumple el objetivo? `pos` es la posición ANTES de jugar. */
export function cumpleObjetivo(ej, mov, pos) {
  switch (ej.objetivo) {
    case 'llega':
      return mov.to === ej.destino && (!ej.pieza || mov.from === ej.pieza);
    case 'captura':
      return !!mov.captured && (!ej.destino || mov.to === ej.destino);
    case 'corona':
      return !!mov.promotion;
    case 'mate1': {
      const despues = pos.clon();
      despues.mover(mov);
      return despues.esMate();
    }
    case 'salJaque':
      return true; // toda jugada legal estando en jaque ya sale del jaque
    case 'recoge':
      return true; // se juzga jugada a jugada en la sesión
    case 'libre':
      return true; // la partida: toda jugada legal vale (solo la usa la sesión de partida, no los ejercicios)
    default:
      throw new Error('Objetivo desconocido: ' + ej.objetivo);
  }
}

/** Todas las jugadas legales que cumplen el objetivo (para validar `solucion`). */
export function jugadasQueCumplen(ej, pos) {
  return pos.movimientos().filter((m) => cumpleObjetivo(ej, m, pos));
}

/** Mínimo de jugadas para recoger todas las estrellas (búsqueda en anchura). null si no se puede. */
export function minimoRecoge(ej, pos, tope = 8) {
  const clave = (p, resto) =>
    [...p.piezas].map(([s, x]) => s + x.c + x.t).sort().join() + '|' + [...resto].sort().join();
  const inicio = new Set(ej.estrellas);
  let frontera = [{ pos, resto: inicio }];
  const vistos = new Set([clave(pos, inicio)]);
  for (let pasos = 1; pasos <= tope; pasos++) {
    const siguiente = [];
    for (const { pos: p, resto } of frontera) {
      for (const m of p.movimientos()) {
        const q = p.clon();
        q.mover(m);
        const faltan = new Set(resto);
        faltan.delete(m.to);
        if (!faltan.size) return pasos;
        const k = clave(q, faltan);
        if (!vistos.has(k)) {
          vistos.add(k);
          siguiente.push({ pos: q, resto: faltan });
        }
      }
    }
    frontera = siguiente;
  }
  return null;
}
