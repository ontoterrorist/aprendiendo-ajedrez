// Prueba de humo de las islas nuevas (tácticas, aperturas y clásicas) y de la barra de herramientas, en Chrome.
// Recorre cada lección disponible: pasa las diapositivas, juega las líneas de memoria y resuelve los ejercicios con clics reales.
// Uso: node tools/humo-islas.mjs [id ...] [--capturas] [--tam=movil|horizontal]     (sin ids: todas las islas nuevas disponibles)
// Imprime una linea por isla (con su tiempo) para poder ver que avanza: recorrerlas todas con clics reales tarda decenas de minutos.
import { mkdir } from 'node:fs/promises';
import { UNIDADES, ZONAS } from '../data/unidades.js';
import { preparar, ejerciciosDe } from '../js/lecciones.js';
import { compilarLinea, ladoDe } from '../js/reglas/linea.js';
import { abrir } from './navegador.mjs';
import { irAEntrada } from './menu.mjs';

const CAPTURAR = process.argv.includes('--capturas');
const pedidas = process.argv.slice(2).filter((a) => !a.startsWith('--'));
// Solo las zonas libres: las de la aventura (y la superaventura, que pide terminarla) tienen candado y la URL directa rebota al mapa.
const ZONAS_LIBRES = ZONAS.filter((z) => z.libre).map((z) => z.id);
const islas = UNIDADES.filter((u) => ZONAS_LIBRES.includes(u.zona) && (pedidas.length ? pedidas.includes(u.id) : u.disponible));
const SOLO_TAM = process.argv.find((a) => a.startsWith('--tam='))?.split('=')[1];
const TAMANOS = [{ nombre: 'movil', ancho: 390, alto: 800 }, { nombre: 'horizontal', ancho: 844, alto: 390 }].filter((t) => !SOLO_TAM || t.nombre === SOLO_TAM);
const fallos = [];

// La diapositiva que se va (sale-izq/sale-der) todavía tiene su tablero un instante: solo cuenta la que se ve.
const VISIBLE = '.diapositiva:not([class*="sale-"]), .herr';

async function clicCasilla(pagina, sq) {
  const caja = await pagina.locator(`${VISIBLE.split(', ').map((v) => `${v} rect.casilla[data-sq="${sq}"]`).join(', ')}`).first().boundingBox();
  await pagina.mouse.click(caja.x + caja.width / 2, caja.y + caja.height / 2);
  await pagina.waitForTimeout(120);
}

/** "toca" es un solo clic en la casilla; las demás son una jugada (origen y destino). */
const jugarUci = async (pagina, uci) => {
  await clicCasilla(pagina, uci.slice(0, 2));
  if (uci.length > 2) await clicCasilla(pagina, uci.slice(2, 4));
};

async function resolver(pagina, ej) {
  // "recoge" es un camino de varias jugadas; lo demás, una sola
  for (const uci of ej.objetivo === 'recoge' ? ej.solucion : [ej.solucion[0]]) {
    await jugarUci(pagina, uci);
    await pagina.waitForTimeout(450);
  }
  await pagina.waitForSelector('.nav .boton-principal.listo', { timeout: 5000 });
}

async function jugarLinea(pagina, d) {
  const lado = ladoDe(d);
  const { jugadas } = compilarLinea(d);
  await pagina.locator('[data-rol="memoria"]').click();
  for (const j of jugadas) {
    if (j.color !== lado) continue;
    await pagina.waitForFunction(() => document.querySelector('[data-rol="pista"]')?.disabled === false, null, { timeout: 8000 });
    await jugarUci(pagina, j.desc.from + j.desc.to);
  }
  await pagina.waitForSelector('.linea-estrellas .llena', { timeout: 8000 });
}

