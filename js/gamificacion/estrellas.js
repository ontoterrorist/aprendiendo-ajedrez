// Estrellas: reglas puras, sin DOM. Siempre se gana al menos 1.
//   3 estrellas: sin errores ni pistas.
//   2 estrellas: 1 o 2 errores, o se pidieron pistas.
//   1 estrella:  se resolvió con ayuda (Pipo lo mostró) o con 3 errores o más.

export const MAX_ESTRELLAS = 3;

export function estrellasDeEjercicio({ errores = 0, pistas = 0, ayuda = false } = {}) {
  if (ayuda || errores >= 3) return 1;
  if (errores > 0 || pistas > 0) return 2;
  return 3;
}

/**
 * Estrellas de una partida contra Pipo. Siempre se gana al menos 1.
 *   3: ganar sin pedir pistas.   2: ganar con pistas, o hacer tablas.   1: Pipo ganó o se terminó la partida.
 */
export function estrellasDePartida({ resultado, pistas = 0 } = {}) {
  if (resultado === 'gana') return pistas > 0 ? 2 : 3;
  return resultado === 'tablas' ? 2 : 1;
}

/** Calificación de una unidad (0 a 3) a partir de la suma de sus mejores estrellas. */
export function calificacionUnidad(suma, totalEjercicios) {
  if (suma <= 0 || totalEjercicios <= 0) return 0;
  const razon = suma / (totalEjercicios * MAX_ESTRELLAS);
  if (razon >= 0.85) return 3;
  if (razon >= 0.55) return 2;
  return 1;
}

/** Una unidad abre la siguiente cuando gana al menos 1 estrella. El modo profesor abre todo. */
export function unidadAbierta(numero, estrellasDeLaAnterior, profesor = false) {
  return profesor || numero === 1 || estrellasDeLaAnterior >= 1;
}
