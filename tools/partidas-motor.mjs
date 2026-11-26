// Enfrenta los niveles del rival entre sí para comprobar que "difícil" gana más que "medio" y "medio" más que "fácil".
// Uso: node tools/partidas-motor.mjs [partidas por pareja, 6 por defecto]
import { Chess } from '../js/vendor/chess.js';
import { elegirJugada } from '../js/motor/motor.js';
import { NIVELES } from '../js/motor/niveles.js';

const PARTIDAS = Number(process.argv[2] ?? 6);
const MAX_JUGADAS = 160; // medias jugadas: una partida que no termina se cuenta como tablas

const semilla = (s) => () => {
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/** Juega una partida. Devuelve 'w', 'b' o 'tablas'. */
function jugar(blancas, negras, azar) {
  const chess = new Chess();
  for (let i = 0; i < MAX_JUGADAS && !chess.isGameOver(); i++) {
    const nivel = chess.turn() === 'w' ? blancas : negras;
    chess.move(elegirJugada(chess.fen(), nivel, azar));
  }
  if (chess.isCheckmate()) return chess.turn() === 'w' ? 'b' : 'w';
  return 'tablas';
}

for (const [fuerte, debil] of [['medio', 'facil'], ['dificil', 'medio'], ['dificil', 'facil']]) {
  let gana = 0; let pierde = 0; let tablas = 0;
  const t0 = performance.now();
  for (let i = 0; i < PARTIDAS; i++) {
    const conBlancas = i % 2 === 0; // se alternan los colores
    const r = jugar(conBlancas ? NIVELES[fuerte] : NIVELES[debil], conBlancas ? NIVELES[debil] : NIVELES[fuerte], semilla(100 + i));
    if (r === 'tablas') tablas++;
    else if ((r === 'w') === conBlancas) gana++;
    else pierde++;
  }
  console.log(`${fuerte} contra ${debil}: ${gana} ganadas, ${tablas} tablas, ${pierde} perdidas (${Math.round((performance.now() - t0) / 1000)} s)`);
}
