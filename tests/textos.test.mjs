import test from 'node:test';
import assert from 'node:assert/strict';
import { FRASES, elegir } from '../js/textos/frases.js';
import { textoPista } from '../js/textos/pistas.js';
import { TIPOS_ERROR } from '../js/reglas/diagnostico.js';

const NEGATIVAS = /\b(mal|malo|incorrect|error|equivoc|fall[aoó]|perdi|torpe|tonto)/i;
const ESTADOS = ['reposo', 'atento', 'contento', 'celebrando', 'pensando', 'sorprendido', 'animando'];

test('cada estado del avatar tiene al menos 15 frases distintas', () => {
  for (const e of ESTADOS) {
    assert.ok(FRASES[e].length >= 15, `${e} tiene ${FRASES[e].length}`);
    assert.equal(new Set(FRASES[e]).size, FRASES[e].length, `${e} tiene frases repetidas`);
  }
});

test('ninguna frase ni pista castiga: nada de "mal" ni "incorrecto"', () => {
  for (const [banco, frases] of Object.entries(FRASES)) {
    for (const f of frases) assert.ok(!NEGATIVAS.test(f), `${banco}: "${f}"`);
  }
  for (const tipo of TIPOS_ERROR) {
    for (const t of ['r', 'b', 'q', 'k', 'n', 'p']) {
      const txt = textoPista({ tipo, pieza: { t }, objetivo: 'llega', meta: 'e4' }, {});
      assert.ok(txt && !NEGATIVAS.test(txt), `${tipo}/${t}: "${txt}"`);
    }
  }
});

test('las pistas propias del ejercicio reemplazan a las genéricas', () => {
  const ej = { pistas: { bloqueada: 'Rodea al peón.' } };
  assert.equal(textoPista({ tipo: 'bloqueada', pieza: { t: 'r' } }, ej), 'Rodea al peón.');
});

test('elegir no repite la misma frase dos veces seguidas', () => {
  let anterior = null;
  for (let i = 0; i < 100; i++) {
    const f = elegir('contento');
    assert.notEqual(f, anterior);
    anterior = f;
  }
});
