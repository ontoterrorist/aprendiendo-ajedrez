// Capturas de las pantallas principales para revisar el diseno de un vistazo.
// Uso: node tools/capturar-rutas.mjs <prefijo> [--rutas=mapa,primos]    -> capturas/<prefijo>-<ruta>-{movil,escritorio}.png
import { abrir } from './navegador.mjs';
import { ZONAS } from '../data/unidades.js';
import { rutaDeZona } from '../js/ui/rutas.js';

const prefijo = process.argv[2] ?? 'rutas';
const RUTAS = {
  inicio: '#/inicio',
  mapa: '#/',
  ...Object.fromEntries(ZONAS.filter((z) => z.id !== 'aventura').map((z) => [z.id, rutaDeZona(z.id)])), // una captura por zona (tacticas, aperturas, intermedias, trampas...)
  primos: '#/primos',
  tablero: '#/herramienta/tablero',
  reloj: '#/herramienta/reloj',
  chuleta: '#/herramienta/chuleta',
  coleccion: '#/coleccion',
  perfiles: '#/perfiles',
  leccion: '#/leccion/u01',
  tactica: '#/leccion/t01',
};
const pedidas = process.argv.find((a) => a.startsWith('--rutas='))?.split('=')[1].split(',') ?? [...Object.keys(RUTAS), 'menu'];
const TAMANOS = [{ id: 'movil', ancho: 390, alto: 844, tactil: true }, { id: 'escritorio', ancho: 1280, alto: 800, tactil: false }];

for (const t of TAMANOS) {
  const { pagina, url, cerrar } = await abrir({ ancho: t.ancho, alto: t.alto, tactil: t.tactil });
  await pagina.goto(`${url}/#/`);
  await pagina.waitForSelector('.isla');
  await pagina.evaluate(async () => { // progreso de ejemplo: unidades hechas para que haya islas abiertas y primos
    const { Almacen } = await import('./js/estado/almacen.js');
    const a = new Almacen(localStorage);
    for (const u of ['u01', 'u02', 'u03', 'u10']) a.marcarUnidadCompleta(u);
  });
  for (const nombre of pedidas.filter((n) => n in RUTAS)) {
    await pagina.goto(`${url}/${RUTAS[nombre]}`);
    await pagina.reload();
    await pagina.waitForTimeout(nombre === 'primos' ? 2500 : 1000);
    for (let i = 0; i < 6 && await pagina.locator('[data-rol="seguir"]').count(); i++) { // celebraciones de primos nuevos
      await pagina.locator('[data-rol="seguir"]').click({ timeout: 3000 }).catch(() => {});
      await pagina.waitForTimeout(500);
    }
    await pagina.screenshot({ path: `capturas/${prefijo}-${nombre}-${t.id}.png` });
  }
  if (pedidas.includes('menu')) { // el menu abierto: desplegable en escritorio, cajon en celular
    await pagina.goto(`${url}/#/`);
    await pagina.reload();
    await pagina.waitForTimeout(800);
    await pagina.locator(t.tactil ? '.menu-hamburguesa' : '.menu-disparador[data-grupo="jugar"]').click();
    await pagina.waitForTimeout(300);
    await pagina.screenshot({ path: `capturas/${prefijo}-menu-${t.id}.png` });
  }
  await cerrar();
}
console.log(`listo: ${pedidas.length} capturas x ${TAMANOS.length} tamanos`);
