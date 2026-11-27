// Accesorios de Pipo (15). Estilo plano: relleno cálido + contorno oscuro de 3 px, como Pipo.
// Coordenadas = viewBox de Pipo (0 0 200 240). Cada accesorio es un trozo de SVG en texto:
//   detras  -> va DETRÁS del cuerpo (capa, trono, mochila...)
//   delante -> va encima de todo (escudo, botas, espada...)
//   cabeza  -> piezas de la cabeza (gorros, gafas, antifaz). Se entregan dentro de `delante`,
//              en un subgrupo `.acc-cabeza`, para que quien quiera pueda moverlo dentro de `.p-cabeza`
//              y así acompañe los giros de la cabeza (estados "pensando" y "animando").
import { s, svgDesdeTexto } from '../ui/dom.js';

const ORO = '#ffc83d';
const ORO_OSC = '#b86f00';
const MADERA = '#e3ad72';
const CONTORNO = '#5e3a18';

/** Atributos de relleno y contorno (mismo estilo y grosor que Pipo). */
const t = (relleno, contorno = CONTORNO, ancho = 3) =>
  `fill="${relleno}" stroke="${contorno}" stroke-width="${ancho}" stroke-linejoin="round" stroke-linecap="round"`;
/** Trazo sin relleno (costuras, brillos). */
const linea = (d, color, ancho = 2.5) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${ancho}" stroke-linecap="round" stroke-linejoin="round"/>`;
const forma = (d, relleno, contorno, ancho) => `<path d="${d}" ${t(relleno, contorno, ancho)}/>`;
const circulo = (cx, cy, r, relleno, contorno, ancho) => `<circle cx="${cx}" cy="${cy}" r="${r}" ${t(relleno, contorno, ancho)}/>`;
/** Cinta gruesa con contorno: dos trazos superpuestos. */
const cinta = (d, ancho, relleno, contorno) =>
  `<path d="${d}" fill="none" stroke="${contorno}" stroke-width="${ancho + 5}" stroke-linecap="round"/>` +
  `<path d="${d}" fill="none" stroke="${relleno}" stroke-width="${ancho}" stroke-linecap="round"/>`;

/** Estrella de cinco puntas. */
function estrella(cx, cy, r, relleno = ORO, contorno = ORO_OSC, ancho = 2.5) {
  const puntos = Array.from({ length: 10 }, (_, i) => {
    const radio = i % 2 ? r * 0.45 : r;
    const ang = -Math.PI / 2 + (i * Math.PI) / 5;
    return `${(cx + radio * Math.cos(ang)).toFixed(1)} ${(cy + radio * Math.sin(ang)).toFixed(1)}`;
  });
  return forma(`M${puntos.join('L')}Z`, relleno, contorno, ancho);
}

/** Chispita de cuatro puntas. */
const chispa = (x, y) => `<path d="M${x} ${y - 6}l1.8 4.2 4.2 1.8-4.2 1.8-1.8 4.2-1.8-4.2-4.2-1.8 4.2-1.8z" fill="${ORO}" stroke="${ORO_OSC}" stroke-width="1.5" stroke-linejoin="round"/>`;

// ---------- cabeza ----------
const gorra = () => `
  ${forma('M62 44Q58 12 100 10Q142 12 138 44Z', '#6fa84a', '#3e6b26')}
  ${linea('M100 12V42M80 14Q76 28 72 42M120 14Q124 28 128 42', '#4d8434')}
  ${forma('M60 36Q100 46 140 36L138 44Q100 54 62 44Z', '#c9a24f', '#7a5a1c')}
  ${forma('M56 46Q100 62 144 46Q140 40 134 41Q100 51 66 41Q60 40 56 46Z', '#a9843a', '#5f4412')}
  ${circulo(100, 11, 4, '#c9a24f', '#3e6b26')}
  ${estrella(100, 30, 6)}`;

