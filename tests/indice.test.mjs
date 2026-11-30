// data/indice.js (lo que da estrellas en cada unidad) debe coincidir con las lecciones de verdad.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { aCodigo, calcularIndice, RUTA_INDICE } from '../tools/indice.mjs';
import { INDICE } from '../data/indice.js';
import { UNIDADES } from '../data/unidades.js';
import { cargarLeccion, idsDeEjercicios, ejerciciosDe } from '../js/lecciones.js';

test('data/indice.js está al día (si falla: node tools/indice.mjs)', async () => {
  const guardado = (await readFile(RUTA_INDICE, 'utf8')).replace(/\r\n/g, '\n');
  assert.equal(guardado, aCodigo(await calcularIndice()));
});

test('el índice tiene exactamente las unidades disponibles, y cada id sale de su lección', async () => {
  const disponibles = UNIDADES.filter((u) => u.disponible).map((u) => u.id);
  assert.deepEqual(Object.keys(INDICE).sort(), [...disponibles].sort());
  for (const id of disponibles) {
    const leccion = await cargarLeccion(id);
    assert.deepEqual(INDICE[id].estrellas, idsDeEjercicios(leccion), id);
    assert.deepEqual(INDICE[id].ejercicios, leccion.diapositivas.flatMap(ejerciciosDe).map((e) => e.id), id);
  }
});
