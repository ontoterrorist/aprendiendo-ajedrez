// Cascarón de la app: barra superior, escena (mapa o diapositiva), zona de Capi y navegación.
// Capi vive aquí y no cambia entre pantallas, así recuerda cómo se siente.
import { h } from './dom.js';
import { icono } from './iconos.js';
import { crearMenu } from './menu.js';
import { TEXTOS } from '../textos/interfaz.js';

export function crearShell({ almacen, sonido, avatar, alInicio }) {
  const botonInicio = h('button', { class: 'boton-icono', type: 'button', 'aria-label': TEXTOS.inicio, onClick: alInicio }, icono('casa', 26));
  const titulo = h('h1', { class: 'barra-titulo' }, TEXTOS.titulo);
  const puntos = h('div', { class: 'puntos' });
  const botonCoord = h('button', { class: 'boton-icono', type: 'button', hidden: true }, icono('tablero', 26));
  const botonSilencio = h('button', { class: 'boton-icono', type: 'button', 'data-rol': 'silencio' });

  // una sola barra verde, como ChessKid: el menú (con su botón en pantallas angostas), el título, y a la derecha los puntos de la lección y los botones
  const menu = crearMenu();
  const barra = h('header', { class: 'barra' }, menu.boton, botonInicio, titulo, menu.el, puntos, botonCoord, botonSilencio);
  const escena = h('main', { class: 'escena' });
  const guia = h('section', { class: 'guia', 'aria-label': 'Capi' }, avatar.el);
  const atras = h('button', { class: 'boton boton-nav', type: 'button', 'aria-label': TEXTOS.atras }, icono('flecha-izq', 26), h('span', { class: 'boton-texto' }, TEXTOS.atras));
  const centro = h('div', { class: 'nav-centro' });
  const siguiente = h('button', { class: 'boton boton-principal boton-nav', type: 'button' });
  const nav = h('nav', { class: 'nav', 'aria-label': 'Navegación' }, atras, centro, siguiente);
  const el = h('div', { class: 'app', 'data-pantalla': 'mapa' }, barra, escena, guia, nav);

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
   * si el ejercicio las fija (`fijas`), el botón queda apagado pero tocable, y Capi explica por qué.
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
      menu.marcar(herramienta ?? (nombre === 'mapa' ? 'mapa' : null));
    },
    diapositiva(tipo) { el.dataset.diapositiva = tipo; },
    /** Cambia a quien acompaña en la zona de abajo (un primo de Capi). Devuelve la función que vuelve a poner a Capi. */
    ponerGuia(otro) {
      guia.replaceChildren(otro.el);
      return () => guia.replaceChildren(avatar.el);
    },
    pintarCoordenadas,
  };
}
