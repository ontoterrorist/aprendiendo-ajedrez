// Sesión de "jugar de memoria": el jugador lleva un color y debe repetir las jugadas de la línea.
// El rival (la línea misma) contesta solo. Equivocarse no castiga: da un empujoncito, luego marca la pieza y al final enseña la flecha.
// Estrellas como en un ejercicio: 3 sin ayuda, 2 con pistas o pocos tropiezos, 1 si hubo que mostrar la jugada.
import { PosicionAjedrez } from '../reglas/posicion.js';
import { estrellasDeEjercicio } from '../gamificacion/estrellas.js';
import { esperar } from '../ui/dom.js';
import { TEXTOS_LINEA as T } from '../textos/linea.js';

const PAUSA_DEL_RIVAL = 450; // ms: que se note que el rival "piensa"
const PAUSA_FINAL = 1800; // ms: deja leer el último comentario antes de felicitar
const TROPIEZOS_PARA_MARCAR = 2; // al segundo tropiezo en la misma jugada se marca la pieza
const TROPIEZOS_PARA_FLECHA = 3; // al tercero se muestra la flecha

export class SesionLinea {
  /**
   * @param {object} o
   * @param {ReturnType<import('../reglas/linea.js').compilarLinea>} o.linea  línea ya compilada
   * @param {'w'|'b'} o.lado  color que juega el jugador
   * @param {string} o.id  id del resultado (guarda estrellas)
   * @param {(res:object)=>void} o.alTerminar  { id, estrellas, errores, pistas, ayuda }
   * @param {(hechas:number)=>void} [o.alJugada]  se llama tras cada jugada (para actualizar la notación)
   * @param {(cambio:string)=>void} [o.alCambiar]  cambios de estado, para repintar botones
   */
  constructor({ linea, lado, id, tablero, avatar, sonido, alTerminar, alJugada = () => {}, alCambiar = () => {}, pausaRival = PAUSA_DEL_RIVAL, pausaFinal = PAUSA_FINAL }) {
    Object.assign(this, { linea, lado, id, tablero, avatar, sonido, alTerminar, alJugada, alCambiar, pausaRival, pausaFinal });
    this.pos = PosicionAjedrez.desdeFen(linea.fenInicial);
    this.hechas = 0; // jugadas ya puestas en el tablero
    this.errores = 0;
    this.pistas = 0;
    this.ayuda = false;
    this.tropiezos = 0; // en la jugada actual
    this.ocupado = false;
    this.terminada = false;
    this.destruida = false;
  }

  get esperada() { return this.linea.jugadas[this.hechas]; }

  // ---------- ciclo de vida ----------
  iniciar() {
    const t = this.tablero;
    t.poner(this.pos.piezas);
    t.limpiar();
    t.modoToque = false;
    t.habilitado = true;
    t.puedeSeleccionar = (sq) => this.#esMia(sq);
    t.onSeleccion = (sq) => t.seleccionar(sq, this.pos.movimientosDe(sq));
    t.onIntento = (from, to) => this.#intentar(from, to);
    t.onToque = () => {};
    this.avatar.decir(T.empezarMemoria(this.lado), { estado: 'atento' });
    this.alJugada(0);
    this.#seguir();
  }

  destruir() {
    this.destruida = true;
    const t = this.tablero;
    t.puedeSeleccionar = () => false;
    t.onIntento = () => false;
    t.onSeleccion = () => {};
    this.#limpiarPistas();
    t.seleccionar(null);
  }

