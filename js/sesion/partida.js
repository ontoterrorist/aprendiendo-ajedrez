// Sesión de una partida completa contra Pipo. El niño lleva las blancas.
// Al tocar una pieza se marcan sus jugadas (es una partida, no un desafío). Los errores no cuentan para las estrellas:
// solo las pistas. Pipo calla casi siempre; habla en un jaque, al pedir una pista, tras 20 s de silencio y al final.
import { PosicionAjedrez } from '../reglas/posicion.js';
import { evaluarIntento } from '../reglas/diagnostico.js';
import { elegirJugada } from '../motor/motor.js';
import { NIVEL_PISTA } from '../motor/niveles.js';
import { estrellasDePartida } from '../gamificacion/estrellas.js';
import { empujoncito } from '../textos/pistas.js';
import { TEXTOS } from '../textos/interfaz.js';
import { TEXTOS_PARTIDA as T } from '../textos/partida.js';
import { esperar } from '../ui/dom.js';
import { COLOR_NINO, EJERCICIO_LIBRE, final } from './partida-reglas.js';
import { TIEMPO_INACTIVIDAD } from './ejercicio.js';

const FEN_INICIAL = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const PAUSA_DE_PIPO = 450; // ms: que se note que Pipo piensa y la jugada del niño termine de verse

export class SesionPartida {
  /**
   * @param {object} o
   * @param {{id:string, nombre:string, profundidad:number, descuido:number, margen:number, nodos?:number}} o.nivel  de niveles.js
   * @param {string} o.id  id del resultado (u15-partida-facil)
   * @param {(res:object)=>void} o.alTerminar  { id, resultado, motivo, pistas, estrellas }
   * @param {(tipo:string)=>void} [o.alError]
   * @param {(cambio:string)=>void} [o.alCambiar]  avisa de cambios de estado (para repintar botones)
   * @param {number} [o.pausaRival]  ms de espera antes de que Pipo mueva (se puede acortar al probar)
   * @param {string} [o.fen]  posición de partida (la normal, salvo en las pruebas)
   */
  constructor({ nivel, id, tablero, avatar, sonido, alTerminar, alError, alCambiar = () => {}, pausaRival = PAUSA_DE_PIPO, tiempoInactividad = TIEMPO_INACTIVIDAD, fen = FEN_INICIAL }) {
    Object.assign(this, { nivel, id, tablero, avatar, sonido, alTerminar, alError, alCambiar, pausaRival, tiempoInactividad });
    this.pos = PosicionAjedrez.desdeFen(fen);
    this.pistas = 0;
    this.terminada = false;
    this.ocupado = false; // Pipo piensa o hay una animación en curso
    this.destruida = false;
    this.temporizador = null;
  }

  // ---------- ciclo de vida ----------
  iniciar() {
    const t = this.tablero;
    t.poner(this.pos.piezas);
    t.limpiar();
    t.modoToque = false;
    t.habilitado = true;
    t.puedeSeleccionar = (sq) => !this.ocupado && !this.terminada && this.#esDelNino(sq);
    t.onSeleccion = (sq) => { this.#armarInactividad(); t.seleccionar(sq, this.pos.movimientosDe(sq)); };
    t.onIntento = (from, to) => this.#intentar(from, to);
    t.onToque = (sq) => this.#alToque(sq);
    this.#publicarPosicion();
    this.avatar.callar({ estado: 'atento' });
    this.#armarInactividad();
  }

  destruir() {
    this.destruida = true;
    clearTimeout(this.temporizador);
    const t = this.tablero;
    t.puedeSeleccionar = () => false;
    t.onIntento = () => false;
    t.onToque = () => {};
    t.onSeleccion = () => {};
  }

  /** La posición queda en el elemento del tablero: sirve para depurar y para la prueba de humo. */
  #publicarPosicion() {
    this.tablero.el.dataset.fen = this.pos.fen();
  }

