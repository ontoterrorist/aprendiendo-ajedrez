// El gestor de motores de la pantalla de los primos: baja lo que falta, abre Maia-3 y Stockfish, y los cierra al salir
// (en un celular, dos motores abiertos de más pesan). Un solo gestor por visita a la pantalla.
//
//   Maia-3     (~58 MB, una vez) elige las jugadas del primo.
//   Stockfish  (1,7 MB) juzga las jugadas del niño y es el "guardián" de los estilos. Solo funciona con la página aislada
//              (sw.js pone las cabeceras COOP/COEP): si no lo está, el primo juega igual, solo que sin comentar las jugadas.
import { ARCHIVOS_MAIA, TOTAL_MAIA_MB, archivosStockfish } from './archivos.js';
import { abrirCache, archivosFaltantes, descargar } from './descarga.js';
import { estaAislada, tieneRelaxedSimd } from './capacidades.js';
import { abrirMaia } from './maia.js';
import { abrirStockfish } from './stockfish.js';

export { TOTAL_MAIA_MB };

export class GestorMotores {
  #maia = null;
  #stockfish = null;
  #abriendoStockfish = null;
  #cerrado = false;

  /** ¿Ya está descargado Maia-3? */
  async maiaDescargado() {
    return (await archivosFaltantes(ARCHIVOS_MAIA, await abrirCache())).length === 0;
  }

  /** Baja Maia-3 (lo que ya estaba guardado no se repite). `alProgreso({ fraccion })`. Rechaza si algo falla. */
  async descargarMaia(alProgreso) {
    await descargar(ARCHIVOS_MAIA, { cache: await abrirCache(), alProgreso });
  }

  /** Abre Maia-3 (ya descargado). Lanza error si no se puede. */
  async maia() {
    if (this.#maia) return this.#maia;
    const maia = await abrirMaia();
    if (this.#cerrado) { maia.cerrar(); throw new Error('Se cerró la pantalla de los primos'); }
    this.#maia = maia;
    return maia;
  }

  /**
   * Stockfish, o null si no se puede (página sin aislar, sin conexión para bajarlo, navegador sin lo necesario).
   * Nunca lanza: quien lo pide decide qué hacer sin él.
   */
  stockfish() {
    if (this.#stockfish) return Promise.resolve(this.#stockfish);
    this.#abriendoStockfish ??= this.#abrirStockfish().finally(() => { this.#abriendoStockfish = null; });
    return this.#abriendoStockfish;
  }

  async #abrirStockfish() {
    if (!estaAislada()) return null;
    try {
      await descargar(archivosStockfish(tieneRelaxedSimd()), { cache: await abrirCache() });
      const motor = await abrirStockfish();
      if (this.#cerrado) { motor.cerrar(); return null; } // el niño salió de la pantalla mientras cargaba
      this.#stockfish = motor;
    } catch {
      this.#stockfish = null;
    }
    return this.#stockfish;
  }

  cerrar() {
    this.#cerrado = true;
    this.#maia?.cerrar();
    this.#stockfish?.cerrar();
    this.#maia = this.#stockfish = null;
  }
}
