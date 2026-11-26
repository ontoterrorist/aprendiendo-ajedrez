// Las explicaciones mueven piezas "sin reglas" ({ mover: [a, b] }). Aun así, dos jugadas arrastran a otra pieza:
//  - enroque: si el rey salta dos columnas, su torre cruza al otro lado;
//  - captura al paso: si un peón va en diagonal a una casilla vacía, se come al peón que está a su lado.
// Esta función lo deduce solo de la posición, para que el autor de la lección escriba {mover:['e1','g1']} y ya.
import { colDe, filaDe } from './casillas.js';

const TORRE_DEL_ENROQUE = { g: ['h', 'f'], c: ['a', 'd'] };

/**
 * @param {Map<string,{c:string,t:string}>} piezas  posición ANTES de mover
 * @returns {{ capturadaEn: string|null, enroque: {from:string,to:string}|null }}
 */
export function efectosDeMover(piezas, from, to) {
  const pieza = piezas.get(from);
  const destino = piezas.get(to);
  let capturadaEn = destino ? to : null;
  let enroque = null;
  if (!pieza) return { capturadaEn, enroque };

  const dx = Math.abs(colDe(to) - colDe(from));
  if (pieza.t === 'k' && dx === 2 && filaDe(to) === filaDe(from)) {
    const [desde, hasta] = TORRE_DEL_ENROQUE[to[0]] ?? [];
    if (desde && piezas.get(desde + from[1])?.t === 'r') enroque = { from: desde + from[1], to: hasta + from[1] };
  }
  if (pieza.t === 'p' && dx === 1 && !destino) {
    const vecino = to[0] + from[1];
    const peon = piezas.get(vecino);
    if (peon?.t === 'p' && peon.c !== pieza.c) capturadaEn = vecino;
  }
  return { capturadaEn, enroque };
}
