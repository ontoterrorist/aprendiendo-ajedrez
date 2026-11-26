import test from 'node:test';
import assert from 'node:assert/strict';
import { validarEjercicio } from '../tools/validacion.mjs';

const base = { id: 'x', tipo: 'mueve', modo: 'ajedrez', enunciado: 'Prueba.', explicacion: 'Prueba.' };
const problemas = (ej) => validarEjercicio({ ...base, ...ej }).join(' | ');

test('un mate en 1 correcto pasa', () => {
  assert.equal(problemas({ fen: '7k/8/5K2/8/8/8/8/6Q1 w - - 0 1', objetivo: 'mate1', solucion: ['g1g7'] }), '');
});

test('detecta un mate en 1 con alternativas no declaradas', () => {
  // Aquí hay dos mates (Ta8# y Dg7#): declarar solo uno debe fallar.
  const dos = problemas({ fen: '6k1/8/5K2/8/8/8/8/R5Q1 w - - 0 1', objetivo: 'mate1', solucion: ['a1a8'] });
  assert.match(dos, /no declara/);
});

test('detecta una solución que no es mate', () => {
  assert.match(problemas({ fen: '7k/8/5K2/8/8/8/8/6Q1 w - - 0 1', objetivo: 'mate1', solucion: ['g1g6'] }), /no es legal o no cumple/);
});

test('detecta un FEN inválido', () => {
  assert.match(problemas({ fen: 'esto no es un fen', objetivo: 'captura', solucion: ['a1a2'] }), /FEN inválido/);
});

test('detecta capturas alternativas sin declarar', () => {
  const ej = { modo: 'suelta', fen: '8/3p4/8/8/3R2p1/8/8/8 w - - 0 1', objetivo: 'captura', solucion: ['d4d7'] };
  assert.match(problemas(ej), /d4g4/);
});

test('detecta una solución ilegal (torre en diagonal)', () => {
  const ej = { modo: 'suelta', fen: '8/8/8/8/3R4/8/8/8 w - - 0 1', objetivo: 'llega', destino: 'e5', solucion: ['d4e5'] };
  assert.match(problemas(ej), /no es legal/);
});

test('detecta estrellas imposibles de recoger en las jugadas permitidas', () => {
  const ej = { modo: 'suelta', fen: '8/8/8/8/8/8/8/R7 w - - 0 1', objetivo: 'recoge', estrellas: ['b2', 'c3', 'd4'], maxJugadas: 2, solucion: ['a1a2'] };
  assert.match(problemas(ej), /mínimo es/);
});

test('detecta un camino de ejemplo que no recoge todo', () => {
  const ej = { modo: 'suelta', fen: '8/8/8/8/8/8/8/R7 w - - 0 1', objetivo: 'recoge', estrellas: ['a5', 'e5'], maxJugadas: 3, solucion: ['a1a5'] };
  assert.match(problemas(ej), /no recoge/);
});

test('exige modo, enunciado y explicación, y pistas de tipos conocidos', () => {
  const ej = { fen: '8/8/8/8/8/8/8/R7 w - - 0 1', objetivo: 'captura', solucion: ['a1a2'], modo: 'raro', pistas: { inventada: 'x' } };
  const p = problemas(ej);
  assert.match(p, /modo/);
  assert.match(p, /inventada/);
  assert.match(problemas({ fen: '8/8/8/8/8/8/8/R7 w - - 0 1', objetivo: 'captura', solucion: ['a1a2'], enunciado: '' }), /enunciado/);
});

test('el niño siempre juega con blancas', () => {
  const ej = { modo: 'suelta', fen: '8/8/8/8/3r4/8/8/8 b - - 0 1', objetivo: 'llega', destino: 'd8', solucion: ['d4d8'] };
  assert.match(problemas(ej), /blancas/);
});

test('toca: la solución debe estar entre las casillas aceptadas', () => {
  const ej = { tipo: 'toca', modo: 'suelta', objetivo: 'toca', acepta: { fila: 4 }, solucion: ['e5'] };
  assert.match(problemas(ej), /no está entre/);
});
