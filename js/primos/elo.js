// El Elo estimado del niño: una fórmula de Elo simple con un K alto, para que se acerque rápido a su nivel.
// Solo sirve para decirle a Maia contra quién juega (elo_oppo): nunca se le muestra como un puntaje.

// Maia-3 se comporta de forma continua entre 400 y 2500 (medido con la sonda de tools/torneo-primos.mjs). A 3000 se sale
// de lo aprendido (el modelo dice "tablas" casi siempre), así que ningún Elo pasa de ahí.
export const ELO_MIN = 400;
export const ELO_MAX = 2500;
export const acotarElo = (elo) => Math.max(ELO_MIN, Math.min(ELO_MAX, elo));

export const ELO_INICIAL_NINO = 800;
export const K_NINO = 40;
export const PUNTOS = { gana: 1, tablas: 0.5, pierde: 0 };

/** Probabilidad esperada de que gane quien tiene `elo` contra `eloRival`. */
export const esperado = (elo, eloRival) => 1 / (1 + 10 ** ((eloRival - elo) / 400));

/** El Elo nuevo del niño tras una partida ('gana' | 'tablas' | 'pierde'), siempre dentro de lo que Maia entiende. */
export function nuevoElo(elo, eloRival, resultado, k = K_NINO) {
  const resultadoNumerico = PUNTOS[resultado];
  if (resultadoNumerico === undefined) return elo;
  const cambio = k * (resultadoNumerico - esperado(elo, eloRival));
  return acotarElo(Math.round(elo + cambio));
}
