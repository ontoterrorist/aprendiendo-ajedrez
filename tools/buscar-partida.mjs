// Busca partidas en los PGN de la carpeta de ajedrez de Eric y las imprime con sus jugadas ya normalizadas.
// Sirve para escribir lecciones con jugadas reales y no de memoria.
// Uso: node tools/buscar-partida.mjs <apellido1> [apellido2] [--anio=1858] [--max=3] [--raiz=<carpeta>] [--lista]
//   Los apellidos no distinguen mayusculas ni acentos y pueden ir en cualquier orden (blancas o negras).
//   --lista: solo muestra las cabeceras (evento, fecha, resultado, largo) de todas las que coinciden, sin jugadas; sirve para elegir.
//   La primera vez crea un indice (~1 minuto); despues responde casi al instante (ver pgn-comun.mjs).
import { Chess } from '../js/vendor/chess.js';
import { RAIZ_POR_DEFECTO, cargarIndice, coincide, normalizar, textoDePartida } from './pgn-comun.mjs';

const args = process.argv.slice(2);
const opcion = (nombre, defecto) => args.find((a) => a.startsWith(`--${nombre}=`))?.split('=')[1] ?? defecto;
const nombres = args.filter((a) => !a.startsWith('--')).map(normalizar);
const anio = opcion('anio', '');
const maximo = Number(opcion('max', 3));
const soloLista = args.includes('--lista');

/** Devuelve las jugadas en SAN limpias (sin comentarios ni variantes) o null si el PGN no se puede leer. */
function jugadasDe(pgn) {
  try {
    const chess = new Chess();
    chess.loadPgn(pgn);
    return chess.history();
  } catch { return null; }
}

const indice = await cargarIndice(opcion('raiz', RAIZ_POR_DEFECTO));
const vistas = new Set();
let halladas = 0;
for (const p of indice.partidas.filter((x) => coincide(x, nombres, anio))) {
  const pgn = await textoDePartida(indice, p);
  const jugadas = jugadasDe(pgn);
  if (!jugadas?.length) continue;
  const clave = jugadas.join(' ');
  if (vistas.has(clave)) continue; // la misma partida con otro encabezado
  vistas.add(clave);
  console.log(`\n=== ${p.b} - ${p.n2} | ${p.e} | ${p.f} | ${p.r} | ${jugadas.length} plies`);
  if (!soloLista) {
    console.log(`    (${indice.archivos[p.a]})`);
    console.log(jugadas.map((j, i) => (i % 2 ? j : `${i / 2 + 1}.${j}`)).join(' '));
  }
  if (++halladas >= maximo) break;
}
if (!halladas) console.log('Sin resultados.');