const sombrero = () => `
  <ellipse cx="100" cy="43" rx="46" ry="8" ${t('#3f3270', '#1f1840')}/>
  ${forma('M74 43L77 9Q100 1 123 9L126 43Q100 50 74 43Z', '#4a3b85', '#1f1840')}
  <ellipse cx="100" cy="9" rx="23" ry="5" ${t('#5d4ca0', '#1f1840')}/>
  ${forma('M74.6 34Q100 41 125.4 34L126 43Q100 50 74 43Z', '#d7263d', '#8f1426')}
  ${forma('M93 36H107V45H93Z', ORO, ORO_OSC, 2)}`;

const corona = () => `
  ${forma('M64 46L58 18L80 33L100 12L120 33L142 18L136 46Q100 54 64 46Z', ORO, ORO_OSC)}
  ${circulo(58, 18, 4.5, '#d7263d', '#8f1426', 2.5)}${circulo(100, 12, 4.5, '#4a7bd8', '#2f5fc4', 2.5)}${circulo(142, 18, 4.5, '#d7263d', '#8f1426', 2.5)}
  ${circulo(80, 42, 3.6, '#2fb386', '#1d8a64', 2)}${circulo(100, 45, 3.6, '#d7263d', '#8f1426', 2)}${circulo(120, 42, 3.6, '#2fb386', '#1d8a64', 2)}
  ${linea('M70 38Q100 46 130 38', '#fff3b8', 2)}`;

const casco = () => `
  ${forma('M98 16Q94 3 116 3Q146 5 153 36Q136 14 108 24Z', '#d7263d', '#8f1426')}
  ${linea('M114 7Q136 10 145 28', '#ff8c9b', 2.5)}
  ${forma('M58 48Q50 10 100 10Q150 10 142 48Z', '#b9c4d6', '#56627e')}
  ${linea('M100 12V40M70 20Q62 32 64 44', '#8996b0')}
  ${forma('M56 40Q100 52 144 40L143 48Q100 60 57 48Z', '#8996b0', '#56627e')}
  ${forma('M91 8H109V17H91Z', ORO, ORO_OSC, 2.5)}`;

// Los ojos de Pipo miden 15 x 17 y están en (78, 80) y (122, 80): los accesorios de la cara los dejan ver enteros.
const gafas = () => `
  <circle cx="78" cy="80" r="19.5" fill="#bfe6ff" fill-opacity="0.18" stroke="#e8573a" stroke-width="3.5"/>
  <circle cx="122" cy="80" r="19.5" fill="#bfe6ff" fill-opacity="0.18" stroke="#e8573a" stroke-width="3.5"/>
  ${linea('M97.5 78Q100 73 102.5 78M58.5 76L48 72M141.5 76L152 72', '#e8573a', 3.5)}
  ${linea('M66 68L71 63M110 68L115 63', '#fff', 2.5)}`;

/** Antifaz de héroe: turquesa y delgado, con huecos grandes para que Pipo se vea siempre alegre (nada de bandido). */
const antifaz = () => `
  <path fill-rule="evenodd" ${t('#35c9b5', '#14806f')} d="M47 70Q55 57 78 58Q100 63 122 58Q145 57 153 70Q157 93 143 104Q122 107 112 99Q100 95 88 99Q78 107 57 104Q43 93 47 70Z
    M58 80a20 21 0 1 0 40 0a20 21 0 1 0-40 0Z M102 80a20 21 0 1 0 40 0a20 21 0 1 0-40 0Z"/>
  ${estrella(100, 80, 6.5, '#fff', '#14806f', 1.5)}
  ${linea('M52 70Q56 63 66 62M148 70Q144 63 134 62', '#a6f3e6', 2.5)}`;

// ---------- detrás del cuerpo ----------
const capa = () => `
  ${forma('M68 136Q30 176 14 228Q40 240 70 234Q100 240 130 234Q160 240 186 228Q170 176 132 136Z', '#7a4bc4', '#44267f')}
  ${linea('M40 220Q60 230 78 226M160 220Q140 230 122 226', '#a07be0', 2.5)}
  ${estrella(44, 188, 6)}${estrella(26, 214, 6.5)}${estrella(158, 192, 5)}${estrella(174, 216, 6.5)}
  ${chispa(36, 164)}${chispa(166, 168)}`;

