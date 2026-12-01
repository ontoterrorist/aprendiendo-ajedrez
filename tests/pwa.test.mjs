// La app instalable y sin conexión: manifiesto, service worker y lista de archivos guardados.
import test from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { calcularPrecache, RUTA_PRECACHE } from '../tools/precache.mjs';

const leer = (ruta) => readFile(new URL(`../${ruta}`, import.meta.url), 'utf8');
const existe = (ruta) => access(new URL(`../${ruta}`, import.meta.url)).then(() => true, () => false);

test('precache.json está al día (si falla: node tools/precache.mjs)', async () => {
  const guardado = JSON.parse(await readFile(RUTA_PRECACHE, 'utf8'));
  const actual = await calcularPrecache();
  assert.deepEqual(guardado, actual);
});

test('sw.js lleva la misma versión que precache.json (si no, el navegador nunca actualiza el worker; si falla: node tools/precache.mjs)', async () => {
  const { version } = JSON.parse(await readFile(RUTA_PRECACHE, 'utf8'));
  assert.match(await leer('sw.js'), new RegExp(`const VERSION_DEL_SITIO = '${version}';`));
});

test('la lista guarda lo imprescindible y deja fuera pruebas y herramientas', async () => {
  const { archivos } = await calcularPrecache();
  for (const a of ['index.html', 'manifest.json', 'js/app.js', 'js/vendor/chess.js', 'css/base.css', 'data/lecciones/u15.js', 'assets/icono.svg']) {
    assert.ok(archivos.includes(a), `falta ${a}`);
  }
  assert.ok(!archivos.some((a) => /^(tests|tools|node_modules|capturas)\//.test(a)), 'no deben viajar tests ni tools');
  assert.ok(!archivos.includes('sw.js'), 'el service worker no se guarda a sí mismo: el navegador lo revisa aparte');
});

test('ni Maia-3, ni ONNX Runtime ni Stockfish viajan en el precache: se bajan al usarlos (js/primos/descarga.js)', async () => {
  const { archivos } = await calcularPrecache();
  const deVendor = archivos.filter((a) => a.startsWith('vendor/'));
  assert.ok(deVendor.every((a) => a.startsWith('vendor/nunito/')), `de vendor/ solo la letra puede entrar al precache: ${deVendor.join(', ')}`);
  assert.ok(deVendor.some((a) => a.endsWith('.woff2')), 'la letra Nunito debe estar en el precache (si no, sin conexion se ve otra)');
  assert.ok(!archivos.some((a) => /\.(onnx|nnue)$/.test(a) || /(ort|sf_19).*\.wasm$/.test(a)), 'modelo o motor pesado en el precache');
  for (const a of ['js/primos/maia.worker.js', 'js/primos/stockfish.worker.js', 'data/primos.js', 'data/primos/pupi.js', 'assets/primos/pupi-reposo.png']) {
    assert.ok(archivos.includes(a), `falta ${a}`); // el código y el arte sí: pesan poco y la pantalla debe abrir sin conexión
  }
});

test('el service worker pone las cabeceras de aislamiento que necesita Stockfish', async () => {
  const sw = await leer('sw.js');
  assert.match(sw, /Cross-Origin-Opener-Policy.*same-origin/);
  assert.match(sw, /Cross-Origin-Embedder-Policy.*require-corp/);
});

test('toda unidad disponible tiene su archivo guardado en la lista', async () => {
  const { UNIDADES } = await import('../data/unidades.js');
  const { archivos } = await calcularPrecache();
  for (const u of UNIDADES.filter((x) => x.disponible)) assert.ok(archivos.includes(`data/lecciones/${u.id}.js`), u.id);
});

test('el manifiesto usa rutas relativas y sus iconos existen', async () => {
  const m = JSON.parse(await leer('manifest.json'));
  assert.equal(m.start_url, './');
  assert.equal(m.scope, './');
  assert.ok(m.name && m.short_name && m.display === 'standalone');
  assert.ok(m.icons.some((i) => i.sizes === '192x192') && m.icons.some((i) => i.sizes === '512x512'), 'Chrome pide 192 y 512');
  assert.ok(m.icons.some((i) => i.purpose === 'maskable'));
  for (const i of m.icons) {
    assert.ok(!i.src.startsWith('/') && !/^https?:/.test(i.src), `ruta no relativa: ${i.src}`);
    assert.ok(await existe(i.src), `no existe ${i.src}`);
  }
});

test('index.html enlaza el manifiesto con ruta relativa y no carga nada de fuera', async () => {
  const html = await leer('index.html');
  assert.match(html, /<link rel="manifest" href="manifest\.json">/);
  assert.ok(!/(src|href)="(https?:)?\/\//.test(html), 'recurso externo o ruta absoluta en index.html');
});

test('el service worker no usa rutas absolutas ni recursos externos', async () => {
  const sw = await leer('sw.js');
  assert.ok(!/https?:\/\//.test(sw), 'URL absoluta en sw.js');
  assert.ok(!/['"`]\/[a-z]/i.test(sw), 'ruta que empieza con / en sw.js: se rompería bajo /repo/');
  assert.match(sw, /self\.registration\.scope/);
});

test('el registro del service worker usa ruta relativa y la app lo invoca', async () => {
  assert.match(await leer('js/pwa.js'), /serviceWorker\.register\('sw\.js'/);
  assert.match(await leer('js/app.js'), /registrarServiceWorker\(\)/);
});
