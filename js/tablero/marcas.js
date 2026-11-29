// Marcas, flechas y efectos del tablero. Cada marca usa una FORMA distinta además del color
// (punto, anillo, estrella, X, borde punteado...), para que no dependa solo del color.
import { s } from '../ui/dom.js';
import { colDe, filaDe } from '../reglas/casillas.js';

export const CASILLA = 100;
/** Esquina de una casilla en el SVG. `voltea`: el tablero se ve desde las negras (a1 arriba a la derecha). */
export const posicion = (sq, voltea = false) => (voltea
  ? { x: (7 - colDe(sq)) * CASILLA, y: (filaDe(sq) - 1) * CASILLA }
  : { x: colDe(sq) * CASILLA, y: (8 - filaDe(sq)) * CASILLA });

// Estrella de 5 puntas calculada (radio exterior 37, interior 16): deja margen para no tocar el borde de la casilla.
const ESTRELLA_PTS = Array.from({ length: 10 }, (_, i) => {
  const r = i % 2 === 0 ? 37 : 16;
  const a = -Math.PI / 2 + (i * Math.PI) / 5;
  return `${(50 + Math.cos(a) * r).toFixed(1)},${(53 + Math.sin(a) * r).toFixed(1)}`;
}).join(' ');

function sol() {
  const rayos = [];
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    rayos.push(s('line', { x1: 50 + Math.cos(a) * 20, y1: 50 + Math.sin(a) * 20, x2: 50 + Math.cos(a) * 29, y2: 50 + Math.sin(a) * 29 }));
  }
  return s('g', { class: 'm-icono m-sol' }, s('circle', { cx: 50, cy: 50, r: 13 }), ...rayos);
}

const luna = () =>
  s('path', { class: 'm-icono m-luna', d: 'M60 24A28 28 0 1 0 76 62A22 22 0 0 1 60 24Z' });

// Insignia con el valor de una pieza, en la esquina de la casilla (el número es la pista, no el color).
const VALORES = [1, 3, 5, 9];
const insignia = (n) => () => [
  s('circle', { class: 'm-valor', cx: 76, cy: 24, r: 21 }),
  s('text', { class: 'm-valor-n', x: 76, y: 25 }, String(n)),
];

/** Las insignias de valor se dibujan encima de las piezas; el resto, debajo. */
export const esInsignia = (tipo) => /^v\d$/.test(tipo);

const FORMAS = {
  ...Object.fromEntries(VALORES.map((n) => [`v${n}`, insignia(n)])),
  luz: () => [s('rect', { class: 'm-luz', x: 5, y: 5, width: 90, height: 90, rx: 16 })],
  sol: () => [...FORMAS.luz(), sol()],
  luna: () => [...FORMAS.luz(), luna()],
  zona: () => [s('rect', { class: 'm-zona', x: 4, y: 4, width: 92, height: 92, rx: 12 })],
  x: () => [s('path', { class: 'm-x', d: 'M26 26L74 74M74 26L26 74' })],
  pista: () => [s('circle', { class: 'm-pista', cx: 50, cy: 50, r: 43 })],
  sel: () => [s('rect', { class: 'm-sel', x: 3, y: 3, width: 94, height: 94, rx: 14 })],
  punto: () => [s('circle', { class: 'm-punto', cx: 50, cy: 50, r: 15 })],
  captura: () => [s('circle', { class: 'm-captura-halo', cx: 50, cy: 50, r: 40 }), s('circle', { class: 'm-captura', cx: 50, cy: 50, r: 40 })],
  ultima: () => [s('rect', { class: 'm-ultima', x: 0, y: 0, width: 100, height: 100 })],
  jaque: () => [s('rect', { class: 'm-jaque', x: 3, y: 3, width: 94, height: 94, rx: 14 }), s('text', { class: 'm-signo', x: 82, y: 26 }, '!')],
  objetivo: () => [s('polygon', { class: 'm-estrella', points: ESTRELLA_PTS })],
};

/** Grupo SVG de una marca en la casilla `sq`. */
export function crearMarca(sq, tipo, voltea = false) {
  const f = FORMAS[tipo];
  if (!f) throw new Error('Tipo de marca desconocido: ' + tipo);
  const { x, y } = posicion(sq, voltea);
  return s('g', { class: `marca marca-${tipo}`, transform: `translate(${x} ${y})`, 'data-sq': sq, 'data-tipo': tipo }, ...f());
}

export function crearFlecha(desde, hasta, voltea = false) {
  const a = posicion(desde, voltea);
  const b = posicion(hasta, voltea);
  const x1 = a.x + 50, y1 = a.y + 50, x2 = b.x + 50, y2 = b.y + 50;
  const largo = Math.hypot(x2 - x1, y2 - y1) || 1;
  const ux = (x2 - x1) / largo, uy = (y2 - y1) / largo;
  const cola = 12, punta = 34;
  const px = x2 - ux * 8, py = y2 - uy * 8; // la punta queda un poco antes del centro
  const bx = px - ux * punta, by = py - uy * punta;
  const nx = -uy * 22, ny = ux * 22;
  return s('g', { class: 'flecha' },
    s('line', { x1: x1 + ux * cola, y1: y1 + uy * cola, x2: bx, y2: by }),
    s('polygon', { points: `${px},${py} ${bx + nx},${by + ny} ${bx - nx},${by - ny}` }));
}

/** Efectos de partículas: explotan en una casilla y se borran solos. */
export function crearEfecto(sq, tipo, voltea = false) {
  const { x, y } = posicion(sq, voltea);
  const n = tipo === 'captura' ? 8 : 10;
  const parts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const d = tipo === 'captura' ? 60 : 78;
    parts.push(s('circle', {
      class: `particula particula-${tipo}`, cx: 50, cy: 50, r: tipo === 'captura' ? 6 : 7,
      style: { '--dx': `${Math.cos(a) * d}px`, '--dy': `${Math.sin(a) * d}px` },
    }));
  }
  const g = s('g', { class: `efecto efecto-${tipo}`, transform: `translate(${x} ${y})` },
    s('circle', { class: 'onda', cx: 50, cy: 50, r: 20 }), ...parts);
  setTimeout(() => g.remove(), 900);
  return g;
}