const mochila = () => `
  ${forma('M32 160Q24 160 24 170V204Q24 214 34 214H52V160Z', '#f09a52', '#a14a14')}
  ${forma('M168 160Q176 160 176 170V204Q176 214 166 214H148V160Z', '#f09a52', '#a14a14')}
  ${forma('M38 154Q36 118 100 116Q164 118 162 154V208Q162 218 152 218H48Q38 218 38 208Z', '#e8833a', '#a14a14')}
  ${forma('M38 146Q100 124 162 146L162 160Q100 140 38 160Z', '#a8602a', '#6b3510')}
  ${forma('M91 150H109V162H91Z', ORO, ORO_OSC, 2.5)}`;

const trono = () => `
  ${forma('M32 232V56Q32 40 50 38Q80 36 100 12Q120 36 150 38Q168 40 168 56V232Z', ORO, ORO_OSC)}
  ${forma('M45 232V60Q45 51 55 50Q82 48 100 29Q118 48 145 50Q155 51 155 60V232Z', '#c72b44', '#8f1426')}
  ${circulo(100, 9, 5, '#d7263d', '#8f1426', 2.5)}${circulo(38, 40, 5, '#4a7bd8', '#2f5fc4', 2.5)}${circulo(162, 40, 5, '#4a7bd8', '#2f5fc4', 2.5)}
  ${forma('M18 220V164Q18 150 31 150Q44 150 44 164V220Z', ORO, ORO_OSC)}
  ${forma('M156 220V164Q156 150 169 150Q182 150 182 164V220Z', ORO, ORO_OSC)}
  ${forma('M18 164Q18 150 31 150Q44 150 44 164Z', '#c72b44', '#8f1426')}
  ${forma('M156 164Q156 150 169 150Q182 150 182 164Z', '#c72b44', '#8f1426')}
  <rect x="10" y="218" width="180" height="20" rx="7" ${t(ORO, ORO_OSC)}/>
  ${linea('M24 228H176', '#fff3b8', 2.5)}`;

// ---------- delante ----------
const escudo = () => `
  ${forma('M12 152H60V180Q60 205 36 218Q12 205 12 180Z', '#4a7bd8', '#2a4aa0')}
  ${linea('M19 158H53V180Q53 199 36 210Q19 199 19 180Z', ORO, 2.5)}
  ${forma('M28 198V170H32V175H34V170H38V175H40V170H44V198Z', '#fff', '#2a4aa0', 2.5)}
  ${forma('M33 198V190Q36 185 39 190V198Z', '#4a7bd8', '#2a4aa0', 2)}`;

/** Una bota con su alita; la derecha es la izquierda espejada. */
const botaIzq = `
  ${forma('M54 212Q36 214 22 204Q32 203 38 202Q26 196 24 186Q36 190 42 194Q34 184 36 174Q48 182 52 198Z', '#fff', '#7f8db0')}
  ${forma('M52 202H78V224Q78 232 70 232H44Q36 232 38 224Q40 216 52 216Z', '#c4622d', '#7a3412')}
  ${forma('M50 200H80V209H50Z', ORO, ORO_OSC, 2.5)}
  ${linea('M42 227H76', '#7a3412', 2.5)}`;
const botas = () => `${botaIzq}<g transform="translate(200 0) scale(-1 1)">${botaIzq}</g>`;

const antorcha = () => `
  <style>
    @keyframes acc-llama { 0%, 100% { transform: scale(1, 1) rotate(0deg); } 30% { transform: scale(0.93, 1.07) rotate(-3deg); } 65% { transform: scale(1.05, 0.95) rotate(2.5deg); } }
    .accesorio-antorcha .llama { transform-box: view-box; transform-origin: 179px 130px; animation: acc-llama 1.1s ease-in-out infinite; }
  </style>
  ${forma('M172 150H186L184 228Q179 234 174 228Z', '#c58a4a', '#7a4a1e')}
  ${forma('M165 128H193L187 153H171Z', '#7b7f98', '#3a3d52')}
  <g class="llama">
    ${forma('M179 130Q164 124 166 108Q168 98 174 90Q174 100 180 102Q184 90 180 76Q196 92 193 112Q192 126 179 130Z', '#ff7a3d', '#d95a1f')}
    <path d="M179 128Q171 124 173 114Q175 108 179 102Q184 110 186 116Q187 126 179 128Z" fill="${ORO}"/>
  </g>`;

