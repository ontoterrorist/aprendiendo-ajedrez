// Menú principal. En pantallas anchas son grupos desplegables en la barra de arriba (como ChessKid); en las angostas es un cajón
// que se abre con el botón de menú, con los grupos ya abiertos. La estructura es la misma: un grupo es un botón con `aria-expanded`
// y una lista; solo el CSS decide si flota o se apila.
import { h } from './dom.js';
import { icono } from './iconos.js';
import { GRUPOS, INICIO } from './menu-datos.js';
import { TEXTOS_MENU as M } from '../textos/menu.js';

const ANGOSTO = '(max-width: 899px)'; // el mismo corte que css/menu.css

/** @returns {{ boton: HTMLElement, el: HTMLElement, marcar: (id:string|null)=>void, cerrar: ()=>void }} */
export function crearMenu() {
  const entradas = new Map(); // id -> botón
  const grupoDe = new Map(); // id -> id del grupo
  const grupos = new Map(); // id del grupo -> { el, disparador }

  const ir = (x) => () => { cerrar(); location.hash = x.ruta; };
  const boton = (x, clases) => {
    const b = h('button', { class: clases, type: 'button', 'data-herramienta': x.id, onClick: ir(x) },
      icono(x.icono, 24), h('span', { class: 'herramienta-nombre' }, x.nombre));
    entradas.set(x.id, b);
    return b;
  };

  const inicio = boton(INICIO, 'herramienta menu-suelto');
  const elGrupos = GRUPOS.map((g) => {
    const lista = h('ul', { class: 'menu-lista', id: `menu-${g.id}` },
      g.entradas.map((x) => { grupoDe.set(x.id, g.id); return h('li', {}, boton(x, 'herramienta')); }));
    const disparador = h('button', {
      class: 'menu-disparador', type: 'button', 'aria-expanded': 'false', 'aria-controls': lista.id,
      'data-grupo': g.id, ...(g.destacado ? { 'data-destacado': 'true' } : {}),
      onClick: () => abrirGrupo(grupos.get(g.id).abierto ? null : g.id),
    }, g.nombre);
    const el = h('div', { class: 'menu-grupo', 'data-abierto': 'false' }, disparador, lista);
    grupos.set(g.id, { el, disparador, abierto: false });
    return el;
  });

  const el = h('nav', { class: 'menu', 'aria-label': M.etiqueta, id: 'menu-principal', 'data-cajon': 'false' }, inicio, ...elGrupos);
  const hamburguesa = h('button', {
    class: 'boton-icono menu-hamburguesa', type: 'button', 'aria-controls': 'menu-principal', 'aria-expanded': 'false', 'aria-label': M.abrir,
    onClick: () => (el.dataset.cajon === 'true' ? cerrar() : abrirCajon()),
  }, icono('menu', 26));

  /** Abre el grupo `id` y cierra los demás (`null` los cierra todos). */
  function abrirGrupo(id) {
    grupos.forEach((g, k) => {
      g.abierto = k === id;
      g.el.dataset.abierto = String(g.abierto);
      g.disparador.setAttribute('aria-expanded', String(g.abierto));
    });
  }

  function abrirCajon() {
    el.dataset.cajon = 'true';
    hamburguesa.setAttribute('aria-expanded', 'true');
    hamburguesa.setAttribute('aria-label', M.cerrar);
    grupos.forEach((g) => { g.abierto = true; g.el.dataset.abierto = 'true'; g.disparador.setAttribute('aria-expanded', 'true'); });
  }

  function cerrar() {
    el.dataset.cajon = 'false';
    hamburguesa.setAttribute('aria-expanded', 'false');
    hamburguesa.setAttribute('aria-label', M.abrir);
    abrirGrupo(null);
  }

  const abierto = () => el.dataset.cajon === 'true' || [...grupos.values()].some((g) => g.abierto);

  // tocar fuera, Escape o cambiar de pantalla cierran lo que esté abierto
  document.addEventListener('pointerdown', (e) => { if (abierto() && !el.contains(e.target) && !hamburguesa.contains(e.target)) cerrar(); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !abierto()) return;
    const foco = matchMedia(ANGOSTO).matches ? hamburguesa : [...grupos.values()].find((g) => g.abierto)?.disparador;
    cerrar();
    foco?.focus();
  });
  addEventListener('hashchange', cerrar);

  /** Marca la entrada abierta (y el grupo al que pertenece); `null` no marca ninguna. */
  function marcar(id) {
    entradas.forEach((b, k) => (k === id ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')));
    grupos.forEach((g, k) => { g.disparador.dataset.actual = String(grupoDe.get(id) === k); });
  }

  return { boton: hamburguesa, el, marcar, cerrar };
}
