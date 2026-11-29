// Cascarón de la app: barra superior, escena (mapa o diapositiva), zona de Pipo y navegación.
// Pipo vive aquí y no cambia entre pantallas, así recuerda cómo se siente.
import { h } from './dom.js';
import { icono } from './iconos.js';
import { HERRAMIENTAS, rutaDeHerramienta } from '../herramientas/registro.js';
import { TEXTOS } from '../textos/interfaz.js';
import { TEXTOS_PRIMOS } from '../textos/primos.js';

const MAPA = { id: 'mapa', nombre: 'Mapa', icono: 'casa', ruta: '#/' };
const PRIMOS = { id: 'primos', nombre: TEXTOS_PRIMOS.nav, icono: 'primos', ruta: '#/primos' };

/** La barra horizontal de arriba: el mapa, los primos de Pipo y cada herramienta, con su icono y su nombre. */
function crearBarraHerramientas() {
  const botones = new Map([MAPA, PRIMOS, ...HERRAMIENTAS].map((x) => [x.id, h('button', {
    class: 'herramienta', type: 'button', 'data-herramienta': x.id, 'aria-label': x.nombre,
    onClick: () => { location.hash = x.ruta ?? rutaDeHerramienta(x.id); },
  }, icono(x.icono, 24), h('span', { class: 'herramienta-nombre' }, x.nombre))]));
  const el = h('nav', { class: 'herramientas', 'aria-label': TEXTOS.herramientas }, ...botones.values());
  /** Marca la herramienta abierta (o el mapa); `null` no marca ninguna. */
  const marcar = (id) => botones.forEach((b, k) => (k === id ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')));
  return { el, marcar };
}

export function crearShell({ almacen, sonido, avatar, alInicio }) {
  const botonInicio = h('button', { class: 'boton-icono', type: 'button', 'aria-label': TEXTOS.inicio, onClick: alInicio }, icono('casa', 26));
  const titulo = h('h1', { class: 'barra-titulo' }, TEXTOS.titulo);
  const puntos = h('div', { class: 'puntos' });
  const botonCoord = h('button', { class: 'boton-icono', type: 'button', hidden: true }, icono('tablero', 26));
  const botonSilencio = h('button', { class: 'boton-icono', type: 'button', 'data-rol': 'silencio' });

  const barra = h('header', { class: 'barra' }, botonInicio, titulo, puntos, botonCoord, botonSilencio);
  const herramientas = crearBarraHerramientas();
  const escena = h('main', { class: 'escena' });
  const guia = h('section', { class: 'guia', 'aria-label': 'Pipo' }, avatar.el);
  const atras = h('button', { class: 'boton boton-nav', type: 'button', 'aria-label': TEXTOS.atras }, icono('flecha-izq', 26), h('span', { class: 'boton-texto' }, TEXTOS.atras));
  const centro = h('div', { class: 'nav-centro' });
  const siguiente = h('button', { class: 'boton boton-principal boton-nav', type: 'button' });
  const nav = h('nav', { class: 'nav', 'aria-label': 'Navegación' }, atras, centro, siguiente);
  const el = h('div', { class: 'app', 'data-pantalla': 'mapa' }, barra, herramientas.el, escena, guia, nav);

  function pintarSilencio() {
    const mudo = almacen.ajustes.silencio;
    botonSilencio.setAttribute('aria-pressed', String(mudo));
    botonSilencio.setAttribute('aria-label', mudo ? TEXTOS.activarSonido : TEXTOS.silenciar);
    botonSilencio.replaceChildren(icono(mudo ? 'silencio' : 'altavoz', 26));
  }
  botonSilencio.addEventListener('click', () => {
    almacen.cambiarAjuste('silencio', !almacen.ajustes.silencio);
    sonido.actualizarMusica();
    pintarSilencio();
  });
  pintarSilencio();

  /**
   * Botón de letras y números. Refleja lo que el tablero muestra de verdad (`mostrando`), no la preferencia:
   * si el ejercicio las fija (`fijas`), el botón queda apagado pero tocable, y Pipo explica por qué.
   */
  function pintarCoordenadas({ visible = false, fijas = false, mostrando = false } = {}) {
    botonCoord.hidden = !visible;
    botonCoord.setAttribute('aria-pressed', String(mostrando));
    botonCoord.setAttribute('aria-disabled', String(fijas));
    botonCoord.setAttribute('aria-label', mostrando ? TEXTOS.coordenadasOcultar : TEXTOS.coordenadasMostrar);
  }

  return {
    el, escena, puntos, atras, siguiente, centro, botonCoord, zona: el,
    pantalla(nombre, herramienta = null) {
      el.dataset.pantalla = nombre;
      delete el.dataset.diapositiva;
      herramientas.marcar(herramienta ?? (nombre === 'mapa' ? 'mapa' : null));
    },
    diapositiva(tipo) { el.dataset.diapositiva = tipo; },
    /** Cambia a quien acompaña en la zona de abajo (un primo de Pipo). Devuelve la función que vuelve a poner a Pipo. */
    ponerGuia(otro) {
      guia.replaceChildren(otro.el);
      return () => guia.replaceChildren(avatar.el);
    },
    pintarCoordenadas,
  };
}
