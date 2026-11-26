// Mini-ayudante para crear elementos sin framework.
const SVG_NS = 'http://www.w3.org/2000/svg';

/** Las variables CSS (--c) no se pueden asignar con style.x = ...: hay que usar setProperty. */
function aplicarEstilo(el, estilo) {
  for (const [propiedad, valor] of Object.entries(estilo)) {
    if (propiedad.startsWith('--')) el.style.setProperty(propiedad, valor);
    else el.style[propiedad] = valor;
  }
}

function aplicar(el, attrs) {
  for (const [k, v] of Object.entries(attrs ?? {})) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') el.setAttribute('class', v);
    else if (k === 'style' && typeof v === 'object') aplicarEstilo(el, v);
    else if (k === 'dataset') Object.assign(el.dataset, v);
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
}

function agregar(el, hijos) {
  for (const h of hijos.flat(Infinity)) {
    if (h === null || h === undefined || h === false) continue;
    el.append(h instanceof Node ? h : document.createTextNode(String(h)));
  }
  return el;
}

/** h('button', { class: 'boton', onClick: fn }, 'Texto') */
export function h(tag, attrs, ...hijos) {
  const el = document.createElement(tag);
  aplicar(el, attrs);
  return agregar(el, hijos);
}

/** Igual que h pero para elementos SVG. */
export function s(tag, attrs, ...hijos) {
  const el = document.createElementNS(SVG_NS, tag);
  aplicar(el, attrs);
  return agregar(el, hijos);
}

export const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

export function svgDesdeTexto(markup) {
  const t = document.createElementNS(SVG_NS, 'svg');
  t.innerHTML = markup;
  return [...t.childNodes];
}
