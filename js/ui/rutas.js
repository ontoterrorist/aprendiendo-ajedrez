// Las direcciones (#/...) de la app en un solo sitio: las usan el menú, la portada, el mapa y las lecciones.
export const RUTA_INICIO = '#/inicio';
export const RUTA_MAPA = '#/';
export const RUTA_PRIMOS = '#/primos';

/** Dirección del mapa de una zona (la aventura es la raíz). */
export const rutaDeZona = (id) => (id === 'aventura' ? RUTA_MAPA : `#/mapa/${id}`);
