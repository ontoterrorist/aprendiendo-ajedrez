// Efectos y música con WebAudio: todo se genera en el momento, sin archivos.
// Regla de oro: ningún sonido es feo ni asusta. El "error" es un suspiro suave.

const NOTAS = { do4: 261.6, re4: 293.7, mi4: 329.6, sol4: 392, la4: 440, do5: 523.3, re5: 587.3, mi5: 659.3, sol5: 784, la5: 880, do6: 1046.5, mi6: 1318.5 };
const PENTATONICA = [NOTAS.do4, NOTAS.re4, NOTAS.mi4, NOTAS.sol4, NOTAS.la4, NOTAS.do5, NOTAS.re5, NOTAS.mi5];

export class Sonido {
  /** @param {() => {sonido:boolean, musica:boolean, silencio:boolean}} leerAjustes */
  constructor(leerAjustes) {
    this.ajustes = leerAjustes;
    this.ctx = null;
    this.temporizadorMusica = null;
  }

  /** Los navegadores solo dejan sonar tras un toque del usuario: se llama en el primer toque. */
  desbloquear() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
  }

  #activo(clave) {
    const a = this.ajustes();
    return this.ctx && !a.silencio && a[clave];
  }

  #nota(freq, inicio, dur, { tipo = 'sine', vol = 0.15, hasta = null } = {}) {
    const t0 = this.ctx.currentTime + inicio;
    const osc = this.ctx.createOscillator();
    const gan = this.ctx.createGain();
    osc.type = tipo;
    osc.frequency.setValueAtTime(freq, t0);
    if (hasta) osc.frequency.exponentialRampToValueAtTime(hasta, t0 + dur);
    gan.gain.setValueAtTime(0.0001, t0);
    gan.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
    gan.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gan).connect(this.ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  reproducir(nombre) {
    if (!this.#activo('sonido')) return;
    const n = this.#nota.bind(this);
    switch (nombre) {
      case 'mover': n(300, 0, 0.09, { tipo: 'triangle', vol: 0.2, hasta: 170 }); break;
      case 'capturar':
        n(210, 0, 0.08, { tipo: 'triangle', vol: 0.22, hasta: 150 });
        n(130, 0.06, 0.16, { tipo: 'triangle', vol: 0.22, hasta: 90 }); break;
      case 'acierto':
        [NOTAS.do5, NOTAS.mi5, NOTAS.sol5].forEach((f, i) => n(f, i * 0.09, 0.22, { vol: 0.13 })); break;
      case 'error': // un "mmm" suave que baja un poquito
        n(392, 0, 0.22, { vol: 0.07, hasta: 349 });
        n(349, 0.14, 0.3, { vol: 0.06, hasta: 330 }); break;
      case 'estrella':
        [NOTAS.sol5, NOTAS.do6, NOTAS.mi6].forEach((f, i) => n(f, i * 0.07, 0.25, { tipo: 'triangle', vol: 0.11 })); break;
      case 'medalla':
        [NOTAS.do5, NOTAS.do5, NOTAS.mi5, NOTAS.sol5, NOTAS.do6].forEach((f, i) => n(f, i * 0.11, 0.3, { tipo: 'triangle', vol: 0.13 })); break;
      case 'toque': n(520, 0, 0.1, { vol: 0.1, hasta: 780 }); break;
      default: break;
    }
  }

  /** Música suave y opcional (apagada de entrada): notas de una escala pentatónica al azar. */
  actualizarMusica() {
    const a = this.ajustes();
    const debeSonar = !!this.ctx && a.musica && !a.silencio;
    if (debeSonar && !this.temporizadorMusica) {
      this.temporizadorMusica = setInterval(() => {
        const f = PENTATONICA[Math.floor(Math.random() * PENTATONICA.length)];
        this.#nota(f, 0, 1.4, { vol: 0.035 });
        if (Math.random() < 0.3) this.#nota(f / 2, 0, 1.8, { vol: 0.03 });
      }, 700);
    } else if (!debeSonar && this.temporizadorMusica) {
      clearInterval(this.temporizadorMusica);
      this.temporizadorMusica = null;
    }
  }
}
