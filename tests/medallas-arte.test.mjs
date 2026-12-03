// Cada medalla se dibuja como sprite apilado: sin su hoja y sus medidas, la colección y el premio fallan en el navegador.
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { MEDALLAS } from '../js/gamificacion/medallas.js';
import { APILADOS } from '../data/apilados.js';

for (const { id } of MEDALLAS) {
  test(`medalla ${id}: tiene medidas y hoja de sprites (python tools/arte/apilados.py medallas)`, () => {
    assert.ok(APILADOS[`medalla-${id}`], `falta medalla-${id} en data/apilados.js`);
    assert.ok(existsSync(new URL(`../assets/apilados/medalla-${id}.png`, import.meta.url)), `falta assets/apilados/medalla-${id}.png`);
  });
}
