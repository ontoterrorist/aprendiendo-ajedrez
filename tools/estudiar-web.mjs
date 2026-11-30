// Estudio de diseno de una web ajena: capturas (movil y escritorio) y un resumen de lo que usa (tipografias, colores, radios, botones).
// Solo para inspirarse en principios (jerarquia, ritmo, feedback); no se copia arte, textos ni codigo.
// Uso: node tools/estudiar-web.mjs <url> [nombre]     -> capturas/estudio-<nombre>-{movil,escritorio}.png y un resumen en consola
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright-core';

const [url, nombre = 'web'] = process.argv.slice(2);
if (!url) { console.error('Falta la url'); process.exit(1); }
await mkdir('capturas', { recursive: true });
const navegador = await chromium.launch({ channel: 'chrome' });

const TAMANOS = [{ id: 'movil', ancho: 390, alto: 844, movil: true }, { id: 'escritorio', ancho: 1366, alto: 800, movil: false }];
for (const t of TAMANOS) {
  const contexto = await navegador.newContext({ viewport: { width: t.ancho, height: t.alto }, isMobile: t.movil, hasTouch: t.movil, locale: 'en-US', deviceScaleFactor: 1 });
  const pagina = await contexto.newPage();
  try {
    await pagina.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await pagina.waitForTimeout(Number(process.env.ESPERA ?? 5000));
    await pagina.screenshot({ path: `capturas/estudio-${nombre}-${t.id}.png` });
    await pagina.screenshot({ path: `capturas/estudio-${nombre}-${t.id}-pagina.png`, fullPage: true });
    if (t.id === 'escritorio') {
      const resumen = await pagina.evaluate(() => {
        const cuenta = (xs) => Object.entries(xs.reduce((m, x) => ((m[x] = (m[x] ?? 0) + 1), m), {})).sort((a, b) => b[1] - a[1]).slice(0, 8);
        const todos = [...document.querySelectorAll('body *')].filter((e) => e.offsetParent !== null);
        const estilo = (e) => getComputedStyle(e);
        const botones = [...document.querySelectorAll('a, button')].filter((e) => e.offsetParent !== null && /btn|button|cta|play|start/i.test(e.className + e.tagName)).slice(0, 6);
        return {
          titulo: document.title,
          fuentes: cuenta(todos.map((e) => estilo(e).fontFamily.split(',')[0].trim())),
          fondos: cuenta(todos.map((e) => estilo(e).backgroundColor).filter((c) => c !== 'rgba(0, 0, 0, 0)')),
          textos: cuenta(todos.map((e) => estilo(e).color)),
          radios: cuenta(todos.map((e) => estilo(e).borderRadius).filter((r) => r !== '0px')),
          tamanos: cuenta(todos.map((e) => estilo(e).fontSize)),
          botones: botones.map((b) => ({ texto: b.textContent.trim().slice(0, 30), fondo: estilo(b).backgroundColor, radio: estilo(b).borderRadius, sombra: estilo(b).boxShadow.slice(0, 60), alto: Math.round(b.getBoundingClientRect().height) })),
          titulos: [...document.querySelectorAll('h1, h2, h3')].slice(0, 12).map((h) => `${h.tagName}: ${h.textContent.trim().slice(0, 70)}`),
        };
      });
      console.log(JSON.stringify(resumen, null, 1));
    }
  } catch (e) {
    console.error(`[${t.id}] ${e.message.split('\n')[0]}`);
  }
  await contexto.close();
}
await navegador.close();
