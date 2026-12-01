import { test } from 'node:test';
import assert from 'node:assert/strict';
import { estrellasDeEjercicio, calificacionUnidad, unidadAbierta } from '../js/gamificacion/estrellas.js';
import { Almacen } from '../js/estado/almacen.js';
import { estadoUnidades } from '../js/gamificacion/progreso.js';
import { nivelAyuda, pistaVisual, planDemostracion, separarUci } from '../js/sesion/ayudas.js';

const memoria = () => {
  const datos = new Map();
  return { getItem: (k) => datos.get(k) ?? null, setItem: (k, v) => datos.set(k, v), datos };
};

test('estrellas: 3 sin errores, 2 con uno o dos errores o pistas, 1 con ayuda', () => {
  assert.equal(estrellasDeEjercicio({}), 3);
  assert.equal(estrellasDeEjercicio({ errores: 1 }), 2);
  assert.equal(estrellasDeEjercicio({ errores: 2 }), 2);
  assert.equal(estrellasDeEjercicio({ pistas: 1 }), 2);
  assert.equal(estrellasDeEjercicio({ ayuda: true }), 1);
  assert.equal(estrellasDeEjercicio({ errores: 5 }), 1);
});

test('estrellas: siempre se gana al menos una', () => {
  for (const errores of [0, 1, 2, 3, 10]) {
    for (const pistas of [0, 1, 4]) {
      for (const ayuda of [false, true]) assert.ok(estrellasDeEjercicio({ errores, pistas, ayuda }) >= 1);
    }
  }
});

test('calificación de la unidad y desbloqueo en orden', () => {
  assert.equal(calificacionUnidad(0, 10), 0);
  assert.equal(calificacionUnidad(30, 10), 3);
  assert.equal(calificacionUnidad(20, 10), 2);
  assert.equal(calificacionUnidad(5, 10), 1);
  assert.equal(unidadAbierta(true, 0), true, 'la primera de una zona no espera a nadie');
  assert.equal(unidadAbierta(false, 0), false);
  assert.equal(unidadAbierta(false, 1), true);
  assert.equal(unidadAbierta(false, 0, true), true, 'el modo profesor abre todo');
});

test('"Ya sé jugar": abre la primera isla de la superaventura, solo en ese perfil, y las demás siguen pidiendo su estrella', () => {
  const m = memoria();
  const a = new Almacen(m);
  assert.equal(estadoUnidades(a).get('s01').estado, 'cerrada', 'sin avisar, hay que pasar por la aventura');
  a.marcarYaSabeJugar();
  const estado = estadoUnidades(a);
  assert.equal(estado.get('s01').estado, 'abierta');
  assert.equal(estado.get('s02').estado, 'cerrada', 'la segunda isla sigue pidiendo estrella en la primera');
  assert.equal(estadoUnidades(new Almacen(m)).get('s01').estado, 'abierta', 'sobrevive a recargar la página');
  assert.ok(a.crearPerfil('Hermana', 'wp'));
  assert.equal(estadoUnidades(a).get('s01').estado, 'cerrada', 'un perfil nuevo no hereda el aviso');
});

test('almacén: guarda la mejor puntuación, no la última', () => {
  const m = memoria();
  const a = new Almacen(m);
  a.guardarEjercicio('u02-e1', { estrellas: 3 });
  a.guardarEjercicio('u02-e1', { estrellas: 1 });
  assert.equal(a.estrellasDe('u02-e1'), 3);
  assert.equal(new Almacen(m).estrellasDe('u02-e1'), 3, 'sobrevive a recargar la página');
  assert.equal(a.estrellasDeLista(['u02-e1', 'u02-e2']), 3);
});

test('almacén: ajustes iniciales (música apagada) y datos dañados no rompen nada', () => {
  assert.equal(new Almacen(memoria()).ajustes.musica, false);
  const roto = memoria();
  roto.setItem('de-peon-a-rey:v1', '{esto no es json');
  assert.equal(new Almacen(roto).estrellasDe('x'), 0);
  assert.equal(new Almacen(null).ajustes.silencio, false, 'funciona sin localStorage');
});

test('almacén: cuenta los errores por tipo (para la zona de adultos)', () => {
  const a = new Almacen(memoria());
  a.registrarError('bloqueada');
  a.registrarError('bloqueada');
  a.registrarError('come-propia');
  assert.deepEqual(a.perfil.errores, { bloqueada: 2, 'come-propia': 1 });
});

test('ayudas: error 1 empujoncito, 2 pista visual, 3 o más demostración', () => {
  assert.equal(nivelAyuda(1), 'empujon');
  assert.equal(nivelAyuda(2), 'visual');
  assert.equal(nivelAyuda(3), 'demo');
  assert.equal(nivelAyuda(9), 'demo');
});

test('ayudas: la pista visual destaca la pieza correcta o la zona', () => {
  assert.deepEqual(pistaVisual({ tipo: 'mueve', solucion: ['a1a6'] }), [{ casillas: ['a1'], tipo: 'pista' }]);
  const zona = pistaVisual({ tipo: 'toca', zona: 'fila:4', solucion: ['c4'] });
  assert.equal(zona[0].tipo, 'zona');
  assert.equal(zona[0].casillas.length, 8);
  assert.deepEqual(pistaVisual({ tipo: 'toca', solucion: ['b2'] }), [{ casillas: ['b2'], tipo: 'pista' }]);
});

test('ayudas: la demostración muestra todo el camino solo en los minijuegos de estrellas', () => {
  assert.deepEqual(planDemostracion({ tipo: 'mueve', objetivo: 'captura', solucion: ['d4d7', 'd4g4'] }).jugadas, [separarUci('d4d7')]);
  assert.equal(planDemostracion({ tipo: 'mueve', objetivo: 'recoge', solucion: ['a1e1', 'e1e3'] }).jugadas.length, 2);
  assert.deepEqual(planDemostracion({ tipo: 'toca', solucion: ['h1'] }), { toca: 'h1' });
});
