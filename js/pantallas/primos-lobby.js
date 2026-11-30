// La sala de los primos de Capi: una tarjeta por primo (con su silueta si sigue bloqueado) y la celebración al desbloquear uno.
import { h } from '../ui/dom.js';
import { icono } from '../ui/iconos.js';
import { PRIMOS, cargarDialogos, primoPorId, rutaDeCara } from '../../data/primos.js';
import { unidadPorId, zonaPorId } from '../../data/unidades.js';
import { estaDesbloqueado } from '../primos/desbloqueo.js';
import { Comentarista } from '../primos/comentarista.js';
import { TEXTOS_PRIMOS as T } from '../textos/primos.js';

/** Lo que falta para desbloquear a un primo, en palabras para un niño. */
export function condicionDe(primo) {
  const { unidad, tacticas, victoriaSobre } = primo.desbloqueo;
  const partes = [];
  if (unidad) {
    const meta = unidadPorId(unidad);
    partes.push(T.desbloqueoUnidad(meta ? zonaPorId(meta.zona).etiqueta(meta.numero) : T.unidadGenerica, meta?.titulo ?? ''));
  }
  if (tacticas !== undefined) partes.push(T.desbloqueoTacticas(tacticas));
  if (victoriaSobre) partes.push(T.desbloqueoVictoria(primoPorId(victoriaSobre).nombre));
  return partes.join('. ');
}

const retrato = (primo, cara = 'reposo') => h('img', { class: 'primo-retrato', src: rutaDeCara(primo.id, cara), alt: '', width: 120, height: 144, draggable: 'false' });

function tarjeta(primo, { abierto, record }, alElegir) {
  const textoRecord = T.record(record);
  const nombre = abierto ? primo.nombre : '?';
  return h('li', { class: 'primo-item' },
    h('button', {
      class: `primo-tarjeta ${abierto ? 'abierta' : 'cerrada'}`, type: 'button', 'data-primo': primo.id, 'aria-disabled': String(!abierto),
      'aria-label': abierto ? T.tarjetaAria(primo.nombre, primo.elo, textoRecord) : T.tarjetaBloqueadaAria(condicionDe(primo)),
      style: { '--acento-primo': primo.paleta.acento },
      onClick: () => alElegir(primo, abierto),
    },
    h('span', { class: 'primo-marco' }, retrato(primo), abierto ? null : h('span', { class: 'primo-candado' }, icono('candado', 28))),
    h('span', { class: 'primo-nombre' }, nombre),
    h('span', { class: 'primo-detalle' }, abierto ? T.elo(primo.elo) : T.bloqueado),
    h('span', { class: 'primo-detalle suave' }, abierto ? T.estilo[primo.estilo] : condicionDe(primo)),
    abierto ? h('span', { class: 'primo-record' }, textoRecord) : null));
}

/**
 * @param {{estado:object, desbloqueados:string[]}} progreso  de progresoDePrimos()
 * @param {Record<string, object>} records  perfil.primos.record
 * @param {(primo:object, abierto:boolean)=>void} alElegir
 */
export function crearSala({ estado }, records, alElegir) {
  return h('div', { class: 'primos-sala' },
    h('h2', { class: 'primos-titulo' }, T.titulo),
    h('ul', { class: 'primos-lista' }, PRIMOS.map((p) => tarjeta(p, { abierto: estaDesbloqueado(p, estado), record: records[p.id] }, alElegir))));
}

/** Celebración de un primo recién desbloqueado: su retrato, su mensaje y un botón para seguir. */
export async function crearCelebracion(primo, { alSeguir, sonido, animar = true }) {
  const dialogos = await cargarDialogos(primo.id);
  const frase = new Comentarista({ dialogos }).frase('desbloqueo');
  const boton = h('button', { class: 'boton boton-principal primos-seguir', type: 'button', 'data-rol': 'seguir', onClick: alSeguir }, icono('check', 24), T.seguir);
  const el = h('div', { class: `primos-celebracion${animar ? ' animada' : ''}`, 'data-primo': primo.id, style: { '--acento-primo': primo.paleta.acento } },
    h('p', { class: 'primos-nuevo' }, icono('estrella', 26), T.nuevoPrimo),
    h('div', { class: 'primo-marco grande' }, retrato(primo, 'contento')),
    h('h2', { class: 'primos-titulo' }, T.quiereJugar(primo.nombre)),
    h('p', { class: 'primo-cita' }, frase),
    h('p', { class: 'primo-homenaje' }, T.homenaje(primo.nombre, primo.homenaje.quien)),
    boton);
  sonido?.reproducir('medalla');
  return { el, boton, frase };
}
