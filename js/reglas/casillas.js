// Utilidades de casillas. Sin DOM: se usa también desde Node (validador y pruebas).

export const COLUMNAS = 'abcdefgh';

export const colDe = (sq) => COLUMNAS.indexOf(sq[0]); // 0..7
export const filaDe = (sq) => Number(sq[1]); // 1..8

export function casilla(col, fila) {
  return col >= 0 && col < 8 && fila >= 1 && fila <= 8 ? COLUMNAS[col] + fila : null;
}

// a1 es oscura; h1 (esquina de abajo a la derecha) es clara.
export const esOscura = (sq) => (colDe(sq) + filaDe(sq)) % 2 === 1;

export const TODAS = [];
for (let f = 8; f >= 1; f--) for (let c = 0; c < 8; c++) TODAS.push(casilla(c, f));

export const esCasilla = (sq) => typeof sq === 'string' && /^[a-h][1-8]$/.test(sq);

/** Lee la parte de piezas de un FEN (sin exigir reyes). Devuelve { piezas: Map, turno }. */
export function leerFen(fen) {
  const [colocacion, turno = 'w'] = fen.trim().split(/\s+/);
  const filas = colocacion.split('/');
  if (filas.length !== 8) throw new Error(`FEN con ${filas.length} filas: ${fen}`);
  const piezas = new Map();
  filas.forEach((texto, i) => {
    let col = 0;
    for (const ch of texto) {
      if (/[1-8]/.test(ch)) col += Number(ch);
      else if (/[pnbrqkPNBRQK]/.test(ch)) {
        piezas.set(casilla(col, 8 - i), {
          c: ch === ch.toUpperCase() ? 'w' : 'b',
          t: ch.toLowerCase(),
        });
        col++;
      } else throw new Error(`Carácter raro en FEN: ${ch}`);
    }
    if (col !== 8) throw new Error(`Fila ${8 - i} no suma 8 casillas en: ${fen}`);
  });
  return { piezas, turno };
}

/** Casillas de las dos diagonales que pasan por `sq` (sin incluirla). */
export function diagonalesDe(sq) {
  const out = [];
  for (const [dc, df] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    let c = colDe(sq) + dc;
    let f = filaDe(sq) + df;
    while (casilla(c, f)) {
      out.push(casilla(c, f));
      c += dc;
      f += df;
    }
  }
  return out;
}
