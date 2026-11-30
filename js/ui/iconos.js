// Iconos SVG propios (24x24, hereda `currentColor`). Nada de emojis: se ven igual en todos los equipos.
import { svgDesdeTexto } from './dom.js';
import { iconoPieza } from '../tablero/piezas.js';

const ESTRELLA = 'M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z';
const R = { fill: 'none', stroke: 'currentColor', 'stroke-width': 2.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
const trazo = (d) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
const relleno = (d) => `<path d="${d}" fill="currentColor"/>`;

const ICONOS = {
  estrella: relleno(ESTRELLA),
  'estrella-vacia': trazo(ESTRELLA),
  fuego: relleno('M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z'),
  altavoz: relleno('M4 9h4l5-4v14l-5-4H4z') + trazo('M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11'),
  silencio: relleno('M4 9h4l5-4v14l-5-4H4z') + trazo('M17 9l5 6M22 9l-5 6'),
  musica: relleno('M9 4v11.2a3 3 0 1 0 2 2.8V8l7-1.5v7.7a3 3 0 1 0 2 2.8V3z'),
  'flecha-izq': trazo('M15 4l-8 8 8 8'),
  'flecha-der': trazo('M9 4l8 8-8 8'),
  casa: relleno('M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3z'),
  menu: trazo('M4 6.5h16M4 12h16M4 17.5h16'),
  ajustes: trazo('M4 7h10M18 7h2M4 17h2M10 17h10') + `<circle cx="16" cy="7" r="2.6" ${attrs(R)}/><circle cx="8" cy="17" r="2.6" ${attrs(R)}/>`,
  pista: relleno('M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2zM9 19h6v1.5a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 20.5z'),
  ojo: trazo('M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z') + `<circle cx="12" cy="12" r="3" fill="currentColor"/>`,
  candado: relleno('M6 10V8a6 6 0 0 1 12 0v2h1v11H5V10zm3 0h6V8a3 3 0 0 0-6 0z'),
  medalla: relleno('M7 2h4l1 5-3 1zM17 2h-4l-1 5 3 1z') + `<circle cx="12" cy="15" r="6.5" fill="currentColor"/>`,
  repetir: trazo('M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7'),
  check: trazo('M4 12.5l5 5L20 6.5'),
  cerrar: trazo('M5 5l14 14M19 5L5 19'),
  tablero: `<rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" stroke-width="2"/>` +
    relleno('M3 3h9v9H3zM12 12h9v9h-9z'),
  balanza: trazo('M12 4v16M6 20h12M4 8h16') + trazo('M4 8l-2 6a3 3 0 0 0 6 0zM20 8l-2 6a3 3 0 0 0 6 0z'),
  alerta: relleno('M12 2l11 19H1z') + `<path d="M12 9v5" style="stroke:var(--fondo)" stroke-width="2.4" stroke-linecap="round"/><circle cx="12" cy="17.2" r="1.3" style="fill:var(--fondo)"/>`,
  mate: relleno('M3 8l4 4 5-7 5 7 4-4-2 11H5z'),
  tablas: trazo('M5 9h14M5 15h14') + `<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/>`,
  magia: relleno('M10 3l1.6 4.4L16 9l-4.4 1.6L10 15l-1.6-4.4L4 9l4.4-1.6zM18 13l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z'),
  cohete: relleno('M12 2c4 3 6 8 5 14l-3 2h-4l-3-2c-1-6 1-11 5-14zM6 14l-3 5 4-1zM18 14l3 5-4-1z') + `<circle cx="12" cy="10" r="2" fill="#fff"/>`,
  rayo: relleno('M13 2L4 14h6l-1 8 9-12h-6z'),
  trofeo: relleno('M7 3h10v6a5 5 0 0 1-10 0zM5 4h2v4a3 3 0 0 1-2-3zM19 4h-2v4a3 3 0 0 0 2-3zM11 14h2v3h3v3H8v-3h3z'),
  perfil: `<circle cx="12" cy="8" r="4.5" fill="currentColor"/>` + relleno('M3 21c1-5 5-7 9-7s8 2 9 7z'),
  primos: `<circle cx="8" cy="8" r="3.6" fill="currentColor"/><circle cx="17" cy="9.5" r="3" fill="currentColor"/>` + relleno('M1.5 20c.6-4.6 3.4-6.6 6.5-6.6s5.9 2 6.5 6.6zM13.5 20c.3-3 1.6-5 3.6-5.6 2.6 0 4.9 1.6 5.4 5.6z'),
  voltear: trazo('M7 4L3 8l4 4M3 8h14a4 4 0 0 1 4 4M17 20l4-4-4-4M21 16H7a4 4 0 0 1-4-4'),
  // el lomo es un hueco (evenodd), no un trazo blanco: así se ve igual sobre fondo claro u oscuro
  libro: `<path fill-rule="evenodd" fill="currentColor" d="M4 4h7a2 2 0 0 1 1 .3A2 2 0 0 1 13 4h7v15h-7a2 2 0 0 0-1 1 2 2 0 0 0-1-1H4zM11.2 5.5v12.6h1.6V5.5z"/>`,
  reloj: `<circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" stroke-width="2.4"/>` + trazo('M12 8v5l3 2M9 2h6'),
  externo: trazo('M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5'),
  deshacer: trazo('M9 6L4 11l5 5M4 11h10a6 6 0 0 1 0 12'),
  rehacer: trazo('M15 6l5 5-5 5M20 11H10a6 6 0 0 0 0 12'),
  nuevo: trazo('M12 4v16M4 12h16'),
  cargar: trazo('M12 3v12M7 10l5 5 5-5M4 20h16'),
  copiar: `<rect x="8" y="8" width="12" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="2.4"/>` + trazo('M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3'),
  pausa: relleno('M6 4h4v16H6zM14 4h4v16h-4z'),
  mano: relleno('M12 2l3 7h7l-5.5 4.5L18.5 21 12 16.8 5.5 21l2-7.5L2 9h7z'),
};

function attrs(o) {
  return Object.entries(o).map(([k, v]) => `${k}="${v}"`).join(' ');
}

/**
 * Icono SVG listo para insertar. `id` puede ser un icono de arriba o un código de pieza ('wr').
 */
export function icono(id, tam = 24) {
  if (/^[wb][pnbrqk]$/.test(id)) return iconoPieza(id, tam);
  const markup = ICONOS[id];
  if (!markup) throw new Error('Icono desconocido: ' + id);
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', tam);
  svg.setAttribute('height', tam);
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('class', 'icono');
  svg.append(...svgDesdeTexto(markup));
  return svg;
}

export const ICONOS_DISPONIBLES = Object.keys(ICONOS);
