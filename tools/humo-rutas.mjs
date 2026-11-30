// Cada pantalla abre sin errores de consola y sin el texto "null". Cubre las pantallas que se cargan al pedirlas (import dinamico)
// y comprueba que el contador de repasos del mapa (que usa el indice data/indice.js) coincide con el catalogo completo de lecciones.
// Uso: node tools/humo-rutas.mjs
import { abrir } from './navegador.mjs';

const RUTAS = ['#/inicio', '#/', '#/mapa/tacticas', '#/mapa/aperturas', '#/mapa/clasicas', '#/leccion/u01', '#/leccion/c01', '#/leccion/a02',
  '#/coleccion', '#/perfiles', '#/adultos', '#/herramienta/tablero', '#/herramienta/reloj', '#/herramienta/chuleta', '#/herramienta/lichess', '#/repaso'];
const problemas = [];
const { pagina, url, consola, cerrar } = await abrir({ ancho: 390, alto: 844, tactil: true });

try {
  await pagina.goto(`${url}/#/`);
  await pagina.waitForSelector('.isla');
  // Progreso de ejemplo: u01 y u02 hechas, con ejercicios de 1 y 2 estrellas (los que van a repaso).
  const esperados = await pagina.evaluate(async () => {
    const { Almacen } = await import('./js/estado/almacen.js');
    const { catalogoEjercicios } = await import('./js/lecciones.js');
    const { cuantosParaRepasar } = await import('./js/gamificacion/repaso.js');
    const a = new Almacen(localStorage);
    const catalogo = await catalogoEjercicios();
    catalogo.filter((c) => ['u01', 'u02'].includes(c.unidad)).forEach((c, i) => a.guardarEjercicio(c.ej.id, { estrellas: 1 + (i % 2) }));
    a.marcarUnidadCompleta('u01');
    a.marcarUnidadCompleta('u02');
    return { completo: cuantosParaRepasar(a.perfil, catalogo), mostrado: null };
  });
  await pagina.reload();
  await pagina.waitForSelector('.isla');
  const insignia = await pagina.locator('[data-ir="repaso"] .insignia').textContent().catch(() => '0');
  if (Number(insignia) !== esperados.completo || !esperados.completo) problemas.push(`repasos: el mapa muestra ${insignia} y el catalogo completo da ${esperados.completo}`);

  for (const ruta of RUTAS) {
    await pagina.goto(`${url}/${ruta}`);
    await pagina.reload({ waitUntil: 'load' });
    consola.length = 0; // el reload cancela las peticiones del goto (requestfailed): eso es de la prueba, no de la app
    await pagina.waitForTimeout(1500);
    const { hijos, texto } = await pagina.evaluate(() => {
      const escena = document.querySelector('.escena');
      return { hijos: escena?.children.length ?? 0, texto: document.body.innerText };
    });
    if (!hijos && ruta !== '#/repaso') problemas.push(`${ruta}: la escena quedo vacia`);
    if (/\bnull\b|\bundefined\b|\bNaN\b/.test(texto)) problemas.push(`${ruta}: aparece null/undefined/NaN en pantalla`);
    const reales = consola.filter((c) => !/kaspersky/i.test(c));
    if (reales.length) problemas.push(`${ruta}: consola -> ${reales.join(' | ')}`);
    console.log(`${ruta.padEnd(24)} escena con ${hijos} elemento(s)`);
  }
} catch (e) {
  problemas.push(`excepcion: ${e.message.split('\n')[0]}`);
}
await cerrar();
if (problemas.length) { console.log('PROBLEMAS\n' + problemas.map((p) => `- ${p}`).join('\n')); process.exit(1); }
console.log('Todo en orden.');
