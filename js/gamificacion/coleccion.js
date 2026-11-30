// Colección: cada unidad terminada regala un accesorio para Capi. Lógica pura.
import { UNIDADES } from '../../data/unidades.js';

/** Los 15 accesorios, en el orden de las unidades que los regalan. */
export const ACCESORIOS = UNIDADES.filter((u) => u.accesorio).map((u) => ({ ...u.accesorio, unidad: u.id, numero: u.numero }));

export const accesorioPorId = (id) => ACCESORIOS.find((a) => a.id === id) ?? null;

/** Accesorio que regala una unidad (null si la unidad no existe). */
export const accesorioDeUnidad = (idUnidad) => ACCESORIOS.find((a) => a.unidad === idUnidad) ?? null;

/** Ids de los accesorios que el niño ya puede ponerse. El modo profesor los abre todos. */
export function accesoriosDesbloqueados(perfil, profesor = false) {
  return new Set(ACCESORIOS.filter((a) => profesor || perfil.unidadesCompletas.includes(a.unidad)).map((a) => a.id));
}
