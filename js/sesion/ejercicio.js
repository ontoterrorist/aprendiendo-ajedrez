// Sesión de un ejercicio: conecta el tablero, el diagnóstico de errores y a Pipo.
// Escalera de ayudas al equivocarse: empujoncito -> pista visual -> "¿Te muestro?" -> el niño lo repite.
// Nunca se castiga: un error solo cuenta para las estrellas (y para la zona de adultos).
import { crearPosicion } from '../reglas/posicion.js';
import { evaluarIntento, evaluarToque } from '../reglas/diagnostico.js';
import { estrellasDeEjercicio } from '../gamificacion/estrellas.js';
import { empujoncito, textoPista } from '../textos/pistas.js';
import { elegir } from '../textos/frases.js';
import { TEXTOS } from '../textos/interfaz.js';
import { esperar } from '../ui/dom.js';
import { nivelAyuda, pistaVisual, planDemostracion } from './ayudas.js';

export const TIEMPO_INACTIVIDAD = 20000;

export class SesionEjercicio {
  /**
   * @param {object} o
   * @param {object} o.ej           ejercicio (data/lecciones)
   * @param {import('../tablero/tablero.js').Tablero} o.tablero
   * @param {import('../avatar/avatar.js').Avatar} o.avatar
   * @param {import('../audio/sonido.js').Sonido} o.sonido
   * @param {boolean} o.guiado      true: al tocar una pieza se marcan sus jugadas (Tu turno). false: desafío.
   * @param {(res:object)=>void} o.alResolver   se llama una sola vez (acierto o demostración)
   * @param {(tipo:string)=>void} [o.alError]
   */
  constructor({ ej, tablero, avatar, sonido, guiado, alResolver, alError, tiempoInactividad = TIEMPO_INACTIVIDAD }) {
    Object.assign(this, { ej, tablero, avatar, sonido, guiado, alResolver, alError, tiempoInactividad });
    this.errores = 0;
    this.pistas = 0;
    this.ayuda = false;
    this.resuelto = false; // ya se avisó al resto de la app (acierto o demostración)
    this.terminado = false; // el niño lo hizo con sus propias manos
    this.ocupado = false; // hay una animación en curso
    this.destruida = false;
    this.temporizador = null;
  }

  // ---------- ciclo de vida ----------
  iniciar() {
    const t = this.tablero;
    this.#cargarPosicion();
    t.modoToque = this.ej.tipo === 'toca';
    t.habilitado = true;
    t.puedeSeleccionar = (sq) => !this.ocupado && !this.terminado && this.#esPropia(sq);
    t.onSeleccion = (sq) => this.#alSeleccionar(sq);
    t.onIntento = (from, to) => this.#intentar(from, to);
    t.onToque = (sq) => this.#alToque(sq);
    // El enunciado ya se ve en la consigna: Pipo espera atento y habla solo cuando hace falta.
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

  // ---------- posición ----------
  #cargarPosicion() {
    const { ej, tablero: t } = this;
    this.pos = crearPosicion(ej);
    this.jugadas = 0;
    this.resto = new Set(ej.objetivo === 'recoge' ? ej.estrellas : []);
    t.poner(this.pos.piezas);
    t.limpiar();
    t.estrellas(ej.estrellas ?? (ej.objetivo === 'llega' ? [ej.destino] : []));
  }

