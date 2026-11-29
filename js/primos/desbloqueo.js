// Qué primos están desbloqueados. Reglas puras (sin DOM ni almacenamiento): se prueban con Node.
// Las reglas viven en cada ficha (data/primos.js, campo `desbloqueo`).
import { PRIMOS } from '../../data/primos.js';

export const MAX_NOTA_TACTICAS = 18; // 6 islas de Tácticas x 3 estrellas

/**
 * @param {{unidadesCompletas:string[], victorias?:Record<string,number>}} perfil  (victorias: partidas ganadas a cada primo)
 * @param {{profesor?:boolean, notasTacticas?:number}} o  `notasTacticas`: suma de las estrellas (0 a 3) de las islas de Tácticas
 */
export const estadoDeDesbloqueo = (perfil, { profesor = false, notasTacticas = 0 } = {}) => ({
  profesor,
  notasTacticas,
  completas: new Set(perfil.unidadesCompletas ?? []),
  victorias: Object.fromEntries(Object.entries(perfil.primos?.record ?? {}).map(([id, r]) => [id, r.ganadas ?? 0])),
});

export function estaDesbloqueado(primo, estado) {
  if (estado.profesor) return true;
  const { unidad, tacticas, victoriaSobre } = primo.desbloqueo;
  if (unidad && !estado.completas.has(unidad)) return false;
  if (tacticas !== undefined && estado.notasTacticas < tacticas) return false;
  if (victoriaSobre && !(estado.victorias[victoriaSobre] > 0)) return false;
  return true;
}

/** Los ids de los primos desbloqueados, en orden de Elo. */
export const primosDesbloqueados = (estado, primos = PRIMOS) => primos.filter((p) => estaDesbloqueado(p, estado)).map((p) => p.id);

/** Los desbloqueados que todavía no se le avisaron al niño (para celebrarlos una sola vez). */
export const primosSinAvisar = (estado, avisados, primos = PRIMOS) => primosDesbloqueados(estado, primos).filter((id) => !avisados.includes(id));
