// El menu principal es un dato: cada entrada tiene que tener id propio, una direccion que la app entienda y un icono que exista.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GRUPOS, INICIO, TODAS } from '../js/ui/menu-datos.js';
import { RUTA_INICIO, RUTA_MAPA, rutaDeZona } from '../js/ui/rutas.js';
import { ICONOS_DISPONIBLES } from '../js/ui/iconos.js';
import { ZONAS } from '../data/unidades.js';

const DIRECCION = /^#\/(inicio|primos|mapa\/[a-z]+|herramienta\/[a-z]+)?$/;

test('los ids de las entradas no se repiten', () => {
  const ids = TODAS.map((x) => x.id);
  assert.equal(new Set(ids).size, ids.length, `repetidos: ${ids.join(', ')}`);
});

test('cada entrada va a una direccion que el enrutador conoce', () => {
  for (const x of TODAS) assert.match(x.ruta, DIRECCION, `${x.id}: ${x.ruta}`);
});

test('cada entrada tiene nombre e icono que existe', () => {
  for (const x of TODAS) {
    assert.ok(x.nombre?.length > 0, `${x.id} sin nombre`);
    assert.ok(ICONOS_DISPONIBLES.includes(x.icono), `${x.id}: icono ${x.icono} no existe`);
  }
});

test('Aprender tiene una entrada por zona y la aventura sigue llamandose "mapa"', () => {
  const aprender = GRUPOS.find((g) => g.id === 'aprender');
  assert.equal(aprender.entradas.length, ZONAS.length);
  assert.deepEqual(aprender.entradas.map((x) => x.ruta), ZONAS.map((z) => rutaDeZona(z.id)));
  assert.equal(aprender.entradas[0].id, 'mapa');
  assert.equal(aprender.entradas[0].ruta, RUTA_MAPA);
});

test('el inicio es la portada, y el mapa ya no es la raiz de la app', () => {
  assert.equal(INICIO.ruta, RUTA_INICIO);
  assert.notEqual(RUTA_INICIO, RUTA_MAPA);
});

test('Jugar es el unico grupo destacado y lleva a los primos', () => {
  const destacados = GRUPOS.filter((g) => g.destacado);
  assert.deepEqual(destacados.map((g) => g.id), ['jugar']);
  assert.ok(destacados[0].entradas.some((x) => x.id === 'primos'));
});
