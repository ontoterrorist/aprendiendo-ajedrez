import test from 'node:test';
import assert from 'node:assert/strict';
import { accionDeTecla } from '../js/presentacion/teclas.js';

// Un evento de mentira: `en` es el selector con el que el elemento enfocado "coincide" (o null si es el fondo de la p\u00e1gina).
const tecla = (key, { en = null, ...resto } = {}) => ({
  key, ...resto, target: { closest: (selectores) => (en && selectores.split(',').map((s) => s.trim()).includes(en) ? {} : null) },
});

test('las flechas siguen funcionando: derecha avanza e izquierda retrocede', () => {
  assert.equal(accionDeTecla(tecla('ArrowRight')), 'siguiente');
  assert.equal(accionDeTecla(tecla('ArrowLeft')), 'atras');
});

test('la barra espaciadora avanza, igual que Siguiente', () => {
  assert.equal(accionDeTecla(tecla(' ')), 'siguiente');
  assert.equal(accionDeTecla({ key: ' ' }), 'siguiente', 'tambi\u00e9n sin objetivo del evento');
});

test('el espacio no avanza si el foco ya tiene su propio uso para \u00e9l (bot\u00f3n, campo de texto, enlace)', () => {
  for (const en of ['button', 'input', 'textarea', 'select', 'a[href]', '[contenteditable]', '[role="switch"]']) {
    assert.equal(accionDeTecla(tecla(' ', { en })), null, en);
  }
});

test('el espacio dejado apretado no salta una diapositiva tras otra', () => {
  assert.equal(accionDeTecla(tecla(' ', { repeat: true })), null);
});

test('con Ctrl, Alt o Meta no se toca nada (son atajos del navegador) y otras teclas se ignoran', () => {
  for (const mod of ['ctrlKey', 'altKey', 'metaKey']) {
    assert.equal(accionDeTecla(tecla(' ', { [mod]: true })), null, mod);
    assert.equal(accionDeTecla(tecla('ArrowRight', { [mod]: true })), null, mod);
  }
  for (const key of ['Enter', 'a', 'Tab', 'ArrowUp']) assert.equal(accionDeTecla(tecla(key)), null, key);
});