async function recorrer(id, tam) {
  const meta = UNIDADES.find((u) => u.id === id);
  const leccion = preparar((await import(`../data/lecciones/${id}.js`)).default);
  const { pagina, url, consola, cerrar } = await abrir({ ancho: tam.ancho, alto: tam.alto, tactil: tam.ancho < 700, quieto: true });
  const marca = `[${tam.nombre}] ${id}`;
  try {
    await pagina.goto(`${url}/#/leccion/${id}`);
    await pagina.waitForSelector('.diapositiva');
    for (const d of leccion.diapositivas) {
      if (d.tipo === 'linea') {
        // de la intro al último paso hay tantas flechas como pasos; la siguiente cambiaría de diapositiva
        for (let i = 0; i < d.pasos.length; i++) { await pagina.keyboard.press('ArrowRight'); await pagina.waitForTimeout(150); }
        await jugarLinea(pagina, d);
        if (CAPTURAR) { await mkdir('capturas', { recursive: true }); await pagina.screenshot({ path: `capturas/islas-${id}-${tam.nombre}.png` }); }
        await pagina.locator('[data-rol="salir"]').click();
        await pagina.keyboard.press('ArrowRight');
        continue;
      }
      if (d.tipo === 'explicacion') {
        for (let k = 0; k < d.pasos.length; k++) { await pagina.keyboard.press('ArrowRight'); await pagina.waitForTimeout(250); }
        continue;
      }
      for (const ej of ejerciciosDe(d)) { // tuTurno (uno) y desafío (varios): cada ejercicio resuelto abre el paso siguiente
        await resolver(pagina, ej);
        await pagina.keyboard.press('ArrowRight');
        await pagina.waitForTimeout(350);
      }
      if (!ejerciciosDe(d).length) { await pagina.keyboard.press('ArrowRight'); await pagina.waitForTimeout(350); } // portada, premio
    }
    if (!pagina.url().endsWith(`#/mapa/${meta.zona}`)) fallos.push(`${marca}: no volvió al mapa de ${meta.zona} (${pagina.url()})`);
  } catch (e) {
    fallos.push(`${marca}: ${e.message.split('\n')[0]}`);
    await pagina.screenshot({ path: `capturas/islas-fallo-${id}-${tam.nombre}.png` }).catch(() => {});
  }
  fallos.push(...consola.map((l) => `${marca} consola: ${l}`));
  await cerrar();
}

async function herramientas(tam) {
  const { pagina, url, consola, cerrar } = await abrir({ ancho: tam.ancho, alto: tam.alto, tactil: tam.ancho < 700, quieto: true });
  const marca = `[${tam.nombre}] herramientas`;
  try {
    await pagina.goto(url + '/#/');
    for (const id of ['tablero', 'reloj', 'chuleta', 'lichess']) {
      await irAEntrada(pagina, id);
      await pagina.waitForSelector('.herr, .reloj');
      if (id === 'tablero') {
        await jugarUci(pagina, 'e2e4');
        await jugarUci(pagina, 'e7e5');
        const fen = await pagina.locator('.tablero').getAttribute('data-fen');
        if (!fen.startsWith('rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w')) fallos.push(`${marca}: el tablero libre no jugó e4 e5 (${fen})`);
        await pagina.locator('[aria-label="Deshacer"]').click();
        await pagina.locator('[aria-label="Voltear"]').click();
        await jugarUci(pagina, 'e7e5'); // volteado: las negras siguen en e7
      }
      if (id === 'reloj') {
        await pagina.locator('.reloj-lado[data-color="b"]').dispatchEvent('pointerdown');
        await pagina.waitForTimeout(600);
        const t = await pagina.locator('.reloj-lado[data-color="w"]').textContent();
        if (t.startsWith('5:00')) fallos.push(`${marca}: el reloj de las blancas no avanza (${t})`);
      }
    }
    await irAEntrada(pagina, 'mapa');
    for (const zona of ZONAS_LIBRES) {
      await pagina.locator(`.zona-tab[data-zona="${zona}"]`).click();
      await pagina.waitForSelector(`.mapa[data-zona="${zona}"]`);
    }
  } catch (e) {
    fallos.push(`${marca}: ${e.message.split('\n')[0]}`);
    await pagina.screenshot({ path: `capturas/islas-fallo-herramientas-${tam.nombre}.png` }).catch(() => {});
  }
  fallos.push(...consola.map((l) => `${marca} consola: ${l}`));
  await cerrar();
}

await mkdir('capturas', { recursive: true });
/** Corre una parte y cuenta cuanto tardo y si dejo fallos nuevos. */
async function medida(etiqueta, trabajo) {
  const antes = fallos.length;
  const inicio = Date.now();
  await trabajo();
  console.log(`  ${fallos.length > antes ? 'FALLA' : 'ok   '} ${etiqueta} (${((Date.now() - inicio) / 1000).toFixed(0)} s)`);
}

for (const tam of TAMANOS) {
  await medida(`[${tam.nombre}] herramientas`, () => herramientas(tam));
  for (const meta of islas) await medida(`[${tam.nombre}] ${meta.id}`, () => recorrer(meta.id, tam));
  console.log(`${tam.nombre}: ${islas.length} islas y herramientas recorridas`);
}
if (fallos.length) {
  console.error('\nFallos:');
  for (const f of fallos) console.error('  - ' + f);
  process.exit(1);
}
console.log('Todo en orden.');
