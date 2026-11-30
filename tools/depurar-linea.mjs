// Depura una linea de memoria: imprime, tras cada jugada del niño, el FEN, la notacion y el estado de la pista.
// Uso: node tools/depurar-linea.mjs <idLeccion> [indiceDeLinea=0]
import { preparar } from '../js/lecciones.js';
import { compilarLinea, ladoDe } from '../js/reglas/linea.js';
import { abrir } from './navegador.mjs';

const [id, indice = '0'] = process.argv.slice(2);
const leccion = preparar((await import(`../data/lecciones/${id}.js`)).default);
const d = leccion.diapositivas.filter((x) => x.tipo === 'linea')[Number(indice)];
const lado = ladoDe(d);
const { jugadas } = compilarLinea(d);
console.log(`lado: ${lado}, jugadas: ${jugadas.map((j) => `${j.color}:${j.desc.from}${j.desc.to}`).join(' ')}`);

const { pagina, url, cerrar } = await abrir({ ancho: 390, alto: 800, tactil: true, quieto: true });
const VISIBLE = '.diapositiva:not([class*="sale-"]) rect.casilla';
const clic = async (sq) => {
  const caja = await pagina.locator(`${VISIBLE}[data-sq="${sq}"]`).first().boundingBox();
  await pagina.mouse.click(caja.x + caja.width / 2, caja.y + caja.height / 2);
  await pagina.waitForTimeout(150);
};
const estado = () => pagina.evaluate(() => ({
  fen: document.querySelector('.diapositiva:not([class*="sale-"]) .tablero')?.getAttribute('data-fen'),
  notacion: document.querySelector('.diapositiva:not([class*="sale-"]) .linea-notacion')?.textContent,
  pista: document.querySelector('[data-rol="pista"]')?.disabled,
  estrellas: document.querySelectorAll('.linea-estrellas .llena').length,
  // si el contenedor se desplazo, la fila 8 del tablero queda bajo la barra: los clics en ella fallan
  linea: (() => {
    const l = document.querySelector('.diapositiva:not([class*="sale-"]) .linea');
    const t = document.querySelector('.diapositiva:not([class*="sale-"]) .tablero');
    return l && t ? { scrollTop: Math.round(l.scrollTop), alto: l.clientHeight, contenido: l.scrollHeight, topTablero: Math.round(t.getBoundingClientRect().top), topLinea: Math.round(l.getBoundingClientRect().top) } : null;
  })(),
  globoAlto: Math.round(document.querySelector('.avatar-zona, .globo, .avatar')?.getBoundingClientRect().height ?? 0),
}));

await pagina.goto(`${url}/#/leccion/${id}`);
await pagina.waitForSelector('.diapositiva');
// llegar a la diapositiva de la linea: avanzar hasta ver su boton de memoria
for (let i = 0; i < 40 && !(await pagina.locator('[data-rol="memoria"]').count()); i++) { await pagina.keyboard.press('ArrowRight'); await pagina.waitForTimeout(300); }
for (let i = 0; i < d.pasos.length; i++) { await pagina.keyboard.press('ArrowRight'); await pagina.waitForTimeout(150); }
await pagina.locator('[data-rol="memoria"]').click();
for (const j of jugadas) {
  if (j.color !== lado) continue;
  await pagina.waitForFunction(() => document.querySelector('[data-rol="pista"]')?.disabled === false, null, { timeout: 8000 }).catch(() => console.log('  (la pista no se habilito en 8 s)'));
  console.log(`-> juega ${j.desc.from}${j.desc.to} (${j.desc.san})`);
  await clic(j.desc.from);
  await clic(j.desc.to);
  await pagina.waitForTimeout(500);
  console.log('  ', JSON.stringify(await estado()));
}
await pagina.waitForTimeout(1500);
console.log('FINAL', JSON.stringify(await estado()));
await cerrar();
