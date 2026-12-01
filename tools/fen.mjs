// FEN de una posición para escribir ejercicios. Los niños siempre juegan con blancas: si en la partida toca a las negras, usa --volteado.
// Uso: node tools/fen.mjs "e4 e5 Nf3 Nc6" [--desde="<fen>"] [--volteado] [--pos]
//   Juega las jugadas (SAN, números de jugada opcionales) y escribe el FEN. Sin jugadas, escribe el FEN de --desde.
//   --volteado: espejo vertical con los colores cambiados y el turno invertido (lo que eran negras pasa a blancas). Los ejercicios con
//               "Colores cambiados" de c20 se hicieron así.
//   --pos: además dibuja el tablero y lista las piezas, para comprobar a ojo.
import { Chess } from '../js/vendor/chess.js';
import { sanesDe, FEN_INICIAL } from '../js/reglas/linea.js';

const args = process.argv.slice(2);
const valor = (nombre) => args.find((a) => a.startsWith(`--${nombre}=`))?.split('=').slice(1).join('=');
const jugadas = sanesDe(args.find((a) => !a.startsWith('--')) ?? '');

const cambiaColor = (c) => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase());

/** Espejo vertical con colores cambiados: la posición equivalente vista desde el otro bando. */
export function voltearFen(fen) {
  const [tablero, turno, enroques, alPaso, medias, numero] = fen.split(' ');
  const filas = tablero.split('/').reverse().map((fila) => [...fila].map((c) => (/[a-zA-Z]/.test(c) ? cambiaColor(c) : c)).join(''));
  const derechos = enroques === '-' ? '-' : [...enroques].map(cambiaColor).sort((a, b) => 'KQkq'.indexOf(a) - 'KQkq'.indexOf(b)).join('');
  const paso = alPaso === '-' ? '-' : `${alPaso[0]}${9 - Number(alPaso[1])}`;
  return [filas.join('/'), turno === 'w' ? 'b' : 'w', derechos, paso, medias, numero].join(' ');
}

const chess = new Chess(valor('desde') ?? FEN_INICIAL);
for (const san of jugadas) {
  try { chess.move(san); } catch { console.error(`Jugada ilegal: "${san}" en ${chess.fen()}`); process.exit(1); }
}
const fen = args.includes('--volteado') ? voltearFen(chess.fen()) : chess.fen();
console.log(fen);
if (args.includes('--pos')) { console.log(new Chess(fen).ascii()); }
