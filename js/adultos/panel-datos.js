// Cálculos del panel de adultos (sin DOM, para poder probarlos con Node).
import { NOMBRES_ERROR } from '../textos/adultos.js';

export const MAX_ERRORES_VISIBLES = 6;

/** Los errores del perfil, de más a menos frecuentes: [{ tipo, nombre, veces }]. */
export function erroresFrecuentes(errores, maximo = MAX_ERRORES_VISIBLES) {
  return Object.entries(errores ?? {})
    .filter(([, veces]) => veces > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, maximo)
    .map(([tipo, veces]) => ({ tipo, nombre: NOMBRES_ERROR[tipo] ?? tipo, veces }));
}
