// Genera los PNG de los primos de Pipo (assets/primos/<id>-<estado>.png) con pxl (Node >= 22.18).
// Cada primo es Pipo con otra paleta y un accesorio pintado encima: se parte de tools/arte/pipo.px.js (así el
// cuerpo y las 4 caras son idénticos) y se le cambian la paleta y las capas de accesorio.
// La definición de cada primo está en tools/arte/primos/<id>.mjs (ver tools/arte/primos/LEEME.md).
// Uso: node tools/primos-arte.mjs [id ...]      (sin ids: todos)    PXL=<ruta a pxl.js> si la skill vive en otro lado
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const PXL = process.env.PXL ?? join(process.env.USERPROFILE ?? '', '.claude/skills/pxl-pixel-art/bin/pxl.js');
const ESTADOS = ['reposo', 'contento', 'sorprendido', 'pensando'];
const arte = fileURLToPath(new URL('./arte/', import.meta.url));
const assets = fileURLToPath(new URL('../assets/primos/', import.meta.url));
const salida = join(arte, 'out', 'primos');

/** Letras de la paleta de Pipo (no se pueden cambiar de significado) y las de accesorios, comunes a todos. */
export const PALETA_PIPO = {
  k: '#33200f', w: '#f4c98c', W: '#d9a265', d: '#9a6430', m: '#c07a35', M: '#7a4a1c', h: '#fff0d6', H: '#e8c99a',
  p: '#ff9aa0', b: '#ff8aa0', r: '#ee3b50', R: '#a3182c', F: '#a3182c', c: '#fff6d6', e: '#ffffff', i: '#2b2250', n: '#7a4a1c',
}; // F = interior de la boca: no se repinta, para que solo cambie la bufanda (r, R)
export const PALETA_ACCESORIOS = {
  o: '#ffc83d', O: '#b86f00', y: '#fff3b8', g: '#6fa84a', G: '#3e6b26', v: '#4d8434', B: '#2a4aa0', L: '#8fb0f5',
  u: '#35c9b5', U: '#14806f', j: '#a6f3e6', P: '#7a4bc4', Q: '#44267f', l: '#a07be0', s: '#4a3b85', S: '#1f1840',
  a: '#b9c4d6', A: '#56627e', z: '#8996b0', t: '#e3ad72', T: '#8a5a2b', x: '#a8602a', X: '#6b3510', N: '#a14a14',
  f: '#ffffff', q: '#ff8c9b', Z: '#111111', V: '#d9d9d9', Y: '#f2d09a', C: '#c4622d', D: '#7a3412',
};

/** Las filas de un patrón (una letra por píxel, '.' = nada) como instrucciones `c.px(x, y, letra)`. */
function operaciones(capas) {
  const lineas = [];
  for (const { y, filas, simetrica = true } of capas) {
    filas.forEach((fila, j) => {
      const completa = simetrica ? fila + [...fila].reverse().join('') : fila; // 19 columnas + su espejo = 38
      if (completa.length !== 38) throw new Error(`fila de ${completa.length} columnas (deben ser 38): "${fila}"`);
      [...completa].forEach((letra, x) => { if (letra !== '.') lineas.push(`c.px(${x}, ${y + j}, '${letra}');`); });
    });
  }
  return lineas.join('\n  ');
}

/** El código de pxl de un primo: Pipo con su paleta y su accesorio. */
export function fuenteDe(primo, fuentePipo) {
  const paleta = { ...PALETA_PIPO, ...PALETA_ACCESORIOS, ...primo.paleta };
  const letras = Object.entries(paleta).map(([k, v]) => `${JSON.stringify(k)}: '${v}'`).join(', ');
  const accesorio = `const ACCESORIO = (c) => {\n  ${operaciones(primo.capas ?? [])}\n};\n`;
  return fuentePipo
    .replace(/pal\(\{[\s\S]*?\}\);/, `pal({ ${letras} });`)
    .replace(/pieza\('pipo_(reposo|contento|sorprendido)'\);/g, (_, e) => `pieza('pipo_${e}', ACCESORIO);`)
    .replace('const pieza =', `${accesorio}\nconst pieza =`);
}

const ids = process.argv.slice(2);
const todos = readdirSync(join(arte, 'primos')).filter((f) => f.endsWith('.mjs')).map((f) => f.slice(0, -4));
const fuentePipo = readFileSync(join(arte, 'pipo.px.js'), 'utf8').replace(/^\uFEFF/, '');

mkdirSync(assets, { recursive: true });
for (const id of ids.length ? ids : todos) {
  const { PRIMO } = await import(pathToFileURL(join(arte, 'primos', `${id}.mjs`)).href);
  const carpeta = join(salida, id);
  mkdirSync(carpeta, { recursive: true });
  const fuente = join(carpeta, 'pipo.px.js');
  writeFileSync(fuente, fuenteDe(PRIMO, fuentePipo));
  execFileSync('node', [PXL, 'build', fuente], { stdio: 'pipe' });
  for (const estado of ESTADOS) copyFileSync(join(carpeta, 'out', 'sprites', `pipo_${estado}.png`), join(assets, `${id}-${estado}.png`));
  console.log(`${id}: 4 PNG en assets/primos/`);
}
