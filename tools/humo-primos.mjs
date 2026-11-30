// Prueba de humo de los primos de Capi en Chrome, con los motores de verdad (Maia-3 y Stockfish).
// Recorre: la sala con todo bloqueado, la celebración al desbloquear, la descarga de Maia con progreso, una partida
// con Maia (con comentarios del juez), abandonar sin castigo, el "modo ahorro" y la revancha. Mide cuánto tarda el primo.
// Uso: node tools/humo-primos.mjs [--capturas]      (baja los ~58 MB de Maia del servidor local: tarda un poco)
import { mkdir } from 'node:fs/promises';
import { PosicionAjedrez } from '../js/reglas/posicion.js';
import { abrir } from './navegador.mjs';

const CAPTURAR = process.argv.includes('--capturas');
const AISLADA = { 'Cross-Origin-Opener-Policy': 'same-origin', 'Cross-Origin-Embedder-Policy': 'require-corp' };
const TAMANOS = [{ nombre: 'movil', ancho: 390, alto: 800, tactil: true }, { nombre: 'horizontal', ancho: 844, alto: 390, tactil: true }];
const PALABRAS_DE_CASTIGO = /\b(mal|malo|mala|incorrecto|error|equivocado|tonto|bobo|torpe|perdiste)\b/i;
const fallos = [];
const latencias = [];
// Ruido que no es de la app: peticiones de imágenes que el navegador cancela al recargar la página, y el aviso de CPU de ONNX Runtime.
const RUIDO = /favicon|requestfailed: \S+\.(svg|png)$|Unknown CPU vendor/;

async function foto(pagina, tam, etiqueta) {
  if (!CAPTURAR) return;
  await pagina.waitForTimeout(500);
  await mkdir('capturas', { recursive: true });
  await pagina.screenshot({ path: `capturas/primos-${tam.nombre}-${etiqueta}.png` });
}

/** Todo botón visible mide 48 px o más. */
async function botonesChicos(pagina) {
  return pagina.evaluate(() => [...document.querySelectorAll('button')]
    .filter((b) => b.offsetParent !== null)
    .map((b) => ({ r: b.getBoundingClientRect(), n: b.getAttribute('aria-label') || b.textContent.trim() }))
    .filter(({ r }) => r.width > 0 && Math.min(r.width, r.height) < 47.5)
    .map(({ r, n }) => `${n} (${Math.round(r.width)}x${Math.round(r.height)})`));
}

const clic = (pagina, selector) => pagina.locator(selector).click({ force: true });
const globo = (pagina) => pagina.locator('.globo-texto').innerText();
const fenDe = (pagina) => pagina.locator('.herr .tablero').getAttribute('data-fen');
const hashEs = (pagina, h) => pagina.waitForFunction((x) => location.hash === x, h);

async function clicCasilla(pagina, sq) {
  const caja = await pagina.locator(`.herr rect.casilla[data-sq="${sq}"]`).first().boundingBox();
  await pagina.mouse.click(caja.x + caja.width / 2, caja.y + caja.height / 2);
  await pagina.waitForTimeout(100);
}

// Jugadas del niño: peones de las columnas a, b, c y h. No cuelgan nada ni abren el rey, así que la partida sigue viva y se pueden
// probar la pista y el abandono (con jugadas al azar, el primo le daba mate al niño antes de tiempo).
const PEONES_SEGUROS = { w: ['a2a3', 'h2h3', 'a3a4', 'h3h4', 'b2b3', 'c2c3', 'b3b4', 'c3c4'], b: ['a7a6', 'h7h6', 'a6a5', 'h6h5', 'b7b6', 'c7c6', 'b6b5', 'c6c5'] };

/** La primera jugada segura que sea legal; si no queda ninguna, una legal cualquiera. */
function jugadaLegal(fen, indice) {
  const pos = PosicionAjedrez.desdeFen(fen);
  const legales = pos.movimientos();
  const segura = PEONES_SEGUROS[pos.turno].map((uci) => legales.find((m) => m.from + m.to === uci)).filter(Boolean);
  return segura[0] ?? legales[indice % legales.length];
}

/** Juega una jugada del niño y espera la respuesta del primo; anota cuánto tardó. */
const terminada = (pagina) => pagina.locator('[data-rol="revancha"]').isVisible();

