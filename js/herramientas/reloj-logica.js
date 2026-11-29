// Lógica pura del reloj de ajedrez (sin DOM): dos tiempos, un turno y un incremento por jugada.
// El tiempo se lo pasa quien lo usa (`ahora`), así se puede probar sin esperar.

export const RITMOS = [
  { id: '1+0', minutos: 1, incremento: 0, nombre: '1 min' },
  { id: '3+0', minutos: 3, incremento: 0, nombre: '3 min' },
  { id: '3+2', minutos: 3, incremento: 2, nombre: '3 + 2' },
  { id: '5+0', minutos: 5, incremento: 0, nombre: '5 min' },
  { id: '10+0', minutos: 10, incremento: 0, nombre: '10 min' },
  { id: '10+5', minutos: 10, incremento: 5, nombre: '10 + 5' },
  { id: '15+10', minutos: 15, incremento: 10, nombre: '15 + 10' },
  { id: '30+0', minutos: 30, incremento: 0, nombre: '30 min' },
];

export const RITMO_INICIAL = '5+0';
const contrario = (c) => (c === 'w' ? 'b' : 'w');

export class Reloj {
  /** @param {{minutos:number, incremento:number}} ritmo */
  constructor(ritmo, ahora = () => performance.now()) {
    this.ahora = ahora;
    this.reiniciar(ritmo);
  }

  /** estado: 'quieto' (nadie ha tocado), 'corriendo', 'pausa' o 'fin' (a alguien se le acabó el tiempo). */
  reiniciar(ritmo = this.ritmo) {
    this.ritmo = ritmo;
    this.restante = { w: ritmo.minutos * 60000, b: ritmo.minutos * 60000 };
    this.turno = null; // de quién corre el tiempo
    this.estado = 'quieto';
    this.sinTiempo = null; // color al que se le acabó
    this.desde = 0;
  }

  /** Pone al día el tiempo del que juega. Devuelve true si algo cambió. */
  actualizar() {
    if (this.estado !== 'corriendo') return false;
    const t = this.ahora();
    this.restante[this.turno] = Math.max(0, this.restante[this.turno] - (t - this.desde));
    this.desde = t;
    if (this.restante[this.turno] === 0) {
      this.estado = 'fin';
      this.sinTiempo = this.turno;
    }
    return true;
  }

  /** Un jugador toca SU lado: termina su turno y corre el del rival. La primera vez, solo arranca el reloj del rival. */
  tocar(color) {
    this.actualizar();
    if (this.estado === 'quieto') {
      this.turno = contrario(color);
    } else if (this.estado === 'corriendo' && color === this.turno) {
      this.restante[color] += this.ritmo.incremento * 1000;
      this.turno = contrario(color);
    } else {
      return false;
    }
    this.estado = 'corriendo';
    this.desde = this.ahora();
    return true;
  }

  pausar() {
    this.actualizar();
    if (this.estado === 'corriendo') this.estado = 'pausa';
  }

  seguir() {
    if (this.estado !== 'pausa') return;
    this.estado = 'corriendo';
    this.desde = this.ahora();
  }
}

/** "5:00", "0:42"; con menos de 20 segundos muestra décimas: "0:09.4". */
export function formatear(ms) {
  const total = Math.max(0, ms);
  const segundos = Math.floor(total / 1000);
  const base = `${Math.floor(segundos / 60)}:${String(segundos % 60).padStart(2, '0')}`;
  return total < 20000 ? `${base}.${Math.floor((total % 1000) / 100)}` : base;
}
