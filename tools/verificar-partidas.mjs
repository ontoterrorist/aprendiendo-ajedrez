// Comprueba de una vez qué partidas de una lista existen en los PGN de Eric.
// Uso: node tools/verificar-partidas.mjs <lista.txt> [--raiz=<carpeta>]
//   Cada línea de la lista: "apellido1 apellido2 año" (sin acentos; el año es opcional). Imprime cuántas coinciden y la primera
//   (evento, fecha, resultado), o "NO HAY". Sirve para elegir partidas antes de escribir lecciones con buscar-partida.mjs.
import { readFile } from 'node:fs/promises';
import { RAIZ_POR_DEFECTO, cargarIndice, coincide, normalizar } from './pgn-comun.mjs';

const args = process.argv.slice(2);
const raiz = args.find((a) => a.startsWith('--raiz='))?.split('=')[1] ?? RAIZ_POR_DEFECTO;
const lineas = (await readFile(args.find((a) => !a.startsWith('--')), 'utf8')).split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
const indice = await cargarIndice(raiz);

for (const linea of lineas) {
  const [a, b, anio = ''] = linea.split(/\s+/);
  const halladas = indice.partidas.filter((p) => coincide(p, [normalizar(a), normalizar(b)], anio));
  const primera = halladas[0];
  console.log(`${primera ? 'ok ' : 'NO '} ${linea.padEnd(28)} ${primera ? `${halladas.length} | ${primera.b} - ${primera.n2} | ${primera.e} | ${primera.f} | ${primera.r}` : 'NO HAY'}`);
}
