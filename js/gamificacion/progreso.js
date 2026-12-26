// Estado de cada unidad del mapa: 'abierta', 'cerrada' (falta una estrella antes) o 'pronto' (aún sin lección).
// Lo usan el mapa (para pintar) y la lección (para no dejar entrar por la dirección a una isla cerrada).
// Cada zona se abre por separado: en la aventura cada isla pide una estrella en la anterior; las zonas "libres" están abiertas.
// Una zona con `requiere` (la superaventura) pide además una estrella en esa unidad (la última de la aventura) para abrir su primera isla;
// quien pulsó "Ya sé jugar" en la portada (`perfil.yaSabeJugar`) se salta ese requisito. Las demás islas siguen pidiendo su estrella.
import { UNIDADES, ZONAS } from '../../data/unidades.js';
import { INDICE } from '../../data/indice.js';
import { calificacionUnidad, unidadAbierta } from './estrellas.js';

/** @returns {Promise<Map<string, {suma:number, total:number, nota:number, estado:string}>>} */
export function estadoUnidades(almacen) {
  const out = new Map();
  for (const zona of ZONAS) {
    const abiertaDeSobra = almacen.ajustes.profesor || zona.libre;
    let sumaPrevia = zona.requiere ? almacen.estrellasDeLista(INDICE[zona.requiere].estrellas) : 0;
    if (zona.requiere && almacen.perfil.yaSabeJugar) sumaPrevia = Math.max(sumaPrevia, 1);
    for (const u of UNIDADES.filter((x) => x.zona === zona.id)) {
      let suma = 0;
      let total = 0;
      if (u.disponible) {
        const ids = INDICE[u.id].estrellas; // del índice: no hace falta bajar la lección entera para contar
        suma = almacen.estrellasDeLista(ids);
        total = ids.length;
      }
      const estado = !u.disponible ? 'pronto' : unidadAbierta(u.numero === 1 && !zona.requiere, Math.max(sumaPrevia, suma), abiertaDeSobra) ? 'abierta' : 'cerrada';
      out.set(u.id, { suma, total, nota: calificacionUnidad(suma, total), estado });
      sumaPrevia = suma;
    }
  }
  return out;
}
