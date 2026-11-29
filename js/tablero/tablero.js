// Tablero propio en SVG. Solo dibuja y avisa de lo que toca el niño: no sabe de reglas.
// Quien lo usa (la sesión de ejercicio o la explicación) decide qué es legal.
import { h, s, esperar } from '../ui/dom.js';
import { COLUMNAS, TODAS, esOscura } from '../reglas/casillas.js';
import { CASILLA, posicion, crearMarca, crearFlecha, crearEfecto, esInsignia } from './marcas.js';
import { usoDePieza } from './piezas.js';
import { conectarInteraccion } from './interaccion.js';

const DURACION_MOVIMIENTO = 340;
const MARGEN = 48; // espacio para las coordenadas

export class Tablero {
  /**
   * @param {{coordenadas?: boolean, animar?: boolean}} opciones
   */
  constructor({ coordenadas = true, animar = true, voltea = false } = {}) {
    this.animar = animar;
    this.voltea = voltea; // true: se ve desde las negras
    this.piezas = new Map(); // casilla → <g class="pieza">
    this.datos = new Map(); // casilla → {c,t}
    this.estrellasEn = new Map(); // casilla → marca
    this.seleccion = null;
    this.habilitado = true;
    this.modoToque = false;
    // Ganchos que rellena quien lo usa:
    this.puedeSeleccionar = () => false;
    this.onSeleccion = () => {};
    this.onIntento = () => false; // devuelve true si acepta la jugada y ya la aplica
    this.onToque = () => {};
    this.onMirar = () => {};

    this.capaFondo = s('g', { class: 'capa-fondo' });
    this.capaMarcas = s('g', { class: 'capa-marcas' });
    this.capaFlechas = s('g', { class: 'capa-flechas' });
    this.capaPiezas = s('g', { class: 'capa-piezas' });
    this.capaEfectos = s('g', { class: 'capa-efectos' });
    this.capaCoords = s('g', { class: 'capa-coords', 'aria-hidden': 'true' });
    this.svg = s('svg', { class: 'tablero-svg', role: 'img', 'aria-label': 'Tablero de ajedrez', preserveAspectRatio: 'xMidYMid meet' },
      this.capaFondo, this.capaMarcas, this.capaFlechas, this.capaPiezas, this.capaEfectos, this.capaCoords);
    this.el = h('div', { class: 'tablero' }, this.svg);

    this.#dibujarFondo();
    this.#dibujarCoordenadas();
    this.coordenadas(coordenadas);
    conectarInteraccion(this);
  }

  // ---------- dibujo base ----------
  /** Esquina (x, y) de una casilla según la orientación del tablero. */
  #pos(sq) { return posicion(sq, this.voltea); }

