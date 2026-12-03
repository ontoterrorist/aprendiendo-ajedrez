// Explorador de aperturas sobre los PGN de la carpeta de ajedrez de Eric (como el explorador de Lichess, pero con sus propios archivos).
// Uso: node tools/explorar-apertura.mjs "<jugadas iniciales>" [--ruta=<regex sobre la ruta del archivo>] [--evento=<regex>] [--partidas=N] [--largo=24] [--arbol=0] [--raiz=<carpeta>]
//   node tools/explorar-apertura.mjs "e4 e5 Nf3 Nc6 Bb5" --ruta="Ruy Lopez"      -> que se juega despues, con conteos
//   node tools/explorar-apertura.mjs "e4 e5 Nf3 Nc6 Bb5 a6" --ruta="Ruy" --partidas=3 -> ademas imprime 3 partidas que empiezan asi
// Lee la linea principal y TAMBIEN las variantes entre parentesis de cada capitulo (los cursos de Chessable guardan ahi la teoria); ignora comentarios y NAGs.
// Cada partida cuenta una vez por jugada siguiente. Sin prefijo ("") cuenta las primeras jugadas. De cada partida que coincide se muestra la linea mas larga.
import { readFile } from 'node:fs/promises';
import { RAIZ_POR_DEFECTO, archivosPgn, cabecera, partidasDe } from './pgn-comun.mjs';

const args = process.argv.slice(2);
const opcion = (nombre, defecto) => args.find((a) => a.startsWith(`--${nombre}=`))?.slice(nombre.length + 3) ?? defecto;
const prefijo = limpiarSan(args.find((a) => !a.startsWith('--')) ?? '');
const filtroRuta = new RegExp(opcion('ruta', '.'), 'i');
const filtroEvento = new RegExp(opcion('evento', '.'), 'i');
const maxPartidas = Number(opcion('partidas', 0));
const largo = Number(opcion('largo', 24));

/** "1. e4 e5 2.Nf3" -> ['e4','e5','Nf3'] (sin numeros, jaques ni signos de calidad). */
function limpiarSan(texto) {
  return texto.replace(/\d+\.(\.\.)?/g, ' ').split(/\s+/).map((t) => t.replace(/[+#!?]/g, '')).filter(Boolean);
}

/**
 * Todas las lineas de una partida PGN en SAN, la principal primero y despues cada variante (con las jugadas previas a la bifurcacion).
 * Quita cabeceras, comentarios, NAGs y el resultado.
 */
function lineasDe(pgn) {
  const t = pgn.replace(/^\[.*\]\s*$/gm, '').replace(/\{[^}]*\}/g, ' ').replace(/;[^\n]*/g, ' ').replace(/\$\d+/g, ' ');
  const fichas = t.match(/\(|\)|[^\s()]+/g) ?? [];
  const lineas = [];
  let pos = 0;
  /** Lee jugadas hasta el ")" que cierra este nivel; `base` son las jugadas anteriores a la bifurcacion. */
  const leer = (base) => {
    const actual = [...base];
    lineas.push(actual);
    while (pos < fichas.length) {
      const f = fichas[pos++];
      if (f === ')') break;
      if (f === '(') { leer(actual.slice(0, -1)); continue; }
      actual.push(...limpiarSan(f).filter((m) => !/^(1-0|0-1|1\/2-1\/2|\*)$/.test(m)));
    }
  };
  leer([]);
  return lineas;
}

const siguientes = new Map(); // jugada -> cuantas lineas la juegan
const muestras = [];
let coinciden = 0;
for await (const ruta of archivosPgn(opcion('raiz', RAIZ_POR_DEFECTO))) {
  if (!filtroRuta.test(ruta)) continue;
  const texto = await readFile(ruta, 'utf8').catch(() => '');
  for (const pgn of partidasDe(texto)) {
    if (!filtroEvento.test(cabecera(pgn, 'Event'))) continue;
    const buenas = lineasDe(pgn).filter((j) => j.length >= prefijo.length && prefijo.every((m, i) => m === j[i]));
    if (!buenas.length) continue;
    coinciden += 1;
    for (const sig of new Set(buenas.map((j) => j[prefijo.length]).filter(Boolean))) siguientes.set(sig, (siguientes.get(sig) ?? 0) + 1);
    if (muestras.length < maxPartidas) muestras.push({ ruta, pgn, jugadas: buenas.reduce((a, b) => (b.length > a.length ? b : a)) });
  }
}

console.log(`Prefijo: ${prefijo.join(' ') || '(inicio)'} | ${coinciden} lineas coinciden`);
if (opcion('arbol', '1') !== '0') for (const [m, n] of [...siguientes].sort((a, b) => b[1] - a[1]).slice(0, 12)) console.log(`  ${String(n).padStart(5)}  ${m}`);
for (const { ruta, pgn, jugadas } of muestras) {
  const [b, n2, e] = ['White', 'Black', 'Event'].map((c) => cabecera(pgn, c));
  console.log(`\n=== ${b} - ${n2} | ${e} | ${ruta.split(/[\\/]/).slice(-2).join('/')}`);
  console.log(jugadas.slice(0, largo).map((j, i) => (i % 2 ? j : `${i / 2 + 1}.${j}`)).join(' '));
}
