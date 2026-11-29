// MaiaCliente: pregunta a Maia-3 (en su worker) qué jugadas haría una persona de cierto Elo en una posición.
// El worker se inyecta (`crearWorker`) para poder probarlo con uno falso.
import { politicaDeLogits, prepararEntrada, softmaxValor } from './maia-codec.js';
import { NOMBRE_CACHE, URL_JUGADAS, URL_MODELO } from './archivos.js';

// Maia-3 se comporta de forma continua entre 400 y 2500 (medido con tools/torneo-primos.mjs). A 3000 se sale de lo
// aprendido (el modelo dice "tablas" casi siempre), así que ningún Elo pasa de ahí.
export const ELO_MIN = 400;
export const ELO_MAX = 2500;
export const acotarElo = (elo) => Math.max(ELO_MIN, Math.min(ELO_MAX, elo));

export class MaiaCliente {
  #worker;
  #tabla;
  #modeloUrl;
  #pendientes = new Map();
  #siguiente = 0;
  #aviso = null;

  constructor({ crearWorker, tabla, modeloUrl = URL_MODELO }) {
    this.#worker = crearWorker();
    this.#tabla = tabla;
    this.#modeloUrl = modeloUrl;
    this.#worker.addEventListener('message', ({ data }) => this.#alMensaje(data));
    this.#worker.addEventListener('error', (e) => this.#fallar(new Error(e.message || 'El worker de Maia falló')));
  }

  #alMensaje(data) {
    if (data.tipo === 'estado') return this.#aviso?.resolver(data.estado);
    if (data.tipo === 'resultado') {
      const p = this.#pendientes.get(data.id);
      this.#pendientes.delete(data.id);
      return p?.resolver({ logitsJugada: new Float32Array(data.logitsJugada), logitsValor: new Float32Array(data.logitsValor) });
    }
    if (data.tipo === 'error') {
      const error = new Error(data.mensaje);
      const p = this.#pendientes.get(data.id);
      if (p) { this.#pendientes.delete(data.id); return p.rechazar(error); }
      return this.#fallar(error);
    }
    return undefined;
  }

  #fallar(error) {
    this.#aviso?.rechazar(error);
    for (const p of this.#pendientes.values()) p.rechazar(error);
    this.#pendientes.clear();
  }

  /** Carga el modelo desde la caché. Devuelve 'listo', o 'sin-modelo' si todavía no se descargó. */
  iniciar() {
    return new Promise((resolver, rechazar) => {
      this.#aviso = { resolver, rechazar };
      this.#worker.postMessage({ tipo: 'iniciar', modeloUrl: this.#modeloUrl });
    });
  }

  /**
   * @returns {Promise<{politica:{uci:string,p:number}[], valor:{perdida:number, tablas:number, victoria:number}}>}
   *   `politica` va de la jugada más probable a la menos; `valor` es como lo ve el lado que mueve
   */
  async consultar({ fen, eloSelf, eloOppo }) {
    const entrada = prepararEntrada(fen, this.#tabla);
    if (!entrada.legales.length) throw new Error('No hay jugadas legales');
    const id = this.#siguiente++;
    const respuesta = new Promise((resolver, rechazar) => this.#pendientes.set(id, { resolver, rechazar }));
    this.#worker.postMessage({ tipo: 'inferir', id, tokens: entrada.tokens, eloSelf: acotarElo(eloSelf), eloOppo: acotarElo(eloOppo) });
    const { logitsJugada, logitsValor } = await respuesta;
    const [perdida, tablas, victoria] = softmaxValor(logitsValor);
    return { politica: politicaDeLogits(logitsJugada, entrada), valor: { perdida, tablas, victoria } };
  }

  cerrar() { this.#worker.terminate(); }
}

/** Abre Maia con su worker real. El modelo debe estar ya descargado (descarga.js). */
export async function abrirMaia() {
  const cache = await caches.open(NOMBRE_CACHE);
  const respuesta = await cache.match(URL_JUGADAS);
  const tabla = await (respuesta ?? await fetch(URL_JUGADAS)).json();
  const maia = new MaiaCliente({ crearWorker: () => new Worker(new URL('./maia.worker.js', import.meta.url)), tabla });
  const estado = await maia.iniciar();
  if (estado !== 'listo') { maia.cerrar(); throw new Error('Maia todavía no está descargado'); }
  return maia;
}
