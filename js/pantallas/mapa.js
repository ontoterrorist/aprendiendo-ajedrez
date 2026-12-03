// Mapa de aventura: las islas de cada archipiélago (zona) en un camino. En la aventura cada isla abre cuando la anterior da al menos 1 estrella;
// las zonas libres (tácticas, aperturas, clásicas) están abiertas. Una pestaña por zona.
import { h, s } from '../ui/dom.js';
import { icono } from '../ui/iconos.js';
import { rutaDeZona } from '../ui/rutas.js';
import { ZONAS, unidadesDeZona, zonaPorId } from '../../data/unidades.js';
import { estadoUnidades } from '../gamificacion/progreso.js';
import { fechaLocal, rachaMostrada } from '../gamificacion/racha.js';
import { catalogoLigero, cuantosParaRepasar } from '../gamificacion/repaso.js';
import { MAX_ESTRELLAS } from '../gamificacion/estrellas.js';
import { TEXTOS } from '../textos/interfaz.js';
import { TEXTOS_PERFILES } from '../textos/adultos.js';
import { TEXTOS_PRIMOS } from '../textos/primos.js';
import { PRIMOS } from '../../data/primos.js';
import { progresoDePrimos } from '../primos/progreso-primos.js';

const ETIQUETA = { pronto: TEXTOS.islaPronto, cerrada: TEXTOS.islaCerrada };

function pieDeIsla(estado, nota) {
  if (estado !== 'abierta') return h('span', { class: 'isla-etiqueta' }, ETIQUETA[estado]);
  const estrellas = Array.from({ length: MAX_ESTRELLAS }, (_, i) =>
    h('span', { class: i < nota ? 'llena' : 'vacia' }, icono(i < nota ? 'estrella' : 'estrella-vacia', 20)));
  return h('span', { class: 'isla-estrellas', 'aria-hidden': 'true' }, estrellas);
}

function nodo(u, { estado, nota }, esActual, alElegir) {
  const bloqueada = estado !== 'abierta';
  return h('li', { class: 'isla-item' },
    h('button', {
      class: `isla ${estado}${esActual ? ' actual' : ''}`, type: 'button', 'data-unidad': u.id,
      'aria-disabled': String(bloqueada),
      'aria-label': `${zonaPorId(u.zona).etiqueta(u.numero)}: ${u.titulo}${bloqueada ? `. ${ETIQUETA[estado]}.` : ''}`,
      onClick: () => alElegir(u, estado),
    },
    h('span', { class: 'isla-numero' }, String(u.numero)),
    h('span', { class: 'isla-icono' }, icono(bloqueada ? 'candado' : u.icono, bloqueada ? 40 : 56))),
    h('span', { class: 'isla-titulo' }, u.titulo),
    pieDeIsla(estado, nota));
}

const irA = (ruta) => () => { location.hash = ruta; };

/** Con 8 zonas las pestañas no caben en una pantalla ancha: deja la activa centrada en la barra (solo en horizontal, sin mover la página). */
function centrarPestana(barra) {
  const activa = barra.querySelector('[aria-selected="true"]');
  if (activa) barra.scrollLeft = activa.offsetLeft - (barra.clientWidth - activa.offsetWidth) / 2;
}

/** Pestañas de archipiélagos, con cuántas islas ya tienen estrellas. */
function pestanas(zonaActual, datos) {
  return h('nav', { class: 'mapa-zonas', role: 'tablist', 'aria-label': TEXTOS.zonas },
    ZONAS.map((z) => {
      const islas = unidadesDeZona(z.id);
      const hechas = islas.filter((u) => datos.get(u.id).nota > 0).length;
      return h('button', {
        class: 'zona-tab', type: 'button', role: 'tab', 'data-zona': z.id, 'aria-selected': String(z.id === zonaActual),
        onClick: irA(rutaDeZona(z.id)),
      }, icono(z.icono, 22), h('span', { class: 'zona-nombre' }, z.nombre), h('small', { class: 'zona-cuenta' }, `${hechas}/${islas.length}`));
    }));
}

/** Encabezado del mapa: estrellas, racha (suave: solo aparece si hay), repaso (solo si hay algo) y tesoros. */
function cabecera({ total, racha, repasos, perfil }) {
  return h('div', { class: 'mapa-cabecera' },
    h('button', { class: 'boton-icono', type: 'button', 'data-ir': 'perfiles', 'aria-label': TEXTOS_PERFILES.perfilAria(perfil.nombre), onClick: irA('#/perfiles') }, icono(perfil.avatar, 30)),
    h('span', { class: 'mapa-estrellas' }, icono('estrella', 28), h('b', { 'data-total-estrellas': '' }, String(total))),
    racha > 0 ? h('span', { class: 'mapa-racha', role: 'img', 'aria-label': TEXTOS.racha(racha), 'data-racha': String(racha) }, icono('fuego', 26), h('b', {}, String(racha))) : null,
    repasos > 0 ? h('button', { class: 'boton-icono boton-insignia', type: 'button', 'data-ir': 'repaso', 'aria-label': TEXTOS.repaso(repasos), onClick: irA('#/repaso') },
      icono('repetir', 26), h('span', { class: 'insignia', 'aria-hidden': 'true' }, String(repasos))) : null,
    h('button', { class: 'boton-icono', type: 'button', 'data-ir': 'tesoros', 'aria-label': TEXTOS.tesorosAria, onClick: irA('#/coleccion') }, icono('medalla', 26)));
}

