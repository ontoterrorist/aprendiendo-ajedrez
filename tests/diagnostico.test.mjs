import test from 'node:test';
import assert from 'node:assert/strict';
import { crearPosicion } from '../js/reglas/posicion.js';
import { evaluarIntento, evaluarToque } from '../js/reglas/diagnostico.js';

// Intenta from→to en la posición del ejercicio y devuelve el tipo de error (o 'ok').
function intento(ej, from, to) {
  const r = evaluarIntento(ej, crearPosicion(ej), from, to);
  return r.ok ? 'ok' : r.diag.tipo;
}

test('pieza-no-corresponde: el alfil en línea recta', () => {
  const ej = { fen: '4k3/8/8/8/3B4/8/8/4K3 w - - 0 1', objetivo: 'llega', destino: 'g7' };
  assert.equal(intento(ej, 'd4', 'd6'), 'pieza-no-corresponde');
});

test('bloqueada: la torre intenta saltar una pieza propia', () => {
  const ej = { fen: '4k3/8/8/8/8/P7/8/R3K3 w - - 0 1', objetivo: 'llega', destino: 'b1' };
  assert.equal(intento(ej, 'a1', 'a5'), 'bloqueada');
});

test('come-propia: intenta comerse una pieza propia', () => {
  const ej = { fen: '4k3/8/8/8/8/8/8/R3K3 w - - 0 1', objetivo: 'llega', destino: 'a5' };
  assert.equal(intento(ej, 'a1', 'e1'), 'come-propia');
});

test('deja-rey-en-jaque: mueve una pieza clavada', () => {
  const ej = { fen: '4r1k1/8/8/8/8/8/4R3/4K3 w - - 0 1', objetivo: 'captura' };
  assert.equal(intento(ej, 'e2', 'a2'), 'deja-rey-en-jaque');
});

test('deja-rey-en-jaque: el rey se mete en una casilla atacada', () => {
  const ej = { fen: '4k3/8/8/8/8/8/r7/4K3 w - - 0 1', objetivo: 'captura' };
  const r = evaluarIntento(ej, crearPosicion(ej), 'e1', 'd2');
  assert.equal(r.diag.tipo, 'deja-rey-en-jaque');
  assert.equal(r.diag.detalle, 'casilla-atacada');
});

test('no-responde-jaque: estaba en jaque y mueve otra cosa', () => {
  const ej = { fen: '4r1k1/8/8/8/8/8/R7/4K3 w - - 0 1', objetivo: 'salJaque' };
  assert.equal(intento(ej, 'a2', 'a3'), 'no-responde-jaque');
});

test('peon-frente: el peón quiere comer de frente', () => {
  const ej = { fen: '4k3/8/8/4p3/4P3/8/8/4K3 w - - 0 1', objetivo: 'llega', destino: 'e5' };
  const r = evaluarIntento(ej, crearPosicion(ej), 'e4', 'e5');
  assert.equal(r.diag.tipo, 'peon-frente');
  assert.equal(r.diag.detalle, 'come-de-frente');
});

test('peon-frente: el peón choca con una pieza amiga', () => {
  const ej2 = { fen: '4k3/8/8/8/4N3/4P3/8/4K3 w - - 0 1', objetivo: 'llega', destino: 'e5' };
  const r = evaluarIntento(ej2, crearPosicion(ej2), 'e3', 'e4');
  assert.equal(r.diag.tipo, 'peon-frente');
  assert.equal(r.diag.detalle, 'bloqueado');
});

test('peon-diagonal: avanza en diagonal sin capturar', () => {
  const ej = { fen: '4k3/8/8/8/4P3/8/8/4K3 w - - 0 1', objetivo: 'corona' };
  assert.equal(intento(ej, 'e4', 'd5'), 'peon-diagonal');
});

test('no-cumple-objetivo: jugada legal que no era lo pedido', () => {
  const ej = { fen: '4k3/8/8/8/8/8/8/R3K3 w - - 0 1', objetivo: 'llega', destino: 'a8' };
  assert.equal(intento(ej, 'a1', 'a4'), 'no-cumple-objetivo');
});

test('pieza-sin-defensa: la jugada deja una pieza sola (desde la unidad 8)', () => {
  const ej = { fen: '4k3/8/8/8/6b1/8/7K/R7 w - - 0 1', objetivo: 'llega', destino: 'h1', unidad: 8 };
  assert.equal(intento(ej, 'a1', 'h1'), 'ok');
  assert.equal(intento(ej, 'a1', 'd1'), 'pieza-sin-defensa');
});

test('pieza-sin-defensa: antes de la unidad 8 no se revisa', () => {
  const ej = { fen: '4k3/8/8/8/6b1/8/7K/R7 w - - 0 1', objetivo: 'llega', destino: 'h1', unidad: 4 };
  assert.equal(intento(ej, 'a1', 'd1'), 'no-cumple-objetivo');
});

test('ahogado-pedia-mate: deja ahogado cuando se pedía mate', () => {
  const ej = { fen: '7k/8/5K2/8/8/8/8/6Q1 w - - 0 1', objetivo: 'mate1' };
  assert.equal(intento(ej, 'g1', 'g6'), 'ahogado-pedia-mate');
  assert.equal(intento(ej, 'g1', 'g7'), 'ok');
});

test('pieza-rival: toca una pieza del otro equipo', () => {
  const ej = { fen: '4k3/8/8/8/8/8/8/4K3 w - - 0 1', objetivo: 'llega', destino: 'e2' };
  assert.equal(intento(ej, 'e8', 'e7'), 'pieza-rival');
});

test('modo suelta: el mismo diagnóstico funciona con el validador por patrón', () => {
  const ej = { modo: 'suelta', fen: '8/8/8/8/3R4/8/8/8 w - - 0 1', objetivo: 'llega', destino: 'd8' };
  assert.equal(intento(ej, 'd4', 'e5'), 'pieza-no-corresponde');
  assert.equal(intento(ej, 'd4', 'd8'), 'ok');
  const bloq = { modo: 'suelta', fen: '8/8/8/8/3R4/3P4/8/8 w - - 0 1', objetivo: 'llega', destino: 'd1' };
  assert.equal(intento(bloq, 'd4', 'd1'), 'bloqueada');
  const propia = { modo: 'suelta', fen: '8/8/8/8/3R4/3P4/8/8 w - - 0 1', objetivo: 'llega', destino: 'd1' };
  assert.equal(intento(propia, 'd4', 'd3'), 'come-propia');
});

test('toca: letra bien, número bien, otra', () => {
  const ej = { tipo: 'toca', acepta: { lista: ['e4'] } };
  assert.equal(evaluarToque(ej, 'e4').ok, true);
  assert.equal(evaluarToque(ej, 'e7').diag.tipo, 'toca-letra-ok');
  assert.equal(evaluarToque(ej, 'b4').diag.tipo, 'toca-numero-ok');
  assert.equal(evaluarToque(ej, 'a1').diag.tipo, 'toca-otra');
});
