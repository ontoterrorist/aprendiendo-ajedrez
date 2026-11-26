// Pipo: caballito de ajedrez de madera con bufanda roja. Dibujo original.
// Cada parte lleva una clase para animarla desde css/avatar.css:
//   p-todo (balanceo y saltos) · p-cabeza · p-orejas · p-ojos (blanco, pupila, parpado, feliz)
//   p-cejas · p-boca (b-sonrisa, b-abierta, b-o, b-recta, b-hm) · p-bufanda (p-cola)
//   p-pensando (puntitos) · p-animo (rayitas de ánimo) · p-brillos (celebración) · p-accesorio (gorras y capas, unidad 2+)
import { svgDesdeTexto } from '../ui/dom.js';

const ojo = (lado, x) => `
  <g class="ojo ojo-${lado}" transform="translate(${x} 80)">
    <ellipse class="blanco" rx="12.5" ry="14.5"/>
    <g class="pupila"><circle r="7.5"/><circle class="brillito" cx="2.6" cy="-3" r="2.6"/></g>
    <ellipse class="parpado" rx="13.5" ry="15.5"/>
    <path class="feliz" d="M-11 5Q0 -11 11 5"/>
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
        <g class="oreja oreja-i"><path class="madera" d="M60 62Q46 26 60 12Q80 22 90 46Z"/><path class="interior" d="M63 52Q56 32 62 22Q73 30 80 44Z"/></g>
        <g class="oreja oreja-d"><path class="madera" d="M140 62Q154 26 140 12Q120 22 110 46Z"/><path class="interior" d="M137 52Q144 32 138 22Q127 30 120 44Z"/></g>
      </g>
      <path class="melena" d="M52 74Q34 82 40 106Q44 90 54 90ZM148 74Q166 82 160 106Q156 90 146 90Z"/>
      <ellipse class="cara" cx="100" cy="84" rx="48" ry="45"/>
      <path class="veta" d="M62 50Q70 44 80 46M122 44Q132 44 140 52"/>
      <path class="melena" d="M74 50Q100 0 126 50Q112 34 100 54Q88 34 74 50Z"/>
      <ellipse class="hocico" cx="100" cy="110" rx="30" ry="21"/>
      <ellipse class="nariz" cx="90" cy="108" rx="3.4" ry="4.6"/><ellipse class="nariz" cx="110" cy="108" rx="3.4" ry="4.6"/>
      <circle class="mejilla" cx="62" cy="104" r="9"/><circle class="mejilla" cx="138" cy="104" r="9"/>
      <g class="p-ojos">${ojo('i', 78)}${ojo('d', 122)}</g>
      <g class="p-cejas"><path class="ceja ceja-i" d="M64 60Q78 52 92 60"/><path class="ceja ceja-d" d="M108 60Q122 52 136 60"/></g>
      <g class="p-boca">
        <path class="b-sonrisa" d="M86 121Q100 133 114 121"/>
        <path class="b-abierta" d="M84 119Q100 148 116 119Z"/>
        <ellipse class="b-lengua" cx="100" cy="132" rx="7" ry="4.5"/>
        <ellipse class="b-o" cx="100" cy="126" rx="6.5" ry="8.5"/>
        <path class="b-recta" d="M91 124H109"/>
        <path class="b-hm" d="M89 125Q94.5 120 100 125T111 125"/>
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
