// Premio: estrellas de la unidad, medalla y una celebración (sin imágenes: todo CSS y SVG).
// Además muestra lo nuevo que se ganó: medallas y el accesorio de la unidad, con un botón para ponérselo a Capi.
import { h } from '../../ui/dom.js';
import { icono } from '../../ui/iconos.js';
import { miniPipo } from '../../avatar/vestuario.js';
import { apilado, pipoGiratorio } from '../../ui/apilado.js';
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

/** Tarjeta del accesorio nuevo: se ve puesto en un Capi chiquito y se puede probar en el Capi grande. */
function tarjetaAccesorio(acc, ctx) {
  const boton = h('button', { class: 'boton boton-chico boton-principal', type: 'button' }, TEXTOS.ponerselo);
  boton.addEventListener('click', () => {
    ctx.avatar.ponerAccesorio(acc.id);
    ctx.almacen.ponerAccesorio(acc.id);
    ctx.sonido.reproducir('estrella');
    ctx.avatar.estado('contento');
    boton.textContent = TEXTOS.puesto;
    boton.setAttribute('aria-disabled', 'true');
  });
  return h('div', { class: 'premio-accesorio', 'data-accesorio': acc.id }, miniPipo(acc.id), h('div', { class: 'premio-accesorio-texto' }, h('b', {}, TEXTOS.nuevoAccesorio(acc.nombre)), boton));
}

const chipMedalla = (m, ctx) => h('span', { class: 'chip-medalla' }, apilado(`medalla-${m.id}`, { escala: 1, gira: ctx.animar }), h('b', {}, m.nombre));

export function crearPremio(slide, ctx) {
  const ids = idsDeEjercicios(ctx.leccion);
  const suma = ctx.almacen.estrellasDeLista(ids);
  const nota = calificacionUnidad(suma, ids.length);

  const estrellas = Array.from({ length: MAX_ESTRELLAS }, (_, i) =>
    h('span', { class: `premio-estrella${i < nota ? ' ganada' : ''}`, style: { animationDelay: `${0.3 + i * 0.25}s` } },
      icono(i < nota ? 'estrella' : 'estrella-vacia', 64)));

  const extras = h('div', { class: 'premio-extras' });
  const el = h('div', { class: 'premio' },
    h('div', { class: 'confeti-caja', 'aria-hidden': 'true' }, confeti()),
    h('h1', { class: 'premio-titulo' }, TEXTOS.premioTitulo),
    h('div', { class: 'premio-estrellas', role: 'img', 'aria-label': TEXTOS.estrellasGanadas(nota) }, estrellas),
    h('div', { class: 'premio-vitrina' },
      h('div', { class: 'medalla' }, icono('medalla', 150), h('span', { class: 'medalla-icono' }, icono(ctx.meta.icono, 56))),
      h('div', { class: 'pipo-gira' }, pipoGiratorio(ctx.animar))),
    h('p', { class: 'premio-total' }, TEXTOS.estrellasGanadas(suma), ` de ${ids.length * MAX_ESTRELLAS}`),
    extras);

  return {
    el,
    interactiva: false,
    activar() {
      // Guardar el logro y saber qué hay de nuevo (medallas, accesorio) es cosa de la pantalla que montó el mazo.
      const { medallas, accesorio } = ctx.completar();
      ctx.sonido.reproducir('medalla');
      extras.replaceChildren(
        ...(medallas.length ? [h('div', { class: 'premio-medallas' }, medallas.map((m) => chipMedalla(m, ctx)))] : []),
        ...(accesorio ? [tarjetaAccesorio(accesorio, ctx)] : []));
      el.classList.toggle('con-extras', extras.childElementCount > 0);

      const novedades = [medallas.length ? TEXTOS.medallaNueva : '', accesorio ? TEXTOS.regaloNuevo : ''].filter(Boolean);
      ctx.avatar.temaFrases = [slide.texto];
      ctx.avatar.decir(`${slide.texto} Ganaste ${TEXTOS.estrellasGanadas(suma)}. ${novedades.join(' ')}`.trim(), { estado: 'celebrando' });
    },
    destruir() {},
  };
}
