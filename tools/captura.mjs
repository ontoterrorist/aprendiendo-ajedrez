// Uso: node tools/captura.mjs <ruta> <salida.png> [ancho] [alto] [quieto] [escala]
// Ejemplo: node tools/captura.mjs /tools/vista-previa.html capturas/previa.png 1000 900 quieto 2
// "quieto" apaga las animaciones (movimiento reducido) para fotos exactas y repetibles.
import { mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { abrir } from './navegador.mjs';

const [ruta = '/', salida = 'capturas/captura.png', ancho = 390, alto = 800, modo = '', escala = 1] = process.argv.slice(2);
const { pagina, url, consola, cerrar } = await abrir({
  ancho: Number(ancho), alto: Number(alto), tactil: Number(ancho) < 700, quieto: modo === 'quieto', escala: Number(escala),
});
await pagina.goto(url + ruta);
await pagina.waitForTimeout(800);
await mkdir(dirname(salida), { recursive: true });
await pagina.screenshot({ path: salida });
console.log('captura guardada en', salida);
console.log(consola.length ? 'CONSOLA:\n' + consola.join('\n') : 'consola limpia');
await cerrar();
