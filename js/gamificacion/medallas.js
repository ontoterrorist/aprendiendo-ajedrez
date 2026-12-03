// Medallas por hitos. Lógica pura: cada medalla es una condición sobre el perfil.
// `catalogo` = [{ ej, unidad }] con todos los ejercicios de las lecciones disponibles.
import { MAX_ESTRELLAS } from './estrellas.js';
import { UNIDADES } from '../../data/unidades.js';

const completa = (id) => (c) => c.perfil.unidadesCompletas.includes(id);

/** Todas las unidades ya disponibles de una zona, terminadas (una zona sin lecciones listas no da medalla). */
const zonaCompleta = (zona) => (c) => {
  const ids = UNIDADES.filter((u) => u.zona === zona && u.disponible).map((u) => u.id);
  return ids.length > 0 && ids.every((id) => c.perfil.unidadesCompletas.includes(id));
};

/** ¿Resolvió el niño (con 2 estrellas o más, o sea sin que se lo mostraran) algún ejercicio con este objetivo? */
const resolvioObjetivo = (objetivo) => (c) =>
  c.catalogo.some(({ ej }) => ej.objetivo === objetivo && (c.perfil.ejercicios[ej.id]?.estrellas ?? 0) >= 2);

/** Una unidad entera con 3 estrellas en cada ejercicio: nada de pistas ni errores. */
const unidadPerfecta = (c) => {
  const porUnidad = new Map();
  for (const { ej, unidad } of c.catalogo) porUnidad.set(unidad, [...(porUnidad.get(unidad) ?? []), ej.id]);
  return [...porUnidad.values()].some((ids) => ids.every((id) => c.perfil.ejercicios[id]?.estrellas === MAX_ESTRELLAS));
};

export const MEDALLAS = [
  { id: 'primera-isla', nombre: 'Primera isla', descripcion: 'Terminaste la primera unidad.', icono: 'cohete', cumple: completa('u01') },
  { id: 'domador-caballo', nombre: 'Domador del caballo', descripcion: 'Terminaste la unidad del caballo.', icono: 'wn', cumple: completa('u06') },
  { id: 'primer-mate', nombre: 'Primer jaque mate', descripcion: 'Diste tu primer jaque mate.', icono: 'mate', cumple: resolvioObjetivo('mate1') },
  { id: 'sin-pistas', nombre: 'Sin pistas', descripcion: 'Una unidad con todas las estrellas.', icono: 'estrella', cumple: unidadPerfecta },
  { id: 'estrellas-25', nombre: 'Cazaestrellas', descripcion: 'Juntaste 25 estrellas.', icono: 'estrella', cumple: (c) => c.estrellas >= 25 },
  { id: 'racha-3', nombre: 'Tres días seguidos', descripcion: 'Jugaste tres días seguidos.', icono: 'fuego', cumple: (c) => c.racha.mejor >= 3 },
  { id: 'racha-10', nombre: '10 días seguidos', descripcion: 'Jugaste diez días seguidos.', icono: 'fuego', cumple: (c) => c.racha.mejor >= 10 },
  { id: 'repaso', nombre: 'Repaso valiente', descripcion: 'Terminaste un repaso con Capi.', icono: 'repetir', cumple: (c) => c.perfil.repasos >= 1 },
  { id: 'rey-del-tablero', nombre: 'Rey del tablero', descripcion: 'Terminaste la gran partida.', icono: 'trofeo', cumple: completa('u15') },
  { id: 'aperturista', nombre: 'Aperturista', descripcion: 'Terminaste todas las aperturas básicas.', icono: 'libro', cumple: zonaCompleta('aperturas') },
  { id: 'estratega', nombre: 'Estratega', descripcion: 'Terminaste todas las aperturas medias.', icono: 'libro', cumple: zonaCompleta('intermedias') },
  { id: 'teorico', nombre: 'Teórico', descripcion: 'Terminaste todas las aperturas avanzadas.', icono: 'libro', cumple: zonaCompleta('avanzadas') },
  { id: 'cazatrampas', nombre: 'Cazatrampas', descripcion: 'Terminaste todas las islas de trampas.', icono: 'alerta', cumple: zonaCompleta('trampas') },
];

export const medallaPorId = (id) => MEDALLAS.find((m) => m.id === id) ?? null;

/** Medallas que se cumplen ahora y que el niño todavía no tenía. */
export function medallasNuevas(perfil, catalogo) {
  const contexto = {
    perfil,
    catalogo,
    racha: perfil.racha ?? { actual: 0, mejor: 0 },
    estrellas: Object.values(perfil.ejercicios).reduce((suma, r) => suma + r.estrellas, 0),
  };
  return MEDALLAS.filter((m) => !perfil.medallas.includes(m.id) && m.cumple(contexto));
}
