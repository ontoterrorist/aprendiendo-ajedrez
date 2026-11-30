// Prueba de la PWA en Chrome: instala el service worker bajo /repo/ (como en GitHub Pages), corta la red y abre la app.
// Uso: node tools/humo-pwa.mjs
import { readFile } from 'node:fs/promises';
import { abrir } from './navegador.mjs';

const PREFIJO = '/repo';
const fallos = [];
const verificar = (ok, mensaje) => { if (!ok) fallos.push(mensaje); };

const { archivos } = JSON.parse(await readFile(new URL('../precache.json', import.meta.url), 'utf8'));
const { pagina, contexto, url, consola, cerrar } = await abrir({ prefijo: PREFIJO });
const peticiones = [];
pagina.on('request', (r) => peticiones.push(r.url()));

try {
  // 1. Primera visita con conexión: el service worker se instala y guarda todo.
  await pagina.goto(`${url}/?sw#/`); // el mapa; sin dirección abre la portada
  await pagina.waitForSelector('.isla.abierta');
  await pagina.evaluate(() => navigator.serviceWorker.ready);
  await pagina.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 10000 });
  const alcance = await pagina.evaluate(async () => (await navigator.serviceWorker.getRegistration()).scope);
  verificar(alcance === `${url}/`, `el alcance del service worker es ${alcance} y se esperaba ${url}/`);

  const guardado = await pagina.evaluate(async () => {
    const nombres = (await caches.keys()).filter((n) => n.startsWith('aprendiendo-ajedrez-'));
    const cache = nombres.length ? await caches.open(nombres[0]) : null;
    return { nombres, entradas: cache ? (await cache.keys()).length : 0 };
  });
  verificar(guardado.nombres.length === 1, `debería haber 1 caché de la app y hay ${guardado.nombres.length}`);
  verificar(guardado.entradas === archivos.length + 1, `el caché tiene ${guardado.entradas} entradas y se esperaban ${archivos.length + 1}`);

  // 2. Sin conexión: recargar y usar la app, incluso una lección que no se había abierto antes.
  await contexto.setOffline(true);
  await pagina.reload();
  await pagina.waitForSelector('.isla.abierta', { timeout: 10000 });
  verificar((await pagina.title()) === 'Aprendiendo Ajedrez', 'sin conexi\u00f3n la p\u00e1gina no carg\u00f3 con su t\u00edtulo');
  await pagina.locator('.isla[data-unidad="u01"]').click();
  await pagina.waitForSelector('.portada-titulo', { timeout: 10000 });
  verificar(/El tablero/i.test(await pagina.locator('.portada-titulo').innerText()), 'sin conexi\u00f3n la unidad 1 no abri\u00f3');
  await pagina.waitForSelector('.avatar svg');

  // 3. Nada sali\u00f3 de la carpeta de la app (ni a otro sitio ni a la ra\u00edz del servidor).
  // (Un antivirus del equipo de pruebas inyecta sus propios scripts en la página: no son de la app y se ignoran.)
  const afuera = peticiones.filter((u) => !u.startsWith(`${url}/`) && !u.startsWith('data:') && !u.startsWith('blob:') && !/kaspersky/i.test(u));
  verificar(!afuera.length, `peticiones fuera de la app: ${afuera.join(', ')}`);
} catch (e) {
  fallos.push(`excepci\u00f3n: ${e.message.split('\n')[0]}`);
}
fallos.push(...consola.map((l) => `consola: ${l}`));
await cerrar();

if (fallos.length) {
  console.log(`FALLA la PWA\n${fallos.map((f) => `- ${f}`).join('\n')}`);
  process.exit(1);
}
console.log(`PWA en orden: ${archivos.length} archivos guardados, funciona sin conexi\u00f3n bajo ${PREFIJO}/`);
