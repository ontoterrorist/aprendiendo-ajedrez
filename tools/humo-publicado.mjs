// Prueba de la app ya publicada: abre la URL real en Chrome, mira la consola y el service worker, y la usa sin conexión.
// Uso: node tools/humo-publicado.mjs https://usuario.github.io/repo/
import { chromium } from 'playwright-core';

const url = process.argv[2];
if (!url) { console.log('Falta la URL.'); process.exit(1); }

const navegador = await chromium.launch({ channel: 'chrome' });
const contexto = await navegador.newContext({ viewport: { width: 390, height: 800 }, hasTouch: true });
const pagina = await contexto.newPage();
const problemas = [];
pagina.on('console', (m) => { if (['error', 'warning'].includes(m.type())) problemas.push(`consola ${m.type()}: ${m.text()}`); });
pagina.on('pageerror', (e) => problemas.push(`error de página: ${e.message}`));
pagina.on('response', (r) => { if (r.status() >= 400) problemas.push(`${r.status()} ${r.url()}`); });

try {
  await pagina.goto(url);
  await pagina.waitForSelector('.inicio', { timeout: 15000 }); // sin dirección abre la portada
  await pagina.goto(new URL('#/', url).href); // el mapa es #/
  await pagina.waitForSelector('.isla.abierta', { timeout: 15000 });
  await pagina.waitForFunction(() => navigator.serviceWorker.controller || navigator.serviceWorker.ready.then(() => true), null, { timeout: 15000 });
  await pagina.evaluate(() => navigator.serviceWorker.ready);
  await pagina.reload(); // ya controlado por el service worker
  await pagina.waitForSelector('.isla.abierta');
  await contexto.setOffline(true);
  await pagina.reload();
  await pagina.waitForSelector('.isla.abierta', { timeout: 15000 });
  console.log(`Publicada y funcionando (también sin conexión): ${await pagina.title()}`);
} catch (e) {
  problemas.push(`excepción: ${e.message.split('\n')[0]}`);
}
await navegador.close();
const reales = problemas.filter((p) => !/kaspersky/i.test(p));
if (reales.length) { console.log(`PROBLEMAS\n${reales.map((p) => `- ${p}`).join('\n')}`); process.exit(1); }
