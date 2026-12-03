// Evalúa una posición con el Stockfish instalado (el mismo de ..\analizar.py). Para comprobar lo que Capi dice en una lección.
// Uso: node tools/evaluar.mjs "<fen>" [--prof=16] [--lineas=3]
//   Imprime las mejores jugadas con su valoración en peones desde el punto de vista de las BLANCAS (+ = mejor para blancas; M3 = mate en 3).
//   Con varias líneas (MultiPV) Stockfish a poca profundidad puede NO ver un sacrificio fuerte (p. ej. Bxf7+ en el Dragón Acelerado),
//   que sí aparece con una sola línea. Por eso, con --lineas>1 se hace además una pasada de control con una línea y se avisa si su jugada no estaba en la lista.
//   Variable STOCKFISH para apuntar a otro ejecutable.
import { spawn } from 'node:child_process';
import { Chess } from '../js/vendor/chess.js';

const RUTA = process.env.STOCKFISH
  ?? `${process.env.LOCALAPPDATA}\\Microsoft\\WinGet\\Packages\\Stockfish.Stockfish_Microsoft.Winget.Source_8wekyb3d8bbwe\\stockfish\\stockfish-windows-x86-64-universal.exe`;
const args = process.argv.slice(2);
const fen = args.find((a) => !a.startsWith('--'));
const opcion = (nombre, defecto) => Number(args.find((a) => a.startsWith(`--${nombre}=`))?.split('=')[1] ?? defecto);
if (!fen) { console.error('Uso: node tools/evaluar.mjs "<fen>" [--prof=16] [--lineas=3]'); process.exit(1); }
const turno = new Chess(fen).turn(); // lanza si el FEN es inválido

const motor = spawn(RUTA);
let mejores = new Map(); // multipv -> { texto, pv }
const pasadas = opcion('lineas', 3) > 1 ? [opcion('lineas', 3), 1] : [1]; // la última (1 línea) es el control
const jugadasMostradas = new Set();
let buffer = '';
motor.stdout.on('data', (trozo) => {
  buffer += trozo;
  const lineas = buffer.split(/\r?\n/);
  buffer = lineas.pop();
  for (const l of lineas) alLeer(l);
});
const enviar = (c) => motor.stdin.write(`${c}\n`);

function alLeer(l) {
  const m = l.match(/^info depth (\d+) .*?multipv (\d+) score (cp|mate) (-?\d+).* pv (.+)$/);
  if (m && !/(?:lower|upper)bound/.test(l)) { // las líneas con cota (ventana de aspiración) no son un resultado final
    const [, , k, tipo, n, pv] = m;
    const valor = Number(n) * (turno === 'w' ? 1 : -1); // siempre desde las blancas
    mejores.set(k, { texto: tipo === 'mate' ? `M${valor}` : (valor / 100).toFixed(2), pv: pv.split(' ').slice(0, 8) });
  }
  if (l.startsWith('bestmove')) {
    const esControl = pasadas.length === 1 && opcion('lineas', 3) > 1;
    for (const [k, { texto, pv }] of [...mejores].sort((a, b) => a[0] - b[0])) {
      const primera = sanes(pv).split(' ')[0];
      if (esControl && jugadasMostradas.has(primera)) continue; // ya salió en la lista de varias líneas
      if (esControl) console.log(`!  ${texto.padStart(6)}  ${sanes(pv)}   <- solo aparece con 1 línea: la mejor jugada se le escapó a MultiPV`);
      else console.log(`${k}. ${texto.padStart(6)}  ${sanes(pv)}`);
      jugadasMostradas.add(primera);
    }
    pasadas.shift();
    if (pasadas.length) buscar(); else enviar('quit');
  }
}

/** Pasa "e2e4 e7e5" a "e4 e5" (y falla en silencio con lo raro). */
function sanes(pv) {
  const c = new Chess(fen);
  const out = [];
  for (const u of pv) {
    try { out.push(c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] }).san); } catch { break; }
  }
  return out.join(' ');
}

function buscar() {
  mejores = new Map();
  enviar('ucinewgame'); // sin tabla hash heredada de la pasada anterior
  enviar(`setoption name MultiPV value ${pasadas[0]}`);
  enviar(`position fen ${fen}`);
  enviar(`go depth ${opcion('prof', 16)}`);
}
buscar();