async function jugarYEsperar(pagina, marca, colorNino, indice) {
  if (await terminada(pagina)) return; // un primo de 1000 puede ganar solo con peones moviendose: la partida ya acabó
  const antes = await fenDe(pagina);
  const mov = jugadaLegal(antes, indice);
  await clicCasilla(pagina, mov.from);
  await clicCasilla(pagina, mov.to);
  const t0 = Date.now();
  await pagina.waitForFunction(([previo, color]) => {
    if (document.querySelector('[data-rol="revancha"]')?.offsetParent) return true;
    const fen = document.querySelector('.herr .tablero')?.getAttribute('data-fen');
    return fen && fen !== previo && fen.split(' ')[1] === color && fen.split(' ')[0] !== previo.split(' ')[0];
  }, [antes, colorNino], { timeout: 30000 }).catch(() => fallos.push(`${marca}: el primo no contestó en 30 s`));
  latencias.push({ marca, ms: Date.now() - t0 });
}

async function sembrar(pagina, unidades) {
  await pagina.evaluate(async (ids) => {
    const { Almacen } = await import('./js/estado/almacen.js');
    const a = new Almacen(localStorage);
    for (const id of ids) a.marcarUnidadCompleta(id);
  }, unidades);
}

async function recorrer(tam) {
  const { pagina, url, consola, cerrar } = await abrir({ ancho: tam.ancho, alto: tam.alto, tactil: tam.tactil, quieto: true, cabeceras: AISLADA });
  const marca = `[${tam.nombre}]`;
  const ok = (cond, msg) => { if (!cond) fallos.push(`${marca} ${msg}`); };
  try {
    // 1. Todo bloqueado
    await pagina.goto(`${url}/#/`);
    await pagina.waitForSelector('.isla');
    ok(await pagina.evaluate(() => crossOriginIsolated), 'la página no está aislada (Stockfish no funcionaría)');
    await clic(pagina, '.herramienta[data-herramienta="primos"]');
    await pagina.waitForSelector('.primo-tarjeta');
    ok((await pagina.locator('.primo-tarjeta').count()) === 13, 'la sala no muestra los 13 primos');
    ok((await pagina.locator('.primo-tarjeta.cerrada').count()) === 13, 'con un perfil nuevo todos deberían estar bloqueados');
    ok((await pagina.locator('.herramienta[aria-current="page"]').getAttribute('data-herramienta')) === 'primos', 'la barra no marca "Primos"');
    ok((await botonesChicos(pagina)).length === 0, `botones menores de 48 px en la sala: ${(await botonesChicos(pagina)).join(', ')}`);
    await foto(pagina, tam, 'sala-bloqueada');
    await clic(pagina, '.primo-tarjeta[data-primo="pupi"]');
    ok(/Termina/.test(await globo(pagina)), `Capi no dijo qué falta para desbloquear a Gomi (dijo "${await globo(pagina)}")`);

    // 2. Desbloqueo: Gomi (u10) y Menchi (t01). Se celebran de a uno.
    await sembrar(pagina, ['u10', 't01']);
    await pagina.goto(`${url}/#/`);
    await pagina.reload();
    await pagina.waitForSelector('.isla');
    await pagina.waitForFunction(() => document.querySelector('.globo-texto')?.textContent.includes('quiere'), null, { timeout: 5000 })
      .catch(() => fallos.push(`${marca} el mapa no avisó de los primos nuevos`));
    await clic(pagina, '.herramienta[data-herramienta="primos"]');
    await pagina.waitForSelector('.primos-celebracion[data-primo="pupi"]');
    await foto(pagina, tam, 'celebracion');
    ok((await botonesChicos(pagina)).length === 0, 'botones chicos en la celebración');
    await clic(pagina, '[data-rol="seguir"]');
    await pagina.waitForSelector('.primos-celebracion[data-primo="pipa"]');
    await clic(pagina, '[data-rol="seguir"]');
    await pagina.waitForSelector('.primo-tarjeta');
    ok((await pagina.locator('.primo-tarjeta.abierta').count()) === 2, 'deberían estar abiertos Gomi y Menchi');
    await foto(pagina, tam, 'sala-dos-abiertos');

    // 3. Elegir color y descargar Maia con barra de progreso
    await clic(pagina, '.primo-tarjeta[data-primo="pupi"]');
    await pagina.waitForSelector('.primos-color');
    await foto(pagina, tam, 'color');
    await clic(pagina, '.primos-color[data-color="w"]');
    await pagina.waitForSelector('[data-rol="descargar"]');
    await foto(pagina, tam, 'descarga-aviso');
    ok(await pagina.locator('[data-rol="modo-ahorro"]').isVisible(), 'falta la opción "Jugar en modo ahorro"');
    await clic(pagina, '[data-rol="descargar"]');
    await pagina.waitForSelector('.primos-barra:not([hidden])');
    await pagina.waitForTimeout(400);
    await foto(pagina, tam, 'descarga-progreso');
    const t0 = Date.now();
    await pagina.waitForSelector('.primos-partida', { timeout: 180000 });
    console.log(`${marca} descarga y arranque de Maia: ${((Date.now() - t0) / 1000).toFixed(1)} s`);

    // 4. Partida con Maia: el primo es la guía de abajo
    ok((await pagina.locator('.guia image').first().getAttribute('href')).includes('assets/primos/pupi-'), 'la guía no es Gomi');
    await foto(pagina, tam, 'partida-inicio');
    ok((await botonesChicos(pagina)).length === 0, `botones menores de 48 px en la partida: ${(await botonesChicos(pagina)).join(', ')}`);
    for (let i = 0; i < 6; i++) await jugarYEsperar(pagina, `${marca} Maia`, 'w', i * 7 + 3);
    ok((await fenDe(pagina)).split(' ')[5] === '7', `tras 6 jugadas del niño debería ir por la jugada 7 (${await fenDe(pagina)})`);
    await foto(pagina, tam, 'partida-en-curso');
    ok(!PALABRAS_DE_CASTIGO.test(await globo(pagina)), `el primo usó una palabra de castigo: "${await globo(pagina)}"`);
    const pista = pagina.locator('[data-rol="pista"]');
    await pagina.waitForFunction(() => document.querySelector('[data-rol="pista"]')?.disabled === false, null, { timeout: 5000 });
    await pista.click({ force: true });
    await pagina.waitForSelector('.herr .m-pista', { timeout: 4000 }).catch(() => fallos.push(`${marca} la pista no marcó nada`));

    // 5. Abandonar sin castigo: no cuenta como derrota ni mueve el Elo
    const eloAntes = await pagina.evaluate(() => JSON.parse(localStorage.getItem('de-peon-a-rey:v1')).perfiles.p1.primos.eloNino);
    await clic(pagina, '[data-rol="terminar"]');
    await clic(pagina, '.globo-acciones button.boton-principal');
    await pagina.waitForSelector('[data-rol="revancha"]');
    await foto(pagina, tam, 'final-rendida');
    ok(!PALABRAS_DE_CASTIGO.test(await globo(pagina)), `al abandonar el primo usó una palabra de castigo: "${await globo(pagina)}"`);
    const datos = await pagina.evaluate(() => JSON.parse(localStorage.getItem('de-peon-a-rey:v1')).perfiles.p1.primos);
    ok(datos.eloNino === eloAntes && !datos.record.pupi, `abandonar movió el Elo o el récord (${JSON.stringify(datos)})`);

    // 6. Modo ahorro (Stockfish limitado) con Menchi, jugando con negras: abre el primo
    await clic(pagina, '[data-rol="otro-primo"]');
    await pagina.waitForSelector('.primo-tarjeta');
    await clic(pagina, '.primo-tarjeta[data-primo="pipa"]');
    await clic(pagina, '.primos-color[data-color="b"]');
    await pagina.waitForSelector('.primos-partida', { timeout: 60000 }); // Maia ya está en la caché: no vuelve a descargar
    await pagina.waitForFunction(() => document.querySelector('.herr .tablero')?.getAttribute('data-fen')?.split(' ')[1] === 'b', null, { timeout: 30000 })
      .catch(() => fallos.push(`${marca} con negras, el primo no abrió la partida`));
    for (let i = 0; i < 3; i++) await jugarYEsperar(pagina, `${marca} Maia-negras`, 'b', i + 1);
    await foto(pagina, tam, 'partida-negras');

    if (!(await terminada(pagina))) {
      await clic(pagina, '[data-rol="terminar"]');
      await clic(pagina, '.globo-acciones button.boton-principal');
    }
    await pagina.waitForSelector('[data-rol="revancha"]');
    ok(!PALABRAS_DE_CASTIGO.test(await globo(pagina)), `al terminar contra Menchi el primo usó una palabra de castigo: "${await globo(pagina)}"`);
    await clic(pagina, '[data-rol="revancha"]');
    await pagina.waitForSelector('.primos-color');
    await clic(pagina, '.primos-color[data-color="w"]');
    await pagina.waitForSelector('.primos-partida');

    // 7. Salir cierra los motores y devuelve a Capi
    await clic(pagina, '.barra [aria-label="Ir al mapa"]'); // en pantallas bajas la barra de arriba se esconde durante la partida
    await hashEs(pagina, '#/');
    await pagina.waitForSelector('.isla');
    await pagina.waitForTimeout(300);
    ok((await pagina.locator('.guia image').first().getAttribute('href')).includes('assets/pipo/'), 'al salir, la guía no volvió a ser Capi');
  } catch (e) {
    fallos.push(`${marca} ${e.message.split('\n')[0]}`);
    await mkdir('capturas', { recursive: true });
    await pagina.screenshot({ path: `capturas/primos-fallo-${tam.nombre}.png` }).catch(() => {});
  }
  fallos.push(...consola.filter((l) => !RUIDO.test(l)).map((l) => `${marca} consola: ${l}`));
  await cerrar();
}

