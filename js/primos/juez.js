// El juez: mide qué tan buena fue una jugada del niño comparándola con la mejor que veía Stockfish.
// Sirve solo para que el primo comente ("qué jugada tan buena", "cuidado con tu rey"); nunca para castigar ni puntuar.
import { Chess } from '../vendor/chess.js';
import { puntaje } from './uci.js';

/** Más allá de esto la partida ya está decidida: perder más centésimas de peón no cambia nada. */
const TOPE_CP = 1000;
export const UMBRALES = {
  muyMala: 250, // perdió más de 2,5 peones de ventaja: dejó una pieza colgada, un mate...
  floja: 100,
  casiMejor: 10, // dentro de este margen cuenta como "la mejor"
  unicaBuena: 150, // la segunda mejor jugada era al menos 1,5 peones peor: la jugada era difícil de ver
};

const acotar = (cp) => Math.max(-TOPE_CP, Math.min(TOPE_CP, cp));

/** Aplica una jugada uci y dice cómo quedó la posición: { fen, mate, tablas } (o null si la jugada es ilegal). */
function aplicar(fen, uci) {
  const chess = new Chess(fen);
  try {
    chess.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
  } catch { return null; }
  return { fen: chess.fen(), mate: chess.isCheckmate(), tablas: chess.isDraw() };
}

/**
 * @param {{buscar:Function}} motor  un MotorUci (o uno falso en las pruebas)
 * @param {{fenAntes:string, jugada:string, profundidad?:number, tiempoMs?:number}} p  `jugada` en uci ("e2e4")
 * @returns {Promise<{perdida:number, mejor:string|null, tipo:'muyBuena'|'normal'|'floja'|'muyMala'}>}
 */
export async function juzgarJugada(motor, { fenAntes, jugada, profundidad = 10, tiempoMs = 500 }) {
  const { lineas } = await motor.buscar({ fen: fenAntes, profundidad, tiempoMs, multipv: 2 });
  if (!lineas.length) return { perdida: 0, mejor: null, tipo: 'normal' };

  const mejor = lineas[0];
  const mejorCp = acotar(puntaje(mejor));
  const segunda = lineas[1] ? acotar(puntaje(lineas[1])) : null;

  let jugado;
  let daMate = false;
  if (jugada === mejor.uci) jugado = mejorCp;
  else if (lineas[1]?.uci === jugada) jugado = segunda;
  else {
    const despues = aplicar(fenAntes, jugada);
    if (!despues) return { perdida: 0, mejor: mejor.uci, tipo: 'normal' }; // jugada ilegal: no hay nada que juzgar
    daMate = despues.mate;
    if (despues.mate) jugado = TOPE_CP;
    else if (despues.tablas) jugado = 0;
    else {
      const { lineas: tras } = await motor.buscar({ fen: despues.fen, profundidad, tiempoMs, multipv: 1 });
      jugado = tras.length ? -acotar(puntaje(tras[0])) : mejorCp; // el puntaje viene desde el lado que mueve: el del rival
    }
  }

  const perdida = Math.max(0, mejorCp - jugado);
  const esMate = daMate || (jugada === mejor.uci && mejor.mate !== null && mejor.mate > 0 && mejor.mate === 1);
  const unica = segunda !== null && mejorCp - segunda >= UMBRALES.unicaBuena;
  let tipo = 'normal';
  if (perdida >= UMBRALES.muyMala) tipo = 'muyMala';
  else if (perdida >= UMBRALES.floja) tipo = 'floja';
  else if (esMate || (perdida <= UMBRALES.casiMejor && unica)) tipo = 'muyBuena';
  return { perdida, mejor: mejor.uci, tipo };
}
