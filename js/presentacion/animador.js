// Ejecuta los pasos de una diapositiva de explicación sobre un tablero.
// Un paso es { di, hacer: [acciones] }. Acciones:
//   { marcar: selector, tipo, cada? }  { flecha: [a, b] }  { mover: [a, b] }
//   { limpiar: true }  { reiniciar: true }  { coordenadas: bool }
import { esperar } from '../ui/dom.js';
import { expandir } from '../reglas/selectores.js';
import { crearPosicion } from '../reglas/posicion.js';
import { efectosDeMover } from '../reglas/movimiento-libre.js';

export class Animador {
  /**
   * @param {import('../tablero/tablero.js').Tablero} tablero
   * @param {object} diapositiva   con fen, modo, estrellas?, pasos
   * @param {{sonido: object, animar: boolean}} opciones
   */
  constructor(tablero, diapositiva, { sonido, animar }) {
    this.t = tablero;
    this.d = diapositiva;
    this.sonido = sonido;
    this.animar = animar;
    this.generacion = 0; // al cambiar de paso, lo que quedó a medias se cancela solo
    this.piezas = new Map();
    this.reiniciar();
  }

  get total() { return this.d.pasos.length; }

  reiniciar() {
    this.piezas = new Map(crearPosicion(this.d).piezas);
    this.t.poner(this.piezas);
    this.t.limpiar();
    this.t.estrellas(this.d.estrellas ?? []);
  }

  /** Deja el tablero en el paso `k`: reconstruye los anteriores sin pausas y anima el último. */
  async irA(k) {
    const mia = ++this.generacion;
    this.reiniciar();
    for (let i = 0; i < k; i++) await this.#paso(this.d.pasos[i], mia, true);
    await this.#paso(this.d.pasos[k], mia, false);
  }

  detener() { this.generacion++; }

  async #paso(paso, mia, rapido) {
    for (const accion of paso.hacer ?? []) {
      if (mia !== this.generacion) return;
      await this.#accion(accion, mia, rapido);
    }
  }

  async #accion(a, mia, rapido) {
    const t = this.t;
    if (a.marcar !== undefined) {
      const casillas = expandir(a.marcar);
      for (let i = 0; i < casillas.length; i++) {
        if (mia !== this.generacion) return;
        t.marcar(casillas[i], a.tipo);
        if (a.cada && !rapido && this.animar && i < casillas.length - 1) await esperar(a.cada);
      }
    } else if (a.flecha) {
      t.flecha(a.flecha[0], a.flecha[1]);
    } else if (a.mover) {
      await this.#mover(a.mover[0], a.mover[1], rapido);
    } else if (a.limpiar) {
      t.limpiar();
    } else if (a.reiniciar) {
      this.reiniciar();
    } else if (a.coordenadas !== undefined) {
      t.coordenadas(a.coordenadas);
    }
  }

  /** Mueve sin consultar reglas: una explicación puede mostrar cualquier movimiento. */
  async #mover(from, to, rapido) {
    const pieza = this.piezas.get(from);
    if (!pieza) return;
    const { capturadaEn, enroque } = efectosDeMover(this.piezas, from, to); // enroque y al paso arrastran a otra pieza
    const captured = capturadaEn ? this.piezas.get(capturadaEn) : null;
    this.piezas.delete(from);
    if (capturadaEn) this.piezas.delete(capturadaEn);
    this.piezas.set(to, pieza);
    if (enroque) {
      this.piezas.set(enroque.to, this.piezas.get(enroque.from));
      this.piezas.delete(enroque.from);
    }
    if (!rapido) this.sonido.reproducir(captured ? 'capturar' : 'mover');
    const animarAntes = this.t.animar;
    if (rapido) this.t.animar = false; // reconstruir el estado al retroceder: sin esperas
    await this.t.aplicar({ from, to, piece: pieza, captured, promotion: null, capturadaEn, enroque });
    this.t.animar = animarAntes;
    if (!rapido && this.animar) await esperar(250);
  }
}
