// Busca partidas en los PGN de la carpeta de ajedrez de Eric y las imprime con sus jugadas ya normalizadas.
// Sirve para escribir lecciones con jugadas reales y no de memoria.
// Uso: node tools/buscar-partida.mjs <apellido1> <apellido2> [--anio=1858] [--max=3] [--raiz=<carpeta>]
//   Los apellidos no distinguen mayusculas ni acentos y pueden ir en cualquier orden (blancas o negras).
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { Chess } from '../js/vendor/chess.js';

const RAIZ_POR_DEFECTO = process.env.AJEDREZ_RAIZ ?? `${process.env.USERPROFILE}/OneDrive/Desktop/Ajedrez`;
const args = process.argv.slice(2);
const opcion = (nombre, defecto) => args.find((a) => a.startsWith(`--${nombre}=`))?.split('=')[1] ?? defecto;
const nombres = args.filter((a) => !a.startsWith('--')).map(normalizar);
const anio = opcion('anio', '');
const maximo = Number(opcion('max', 3));
const raiz = opcion('raiz', RAIZ_POR_DEFECTO);

function normalizar(t) { return t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); }

async function* archivosPgn(carpeta) {
  for (const e of await readdir(carpeta, { withFileTypes: true }).catch(() => [])) {
    const ruta = join(carpeta, e.name);
    if (e.isDirectory()) yield* archivosPgn(ruta);
    else if (/\.pgn$/i.test(e.name)) yield ruta;
  }
}

const cabecera = (texto, etiqueta) => texto.match(new RegExp(`\\[${etiqueta} "([^"]*)"\\]`))?.[1] ?? '';

/** Parte un archivo PGN en partidas: cada una empieza en un "[Event". */
const partidas = (texto) => texto.split(/\r?\n(?=\[Event )/).filter((p) => p.includes('[Event '));

/** Devuelve las jugadas en SAN limpias (sin comentarios ni variantes) o null si el PGN no se puede leer. */
function jugadasDe(pgn) {
  try {
    const chess = new Chess();
    chess.loadPgn(pgn);
    return chess.history();
  } catch { return null; }
}

const vistas = new Set();
let halladas = 0;
for await (const ruta of archivosPgn(raiz)) {
  const texto = await readFile(ruta, 'utf8').catch(() => '');
  if (!normalizar(texto).includes(nombres[0] ?? '')) continue; // filtro barato antes de partir el archivo
  for (const p of partidas(texto)) {
    const blancas = normalizar(cabecera(p, 'White'));
    const negras = normalizar(cabecera(p, 'Black'));
    if (!nombres.every((n) => blancas.includes(n) || negras.includes(n))) continue;
    if (anio && !cabecera(p, 'Date').startsWith(anio) && !cabecera(p, 'Event').includes(anio)) continue;
    const jugadas = jugadasDe(p);
    if (!jugadas?.length) continue;
    const clave = jugadas.join(' ');
    if (vistas.has(clave)) continue; // la misma partida suele estar en varios cursos
    vistas.add(clave);
    console.log(`\n=== ${cabecera(p, 'White')} - ${cabecera(p, 'Black')} | ${cabecera(p, 'Event')} | ${cabecera(p, 'Date')} | ${cabecera(p, 'Result')} | ${jugadas.length} jugadas`);
    console.log(`    (${ruta})`);
    console.log(jugadas.map((j, i) => (i % 2 ? j : `${i / 2 + 1}.${j}`)).join(' '));
    if (++halladas >= maximo) process.exit(0);
  }
}
if (!halladas) console.log('Sin resultados.');
