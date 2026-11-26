// Pipo, el avatar: estados con animación, globo de texto, voz, y reacciones al toque.
import { h } from '../ui/dom.js';
import { icono } from '../ui/iconos.js';
import { crearPipo, CENTRO_OJOS } from './pipo-svg.js';
import { elegir } from '../textos/frases.js';

// Estados que vuelven solos al reposo, y cuánto duran (ms).
const DURACION = { contento: 1600, celebrando: 3600, sorprendido: 1300, animando: 2600, atento: 0, pensando: 0, reposo: 0 };
const PRESION_LARGA = 600;

export class Avatar {
  /** @param {{voz: import('../audio/voz.js').Voz, sonido: import('../audio/sonido.js').Sonido}} deps */
  constructor({ voz, sonido }) {
    this.voz = voz;
    this.sonido = sonido;
    this.svg = crearPipo();
    this.texto = h('p', { class: 'globo-texto', 'aria-live': 'polite' });
    this.acciones = h('div', { class: 'globo-acciones' });
    // El altavoz es una insignia sobre Pipo: así el texto del globo aprovecha todo el ancho.
    this.botonVoz = h('button', { class: 'boton-icono boton-chico avatar-voz', type: 'button', hidden: true, 'aria-label': 'Escuchar otra vez', onClick: () => this.repetir() }, icono('altavoz', 22));
    this.globo = h('div', { class: 'globo', hidden: true }, this.texto, this.acciones);
    this.boton = h('button', { class: 'avatar-boton', type: 'button', 'aria-label': 'Pipo: tócame' }, this.svg);
    // El altavoz va atado a la caja de Pipo (no al avatar entero): así queda en su esquina tanto con el globo al lado como debajo.
    this.el = h('div', { class: 'avatar' }, h('div', { class: 'avatar-pipo' }, this.boton, this.botonVoz), this.globo);

    this.ultimoTexto = '';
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

  // ---------- hablar ----------
  /**
   * Muestra el texto en el globo y lo dice en voz alta (si hay voz).
   * La promesa termina cuando acaba de hablar (o de "leerse").
   */
  decir(texto, { estado = null, acciones = [] } = {}) {
    this.ultimoTexto = texto;
    this.texto.textContent = texto;
    this.globo.hidden = false;
    this.botonVoz.hidden = false;
    this.globo.classList.remove('globo-aparece');
    void this.globo.offsetWidth;
    this.globo.classList.add('globo-aparece');
    this.#ponerAcciones(acciones);
    if (estado) this.estado(estado);
    return this.voz.hablar(texto);
  }

  /** Dice una frase al azar de un banco y pone el estado con el mismo nombre. */
  decirDeBanco(banco, estado = banco) {
    return this.decir(elegir(banco), { estado });
  }

  repetir() {
    if (this.ultimoTexto) this.voz.hablar(this.ultimoTexto);
  }

  silenciar() {
    this.voz.callar();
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
