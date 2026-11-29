// Los rivales: cada uno elige la jugada de un primo. Misma interfaz para los dos:
//   elegirJugada({ fen, elo, estilo, eloOppo, temperatura }) -> Promise<uci>
//
//   RivalMaia      juega como una persona de ese Elo (Maia-3). Con estilo, un "guardián" de Stockfish impide que el
//                  estilo la haga perder más de 100 centésimas de peón frente a la jugada que Maia prefería.
//   RivalStockfish plan B ("modo ahorro", sin descargar Maia): Stockfish con la fuerza limitada.
import { puntaje } from './uci.js';
import { elegirConEstilo, muestrear } from '../motor/estilos.js';

export const MARGEN_GUARDIAN_CP = 100;
const TOPE_CP = 1000;
const acotar = (cp) => Math.max(-TOPE_CP, Math.min(TOPE_CP, cp));

export class RivalMaia {
  /** @param {{maia:{consultar:Function}, stockfish?:{buscar:Function}|null, azar?:()=>number}} o */
  constructor({ maia, stockfish = null, azar = Math.random }) {
    Object.assign(this, { maia, stockfish, azar });
  }

  async elegirJugada({ fen, elo, estilo = 'natural', eloOppo = 800, temperatura = 1 }) {
    const { politica } = await this.maia.consultar({ fen, eloSelf: elo, eloOppo });
    const mejorDeMaia = politica[0].uci;
    if (estilo === 'natural' || politica.length === 1) {
      return elegirConEstilo(politica, fen, { estilo: 'natural', temperatura, azar: this.azar, cobertura: 0.97, maximo: 10 });
    }
    // Sin Stockfish no hay guardián: el estilo se mantiene suave y entre pocas jugadas muy probables.
    const opciones = this.stockfish
      ? { estilo, temperatura, azar: this.azar }
      : { estilo, temperatura, azar: this.azar, cobertura: 0.75, maximo: 3, fuerzaEstilo: 0.6 };
    const elegida = elegirConEstilo(politica, fen, opciones);
    if (!this.stockfish || elegida === mejorDeMaia) return elegida;
    return (await this.#guardian(fen, elegida, mejorDeMaia)) ? elegida : mejorDeMaia;
  }

  /** ¿La jugada con estilo cuesta menos de MARGEN_GUARDIAN_CP frente a la que Maia prefería? Si Stockfish falla, se da por buena. */
  async #guardian(fen, elegida, mejorDeMaia) {
    try {
      const { lineas } = await this.stockfish.buscar({ fen, profundidad: 8, tiempoMs: 350, multipv: 6 });
      const cp = (uci) => { const l = lineas.find((x) => x.uci === uci); return l ? acotar(puntaje(l)) : null; };
      const deElegida = cp(elegida);
      if (deElegida === null) return false; // ni entre las 6 mejores de Stockfish: demasiado dudosa
      const referencia = cp(mejorDeMaia) ?? acotar(puntaje(lineas[0]));
      return referencia - deElegida <= MARGEN_GUARDIAN_CP;
    } catch { return true; }
  }
}

/** Para Elo por debajo de lo que Stockfish sabe limitar (1320), se sortea entre sus mejores jugadas. */
export const ELO_MIN_STOCKFISH = 1320;
const temperaturaFlojo = (elo) => 60 + (ELO_MIN_STOCKFISH - elo) * 0.5;

export class RivalStockfish {
  constructor({ stockfish, azar = Math.random }) {
    Object.assign(this, { stockfish, azar });
  }

  async elegirJugada({ fen, elo }) {
    const flojo = elo < ELO_MIN_STOCKFISH;
    await this.stockfish.opciones({ UCI_LimitStrength: true, UCI_Elo: Math.max(ELO_MIN_STOCKFISH, Math.min(3190, elo)) });
    const { mejor, lineas } = await this.stockfish.buscar({ fen, profundidad: flojo ? 6 : 10, tiempoMs: 400, multipv: flojo ? 4 : 1 });
    if (!flojo || lineas.length < 2) return mejor ?? lineas[0]?.uci;
    const t = temperaturaFlojo(elo);
    const mejorCp = acotar(puntaje(lineas[0]));
    return lineas[muestrear(lineas.map((l) => Math.exp((acotar(puntaje(l)) - mejorCp) / t)), this.azar)].uci;
  }
}

/** Maia si está; si no, Stockfish limitado. Lanza error si no hay ninguno. */
export function crearRival({ maia = null, stockfish = null, azar = Math.random }) {
  if (maia) return new RivalMaia({ maia, stockfish, azar });
  if (stockfish) return new RivalStockfish({ stockfish, azar });
  throw new Error('No hay ningún motor disponible para jugar');
}
