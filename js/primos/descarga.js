// Descarga los archivos pesados de los primos a una caché propia (Cache API), con progreso por bytes leídos.
// El progreso no depende de Content-Length: el servidor puede comprimir y no decir cuánto mide, así que se cuenta lo
// recibido contra los bytes conocidos de cada archivo (archivos.js). Un archivo solo se guarda cuando llegó entero,
// así que una descarga cortada se retoma sin repetir lo que ya estaba.
import { NOMBRE_CACHE, sumaBytes } from './archivos.js';

export const abrirCache = () => caches.open(NOMBRE_CACHE);

/** Los archivos que todavía no están guardados. */
export async function archivosFaltantes(archivos, cache) {
  const faltan = [];
  for (const a of archivos) if (!(await cache.match(a.url))) faltan.push(a);
  return faltan;
}

/** Trae un archivo contando bytes, y lo devuelve como Response lista para guardar. */
async function traer(archivo, red, alBytes) {
  const respuesta = await red(archivo.url);
  if (!respuesta.ok) throw new Error(`${archivo.id}: HTTP ${respuesta.status}`);
  const trozos = [];
  const lector = respuesta.body?.getReader();
  if (lector) {
    for (;;) {
      const { done, value } = await lector.read();
      if (done) break;
      trozos.push(value);
      alBytes(value.byteLength);
    }
  } else { // sin streaming (navegador viejo): se lee de una vez
    const todo = new Uint8Array(await respuesta.arrayBuffer());
    trozos.push(todo);
    alBytes(todo.byteLength);
  }
  const tipo = respuesta.headers.get('content-type');
  return new Response(new Blob(trozos), tipo ? { headers: { 'content-type': tipo } } : undefined);
}

/**
 * @param {{id:string, url:string, bytes:number}[]} archivos
 * @param {{cache:Cache, red?:typeof fetch, alProgreso?:(p:{hecho:number, total:number, fraccion:number})=>void}} o
 * @returns {Promise<void>}  rechaza si algún archivo falla (los que ya llegaron quedan guardados)
 */
export async function descargar(archivos, { cache, red = (url) => fetch(url), alProgreso = () => {} }) {
  const faltan = await archivosFaltantes(archivos, cache);
  const total = sumaBytes(faltan);
  let hecho = 0;
  const avisar = () => alProgreso({ hecho, total, fraccion: total ? Math.min(1, hecho / total) : 1 });
  avisar();
  for (const archivo of faltan) {
    const antes = hecho;
    const respuesta = await traer(archivo, red, (n) => { hecho += n; avisar(); });
    await cache.put(archivo.url, respuesta);
    hecho = antes + archivo.bytes; // si el servidor mandó un tamaño distinto al esperado, la barra no se desfasa
    avisar();
  }
}
