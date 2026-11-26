// Premio: estrellas de la unidad, medalla y una celebración (sin imágenes: todo CSS y SVG).
import { h } from '../../ui/dom.js';
import { icono } from '../../ui/iconos.js';
import { idsDeEjercicios } from '../../lecciones.js';
import { calificacionUnidad, MAX_ESTRELLAS } from '../../gamificacion/estrellas.js';
import { TEXTOS } from '../../textos/interfaz.js';

const FORMAS_CONFETI = ['circulo', 'cuadrado', 'triangulo']; // forma además de color
const COLORES_CONFETI = ['#ff7a3d', '#ffc83d', '#2fb386', '#4a7bd8', '#d7263d'];

function confeti(cantidad = 26) {
  return Array.from({ length: cantidad }, (_, i) => h('span', {
    class: `confeti ${FORMAS_CONFETI[i % 3]}`,
    style: { left: `${(i * 37) % 100}%`, '--c': COLORES_CONFETI[i % 5], '--d': `${2.4 + (i % 5) * 0.4}s`, '--r': `${(i * 53) % 360}deg`, animationDelay: `${(i % 7) * 0.18}s` },
  }));
}

export function crearPremio(slide, ctx) {
  const ids = idsDeEjercicios(ctx.leccion);
  const suma = ctx.almacen.estrellasDeLista(ids);
  const nota = calificacionUnidad(suma, ids.length);

  const estrellas = Array.from({ length: MAX_ESTRELLAS }, (_, i) =>
    h('span', { class: `premio-estrella${i < nota ? ' ganada' : ''}`, style: { animationDelay: `${0.3 + i * 0.25}s` } },
      icono(i < nota ? 'estrella' : 'estrella-vacia', 64)));

  const el = h('div', { class: 'premio' },
    h('div', { class: 'confeti-caja', 'aria-hidden': 'true' }, confeti()),
    h('h1', { class: 'premio-titulo' }, TEXTOS.premioTitulo),
    h('div', { class: 'premio-estrellas', role: 'img', 'aria-label': TEXTOS.estrellasGanadas(nota) }, estrellas),
    h('div', { class: 'medalla' }, icono('medalla', 150), h('span', { class: 'medalla-icono' }, icono(ctx.meta.icono, 56))),
    h('p', { class: 'premio-total' }, TEXTOS.estrellasGanadas(suma), ` de ${ids.length * MAX_ESTRELLAS}`));

  return {
    el,
    interactiva: false,
    activar() {
      ctx.almacen.marcarUnidadCompleta(ctx.meta.id);
      ctx.sonido.reproducir('medalla');
      ctx.avatar.temaFrases = [slide.texto];
      ctx.avatar.decir(`${slide.texto} Ganaste ${TEXTOS.estrellasGanadas(suma)}.`, { estado: 'celebrando' });
    },
    destruir() {},
  };
}
