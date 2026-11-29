// Une el progreso del niño (islas completadas y estrellas) con las reglas de desbloqueo de los primos.
import { PRIMOS } from '../../data/primos.js';
import { unidadesDeZona } from '../../data/unidades.js';
import { estadoUnidades } from '../gamificacion/progreso.js';
import { estadoDeDesbloqueo, primosDesbloqueados, primosSinAvisar } from './desbloqueo.js';

/** Las estrellas de las islas de Tácticas (0 a 3 por isla): lo que piden los primos de 1600 en adelante. */
export function notasDeTacticas(datosUnidades) {
  return unidadesDeZona('tacticas').reduce((suma, u) => suma + (datosUnidades.get(u.id)?.nota ?? 0), 0);
}

/**
 * @param {import('../estado/almacen.js').Almacen} almacen
 * @param {Map} [datosUnidades]  el resultado de estadoUnidades(), si quien llama ya lo tiene
 * @returns {Promise<{estado:object, desbloqueados:string[], sinAvisar:string[]}>}
 */
export async function progresoDePrimos(almacen, datosUnidades) {
  const datos = datosUnidades ?? await estadoUnidades(almacen);
  const estado = estadoDeDesbloqueo(almacen.perfil, { profesor: almacen.ajustes.profesor, notasTacticas: notasDeTacticas(datos) });
  return {
    estado,
    desbloqueados: primosDesbloqueados(estado, PRIMOS),
    sinAvisar: primosSinAvisar(estado, almacen.perfil.primos.avisados, PRIMOS),
  };
}
