// Ayudante para lanzar Chrome (playwright-core) contra el servidor local.
import { chromium } from 'playwright-core';
import { iniciarServidor } from './servir.mjs';

export async function abrir({ ancho = 390, alto = 800, tactil = true, escala = 1, quieto = false, prefijo = '', cabeceras = {} } = {}) {
  const { servidor, url } = await iniciarServidor(0, prefijo, cabeceras);
  const navegador = await chromium.launch({ channel: 'chrome' });
  const contexto = await navegador.newContext({
    viewport: { width: ancho, height: alto },
    hasTouch: tactil,
    isMobile: tactil,
    deviceScaleFactor: escala,
    locale: 'es-CL',
    reducedMotion: quieto ? 'reduce' : 'no-preference',
  });
  const pagina = await contexto.newPage();
  const consola = [];
  pagina.on('console', (m) => { if (['error', 'warning'].includes(m.type())) consola.push(`${m.type()}: ${m.text()}`); });
  pagina.on('pageerror', (e) => consola.push(`pageerror: ${e.message}`));
  // Solo importa lo que pide la app: un antivirus del equipo de pruebas puede inyectar peticiones ajenas.
  pagina.on('requestfailed', (r) => { if (r.url().startsWith(url)) consola.push(`requestfailed: ${r.url()}`); });
  pagina.on('response', (r) => { if (r.status() >= 400) consola.push(`http ${r.status()}: ${r.url()}`); });
  const cerrar = async () => { await navegador.close(); servidor.close(); };
  return { pagina, contexto, url, consola, cerrar };
}
