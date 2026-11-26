// Motor de diapositivas ("mazo"): navegación con flechas, deslizando el dedo o con botones grandes,
// barra de puntos, transiciones suaves y la puerta de los ejercicios (hay que resolverlos o pedir que Pipo los muestre).
//
// Una "vista" es lo que devuelve crearVista(diapositiva):
//   { el, activar(), destruir(), interactiva, tablero?, acciones?, puedeAvanzar?(), avanzar?(), retroceder?() }
// avanzar()/retroceder() devuelven true si la vista consumió el gesto (por ejemplo, un paso de una explicación).
import { h } from '../ui/dom.js';
import { icono } from '../ui/iconos.js';
import { idsDeDiapositiva } from '../lecciones.js';
import { TEXTOS } from '../textos/interfaz.js';

const DURACION_TRANSICION = 280;
const UMBRAL_DESLIZAR = 60; // px
const esPractica = (d) => d.tipo === 'tuTurno' || d.tipo === 'desafio' || d.tipo === 'partida';

export class Mazo {
  /**
   * @param {object} o
   * @param {object[]} o.diapositivas
   * @param {(d:object)=>object} o.crearVista
   * @param {{escena:HTMLElement, puntos:HTMLElement, atras:HTMLElement, siguiente:HTMLElement, centro:HTMLElement, zona:HTMLElement}} o.ui
   * @param {Map} o.resueltos   id de ejercicio -> resultado (vive mientras dura la lección)
   * @param {{avatar:object, sonido:object, animar:boolean}} o.servicios
   * @param {()=>void} o.alTerminar    se llama al pulsar "Al mapa" en la última diapositiva
   * @param {(vista:object, diapositiva:object)=>void} [o.alRefrescar]  tras cada repintado (ajusta la barra superior)
   */
  constructor({ diapositivas, crearVista, ui, resueltos, servicios, alTerminar, alRefrescar = () => {} }) {
    Object.assign(this, { diapositivas, crearVista, ui, resueltos, servicios, alTerminar, alRefrescar });
    this.indice = -1;
    this.vista = null;
    this.capa = null;
    this.escuchas = [];
    this.#construirPuntos();
    this.#conectarEntradas();
  }

  // ---------- navegación ----------
  iniciar(i = 0) { this.ir(i, 1); }

  ir(i, dir) {
    const { escena } = this.ui;
    const { avatar, animar } = this.servicios;
    const previaVista = this.vista;
    const previaCapa = this.capa;

        avatar.quitarAcciones();
    avatar.estado('reposo');
    previaVista?.destruir();
    if (previaCapa) {
      previaCapa.classList.add(dir > 0 ? 'sale-izq' : 'sale-der');
      setTimeout(() => previaCapa.remove(), animar ? DURACION_TRANSICION : 0);
    }

    this.indice = i;
    this.vista = this.crearVista(this.diapositivas[i]);
    this.capa = h('div', { class: `diapositiva ${animar ? (dir > 0 ? 'entra-der' : 'entra-izq') : ''}`, 'data-tipo': this.diapositivas[i].tipo }, this.vista.el);
    escena.append(this.capa);
    this.#montarAcciones();
    this.vista.activar();
    this.refrescar();
  }

  siguiente() {
    const v = this.vista;
    if (!v) return;
    if (v.puedeAvanzar && !v.puedeAvanzar()) {
      this.servicios.avatar.decir(v.mensajeBloqueado ?? TEXTOS.bloqueado, { estado: 'animando' });
      return;
    }
    if (v.avanzar?.()) return this.refrescar();
    if (this.indice === this.diapositivas.length - 1) return this.alTerminar();
    this.ir(this.indice + 1, 1);
  }

  atras() {
    const v = this.vista;
    if (!v) return;
    if (v.retroceder?.()) return this.refrescar();
    if (this.indice > 0) this.ir(this.indice - 1, -1);
  }

