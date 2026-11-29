// Las islas (zonas) y sus unidades: cada una existe, tiene archivo de leccion y las nuevas son libres.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { ZONAS, UNIDADES, unidadesDeZona, unidadPorId, zonaPorId } from '../data/unidades.js';

test('hay cuatro zonas con las cantidades esperadas', () => {
  assert.deepEqual(ZONAS.map((z) => [z.id, unidadesDeZona(z.id).length]), [['aventura', 15], ['tacticas', 6], ['aperturas', 4], ['clasicas', 20]]);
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

test('las islas nuevas son libres; la aventura mantiene su orden', () => {
  for (const z of ZONAS) assert.equal(z.libre, z.id !== 'aventura', z.id);
});

test('unidadPorId encuentra y no inventa', () => {
  assert.equal(unidadPorId('c14').titulo, 'Byrne – Fischer');
  assert.equal(unidadPorId('zzz'), undefined);
});

test('ninguna unidad queda "pronto" sin querer', () => {
  assert.deepEqual(UNIDADES.filter((u) => !u.disponible).map((u) => u.id), []);
});
