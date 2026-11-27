// Regenera los PNG de Pipo (assets/pipo/) desde tools/arte/pipo.px.js con pxl (skill pxl-pixel-art, Node >= 22.18).
// Uso: node tools/pipo-arte.mjs   (cambia PXL si la skill vive en otro lado)
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PXL = process.env.PXL ?? join(process.env.USERPROFILE ?? '', '.claude/skills/pxl-pixel-art/bin/pxl.js');
const ESTADOS = ['reposo', 'contento', 'sorprendido', 'pensando'];
const arte = fileURLToPath(new URL('./arte/', import.meta.url));
const destino = fileURLToPath(new URL('../assets/pipo/', import.meta.url));

execFileSync('node', [PXL, 'build', join(arte, 'pipo.px.js')], { stdio: 'inherit' });
mkdirSync(destino, { recursive: true });
for (const estado of ESTADOS) copyFileSync(join(arte, 'out/sprites', `pipo_${estado}.png`), join(destino, `${estado}.png`));
console.log('PNG copiados a assets/pipo/');
