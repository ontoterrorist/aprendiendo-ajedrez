// Capi: caballito de ajedrez de madera con bufanda roja, en pixel art (assets/pipo/*.png, hecho con tools/arte/pipo.px.js).
// Cada sprite mide 40x48 px y se dibuja a 5x en el viewBox 200x240, que es donde viven los accesorios (accesorios.js).
// Una imagen por cara; el CSS (css/avatar.css) muestra la que toca según data-estado:
//   cara-reposo (reposo, atento) · cara-contento (contento, celebrando, animando) · cara-sorprendido · cara-pensando
// Clases para animar: p-todo (balanceo y saltos) · p-cabeza (vacío: acá se montan gorros y gafas)
//   p-pensando (puntitos) · p-animo (rayitas de ánimo) · p-brillos (celebración) · p-accesorio (capas, unidad 2+)
import { svgDesdeTexto } from '../ui/dom.js';

const CARAS = ['reposo', 'contento', 'sorprendido', 'pensando'];
const rutaDePipo = (cara) => new URL(`../../assets/pipo/${cara}.png`, import.meta.url).href;
const imagen = (ruta) => (cara) =>
  `<image class="cara cara-${cara}" href="${ruta(cara)}" x="0" y="0" width="200" height="240" preserveAspectRatio="none"/>`;

const markup = (ruta) => `
  <ellipse class="p-sombra" cx="100" cy="232" rx="68" ry="7"/>
  <g class="p-todo">
    <g class="p-cuerpo">${CARAS.map(imagen(ruta)).join('')}</g>
    <g class="p-cabeza"></g>
    <g class="p-animo"><path d="M34 46L18 38M30 66L12 66M166 46L182 38M170 66L188 66"/></g>
    <g class="p-pensando"><circle cx="150" cy="30" r="4"/><circle cx="164" cy="18" r="5.5"/><circle cx="182" cy="8" r="7.5"/></g>
    <g class="p-brillos">
      <path d="M30 40l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><path d="M172 70l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/>
      <path d="M20 130l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M178 140l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>
    </g>
    <g class="p-accesorio"></g>
  </g>`;

/** Capi, o un primo suyo: `ruta(cara)` da el PNG de cada cara y `etiqueta` lo que lee un lector de pantalla. */
export function crearPipo({ ruta = rutaDePipo, etiqueta = 'Capi, el caballito amigo' } = {}) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'pipo');
  svg.setAttribute('viewBox', '0 0 200 240');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', etiqueta);
  svg.setAttribute('data-estado', 'reposo');
  svg.append(...svgDesdeTexto(markup(ruta)));
  return svg;
}
