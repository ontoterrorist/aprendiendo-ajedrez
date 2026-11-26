// Ayudas del avatar, en lógica pura (sin DOM) para poder probarla.
//   Error 1 -> empujoncito (texto)   Error 2 -> pista visual   Error 3 o más -> "¿Te muestro?"
import { expandir } from '../reglas/selectores.js';

/** Qué ayuda toca según los errores acumulados. */
export function nivelAyuda(errores) {
  if (errores <= 1) return 'empujon';
  if (errores === 2) return 'visual';
  return 'demo';
}

export const separarUci = (uci) => ({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || null });

/**
 * Pista visual: qué casillas destacar.
 *  - ejercicios de tocar: la zona (si el ejercicio la trae) o la casilla de la solución.
 *  - ejercicios de mover: la pieza correcta.
 * Devuelve [{ casillas: [...], tipo: 'zona' | 'pista' }]
 */
export function pistaVisual(ej) {
  if (ej.tipo === 'toca') {
    if (ej.zona) return [{ casillas: expandir(ej.zona), tipo: 'zona' }];
    return [{ casillas: [ej.solucion[0]], tipo: 'pista' }];
  }
  return [{ casillas: [separarUci(ej.solucion[0]).from], tipo: 'pista' }];
}

/**
 * Plan de la demostración.
 *  - tocar: { toca: casilla }
 *  - mover: { jugadas: [{from,to,promotion}] } (todo el camino en los minijuegos de estrellas, una jugada en el resto)
 */
export function planDemostracion(ej) {
  if (ej.tipo === 'toca') return { toca: ej.solucion[0] };
  const uci = ej.objetivo === 'recoge' ? ej.solucion : [ej.solucion[0]];
  return { jugadas: uci.map(separarUci) };
}
