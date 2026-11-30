// Los tres niveles del rival (Capi). Datos puros: el motor los lee, la diapositiva de partida los nombra.
//   profundidad: cuántas jugadas mira por adelantado (1 = solo la suya, 3 = su jugada, la tuya y la suya).
//   descuido:    probabilidad de jugar una jugada cualquiera (floja a propósito) en vez de la mejor.
//   margen:      entre jugadas casi igual de buenas (a esta distancia en centésimas de peón) elige una al azar,
//                para que dos partidas no sean idénticas.
//   nodos:       tope de posiciones que mira (si mirar más lejos no cabe, se queda con lo que ya vio).
//                Es lo que mantiene la respuesta rápida en una tablet lenta.

export const NIVELES = {
  facil: { id: 'facil', nombre: 'Capi aprendiz', profundidad: 1, descuido: 0.35, margen: 40, nodos: 500 },
  medio: { id: 'medio', nombre: 'Capi jugador', profundidad: 2, descuido: 0.08, margen: 15, nodos: 4000 },
  dificil: { id: 'dificil', nombre: 'Capi maestro', profundidad: 3, descuido: 0, margen: 5, nodos: 15000 },
};

export const ORDEN_NIVELES = ['facil', 'medio', 'dificil'];

/** Para las pistas de Capi al niño: la mejor jugada que ve a dos pasos, siempre la misma. */
export const NIVEL_PISTA = { id: 'pista', profundidad: 2, descuido: 0, margen: 0, nodos: 4000 };