  #esPropia(sq) {
    const p = this.pos.piezas.get(sq);
    return !!p && p.c === this.pos.turno;
  }

  // ---------- lo que hace el niño ----------
  #alSeleccionar(sq) {
    this.#armarInactividad();
    if (this.guiado) this.tablero.seleccionar(sq, this.pos.movimientosDe(sq));
  }

  #alToque(sq) {
    this.#armarInactividad();
    if (this.ocupado || this.terminado) return;
    if (this.ej.tipo === 'toca') return this.#tocar(sq);
    const p = this.pos.piezas.get(sq);
    if (p && p.c !== this.pos.turno && !this.tablero.seleccion) {
      this.avatar.decir(TEXTOS.piezaDelRival, { estado: 'atento' }); // aviso amable, no cuenta como error
    }
  }

  #tocar(sq) {
    const r = evaluarToque(this.ej, sq);
    if (r.ok) {
      this.tablero.marcar(sq, 'luz');
      this.tablero.efecto(sq, 'estrella');
      return this.#exito();
    }
    this.tablero.marcar(sq, 'sel'); // acuse de recibo suave de lo que tocó
    setTimeout(() => this.tablero.quitarMarcas('sel'), 700);
    this.#fallo(r.diag, null);
  }

  /** Devuelve true si la jugada se acepta (el tablero ya no debe devolver la pieza). */
  #intentar(from, to) {
    this.#armarInactividad();
    if (this.ocupado || this.terminado) return false;
    const r = evaluarIntento(this.ej, this.pos, from, to);
    if (!r.ok) {
      this.#fallo(r.diag, from);
      return false;
    }
    this.#jugar(r.mov);
    return true;
  }

  async #aplicar(mov) {
    const desc = this.pos.mover(mov);
    this.sonido.reproducir(desc.captured ? 'capturar' : 'mover');
    const r = await this.tablero.aplicar(desc);
    if (r?.recogida) this.sonido.reproducir('estrella');
    return desc;
  }

  async #jugar(mov) {
    this.ocupado = true;
    await this.#aplicar(mov);
    if (this.destruida) return;
    if (this.ej.objetivo !== 'recoge') {
      this.ocupado = false;
      return this.#exito();
    }
    this.resto.delete(mov.to);
    this.jugadas++;
    if (!this.resto.size) {
      this.ocupado = false;
      return this.#exito();
    }
    if (this.jugadas >= this.ej.maxJugadas) {
      this.#fallo({ tipo: 'demasiadas-jugadas' }, null);
      await esperar(1100);
      if (this.destruida) return;
      this.#cargarPosicion(); // se vuelve a empezar, sin drama
    }
    this.ocupado = false;
  }

  // ---------- fallos y ayudas ----------
  #fallo(diag, from) {
    this.errores++;
    this.alError?.(diag.tipo);
    this.sonido.reproducir('error');
    if (from) this.tablero.sacudir(from);
    this.#limpiarPistas();
    const nivel = nivelAyuda(this.errores);
    if (nivel === 'empujon') {
      this.avatar.decir(empujoncito(diag, this.ej), { estado: 'atento' });
    } else if (nivel === 'visual') {
      this.#mostrarPistaVisual();
      this.avatar.decir(`${elegir('pistaVisual')} ${textoPista(diag, this.ej)}`, { estado: 'pensando' });
    } else {
      this.#ofrecerDemo();
    }
  }

  #limpiarPistas() {
    this.tablero.quitarMarcas('pista');
    this.tablero.quitarMarcas('zona');
  }

  #mostrarPistaVisual() {
    for (const g of pistaVisual(this.ej)) this.tablero.marcar(g.casillas, g.tipo);
  }

  #ofrecerDemo() {
    this.avatar.decir(`${elegir('casi')} ${elegir('ofrecerDemo')}`, {
      estado: 'pensando',
      acciones: [
        { texto: TEXTOS.muestrame, icono: 'ojo', principal: true, onClick: () => this.mostrar() },
        { texto: TEXTOS.loIntentoYo, onClick: () => this.avatar.estado('animando') },
      ],
    });
  }

  /** Botón "Pista": primero la pista visual, después el ofrecimiento de mostrarlo. */
  pedirPista() {
    if (this.ocupado || this.terminado) return;
    this.pistas++;
    this.#armarInactividad();
    this.#limpiarPistas();
    if (this.pistas === 1) {
      this.#mostrarPistaVisual();
      this.avatar.decir(elegir('pistaVisual'), { estado: 'pensando' });
    } else {
      this.#ofrecerDemo();
    }
  }

  /** Botón "Muéstrame" o el ofrecimiento de Pipo: demuestra, explica y pide que el niño lo repita. */
  async mostrar() {
    if (this.ocupado || this.destruida) return;
    this.ocupado = true;
    this.ayuda = true;
    this.tablero.habilitado = false;
    clearTimeout(this.temporizador);
    this.avatar.quitarAcciones();
    this.#cargarPosicion();
    const plan = planDemostracion(this.ej);
    const sigue = async (ms) => { await esperar(ms); return !this.destruida; };

    this.avatar.decir(elegir('atento'), { estado: 'atento' });
    if (!(await sigue(900))) return;
    if (plan.toca) {
      this.tablero.marcar(plan.toca, 'luz');
      this.tablero.efecto(plan.toca, 'estrella');
      if (!(await sigue(1000))) return;
    } else {
      for (const j of plan.jugadas) {
        this.tablero.flecha(j.from, j.to);
        if (!(await sigue(850))) return;
        const mov = this.pos.movimientos().find((m) => m.from === j.from && m.to === j.to);
        await this.#aplicar(mov);
        this.tablero.quitarFlechas();
        if (!(await sigue(350))) return;
      }
    }
    await this.avatar.decir(this.ej.explicacion, { estado: 'contento' });
    if (this.destruida) return;
    this.#cargarPosicion();
    this.#resolver(); // mostrarlo cuenta como resuelto (1 estrella), pero se invita a repetirlo
    this.tablero.habilitado = true;
    this.ocupado = false;
    this.avatar.decir(`${elegir('intentaOtraVez')}`, { estado: 'animando' });
    this.#armarInactividad();
  }

  // ---------- final feliz ----------
  #resolver() {
    if (this.resuelto) return;
    this.resuelto = true;
    const { errores, pistas, ayuda } = this;
    this.alResolver({ id: this.ej.id, errores, pistas, ayuda, estrellas: estrellasDeEjercicio({ errores, pistas, ayuda }) });
  }

  #exito() {
    this.terminado = true;
    clearTimeout(this.temporizador);
    this.#limpiarPistas();
    this.avatar.quitarAcciones();
    this.sonido.reproducir('acierto');
    this.#resolver();
    const tres = !this.ayuda && estrellasDeEjercicio(this) === 3;
    this.avatar.decirDeBanco(tres ? 'celebrando' : 'contento');
  }

  // ---------- 20 segundos sin hacer nada: ánimo, sin regalar la respuesta ----------
  #armarInactividad() {
    clearTimeout(this.temporizador);
    if (this.terminado || this.destruida) return;
    this.temporizador = setTimeout(() => {
      if (!this.ocupado && !this.destruida) this.avatar.decirDeBanco('animando');
      this.#armarInactividad();
    }, this.tiempoInactividad);
  }
}
