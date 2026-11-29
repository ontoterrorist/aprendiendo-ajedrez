// Hoja de contacto de los primos: todas las caras ampliadas sobre el fondo oscuro de la app.
// Uso: node tools/primos-hoja.mjs [id ...] [--salida=ruta.png]   (sin ids: todos los que haya en assets/primos/)
import { existsSync, readdirSync } from 'node:fs';
import { abrir } from './navegador.mjs';

const ESTADOS = ['reposo', 'contento', 'sorprendido', 'pensando'];
const args = process.argv.slice(2);
const salida = args.find((a) => a.startsWith('--salida='))?.slice(9) ?? 'capturas/primos-hoja.png';
const pedidos = args.filter((a) => !a.startsWith('--'));
const hay = readdirSync(new URL('../assets/primos/', import.meta.url)).filter((f) => f.endsWith('-reposo.png')).map((f) => f.replace('-reposo.png', ''));
const ids = pedidos.length ? pedidos : hay;

const { pagina, url, cerrar } = await abrir({ ancho: 4 * 200 + 140, alto: 260 * ids.length + 20, tactil: false });
const filas = ids.map((id) => `<div class="fila"><b>${id}</b>${ESTADOS.map((e) => `<img src="${url}/assets/primos/${id}-${e}.png">`).join('')}</div>`).join('');
await pagina.setContent(`<style>body{margin:0;background:#0f0f0f;color:#fff;font:16px sans-serif}.fila{display:flex;align-items:center;height:260px}
b{width:140px;text-align:center}img{width:200px;height:240px;image-rendering:pixelated}</style>${filas}`);
await pagina.waitForLoadState('networkidle');
await pagina.screenshot({ path: salida, fullPage: true });
console.log(`hoja guardada en ${salida} (${ids.join(', ')})`);
await cerrar();
