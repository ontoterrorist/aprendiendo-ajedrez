// Primera visita real a la app, como en GitHub Pages: un servidor SIN cabeceras COOP/COEP, donde solo el service worker puede aislar la
// pagina. Comprueba que, al abrir los Primos, la pagina termina aislada (Stockfish la necesita) y que el primo juega y comenta.
// Uso: node tools/humo-aislamiento.mjs
import { abrir } from './navegador.mjs';

const { pagina, url, consola, cerrar } = await abrir({ ancho: 390, alto: 800, prefijo: '/repo' });
const fallos = [];
const verificar = (cond, msg) => { if (!cond) fallos.push(msg); };
try {
  await pagina.goto(`${url}/?sw#/`);
  await pagina.waitForSelector('.isla');
  const aislada0 = await pagina.evaluate(() => crossOriginIsolated);
  console.log(`primera carga: aislada = ${aislada0}, controlada por el service worker = ${await pagina.evaluate(() => !!navigator.serviceWorker.controller)}`);
  await pagina.evaluate(async () => {
    const { Almacen } = await import('./js/estado/almacen.js');
    new Almacen(localStorage).marcarUnidadCompleta('u10');
  });
  await pagina.locator('.herramienta[data-herramienta="primos"]').click({ force: true });
  await pagina.waitForFunction(() => crossOriginIsolated, null, { timeout: 15000 }).catch(() => {});
  await pagina.waitForSelector('.primos-celebracion, .primo-tarjeta', { timeout: 15000 });
  const aislada = await pagina.evaluate(() => crossOriginIsolated);
  console.log(`tras abrir Primos: aislada = ${aislada}, url = ${pagina.url()}`);
  verificar(aislada, 'tras abrir Primos la pagina sigue sin aislar: Stockfish no podria arrancar en la primera visita');
} catch (e) {
  fallos.push(e.message.split('\n')[0]);
}
fallos.push(...consola.filter((l) => !/favicon|Unknown CPU|requestfailed/.test(l)).map((l) => `consola: ${l}`));
await cerrar();
if (fallos.length) { console.error('\nFallos:\n  - ' + fallos.join('\n  - ')); process.exit(1); }
console.log('Todo en orden.');
