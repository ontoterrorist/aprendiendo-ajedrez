// Vestuario de Capi: ponerle un accesorio y hacer miniaturas (para la colección y el premio).
// Montaje (lo recomendado por accesorios.js): `detras` es el primer hijo de .p-todo, `delante` el último,
// y la parte de la cabeza (.acc-cabeza) se mueve dentro de .p-cabeza para seguir sus giros.
import { crearPipo } from './pipo-svg.js';
import { crearAccesorio } from './accesorios.js';

/** Deja a `pipo` con ese accesorio (o sin ninguno si `id` es null). Siempre quita el anterior. */
export function vestir(pipo, id) {
  pipo.querySelectorAll('.accesorio, .acc-cabeza').forEach((n) => n.remove());
  const accesorio = id ? crearAccesorio(id) : null;
  if (!accesorio) return;
  const todo = pipo.querySelector('.p-todo');
  todo.prepend(accesorio.detras);
  todo.append(accesorio.delante);
  const cabeza = accesorio.delante.querySelector('.acc-cabeza');
  if (cabeza) pipo.querySelector('.p-cabeza').append(cabeza);
}

/** Un Capi quieto, chiquito, con el accesorio puesto (o desnudo si `id` es null). Es decorativo: no lleva etiqueta. */
export function miniPipo(id) {
  const pipo = crearPipo();
  pipo.classList.add('mini');
  pipo.removeAttribute('role');
  pipo.removeAttribute('aria-label');
  pipo.setAttribute('aria-hidden', 'true');
  vestir(pipo, id);
  return pipo;
}
