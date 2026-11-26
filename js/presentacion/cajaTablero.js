// Crea el tablero de una diapositiva dentro de su caja (la caja le da el tamaño disponible).
import { h } from '../ui/dom.js';
import { Tablero } from '../tablero/tablero.js';

/**
 * Las coordenadas siguen la preferencia del niño, salvo que la diapositiva o el ejercicio
 * las fijen a propósito (por ejemplo "encuentra la casilla sin letras").
 */
export const coordenadasPara = (ctx, fijas) => fijas ?? ctx.almacen.ajustes.coordenadas;

export function crearCajaTablero(ctx, fijas) {
  const tablero = new Tablero({ coordenadas: coordenadasPara(ctx, fijas), animar: ctx.animar });
  tablero.onMirar = (x, y) => ctx.avatar.mirarA(x, y); // Pipo mira hacia donde toca el niño
  const caja = h('div', { class: 'caja-tablero' }, tablero.el);
  return { tablero, caja };
}