/** Dibuja el camino punteado uniendo el centro de cada isla (se repite si cambia el tamaño). */
function trazarCamino(lista, trazo) {
  const caja = lista.getBoundingClientRect();
  const centros = [...lista.querySelectorAll('.isla')].map((b) => {
    const r = b.getBoundingClientRect();
    return [r.left - caja.left + r.width / 2, r.top - caja.top + r.height / 2];
  });
  const curvas = centros.slice(1).map(([x, y], i) => {
    const [x0, y0] = centros[i];
    const medio = (y0 + y) / 2;
    return `C${x0} ${medio} ${x} ${medio} ${x} ${y}`;
  });
  trazo.setAttribute('viewBox', `0 0 ${caja.width} ${caja.height}`);
  trazo.replaceChildren(s('path', { d: `M${centros[0].join(' ')} ${curvas.join(' ')}` }));
}

/**
 * Deja la isla actual a media altura de lo que se ve (sin animación: el niño llega y ya está ahí).
 * El encabezado (título y pestañas de zona) es fijo y tapa la parte de arriba: en un celular bajo, centrar en todo el alto
 * dejaba la isla escondida debajo de las pestañas.
 */
function centrarEn(mapa, isla) {
  if (!isla) return;
  const r = isla.getBoundingClientRect();
  const m = mapa.getBoundingClientRect();
  const tapado = mapa.querySelector('.mapa-tope')?.getBoundingClientRect().height ?? 0;
  mapa.scrollTop += r.top - m.top - tapado - (m.height - tapado - r.height) / 2;
}

export async function mostrarMapa(app, zonaId = 'aventura') {
  const { shell, almacen, avatar } = app;
  const zona = zonaPorId(zonaId) ?? ZONAS[0];
  shell.pantalla('mapa', zona.id === 'aventura' ? 'mapa' : zona.id); // el menú marca la zona que se ve
  const datos = estadoUnidades(almacen);

  let actualMarcada = false;
  const items = unidadesDeZona(zona.id).map((u) => {
    const d = datos.get(u.id);
    const esActual = d.estado === 'abierta' && d.nota === 0 && !actualMarcada;
    actualMarcada ||= esActual;
    return nodo(u, d, esActual, (unidad, estado) => {
      if (estado === 'abierta') { location.hash = `#/leccion/${unidad.id}`; return; }
      avatar.decir(estado === 'pronto' ? TEXTOS.unidadProximamente : TEXTOS.unidadCerrada, { estado: 'animando' });
    });
  });

  const total = [...datos.values()].reduce((suma, d) => suma + d.suma, 0);
  const encabezado = cabecera({
    total,
    racha: rachaMostrada(almacen.perfil.racha, fechaLocal()),
    repasos: cuantosParaRepasar(almacen.perfil, catalogoLigero()),
    perfil: almacen.perfil,
  });
  const trazo = s('svg', { class: 'camino-trazo', 'aria-hidden': 'true', preserveAspectRatio: 'none' });
  const lista = h('ol', { class: 'camino' }, trazo, items);
  const el = h('div', { class: 'mapa', 'data-zona': zona.id }, h('div', { class: 'mapa-tope' }, encabezado, pestanas(zona.id, datos)), lista);
  shell.escena.replaceChildren(el);
  centrarPestana(el.querySelector('.mapa-zonas'));

  const observador = new ResizeObserver(() => trazarCamino(lista, trazo));
  observador.observe(lista);
  trazarCamino(lista, trazo);
  centrarEn(el, el.querySelector('.isla.actual'));

  const aviso = app.aviso;
  app.aviso = null;
  const saludo = zona.saludo ?? TEXTOS.saludoMapa;
  avatar.temaFrases = [saludo];
  const nuevos = aviso ? [] : await primosNuevosParaAnunciar(app, datos);
  if (nuevos.length) {
    avatar.decir(TEXTOS_PRIMOS.avisoMapa(nuevos.map((p) => p.nombre)), {
      estado: 'celebrando',
      acciones: [{ texto: TEXTOS_PRIMOS.verPrimos, icono: 'primos', principal: true, onClick: () => { location.hash = '#/primos'; } }],
    });
  } else {
    avatar.decir(aviso ?? saludo, { estado: aviso ? 'animando' : 'contento' });
  }
  return { destruir() { observador.disconnect(); el.remove(); } };
}

/** Los primos que se desbloquearon y aún no se le contaron al niño (Capi lo dice una sola vez por visita a la app). */
async function primosNuevosParaAnunciar(app, datos) {
  const { sinAvisar } = await progresoDePrimos(app.almacen, datos);
  const nuevos = sinAvisar.filter((id) => !app.primosAnunciados.has(id));
  nuevos.forEach((id) => app.primosAnunciados.add(id));
  return PRIMOS.filter((p) => nuevos.includes(p.id));
}
