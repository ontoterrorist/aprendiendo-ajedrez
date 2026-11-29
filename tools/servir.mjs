// Servidor estático mínimo para probar en local: node tools/servir.mjs [puerto]
// (Los módulos ES no se cargan desde file://, así que hace falta un servidor.)
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = resolve(fileURLToPath(new URL('..', import.meta.url)));
const TIPOS = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.wasm': 'application/wasm',
};

/** `prefijo`: sirve la app bajo una subcarpeta, como en usuario.github.io/repo/ (por ejemplo '/repo'). */
export function iniciarServidor(puerto = 0, prefijo = '', cabeceras = {}) {
  const servidor = http.createServer(async (req, res) => {
    try {
      let ruta = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      if (prefijo) {
        if (!ruta.startsWith(`${prefijo}/`)) throw new Error('fuera del prefijo');
        ruta = ruta.slice(prefijo.length);
      }
      if (ruta.endsWith('/')) ruta += 'index.html';
      const archivo = normalize(join(RAIZ, ruta));
      if (!archivo.startsWith(RAIZ)) throw new Error('fuera de la raíz');
      const datos = await readFile(archivo);
      res.writeHead(200, { 'Content-Type': TIPOS[extname(archivo)] ?? 'application/octet-stream', 'Cache-Control': 'no-store', ...cabeceras });
      res.end(datos);
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('No encontrado');
    }
  });
  return new Promise((ok) => servidor.listen(puerto, '127.0.0.1', () => ok({ servidor, url: `http://127.0.0.1:${servidor.address().port}${prefijo}` })));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { url } = await iniciarServidor(Number(process.argv[2] ?? 8080));
  console.log(`Aprendiendo Ajedrez en ${url}  (Ctrl+C para parar)`);
}
