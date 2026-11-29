import { test } from 'node:test';
import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { ARCHIVOS_MAIA, archivosStockfish, sumaBytes } from '../js/primos/archivos.js';
import { archivosFaltantes, descargar } from '../js/primos/descarga.js';

// Una caché y una "red" de mentira: la red entrega los bytes que cada archivo declara, en trozos de 1000.
const cacheFalsa = () => {
  const mapa = new Map();
  return { mapa, match: async (url) => mapa.get(url), put: async (url, r) => { mapa.set(url, r); } };
};
const redFalsa = (fallar = []) => async (url) => {
  const archivo = [...ARCHIVOS_FALSOS].find((a) => a.url === url);
  if (fallar.includes(archivo.id)) return new Response('no', { status: 500 });
  const cuerpo = new Uint8Array(archivo.bytes);
  const trozos = new ReadableStream({
    start(c) { for (let i = 0; i < cuerpo.length; i += 1000) c.enqueue(cuerpo.slice(i, i + 1000)); c.close(); },
  });
  return new Response(trozos, { headers: { 'content-type': 'application/wasm' } }); // sin Content-Length, como en GitHub Pages
};
const ARCHIVOS_FALSOS = [
  { id: 'a', url: 'https://x/a', bytes: 2500 },
  { id: 'b', url: 'https://x/b', bytes: 3000 },
  { id: 'c', url: 'https://x/c', bytes: 500 },
];

test('los bytes declarados coinciden con los archivos de vendor/', () => {
  for (const a of [...ARCHIVOS_MAIA, ...archivosStockfish(false), ...archivosStockfish(true)]) {
    assert.equal(statSync(fileURLToPath(a.url)).size, a.bytes, a.id);
  }
});

test('Maia pesa unos 58 MB y Stockfish menos de 2 MB', () => {
  assert.ok(Math.abs(sumaBytes(ARCHIVOS_MAIA) - 57.6e6) < 1e6);
  assert.ok(sumaBytes(archivosStockfish(true)) < 2e6);
  assert.ok(sumaBytes(archivosStockfish(false)) < 2e6);
});

test('descargar avisa el progreso sin Content-Length, sube siempre y termina en 1', async () => {
  const cache = cacheFalsa();
  const avisos = [];
  await descargar(ARCHIVOS_FALSOS, { cache, red: redFalsa(), alProgreso: (p) => avisos.push(p) });
  assert.equal(avisos.at(-1).fraccion, 1);
  assert.equal(avisos.at(-1).total, 6000);
  for (let i = 1; i < avisos.length; i += 1) assert.ok(avisos[i].fraccion >= avisos[i - 1].fraccion);
  assert.equal(cache.mapa.size, 3);
  assert.equal(cache.mapa.get('https://x/a').headers.get('content-type'), 'application/wasm');
  assert.equal((await cache.mapa.get('https://x/b').arrayBuffer()).byteLength, 3000);
});

test('lo que ya está guardado no se vuelve a bajar', async () => {
  const cache = cacheFalsa();
  await cache.put('https://x/a', new Response('listo'));
  assert.deepEqual((await archivosFaltantes(ARCHIVOS_FALSOS, cache)).map((a) => a.id), ['b', 'c']);
  const avisos = [];
  await descargar(ARCHIVOS_FALSOS, { cache, red: redFalsa(), alProgreso: (p) => avisos.push(p) });
  assert.equal(avisos.at(-1).total, 3500);
  assert.equal(await (await cache.match('https://x/a')).text(), 'listo');
});

test('si un archivo falla, rechaza y los que ya llegaron quedan guardados para retomar', async () => {
  const cache = cacheFalsa();
  await assert.rejects(descargar(ARCHIVOS_FALSOS, { cache, red: redFalsa(['b']) }), /HTTP 500/);
  assert.deepEqual([...cache.mapa.keys()], ['https://x/a']);
  await descargar(ARCHIVOS_FALSOS, { cache, red: redFalsa() }); // al reintentar solo baja lo que falta
  assert.equal(cache.mapa.size, 3);
});

test('con todo guardado no hay nada que bajar y la barra marca 100 %', async () => {
  const cache = cacheFalsa();
  await descargar(ARCHIVOS_FALSOS, { cache, red: redFalsa() });
  const avisos = [];
  await descargar(ARCHIVOS_FALSOS, { cache, red: redFalsa(), alProgreso: (p) => avisos.push(p) });
  assert.deepEqual(avisos, [{ hecho: 0, total: 0, fraccion: 1 }]);
});
