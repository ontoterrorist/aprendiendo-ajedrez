// Evalúa una posición con el Stockfish instalado (el mismo de ..\analizar.py). Para comprobar lo que Capi dice en una lección.
// Uso: node tools/evaluar.mjs "<fen>" [--prof=16] [--lineas=3]
//   Imprime las mejores jugadas con su valoración en peones desde el punto de vista de las BLANCAS (+ = mejor para blancas; M3 = mate en 3).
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
const mejores = new Map(); // multipv -> { valor, jugadas }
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
  if (m) {
    const [, , k, tipo, n, pv] = m;
    const valor = Number(n) * (turno === 'w' ? 1 : -1); // siempre desde las blancas
    mejores.set(k, { texto: tipo === 'mate' ? `M${valor}` : (valor / 100).toFixed(2), pv: pv.split(' ').slice(0, 8) });
  }
  if (l.startsWith('bestmove')) {
    for (const [k, { texto, pv }] of [...mejores].sort((a, b) => a[0] - b[0])) console.log(`${k}. ${texto.padStart(6)}  ${sanes(pv)}`);
    enviar('quit');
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

enviar(`setoption name MultiPV value ${opcion('lineas', 3)}`);
enviar(`position fen ${fen}`);
enviar(`go depth ${opcion('prof', 16)}`);
