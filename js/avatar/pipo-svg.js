// Pipo: caballito de ajedrez de madera con bufanda roja. Dibujo original.
// Cada parte lleva una clase para animarla desde css/avatar.css:
//   p-todo (balanceo y saltos) · p-cabeza · p-orejas · p-ojos (blanco, pupila, parpado, feliz)
//   p-cejas · p-boca (b-sonrisa, b-sonrisita, b-picaro, b-abierta, b-o) · p-bufanda (p-cola)
//   p-pensando (puntitos) · p-animo (rayitas de ánimo) · p-brillos (celebración) · p-accesorio (gorras y capas, unidad 2+)
import { svgDesdeTexto } from '../ui/dom.js';

const ojo = (lado, x) => `
  <g class="ojo ojo-${lado}" transform="translate(${x} 80)">
    <ellipse class="blanco" rx="15" ry="17"/>
    <g class="pupila"><circle r="10"/><circle class="brillito" cx="3.6" cy="-4.6" r="3.8"/><circle class="brillito" cx="-3.8" cy="4.2" r="1.9"/></g>
    <ellipse class="parpado" rx="16" ry="18"/>
    <path class="feliz" d="M-13 6Q0 -13 13 6"/>
  </g>`;

const MARKUP = `
  <ellipse class="p-sombra" cx="100" cy="230" rx="60" ry="8"/>
  <g class="p-todo">
    <g class="p-cuerpo">
      <path class="madera-osc" d="M40 228Q42 202 64 192H136Q158 202 160 228Z"/>
      <path class="madera" d="M48 228Q50 207 68 199H132Q150 207 152 228Z"/>
      <path class="madera" d="M62 202Q54 150 70 116H130Q146 150 138 202Z"/>
      <path class="veta" d="M76 205Q70 160 80 126M92 205Q88 165 94 128M110 205Q112 165 108 128M126 205Q130 165 122 128M58 218Q100 224 142 218"/>
    </g>
    <g class="p-bufanda">
      <path class="roja" d="M58 154Q100 178 142 154L145 177Q100 201 55 177Z"/>
      <path class="rayas" d="M74 166L72 187M96 172L95 193M118 172L119 193M138 164L140 184"/>
      <g class="p-cola">
        <path class="roja" d="M118 176L150 182L158 222L133 218Z"/>
        <path class="rayas" d="M128 192L152 197M130 205L155 210"/>
      </g>
    </g>
    <g class="p-cabeza">
      <g class="p-orejas">
        <g class="oreja oreja-i"><path class="madera" d="M58 64Q42 26 57 8Q84 18 93 48Z"/><path class="interior" d="M62 54Q54 32 61 20Q74 28 82 44Z"/></g>
        <g class="oreja oreja-d"><path class="madera" d="M142 64Q158 26 143 8Q116 18 107 48Z"/><path class="interior" d="M138 54Q146 32 139 20Q126 28 118 44Z"/></g>
      </g>
      <path class="melena" d="M52 74Q34 82 40 106Q44 90 54 90ZM148 74Q166 82 160 106Q156 90 146 90Z"/>
      <ellipse class="cara" cx="100" cy="84" rx="48" ry="45"/>
      <path class="veta" d="M62 50Q70 44 80 46M122 44Q132 44 140 52"/>
      <path class="melena" d="M74 50Q100 0 126 50Q112 34 100 54Q88 34 74 50Z"/>
      <ellipse class="hocico" cx="100" cy="112" rx="30" ry="20"/>
      <ellipse class="nariz" cx="90" cy="110" rx="3.4" ry="4.4"/><ellipse class="nariz" cx="110" cy="110" rx="3.4" ry="4.4"/>
      <ellipse class="mejilla" cx="60" cy="103" rx="10" ry="7"/><ellipse class="mejilla" cx="140" cy="103" rx="10" ry="7"/>
      <g class="p-ojos">${ojo('i', 78)}${ojo('d', 122)}</g>
      <g class="p-cejas"><path class="ceja ceja-i" d="M65 57Q78 47 91 56"/><path class="ceja ceja-d" d="M109 56Q122 47 135 57"/></g>
      <g class="p-boca">
        <path class="b-sonrisa" d="M85 121Q100 136 115 121"/>
        <path class="b-abierta" d="M83 119Q100 150 117 119Z"/>
        <ellipse class="b-lengua" cx="100" cy="129.5" rx="8" ry="4.2"/>
        <ellipse class="b-o" cx="100" cy="127" rx="6" ry="8"/>
        <path class="b-sonrisita" d="M91 122Q100 129 109 122"/>
        <path class="b-picaro" d="M88 124Q100 131 113 120"/>
      </g>
    </g>
    <g class="p-animo"><path d="M34 46L18 38M30 66L12 66M166 46L182 38M170 66L188 66"/></g>
    <g class="p-pensando"><circle cx="150" cy="30" r="4"/><circle cx="164" cy="18" r="5.5"/><circle cx="182" cy="8" r="7.5"/></g>
    <g class="p-brillos">
      <path d="M30 40l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><path d="M172 70l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/>
      <path d="M20 130l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M178 140l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>
    </g>
    <g class="p-accesorio"></g>
  </g>`;

export function crearPipo() {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'pipo');
  svg.setAttribute('viewBox', '0 0 200 240');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'Pipo, el caballito amigo');
  svg.setAttribute('data-estado', 'reposo');
  svg.append(...svgDesdeTexto(MARKUP));
  return svg;
}

/** Posiciones de los ojos dentro del SVG (para calcular hacia dónde mira). */
export const CENTRO_OJOS = { x: 100, y: 80 };
