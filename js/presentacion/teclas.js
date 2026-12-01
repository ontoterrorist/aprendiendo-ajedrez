// Qué hace cada tecla en una lección. Lógica pura (sin DOM propio): se prueba con Node pasando eventos de mentira.

// Si el foco está aquí, el navegador ya le da su propio sentido al espacio (pulsar el botón, escribir un espacio): no nos metemos.
const PROPIOS_DEL_ESPACIO = 'button, a[href], input, textarea, select, summary, [contenteditable], [role="button"], [role="switch"], [role="tab"]';

/** @returns {'siguiente'|'atras'|null} la acción de la diapositiva que pide la tecla, o null si no es para nosotros. */
export function accionDeTecla(ev) {
  if (ev.altKey || ev.ctrlKey || ev.metaKey) return null;
  if (ev.key === 'ArrowRight') return 'siguiente';
  if (ev.key === 'ArrowLeft') return 'atras';
  // Espacio = Siguiente. Si se deja apretado (repeat) no se salta una diapositiva tras otra sin leer.
  if (ev.key === ' ' && !ev.repeat && !ev.target?.closest?.(PROPIOS_DEL_ESPACIO)) return 'siguiente';
  return null;
}
