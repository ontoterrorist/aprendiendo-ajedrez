// El tablero de una linea (partida clasica o apertura) mide siempre lo mismo mientras se avanzan los pasos y se practica de memoria,
// y se lee bien en celular. Antes tomaba lo que sobraba de alto y se encogia o crecia con el texto de Capi.
// Uso: node tools/humo-tablero-estable.mjs [--capturas] [--solo=movil-390x844]
import { mkdir } from 'node:fs/promises';
import { abrir } from './navegador.mjs';

const CAPTURAR = process.argv.includes('--capturas');
const SOLO = process.argv.find((a) => a.startsWith('--solo='))?.split('=')[1];
const TAMANOS = [
  { nombre: 'movil-390x844', ancho: 390, alto: 844 },
  { nombre: 'movil-360x640', ancho: 360, alto: 640 },
  { nombre: 'movil-412x915', ancho: 412, alto: 915 },
  { nombre: 'horizontal-844x390', ancho: 844, alto: 390 },
  { nombre: 'horizontal-667x375', ancho: 667, alto: 375 },
  { nombre: 'escritorio-1280x800', ancho: 1280, alto: 800 }, // la regla de celular apaisado no debe tocarlo
];
const LINEAS = ['c01', 'c03', 'c17', 'a02']; // dos partidas cortas, una larga y una apertura
const USADOS = SOLO ? TAMANOS.filter((t) => t.nombre === SOLO) : TAMANOS;
const MINIMO_VERTICAL = 300; // px: unas casillas de 37 px o mas
const MINIMO_APAISADO = 200; // px: casillas de 25 px o mas, en el celular mas chico (667x375)
const fallos = [];
const LINEA = '.diapositiva:not([class*="sale-"]) .linea';

const anchoDelTablero = async (pagina) => Math.round((await pagina.locator(`${LINEA} .tablero`).boundingBox()).width * 10) / 10;

async function medir(tam, id) {
  const { pagina, url, consola, cerrar } = await abrir({ ancho: tam.ancho, alto: tam.alto, tactil: true, quieto: true });
  const marca = `[${tam.nombre}] ${id}`;
  const medidas = [];
  try {
    await pagina.goto(`${url}/#/leccion/${id}`);
    await pagina.waitForSelector('.diapositiva');
    for (let i = 0; i < 6 && !(await pagina.locator(LINEA).count()); i++) { await pagina.keyboard.press('ArrowRight'); await pagina.waitForTimeout(400); }
    await pagina.waitForSelector(LINEA);
    medidas.push(await anchoDelTablero(pagina)); // la introduccion
    // de la intro a la ultima jugada: cada flecha es un paso, y cada paso trae un texto distinto de Capi
    for (let i = 0; i < 40; i++) {
      await pagina.keyboard.press('ArrowRight');
      await pagina.waitForTimeout(260);
      if (!(await pagina.locator(LINEA).count())) break; // ya paso a la diapositiva siguiente
      medidas.push(await anchoDelTablero(pagina));
    }
    await pagina.keyboard.press('ArrowLeft');
    await pagina.waitForTimeout(300);
    await pagina.waitForSelector(LINEA);
    await pagina.locator('[data-rol="memoria"]').click(); // y de memoria, con otra barra y otros textos
    await pagina.waitForTimeout(500);
    medidas.push(await anchoDelTablero(pagina));
    if (CAPTURAR) { await mkdir('capturas', { recursive: true }); await pagina.screenshot({ path: `capturas/tablero-${id}-${tam.nombre}.png` }); }
  } catch (e) {
    fallos.push(`${marca}: ${e.message.split('\n')[0]}`);
  }
  const chico = Math.min(...medidas);
  const grande = Math.max(...medidas);
  const vertical = tam.alto > tam.ancho;
  console.log(`${marca}: ${medidas.length} medidas, tablero de ${chico} a ${grande} px`);
  if (grande - chico > 1) fallos.push(`${marca}: el tablero cambia de tamano (de ${chico} a ${grande} px)`);
  const minimo = vertical ? MINIMO_VERTICAL : MINIMO_APAISADO;
  if (chico < minimo) fallos.push(`${marca}: el tablero mide ${chico} px, menos de ${minimo}`);
  if (await pagina.evaluate(() => document.querySelector('.linea-barra')?.textContent.includes('null')).catch(() => false)) fallos.push(`${marca}: la barra de la linea muestra "null"`);
  fallos.push(...consola.map((l) => `${marca} consola: ${l}`));
  await cerrar();
}

for (const tam of USADOS) for (const id of LINEAS) await medir(tam, id);
if (fallos.length) { console.error('\nFallos:\n  - ' + fallos.join('\n  - ')); process.exit(1); }
console.log('Todo en orden.');
