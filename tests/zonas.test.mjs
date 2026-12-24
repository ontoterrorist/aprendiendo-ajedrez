// Las islas (zonas) y sus unidades: cada una existe, tiene archivo de leccion y las nuevas son libres.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { ZONAS, UNIDADES, unidadesDeZona, unidadPorId, zonaPorId } from '../data/unidades.js';

test('hay nueve zonas con las cantidades esperadas (aperturas por niveles y trampas)', () => {
  assert.deepEqual(ZONAS.map((z) => [z.id, unidadesDeZona(z.id).length]), [
    ['aventura', 15], ['superaventura', 40], ['tacticas', 12], ['supertacticas', 12],
    ['aperturas', 16], ['intermedias', 18], ['avanzadas', 15], ['trampas', 12], ['clasicas', 100],
  ]);
});

test('los ids son unicos y todo id tiene su archivo de leccion', () => {
  const ids = UNIDADES.map((u) => u.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.ok(existsSync(new URL(`../data/lecciones/${id}.js`, import.meta.url)), `falta data/lecciones/${id}.js`);
});

test('cada unidad apunta a una zona real y se numera desde 1 dentro de su zona', () => {
  for (const z of ZONAS) {
    const lista = unidadesDeZona(z.id);
    assert.deepEqual(lista.map((u) => u.numero), lista.map((_, i) => i + 1), z.id);
    for (const u of lista) assert.equal(zonaPorId(u.zona).id, z.id);
  }
});

test('las islas nuevas son libres; la aventura y la superaventura mantienen su orden', () => {
  for (const z of ZONAS) assert.equal(z.libre, !['aventura', 'superaventura'].includes(z.id), z.id);
});

test('la superaventura se abre con la última unidad de la aventura', () => {
  const { requiere } = zonaPorId('superaventura');
  assert.equal(requiere, unidadesDeZona('aventura').at(-1).id);
});

test('unidadPorId encuentra y no inventa', () => {
  assert.equal(unidadPorId('c14').titulo, 'Byrne – Fischer');
  assert.equal(unidadPorId('zzz'), undefined);
});

test('ninguna unidad queda "pronto" sin querer', () => {
  assert.deepEqual(UNIDADES.filter((u) => !u.disponible).map((u) => u.id), []);
});
