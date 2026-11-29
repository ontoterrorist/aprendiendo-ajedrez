import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { NUM_JUGADAS, espejarFen, espejarJugada, fichasDeFen, politicaDeLogits, prepararEntrada, softmaxValor } from '../js/primos/maia-codec.js';

const leer = (nombre) => JSON.parse(readFileSync(new URL(`../vendor/maia3/${nombre}`, import.meta.url), 'utf8'));
const tabla = leer('all_moves_maia3.json');
const inversa = leer('all_moves_maia3_reversed.json');

const INICIAL = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
const TRAS_E4 = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1';
const suma = (v) => v.reduce((a, b) => a + b, 0);

test('las tablas de jugadas de Maia-3 tienen 4352 entradas y son inversas una de otra', () => {
  assert.equal(Object.keys(tabla).length, NUM_JUGADAS);
  for (const [uci, i] of Object.entries(tabla)) assert.equal(inversa[i], uci);
});

test('espejar una jugada o un FEN dos veces devuelve lo mismo', () => {
  assert.equal(espejarJugada('e2e4'), 'e7e5');
  assert.equal(espejarJugada('a7a8q'), 'a2a1q');
  assert.equal(espejarFen(espejarFen(TRAS_E4)), TRAS_E4);
  assert.equal(espejarFen(INICIAL), 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR b KQkq - 0 1');
});

test('desde la posición inicial las 20 jugadas legales tienen índice y el tablero suma 32 piezas', () => {
  const e = prepararEntrada(INICIAL, tabla);
  assert.equal(e.legales.length, 20);
  assert.equal(e.negras, false);
  assert.equal(suma(e.tokens), 32);
  assert.equal(e.tokens.length, 64 * 12);
  // el peón blanco de e2 es la casilla 12 y el canal 0 (P)
  assert.equal(e.tokens[12 * 12 + 0], 1);
  // el rey negro de e8 es la casilla 60 y el canal 11 (k)
  assert.equal(e.tokens[60 * 12 + 11], 1);
});

test('con negras al turno se espeja el tablero y las jugadas vuelven con las casillas reales', () => {
  const e = prepararEntrada(TRAS_E4, tabla);
  assert.equal(e.negras, true);
  assert.equal(e.legales.length, 20);
  const e7e5 = e.legales.find((l) => l.uci === 'e7e5');
  assert.ok(e7e5, 'e7e5 debe estar entre las jugadas reales');
  assert.equal(e7e5.uciModelo, 'e2e4'); // el modelo la ve como si jugaran blancas
  assert.equal(inversa[e7e5.indice], 'e2e4');
  assert.equal(suma(e.tokens), 32);
  // desde la vista espejada, el modelo es quien mueve con las "blancas": su rey está en e1 (casilla 4)
  assert.equal(e.tokens[4 * 12 + 5], 1);
});

test('el enroque y la coronación en dama tienen índice; las otras coronaciones no se ofrecen', () => {
  const enroque = prepararEntrada('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1', tabla);
  for (const uci of ['e1g1', 'e1c1']) assert.ok(enroque.legales.some((l) => l.uci === uci), uci);

  const corona = prepararEntrada('k7/4P3/8/8/8/8/8/K7 w - - 0 1', tabla);
  const ucis = corona.legales.map((l) => l.uci);
  assert.ok(ucis.includes('e7e8q'));
  assert.ok(!ucis.some((u) => /e7e8[rbn]/.test(u)));
});

test('un FEN sin turno válido lanza error', () => {
  assert.throws(() => prepararEntrada('8/8/8/8/8/8/8/8 x - - 0 1', tabla), /FEN/);
});

test('la política suma 1, está ordenada y favorece la jugada con más logit', () => {
  const e = prepararEntrada(INICIAL, tabla);
  const logits = new Float32Array(NUM_JUGADAS).fill(-20);
  const e2e4 = e.legales.find((l) => l.uci === 'e2e4');
  logits[e2e4.indice] = 3;
  const politica = politicaDeLogits(logits, e);
  assert.equal(politica.length, 20);
  assert.ok(Math.abs(suma(politica.map((x) => x.p)) - 1) < 1e-9);
  assert.equal(politica[0].uci, 'e2e4');
  for (let i = 1; i < politica.length; i += 1) assert.ok(politica[i - 1].p >= politica[i].p);
});

test('softmaxValor da probabilidades que suman 1', () => {
  const [perdida, tablas, victoria] = softmaxValor([0, 0, 2]);
  assert.ok(Math.abs(perdida + tablas + victoria - 1) < 1e-12);
  assert.ok(victoria > tablas && tablas === perdida);
});

test('fichasDeFen ubica una pieza suelta', () => {
  const t = fichasDeFen('8/8/8/8/8/8/8/Q7 w - - 0 1');
  assert.equal(suma(t), 1);
  assert.equal(t[0 * 12 + 4], 1); // a1, canal 4 = dama blanca
});
