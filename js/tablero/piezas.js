// Set de piezas propio: formas simples, redondeadas y amables.
// Cada pieza se distingue por su forma (no solo por el color) y se dibuja en una caja de 100x100.
// El color sale de dos variables CSS (--pf relleno, --ps borde) que define cada <use>.
import { svgDesdeTexto } from '../ui/dom.js';

const FORMAS = {
  p: `<circle cx="50" cy="28" r="13"/>
      <rect x="37" y="39" width="26" height="8" rx="4"/>
      <path d="M41 47H59C59 58 63 66 66 74H34C37 66 41 58 41 47Z"/>
      <rect x="27" y="73" width="46" height="13" rx="6.5"/>
      <circle class="brillo" cx="45" cy="24" r="3.5"/>`,
  r: `<path d="M29 16H40V25H46V16H54V25H60V16H71V37H29Z"/>
      <path d="M34 37H66L63 45V65L69 74H31L37 65V45Z"/>
      <rect x="25" y="73" width="50" height="13" rx="6.5"/>
      <path class="det" d="M40 49V62"/>`,
  b: `<circle cx="50" cy="14" r="6.5"/>
      <path d="M50 21C65 31 69 44 62 54C60 58 59 60 59 62H41C41 60 40 58 38 54C31 44 35 31 50 21Z"/>
      <rect x="35" y="61" width="30" height="9" rx="4.5"/>
      <path d="M40 70H60C61 75 64 77 68 79H32C36 77 39 75 40 70Z"/>
      <rect x="26" y="78" width="48" height="9" rx="4.5"/>
      <path class="det" d="M49 32L58 44"/>`,
  n: `<path d="M27 86C25 72 29 61 39 52C44 47 46 43 44 39C37 41 31 46 25 50C20 53 16 49 17 44C19 36 27 25 36 21L35 10L44 16C46 15 48 14 51 14L56 8L59 17C71 23 79 38 77 58C76 68 77 78 77 86Z"/>
      <path class="det" d="M60 22C68 31 70 43 68 57"/>
      <circle class="ojo" cx="41" cy="30" r="3.4"/>
      <circle class="ojo" cx="21" cy="45" r="2.2"/>`,
  q: `<path d="M23 30L34 55L38 27L46 53L50 20L54 53L62 27L66 55L77 30L72 72H28Z"/>
      <circle cx="23" cy="27" r="5.5"/><circle cx="38" cy="21" r="5.5"/><circle cx="50" cy="15" r="5.5"/>
      <circle cx="62" cy="21" r="5.5"/><circle cx="77" cy="27" r="5.5"/>
      <rect x="25" y="71" width="50" height="15" rx="7.5"/>
      <path class="det" d="M36 79H64"/>`,
  k: `<path d="M45 4H55V10H61V19H55V25H45V19H39V10H45Z"/>
      <path d="M50 26C66 26 77 36 73 50C71 57 67 61 67 66H33C33 61 29 57 27 50C23 36 34 26 50 26Z"/>
      <rect x="30" y="65" width="40" height="9" rx="4.5"/>
      <rect x="25" y="73" width="50" height="13" rx="6.5"/>
      <path class="det" d="M40 42C43 38 47 36 50 36"/>`,
};

/** Mete los 12 símbolos (6 piezas) en el documento. Se llama una sola vez al arrancar. */
export function instalarPiezas() {
  if (document.getElementById('sprite-piezas')) return;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('id', 'sprite-piezas');
  svg.setAttribute('width', '0');
  svg.setAttribute('height', '0');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.position = 'absolute';
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  for (const [tipo, markup] of Object.entries(FORMAS)) {
    const sym = document.createElementNS('http://www.w3.org/2000/svg', 'symbol');
    sym.setAttribute('id', `pz-${tipo}`);
    sym.setAttribute('viewBox', '0 0 100 100');
    sym.append(...svgDesdeTexto(`<g class="forma">${markup}</g>`));
    defs.append(sym);
  }
  svg.append(defs);
  document.body.prepend(svg);
}

/** Elemento <use> de una pieza ({c:'w', t:'r'}). */
export function usoDePieza(pieza) {
  const u = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  u.setAttribute('href', `#pz-${pieza.t}`);
  u.setAttribute('width', '100');
  u.setAttribute('height', '100');
  u.setAttribute('class', pieza.c === 'w' ? 'pz blanca' : 'pz negra');
  return u;
}

/** SVG suelto de una pieza, para iconos del mapa y menús. */
export function iconoPieza(codigo, tam = 40) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 100 100');
  svg.setAttribute('width', tam);
  svg.setAttribute('height', tam);
  svg.setAttribute('aria-hidden', 'true');
  svg.append(usoDePieza({ c: codigo[0], t: codigo[1] }));
  return svg;
}
