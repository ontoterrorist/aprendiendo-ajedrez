// Mide cuanto tarda en cargar la app, como en un celular con red lenta: peticiones, bytes, cascada de modulos y tiempos.
// Uso: node tools/medir-carga.mjs <url|local> [--red=4g|3g|rapida] [--veces=3] [--cpu=4] [--detalle]
//   "local" levanta el servidor de tools/servir.mjs (sin compresion: los bytes salen mayores que en GitHub Pages; los tiempos y las peticiones valen).
//   Primera visita: contexto nuevo (sin cache ni service worker). Visita repetida: la misma pagina recargada, ya con el service worker.
import { chromium } from 'playwright-core';
import { iniciarServidor } from './servir.mjs';

const arg = (n, def) => process.argv.find((a) => a.startsWith(`--${n}=`))?.split('=')[1] ?? def;
const pedida = process.argv.slice(2).find((a) => !a.startsWith('--'));
if (!pedida) { console.error('Falta la URL (o "local").'); process.exit(1); }
const local = pedida === 'local' ? await iniciarServidor(0, '', {}) : null;
const url = local ? `${local.url}/?sw` : pedida; // en local el service worker se activa con ?sw
const REDES = { // latencia en ms, y bytes por segundo (bajada y subida)
  '4g': { latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 },
  '3g': { latency: 300, downloadThroughput: (400 * 1024) / 8, uploadThroughput: (400 * 1024) / 8 },
  rapida: { latency: 20, downloadThroughput: (20 * 1024 * 1024) / 8, uploadThroughput: (10 * 1024 * 1024) / 8 },
};
const red = REDES[arg('red', '4g')];
const veces = Number(arg('veces', 3));
const cpu = Number(arg('cpu', 4));
const DETALLE = process.argv.includes('--detalle');
const mediana = (xs) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];

async function una(navegador, repetida) {
  const contexto = await navegador.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, locale: 'es-CL' });
  const pagina = await contexto.newPage();
  const cdp = await contexto.newCDPSession(pagina);
  const preparar = async () => {
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions', { offline: false, ...red });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu });
  };
  if (repetida) { // calentar sin limites: dejar el service worker instalado y todo guardado
    await pagina.goto(url);
    await pagina.waitForSelector('.inicio, .mapa', { timeout: 60000 });
    await pagina.evaluate(() => navigator.serviceWorker?.ready);
    await pagina.waitForTimeout(4000);
  }
  await preparar();
  await pagina.addInitScript(() => {
    window.__marcas = {};
    new PerformanceObserver((l) => l.getEntries().forEach((e) => { window.__marcas[e.name] = e.startTime; })).observe({ type: 'paint', buffered: true });
    new PerformanceObserver((l) => { const e = l.getEntries().at(-1); window.__marcas.lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
  });
  const t0 = Date.now();
  await (repetida ? pagina.reload() : pagina.goto(url));
  await pagina.waitForSelector('.inicio .inicio-botones', { state: 'visible', timeout: 90000 });
  const util = Date.now() - t0; // portada con sus botones a la vista
  // la primera visita recarga sola cuando el service worker toma el control: se espera a que se asiente
  await pagina.waitForTimeout(repetida ? 1500 : 6000);
  const datos = await pagina.evaluate(() => ({
    marcas: window.__marcas,
    recursos: performance.getEntriesByType('resource').map((r) => ({ n: r.name, t: r.startTime, f: r.responseEnd, b: r.transferSize || r.encodedBodySize || 0, tipo: r.initiatorType })),
    nav: (() => { const n = performance.getEntriesByType('navigation')[0]; return { dcl: n.domContentLoadedEventEnd, carga: n.loadEventEnd }; })(),
  }));
  await contexto.close();
  return { util, ...datos };
}

const navegador = await chromium.launch({ channel: 'chrome' });
for (const repetida of [false, true]) {
  const corridas = [];
  for (let i = 0; i < veces; i++) corridas.push(await una(navegador, repetida));
  const c = corridas.sort((a, b) => a.util - b.util)[Math.floor(corridas.length / 2)];
  const js = c.recursos.filter((r) => /\.m?js(\?|$)/.test(r.n));
  const kb = (b) => (b / 1024).toFixed(0);
  console.log(`\n== ${repetida ? 'VISITA REPETIDA (con service worker)' : 'PRIMERA VISITA'}  (red ${arg('red', '4g')}, cpu x${cpu}, mediana de ${veces})`);
  console.log(`portada util: ${(mediana(corridas.map((x) => x.util)) / 1000).toFixed(1)} s   FCP: ${(c.marcas['first-contentful-paint'] / 1000).toFixed(1)} s   LCP: ${((c.marcas.lcp ?? 0) / 1000).toFixed(1)} s   DOMContentLoaded: ${(c.nav.dcl / 1000).toFixed(1)} s   load: ${(c.nav.carga / 1000).toFixed(1)} s`);
  console.log(`peticiones: ${c.recursos.length}   (js ${js.length}, css ${c.recursos.filter((r) => /\.css/.test(r.n)).length}, imagenes ${c.recursos.filter((r) => /\.(png|svg|webp)/.test(r.n)).length})   bytes: ${kb(c.recursos.reduce((s, r) => s + r.b, 0))} KB`);
  if (DETALLE) {
    // la cascada: cuantas "oleadas" de modulos hay (cada una espera a la anterior)
    const olas = [];
    for (const r of [...js].sort((a, b) => a.t - b.t)) { if (!olas.length || r.t > olas.at(-1).fin + 5) olas.push({ ini: r.t, fin: r.f, n: 1 }); else { olas.at(-1).fin = Math.max(olas.at(-1).fin, r.f); olas.at(-1).n++; } }
    console.log(`oleadas de js: ${olas.length}  -> ${olas.map((o) => `${o.n}@${(o.ini / 1000).toFixed(1)}s`).join(' ')}`);
    console.log('cascada (inicio -> fin, en s):');
    for (const r of [...c.recursos].sort((a, b) => a.t - b.t).slice(0, 24)) console.log(`  ${(r.t / 1000).toFixed(2)} -> ${(r.f / 1000).toFixed(2)}  ${r.tipo.padEnd(8)} ${r.n.replace(url.split('?')[0], '')}`);
    console.log('los mas pesados:');
    for (const r of [...c.recursos].sort((a, b) => b.b - a.b).slice(0, 8)) console.log(`  ${kb(r.b).padStart(5)} KB  ${r.n.replace(url, '')}`);
  }
}
await navegador.close();
local?.servidor.close();
