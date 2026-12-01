// Lista de archivos que el service worker guarda para funcionar sin conexión, más una versión calculada con su contenido.
// Se escribe en precache.json. Uso: node tools/precache.mjs   (la prueba tests/pwa.test.mjs avisa si quedó desactualizada)
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join, resolve, sep } from 'node:path';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
// Lo que la app necesita; tests, tools y capturas no viajan. De vendor/ solo la letra (39 KB): los motores pesan mucho y
// tienen su propia caché (primos-maia-v1), así que el resto de vendor/ queda fuera a propósito.
const CARPETAS = ['css', 'js', 'data', 'assets', 'vendor/nunito'];
const SUELTOS = ['index.html', 'manifest.json'];
const IGNORAR = /\.(md|map)$/i;
const ES_TEXTO = /\.(js|mjs|css|html|json|svg)$/i;

/** El contenido de un archivo para el hash: en los de texto, sin diferencias entre CRLF (Windows) y LF (Git, GitHub). */
async function contenido(ruta) {
  const datos = await readFile(join(RAIZ, ruta));
  return ES_TEXTO.test(ruta) ? datos.toString('utf8').replace(/\r\n/g, '\n') : datos;
}

async function recorrer(carpeta) {
  const salida = [];
  for (const e of await readdir(join(RAIZ, carpeta), { withFileTypes: true })) {
    const ruta = join(carpeta, e.name);
    if (e.isDirectory()) salida.push(...await recorrer(ruta));
    else if (!IGNORAR.test(e.name)) salida.push(ruta.split(sep).join('/'));
  }
  return salida;
}

/** { version, archivos }: rutas relativas a la raíz, ordenadas, y un hash corto de todo su contenido. */
export async function calcularPrecache() {
  const archivos = [...SUELTOS, ...(await Promise.all(CARPETAS.map(recorrer))).flat()].sort();
  const hash = createHash('sha256');
  for (const a of archivos) hash.update(a).update(await contenido(a));
  return { version: hash.digest('hex').slice(0, 12), archivos };
}

export const RUTA_PRECACHE = join(RAIZ, 'precache.json');
export const RUTA_SW = join(RAIZ, 'sw.js');
export const aTexto = (datos) => `${JSON.stringify(datos, null, 2)}\n`;

/** sw.js con la versión escrita en su línea marcada con `// @version` (así sus bytes cambian con cada versión del sitio). */
export const conVersion = (sw, version) => sw.replace(/^(const VERSION_DEL_SITIO = ')[^']*(';.*\/\/ @version)$/m, `$1${version}$2`);

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) { // solo al ejecutarlo, no al importarlo
  const datos = await calcularPrecache();
  await writeFile(RUTA_PRECACHE, aTexto(datos));
  await writeFile(RUTA_SW, conVersion(await readFile(RUTA_SW, 'utf8'), datos.version));
  console.log(`precache.json: ${datos.archivos.length} archivos, versión ${datos.version}`);
}
