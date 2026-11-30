// Reglas puras de la partida contra Capi (sin DOM): quién ganó y cómo se llama cada final.

export const COLOR_NINO = 'w'; // contra Capi el niño lleva las blancas; contra un primo puede elegir

/**
 * ¿Terminó la partida? `pos` es una PosicionAjedrez.
 * Devuelve null si sigue, o { resultado: 'gana' | 'pierde' | 'tablas', motivo } con el motivo de las tablas.
 */
export function final(pos, colorNino = COLOR_NINO) {
  if (pos.esMate()) return { resultado: pos.turno === colorNino ? 'pierde' : 'gana', motivo: 'mate' };
  if (pos.esAhogado()) return { resultado: 'tablas', motivo: 'ahogado' };
  if (pos.esTablas()) return { resultado: 'tablas', motivo: 'tablas' };
  return null;
}

/** El objetivo "libre" deja pasar cualquier jugada legal y deja que el diagnóstico explique las que no lo son. */
export const EJERCICIO_LIBRE = Object.freeze({ id: 'partida', tipo: 'mueve', modo: 'ajedrez', objetivo: 'libre', unidad: 15, revisaDefensa: false });