  // ---------- barra de puntos y botones ----------
  #construirPuntos() {
    this.puntos = this.diapositivas.map((d) => h('span', { class: `punto${esPractica(d) ? ' practica' : ''}` }));
    this.ui.puntos.replaceChildren(...this.puntos);
    this.ui.puntos.setAttribute('role', 'progressbar');
    this.ui.puntos.setAttribute('aria-valuemin', '1');
    this.ui.puntos.setAttribute('aria-valuemax', String(this.diapositivas.length));
  }

  /** Un ejercicio o un desafío, resuelto del todo; una partida, con haber terminado cualquiera de sus niveles. */
  #resuelta(d) {
    const ids = idsDeDiapositiva(d);
    const hecho = (id) => this.resueltos.has(id);
    return ids.length > 0 && (d.tipo === 'partida' ? ids.some(hecho) : ids.every(hecho));
  }

  #montarAcciones() {
    const acciones = this.vista.acciones ?? [];
    this.botonesAccion = acciones.map((a) => h('button', {
      class: 'boton boton-chico boton-accion', type: 'button', 'aria-label': a.texto, onClick: () => a.onClick(),
    }, icono(a.icono, 22), h('span', { class: 'boton-texto' }, a.texto)));
    this.ui.centro.replaceChildren(...this.botonesAccion);
  }

  /** Vuelve a pintar botones y puntos según el estado actual. Las vistas lo llaman al cambiar su estado. */
  refrescar() {
    const v = this.vista;
    if (!v) return;
    const ultima = this.indice === this.diapositivas.length - 1;
    const { atras, siguiente } = this.ui;
    atras.disabled = this.indice === 0;

    const cerrado = !!v.puedeAvanzar && !v.puedeAvanzar();
    siguiente.setAttribute('aria-disabled', String(cerrado));
    siguiente.classList.toggle('listo', !!v.puedeAvanzar && !cerrado);
    siguiente.replaceChildren(
      h('span', { class: 'boton-texto' }, ultima ? TEXTOS.alMapa : TEXTOS.siguiente),
      icono(cerrado ? 'candado' : ultima ? 'casa' : 'flecha-der', 24));

    (this.vista.acciones ?? []).forEach((a, i) => {
      this.botonesAccion[i].disabled = a.habilitada ? !a.habilitada() : false;
    });

    this.puntos.forEach((p, i) => {
      const d = this.diapositivas[i];
      p.classList.toggle('actual', i === this.indice);
      p.classList.toggle('hecho', i < this.indice || (esPractica(d) && this.#resuelta(d)));
    });
    this.ui.puntos.setAttribute('aria-valuenow', String(this.indice + 1));
    this.alRefrescar(v, this.diapositivas[this.indice]);
  }

  // ---------- teclado y dedo ----------
  #conectarEntradas() {
    const { atras, siguiente, zona } = this.ui;
    const escuchar = (objetivo, tipo, fn, opciones) => {
      objetivo.addEventListener(tipo, fn, opciones);
      this.escuchas.push(() => objetivo.removeEventListener(tipo, fn, opciones));
    };

    escuchar(atras, 'click', () => this.atras());
    escuchar(siguiente, 'click', () => this.siguiente());

    escuchar(document, 'keydown', (ev) => {
      if (ev.altKey || ev.ctrlKey || ev.metaKey) return;
      if (ev.key === 'ArrowRight') { ev.preventDefault(); this.siguiente(); }
      else if (ev.key === 'ArrowLeft') { ev.preventDefault(); this.atras(); }
    });

    // Deslizar el dedo. En los ejercicios, el tablero es de las piezas: un gesto que empieza ahí no cambia de diapositiva.
    let inicio = null;
    escuchar(zona, 'pointerdown', (ev) => {
      const enTablero = ev.target.closest?.('.tablero');
      const enControl = ev.target.closest?.('button');
      inicio = enControl || (enTablero && this.vista?.interactiva) ? null : { x: ev.clientX, y: ev.clientY, t: performance.now(), id: ev.pointerId };
    });
    escuchar(zona, 'pointerup', (ev) => {
      if (!inicio || ev.pointerId !== inicio.id) return;
      const dx = ev.clientX - inicio.x;
      const dy = ev.clientY - inicio.y;
      const rapido = performance.now() - inicio.t < 800;
      inicio = null;
      if (!rapido || Math.abs(dx) < UMBRAL_DESLIZAR || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      if (dx < 0) this.siguiente(); else this.atras();
    });
    escuchar(zona, 'pointercancel', () => { inicio = null; });
  }

  destruir() {
    this.escuchas.forEach((quitar) => quitar());
    this.vista?.destruir();
    this.capa?.remove();
    this.ui.centro.replaceChildren();
    this.ui.puntos.replaceChildren();
  }
}
