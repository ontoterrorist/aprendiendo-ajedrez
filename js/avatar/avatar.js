// Pipo, el avatar: estados con animación, globo de texto y reacciones al toque. No habla en voz alta: solo escribe.
import { h, esperar } from '../ui/dom.js';
import { icono } from '../ui/iconos.js';
import { crearPipo, CENTRO_OJOS } from './pipo-svg.js';
import { vestir } from './vestuario.js';
import { elegir } from '../textos/frases.js';

// Estados que vuelven solos al reposo, y cuánto duran (ms).
const DURACION = { contento: 1600, celebrando: 3600, sorprendido: 1300, animando: 2600, atento: 0, pensando: 0, reposo: 0 };
const PRESION_LARGA = 600;
// Lectura lenta, pensada para quien todavía lee con dificultad.
const TIEMPO_BASE_LECTURA = 900;
const MS_POR_LETRA = 55;

export class Avatar {
  /** @param {{sonido: import('../audio/sonido.js').Sonido}} deps */
  constructor({ sonido }) {
    this.sonido = sonido;
    this.svg = crearPipo();
    this.texto = h('p', { class: 'globo-texto', 'aria-live': 'polite' });
    this.acciones = h('div', { class: 'globo-acciones' });
    this.globo = h('div', { class: 'globo', hidden: true }, this.texto, this.acciones);
    this.boton = h('button', { class: 'avatar-boton', type: 'button', 'aria-label': 'Pipo: tócame' }, this.svg);
    this.el = h('div', { class: 'avatar' }, this.boton, this.globo);

    this.ultimoTexto = '';
    this.accesorio = null;
    this.temaFrases = []; // lo que dice si lo tocan, relacionado con la diapositiva
    this.onAyuda = () => {}; // presión larga
    this.temporizadorEstado = null;
    this.temporizadorMirar = null;
    this.#conectar();
  }

  // ---------- estados ----------
  estado(nombre, { duracion } = {}) {
    clearTimeout(this.temporizadorEstado);
    // Quitar y volver a poner el atributo reinicia la animación aunque sea el mismo estado.
    this.svg.removeAttribute('data-estado');
    void this.svg.getBoundingClientRect();
    this.svg.setAttribute('data-estado', nombre);
    const ms = duracion ?? DURACION[nombre];
    if (ms) this.temporizadorEstado = setTimeout(() => this.estado('reposo'), ms);
  }

  get estadoActual() { return this.svg.getAttribute('data-estado'); }

  /** Pipo se pone (o se quita, con null) un accesorio. */
  ponerAccesorio(id) {
    this.accesorio = id;
    vestir(this.svg, id);
  }

  // ---------- hablar ----------
  /**
   * Muestra el texto en el globo. La promesa se cumple cuando un niño ya tuvo tiempo de leerlo:
   * así las secuencias (la demostración, por ejemplo) mantienen su ritmo.
   */
  decir(texto, { estado = null, acciones = [] } = {}) {
    this.ultimoTexto = texto;
    this.texto.textContent = texto;
    this.globo.hidden = false;
    this.globo.classList.remove('globo-aparece');
    void this.globo.offsetWidth;
    this.globo.classList.add('globo-aparece');
    this.#ponerAcciones(acciones);
    if (estado) this.estado(estado);
    return esperar(TIEMPO_BASE_LECTURA + texto.length * MS_POR_LETRA);
  }

  /** Esconde el globo (por ejemplo al empezar un ejercicio, cuando el enunciado ya está en pantalla). */
  callar({ estado = null } = {}) {
    this.ultimoTexto = '';
    this.texto.textContent = '';
    this.globo.hidden = true;
    this.#ponerAcciones([]);
    if (estado) this.estado(estado);
  }

  /** Dice una frase al azar de un banco y pone el estado con el mismo nombre. */
  decirDeBanco(banco, estado = banco) {
    return this.decir(elegir(banco), { estado });
  }

  #ponerAcciones(acciones) {
    this.acciones.replaceChildren(...acciones.map((a) =>
      h('button', {
        class: `boton boton-chico ${a.principal ? 'boton-principal' : 'boton-suave'}`, type: 'button',
        onClick: () => { this.acciones.replaceChildren(); a.onClick(); },
      }, a.icono ? icono(a.icono, 20) : null, a.texto)));
  }

  quitarAcciones() {
    this.acciones.replaceChildren();
  }

  // ---------- mirar ----------
  /** Los ojos siguen un punto de la pantalla (donde toca el niño). */
  mirarA(clientX, clientY) {
    const r = this.svg.getBoundingClientRect();
    if (!r.width) return;
    const escala = r.width / 200;
    const ojosX = r.left + CENTRO_OJOS.x * escala;
    const ojosY = r.top + CENTRO_OJOS.y * escala;
    const dx = clientX - ojosX;
    const dy = clientY - ojosY;
    const dist = Math.hypot(dx, dy) || 1;
    const fuerza = Math.min(1, dist / 140);
    this.svg.style.setProperty('--mx', ((dx / dist) * 5.5 * fuerza).toFixed(2));
    this.svg.style.setProperty('--my', ((dy / dist) * 5 * fuerza).toFixed(2));
    clearTimeout(this.temporizadorMirar);
    this.temporizadorMirar = setTimeout(() => this.mirarAlFrente(), 1800);
  }

  mirarAlFrente() {
    this.svg.style.setProperty('--mx', '0');
    this.svg.style.setProperty('--my', '0');
  }

  // ---------- toques ----------
  #conectar() {
    let temporizador = null;
    let largo = false;
    this.boton.addEventListener('pointerdown', () => {
      largo = false;
      temporizador = setTimeout(() => {
        largo = true;
        this.estado('atento');
        this.onAyuda();
      }, PRESION_LARGA);
    });
    const soltar = () => clearTimeout(temporizador);
    this.boton.addEventListener('pointerleave', soltar);
    this.boton.addEventListener('pointercancel', soltar);
    this.boton.addEventListener('pointerup', () => {
      soltar();
      if (!largo) this.reaccionar();
    });
  }

  /** Al tocar a Pipo: se ríe, salta, o dice algo del tema de la diapositiva. */
  reaccionar() {
    this.sonido.reproducir('toque');
    const azar = Math.random();
    if (azar < 0.4 && this.temaFrases.length) {
      const frase = this.temaFrases[Math.floor(Math.random() * this.temaFrases.length)];
      this.decir(frase, { estado: 'atento' });
    } else if (azar < 0.75) {
      this.decir(elegir('sorprendido'), { estado: 'sorprendido' });
    } else {
      this.decir(elegir('contento'), { estado: 'contento' });
    }
  }
}