  #dibujarFondo() {
    this.capaFondo.replaceChildren();
    for (const sq of TODAS) {
      const { x, y } = this.#pos(sq);
      this.capaFondo.append(s('rect', { class: esOscura(sq) ? 'casilla oscura' : 'casilla clara', x, y, width: CASILLA, height: CASILLA, 'data-sq': sq }));
    }
    this.capaFondo.append(
      s('rect', { class: 'marco', x: 0, y: 0, width: 800, height: 800, rx: 18 }),
      s('rect', { class: 'marco-brillo', x: -4, y: -4, width: 808, height: 808, rx: 22 }),
    );
  }

  #dibujarCoordenadas() {
    this.capaCoords.replaceChildren();
    COLUMNAS.split('').forEach((letra) =>
      this.capaCoords.append(s('text', { class: 'coord', x: this.#pos(letra + '1').x + 50, y: 800 + 34, 'text-anchor': 'middle' }, letra)));
    for (let f = 1; f <= 8; f++) {
      this.capaCoords.append(s('text', { class: 'coord', x: -24, y: this.#pos('a' + f).y + 50, 'text-anchor': 'middle', 'dominant-baseline': 'central' }, String(f)));
    }
  }

  /** Gira el tablero (true = visto desde las negras). Conserva las piezas; borra marcas y flechas. */
  orientar(voltea) {
    if (voltea === this.voltea) return;
    const guardadas = new Map(this.datos);
    this.voltea = voltea;
    this.#dibujarFondo();
    this.#dibujarCoordenadas();
    this.quitarFlechas();
    this.quitarMarcas();
    this.poner(guardadas);
  }

  coordenadas(visible) {
    this.verCoordenadas = visible;
    this.capaCoords.style.display = visible ? '' : 'none';
    this.svg.setAttribute('viewBox', visible ? `${-MARGEN} 0 ${800 + MARGEN} ${800 + MARGEN}` : '0 0 800 800');
  }

  // ---------- piezas ----------
  #crearPieza(sq, pieza) {
    const { x, y } = this.#pos(sq);
    const g = s('g', { class: 'pieza', 'data-sq': sq }, usoDePieza(pieza));
    g.style.transform = `translate(${x}px, ${y}px)`;
    this.capaPiezas.append(g);
    this.piezas.set(sq, g);
    this.datos.set(sq, pieza);
    return g;
  }

  /** Coloca todas las piezas de golpe (sin animar). `mapa`: Map casilla → {c,t}. */
  poner(mapa) {
    this.capaPiezas.replaceChildren();
    this.piezas.clear();
    this.datos.clear();
    for (const [sq, p] of mapa) this.#crearPieza(sq, p);
  }

  /** Anima un movimiento. `desc` es la descripción que da la posición (from, to, capturadaEn, promotion, enroque). */
  async aplicar(desc) {
    const g = this.piezas.get(desc.from);
    if (!g) return;
    const dur = this.animar ? DURACION_MOVIMIENTO : 0;
    const comida = desc.capturadaEn ? this.piezas.get(desc.capturadaEn) : null;
    this.quitarMarcas('ultima');
    this.quitarMarcas('sel');
    this.quitarMarcas('punto');
    this.quitarMarcas('captura');

    this.piezas.delete(desc.from);
    const pieza = this.datos.get(desc.from);
    this.datos.delete(desc.from);
    this.capaPiezas.append(g); // por encima de las demás
    const { x, y } = this.#pos(desc.to);
    g.style.transform = `translate(${x}px, ${y}px)`;
    g.dataset.sq = desc.to;
    this.piezas.set(desc.to, g);
    this.datos.set(desc.to, desc.promotion ? { c: pieza.c, t: desc.promotion } : pieza);

    if (desc.enroque) this.#moverTorreEnroque(desc.enroque);
    await esperar(dur);

    if (comida && comida !== g) {
      if (desc.capturadaEn !== desc.to) { // al paso: la peón comida no estaba en la casilla de llegada
        this.piezas.delete(desc.capturadaEn);
        this.datos.delete(desc.capturadaEn);
      }
      comida.classList.add('comida');
      this.capaEfectos.append(crearEfecto(desc.capturadaEn, 'captura', this.voltea));
      setTimeout(() => comida.remove(), this.animar ? 320 : 0);
    }
    if (desc.promotion) {
      g.replaceChildren(usoDePieza(this.datos.get(desc.to)));
      this.capaEfectos.append(crearEfecto(desc.to, 'corona', this.voltea));
    }
    const recogida = this.estrellasEn.has(desc.to);
    if (recogida) this.quitarEstrella(desc.to);
    this.marcar(desc.from, 'ultima');
    this.marcar(desc.to, 'ultima');
    return { recogida };
  }

  #moverTorreEnroque({ from, to }) {
    const t = this.piezas.get(from);
    if (!t) return;
    const { x, y } = this.#pos(to);
    t.style.transform = `translate(${x}px, ${y}px)`;
    this.piezas.delete(from);
    this.piezas.set(to, t);
    this.datos.set(to, this.datos.get(from));
    this.datos.delete(from);
  }

  /** La pieza que se soltó mal vuelve a su casilla. */
  devolver(sq) {
    const g = this.piezas.get(sq);
    if (!g) return;
    const { x, y } = this.#pos(sq);
    g.classList.remove('arrastrando');
    g.style.transform = `translate(${x}px, ${y}px)`;
  }

  /** Sacudidita suave de una pieza ("probemos de nuevo"), sin ruido feo. */
  sacudir(sq) {
    const g = this.piezas.get(sq);
    if (!g || !this.animar) return;
    g.classList.remove('sacude');
    void g.getBoundingClientRect();
    g.classList.add('sacude');
  }

  // ---------- marcas ----------
  marcar(squares, tipo) {
    const capa = esInsignia(tipo) ? this.capaEfectos : this.capaMarcas;
    for (const sq of [].concat(squares)) capa.append(crearMarca(sq, tipo, this.voltea));
  }

  quitarMarcas(tipo) {
    // Sin tipo: borra todas las marcas menos las estrellas-meta de los ejercicios (data-meta).
    const sel = tipo ? `.marca-${tipo}` : '.marca:not([data-meta])';
    for (const capa of [this.capaMarcas, this.capaEfectos]) capa.querySelectorAll(sel).forEach((m) => m.remove());
  }

  flecha(desde, hasta) {
    this.capaFlechas.append(crearFlecha(desde, hasta, this.voltea));
  }

  quitarFlechas() {
    this.capaFlechas.replaceChildren();
  }

  /** Estrellas coleccionables (o la estrella de destino). */
  estrellas(lista) {
    for (const sq of this.estrellasEn.keys()) this.quitarEstrella(sq, false);
    for (const sq of lista) {
      const m = crearMarca(sq, 'objetivo', this.voltea);
      m.dataset.meta = '1';
      this.capaMarcas.append(m);
      this.estrellasEn.set(sq, m);
    }
  }

  quitarEstrella(sq, conEfecto = true) {
    this.estrellasEn.get(sq)?.remove();
    this.estrellasEn.delete(sq);
    if (conEfecto) this.capaEfectos.append(crearEfecto(sq, 'estrella', this.voltea));
  }

  efecto(sq, tipo) {
    this.capaEfectos.append(crearEfecto(sq, tipo, this.voltea));
  }

  /** Quita marcas, flechas y selección (no las estrellas ni las piezas). */
  limpiar() {
    this.quitarMarcas();
    this.quitarFlechas();
    this.seleccion = null;
  }

  // ---------- selección ----------
  seleccionar(sq, destinos = []) {
    this.quitarMarcas('sel');
    this.quitarMarcas('punto');
    this.quitarMarcas('captura');
    this.seleccion = sq;
    if (!sq) return;
    this.marcar(sq, 'sel');
    for (const d of destinos) this.marcar(d.to, d.captured ? 'captura' : 'punto');
  }

  /** Posición de pantalla del centro de una casilla (para que Pipo mire hacia allí). */
  centroDe(sq) {
    const { x, y } = this.#pos(sq);
    const pt = this.svg.createSVGPoint();
    pt.x = x + 50;
    pt.y = y + 50;
    const p = pt.matrixTransform(this.svg.getScreenCTM());
    return { x: p.x, y: p.y };
  }
}
