// Regenera los PNG de Capi (assets/pipo/) y de sus accesorios (assets/accesorios/) con pxl (skill pxl-pixel-art, Node >= 22.18).
// Fuentes: tools/arte/pipo.px.js y tools/arte/accesorios.px.js.
// Uso: node tools/pipo-arte.mjs   (cambia PXL si la skill vive en otro lado)
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PXL = process.env.PXL ?? join(process.env.USERPROFILE ?? '', '.claude/skills/pxl-pixel-art/bin/pxl.js');
const ESTADOS = ['reposo', 'contento', 'sorprendido', 'pensando'];
const arte = fileURLToPath(new URL('./arte/', import.meta.url));
const assets = fileURLToPath(new URL('../assets/', import.meta.url));
const sprites = join(arte, 'out/sprites');

const construir = (fuente) => execFileSync('node', [PXL, 'build', join(arte, fuente)], { stdio: 'inherit' });
const copiar = (origen, carpeta, destino) => {
  mkdirSync(join(assets, carpeta), { recursive: true });
  copyFileSync(join(sprites, origen), join(assets, carpeta, destino));
};

construir('pipo.px.js');
for (const estado of ESTADOS) copiar(`pipo_${estado}.png`, 'pipo', `${estado}.png`);
console.log('PNG copiados a assets/pipo/');

construir('accesorios.px.js');
// acc_<id>_<capa>.png  ->  assets/accesorios/<id>-<capa>.png
const capas = readdirSync(sprites).filter((f) => f.startsWith('acc_') && f.endsWith('.png'));
for (const f of capas) copiar(f, 'accesorios', f.slice(4).replace('_', '-'));
console.log(`${capas.length} capas copiadas a assets/accesorios/`);
