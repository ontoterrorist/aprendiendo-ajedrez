// Racha diaria: lógica pura (la fecha se pasa de fuera, así se puede probar).
// Es una caricia, no una obligación: si se pierde, empieza de nuevo en 1 y nadie se entera.
// Las fechas son textos locales 'AAAA-MM-DD'.

const dos = (n) => String(n).padStart(2, '0');

export const fechaLocal = (fecha = new Date()) => `${fecha.getFullYear()}-${dos(fecha.getMonth() + 1)}-${dos(fecha.getDate())}`;

const aDiaUTC = (iso) => {
  const [a, m, d] = iso.split('-').map(Number);
  return Date.UTC(a, m - 1, d);
};

/** Días de calendario entre dos fechas (positivo si `hasta` es posterior). */
export const diasEntre = (desde, hasta) => Math.round((aDiaUTC(hasta) - aDiaUTC(desde)) / 86400000);

export const RACHA_VACIA = Object.freeze({ actual: 0, mejor: 0, ultimoDia: null });

/** Anota que hoy se jugó. Devuelve la racha nueva (no modifica la que recibe). */
export function actualizarRacha(racha, hoy) {
  const r = racha ?? RACHA_VACIA;
  if (r.ultimoDia && diasEntre(r.ultimoDia, hoy) <= 0) return { ...r }; // mismo día (o el reloj retrocedió)
  const seguido = r.ultimoDia && diasEntre(r.ultimoDia, hoy) === 1;
  const actual = seguido ? r.actual + 1 : 1;
  return { actual, mejor: Math.max(r.mejor, actual), ultimoDia: hoy };
}

/**
 * Racha que se muestra hoy. Si pasó más de un día sin jugar, es 0: la pantalla solo dice
 * "¡Hoy empezamos!", sin reproches ni números rojos.
 */
export function rachaMostrada(racha, hoy) {
  if (!racha?.ultimoDia) return 0;
  return diasEntre(racha.ultimoDia, hoy) <= 1 ? racha.actual : 0;
}
