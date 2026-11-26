// Validador de movimiento "por patrón": sirve para minijuegos con piezas sueltas
// (torre sola con estrellas, etc.) y para diagnosticar la geometría de un error.
// No sabe nada de jaques. Eso lo hace chess.js.
import { colDe, filaDe, casilla } from './casillas.js';

const ORTO = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const DIAG = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
const SALTOS = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];

const DIRECCIONES = { r: ORTO, b: DIAG, q: [...ORTO, ...DIAG], k: [...ORTO, ...DIAG] };
const DESLIZAN = new Set(['r', 'b', 'q']);

export const filaInicialPeon = (color) => (color === 'w' ? 2 : 7);
export const filaCorona = (color) => (color === 'w' ? 8 : 1);

/** ¿Describe el desplazamiento from→to un movimiento posible de esta pieza en tablero vacío? */
export function geometria(pieza, from, to) {
  const dx = colDe(to) - colDe(from);
  const dy = filaDe(to) - filaDe(from);
  if (!dx && !dy) return false;
  switch (pieza.t) {
    case 'r': return dx === 0 || dy === 0;
    case 'b': return Math.abs(dx) === Math.abs(dy);
    case 'q': return dx === 0 || dy === 0 || Math.abs(dx) === Math.abs(dy);
    case 'k': return Math.max(Math.abs(dx), Math.abs(dy)) === 1;
    case 'n': return Math.abs(dx * dy) === 2;
    case 'p': {
      const avance = dy * (pieza.c === 'w' ? 1 : -1);
      const recto = dx === 0 && (avance === 1 || (avance === 2 && filaDe(from) === filaInicialPeon(pieza.c)));
      return recto || (Math.abs(dx) === 1 && avance === 1);
    }
    default: return false;
  }
}

/** Casillas que hay entre from y to (el caballo salta, así que no tiene). */
export function camino(from, to, pieza) {
  if (pieza.t === 'n') return [];
  const sx = Math.sign(colDe(to) - colDe(from));
  const sy = Math.sign(filaDe(to) - filaDe(from));
  const out = [];
  let c = colDe(from) + sx;
  let f = filaDe(from) + sy;
  while (casilla(c, f) && casilla(c, f) !== to) {
    out.push(casilla(c, f));
    c += sx;
    f += sy;
  }
  return out;
}

function descripcion(pieza, from, to, captured, promotion = null) {
  return { from, to, piece: pieza, captured: captured || null, promotion, uci: from + to + (promotion || '') };
}

/** Movimientos de la pieza en `from`, con la ocupación del tablero (Map casilla→pieza). */
export function movimientosPatron(piezas, from) {
  const p = piezas.get(from);
  if (!p) return [];
  const out = [];
  const c0 = colDe(from);
  const f0 = filaDe(from);

  if (p.t === 'p') {
    const s = p.c === 'w' ? 1 : -1;
    const poner = (to, captured) =>
      out.push(descripcion(p, from, to, captured, filaDe(to) === filaCorona(p.c) ? 'q' : null));
    const uno = casilla(c0, f0 + s);
    if (uno && !piezas.has(uno)) {
      poner(uno);
      const dos = casilla(c0, f0 + 2 * s);
      if (f0 === filaInicialPeon(p.c) && dos && !piezas.has(dos)) poner(dos);
    }
    for (const dx of [-1, 1]) {
      const d = casilla(c0 + dx, f0 + s);
      const rival = d && piezas.get(d);
      if (rival && rival.c !== p.c) poner(d, rival);
    }
    return out;
  }

  if (p.t === 'n') {
    for (const [dc, df] of SALTOS) {
      const to = casilla(c0 + dc, f0 + df);
      const dst = to && piezas.get(to);
      if (to && (!dst || dst.c !== p.c)) out.push(descripcion(p, from, to, dst));
    }
    return out;
  }

  for (const [dc, df] of DIRECCIONES[p.t]) {
    let c = c0 + dc;
    let f = f0 + df;
    while (casilla(c, f)) {
      const to = casilla(c, f);
      const dst = piezas.get(to);
      if (dst && dst.c === p.c) break;
      out.push(descripcion(p, from, to, dst));
      if (dst || !DESLIZAN.has(p.t)) break;
      c += dc;
      f += df;
    }
  }
  return out;
}
