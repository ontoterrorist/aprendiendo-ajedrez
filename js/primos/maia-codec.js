// Codec de Maia-3: convierte una posición en la entrada del modelo y su salida en probabilidades por jugada.
// Código puro (sin DOM ni red): se prueba con Node.
// Adaptado (GPL-3.0) de https://github.com/CSSLab/maia-platform-frontend, commit 3a0a1d6, archivos
// src/lib/engine/tensor.ts (preprocessMaia3, mirrorFEN) y src/lib/engine/maia.ts (processOutputsMaia3).
//
// El modelo siempre ve el tablero desde las blancas: si juegan negras se espeja la posición (se da vuelta
// de arriba abajo y se cambian los colores) y las jugadas que devuelve se espejan de vuelta.
import { Chess } from '../vendor/chess.js';

export const NUM_JUGADAS = 4352;
const PIEZAS = 'PNBRQKpnbrqk'; // orden de los 12 canales: blancas P N B R Q K, negras p n b r q k

export const espejarCasilla = (casilla) => `${casilla[0]}${9 - Number(casilla[1])}`;
export const espejarJugada = (uci) => espejarCasilla(uci.slice(0, 2)) + espejarCasilla(uci.slice(2, 4)) + uci.slice(4);

const cambiarColor = (fila) => [...fila].map((c) => (c >= 'A' && c <= 'Z' ? c.toLowerCase() : c.toUpperCase())).join('');

/** Los derechos de enroque, con los colores cambiados y en el orden canónico KQkq. */
function enroqueEspejado(enroque) {
  if (enroque === '-') return '-';
  const cambiado = [...enroque].map((c) => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()));
  const orden = 'KQkq';
  return orden.split('').filter((c) => cambiado.includes(c)).join('') || '-';
}

/** El FEN visto desde el otro color: tablero invertido, colores cambiados, turno y enroque cambiados. */
export function espejarFen(fen) {
  const [piezas, turno, enroque, alPaso, medias, completas] = fen.split(' ');
  const filas = piezas.split('/').reverse().map(cambiarColor).join('/');
  return [filas, turno === 'w' ? 'b' : 'w', enroqueEspejado(enroque), alPaso === '-' ? '-' : espejarCasilla(alPaso), medias, completas].join(' ');
}

/** Tablero de 64 casillas x 12 canales (a1 = casilla 0, h8 = 63), aplanado. Espera un FEN con las blancas al turno. */
export function fichasDeFen(fen) {
  const tokens = new Float32Array(64 * PIEZAS.length);
  fen.split(' ')[0].split('/').forEach((fila, i) => {
    const rango = 7 - i;
    let columna = 0;
    for (const c of fila) {
      if (c >= '1' && c <= '8') { columna += Number(c); continue; }
      tokens[(rango * 8 + columna) * PIEZAS.length + PIEZAS.indexOf(c)] = 1;
      columna += 1;
    }
  });
  return tokens;
}

/**
 * Todo lo que el modelo necesita de una posición, y lo que hace falta guardar para leer su respuesta.
 * @param {string} fen
 * @param {Record<string, number>} tabla  jugada (uci) -> índice, de all_moves_maia3.json
 * @returns {{ tokens: Float32Array, negras: boolean, legales: {uci:string, uciModelo:string, indice:number}[] }}
 */
export function prepararEntrada(fen, tabla) {
  const negras = fen.split(' ')[1] === 'b';
  if (!negras && fen.split(' ')[1] !== 'w') throw new Error(`FEN inválido: ${fen}`);
  const visto = negras ? espejarFen(fen) : fen;
  const legales = [];
  // Para niños, coronar es siempre en dama (igual que en el resto de la app): no se ofrecen las otras coronaciones.
  for (const m of new Chess(visto).moves({ verbose: true })) {
    if (m.promotion && m.promotion !== 'q') continue;
    const uciModelo = m.from + m.to + (m.promotion ?? '');
    const indice = tabla[uciModelo];
    if (indice !== undefined) legales.push({ uciModelo, indice, uci: negras ? espejarJugada(uciModelo) : uciModelo });
  }
  return { tokens: fichasDeFen(visto), negras, legales };
}

/** Probabilidades [perdida, tablas, victoria] del lado que mueve, a partir de los 3 logits de valor. */
export function softmaxValor(logits) {
  const m = Math.max(logits[0], logits[1], logits[2]);
  const e = [Math.exp(logits[0] - m), Math.exp(logits[1] - m), Math.exp(logits[2] - m)];
  const suma = e[0] + e[1] + e[2];
  return e.map((x) => x / suma);
}

/**
 * La política del modelo sobre las jugadas legales: softmax de sus logits, de mayor a menor probabilidad.
 * @param {ArrayLike<number>} logitsJugada  los 4352 logits de una posición
 * @param {{legales: {uci:string, indice:number}[]}} entrada  lo que devolvió prepararEntrada
 * @returns {{uci:string, p:number}[]}
 */
export function politicaDeLogits(logitsJugada, entrada) {
  const logits = entrada.legales.map((l) => logitsJugada[l.indice]);
  const tope = Math.max(...logits);
  const pesos = logits.map((x) => Math.exp(x - tope));
  const suma = pesos.reduce((a, b) => a + b, 0);
  return entrada.legales.map((l, i) => ({ uci: l.uci, p: pesos[i] / suma })).sort((a, b) => b.p - a.p);
}
