// Portada de la lección: Pipo presenta el tema.
import { h } from '../../ui/dom.js';
import { icono } from '../../ui/iconos.js';
import { zonaPorId } from '../../../data/unidades.js';
import { TEXTOS } from '../../textos/interfaz.js';

export function crearPortada(slide, ctx) {
  const el = h('div', { class: 'portada' },
    h('p', { class: 'portada-unidad' }, (zonaPorId(ctx.meta.zona)?.etiqueta ?? TEXTOS.unidad)(ctx.meta.numero)),
    h('div', { class: 'portada-icono' }, icono(ctx.meta.icono, 96)),
    h('h1', { class: 'portada-titulo' }, slide.titulo));
  return {
    el,
    interactiva: false,
    activar() {
      ctx.avatar.temaFrases = [slide.texto];
      ctx.avatar.decir(slide.texto, { estado: slide.estado ?? 'contento' });
    },
    destruir() {},
  };
}
