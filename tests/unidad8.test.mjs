// La unidad 8 estrena el aviso de "pieza sin defensa": se prueba con los ejercicios reales de la lección.
import test from 'node:test';
import assert from 'node:assert/strict';
import { crearPosicion } from '../js/reglas/posicion.js';
import { evaluarIntento } from '../js/reglas/diagnostico.js';
import { textoPista } from '../js/textos/pistas.js';
import { preparar, ejerciciosDe } from '../js/lecciones.js';
import { esInsignia } from '../js/tablero/marcas.js';
import u08 from '../data/lecciones/u08.js';

const ejercicios = Object.fromEntries(preparar(u08).diapositivas.flatMap(ejerciciosDe).map((e) => [e.id, e]));

function diagnostico(id, from, to) {
  const ej = ejercicios[id];
  const r = evaluarIntento(ej, crearPosicion(ej), from, to);
  assert.equal(r.ok, false, `${id}: ${from}${to} no debería ser la solución`);
  return { diag: r.diag, ej };
}

test('u08: comer un peón protegido con la dama deja la dama sin defensa', () => {
  const { diag, ej } = diagnostico('u08-e5', 'e3', 'e5');
  assert.equal(diag.tipo, 'pieza-sin-defensa');
  assert.deepEqual(diag.casillas, ['e5']);
  assert.match(textoPista(diag, ej), /amigo que lo cuida/); // la pista propia reemplaza a la genérica
});

test('u08: comer un caballo protegido o un peón protegido también avisa', () => {
  assert.equal(diagnostico('u08-d2', 'd4', 'f6').diag.tipo, 'pieza-sin-defensa');
  assert.equal(diagnostico('u08-d5', 'c3', 'e4').diag.tipo, 'pieza-sin-defensa');
});

test('u08: comer la pieza de menos valor da siempre la pista de comparar valores', () => {
  // d3: el peón que come la torre queda atacado por la dama, pero lo que se enseña ahí es el valor.
  const casos = [['u08-d1', 'a4', 'a7', 'no-cumple-objetivo'], ['u08-d3', 'e4', 'd5', 'pieza-sin-defensa'], ['u08-d4', 'd4', 'h4', 'no-cumple-objetivo']];
  for (const [id, from, to, tipo] of casos) {
    const { diag, ej } = diagnostico(id, from, to);
    assert.equal(diag.tipo, tipo, id);
    assert.match(textoPista(diag, ej), /vale más/, id);
  }
});

test('u08: el buen cambio (caballo por torre) se acepta aunque la torre esté protegida', () => {
  const ej = ejercicios['u08-e6'];
  assert.equal(evaluarIntento(ej, crearPosicion(ej), 'd4', 'e6').ok, true);
});

test('las insignias de valor son v1, v3, v5 y v9 (y nada más)', () => {
  for (const t of ['v1', 'v3', 'v5', 'v9']) assert.ok(esInsignia(t), t);
  for (const t of ['luz', 'sol', 'x', 'objetivo', 'valor']) assert.ok(!esInsignia(t), t);
});
