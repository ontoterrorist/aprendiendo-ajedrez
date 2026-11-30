// Guarda del cambio de nombres: Pipo y sus primos ya se llaman como sus homenajes (Capi, Gomi, Morovi...).
// Los ids internos siguen en minuscula (pipo, pupi...): son nombres de archivo y claves guardadas, no texto.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const VIEJOS = /(?<![\p{L}\p{N}_])(Pipo|Pupi|Pepo|Pipa|Pip[oó]n|Pipina|Popo|Pepa|Pipolo|Pipita|Pipote|Pipeta|Pip[ií]n|Pipolina)(?![\p{L}\p{N}_])/u;

async function archivos(carpeta) {
  const salida = [];
  for (const e of await readdir(join(RAIZ, carpeta), { withFileTypes: true })) {
    const ruta = join(carpeta, e.name);
    if (e.isDirectory()) salida.push(...await archivos(ruta));
    else if (/\.(js|mjs|md|css|html)$/.test(e.name)) salida.push(ruta);
  }
  return salida;
}

test('ningun texto de la app, de los datos ni de las pruebas usa los nombres viejos', async () => {
  const mios = ['js', 'data', 'css'];
  const sueltos = ['index.html', 'README.md'];
  const todos = [...(await Promise.all(mios.map(archivos))).flat(), ...sueltos];
  const quedan = [];
  for (const f of todos) {
    const lineas = (await readFile(join(RAIZ, f), 'utf8')).split(/\r?\n/);
    lineas.forEach((l, i) => { if (VIEJOS.test(l)) quedan.push(`${f}:${i + 1}: ${l.trim().slice(0, 90)}`); });
  }
  assert.deepEqual(quedan, [], `Quedan nombres viejos:\n${quedan.join('\n')}`);
});
