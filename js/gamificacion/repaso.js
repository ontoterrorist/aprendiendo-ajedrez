// Repaso con Capi: los ejercicios que no salieron con 3 estrellas vuelven más tarde, de unidades ya terminadas.
// Lógica pura. `catalogo` es la lista de ejercicios de todas las lecciones disponibles: [{ ej, unidad }].

import { INDICE } from '../../data/indice.js';

export const MAX_REPASO = 5; // una sesión corta: de 5 a 8 minutos

/**
 * El mismo catálogo, pero solo con ids y sin bajar ninguna lección: alcanza para contar cuántos ejercicios hay por repasar.
 * Para medallas o para armar el repaso hacen falta los ejercicios completos: catalogoEjercicios() de lecciones.js.
 */
export const catalogoLigero = () => Object.entries(INDICE).flatMap(([unidad, { ejercicios }]) => ejercicios.map((id) => ({ ej: { id }, unidad })));

/** Ejercicios resueltos con menos de 3 estrellas, de unidades ya terminadas, en el orden del catálogo. */
function pendientes(perfil, catalogo) {
  return catalogo.filter(({ ej, unidad }) => {
    const r = perfil.ejercicios[ej.id];
    return !!r && r.estrellas < 3 && perfil.unidadesCompletas.includes(unidad);
  });
}

/** Los ejercicios a repasar: primero los más difíciles, y entre iguales los que menos se han intentado. */
export function ejerciciosParaRepasar(perfil, catalogo, max = MAX_REPASO) {
  const resultado = (c) => perfil.ejercicios[c.ej.id];
  return pendientes(perfil, catalogo)
    .sort((a, b) => resultado(a).estrellas - resultado(b).estrellas || (resultado(a).intentos ?? 0) - (resultado(b).intentos ?? 0))
    .slice(0, max) // el sort de JS es estable: a igualdad, se conserva el orden del catálogo
    .map((c) => c.ej);
}

/** ¿Cuántos hay por repasar? (para mostrar u ocultar el botón del mapa) */
export const cuantosParaRepasar = (perfil, catalogo) => pendientes(perfil, catalogo).length;

/** Una lección armada al vuelo con la misma forma que las de data/lecciones. */
export function leccionDeRepaso(ejercicios) {
  return {
    id: 'repaso',
    numero: 0,
    titulo: 'Repaso con Capi',
    esRepaso: true,
    diapositivas: [
      { tipo: 'portada', titulo: 'Repaso con Capi', texto: 'Vamos a practicar lo que quedó difícil. ¡Tú puedes!', estado: 'animando' },
      { tipo: 'desafio', titulo: 'Repaso', ejercicios },
      { tipo: 'premio', texto: '¡Repaso terminado! Cada vez te sale mejor.' },
    ],
  };
}
