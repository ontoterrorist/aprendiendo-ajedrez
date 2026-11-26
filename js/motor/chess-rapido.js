// Acceso rápido a chess.js para el motor. Lo ÚNICO que toca partes internas de la librería (las que empiezan con _).
//
// Por qué: la API pública (`moves({ verbose: true })`, `move()`) calcula para cada jugada su notación SAN y si da
// jaque o mate, y eso es unas 50 veces más lento de lo que un buscador necesita. Aquí se usan las jugadas "crudas".
// Es seguro porque chess.js está copiado dentro del repo (js/vendor/chess.js, versión fija), y
// tests/motor-rapido.test.mjs comprueba que este adaptador da lo mismo que la API pública.

const COLUMNAS = 'abcdefgh';

/** Casilla interna (formato 0x88) a algebraica: 0 -> "a8", 119 -> "h1". */
export const aAlgebraica = (sq) => COLUMNAS[sq & 15] + (8 - (sq >> 4));

/** Jugadas legales del que tiene el turno. Cada una: { color, from, to, piece, captured?, promotion?, flags } (casillas 0x88). */
export const jugadasLegales = (chess) => chess._moves({ legal: true });

export const hacer = (chess, jugada) => chess._makeMove(jugada);
export const deshacer = (chess) => chess._undoMove();

/**
 * Recorre las piezas del tablero. `visitar(tipo, color, columna, filaDesdeBlancas)`: columna 0 = a, fila 0 = primera fila.
 */
export function recorrerPiezas(chess, visitar) {
  const tablero = chess._board;
  for (let i = 0; i < 128; i++) {
    if (i & 0x88) { i += 7; continue; } // fuera del tablero
    const p = tablero[i];
    if (p) visitar(p.type, p.color, i & 15, 7 - (i >> 4));
  }
}

/** Jugada interna a la forma sencilla que usa la app: { from, to, promotion? } en algebraica. */
export const aJugadaSimple = (m) => ({ from: aAlgebraica(m.from), to: aAlgebraica(m.to), ...(m.promotion ? { promotion: m.promotion } : {}) });
