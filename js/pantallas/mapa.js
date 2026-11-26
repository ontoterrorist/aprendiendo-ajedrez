// Mapa de aventura: 15 islas en un camino. Cada una abre cuando la anterior da al menos 1 estrella.
import { h, s } from '../ui/dom.js';
import { icono } from '../ui/iconos.js';
import { UNIDADES } from '../../data/unidades.js';
import { estadoUnidades } from '../gamificacion/progreso.js';
import { fechaLocal, rachaMostrada } from '../gamificacion/racha.js';
import { cuantosParaRepasar } from '../gamificacion/repaso.js';
import { catalogoEjercicios } from '../lecciones.js';
import { MAX_ESTRELLAS } from '../gamificacion/estrellas.js';
import { TEXTOS } from '../textos/interfaz.js';
import { TEXTOS_PERFILES } from '../textos/adultos.js';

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
      'aria-label': `${TEXTOS.unidad(u.numero)}: ${u.titulo}${bloqueada ? `. ${ETIQUETA[estado]}.` : ''}`,
      onClick: () => alElegir(u, estado),
    },
    h('span', { class: 'isla-numero' }, String(u.numero)),
    h('span', { class: 'isla-icono' }, icono(bloqueada ? 'candado' : u.icono, bloqueada ? 40 : 56))),
    h('span', { class: 'isla-titulo' }, u.titulo),
    pieDeIsla(estado, nota));
}

const irA = (ruta) => () => { location.hash = ruta; };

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

/** Deja la isla actual a media pantalla (sin animación: el niño llega y ya está ahí). */
function centrarEn(mapa, isla) {
  if (!isla) return;
  const r = isla.getBoundingClientRect();
  const m = mapa.getBoundingClientRect();
  mapa.scrollTop += r.top - m.top - (m.height - r.height) / 2;
}

export async function mostrarMapa(app) {
  const { shell, almacen, avatar } = app;
  shell.pantalla('mapa');
  const datos = await estadoUnidades(almacen);

  let actualMarcada = false;
  const items = UNIDADES.map((u) => {
    const d = datos.get(u.id);
    const esActual = d.estado === 'abierta' && d.nota === 0 && !actualMarcada;
    actualMarcada ||= esActual;
    return nodo(u, d, esActual, (unidad, estado) => {
      if (estado === 'abierta') { location.hash = `#/leccion/${unidad.id}`; return; }
      avatar.decir(estado === 'pronto' ? TEXTOS.unidadProximamente : TEXTOS.unidadCerrada, { estado: 'animando' });
    });
  });

  const total = [...datos.values()].reduce((suma, d) => suma + d.suma, 0);
  const catalogo = await catalogoEjercicios();
  const encabezado = cabecera({
    total,
    racha: rachaMostrada(almacen.perfil.racha, fechaLocal()),
    repasos: cuantosParaRepasar(almacen.perfil, catalogo),
    perfil: almacen.perfil,
  });
  const trazo = s('svg', { class: 'camino-trazo', 'aria-hidden': 'true', preserveAspectRatio: 'none' });
  const lista = h('ol', { class: 'camino' }, trazo, items);
  const el = h('div', { class: 'mapa' }, encabezado, lista);
  shell.escena.replaceChildren(el);

  const observador = new ResizeObserver(() => trazarCamino(lista, trazo));
  observador.observe(lista);
  trazarCamino(lista, trazo);
  centrarEn(el, el.querySelector('.isla.actual'));

  const aviso = app.aviso;
  app.aviso = null;
  avatar.temaFrases = [TEXTOS.saludoMapa];
  avatar.decir(aviso ?? TEXTOS.saludoMapa, { estado: aviso ? 'animando' : 'contento' });
  return { destruir() { observador.disconnect(); el.remove(); } };
}
