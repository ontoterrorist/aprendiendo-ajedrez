// Capturas de la app propia para comparar con un estudio de diseno. Uso: node tools/capturar-app.mjs <prefijo>
// Deja capturas/<prefijo>-{mapa,primos}-{movil,escritorio}.png (con 12 primos desbloqueados mediante el modo profesor no: con progreso real).
import { abrir } from './navegador.mjs';

const prefijo = process.argv[2] ?? 'app';
const TAMANOS = [{ id: 'movil', ancho: 390, alto: 844, tactil: true }, { id: 'escritorio', ancho: 1280, alto: 800, tactil: false }];
for (const t of TAMANOS) {
  const { pagina, url, cerrar } = await abrir({ ancho: t.ancho, alto: t.alto, tactil: t.tactil });
  await pagina.goto(`${url}/#/`);
  await pagina.waitForSelector('.isla');
  await pagina.waitForTimeout(800);
  await pagina.screenshot({ path: `capturas/${prefijo}-mapa-${t.id}.png` });
  await pagina.evaluate(async () => {
    const { Almacen } = await import('./js/estado/almacen.js');
    const a = new Almacen(localStorage);
    for (const u of ['u10', 'u14']) a.marcarUnidadCompleta(u);
  });
  await pagina.goto(`${url}/#/primos`);
  await pagina.reload();
  await pagina.waitForSelector('.primo-tarjeta, [data-rol="seguir"]');
  for (let i = 0; i < 6 && await pagina.locator('[data-rol="seguir"]').count(); i++) { // celebraciones de primos nuevos
    await pagina.locator('[data-rol="seguir"]').click({ timeout: 3000 }).catch(() => {});
    await pagina.waitForTimeout(500);
  }
  await pagina.waitForSelector('.primo-tarjeta');
  await pagina.waitForTimeout(600);
  await pagina.screenshot({ path: `capturas/${prefijo}-primos-${t.id}.png` });
  await cerrar();
}
