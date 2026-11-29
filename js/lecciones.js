// Carga de lecciones. Las lecciones son datos puros (data/lecciones/uNN.js).
import { UNIDADES } from '../data/unidades.js';

export const ejerciciosDe = (diapositiva) =>
  diapositiva.tipo === 'tuTurno' ? [diapositiva.ejercicio]
    : diapositiva.tipo === 'desafio' ? diapositiva.ejercicios
      : [];

/** Id de cada nivel de una diapositiva de partida: "u15-partida-facil". Cada nivel vale hasta 3 estrellas, como un ejercicio. */
export const idsDePartida = (diapositiva) => (diapositiva.tipo === 'partida' ? diapositiva.niveles.map((n) => `${diapositiva.id}-${n}`) : []);

/** Una línea (apertura o partida clásica) da estrellas por jugarla de memoria: su propio id. */
export const idsDeLinea = (diapositiva) => (diapositiva.tipo === 'linea' ? [diapositiva.id] : []);

/** Todo lo que da estrellas en una diapositiva: sus ejercicios, los niveles de una partida o una línea de memoria. */
export const idsDeDiapositiva = (d) => [...ejerciciosDe(d).map((e) => e.id), ...idsDePartida(d), ...idsDeLinea(d)];

export const idsDeEjercicios = (leccion) => leccion.diapositivas.flatMap(idsDeDiapositiva);

/** Anota en cada ejercicio el número de unidad (algunas pistas dependen de ello). */
export function preparar(leccion) {
  for (const d of leccion.diapositivas) for (const ej of ejerciciosDe(d)) ej.unidad = leccion.numero;
  return leccion;
}

/** Todos los ejercicios de las lecciones disponibles: [{ ej, unidad }]. Lo usan las medallas y el repaso. */
export async function catalogoEjercicios() {
  const lecciones = await Promise.all(UNIDADES.filter((u) => u.disponible).map((u) => cargarLeccion(u.id)));
  return lecciones.flatMap((l) => l.diapositivas.flatMap(ejerciciosDe).map((ej) => ({ ej, unidad: l.id })));
}

export async function cargarLeccion(id) {
  const meta = UNIDADES.find((u) => u.id === id);
  if (!meta?.disponible) throw new Error(`La unidad ${id} todavía no está lista`);
  const modulo = await import(`../data/lecciones/${id}.js`);
  return preparar(modulo.default);
}
