// La forma de los datos guardados: perfiles, ajustes y cómo se revisa un archivo importado.
// Todo es lógica pura (sin DOM ni localStorage) para poder probarla con Node.

import { ELO_INICIAL_NINO, acotarElo } from '../primos/elo.js';

export const VERSION = 1;
export const MAX_PERFILES = 8;
export const MAX_NOMBRE = 14;
export const NOMBRE_INICIAL = 'Peque';
/** Las fichas que el niño puede elegir como su cara en la lista de perfiles. */
export const AVATARES_PERFIL = ['wn', 'wp', 'wb', 'wr', 'wq', 'wk'];

export const AJUSTES_INICIALES = {
  sonido: true,
  musica: false, // la música empieza apagada
  silencio: false, // el botón de silencio siempre visible: apaga efectos y música
  animaciones: true,
  coordenadas: true,
  profesor: false, // desbloquear todo (zona de adultos)
};

const esObjeto = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);

export const limpiarNombre = (texto) => String(texto ?? '').replace(/\s+/g, ' ').trim().slice(0, MAX_NOMBRE) || NOMBRE_INICIAL;
const avatarValido = (a) => (AVATARES_PERFIL.includes(a) ? a : AVATARES_PERFIL[0]);

export const primosNuevos = () => ({ avisados: [], record: {}, eloNino: ELO_INICIAL_NINO });

const entero = (n) => (Number.isInteger(n) && n >= 0 ? n : 0);

/** Revisa los datos de los primos de un perfil guardado o importado: lo que no sirve se descarta, nunca lanza. */
export function limpiarPrimos(crudo) {
  const base = primosNuevos();
  if (!esObjeto(crudo)) return base;
  const avisados = Array.isArray(crudo.avisados) ? [...new Set(crudo.avisados.filter((id) => typeof id === 'string'))] : [];
  const record = {};
  if (esObjeto(crudo.record)) {
    for (const [id, r] of Object.entries(crudo.record)) {
      if (esObjeto(r)) record[id] = { ganadas: entero(r.ganadas), tablas: entero(r.tablas), perdidas: entero(r.perdidas) };
    }
  }
  const elo = crudo.eloNino;
  return { avisados, record, eloNino: typeof elo === 'number' && Number.isFinite(elo) ? acotarElo(Math.round(elo)) : base.eloNino };
}

export const perfilNuevo = (id, nombre = NOMBRE_INICIAL, avatar = AVATARES_PERFIL[0]) => ({
  id, nombre: limpiarNombre(nombre), avatar: avatarValido(avatar), ejercicios: {}, errores: {}, unidadesCompletas: [],
  racha: null, // { actual, mejor, ultimoDia }
  accesorio: null, // el que Capi lleva puesto
  medallas: [], // ids de las medallas ganadas
  repasos: 0, // repasos con Capi terminados
  yaSabeJugar: false, // pulsó "Ya sé jugar" en la portada: abre la primera isla de la superaventura sin pasar por la aventura
  primos: primosNuevos(), // los primos de Capi: a cuáles ya se les avisó, el récord con cada uno y el Elo estimado
});

export const datosIniciales = () => ({
  version: VERSION, activo: 'p1', perfiles: { p1: perfilNuevo('p1') }, ajustes: { ...AJUSTES_INICIALES },
});

/** Primer id libre: p1, p2, p3... */
export function idLibre(perfiles) {
  let n = 1;
  while (perfiles[`p${n}`]) n += 1;
  return `p${n}`;
}

/**
 * Revisa y completa unos datos guardados o importados. Un perfil de una versión anterior recibe los campos
 * nuevos con su valor inicial. Devuelve `{ ok: true, datos }` o `{ ok: false, motivo }` (nunca lanza).
 */
export function normalizar(crudo) {
  if (!esObjeto(crudo) || crudo.version !== VERSION) return { ok: false, motivo: 'version' };
  if (!esObjeto(crudo.perfiles)) return { ok: false, motivo: 'perfiles' };
  const ids = Object.keys(crudo.perfiles);
  if (ids.length === 0 || ids.length > MAX_PERFILES) return { ok: false, motivo: 'perfiles' };

  const perfiles = {};
  for (const id of ids) {
    const p = crudo.perfiles[id];
    if (!esObjeto(p) || !esObjeto(p.ejercicios ?? {}) || !esObjeto(p.errores ?? {})) return { ok: false, motivo: 'perfil' };
    const base = perfilNuevo(id, p.nombre, p.avatar);
    perfiles[id] = { ...base, ...p, id, nombre: base.nombre, avatar: base.avatar, primos: limpiarPrimos(p.primos) };
  }
  const activo = perfiles[crudo.activo] ? crudo.activo : ids[0];
  const ajustes = { ...AJUSTES_INICIALES, ...(esObjeto(crudo.ajustes) ? crudo.ajustes : {}) };
  return { ok: true, datos: { version: VERSION, activo, perfiles, ajustes } };
}

/** Lee el texto de un archivo importado. */
export function leerRespaldo(texto) {
  let crudo;
  try { crudo = JSON.parse(texto); } catch { return { ok: false, motivo: 'json' }; }
  return normalizar(crudo);
}
