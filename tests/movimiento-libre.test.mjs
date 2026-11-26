import { test } from 'node:test';
import assert from 'node:assert/strict';
import { efectosDeMover } from '../js/reglas/movimiento-libre.js';
import { leerFen } from '../js/reglas/casillas.js';

const piezas = (fen) => leerFen(fen).piezas;

test('mover libre: el enroque corto y el largo llevan su torre', () => {
  const p = piezas('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1');
  assert.deepEqual(efectosDeMover(p, 'e1', 'g1').enroque, { from: 'h1', to: 'f1' });
  assert.deepEqual(efectosDeMover(p, 'e1', 'c1').enroque, { from: 'a1', to: 'd1' });
  assert.deepEqual(efectosDeMover(p, 'e8', 'g8').enroque, { from: 'h8', to: 'f8' });
});

test('mover libre: un paso del rey o una torre sola no son enroque', () => {
  const p = piezas('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1');
  assert.equal(efectosDeMover(p, 'e1', 'f1').enroque, null);
  assert.equal(efectosDeMover(p, 'a1', 'c1').enroque, null);
});

test('mover libre: el peón que va en diagonal a una casilla vacia se come al peon de al lado', () => {
  const p = piezas('rnbqkbnr/ppp1pppp/8/3pP3/8/8/PPPP1PPP/RNBQKBNR w KQkq d6 0 3');
  assert.equal(efectosDeMover(p, 'e5', 'd6').capturadaEn, 'd5');
});

test('mover libre: captura normal, avance recto y casilla vacia sin peon al lado', () => {
  const p = piezas('4k3/8/3p4/4P3/8/8/8/4K3 w - - 0 1');
  assert.equal(efectosDeMover(p, 'e5', 'd6').capturadaEn, 'd6', 'captura normal: la pieza está en la casilla de llegada');
  assert.equal(efectosDeMover(p, 'e5', 'e6').capturadaEn, null);
  assert.equal(efectosDeMover(piezas('4k3/8/8/4P3/8/8/8/4K3 w - - 0 1'), 'e5', 'd6').capturadaEn, null);
});
