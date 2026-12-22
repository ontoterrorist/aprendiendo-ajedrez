// Accesorios de Capi (15), en pixel art (assets/accesorios/*.png, hechos con tools/arte/accesorios.px.js).
// Cada capa mide 40x48 px y se dibuja a 5x en el viewBox 200x240 (Capi mide 80x96 y va a 2,5x); ver AJUSTES.
//   detras  -> va DETRÁS del cuerpo (capa, trono, mochila...)
//   delante -> va encima de todo (escudo, botas, espada...)
//   cabeza  -> piezas de la cabeza (gorros, gafas, antifaz). Se entregan dentro de `delante`,
//              en un subgrupo `.acc-cabeza`, para que quien quiera pueda moverlo dentro de `.p-cabeza`
//              y así acompañe los giros de la cabeza (estados "pensando" y "animando").
//   otra    -> cualquier otra capa (llama1, llama2...) va dentro de `delante` en un subgrupo `.acc-<capa>`;
//              el CSS decide cuál se ve (así la llama de la antorcha parpadea).
import { s, svgDesdeTexto } from '../ui/dom.js';

/** Capas de cada accesorio. El orden es el de la colección (lo comprueba un test). */
const CAPAS = {
  gorra: ['cabeza'],
  sombrero: ['cabeza'],
  capa: ['detras'],
  corona: ['cabeza'],
  escudo: ['delante'],
  casco: ['cabeza'],
  botas: ['delante'],
  gafas: ['cabeza'],
  antorcha: ['delante', 'llama1', 'llama2'],
  espada: ['delante'],
  banderin: ['delante'],
  varita: ['delante'],
  mochila: ['detras', 'delante'],
  antifaz: ['cabeza'],
  trono: ['detras'],
};

export const ACCESORIO_IDS = Object.keys(CAPAS);

const PARTES_BASE = ['detras', 'delante', 'cabeza'];

/** Corrimiento [x, y] en el viewBox para que calce con la cara de Capi (el arte del accesorio no cambia). */
const AJUSTES = { antifaz: [-5, 20], gafas: [0, 18], botas: [0, -30] };

const imagen = (id, parte, [x, y] = AJUSTES[id] ?? [0, 0]) =>
  `<image href="${new URL(`../../assets/accesorios/${id}-${parte}.png`, import.meta.url).href}" x="${x}" y="${y}" width="200" height="240" preserveAspectRatio="none"/>`;

/** Grupo SVG con clase, sin eventos de puntero, con la capa `parte` del accesorio (o vacío si no la tiene). */
function grupo(id, parte, subclase = '') {
  const g = s('g', { class: `accesorio accesorio-${id}${subclase ? ' ' + subclase : ''}`, 'pointer-events': 'none' });
  if (CAPAS[id].includes(parte)) g.append(...svgDesdeTexto(imagen(id, parte)));
  return g;
}

/** Devuelve { detras, delante } (grupos SVG, posiblemente vacíos) o null si el id no existe. */
export function crearAccesorio(id) {
  if (!Object.hasOwn(CAPAS, id)) return null;
  const delante = grupo(id, 'delante');
  if (CAPAS[id].includes('cabeza')) delante.append(grupo(id, 'cabeza', 'acc-cabeza'));
  for (const parte of CAPAS[id].filter((p) => !PARTES_BASE.includes(p))) delante.append(grupo(id, parte, `acc-${parte}`));
  return { detras: grupo(id, 'detras'), delante };
}
