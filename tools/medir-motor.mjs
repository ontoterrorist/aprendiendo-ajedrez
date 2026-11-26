// Mide cuánto tarda el motor y cuántas posiciones mira, por profundidad. Uso: node tools/medir-motor.mjs
import { elegirJugada, ultimaBusqueda } from '../js/motor/motor.js';

const POSICIONES = {
  inicial: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
  'medio juego': 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2N2N2/PPPP1PPP/R1BQK2R w KQkq - 6 5',
  'medio juego tenso': 'r2q1rk1/pp2bppp/2n1pn2/2pp4/3P1B2/2PBPN2/PP1N1PPP/R2QK2R w KQ - 0 9',
  final: '8/5pk1/6p1/3r4/8/6P1/5PK1/3R4 w - - 0 40',
};

for (const [nombre, fen] of Object.entries(POSICIONES)) {
  for (const profundidad of [1, 2, 3]) {
    const t0 = performance.now();
    elegirJugada(fen, { profundidad, descuido: 0, margen: 0 }, () => 0.5);
    const ms = Math.round(performance.now() - t0);
    console.log(`${nombre.padEnd(18)} prof ${profundidad}: ${String(ms).padStart(6)} ms, ${String(ultimaBusqueda.nodos).padStart(7)} posiciones, ${Math.round(ultimaBusqueda.nodos / Math.max(ms, 1))} por ms`);
  }
}