const espada = () => `
  ${forma('M180 78L187 90V188H173V90Z', '#f2d09a', '#8a5a2b')}
  ${linea('M180 90V182', '#d6a468', 2.5)}
  ${forma('M160 188H200Q200 196 196 197H164Q160 196 160 188Z', '#c0432f', '#7a2316')}
  ${forma('M175 197H185V216H175Z', '#8a5a2b', CONTORNO)}
  ${circulo(180, 220, 5.5, ORO, ORO_OSC, 2.5)}`;

const banderin = () => `
  ${forma('M172 50L199 74L172 100Z', '#2fb386', '#1d8a64')}
  ${estrella(182, 75, 6.5, '#fff', '#1d8a64', 1.5)}
  <rect x="165" y="46" width="7" height="190" rx="3.5" ${t(MADERA, '#8a5a2b', 2.5)}/>
  ${circulo(168.5, 44, 5.5, ORO, ORO_OSC, 2.5)}`;

const varita = () => `
  ${cinta('M171 224L182 122', 5, '#6a55b5', '#2b2250')}
  ${linea('M170 214L176 215M171 204L177 205', '#fff', 2.5)}
  ${estrella(184, 102, 15)}
  ${chispa(166, 90)}${chispa(197, 134)}`;

/** Definiciones: id -> { detras, delante, cabeza } (cada parte es una función que da el SVG en texto). */
/** Los gorros se apoyan un poco más arriba para dejar ver las cejas: Pipo siempre muestra su expresión. */
const sobreLasCejas = (dibujo) => () => `<g transform="translate(0 -7)">${dibujo()}</g>`;

const DEFINICIONES = {
  gorra: { cabeza: sobreLasCejas(gorra) },
  sombrero: { cabeza: sobreLasCejas(sombrero) },
  capa: { detras: capa },
  corona: { cabeza: sobreLasCejas(corona) },
  escudo: { delante: escudo },
  casco: { cabeza: sobreLasCejas(casco) },
  botas: { delante: botas },
  gafas: { cabeza: gafas },
  antorcha: { delante: antorcha },
  espada: { delante: espada },
  banderin: { delante: banderin },
  varita: { delante: varita },
  mochila: {
    detras: mochila,
    // Correas por delante, que cruzan el pecho.
    delante: () => `${cinta('M72 136Q66 170 74 202', 9, '#a8602a', '#6b3510')}${cinta('M128 136Q134 170 126 202', 9, '#a8602a', '#6b3510')}`,
  },
  antifaz: { cabeza: antifaz },
  trono: { detras: trono },
};

export const ACCESORIO_IDS = Object.keys(DEFINICIONES);

/** Grupo SVG con clase, sin eventos de puntero, relleno con el dibujo dado. */
function grupo(id, subclase, marcado) {
  const g = s('g', { class: `accesorio accesorio-${id}${subclase ? ' ' + subclase : ''}`, 'pointer-events': 'none' });
  if (marcado) g.append(...svgDesdeTexto(marcado));
  return g;
}

/** Devuelve { detras, delante } (grupos SVG, posiblemente vacíos) o null si el id no existe. */
export function crearAccesorio(id) {
  const def = Object.hasOwn(DEFINICIONES, id) ? DEFINICIONES[id] : null;
  if (!def) return null;
  const detras = grupo(id, '', def.detras?.());
  const delante = grupo(id, '', def.delante?.());
  if (def.cabeza) delante.append(grupo(id, 'acc-cabeza', def.cabeza()));
  return { detras, delante };
}