/** Sin descargar Maia: "Jugar en modo ahorro" usa Stockfish con la fuerza limitada. Navegador nuevo, sin nada en la caché. */
async function recorrerAhorro(tam) {
  const { pagina, url, consola, cerrar } = await abrir({ ancho: tam.ancho, alto: tam.alto, tactil: tam.tactil, quieto: true, cabeceras: AISLADA });
  const marca = `[${tam.nombre} ahorro]`;
  try {
    await pagina.goto(`${url}/#/`);
    await pagina.waitForSelector('.isla');
    await sembrar(pagina, ['u10']);
    await pagina.goto(`${url}/#/primos`);
    await pagina.reload();
    await pagina.waitForSelector('.primos-celebracion');
    await clic(pagina, '[data-rol="seguir"]');
    await clic(pagina, '.primo-tarjeta[data-primo="pupi"]');
    await clic(pagina, '.primos-color[data-color="w"]');
    await clic(pagina, '[data-rol="modo-ahorro"]');
    await pagina.waitForSelector('.primos-partida', { timeout: 60000 });
    if (!(await pagina.locator('.primos-nota').count())) fallos.push(`${marca} falta el aviso del modo ahorro`);
    for (let i = 0; i < 3; i++) await jugarYEsperar(pagina, `${marca} Stockfish`, 'w', i * 5 + 2);
    await foto(pagina, tam, 'modo-ahorro');
    const grande = await pagina.evaluate(async () => (await caches.keys()).includes('primos-maia-v1') && !!(await (await caches.open('primos-maia-v1')).match(new URL('vendor/maia3/maia3_simplified.onnx', location.href))));
    if (grande) fallos.push(`${marca} el modo ahorro descargó Maia de todos modos`);
  } catch (e) {
    fallos.push(`${marca} ${e.message.split('\n')[0]}`);
    await mkdir('capturas', { recursive: true });
    await pagina.screenshot({ path: `capturas/primos-fallo-ahorro-${tam.nombre}.png` }).catch(() => {});
  }
  fallos.push(...consola.filter((l) => !RUIDO.test(l)).map((l) => `${marca} consola: ${l}`));
  await cerrar();
}

for (const tam of TAMANOS) {
  await recorrerAhorro(tam);
  await recorrer(tam);
  console.log(`${tam.nombre}: recorrido terminado`);
}
if (latencias.length) {
  const ms = latencias.map((l) => l.ms).sort((a, b) => a - b);
  console.log(`Respuesta del primo (escritorio): mediana ${ms[Math.floor(ms.length / 2)]} ms, máxima ${ms.at(-1)} ms, ${ms.length} jugadas`);
}
if (fallos.length) {
  console.error('\nFallos:');
  for (const f of fallos) console.error('  - ' + f);
  process.exit(1);
}
console.log('Todo en orden.');
