// El tablero de una linea (partida clasica o apertura) mide siempre lo mismo mientras se avanzan los pasos y se practica de memoria,
// y se lee bien en celular. Antes tomaba lo que sobraba de alto y se encogia o crecia con el texto de Capi.
// Tambien mide el "corte": cuanto del tablero y de los botones de practica queda fuera de la escena visible (sin desplazar).
// Un tablero cortado por arriba deja la fila 8 bajo la barra y los clics ahi no llegan (paso en c02, 390x800, con un comentario largo).
// Uso: node tools/humo-tablero-estable.mjs [--capturas] [--solo=movil-390x844]
import { mkdir } from 'node:fs/promises';
import { abrir } from './navegador.mjs';

const CAPTURAR = process.argv.includes('--capturas');
const SOLO = process.argv.find((a) => a.startsWith('--solo='))?.split('=')[1];
const TAMANOS = [
  { nombre: 'movil-390x844', ancho: 390, alto: 844 },
  { nombre: 'movil-390x800', ancho: 390, alto: 800 },
  { nombre: 'movil-360x800', ancho: 360, alto: 800 }, // el Android mas comun
  { nombre: 'movil-360x640', ancho: 360, alto: 640, minimo: 240 }, // bajito: aqui 300 px no caben (css/linea.css, max-height: 700px)
  { nombre: 'movil-412x915', ancho: 412, alto: 915 },
  { nombre: 'horizontal-844x390', ancho: 844, alto: 390 },
  { nombre: 'horizontal-667x375', ancho: 667, alto: 375 },
  { nombre: 'escritorio-1280x800', ancho: 1280, alto: 800 }, // la regla de celular apaisado no debe tocarlo
];
// dos partidas cortas, una larga, una apertura y dos de comentarios muy largos (c02, c20)
const LINEAS = ['c01', 'c03', 'c17', 'a02', 'c02', 'c20'];
const USADOS = SOLO ? TAMANOS.filter((t) => t.nombre === SOLO) : TAMANOS;
const MINIMO_VERTICAL = 300; // px: unas casillas de 37 px o mas
const MINIMO_APAISADO = 200; // px: casillas de 25 px o mas, en el celular mas chico (667x375)
const CORTE_MAXIMO = 1; // px de tablero o botones fuera de la escena que toleramos (redondeos)
const fallos = [];
const LINEA = '.diapositiva:not([class*="sale-"]) .linea';

/** Ancho del tablero y px que se pasa de la escena visible (el tablero y la barra de botones). */
const tomar = (pagina) => pagina.evaluate((sel) => {
  const escena = document.querySelector('.escena').getBoundingClientRect();
  const tablero = document.querySelector(`${sel} .tablero`).getBoundingClientRect();
  const barra = document.querySelector(`${sel} .linea-barra`)?.getBoundingClientRect();
  const fuera = (r) => Math.max(0, escena.top - r.top, r.bottom - escena.bottom, escena.left - r.left, r.right - escena.right);
  return { ancho: Math.round(tablero.width * 10) / 10, corte: Math.max(fuera(tablero), barra ? fuera(barra) : 0) };
}, LINEA);

async function medir(tam, id) {
  const { pagina, url, consola, cerrar } = await abrir({ ancho: tam.ancho, alto: tam.alto, tactil: true, quieto: true });
  const marca = `[${tam.nombre}] ${id}`;
  const medidas = [];
  try {
    await pagina.goto(`${url}/#/leccion/${id}`);
    await pagina.waitForSelector('.diapositiva');
    for (let i = 0; i < 6 && !(await pagina.locator(LINEA).count()); i++) { await pagina.keyboard.press('ArrowRight'); await pagina.waitForTimeout(400); }
    await pagina.waitForSelector(LINEA);
    medidas.push(await tomar(pagina)); // la introduccion
    // de la intro a la ultima jugada: cada flecha es un paso, y cada paso trae un texto distinto de Capi
    for (let i = 0; i < 40; i++) {
      await pagina.keyboard.press('ArrowRight');
      await pagina.waitForTimeout(260);
      if (!(await pagina.locator(LINEA).count())) break; // ya paso a la diapositiva siguiente
      medidas.push(await tomar(pagina));
    }
    await pagina.keyboard.press('ArrowLeft');
    await pagina.waitForTimeout(300);
    await pagina.waitForSelector(LINEA);
    await pagina.locator('[data-rol="memoria"]').click(); // y de memoria, con otra barra y otros textos
    await pagina.waitForTimeout(500);
    medidas.push(await tomar(pagina));
    if (CAPTURAR) { await mkdir('capturas', { recursive: true }); await pagina.screenshot({ path: `capturas/tablero-${id}-${tam.nombre}.png` }); }
  } catch (e) {
    fallos.push(`${marca}: ${e.message.split('\n')[0]}`);
  }
  if (!medidas.length) { fallos.push(`${marca}: no se pudo medir nada`); await cerrar(); return; }
  const anchos = medidas.map((m) => m.ancho);
  const chico = Math.min(...anchos);
  const grande = Math.max(...anchos);
  const corte = Math.round(Math.max(...medidas.map((m) => m.corte)));
  const vertical = tam.alto > tam.ancho;
  console.log(`${marca}: ${medidas.length} medidas, tablero de ${chico} a ${grande} px, corte maximo ${corte} px`);
  if (grande - chico > 1) fallos.push(`${marca}: el tablero cambia de tamano (de ${chico} a ${grande} px)`);
  const minimo = tam.minimo ?? (vertical ? MINIMO_VERTICAL : MINIMO_APAISADO);
  if (chico < minimo) fallos.push(`${marca}: el tablero mide ${chico} px, menos de ${minimo}`);
  if (corte > CORTE_MAXIMO) fallos.push(`${marca}: el tablero o los botones quedan cortados ${corte} px fuera de la escena`);
  if (await pagina.evaluate(() => document.querySelector('.linea-barra')?.textContent.includes('null')).catch(() => false)) fallos.push(`${marca}: la barra de la linea muestra "null"`);
  fallos.push(...consola.map((l) => `${marca} consola: ${l}`));
  await cerrar();
}

if (!USADOS.length) { console.error(`Ningun tamano se llama "${SOLO}".`); process.exit(1); } // no dar por bueno algo que no se midio
for (const tam of USADOS) for (const id of LINEAS) await medir(tam, id);
if (fallos.length) { console.error('\nFallos:\n  - ' + fallos.join('\n  - ')); process.exit(1); }
console.log('Todo en orden.');
