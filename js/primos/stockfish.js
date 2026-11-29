// MotorUci: habla UCI con Stockfish a través de un "transporte" ({ enviar(linea), escuchar(fn), cerrar() }).
// El transporte real es un worker (abrirStockfish); en las pruebas es uno falso. Una búsqueda a la vez, en cola.
import { parsearInfo, parsearMejorJugada } from './uci.js';
import { STOCKFISH } from './archivos.js';

const ESPERA_MAXIMA_MS = 15000; // si una búsqueda no termina, se le ordena parar; a los 2 s más se da por perdida

export class MotorUci {
  #transporte;
  #cola = Promise.resolve();
  #oyente = null;

  constructor(transporte) {
    this.#transporte = transporte;
    transporte.escuchar((linea) => this.#oyente?.(linea));
  }

  /** Espera una línea que cumpla `cumple`; mientras tanto, cada línea también pasa por `alLinea`. */
  #esperar(cumple, { alLinea = () => {}, ms = ESPERA_MAXIMA_MS } = {}) {
    return new Promise((resolver, rechazar) => {
      const fin = (accion, valor) => { clearTimeout(reloj); clearTimeout(rendirse); this.#oyente = null; accion(valor); };
      const reloj = setTimeout(() => this.#transporte.enviar('stop'), ms);
      const rendirse = setTimeout(() => fin(rechazar, new Error('Stockfish no respondió')), ms + 2000);
      this.#oyente = (linea) => { alLinea(linea); const r = cumple(linea); if (r !== undefined && r !== false) fin(resolver, r); };
    });
  }

  #enCola(tarea) {
    const siguiente = this.#cola.then(tarea, tarea);
    this.#cola = siguiente.catch(() => {});
    return siguiente;
  }

  async iniciar() {
    return this.#enCola(async () => {
      const uciok = this.#esperar((l) => l === 'uciok');
      this.#transporte.enviar('uci');
      await uciok;
      await this.#listo();
    });
  }

  async #listo() {
    const ok = this.#esperar((l) => l === 'readyok');
    this.#transporte.enviar('isready');
    await ok;
  }

  async #poner(valores) {
    for (const [nombre, valor] of Object.entries(valores)) this.#transporte.enviar(`setoption name ${nombre} value ${valor}`);
    await this.#listo();
  }

  /** Cambia opciones del motor (por ejemplo { UCI_LimitStrength: true, UCI_Elo: 1400 }); se quedan hasta que se cambien. */
  opciones(valores) {
    return this.#enCola(() => this.#poner(valores));
  }

  /**
   * Busca en una posición.
   * @param {{fen:string, profundidad?:number, tiempoMs?:number, multipv?:number}} p
   * @returns {Promise<{mejor:string|null, lineas:object[]}>}  `lineas[i]` es la mejor línea número i+1 (de uci.parsearInfo), a la mayor profundidad lograda
   */
  buscar({ fen, profundidad = 10, tiempoMs = 600, multipv = 1 }) {
    return this.#enCola(async () => {
      await this.#poner({ MultiPV: multipv });
      const lineas = [];
      const fin = this.#esperar((l) => (l.startsWith('bestmove') ? { mejor: parsearMejorJugada(l) } : undefined), {
        alLinea: (l) => {
          const info = parsearInfo(l);
          if (info && !info.cota) lineas[info.multipv - 1] = info;
        },
      });
      this.#transporte.enviar(`position fen ${fen}`);
      this.#transporte.enviar(`go depth ${profundidad} movetime ${tiempoMs}`);
      const { mejor } = await fin;
      return { mejor, lineas: lineas.filter(Boolean) };
    });
  }

  cerrar() { this.#transporte.cerrar(); }
}

/** Abre el worker de Stockfish y devuelve un MotorUci listo. Solo en el navegador. */
export async function abrirStockfish() {
  const worker = new Worker(new URL('./stockfish.worker.js', import.meta.url), { type: 'module' });
  let oyente = () => {};
  const listo = new Promise((resolver, rechazar) => {
    worker.addEventListener('message', ({ data }) => {
      if (data.tipo === 'linea') oyente(data.texto);
      else if (data.tipo === 'estado') resolver();
      else if (data.tipo === 'error' && !worker.listo) rechazar(new Error(data.mensaje));
    });
    worker.addEventListener('error', (e) => rechazar(new Error(e.message || 'El worker de Stockfish falló al cargar')));
  });
  worker.postMessage({ tipo: 'iniciar', carpeta: STOCKFISH.carpeta, red: STOCKFISH.red });
  await listo;
  worker.listo = true;
  const motor = new MotorUci({
    enviar: (linea) => worker.postMessage({ tipo: 'uci', linea }),
    escuchar: (fn) => { oyente = fn; },
    cerrar: () => worker.terminate(),
  });
  await motor.iniciar();
  return motor;
}