  #esMia(sq) {
    const p = this.pos.piezas.get(sq);
    return !this.ocupado && !this.terminada && !!p && p.c === this.lado && this.pos.turno === this.lado;
  }

  // ---------- el hilo de la partida: el rival contesta solo hasta que toca al jugador ----------
  async #seguir() {
    while (!this.terminada && !this.destruida) {
      if (this.hechas >= this.linea.jugadas.length) return this.#terminar();
      if (this.esperada.color === this.lado) {
        this.ocupado = false;
        this.alCambiar('turno');
        return;
      }
      this.ocupado = true;
      this.alCambiar('ocupado');
      await esperar(this.pausaRival);
      if (this.destruida) return;
      await this.#poner(this.esperada);
    }
  }

  /** Pone la jugada en el tablero (animada) y, si cierra un paso, deja que Pipo lo comente. */
  async #poner(jugada) {
    this.pos.moverSan(jugada.san);
    this.sonido.reproducir(jugada.desc.captured ? 'capturar' : 'mover');
    await this.tablero.aplicar(jugada.desc);
    if (this.destruida) return;
    this.hechas++;
    this.tropiezos = 0;
    this.#limpiarPistas();
    this.alJugada(this.hechas);
    const cierra = this.linea.pasos.find((p) => p.hasta === this.hechas);
    if (cierra?.di) this.avatar.decir(cierra.di, { estado: 'atento' });
  }

  // ---------- lo que hace el jugador ----------
  #intentar(from, to) {
    if (this.ocupado || this.terminada || this.pos.turno !== this.lado) return false;
    const legal = this.pos.movimientos().some((m) => m.from === from && m.to === to);
    if (!legal) {
      this.sonido.reproducir('error');
      this.tablero.sacudir(from);
      this.avatar.decir(T.ilegal, { estado: 'atento' });
      return false;
    }
    const { desc } = this.esperada;
    if (from !== desc.from || to !== desc.to) {
      this.#tropezar(from);
      return false;
    }
    this.ocupado = true;
    this.alCambiar('ocupado');
    this.#poner(this.esperada).then(() => this.#seguir());
    return true;
  }

  /** Una jugada legal que no es la de la línea: empujoncito, y desde el segundo intento, la pieza y la flecha. */
  #tropezar(from) {
    this.errores++;
    this.tropiezos++;
    this.sonido.reproducir('error');
    this.tablero.sacudir(from);
    this.avatar.decir(T.otraJugada[(this.tropiezos - 1) % T.otraJugada.length], { estado: 'animando' });
    if (this.tropiezos >= TROPIEZOS_PARA_MARCAR) this.#marcarEsperada(this.tropiezos >= TROPIEZOS_PARA_FLECHA);
    if (this.tropiezos >= TROPIEZOS_PARA_FLECHA) this.ayuda = true;
  }

  #marcarEsperada(conFlecha) {
    const { from, to } = this.esperada.desc;
    this.#limpiarPistas();
    this.tablero.marcar(from, 'pista');
    if (conFlecha) {
      this.tablero.marcar(to, 'pista');
      this.tablero.flecha(from, to);
    }
  }

  #limpiarPistas() {
    this.tablero.quitarMarcas('pista');
    this.tablero.quitarFlechas();
  }

  // ---------- ayudas ----------
  pedirPista() {
    if (this.ocupado || this.terminada || this.esperada?.color !== this.lado) return;
    this.pistas++;
    this.#marcarEsperada(this.pistas >= 2);
    this.avatar.decir(this.pistas >= 2 ? T.pistaFlecha : T.pistaPieza, { estado: 'pensando' });
  }

  /** "Muéstrame": Pipo juega la jugada por el jugador. Cuenta como ayuda (1 estrella). */
  async mostrar() {
    if (this.ocupado || this.terminada || this.esperada?.color !== this.lado) return;
    this.ayuda = true;
    this.ocupado = true;
    this.alCambiar('ocupado');
    this.#marcarEsperada(true);
    this.avatar.decir(T.pistaFlecha, { estado: 'pensando' });
    await esperar(this.pausaRival * 2);
    if (this.destruida) return;
    await this.#poner(this.esperada);
    this.#seguir();
  }

  // ---------- final ----------
  async #terminar() {
    this.terminada = true;
    this.ocupado = false;
    const { id, errores, pistas, ayuda } = this;
    const estrellas = estrellasDeEjercicio({ errores, pistas, ayuda });
    this.sonido.reproducir('estrella');
    this.alTerminar({ id, estrellas, errores, pistas, ayuda });
    this.alCambiar('terminada');
    await esperar(this.pausaFinal);
    if (!this.destruida) this.avatar.decir(T.terminada(estrellas), { estado: 'celebrando' });
  }
}
