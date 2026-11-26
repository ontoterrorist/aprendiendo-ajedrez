// Estado de cada unidad del mapa: 'abierta', 'cerrada' (falta una estrella antes) o 'pronto' (aún sin lección).
// Lo usan el mapa (para pintar) y la lección (para no dejar entrar por la dirección a una isla cerrada).
import { UNIDADES } from '../../data/unidades.js';
import { cargarLeccion, idsDeEjercicios } from '../lecciones.js';
import { calificacionUnidad, unidadAbierta } from './estrellas.js';

/** @returns {Promise<Map<string, {suma:number, total:number, nota:number, estado:string}>>} */
export async function estadoUnidades(almacen) {
  const profesor = almacen.ajustes.profesor;
  const out = new Map();
  let sumaPrevia = 0;
  for (const u of UNIDADES) {
    let suma = 0;
    let total = 0;
    if (u.disponible) {
      const ids = idsDeEjercicios(await cargarLeccion(u.id));
      suma = almacen.estrellasDeLista(ids);
      total = ids.length;
    }
    const estado = !u.disponible ? 'pronto' : unidadAbierta(u.numero, sumaPrevia, profesor) ? 'abierta' : 'cerrada';
    out.set(u.id, { suma, total, nota: calificacionUnidad(suma, total), estado });
    sumaPrevia = suma;
  }
  return out;
}