  #esDelNino(sq) {
    const p = this.pos.piezas.get(sq);
    return !!p && p.c === COLOR_NINO && this.pos.turno === COLOR_NINO;
  }

  // ---------- lo que hace el niño ----------
  #alToque(sq) {
    this.#armarInactividad();
    if (this.ocupado || this.terminada) return;
    const p = this.pos.piezas.get(sq);
    if (p && p.c !== COLOR_NINO && !this.tablero.seleccion) this.avatar.decir(TEXTOS.piezaDelRival, { estado: 'atento' }); // aviso amable
  }

  /** Devuelve true si la jugada se acepta (el tablero ya no debe devolver la pieza). */
  #intentar(from, to) {
    this.#armarInactividad();
    if (this.ocupado || this.terminada || this.pos.turno !== COLOR_NINO) return false;
    const r = evaluarIntento(EJERCICIO_LIBRE, this.pos, from, to);
    if (!r.ok) {
      this.alError?.(r.diag.tipo);
      this.sonido.reproducir('error');
      this.tablero.sacudir(from);
      this.avatar.decir(empujoncito(r.diag, EJERCICIO_LIBRE), { estado: 'atento' });
      return false;
    }
    this.#jugarTurno(r.mov);
    return true;
  }

  // ---------- el turno del niño y el de Pipo ----------
  async #aplicar(mov) {
    const desc = this.pos.mover(mov);
    this.sonido.reproducir(desc.captured ? 'capturar' : 'mover');
    await this.tablero.aplicar(desc);
    this.#publicarPosicion();
  }

  async #jugarTurno(movNino) {
    this.ocupado = true;
    this.alCambiar('ocupado');
    this.#limpiarPistas();
    this.avatar.quitarAcciones();
    await this.#aplicar(movNino);
    if (this.destruida) return;
    if (this.#revisarFinal()) return;

    this.avatar.estado('pensando');
    await esperar(this.pausaRival);
    if (this.destruida) return;
    const j = elegirJugada(this.pos.fen(), this.nivel);
    const mov = this.pos.movimientos().find((m) => m.from === j.from && m.to === j.to);
    await this.#aplicar(mov);
    if (this.destruida) return;
    if (this.#revisarFinal()) return;

    this.ocupado = false;
    this.alCambiar('turno-nino');
    if (this.pos.enJaque()) this.avatar.decir(T.jaque, { estado: 'sorprendido' });
    else this.avatar.estado('atento');
    this.#armarInactividad();
  }

  /** Si la partida terminó, lo anota y celebra (o consuela). Devuelve true si terminó. */
  #revisarFinal() {
    const fin = final(this.pos);
    if (fin) this.#terminar(fin.resultado, fin.motivo);
    return !!fin;
  }

  #terminar(resultado, motivo) {
    if (this.terminada) return;
    this.terminada = true;
    this.ocupado = false;
    clearTimeout(this.temporizador);
    this.#limpiarPistas();
    this.tablero.seleccionar(null);
    this.avatar.quitarAcciones();
    const { id, pistas } = this;
    const estrellas = estrellasDePartida({ resultado, pistas });
    this.sonido.reproducir(resultado === 'gana' ? 'acierto' : 'estrella');
    this.alTerminar({ id, resultado, motivo, pistas, estrellas, ayuda: false, errores: 0 });
    this.alCambiar('terminada');
    const frase = {
      gana: pistas ? T.ganaConPistas : T.gana,
      pierde: motivo === 'rendida' ? T.rendida : T.pierde,
      tablas: motivo === 'ahogado' ? T.ahogado : T.tablas,
    }[resultado];
    this.avatar.decir(frase, { estado: resultado === 'gana' ? 'celebrando' : resultado === 'tablas' ? 'contento' : 'animando' });
  }

  // ---------- ayudas ----------
  #limpiarPistas() {
    this.tablero.quitarMarcas('pista');
    this.tablero.quitarFlechas();
  }

  /** Primera pista: la pieza que Pipo movería. Desde la segunda, también la flecha. Es una idea, no una orden. */
  pedirPista() {
    if (this.ocupado || this.terminada || this.pos.turno !== COLOR_NINO) return;
    this.pistas++;
    this.#armarInactividad();
    this.#limpiarPistas();
    const j = elegirJugada(this.pos.fen(), NIVEL_PISTA);
    if (!j) return;
    this.tablero.marcar(j.from, 'pista');
    if (this.pistas >= 2) {
      this.tablero.marcar(j.to, 'pista');
      this.tablero.flecha(j.from, j.to);
    }
    this.avatar.decir(this.pistas >= 2 ? T.pistaFlecha : T.pistaPieza, { estado: 'pensando' });
  }

  /** "Terminar": Pipo pregunta primero (un toque sin querer no debe acabar la partida). */
  preguntarTerminar() {
    if (this.terminada || this.destruida) return;
    this.avatar.decir(T.terminarPregunta, {
      estado: 'atento',
      acciones: [
        { texto: T.terminarSi, principal: true, onClick: () => this.#terminar('pierde', 'rendida') },
        { texto: T.terminarNo, onClick: () => this.avatar.estado('animando') },
      ],
    });
  }

  // ---------- 20 segundos sin hacer nada: ánimo, sin regalar la jugada ----------
  #armarInactividad() {
    clearTimeout(this.temporizador);
    if (this.terminada || this.destruida) return;
    this.temporizador = setTimeout(() => {
      if (!this.ocupado && !this.destruida) this.avatar.decirDeBanco('animando');
      this.#armarInactividad();
    }, this.tiempoInactividad);
  }
}
