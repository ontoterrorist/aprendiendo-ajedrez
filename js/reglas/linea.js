// Una "línea" es una secuencia de jugadas comentadas: una apertura o una partida clásica.
// Aquí vive la lógica pura (sin DOM): jugar los pasos sobre chess.js, numerar las jugadas y armar el texto de notación.
// La usan la diapositiva `linea` (para mostrarla y para practicarla de memoria) y el validador.
import { PosicionAjedrez } from './posicion.js';

export const FEN_INICIAL = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

/** "e4 e5 Nf3" -> ['e4', 'e5', 'Nf3']. Tolera números de jugada ("1.", "1...") por si se pega un PGN. */
export const sanesDe = (texto) => String(texto ?? '').replace(/\d+\.(\.\.)?/g, ' ').split(/\s+/).filter(Boolean);

/** Juega `lista` de SAN sobre `pos` (que se modifica) y devuelve las jugadas con su descripción y su número. */
function jugar(pos, lista, contexto) {
  return lista.map((san) => {
    const [, turno, , , , llevadas] = pos.fen().split(' ');
    const fenAntes = pos.fen();
    let desc;
    try { desc = pos.moverSan(san); } catch { throw new Error(`${contexto}: la jugada "${san}" es ilegal en ${fenAntes}`); }
    return { san: desc.san, desc, color: turno, numero: Number(llevadas), fenAntes, fenDespues: pos.fen() };
  });
}

/**
 * Compila una diapositiva `linea`: juega todos los pasos y sus variantes.
 * @returns {{ fenInicial:string, jugadas:object[], pasos:{ di:string, desde:number, hasta:number, variantes:object[] }[] }}
 *   `jugadas` es la línea principal entera; cada paso (con sus datos originales) dice qué jugadas ocupa ([desde, hasta) en `jugadas`).
 *   Una variante sale de la posición al FINAL de su paso y trae sus propias `jugadas`.
 */
export function compilarLinea(slide) {
  const fenInicial = slide.fen ?? FEN_INICIAL;
  const pos = PosicionAjedrez.desdeFen(fenInicial);
  const jugadas = [];
  const pasos = slide.pasos.map((p, i) => {
    const desde = jugadas.length;
    jugadas.push(...jugar(pos, sanesDe(p.san), `paso ${i + 1}`));
    const variantes = (p.variantes ?? []).map((v, k) => {
      const rama = PosicionAjedrez.desdeFen(pos.fen());
      return { ...v, jugadas: jugar(rama, sanesDe(v.san), `paso ${i + 1}, variante ${k + 1}`) };
    });
    return { ...p, desde, hasta: jugadas.length, variantes };
  });
  return { fenInicial, jugadas, pasos };
}

/** Texto de notación de una lista de jugadas: "1.e4 e5 2.Nf3 Nc6". Si empieza con negras: "1...e5 2.Nf3". */
export function textoNotacion(jugadas) {
  return jugadas.map((j, i) => {
    if (j.color === 'w') return `${j.numero}.${j.san}`;
    return i === 0 ? `${j.numero}…${j.san}` : j.san;
  }).join(' ');
}

/** El jugador que aprende elige el color con `lado`: 'w' (por defecto) o 'b'. */
export const ladoDe = (slide) => slide.lado ?? 'w';
